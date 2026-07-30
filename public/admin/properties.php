<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';
require_login();

$data = load_data();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();
    $action = post_str('action', 40);

    if ($action === 'save_property') {
        $slug = post_str('slug', 80);
        [$ci, $c] = find_community($data, $slug);
        if ($ci !== null) {
            $data['communities'][$ci]['name'] = post_str('name', 120) ?: $c['name'];
            $data['communities'][$ci]['shortName'] = post_str('shortName', 60) ?: $c['shortName'];
            $data['communities'][$ci]['tagline'] = post_str('tagline', 200);
            $data['communities'][$ci]['address'] = post_str('address', 160);
            $data['communities'][$ci]['city'] = post_str('city', 80);
            $data['communities'][$ci]['state'] = post_str('state', 8);
            $data['communities'][$ci]['zip'] = post_str('zip', 12);
            $data['communities'][$ci]['neighborhood'] = post_str('neighborhood', 120);
            $data['communities'][$ci]['petPolicy'] = post_str('petPolicy', 600);
            $data['communities'][$ci]['parking'] = post_str('parking', 600);
            $data['communities'][$ci]['laundry'] = post_str('laundry', 600);

            // Description: one paragraph per line.
            $desc = (string)($_POST['description'] ?? '');
            $paras = array_values(array_filter(array_map('trim', preg_split('/\R+/', $desc) ?: [])));
            $data['communities'][$ci]['description'] = $paras;

            // Amenities: one per line.
            $am = (string)($_POST['amenities'] ?? '');
            $items = array_values(array_filter(array_map('trim', preg_split('/\R+/', $am) ?: [])));
            $data['communities'][$ci]['amenities'] = $items;

            save_data($data);
            flash('Saved ' . $data['communities'][$ci]['name'] . '.');
        }
        redirect('properties.php?p=' . urlencode($slug));
    }

    if ($action === 'add_property') {
        $name = post_str('name', 120);
        if ($name !== '') {
            $slug = slugify($name);
            $n = 2;
            while (find_community($data, $slug)[0] !== null) { $slug = slugify($name) . '-' . $n; $n++; }
            $data['communities'][] = [
                'slug' => $slug,
                'name' => $name,
                'shortName' => post_str('shortName', 60) ?: $name,
                'tagline' => post_str('tagline', 200),
                'address' => post_str('address', 160),
                'city' => post_str('city', 80) ?: 'Pasadena',
                'state' => post_str('state', 8) ?: 'TX',
                'zip' => post_str('zip', 12),
                'neighborhood' => post_str('neighborhood', 120),
                'isHouseCollection' => true,
                'description' => [],
                'heroImage' => '/images/communities/enchanted-oaks/hero.svg',
                'heroAlt' => $name,
                'gallery' => [],
                'amenities' => [],
                'petPolicy' => '',
                'parking' => '',
                'laundry' => '',
                'utilitiesIncluded' => [],
                'coordinates' => ['lat' => 29.68, 'lng' => -95.13],
                'units' => [],
            ];
            save_data($data);
            flash('Added ' . $name . '. Now add its homes on the Homes tab.');
            redirect('properties.php?p=' . urlencode($slug));
        }
        redirect('properties.php');
    }

    if ($action === 'delete_property') {
        $slug = post_str('slug', 80);
        [$ci, $c] = find_community($data, $slug);
        if ($ci !== null) {
            if (count($data['communities']) <= 1) {
                flash('You cannot remove the last property.');
            } else {
                array_splice($data['communities'], $ci, 1);
                save_data($data);
                flash('Removed ' . ($c['name'] ?? 'property') . ' and all its homes.');
            }
        }
        redirect('properties.php');
    }
}

$current = (string)($_GET['p'] ?? ($data['communities'][0]['slug'] ?? ''));
[$ci, $c] = find_community($data, $current);
if ($ci === null) { $ci = 0; $c = $data['communities'][0]; $current = $c['slug']; }

$title = 'Properties';
require __DIR__ . '/header.php';
?>

<h1>Properties</h1>
<p class="sub">The name, address and wording shown on each property page.</p>

<div class="card">
  <div class="card__h"><h2>Choose a property</h2></div>
  <div class="card__b">
    <div class="row">
      <?php foreach ($data['communities'] as $p): ?>
        <a class="btn <?= $p['slug'] === $current ? 'btn--dark' : 'btn--quiet' ?>"
           href="properties.php?p=<?= e(urlencode($p['slug'])) ?>">
          <?= e($p['shortName'] ?? $p['name']) ?>
          <span class="hint" style="margin-left:.3rem"><?= count($p['units']) ?> homes</span>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</div>

