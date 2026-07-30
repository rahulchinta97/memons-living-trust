<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';

if (is_logged_in()) redirect('index.php');

$error = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (admin_login((string)($_POST['password'] ?? ''))) {
        redirect('index.php');
    }
    $error = 'That password is not right. Try again.';
}
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Sign in — Memons Living Trust admin</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c3054;
    color:#16283a;font:16px/1.6 "Segoe UI",system-ui,sans-serif;padding:1rem}
  .box{background:#fff;border-radius:10px;padding:2rem;width:min(24rem,100%);
    box-shadow:0 20px 40px -8px rgba(0,0,0,.35)}
  h1{font-size:1.25rem;margin:0 0 .25rem}
  p.sub{color:#576b7d;font-size:.9rem;margin:0 0 1.5rem}
  label{display:block;font-size:.75rem;text-transform:uppercase;letter-spacing:.05em;
    color:#576b7d;font-weight:700;margin-bottom:.35rem}
  input{width:100%;font:inherit;padding:.65rem .7rem;border:1px solid #d5dde4;
    border-radius:5px;box-sizing:border-box}
  input:focus{outline:2px solid #609c30;outline-offset:1px}
  button{width:100%;margin-top:1rem;font:inherit;font-weight:700;padding:.75rem;
    background:#47741f;color:#fff;border:0;border-radius:5px;cursor:pointer;min-height:46px}
  button:hover{background:#3a5f18}
  .err{background:#fdf0ed;border:1px solid #e0b4aa;color:#a32a1a;padding:.6rem .75rem;
    border-radius:5px;font-size:.9rem;margin-bottom:1rem}
</style>
</head>
<body>
  <form class="box" method="post" autocomplete="off">
    <h1>Memons Living Trust</h1>
    <p class="sub">Website admin</p>
    <?php if ($error): ?><p class="err"><?= e($error) ?></p><?php endif; ?>
    <label for="p">Password</label>
    <input id="p" name="password" type="password" required autofocus>
    <button type="submit">Sign in</button>
  </form>
</body>
</html>
