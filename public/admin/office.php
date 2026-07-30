<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';
require_login();

$data = load_data();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();

    $phones = [];
    foreach (($_POST['phones'] ?? []) as $p) {
        $p = trim(str_replace(["\r", "\n"], '', (string)$p));
        if ($p !== '') $phones[] = str_cut($p, 40);
    }
    $emails = [];
    foreach (($_POST['emails'] ?? []) as $em) {
        $em = trim(str_replace(["\r", "\n"], '', (string)$em));
        if ($em !== '' && filter_var($em, FILTER_VALIDATE_EMAIL)) $emails[] = str_cut($em, 160);
    }
    $hours = [];
    $days = $_POST['hour_days'] ?? [];
    $times = $_POST['hour_time'] ?? [];
    foreach ($days as $i => $d) {
        $d = trim((string)$d);
        $t = trim((string)($times[$i] ?? ''));
        if ($d !== '') $hours[] = ['days' => str_cut($d, 60), 'time' => str_cut($t, 60)];
    }

    // Keep at least one phone — the whole site leans on it.
    if (!$phones) {
        flash('You must keep at least one phone number. Nothing was saved.');
        redirect('office.php');
    }

    $o = $data['office'];
    $o['address'] = post_str('address', 160) ?: $o['address'];
    $o['city'] = post_str('city', 80) ?: $o['city'];
    $o['state'] = post_str('state', 40) ?: $o['state'];
    $o['stateShort'] = post_str('stateShort', 8) ?: $o['stateShort'];
    $o['zip'] = post_str('zip', 12) ?: $o['zip'];
    $o['fax'] = post_str('fax', 40);
    $o['phones'] = $phones;
    $o['emails'] = $emails;
    $o['hours'] = $hours;

    $data['office'] = $o;
    save_data($data);
    flash('Office details saved.');
    redirect('office.php');
}

$o = $data['office'];
$title = 'Office details';
require __DIR__ . '/header.php';
?>

<h1>Office details</h1>
<p class="sub">These appear in the website header, the footer, the contact page and on every property page.</p>

<form method="post">
  <?= csrf_field() ?>

  <div class="card">
    <div class="card__h"><h2>Phone numbers</h2></div>
    <div class="card__b stack">
      <p class="hint" style="margin:0">
        The first number is the one used on the big &ldquo;Call the office&rdquo; buttons.
        Clear a box to remove that number.
      </p>
      <?php
        $phoneRows = $o['phones'];
        $phoneRows[] = ''; // one spare for adding
        foreach ($phoneRows as $i => $p):
      ?>
        <div class="row">
          <div class="fld" style="flex:1 1 16rem">
            <label for="ph<?= $i ?>"><?= $i === 0 ? 'Main number' : 'Another number' ?></label>
            <input id="ph<?= $i ?>" type="text" name="phones[]" value="<?= e($p) ?>"
                   placeholder="713-555-0134">
          </div>
        </div>
      <?php endforeach; ?>
      <div class="row">
        <div class="fld" style="flex:1 1 16rem">
          <label for="fax">Fax <span class="muted">(optional)</span></label>
          <input id="fax" type="text" name="fax" value="<?= e($o['fax'] ?? '') ?>">
        </div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card__h"><h2>Email addresses</h2></div>
    <div class="card__b stack">
      <p class="hint" style="margin:0">Inquiries from the website form are sent to these. Clear a box to remove it.</p>
      <?php
        $emailRows = $o['emails'];
        $emailRows[] = '';
        foreach ($emailRows as $i => $em):
      ?>
        <div class="row">
          <div class="fld" style="flex:1 1 20rem">
            <label for="em<?= $i ?>"><?= $i === 0 ? 'Main email' : 'Another email' ?></label>
            <input id="em<?= $i ?>" type="email" name="emails[]" value="<?= e($em) ?>"
                   placeholder="name@example.com">
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>

  <div class="card">
    <div class="card__h"><h2>Office address</h2></div>
    <div class="card__b">
      <div class="row">
        <div class="fld" style="flex:2 1 18rem">
          <label for="addr">Street address</label>
          <input id="addr" type="text" name="address" value="<?= e($o['address']) ?>">
        </div>
        <div class="fld"><label for="city">Town</label>
          <input id="city" type="text" name="city" value="<?= e($o['city']) ?>"></div>
        <div class="fld"><label for="state">State</label>
          <input id="state" type="text" name="state" value="<?= e($o['state']) ?>"></div>
        <div class="fld"><label for="ss">State code</label>
          <input id="ss" type="text" name="stateShort" value="<?= e($o['stateShort'] ?? '') ?>" maxlength="4"></div>
        <div class="fld"><label for="zip">ZIP</label>
          <input id="zip" type="text" name="zip" value="<?= e($o['zip']) ?>"></div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card__h"><h2>Office hours</h2></div>
    <div class="card__b stack">
      <p class="hint" style="margin:0">Clear the days box on a row to remove that row.</p>
      <?php
        $hourRows = $o['hours'];
        $hourRows[] = ['days' => '', 'time' => ''];
        foreach ($hourRows as $i => $h):
      ?>
        <div class="row">
          <div class="fld"><label for="hd<?= $i ?>">Days</label>
            <input id="hd<?= $i ?>" type="text" name="hour_days[]" value="<?= e($h['days'] ?? '') ?>"
                   placeholder="Monday – Friday"></div>
          <div class="fld"><label for="ht<?= $i ?>">Hours</label>
            <input id="ht<?= $i ?>" type="text" name="hour_time[]" value="<?= e($h['time'] ?? '') ?>"
                   placeholder="9:00 AM – 5:00 PM"></div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>

  <button type="submit" class="btn btn--go">Save office details</button>
</form>

<?php require __DIR__ . '/footer.php'; ?>
