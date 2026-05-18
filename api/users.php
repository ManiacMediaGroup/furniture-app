<?php
require_once __DIR__ . '/config.php';

$table = 'users';

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        requireAuth();
        $stmt = $pdo->query("SELECT id, username FROM $table ORDER BY id ASC");
        jsonResponse($stmt->fetchAll());
        break;

    case 'POST':
        requireAuth();
        $body = parseBody();

        if (empty($body['username'])) {
            jsonError('Username is required');
        }
        if (empty($body['password'])) {
            jsonError('Password is required');
        }

        $stmt = $pdo->prepare("SELECT id FROM $table WHERE username = :username LIMIT 1");
        $stmt->execute(['username' => $body['username']]);
        if ($stmt->fetch()) {
            jsonError('Username already exists', 409);
        }

        $hashedPassword = password_hash($body['password'], PASSWORD_DEFAULT);

        $sql = "INSERT INTO $table (username, password) VALUES (:username, :password)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            'username' => $body['username'],
            'password' => $hashedPassword,
        ]);

        jsonResponse(['id' => (int) $pdo->lastInsertId(), 'username' => $body['username']], 201);
        break;

    case 'PUT':
        requireAuth();
        $body = parseBody();

        if (empty($body['id'])) {
            jsonError('ID is required');
        }

        $stmt = $pdo->prepare("SELECT username FROM $table WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $body['id']]);
        $existing = $stmt->fetch();
        if (!$existing) {
            jsonError('User not found', 404);
        }

        if (!empty($body['username']) && $body['username'] !== $existing['username']) {
            $stmt = $pdo->prepare("SELECT id FROM $table WHERE username = :username AND id != :id LIMIT 1");
            $stmt->execute(['username' => $body['username'], 'id' => $body['id']]);
            if ($stmt->fetch()) {
                jsonError('Username already exists', 409);
            }
        }

        $updateData = ['id' => $body['id']];

        if (!empty($body['password'])) {
            $updateData['password'] = password_hash($body['password'], PASSWORD_DEFAULT);
        }
        if (!empty($body['username'])) {
            $updateData['username'] = $body['username'];
        }

        if (isset($updateData['password']) && isset($updateData['username'])) {
            $sql = "UPDATE $table SET username = :username, password = :password WHERE id = :id";
        } elseif (isset($updateData['password'])) {
            $sql = "UPDATE $table SET password = :password WHERE id = :id";
        } elseif (isset($updateData['username'])) {
            $sql = "UPDATE $table SET username = :username WHERE id = :id";
        } else {
            jsonResponse($body);
        }

        $stmt = $pdo->prepare($sql);
        $stmt->execute($updateData);

        jsonResponse(['id' => $body['id'], 'username' => $body['username'] ?? $existing['username']]);
        break;

    case 'DELETE':
        requireAuth();
        $body = parseBody();

        if (empty($body['id'])) {
            jsonError('ID is required');
        }

        $stmt = $pdo->prepare("SELECT id FROM $table WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $body['id']]);
        if (!$stmt->fetch()) {
            jsonError('User not found', 404);
        }

        $stmt = $pdo->prepare("DELETE FROM $table WHERE id = :id");
        $stmt->execute(['id' => $body['id']]);

        jsonResponse(['success' => true, 'id' => $body['id']]);
        break;

    default:
        jsonError('Method not allowed', 405);
        break;
}
