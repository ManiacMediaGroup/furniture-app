<?php
require_once __DIR__ . '/config.php';

switch ($_SERVER['REQUEST_METHOD']) {
    case 'POST':
        $body = parseBody();

        if (empty($body['username']) || empty($body['password'])) {
            jsonError('Username and password are required');
        }

        $stmt = $pdo->prepare("SELECT id, username, password FROM users WHERE username = :username LIMIT 1");
        $stmt->execute(['username' => $body['username']]);
        $user = $stmt->fetch();

        if ($user && password_verify($body['password'], $user['password'])) {
            session_name('furniture_app_session');
            session_start();
            $_SESSION['admin_logged_in'] = true;
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];

            jsonResponse([
                'success' => true,
                'user' => ['username' => $user['username']]
            ]);
        } else {
            jsonError('Invalid username or password', 401);
        }
        break;

    case 'GET':
        session_name('furniture_app_session');
        session_start();

        if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
            jsonResponse([
                'authenticated' => true,
                'user' => ['username' => $_SESSION['username']]
            ]);
        } else {
            jsonResponse(['authenticated' => false, 'user' => null]);
        }
        break;

    case 'DELETE':
        session_name('furniture_app_session');
        session_start();
        session_destroy();
        jsonResponse(['success' => true, 'message' => 'Logged out']);
        break;

    default:
        jsonError('Method not allowed', 405);
        break;
}
