<?php
/**
 * Plugin Name: Innhofarm Headless Bridge
 * Description: Jembatan WordPress -> Next.js: webhook revalidasi on-demand, tautan Draft Mode untuk preview, dan hardening dasar.
 * Version: 1.4.0
 * Author: Yayasan Mitra Innhofarm Nusantara
 * License: GPL-2.0-or-later
 *
 * Instalasi:
 * 1. Salin file ini ke wp-content/mu-plugins/innhofarm-headless.php
 *    (buat folder mu-plugins bila belum ada).
 * 2. Tambahkan konstanta berikut di wp-config.php:
 *
 *    define('HEADLESS_REVALIDATE_URL', 'https://domain-next-anda.com/api/revalidate');
 *    define('HEADLESS_REVALIDATE_SECRET', 'sama-dengan-REVALIDATE_SECRET');
 *    define('HEADLESS_DRAFT_URL', 'https://domain-next-anda.com/api/draft');
 *    define('HEADLESS_DRAFT_SECRET', 'sama-dengan-DRAFT_SECRET');
 *
 *    // Opsional: aktifkan HANYA setelah frontend Next.js live di domain utama.
 *    // define('HEADLESS_SITE_URL', 'https://domain-next-anda.com');
 *    // define('HEADLESS_REDIRECT_ENABLED', true);
 *
 *    define('DISALLOW_FILE_EDIT', true);
 */

defined('ABSPATH') || exit;

/* -------------------------------------------------------------------------
 * 0. Custom post type "Dokumentasi" + taksonomi kategori (tanpa plugin)
 * ---------------------------------------------------------------------- */

add_action(
	'init',
	function () {
		register_post_type(
			'dokumentasi',
			array(
				'labels'       => array(
					'name'          => 'Dokumentasi',
					'singular_name' => 'Dokumentasi',
					'menu_name'     => 'Dokumentasi',
					'add_new_item'  => 'Tambah Dokumentasi',
					'edit_item'     => 'Edit Dokumentasi',
					'new_item'      => 'Dokumentasi Baru',
					'view_item'     => 'Lihat Dokumentasi',
					'search_items'  => 'Cari Dokumentasi',
					'not_found'     => 'Belum ada dokumentasi',
				),
				'public'       => true,
				'show_in_rest' => true,
				'rest_base'    => 'dokumentasi',
				'has_archive'  => false,
				'rewrite'      => array('slug' => 'dokumentasi'),
				'menu_icon'    => 'dashicons-media-document',
				'supports'     => array('title', 'editor', 'excerpt', 'thumbnail'),
			)
		);

		register_taxonomy(
			'kategori_dokumentasi',
			array('dokumentasi'),
			array(
				'labels'       => array(
					'name'          => 'Kategori Dokumentasi',
					'singular_name' => 'Kategori Dokumentasi',
				),
				'public'       => true,
				'show_in_rest' => true,
				'rest_base'    => 'kategori-dokumentasi',
				'hierarchical' => true,
				'rewrite'      => array('slug' => 'kategori-dokumentasi'),
			)
		);
	}
);

/* -------------------------------------------------------------------------
 * 0b. Custom post type "Agenda" + field detail (dikelola dari WP Admin)
 * ---------------------------------------------------------------------- */

function innhofarm_headless_sanitize_date($value) {
	$value = trim((string) $value);
	if ($value === '') {
		return '';
	}
	if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $value)) {
		list($year, $month, $day) = array_map('intval', explode('-', $value));
		if (checkdate($month, $day, $year)) {
			return $value;
		}
	}
	$timestamp = strtotime($value);
	return $timestamp ? gmdate('Y-m-d', $timestamp) : '';
}

function innhofarm_headless_sanitize_agenda_mode($value) {
	$value = strtolower(trim((string) $value));
	return in_array($value, array('offline', 'online', 'hybrid'), true) ? $value : 'offline';
}

