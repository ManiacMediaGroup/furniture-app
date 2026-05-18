<?php
require_once __DIR__ . '/config.php';

$uploadDir = __DIR__ . '/uploads/';

if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        if (isset($_GET['download'])) {
            $stmt = $pdo->prepare("SELECT * FROM project_files WHERE id = :id");
            $stmt->execute(['id' => (int)$_GET['download']]);
            $file = $stmt->fetch();

            if (!$file) {
                jsonError('File not found', 404);
            }

            $path = $uploadDir . $file['file_name'];
            if (!file_exists($path)) {
                jsonError('File not found on disk', 404);
            }

            header('Content-Type: ' . $file['mime_type']);
            header('Content-Disposition: attachment; filename="' . $file['original_name'] . '"');
            header('Content-Length: ' . filesize($path));
            readfile($path);
            exit;
        }

        $projectId = isset($_GET['project_id']) ? (int)$_GET['project_id'] : 0;
        if ($projectId <= 0) {
            jsonError('Project ID is required');
        }

        $stmt = $pdo->prepare("SELECT id, project_id, original_name, file_size, mime_type, uploaded_at FROM project_files WHERE project_id = :project_id ORDER BY uploaded_at DESC");
        $stmt->execute(['project_id' => $projectId]);
        jsonResponse($stmt->fetchAll());
        break;

    case 'POST':
        requireAuth();

        $projectId = isset($_POST['project_id']) ? (int)$_POST['project_id'] : 0;
        if ($projectId <= 0) {
            jsonError('Project ID is required');
        }

        if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            jsonError('File upload failed');
        }

        $file = $_FILES['file'];
        $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
        $uniqueName = uniqid('file_', true) . '.' . $ext;
        $destPath = $uploadDir . $uniqueName;

        if (!move_uploaded_file($file['tmp_name'], $destPath)) {
            jsonError('Failed to save file', 500);
        }

        $stmt = $pdo->prepare("INSERT INTO project_files (project_id, file_name, original_name, file_size, mime_type) VALUES (:project_id, :file_name, :original_name, :file_size, :mime_type)");
        $stmt->execute([
            'project_id' => $projectId,
            'file_name' => $uniqueName,
            'original_name' => $file['name'],
            'file_size' => $file['size'],
            'mime_type' => $file['type'] ?: 'application/octet-stream',
        ]);

        $fileId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT id, project_id, original_name, file_size, mime_type, uploaded_at FROM project_files WHERE id = :id");
        $stmt->execute(['id' => $fileId]);

        jsonResponse($stmt->fetch(), 201);
        break;

    case 'DELETE':
        requireAuth();
        $body = parseBody();

        if (empty($body['id'])) {
            jsonError('File ID is required');
        }

        $stmt = $pdo->prepare("SELECT * FROM project_files WHERE id = :id");
        $stmt->execute(['id' => (int)$body['id']]);
        $file = $stmt->fetch();

        if (!$file) {
            jsonError('File not found', 404);
        }

        $path = $uploadDir . $file['file_name'];
        if (file_exists($path)) {
            unlink($path);
        }

        $stmt = $pdo->prepare("DELETE FROM project_files WHERE id = :id");
        $stmt->execute(['id' => $file['id']]);

        jsonResponse(['success' => true, 'id' => $file['id']]);
        break;

    default:
        jsonError('Method not allowed', 405);
        break;
}
