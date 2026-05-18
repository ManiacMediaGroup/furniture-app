<?php
require_once __DIR__ . '/config.php';

$table = 'products';

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        $categoryId = isset($_GET['category_id']) ? (int)$_GET['category_id'] : null;
        if ($categoryId) {
            $stmt = $pdo->prepare("SELECT * FROM $table WHERE category_id = :category_id ORDER BY id ASC");
            $stmt->execute(['category_id' => $categoryId]);
        } else {
            $stmt = $pdo->query("SELECT * FROM $table ORDER BY id ASC");
        }
        jsonResponse($stmt->fetchAll());
        break;

    case 'POST':
        requireAuth();
        $body = parseBody();

        $sql = "INSERT INTO $table (category_id, tovar_name, tovar_kol, tovar_link)
                VALUES (:category_id, :tovar_name, :tovar_kol, :tovar_link)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            'category_id' => $body['category_id'] ?? null,
            'tovar_name' => $body['tovar_name'] ?? '',
            'tovar_kol' => $body['tovar_kol'] ?? 0,
            'tovar_link' => $body['tovar_link'] ?? '',
        ]);

        $body['id'] = (int) $pdo->lastInsertId();
        jsonResponse($body, 201);
        break;

    case 'PUT':
        requireAuth();
        $body = parseBody();

        if (empty($body['id'])) {
            jsonError('ID is required');
        }

        $sql = "UPDATE $table SET
                category_id = :category_id,
                tovar_name = :tovar_name,
                tovar_kol = :tovar_kol,
                tovar_link = :tovar_link
                WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            'id' => $body['id'],
            'category_id' => $body['category_id'] ?? null,
            'tovar_name' => $body['tovar_name'] ?? '',
            'tovar_kol' => $body['tovar_kol'] ?? 0,
            'tovar_link' => $body['tovar_link'] ?? '',
        ]);

        if ($stmt->rowCount() === 0) {
            jsonError('Product not found', 404);
        }

        jsonResponse($body);
        break;

    case 'DELETE':
        requireAuth();
        $body = parseBody();

        if (empty($body['id'])) {
            jsonError('ID is required');
        }

        $stmt = $pdo->prepare("DELETE FROM $table WHERE id = :id");
        $stmt->execute(['id' => $body['id']]);

        if ($stmt->rowCount() === 0) {
            jsonError('Product not found', 404);
        }

        jsonResponse(['success' => true, 'id' => $body['id']]);
        break;

    default:
        jsonError('Method not allowed', 405);
        break;
}