add_action(
	'init',
	function () {
		register_post_type(
			'agenda',
			array(
				'labels'       => array(
					'name'          => 'Agenda',
					'singular_name' => 'Agenda',
					'menu_name'     => 'Agenda',
					'add_new_item'  => 'Tambah Agenda',
					'edit_item'     => 'Edit Agenda',
					'new_item'      => 'Agenda Baru',
					'view_item'     => 'Lihat Agenda',
					'search_items'  => 'Cari Agenda',
					'not_found'     => 'Belum ada agenda',
				),
				'public'       => true,
				'show_in_rest' => true,
				'rest_base'    => 'agenda',
				'has_archive'  => false,
				'rewrite'      => array('slug' => 'agenda'),
				'menu_icon'    => 'dashicons-calendar-alt',
				'supports'     => array('title', 'editor', 'excerpt', 'thumbnail', 'custom-fields'),
			)
		);

		$meta_fields = array(
			'agenda_start'    => 'innhofarm_headless_sanitize_date',
			'agenda_end'      => 'innhofarm_headless_sanitize_date',
			'agenda_time'     => 'sanitize_text_field',
			'agenda_location' => 'sanitize_text_field',
			'agenda_address'  => 'sanitize_textarea_field',
			'agenda_mode'     => 'innhofarm_headless_sanitize_agenda_mode',
			'agenda_link'     => 'esc_url_raw',
		);
		foreach ($meta_fields as $meta_key => $sanitize_callback) {
			register_post_meta(
				'agenda',
				$meta_key,
				array(
					'type'              => 'string',
					'single'            => true,
					'show_in_rest'      => true,
					'sanitize_callback' => $sanitize_callback,
					'auth_callback'     => function () {
						return current_user_can('edit_posts');
					},
				)
			);
		}
	}
);

/* Meta box Detail Agenda di editor WordPress. */
function innhofarm_headless_render_agenda_meta_box($post): void {
	wp_nonce_field('innhofarm_headless_agenda_meta', 'innhofarm_headless_agenda_nonce');

	$start    = (string) get_post_meta($post->ID, 'agenda_start', true);
	$end      = (string) get_post_meta($post->ID, 'agenda_end', true);
	$time     = (string) get_post_meta($post->ID, 'agenda_time', true);
	$location = (string) get_post_meta($post->ID, 'agenda_location', true);
	$address  = (string) get_post_meta($post->ID, 'agenda_address', true);
	$mode     = (string) get_post_meta($post->ID, 'agenda_mode', true);
	$mode     = in_array($mode, array('offline', 'online', 'hybrid'), true) ? $mode : 'offline';
	$link     = (string) get_post_meta($post->ID, 'agenda_link', true);
	?>
	<style>
		.innhofarm-agenda-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
		.innhofarm-agenda-grid p { margin: 0; }
		.innhofarm-agenda-grid label { display: block; margin-bottom: 4px; font-weight: 600; }
		.innhofarm-agenda-grid input, .innhofarm-agenda-grid select, .innhofarm-agenda-grid textarea { width: 100%; }
		@media (max-width: 782px) { .innhofarm-agenda-grid { grid-template-columns: 1fr; } }
	</style>
	<div class="innhofarm-agenda-grid">
		<p>
			<label for="agenda_start">Tanggal mulai</label>
			<input type="date" id="agenda_start" name="agenda_start" value="<?php echo esc_attr($start); ?>" required />
		</p>
		<p>
			<label for="agenda_end">Tanggal selesai (opsional)</label>
			<input type="date" id="agenda_end" name="agenda_end" value="<?php echo esc_attr($end); ?>" />
		</p>
		<p>
			<label for="agenda_time">Waktu (opsional)</label>
			<input type="text" id="agenda_time" name="agenda_time" value="<?php echo esc_attr($time); ?>" placeholder="08.00 – 12.00 WIB" />
		</p>
		<p>
			<label for="agenda_location">Lokasi (opsional)</label>
			<input type="text" id="agenda_location" name="agenda_location" value="<?php echo esc_attr($location); ?>" placeholder="Aula Desa Dewasari" />
		</p>
		<p style="grid-column: 1 / -1;">
			<label for="agenda_address">Alamat / keterangan lokasi (opsional)</label>
			<textarea id="agenda_address" name="agenda_address" rows="2"><?php echo esc_textarea($address); ?></textarea>
		</p>
		<p>
			<label for="agenda_mode">Mode kegiatan</label>
			<select id="agenda_mode" name="agenda_mode">
				<option value="offline" <?php selected($mode, 'offline'); ?>>Offline / tatap muka</option>
				<option value="online" <?php selected($mode, 'online'); ?>>Online / daring</option>
				<option value="hybrid" <?php selected($mode, 'hybrid'); ?>>Hibrida</option>
			</select>
		</p>
		<p>
			<label for="agenda_link">Tautan pendaftaran / informasi (opsional)</label>
			<input type="url" id="agenda_link" name="agenda_link" value="<?php echo esc_attr($link); ?>" placeholder="https://..." />
		</p>
	</div>
	<p class="description" style="margin-top: 12px;">Tanggal mulai dipakai untuk mengurutkan agenda mendatang. Kosongkan tanggal selesai jika agenda hanya satu hari.</p>
	<?php
}

