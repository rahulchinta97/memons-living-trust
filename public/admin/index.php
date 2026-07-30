<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';
require_login();

$data = load_data();

/* ---------------- actions ---------------- */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();
    $action = post_str('action', 40);

    // Save every edited row for one property in a single submit.
    if ($action === 'save_units') {
        $slug = post_str('slug', 80);
        [$ci, $c] = find_community($data, $slug);
        if ($ci === null) redirect('index.php');

        $ids = $_POST['id'] ?? [];
        $changed = 0;
        foreach ($c['units'] as $ui => $u) {
            $id = $u['id'];
            if (!in_array($id, $ids, true)) continue;

            $status = (string)($_POST['status'][$id] ?? $u['status']);
            if (!isset(STATUSES[$status])) $status = $u['status'];

            $date = trim((string)($_POST['availableDate'][$id] ?? ''));
            $date = preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) ? $date : null;
            // An occupied home has no move-in date.
            if ($status === 'occupied') $date = null;

            $num = function (string $field) use ($id) {
                $v = trim((string)($_POST[$field][$id] ?? ''));
                if ($v === '') return null;
                $v = str_replace([',', '$'], '', $v);
                return is_numeric($v) ? (float)$v : null;
            };

            $new = $u;
            $new['status'] = $status;
            $new['availableDate'] = $date;
            $rent = $num('rent');       $new['rent'] = $rent === null ? null : (int)round($rent);
            $dep = $num('deposit');     $new['deposit'] = $dep === null ? null : (int)round($dep);
            $bed = $num('bedrooms');    $new['bedrooms'] = $bed === null ? null : (int)round($bed);
            $bath = $num('bathrooms');  $new['bathrooms'] = $bath;
            $sf = $num('squareFeet');   $new['squareFeet'] = $sf === null ? null : (int)round($sf);

            if ($new !== $u) { $data['communities'][$ci]['units'][$ui] = $new; $changed++; }
        }
        save_data($data);
        flash($changed === 0 ? 'Nothing changed.' : "Saved $changed home" . ($changed === 1 ? '' : 's') . '.');
        redirect('index.php?p=' . urlencode($slug));
    }

    // Quick status change from the list.
    if ($action === 'quick_status') {
        $slug = post_str('slug', 80);
        $unitId = post_str('unit', 80);
        $status = post_str('status', 20);
        [$ci, $c] = find_community($data, $slug);
        if ($ci !== null && isset(STATUSES[$status])) {
            foreach ($c['units'] as $ui => $u) {
                if ($u['id'] === $unitId) {
                    $data['communities'][$ci]['units'][$ui]['status'] = $status;
                    if ($status === 'occupied') {
                        $data['communities'][$ci]['units'][$ui]['availableDate'] = null;
                    }
                    save_data($data);
                    flash(($u['floorPlanName'] ?? 'Home') . ' is now ' . STATUSES[$status] . '.');
                    break;
                }
            }
        }
        redirect('index.php?p=' . urlencode($slug));
    }

    // Add one home to a property.
    if ($action === 'add_unit') {
        $slug = post_str('slug', 80);
        [$ci, $c] = find_community($data, $slug);
        $name = post_str('name', 120);
        if ($ci !== null && $name !== '') {
            $base = strtolower(preg_replace('/[^a-z0-9]+/i', '-', $name) ?? '');
            $base = trim($base, '-');
            $prefix = substr(preg_replace('/[^a-z]/', '', strtolower($c['shortName'] ?? 'u')) ?: 'u', 0, 2);
            $id = $prefix . '-' . $base;
            $n = 2;
            $existing = array_column($c['units'], 'id');
            while (in_array($id, $existing, true)) { $id = $prefix . '-' . $base . '-' . $n; $n++; }

            $status = post_str('status', 20);
            if (!isset(STATUSES[$status])) $status = 'occupied';
            $date = post_date('availableDate');
            if ($status === 'occupied') $date = null;

            $data['communities'][$ci]['units'][] = [
                'id' => $id,
                'floorPlanName' => $name,
                'streetCity' => post_str('streetCity', 120) ?: null,
                'bedrooms' => post_int('bedrooms'),
                'bathrooms' => post_num('bathrooms'),
                'squareFeet' => post_int('squareFeet'),
                'rent' => post_int('rent'),
                'deposit' => post_int('deposit'),
                'status' => $status,
                'availableDate' => $date,
                'floorPlanImage' => $c['units'][0]['floorPlanImage'] ?? '/images/communities/enchanted-oaks/hero.svg',
                'floorPlanAlt' => $name,
                'photos' => [],
                'features' => [],
            ];
            save_data($data);
            flash('Added ' . $name . '.');
        }
        redirect('index.php?p=' . urlencode($slug));
    }

    // Remove a home.
    if ($action === 'delete_unit') {
        $slug = post_str('slug', 80);
        $unitId = post_str('unit', 80);
        [$ci, $c] = find_community($data, $slug);
        if ($ci !== null) {
            foreach ($c['units'] as $ui => $u) {
                if ($u['id'] === $unitId) {
                    array_splice($data['communities'][$ci]['units'], $ui, 1);
                    save_data($data);
                    flash('Removed ' . ($u['floorPlanName'] ?? 'home') . '.');
                    break;
                }
            }
        }
        redirect('index.php?p=' . urlencode($slug));
    }
}