<form method="post">
  <?= csrf_field() ?>
  <input type="hidden" name="action" value="save_property">
  <input type="hidden" name="slug" value="<?= e($current) ?>">

  <div class="card">
    <div class="card__h"><h2><?= e($c['name']) ?></h2>
      <span class="hint"><?= count($c['units']) ?> homes</span></div>
    <div class="card__b stack">
      <div class="row">
        <div class="fld" style="flex:2 1 18rem">
          <label for="name">Full name</label>
          <input id="name" type="text" name="name" value="<?= e($c['name']) ?>"></div>
        <div class="fld">
          <label for="short">Short name <span class="muted">(menus)</span></label>
          <input id="short" type="text" name="shortName" value="<?= e($c['shortName'] ?? '') ?>"></div>
      </div>

      <div class="fld">
        <label for="tag">One-line summary</label>
        <input id="tag" type="text" name="tagline" value="<?= e($c['tagline'] ?? '') ?>">
      </div>

      <div class="row">
        <div class="fld" style="flex:2 1 18rem"><label for="addr">Street</label>
          <input id="addr" type="text" name="address" value="<?= e($c['address'] ?? '') ?>"></div>
        <div class="fld"><label for="city">Town</label>
          <input id="city" type="text" name="city" value="<?= e($c['city'] ?? '') ?>"></div>
        <div class="fld"><label for="state">State</label>
          <input id="state" type="text" name="state" value="<?= e($c['state'] ?? '') ?>" maxlength="4"></div>
        <div class="fld"><label for="zip">ZIP</label>
          <input id="zip" type="text" name="zip" value="<?= e($c['zip'] ?? '') ?>"></div>
        <div class="fld"><label for="nb">Area name</label>
          <input id="nb" type="text" name="neighborhood" value="<?= e($c['neighborhood'] ?? '') ?>"></div>
      </div>

      <div class="fld">
        <label for="desc">Description <span class="muted">(one paragraph per line)</span></label>
        <textarea id="desc" name="description" rows="6"><?= e(implode("\n", $c['description'] ?? [])) ?></textarea>
      </div>

      <div class="fld">
        <label for="am">Amenities <span class="muted">(one per line)</span></label>
        <textarea id="am" name="amenities" rows="6"><?= e(implode("\n", $c['amenities'] ?? [])) ?></textarea>
      </div>

      <div class="row">
        <div class="fld" style="flex:1 1 20rem"><label for="pets">Pets</label>
          <textarea id="pets" name="petPolicy" rows="3"><?= e($c['petPolicy'] ?? '') ?></textarea></div>
        <div class="fld" style="flex:1 1 20rem"><label for="park">Parking</label>
          <textarea id="park" name="parking" rows="3"><?= e($c['parking'] ?? '') ?></textarea></div>
        <div class="fld" style="flex:1 1 20rem"><label for="laun">Laundry</label>
          <textarea id="laun" name="laundry" rows="3"><?= e($c['laundry'] ?? '') ?></textarea></div>
      </div>

      <button type="submit" class="btn btn--go">Save this property</button>
    </div>
  </div>
</form>

<div class="card">
  <div class="card__h"><h2>Add a property</h2></div>
  <div class="card__b">
    <form method="post" class="stack">
      <?= csrf_field() ?>
      <input type="hidden" name="action" value="add_property">
      <div class="row">
        <div class="fld" style="flex:2 1 18rem">
          <label for="np-name">Property name <span class="muted">(required)</span></label>
          <input id="np-name" type="text" name="name" required placeholder="e.g. Oak Grove Homes"></div>
        <div class="fld"><label for="np-city">Town</label>
          <input id="np-city" type="text" name="city" placeholder="Pasadena"></div>
        <div class="fld"><label for="np-state">State</label>
          <input id="np-state" type="text" name="state" placeholder="TX" maxlength="4"></div>
        <div class="fld"><label for="np-zip">ZIP</label>
          <input id="np-zip" type="text" name="zip"></div>
      </div>
      <div class="fld">
        <label for="np-tag">One-line summary</label>
        <input id="np-tag" type="text" name="tagline">
      </div>
      <button type="submit" class="btn btn--go">Add property</button>
      <p class="hint" style="margin:0">You can add its homes afterwards on the Homes tab.</p>
    </form>
  </div>
</div>

<div class="card">
  <div class="card__h"><h2>Remove a property</h2></div>
  <div class="card__b">
    <p class="warn" style="margin-bottom:1rem">
      Removing a property deletes it and all <?= count($c['units']) ?> of its homes from the website.
      This cannot be undone from here.
    </p>
    <form method="post"
          onsubmit="return confirm('Remove <?= e(addslashes($c['name'])) ?> and all its homes? This cannot be undone.')">
      <?= csrf_field() ?>
      <input type="hidden" name="action" value="delete_property">
      <input type="hidden" name="slug" value="<?= e($current) ?>">
      <button type="submit" class="btn btn--danger">Remove <?= e($c['shortName'] ?? $c['name']) ?></button>
    </form>
  </div>
</div>

<?php require __DIR__ . '/footer.php'; ?>