add_action(
	'add_meta_boxes',
	function () {
		add_meta_box(
			'innhofarm-agenda-details',
			'Detail Agenda',
			'innhofarm_headless_render_agenda_meta_box',
			'agenda',
			'normal',
			'high'
		);
	}
);

add_action(
	'save_post_agenda',
	function ($post_id, $post) {
		if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
			return;
		}
		if (wp_is_post_revision($post_id)) {
			return;
		}
		$nonce = isset($_POST['innhofarm_headless_agenda_nonce']) ? sanitize_text_field(wp_unslash($_POST['innhofarm_headless_agenda_nonce'])) : '';
		if (!wp_verify_nonce($nonce, 'innhofarm_headless_agenda_meta')) {
			return;
		}
		if (!current_user_can('edit_post', $post_id)) {
			return;
		}

		$fields = array(
			'agenda_start'    => 'innhofarm_headless_sanitize_date',
			'agenda_end'      => 'innhofarm_headless_sanitize_date',
			'agenda_time'     => 'sanitize_text_field',
			'agenda_location' => 'sanitize_text_field',
			'agenda_address'  => 'sanitize_textarea_field',
			'agenda_mode'     => 'innhofarm_headless_sanitize_agenda_mode',
			'agenda_link'     => 'esc_url_raw',
		);
		foreach ($fields as $meta_key => $sanitize_callback) {
			$raw   = isset($_POST[$meta_key]) ? wp_unslash($_POST[$meta_key]) : '';
			$value = call_user_func($sanitize_callback, $raw);
			if ($value !== '' && $value !== null) {
				update_post_meta($post_id, $meta_key, $value);
			} else {
				delete_post_meta($post_id, $meta_key);
			}
		}
	},
	10,
	2
);

/* Kolom Tanggal & Lokasi pada daftar Agenda di WP Admin. */
add_filter(
	'manage_agenda_posts_columns',
	function ($columns) {
		$new = array();
		foreach ($columns as $key => $label) {
			$new[$key] = $label;
			if ($key === 'title') {
				$new['agenda_start']    = 'Tanggal';
				$new['agenda_location'] = 'Lokasi';
			}
		}
		return $new;
	}
);

add_action(
	'manage_agenda_posts_custom_column',
	function ($column, $post_id) {
		if ($column === 'agenda_start') {
			$start = (string) get_post_meta($post_id, 'agenda_start', true);
			$end   = (string) get_post_meta($post_id, 'agenda_end', true);
			if (!$start) {
				echo '—';
			} else {
				echo esc_html($start . ($end && $end !== $start ? ' – ' . $end : ''));
			}
		} elseif ($column === 'agenda_location') {
			$location = (string) get_post_meta($post_id, 'agenda_location', true);
			echo $location ? esc_html($location) : '—';
		}
	},
	10,
	2
);

/* -------------------------------------------------------------------------
 * 0c. Custom post type "Video" (Reels & Story Kegiatan) — dikelola dari WP
 * ---------------------------------------------------------------------- */

function innhofarm_headless_sanitize_video_url($value) {
	$value = trim((string) $value);
	if ($value === '') {
		return '';
	}
	return esc_url_raw($value);
}

function innhofarm_headless_sanitize_video_aspect($value) {
	$value = strtolower(trim((string) $value));
	return in_array($value, array('vertical', 'landscape'), true) ? $value : 'vertical';
}

