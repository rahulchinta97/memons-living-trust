<?php
/* Shared chrome for every admin page. Expects $title and $data. */
$flashMsg = flash();
$nav = [
  'index.php'      => 'Homes',
  'properties.php' => 'Properties',
  'office.php'     => 'Office details',
];
$here = basename($_SERVER['PHP_SELF']);
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?= e($title ?? 'Admin') ?> — Memons Living Trust</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  :root{
    --navy:#0c3054; --navy-deep:#08203a; --green:#609c30; --green-deep:#47741f;
    --ink:#16283a; --muted:#576b7d; --line:#d5dde4; --bg:#f4f7f9; --white:#fff;
    --red:#a32a1a;
  }
  *,*::before,*::after{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);
    font:16px/1.6 "Segoe UI",system-ui,-apple-system,sans-serif}
  a{color:#1d5a86}
  .top{background:var(--navy);color:#fff;padding:.9rem 0}
  .wrap{max-width:1100px;margin:0 auto;padding:0 1rem}
  .top__in{display:flex;align-items:center;gap:1rem;flex-wrap:wrap}
  .top__brand{font-weight:700;font-size:1.05rem;margin-right:auto}
  .top__brand small{display:block;font-weight:400;font-size:.72rem;opacity:.75}
  .top a{color:#c2d2e0;text-decoration:none;font-size:.9rem}
  .top a:hover{color:#fff}
  nav.tabs{background:var(--white);border-bottom:1px solid var(--line)}
  nav.tabs ul{display:flex;gap:.25rem;list-style:none;margin:0;padding:0;overflow-x:auto}
  nav.tabs a{display:block;padding:.85rem 1.1rem;text-decoration:none;color:var(--ink);
    font-weight:600;font-size:.92rem;white-space:nowrap;border-bottom:3px solid transparent}
  nav.tabs a:hover{background:var(--bg)}
  nav.tabs a.on{color:var(--navy);border-bottom-color:var(--green)}
  main{padding:1.5rem 0 4rem}
  h1{font-size:1.5rem;margin:0 0 .35rem}
  .sub{color:var(--muted);margin:0 0 1.5rem;font-size:.95rem}
  .card{background:var(--white);border:1px solid var(--line);border-radius:8px;
    box-shadow:0 1px 3px rgba(12,48,84,.06);margin-bottom:1.25rem}
  .card__h{padding:.85rem 1rem;border-bottom:1px solid var(--line);
    display:flex;align-items:center;gap:.75rem;flex-wrap:wrap}
  .card__h h2{font-size:1.05rem;margin:0;margin-right:auto}
  .card__b{padding:1rem}
  .flash{background:#e8f4dd;border:1px solid var(--green);color:#2f5c14;
    padding:.75rem 1rem;border-radius:6px;margin-bottom:1.25rem;font-weight:600}
  .warn{background:#fdf0ed;border:1px solid #e0b4aa;color:var(--red);
    padding:.75rem 1rem;border-radius:6px;margin-bottom:1.25rem}
  table{width:100%;border-collapse:collapse;font-size:.92rem}
  th,td{text-align:left;padding:.6rem .5rem;border-bottom:1px solid var(--line);vertical-align:middle}
  th{font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
  tr:last-child td{border-bottom:0}
  input[type=text],input[type=number],input[type=date],input[type=email],select,textarea{
    width:100%;font:inherit;font-size:.92rem;padding:.45rem .55rem;
    border:1px solid var(--line);border-radius:5px;background:#fff;color:var(--ink)}
  input:focus,select:focus,textarea:focus{outline:2px solid var(--green);outline-offset:1px}
  .btn{display:inline-flex;align-items:center;gap:.4rem;font:inherit;font-size:.92rem;
    font-weight:600;padding:.55rem 1rem;border-radius:5px;border:1px solid transparent;
    cursor:pointer;text-decoration:none;min-height:42px}
  .btn--go{background:var(--green-deep);color:#fff}
  .btn--go:hover{background:#3a5f18}
  .btn--dark{background:var(--navy);color:#fff}
  .btn--quiet{background:#fff;border-color:var(--line);color:var(--ink)}
  .btn--quiet:hover{background:var(--bg)}
  .btn--danger{background:#fff;border-color:#e0b4aa;color:var(--red)}
  .btn--danger:hover{background:#fdf0ed}
  .btn--sm{padding:.35rem .7rem;min-height:34px;font-size:.85rem}
  .row{display:flex;gap:.75rem;flex-wrap:wrap;align-items:end}
  .fld{flex:1 1 12rem;min-width:0}
  .fld label{display:block;font-size:.75rem;text-transform:uppercase;letter-spacing:.05em;
    color:var(--muted);font-weight:700;margin-bottom:.3rem}
  .hint{color:var(--muted);font-size:.85rem}
  .pill{display:inline-block;font-size:.75rem;font-weight:700;padding:.15rem .5rem;border-radius:99px}
  .pill--available{background:#e8f4dd;color:#2f5c14}
  .pill--coming-soon{background:#dfeaf4;color:#164a71}
  .pill--occupied{background:#eceff2;color:var(--muted)}
  .muted{color:var(--muted)}
  .right{text-align:right}
  .nowrap{white-space:nowrap}
  .stack>*+*{margin-top:.75rem}
  @media(max-width:760px){
    table.responsive thead{display:none}
    table.responsive tr{display:block;border:1px solid var(--line);border-radius:6px;
      margin-bottom:.6rem;padding:.5rem}
    table.responsive td{display:block;border:0;padding:.3rem 0}
    table.responsive td::before{content:attr(data-l);display:block;font-size:.7rem;
      text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-weight:700}
  }
</style>
</head>
<body>
<header class="top">
  <div class="wrap top__in">
    <span class="top__brand">Memons Living Trust
      <small>Website admin</small></span>
    <a href="/" target="_blank" rel="noopener">View website &nearr;</a>
    <a href="logout.php">Sign out</a>
  </div>
</header>
<nav class="tabs">
  <div class="wrap">
    <ul>
      <?php foreach ($nav as $file => $label): ?>
        <li><a href="<?= e($file) ?>" class="<?= $here === $file ? 'on' : '' ?>"><?= e($label) ?></a></li>
      <?php endforeach; ?>
    </ul>
  </div>
</nav>
<main class="wrap">
<?php if ($flashMsg): ?><p class="flash"><?= e($flashMsg) ?></p><?php endif; ?>
