<?php
require_once __DIR__ . '/config.php';

$table = 'projects';

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':
        $archived = isset($_GET['archived']) ? (int)$_GET['archived'] : null;
        if ($archived === 0 || $archived === 1) {
            $stmt = $pdo->prepare("SELECT * FROM $table WHERE archived = :archived ORDER BY id ASC");
            $stmt->execute(['archived' => $archived]);
        } else {
            $stmt = $pdo->query("SELECT * FROM $table ORDER BY id ASC");
        }
        jsonResponse($stmt->fetchAll());
        break;

    case 'POST':
        requireAuth();
        $body = parseBody();

        $sql = "INSERT INTO $table (project_name, client_FIO, client_address, client_phone, dogovor_date, dogovor_cost, dogovor_srok, dogovor_prib, dogovor_tech, dogovor_proizv, dogovor_furnitura, dogovor_ustanovka)
                VALUES (:project_name, :client_FIO, :client_address, :client_phone, :dogovor_date, :dogovor_cost, :dogovor_srok, :dogovor_prib, :dogovor_tech, :dogovor_proizv, :dogovor_furnitura, :dogovor_ustanovka)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            'project_name' => $body['project_name'] ?? '',
            'client_FIO' => $body['client_FIO'] ?? '',
            'client_address' => $body['client_address'] ?? null,
            'client_phone' => $body['client_phone'] ?? null,
            'dogovor_date' => $body['dogovor_date'] ?? date('Y-m-d'),
            'dogovor_cost' => $body['dogovor_cost'] ?? 0,
            'dogovor_srok' => $body['dogovor_srok'] ?? null,
            'dogovor_prib' => $body['dogovor_prib'] ?? 0,
            'dogovor_tech' => $body['dogovor_tech'] ?? 'Не отправлен',
            'dogovor_proizv' => $body['dogovor_proizv'] ?? 'Не отправлен',
            'dogovor_furnitura' => $body['dogovor_furnitura'] ?? 'В наличии',
            'dogovor_ustanovka' => $body['dogovor_ustanovka'] ?? 'Не установлен',
        ]);

        $body['id'] = (int) $pdo->lastInsertId();
        $body['archived'] = 0;
        jsonResponse($body, 201);
        break;

    case 'PUT':
        requireAuth();
        $body = parseBody();

        if (empty($body['id'])) {
            jsonError('ID is required');
        }

        $fields = [];
        $params = ['id' => $body['id']];
        foreach (['project_name', 'client_FIO', 'client_address', 'client_phone', 'dogovor_date', 'dogovor_cost', 'dogovor_srok', 'dogovor_prib', 'dogovor_tech', 'dogovor_proizv', 'dogovor_furnitura', 'dogovor_ustanovka', 'archived'] as $f) {
            if (array_key_exists($f, $body)) {
                $fields[] = "$f = :$f";
                $params[$f] = $body[$f];
            }
        }
        if (empty($fields)) {
            jsonError('No fields to update');
        }

        $sql = "UPDATE $table SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);

        if ($stmt->rowCount() === 0 && !array_key_exists('archived', $body)) {
            jsonError('Project not found', 404);
        }

        $stmt = $pdo->prepare("SELECT * FROM $table WHERE id = :id");
        $stmt->execute(['id' => $body['id']]);
        $project = $stmt->fetch();
        if (!$project) {
            jsonError('Project not found', 404);
        }
        jsonResponse($project);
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
            jsonError('Project not found', 404);
        }

        jsonResponse(['success' => true, 'id' => $body['id']]);
        break;

    default:
        jsonError('Method not allowed', 405);
        break;
}