add_action(
	'init',
	function () {
		register_post_type(
			'video',
			array(
				'labels'       => array(
					'name'          => 'Video',
					'singular_name' => 'Video',
					'menu_name'     => 'Video',
					'add_new_item'  => 'Tambah Video',
					'edit_item'     => 'Edit Video',
					'new_item'      => 'Video Baru',
					'view_item'     => 'Lihat Video',
					'search_items'  => 'Cari Video',
					'not_found'     => 'Belum ada video',
				),
				'public'       => true,
				'show_in_rest' => true,
				'rest_base'    => 'video',
				'has_archive'  => false,
				'rewrite'      => array('slug' => 'video'),
				'menu_icon'    => 'dashicons-video-alt3',
				'supports'     => array('title', 'editor', 'excerpt', 'thumbnail', 'custom-fields'),
			)
		);

		$meta_fields = array(
			'video_url'      => 'innhofarm_headless_sanitize_video_url',
			'video_duration' => 'sanitize_text_field',
			'video_aspect'   => 'innhofarm_headless_sanitize_video_aspect',
		);
		foreach ($meta_fields as $meta_key => $sanitize_callback) {
			register_post_meta(
				'video',
				$meta_key,
				array(
					'type'              => 'string',
					'single'            => true,
					'show_in_rest'      => true,
					'sanitize_callback' => $sanitize_callback,
					'auth_callback'     => function () {
						return current_user_can('edit_posts');
					},
				)
			);
		}
	}
);

function innhofarm_headless_enqueue_video_admin_assets($hook_suffix): void {
	if (!in_array($hook_suffix, array('post.php', 'post-new.php'), true)) {
		return;
	}
	$screen = function_exists('get_current_screen') ? get_current_screen() : null;
	if (!$screen || $screen->post_type !== 'video') {
		return;
	}
	wp_enqueue_media();
}
add_action('admin_enqueue_scripts', 'innhofarm_headless_enqueue_video_admin_assets');

function innhofarm_headless_render_video_meta_box($post): void {
	wp_nonce_field('innhofarm_headless_video_meta', 'innhofarm_headless_video_nonce');

	$url      = (string) get_post_meta($post->ID, 'video_url', true);
	$duration = (string) get_post_meta($post->ID, 'video_duration', true);
	$aspect   = (string) get_post_meta($post->ID, 'video_aspect', true);
	$aspect   = in_array($aspect, array('vertical', 'landscape'), true) ? $aspect : 'vertical';
	?>
	<style>
		.innhofarm-video-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
		.innhofarm-video-grid p { margin: 0; }
		.innhofarm-video-grid label { display: block; margin-bottom: 4px; font-weight: 600; }
		.innhofarm-video-grid input, .innhofarm-video-grid select { width: 100%; }
		.innhofarm-video-url { display: flex; gap: 8px; }
		.innhofarm-video-url input { flex: 1; }
		@media (max-width: 782px) { .innhofarm-video-grid { grid-template-columns: 1fr; } .innhofarm-video-url { flex-direction: column; } }
	</style>
	<p>
		<label for="video_url"><strong>URL Video</strong></label>
	</p>
	<div class="innhofarm-video-url">
		<input type="url" id="video_url" name="video_url" value="<?php echo esc_attr($url); ?>" placeholder="https://www.youtube.com/shorts/... atau https://.../video.mp4" />
		<button type="button" class="button" id="innhofarm-video-pick">Pilih dari Media Library</button>
	</div>
	<p class="description">Tempel tautan YouTube/YouTube Shorts, atau pilih file video (MP4/WebM) dari Media Library WordPress.</p>
	<div class="innhofarm-video-grid" style="margin-top: 14px;">
		<p>
			<label for="video_duration">Durasi (opsional)</label>
			<input type="text" id="video_duration" name="video_duration" value="<?php echo esc_attr($duration); ?>" placeholder="00:45" />
		</p>
		<p>
			<label for="video_aspect">Format video</label>
			<select id="video_aspect" name="video_aspect">
				<option value="vertical" <?php selected($aspect, 'vertical'); ?>>Vertikal — Reels/Story (9:16)</option>
				<option value="landscape" <?php selected($aspect, 'landscape'); ?>>Lanskap (16:9)</option>
			</select>
		</p>
	</div>
	<p class="description" style="margin-top: 12px;">Featured image dipakai sebagai cover/thumbnail; Excerpt sebagai caption; konten sebagai deskripsi.</p>
	<script>
		(function () {
			function initVideoPicker() {
				var btn = document.getElementById('innhofarm-video-pick');
				if (!btn || !window.wp || !wp.media) {
					return;
				}
				btn.addEventListener('click', function (event) {
					event.preventDefault();
					var frame = wp.media({
						title: 'Pilih video',
						button: { text: 'Gunakan video ini' },
						library: { type: 'video' },
						multiple: false,
					});
					frame.on('select', function () {
						var selection = frame.state().get('selection').first();
						if (!selection) {
							return;
						}
						var attachment = selection.toJSON();
						var input = document.getElementById('video_url');
						if (input && attachment.url) {
							input.value = attachment.url;
						}
					});
					frame.open();
				});
			}
			if (document.readyState === 'loading') {
				document.addEventListener('DOMContentLoaded', initVideoPicker);
			} else {
				initVideoPicker();
			}
		})();
	</script>
	<?php
}