/* ---------------- view ---------------- */
$current = (string)($_GET['p'] ?? ($data['communities'][0]['slug'] ?? ''));
[$ci, $c] = find_community($data, $current);
if ($ci === null) { $ci = 0; $c = $data['communities'][0]; $current = $c['slug']; }

$counts = ['available' => 0, 'coming-soon' => 0, 'occupied' => 0];
foreach ($c['units'] as $u) {
    if (isset($counts[$u['status']])) $counts[$u['status']]++;
}

$title = 'Homes';
require __DIR__ . '/header.php';
?>

<h1>Homes</h1>
<p class="sub">Set which homes are available and what they cost. Changes appear on the website straight away.</p>

<div class="card">
  <div class="card__h">
    <h2>Choose a property</h2>
  </div>
  <div class="card__b">
    <div class="row">
      <?php foreach ($data['communities'] as $p): ?>
        <?php
          $open = 0;
          foreach ($p['units'] as $pu) if ($pu['status'] === 'available') $open++;
        ?>
        <a class="btn <?= $p['slug'] === $current ? 'btn--dark' : 'btn--quiet' ?>"
           href="index.php?p=<?= e(urlencode($p['slug'])) ?>">
          <?= e($p['shortName'] ?? $p['name']) ?>
          <span class="pill pill--available" style="margin-left:.3rem"><?= (int)$open ?> open</span>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</div>

<div class="card">
  <div class="card__h">
    <h2><?= e($c['name']) ?></h2>
    <span class="hint">
      <?= (int)$counts['available'] ?> available &middot;
      <?= (int)$counts['coming-soon'] ?> coming soon &middot;
      <?= (int)$counts['occupied'] ?> occupied
    </span>
  </div>
  <div class="card__b">
    <p class="hint" style="margin-top:0">
      Leave a box empty to show &ldquo;Call for rent&rdquo; on the website.
      Press <strong>Save all changes</strong> at the bottom when you are done.
    </p>

    <form method="post">
      <?= csrf_field() ?>
      <input type="hidden" name="action" value="save_units">
      <input type="hidden" name="slug" value="<?= e($current) ?>">

      <table class="responsive">
        <thead>
          <tr>
            <th style="min-width:11rem">Home</th>
            <th style="width:9rem">Status</th>
            <th style="width:8.5rem">Move-in date</th>
            <th style="width:6.5rem">Rent</th>
            <th style="width:6.5rem">Deposit</th>
            <th style="width:5rem">Beds</th>
            <th style="width:5rem">Baths</th>
            <th style="width:6rem">Sq ft</th>
            <th style="width:4rem"></th>
          </tr>
        </thead>
        <tbody>
        <?php foreach ($c['units'] as $u): $id = $u['id']; ?>
          <tr>
            <td data-l="Home">
              <input type="hidden" name="id[]" value="<?= e($id) ?>">
              <strong><?= e($u['floorPlanName'] ?? '') ?></strong>
              <?php if (!empty($u['streetCity'])): ?>
                <div class="hint"><?= e($u['streetCity']) ?></div>
              <?php endif; ?>
            </td>
            <td data-l="Status">
              <select name="status[<?= e($id) ?>]">
                <?php foreach (STATUSES as $val => $label): ?>
                  <option value="<?= e($val) ?>" <?= $u['status'] === $val ? 'selected' : '' ?>><?= e($label) ?></option>
                <?php endforeach; ?>
              </select>
            </td>
            <td data-l="Move-in date">
              <input type="date" name="availableDate[<?= e($id) ?>]"
                     value="<?= e($u['availableDate'] ?? '') ?>">
            </td>
            <td data-l="Rent">
              <input type="number" name="rent[<?= e($id) ?>]" min="0" step="1"
                     placeholder="Call" value="<?= $u['rent'] !== null ? (int)$u['rent'] : '' ?>">
            </td>
            <td data-l="Deposit">
              <input type="number" name="deposit[<?= e($id) ?>]" min="0" step="1"
                     placeholder="Call" value="<?= $u['deposit'] !== null ? (int)$u['deposit'] : '' ?>">
            </td>
            <td data-l="Beds">
              <input type="number" name="bedrooms[<?= e($id) ?>]" min="0" step="1"
                     placeholder="&mdash;" value="<?= $u['bedrooms'] !== null ? (int)$u['bedrooms'] : '' ?>">
            </td>
            <td data-l="Baths">
              <input type="number" name="bathrooms[<?= e($id) ?>]" min="0" step="0.5"
                     placeholder="&mdash;" value="<?= $u['bathrooms'] !== null ? (float)$u['bathrooms'] : '' ?>">
            </td>
            <td data-l="Sq ft">
              <input type="number" name="squareFeet[<?= e($id) ?>]" min="0" step="1"
                     placeholder="&mdash;" value="<?= $u['squareFeet'] !== null ? (int)$u['squareFeet'] : '' ?>">
            </td>
            <td data-l="" class="right">
              <button class="btn btn--danger btn--sm" formnovalidate
                      name="action" value="delete_unit"
                      formaction="index.php?p=<?= e(urlencode($current)) ?>"
                      onclick="return confirm('Remove <?= e(addslashes($u['floorPlanName'] ?? 'this home')) ?> from the website? This cannot be undone.')">
                Remove
              </button>
              <input type="hidden" name="unit" value="<?= e($id) ?>" disabled data-unit-id="<?= e($id) ?>">
            </td>
          </tr>
        <?php endforeach; ?>
        </tbody>
      </table>

      <div class="row" style="margin-top:1rem">
        <button type="submit" class="btn btn--go">Save all changes</button>
        <span class="hint">Saves every row in this table at once.</span>
      </div>
    </form>
  </div>
