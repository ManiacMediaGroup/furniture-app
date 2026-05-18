<?php
require_once __DIR__ . '/config.php';

$table = 'product_categories';

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM $table ORDER BY id ASC");
        jsonResponse($stmt->fetchAll());
        break;

    case 'POST':
        requireAuth();
        $body = parseBody();
        if (empty($body['name'])) {
            jsonError('Category name is required');
        }
        $stmt = $pdo->prepare("INSERT INTO $table (name) VALUES (:name)");
        $stmt->execute(['name' => $body['name']]);
        jsonResponse(['id' => (int) $pdo->lastInsertId(), 'name' => $body['name']], 201);
        break;

    case 'PUT':
        requireAuth();
        $body = parseBody();
        if (empty($body['id'])) jsonError('ID is required');
        $stmt = $pdo->prepare("UPDATE $table SET name = :name WHERE id = :id");
        $stmt->execute(['id' => $body['id'], 'name' => $body['name'] ?? '']);
        if ($stmt->rowCount() === 0) jsonError('Category not found', 404);
        jsonResponse($body);
        break;

    case 'DELETE':
        requireAuth();
        $body = parseBody();
        if (empty($body['id'])) jsonError('ID is required');
        $stmt = $pdo->prepare("DELETE FROM $table WHERE id = :id");
        $stmt->execute(['id' => $body['id']]);
        if ($stmt->rowCount() === 0) jsonError('Category not found', 404);
        jsonResponse(['success' => true, 'id' => $body['id']]);
        break;

    default:
        jsonError('Method not allowed', 405);
}