add_action(
	'add_meta_boxes',
	function () {
		add_meta_box(
			'innhofarm-video-details',
			'Detail Video',
			'innhofarm_headless_render_video_meta_box',
			'video',
			'normal',
			'high'
		);
	}
);

add_action(
	'save_post_video',
	function ($post_id, $post) {
		if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
			return;
		}
		if (wp_is_post_revision($post_id)) {
			return;
		}
		$nonce = isset($_POST['innhofarm_headless_video_nonce']) ? sanitize_text_field(wp_unslash($_POST['innhofarm_headless_video_nonce'])) : '';
		if (!wp_verify_nonce($nonce, 'innhofarm_headless_video_meta')) {
			return;
		}
		if (!current_user_can('edit_post', $post_id)) {
			return;
		}

		$fields = array(
			'video_url'      => 'innhofarm_headless_sanitize_video_url',
			'video_duration' => 'sanitize_text_field',
			'video_aspect'   => 'innhofarm_headless_sanitize_video_aspect',
		);
		foreach ($fields as $meta_key => $sanitize_callback) {
			$raw   = isset($_POST[$meta_key]) ? wp_unslash($_POST[$meta_key]) : '';
			$value = call_user_func($sanitize_callback, $raw);
			if ($value !== '' && $value !== null) {
				update_post_meta($post_id, $meta_key, $value);
			} else {
				delete_post_meta($post_id, $meta_key);
			}
		}
	},
	10,
	2
);

/* Kolom Media & Durasi pada daftar Video di WP Admin. */
add_filter(
	'manage_video_posts_columns',
	function ($columns) {
		$new = array();
		foreach ($columns as $key => $label) {
			$new[$key] = $label;
			if ($key === 'title') {
				$new['video_media']    = 'Media';
				$new['video_duration'] = 'Durasi';
			}
		}
		return $new;
	}
);

add_action(
	'manage_video_posts_custom_column',
	function ($column, $post_id) {
		if ($column === 'video_media') {
			$url = (string) get_post_meta($post_id, 'video_url', true);
			if (!$url) {
				echo '—';
			} elseif (preg_match('/(youtube\.com|youtu\.be)/i', $url)) {
				echo 'YouTube';
			} else {
				echo 'File video';
			}
		} elseif ($column === 'video_duration') {
			$duration = (string) get_post_meta($post_id, 'video_duration', true);
			echo $duration ? esc_html($duration) : '—';
		}
	},
	10,
	2
);

/* -------------------------------------------------------------------------
 * 1. Webhook revalidasi on-demand ke Next.js
 * ---------------------------------------------------------------------- */

function innhofarm_headless_post_types(): array {
        return apply_filters('innhofarm_headless_post_types', array('post', 'page', 'dokumentasi', 'agenda', 'video'));
}

/** Tipe yang dikirim ke webhook (termasuk attachment untuk galeri). */
function innhofarm_headless_is_webhook_type(string $post_type): bool {
	return in_array($post_type, innhofarm_headless_post_types(), true) || $post_type === 'attachment';
}

/**
 * Kirim payload JSON ke Route Handler /api/revalidate (non-blocking agar
 * proses simpan di editor tidak melambat).
 */
function innhofarm_headless_send_webhook(array $payload): void {
	if (!defined('HEADLESS_REVALIDATE_URL') || !defined('HEADLESS_REVALIDATE_SECRET')) {
		return;
	}
	if (empty(HEADLESS_REVALIDATE_URL) || empty(HEADLESS_REVALIDATE_SECRET)) {
		return;
	}

	$response = wp_remote_post(
		HEADLESS_REVALIDATE_URL,
		array(
			'timeout'  => 0.01,
			'blocking' => false,
			'headers'  => array(
				'Content-Type'     => 'application/json',
				'x-webhook-secret' => HEADLESS_REVALIDATE_SECRET,
			),
			'body'     => wp_json_encode($payload),
		)
	);

	if (is_wp_error($response) && defined('WP_DEBUG') && WP_DEBUG) {
		error_log('[innhofarm-headless] Webhook gagal: ' . $response->get_error_message());
	}
}

