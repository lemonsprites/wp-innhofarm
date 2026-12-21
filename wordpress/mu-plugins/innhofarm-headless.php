<?php
/**
 * Plugin Name: Innhofarm Headless Bridge
 * Description: Jembatan WordPress -> Next.js: webhook revalidasi on-demand, tautan Draft Mode untuk preview, dan hardening dasar.
 * Version: 1.1.0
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
 * 1. Webhook revalidasi on-demand ke Next.js
 * ---------------------------------------------------------------------- */

function innhofarm_headless_post_types(): array {
	return apply_filters('innhofarm_headless_post_types', array('post', 'page', 'dokumentasi'));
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

/* Sembunyikan enumerasi user via REST dari pengunjung anonim. */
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
		if (strpos($route, '/wp/v2/users') === 0) {
			return new WP_Error(
				'rest_user_cannot_view',
				'Akses ke daftar pengguna ditolak.',
				array('status' => 401)
			);
		}
		return $result;
	},
	10,
	3
);
