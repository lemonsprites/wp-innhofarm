<?php
/**
 * Endpoint deploy cepat untuk cPanel (FTP-only):
 * - GitHub Actions mengunggah SATU file `build.zip` ke Application root Next.js (mis. /home/USER/nextapp).
 * - Script ini (dipanggil via POST + header X-Deploy-Token) mengganti seluruh isi
 *   Application root lama dengan isi build.zip (kecuali folder `tmp/` dan `build.zip`),
 *   menghapus build.zip, lalu menyentuh tmp/restart.txt agar cPanel Node.js App restart.
 *
 * CARA PASANG (sekali saja):
 * 1. Salin file ini ke docroot subdomain PHP (mis. docroot cms.innhofarm.org) lewat cPanel File Manager.
 *    Contoh URL: https://cms.innhofarm.org/deploy-unzip.php
 * 2. Ganti DEPLOY_TOKEN di bawah dengan token acak panjang (min. 32 karakter, disarankan 64 hex):
 *    openssl rand -hex 32
 *    Simpan nilai yang sama di GitHub Secret `DEPLOY_TOKEN`.
 * 3. Ganti TARGET_DIR dengan path absolut Application root Next.js (mis. /home/USER/nextapp).
 * 4. Simpan GitHub Secret `DEPLOY_URL` = https://cms.innhofarm.org/deploy-unzip.php
 * 5. Setelah deploy, disarankan rename file ini (mis. tambahkan suffix acak) dan sesuaikan DEPLOY_URL,
 *    atau hapus jika tidak lagi dipakai.
 *
 * Keamanan: hanya menerima POST + token di header (tidak lewat query string agar tidak tercatat di log),
 * target & nama arsip di-hardcode, menolak entri zip dengan path traversal, dan tidak pernah mengeksekusi
 * perintah shell. Wajib memakai HTTPS.
 */

declare(strict_types=1);

const DEPLOY_TOKEN = 'GANTI-DENGAN-TOKEN-ACAK-64-KARAKTER';
const TARGET_DIR = '/home/innhofar/nextapp';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/** Hapus file/folder secara rekursif (termasuk symlink) dengan aman. */
function deletePath(string $path): void
{
    if (is_link($path) || is_file($path)) {
        @unlink($path);
        return;
    }
    if (!is_dir($path)) {
        return;
    }

    try {
        $iterator = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($path, FilesystemIterator::SKIP_DOTS),
            RecursiveIteratorIterator::CHILD_FIRST
        );
        foreach ($iterator as $item) {
            if ($item->isDir() && !$item->isLink()) {
                @rmdir($item->getPathname());
            } else {
                @unlink($item->getPathname());
            }
        }
    } catch (Exception $e) {
        // Abaikan error pembersihan; tetap lanjut ke ekstraksi.
    }
    @rmdir($path);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Metode harus POST.']);
}

if (DEPLOY_TOKEN === 'GANTI-DENGAN-TOKEN-ACAK-64-KARAKTER' || strlen(DEPLOY_TOKEN) < 32) {
    respond(503, ['ok' => false, 'error' => 'DEPLOY_TOKEN belum dikonfigurasi di server.']);
}

$provided = $_SERVER['HTTP_X_DEPLOY_TOKEN'] ?? '';
if (!is_string($provided) || !hash_equals(DEPLOY_TOKEN, $provided)) {
    respond(401, ['ok' => false, 'error' => 'Token tidak valid.']);
}

if (!class_exists('ZipArchive')) {
    respond(500, ['ok' => false, 'error' => 'Ekstensi PHP ZipArchive tidak tersedia di server.']);
}

if (!is_dir(TARGET_DIR)) {
    respond(500, ['ok' => false, 'error' => 'TARGET_DIR tidak ditemukan. Periksa konfigurasi script.']);
}

$target = realpath(TARGET_DIR);
if ($target === false || !is_writable($target)) {
    respond(500, ['ok' => false, 'error' => 'TARGET_DIR tidak dapat ditulis. Periksa izin folder.']);
}

$zipPath = $target . '/build.zip';
if (!is_file($zipPath)) {
    respond(404, ['ok' => false, 'error' => 'build.zip tidak ditemukan di Application root.']);
}

@set_time_limit(240);
ignore_user_abort(true);

$zip = new ZipArchive();
if ($zip->open($zipPath) !== true) {
    respond(422, ['ok' => false, 'error' => 'build.zip tidak dapat dibuka.']);
}

// Validasi seluruh entri sebelum ekstrak: tolak path absolut, null byte, dan "..".
for ($i = 0; $i < $zip->numFiles; $i++) {
    $name = (string) $zip->getNameIndex($i);
    if (
        $name === ''
        || substr($name, 0, 1) === '/'
        || strpos($name, "\0") !== false
        || preg_match('#(^|/)\.\.(/|$)#', $name) === 1
    ) {
        $zip->close();
        respond(422, ['ok' => false, 'error' => 'Arsip berisi path yang tidak aman.']);
    }
}

// Pastikan arsip berisi file inti standalone sebelum build lama dihapus.
$requiredEntries = [
    'server.js',
    'package.json',
    'node_modules/next/package.json',
    'node_modules/react/package.json',
];
foreach ($requiredEntries as $required) {
    if ($zip->locateName($required) === false) {
        $zip->close();
        respond(422, ['ok' => false, 'error' => 'build.zip tidak lengkap: ' . $required . ' tidak ditemukan.']);
    }
}

// Bersihkan seluruh isi Application root lama agar file/folder yang sudah tidak
// dipakai (node_modules lama, file public lama, sisa route lama, dll.) ikut terhapus.
// Yang dipertahankan hanya build.zip (sedang diproses) dan folder tmp/ (restart Passenger).
$oldEntries = [];
foreach (new FilesystemIterator($target, FilesystemIterator::SKIP_DOTS) as $entry) {
    $oldEntries[] = $entry->getPathname();
}
foreach ($oldEntries as $oldPath) {
    $entryName = basename($oldPath);
    if ($entryName === 'build.zip' || $entryName === 'tmp') {
        continue;
    }
    deletePath($oldPath);
}

if (!$zip->extractTo($target)) {
    $zip->close();
    respond(500, ['ok' => false, 'error' => 'Ekstraksi build.zip gagal.']);
}

$extracted = $zip->numFiles;
$zip->close();
@unlink($zipPath);

// Restart cPanel Node.js App (Passenger) dengan menyentuh tmp/restart.txt.
$tmpDir = $target . '/tmp';
if (!is_dir($tmpDir)) {
    @mkdir($tmpDir, 0755, true);
}
@file_put_contents($tmpDir . '/restart.txt', 'restart-' . gmdate('YmdHis'));

respond(200, [
    'ok' => true,
    'extracted' => $extracted,
    'restarted' => true,
]);