/* Simpan slug lama sebelum update (untuk me-revalidate slug lama). */
add_action(
	'post_updated',
	function ($post_id, $post_after, $post_before) {
		if (!$post_after instanceof WP_Post) {
			return;
		}
		if (!in_array($post_after->post_type, innhofarm_headless_post_types(), true)) {
			return;
		}
		$GLOBALS['innhofarm_headless_old_slugs'][$post_id] = $post_before->post_name;
	},
	10,
	3
);

/* Kirim webhook saat post/page/dokumentasi/attachment dibuat atau diubah. */
add_action(
	'save_post',
	function ($post_id, $post, $update) {
		if (wp_is_post_revision($post_id) || wp_is_post_autosave($post_id)) {
			return;
		}
		if (!$post instanceof WP_Post) {
			return;
		}
		if (!innhofarm_headless_is_webhook_type($post->post_type)) {
			return;
		}
		if ($post->post_type !== 'attachment' && in_array($post->post_status, array('auto-draft', 'inherit'), true)) {
			return;
		}

		static $sent = array();
		if (isset($sent[$post_id])) {
			return;
		}
		$sent[$post_id] = true;

		$old_slug = null;
		if (isset($GLOBALS['innhofarm_headless_old_slugs'][$post_id])) {
			$old_slug = $GLOBALS['innhofarm_headless_old_slugs'][$post_id];
			unset($GLOBALS['innhofarm_headless_old_slugs'][$post_id]);
		}

		innhofarm_headless_send_webhook(
			array(
				'action'      => 'save',
				'post_id'     => (int) $post_id,
				'post_type'   => $post->post_type,
				'post_status' => $post->post_status,
				'slug'        => $post->post_name,
				'old_slug'    => ($old_slug && $old_slug !== $post->post_name) ? $old_slug : null,
			)
		);
	},
	10,
	3
);

/* Kirim webhook saat konten dihapus permanen. */
add_action(
	'before_delete_post',
	function ($post_id) {
		$post = get_post($post_id);
		if (!$post instanceof WP_Post) {
			return;
		}
		if (!innhofarm_headless_is_webhook_type($post->post_type)) {
			return;
		}
		innhofarm_headless_send_webhook(
			array(
				'action'      => 'delete',
				'post_id'     => (int) $post_id,
				'post_type'   => $post->post_type,
				'post_status' => 'deleted',
				'slug'        => $post->post_name,
			)
		);
	}
);

/* Perubahan kategori/tagar -> revalidate daftar berita / dokumentasi. */
function innhofarm_headless_handle_term_change($term_id, $tt_id, $taxonomy): void {
        if (!in_array($taxonomy, array('category', 'post_tag', 'kategori_dokumentasi'), true)) {
                return;
        }
        $term = get_term($term_id, $taxonomy);
        innhofarm_headless_send_webhook(
                array(
                        'action'   => 'term',
                        'taxonomy' => $taxonomy,
                        'term_id'  => (int) $term_id,
                        'slug'     => ($term && !is_wp_error($term)) ? $term->slug : '',
                )
        );
}
add_action('edited_term', 'innhofarm_headless_handle_term_change', 10, 3);
add_action('created_term', 'innhofarm_headless_handle_term_change', 10, 3);
add_action('delete_term', 'innhofarm_headless_handle_term_change', 10, 3);

/* Perubahan komentar (kirim/ubah status/hapus) -> revalidate cache komentar. */
function innhofarm_headless_handle_comment_change($comment_id, $comment = null): void {
        if (!$comment instanceof WP_Comment) {
                $comment = get_comment($comment_id);
        }
        if (!$comment || !$comment->comment_post_ID) {
                return;
        }
        innhofarm_headless_send_webhook(
                array(
                        'action'  => 'comment',
                        'post_id' => (int) $comment->comment_post_ID,
                )
        );
}
function innhofarm_headless_handle_comment_status($comment_id, $status): void {
        innhofarm_headless_handle_comment_change($comment_id);
}
add_action('wp_insert_comment', 'innhofarm_headless_handle_comment_change', 10, 2);
add_action('edit_comment', 'innhofarm_headless_handle_comment_change', 10, 2);
add_action('deleted_comment', 'innhofarm_headless_handle_comment_change', 10, 2);
add_action('wp_set_comment_status', 'innhofarm_headless_handle_comment_status', 10, 2);