</div>

<div class="card">
  <div class="card__h"><h2>Add a home to <?= e($c['shortName'] ?? $c['name']) ?></h2></div>
  <div class="card__b">
    <form method="post" class="stack">
      <?= csrf_field() ?>
      <input type="hidden" name="action" value="add_unit">
      <input type="hidden" name="slug" value="<?= e($current) ?>">
      <div class="row">
        <div class="fld" style="flex:2 1 16rem">
          <label for="n-name">Address or name <span class="muted">(required)</span></label>
          <input id="n-name" type="text" name="name" required placeholder="e.g. 1807 Weeping Oak">
        </div>
        <div class="fld">
          <label for="n-city">Town and ZIP</label>
          <input id="n-city" type="text" name="streetCity" placeholder="e.g. Pasadena, TX 77503"
                 value="<?= e($c['units'][0]['streetCity'] ?? '') ?>">
        </div>
        <div class="fld">
          <label for="n-status">Status</label>
          <select id="n-status" name="status">
            <?php foreach (STATUSES as $val => $label): ?>
              <option value="<?= e($val) ?>" <?= $val === 'occupied' ? 'selected' : '' ?>><?= e($label) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
      </div>
      <div class="row">
        <div class="fld"><label for="n-date">Move-in date</label>
          <input id="n-date" type="date" name="availableDate"></div>
        <div class="fld"><label for="n-rent">Rent</label>
          <input id="n-rent" type="number" name="rent" min="0" placeholder="Leave blank for &quot;Call&quot;"></div>
        <div class="fld"><label for="n-dep">Deposit</label>
          <input id="n-dep" type="number" name="deposit" min="0"></div>
        <div class="fld"><label for="n-bed">Beds</label>
          <input id="n-bed" type="number" name="bedrooms" min="0"></div>
        <div class="fld"><label for="n-bath">Baths</label>
          <input id="n-bath" type="number" name="bathrooms" min="0" step="0.5"></div>
        <div class="fld"><label for="n-sf">Sq ft</label>
          <input id="n-sf" type="number" name="squareFeet" min="0"></div>
      </div>
      <button type="submit" class="btn btn--go">Add this home</button>
    </form>
  </div>
</div>

<script>
  // The Remove button needs to send which unit it belongs to. Enable that
  // row's hidden field the moment the button is pressed.
  document.querySelectorAll('button[value="delete_unit"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const hidden = row.querySelector('[data-unit-id]');
      if (hidden) hidden.disabled = false;
    });
  });
</script>

<?php require __DIR__ . '/footer.php'; ?>