/* Perubahan profil penulis -> revalidate cache penulis & berita. */
function innhofarm_headless_handle_author_change($user_id): void {
	$user = get_userdata($user_id);
	if (!$user instanceof WP_User) {
		return;
	}
	innhofarm_headless_send_webhook(
		array(
			'action' => 'author',
			'slug'   => $user->user_nicename,
		)
	);
}
add_action('profile_update', 'innhofarm_headless_handle_author_change', 10, 1);
add_action('user_register', 'innhofarm_headless_handle_author_change', 10, 1);

/* -------------------------------------------------------------------------
 * 2. Tautan Preview di WordPress -> /api/draft (Next.js Draft Mode)
 * ---------------------------------------------------------------------- */

add_filter(
	'preview_post_link',
	function ($url, $post) {
		if (!defined('HEADLESS_DRAFT_URL') || !defined('HEADLESS_DRAFT_SECRET')) {
			return $url;
		}
		if (!$post instanceof WP_Post) {
			return $url;
		}
		if (!in_array($post->post_type, innhofarm_headless_post_types(), true)) {
			return $url;
		}

		return add_query_arg(
			array(
				'secret' => HEADLESS_DRAFT_SECRET,
				'id'     => (int) $post->ID,
				'type'   => $post->post_type,
			),
			HEADLESS_DRAFT_URL
		);
	},
	10,
	2
);

/* -------------------------------------------------------------------------
 * 3. Headless redirect (OPT-IN) — arahkan pengunjung front-end WP ke Next.js
 * ---------------------------------------------------------------------- */

add_action(
	'template_redirect',
	function () {
		if (!defined('HEADLESS_REDIRECT_ENABLED') || !HEADLESS_REDIRECT_ENABLED) {
			return;
		}
		if (!defined('HEADLESS_SITE_URL') || empty(HEADLESS_SITE_URL)) {
			return;
		}
		if (is_admin() || wp_doing_ajax() || wp_doing_cron()) {
			return;
		}
		if (defined('REST_REQUEST') && REST_REQUEST) {
			return;
		}
		if (defined('WP_CLI') && WP_CLI) {
			return;
		}

		$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
		if (!in_array($method, array('GET', 'HEAD'), true)) {
			return;
		}

		$request_uri = isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '/';
		$path        = (string) parse_url($request_uri, PHP_URL_PATH);
		$query       = (string) parse_url($request_uri, PHP_URL_QUERY);

		$target = trailingslashit(HEADLESS_SITE_URL);
		if ($path !== '' && $path !== '/') {
			$target .= ltrim($path, '/');
		}
		if ($query !== '') {
			$target .= '?' . $query;
		}

		wp_redirect(esc_url_raw($target), 301);
		exit;
	},
	1
);

/* -------------------------------------------------------------------------
 * 4. Hardening dasar WordPress
 * ---------------------------------------------------------------------- */

/* Matikan XML-RPC & hapus header X-Pingback. */
add_filter('xmlrpc_enabled', '__return_false');
add_filter(
	'wp_headers',
	function ($headers) {
		if (is_array($headers)) {
			unset($headers['X-Pingback']);
		}
		return $headers;
	}
);

/*
 * Batasi REST API konten & media hanya untuk permintaan terautentikasi.
 * Frontend Next.js memakai Application Password (auth: true di lib/wp/queries),
 * sedangkan pengunjung anonim tidak bisa mengambil JSON mentah dokumentasi,
 * video, postingan, halaman, maupun daftar media WordPress.
 */
add_filter(
        'rest_pre_dispatch',
        function ($result, $server, $request) {
                if (is_wp_error($result)) {
                        return $result;
                }
                if (is_user_logged_in()) {
                        return $result;
                }
                $route = $request instanceof WP_REST_Request ? $request->get_route() : '';
                $protected_prefixes = array(
                        '/wp/v2/posts',
                        '/wp/v2/pages',
                        '/wp/v2/media',
                        '/wp/v2/dokumentasi',
                        '/wp/v2/agenda',
                        '/wp/v2/video',
                        '/wp/v2/users',
                        '/wp/v2/search',
                );
                foreach ($protected_prefixes as $prefix) {
                        if ($route === $prefix || strpos($route, $prefix . '/') === 0) {
                                return new WP_Error(
                                        'rest_content_protected',
                                        'Akses konten dan media dibatasi. Silakan gunakan situs resmi.',
                                        array('status' => 401)
                                );
                        }
		}
		return $result;
	},
	10,
	3
);
