<?php
/*
 * Property detail page — /communities/<slug>
 * Rendered by PHP so the client's admin edits appear immediately.
 * .htaccess rewrites the clean URL onto this file.
 */
declare(strict_types=1);
require __DIR__ . '/inc/site.php';
require __DIR__ . '/inc/card.php';

$slug = (string)($_GET['slug'] ?? '');
$c = community_by_slug($slug);
if (!$c) {
    http_response_code(404);
    require __DIR__ . '/404.html';
    exit;
}

$o = office();
$r = rent_range($c);
$b = bedroom_range($c);
$open = units_with_status($c['units'], 'available');
$soon = units_with_status($c['units'], 'coming-soon');
$occ  = units_with_status($c['units'], 'occupied');
$houses = !empty($c['isHouseCollection']);
$noun = $houses ? 'houses' : 'plans';
$nounOne = $houses ? 'house' : 'plan';

$title = $c['name'] . ' — ' . ($c['city'] ?? '') . ', ' . ($c['state'] ?? '') . ' | Memons Living Trust';
$desc = ($c['tagline'] ?? '') . ' ' . count($c['units']) . ' homes. '
      . count($open) . ' open now. Call ' . ($o['phones'][0] ?? '') . '.';

$ld = [
    '@context' => 'https://schema.org',
    '@type' => 'ApartmentComplex',
    'name' => $c['name'],
    'description' => $c['tagline'] ?? '',
    'url' => site_url('/communities/' . $c['slug']),
    'address' => [
        '@type' => 'PostalAddress',
        'streetAddress' => $c['address'] ?? '',
        'addressLocality' => $c['city'] ?? '',
        'addressRegion' => $c['state'] ?? '',
        'postalCode' => $c['zip'] ?? '',
        'addressCountry' => 'US',
    ],
    'numberOfAvailableAccommodationUnits' => count($open),
];
if (!empty($c['amenities'])) {
    $ld['amenityFeature'] = array_map(
        fn($a) => ['@type' => 'LocationFeatureSpecification', 'name' => $a, 'value' => true],
        $c['amenities']
    );
}
?><!doctype html>
<html lang="en">
<head>
<?php render_head($title, $desc, '/images/og/' . $c['slug'] . '.svg'); ?>
<?php render_json_ld(local_business_ld()); ?>
<?php render_json_ld($ld); ?>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<?php render_header('/communities'); ?>
<main id="main">

  <section class="phero phero--img">
    <div class="phero__bg">
      <img src="<?= h($c['heroImage']) ?>" alt="<?= h($c['heroAlt'] ?? $c['name']) ?>"
           width="1920" height="600" fetchpriority="high" decoding="async">
      <span class="phero__scrim"></span>
    </div>
    <div class="wrap phero__inner">
      <nav class="crumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a><span class="crumbs__sep" aria-hidden="true">/</span></li>
          <li><a href="/communities">Properties</a><span class="crumbs__sep" aria-hidden="true">/</span></li>
          <li><span aria-current="page"><?= h($c['shortName'] ?? $c['name']) ?></span></li>
        </ol>
      </nav>
      <span class="phero__eyebrow"><?= h(($c['neighborhood'] ?? '') . ' · ' . ($c['city'] ?? '') . ', ' . ($c['state'] ?? '') . ' ' . ($c['zip'] ?? '')) ?></span>
      <h1 class="phero__h1"><?= h($c['name']) ?></h1>
      <p class="phero__lead"><?= h($c['tagline'] ?? '') ?></p>
      <div class="dhero__meta">
        <span class="dhero__price data<?= $r['min'] === null ? ' dhero__price--call' : '' ?>">
          <?php if ($r['min'] === null): ?>Call for rent
          <?php else: ?>From <?= h(fmt_rent($r['min'])) ?><small>/mo</small><?php endif; ?>
        </span>
        <?php if (count($open)): ?>
          <span class="badge badge--available"><?= count($open) ?> open now</span>
        <?php endif; ?>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap det">
      <div class="det__main">

        <ul class="facts">
          <li class="facts__item"><span class="facts__body">
            <span class="facts__label">Bedrooms</span>
            <span class="facts__value data"><?= $b['min'] === null ? 'Call' : ($b['min'] === $b['max'] ? $b['min'] : $b['min'] . '–' . $b['max']) ?></span>
          </span></li>
          <li class="facts__item"><span class="facts__body">
            <span class="facts__label"><?= $houses ? 'Houses' : 'Floor plans' ?></span>
            <span class="facts__value data"><?= count($c['units']) ?></span>
          </span></li>
          <li class="facts__item"><span class="facts__body">
            <span class="facts__label">Open now</span>
            <span class="facts__value data"><?= count($open) ?></span>
          </span></li>
        </ul>

        <?php if (!empty($c['description'])): ?>
        <div class="block">
          <div class="shead">
            <span class="shead__eyebrow">About <?= h($c['shortName'] ?? $c['name']) ?></span>
            <h2>What it is like to live here</h2>
          </div>
          <?php foreach ($c['description'] as $p): ?><p><?= h($p) ?></p><?php endforeach; ?>
        </div>
        <?php endif; ?>

        <?php if (!empty($c['amenities'])): ?>
        <div class="block">
          <div class="shead">
            <span class="shead__eyebrow">Amenities</span>
            <h2>What comes with the home</h2>
          </div>
          <ul class="amen">
            <?php foreach ($c['amenities'] as $a): ?><li><?= h($a) ?></li><?php endforeach; ?>
          </ul>
          <dl class="policy">
            <?php foreach ([['Pets', $c['petPolicy'] ?? ''], ['Parking', $c['parking'] ?? ''],
                            ['Laundry', $c['laundry'] ?? '']] as [$term, $def]):
                    if ($def === '') continue; ?>
              <div class="policy__row"><dt><?= h($term) ?></dt><dd><?= h($def) ?></dd></div>
            <?php endforeach; ?>
          </dl>
        </div>
        <?php endif; ?>

        <div class="block">
          <div class="shead">
            <span class="shead__eyebrow"><?= $houses ? 'The houses' : 'Floor plans' ?></span>
            <h2><?= count($c['units']) ?> <?= h($noun) ?> at <?= h($c['shortName'] ?? $c['name']) ?></h2>
          </div>

          <div class="ufilter" role="group" aria-label="Filter by availability">
            <button type="button" class="ufilter__btn is-on" data-ustatus="all" aria-pressed="true">
              All <span class="ufilter__n data"><?= count($c['units']) ?></span></button>
            <button type="button" class="ufilter__btn" data-ustatus="available" aria-pressed="false">
              Available <span class="ufilter__n data"><?= count($open) ?></span></button>
            <button type="button" class="ufilter__btn" data-ustatus="coming-soon" aria-pressed="false">
              Coming soon <span class="ufilter__n data"><?= count($soon) ?></span></button>
            <button type="button" class="ufilter__btn" data-ustatus="occupied" aria-pressed="false">
              Occupied <span class="ufilter__n data"><?= count($occ) ?></span></button>
          </div>

          <p class="ufilter__count" role="status" aria-live="polite" data-ucount>
            Showing all <?= count($c['units']) ?> <?= h($noun) ?>
          </p>

          <div class="utable">
            <?php foreach ($c['units'] as $u):
              $hasRent = is_numeric($u['rent'] ?? null);
              $hasSpecs = is_numeric($u['bedrooms'] ?? null);
              $d = fmt_date($u['availableDate'] ?? null); ?>
              <article class="urow" data-urow data-status="<?= h($u['status']) ?>">
                <a class="urow__media" href="/communities/<?= h($c['slug']) ?>/units" tabindex="-1" aria-hidden="true">
                  <span class="ph ph--4x3">
                    <img src="<?= h($u['floorPlanImage'] ?? '') ?>" alt="" width="1000" height="750"
                         loading="lazy" decoding="async" sizes="120px">
                  </span>
                </a>
                <div class="urow__body">
                  <h3 class="urow__name">
                    <a href="/communities/<?= h($c['slug']) ?>/units"><?= h($u['floorPlanName'] ?? '') ?></a>
                  </h3>
                  <?php if (!empty($u['streetCity'])): ?>
                    <p class="urow__where"><?= h($u['streetCity']) ?></p>
                  <?php endif; ?>
                  <ul class="specs urow__specs">
                    <?php if ($hasSpecs): ?>
                      <li><b><?= (int)$u['bedrooms'] ?></b> bed</li>
                      <li><b><?= h((string)($u['bathrooms'] ?? '—')) ?></b> bath</li>
                      <li><b><?= is_numeric($u['squareFeet'] ?? null) ? number_format((float)$u['squareFeet']) : '—' ?></b> sq ft</li>
                    <?php else: ?>
                      <li><b>Call for size and layout</b></li>
                    <?php endif; ?>
                  </ul>
                </div>
                <div class="urow__side">
                  <span class="urow__rent data<?= $hasRent ? '' : ' urow__rent--call' ?>">
                    <?php if ($hasRent): ?><?= h(fmt_rent($u['rent'])) ?><small>/mo</small>
                    <?php else: ?>Call for rent<?php endif; ?>
                  </span>
                  <span class="status status--<?= h($u['status']) ?>"><?= h(status_label($u['status'])) ?></span>
                  <?php if ($d && $u['status'] !== 'occupied'): ?>
                    <span class="urow__date"><?= h($d) ?></span>
                  <?php endif; ?>
                </div>
              </article>
            <?php endforeach; ?>
          </div>

          <div class="uempty" data-uempty hidden>
            <p class="mb-0">
              Nothing in that category right now. Availability changes week to week — call the office on
              <a class="data" href="<?= h(tel_href($o['phones'][0] ?? '')) ?>"><?= h($o['phones'][0] ?? '') ?></a>
              and ask what is turning over next month.
            </p>
          </div>

          <p class="block__more">
            <a class="btn btn--quiet" href="/communities/<?= h($c['slug']) ?>/units">
              <?= $houses ? 'See every house by address' : 'See full details and floor plan drawings' ?>
            </a>
          </p>
        </div>

        <?php if (!empty($c['coordinates'])): ?>
        <div class="block">
          <div class="shead">
            <span class="shead__eyebrow">Location</span>
            <h2><?= h($c['address'] ?? '') ?></h2>
            <p><?= h(($c['city'] ?? '') . ', ' . ($c['state'] ?? '') . ' ' . ($c['zip'] ?? '')) ?></p>
          </div>
          <div class="map">
            <iframe src="https://www.google.com/maps?q=<?= h((string)$c['coordinates']['lat']) ?>,<?= h((string)$c['coordinates']['lng']) ?>&z=15&output=embed"
                    title="Map showing the location of <?= h($c['name']) ?>"
                    loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          </div>
        </div>
        <?php endif; ?>
      </div>

      <aside class="det__aside">
        <div class="inq">
          <div class="inq__head">
            <span class="inq__eyebrow">Ask about</span>
            <h2 class="inq__title"><?= h($c['shortName'] ?? $c['name']) ?></h2>
          </div>
          <div class="inq__body">
            <p class="inq__open<?= count($open) ? ' is-open' : '' ?>">
              <?= count($open) ? count($open) . ' homes open now' : 'Nothing open right now' ?>
            </p>
            <p class="inq__note">
              <?= count($open)
                ? 'Call to see one. The office can usually show a home the same week.'
                : 'Ask what is turning over next month — homes are often spoken for before they are listed.' ?>
            </p>
            <div class="inq__actions">
              <?php foreach ($o['phones'] as $p): ?>
                <a class="btn btn--call btn--block" href="<?= h(tel_href($p)) ?>"><?= h($p) ?></a>
              <?php endforeach; ?>
              <?php if (!empty($o['emails'][0])): ?>
                <a class="btn btn--quiet btn--block" href="mailto:<?= h($o['emails'][0]) ?>?subject=<?= rawurlencode('Inquiry about ' . $c['name']) ?>">Email the office</a>
              <?php endif; ?>
              <a class="btn btn--quiet btn--block" href="/contact?community=<?= h($c['slug']) ?>">Send a message form</a>
            </div>
            <?php if (!empty($o['hours'][0])): ?>
              <p class="inq__hours"><?= h($o['hours'][0]['days'] . ', ' . $o['hours'][0]['time']) ?></p>
            <?php endif; ?>
          </div>
        </div>
      </aside>
    </div>
  </section>
</main>
<?php render_footer(); ?>

<script>
  // Status filter, same behaviour as the static build.
  (function () {
    var noun = <?= json_encode($noun) ?>, nounOne = <?= json_encode($nounOne) ?>;
    var btns = [].slice.call(document.querySelectorAll('[data-ustatus]'));
    var rows = [].slice.call(document.querySelectorAll('[data-urow]'));
    var countEl = document.querySelector('[data-ucount]');
    var emptyEl = document.querySelector('[data-uempty]');
    var LABEL = { all: 'all ' + rows.length + ' ' + noun, available: 'available now',
                  'coming-soon': 'coming soon', occupied: 'occupied' };
    function apply(want) {
      var shown = 0;
      rows.forEach(function (row) {
        var show = want === 'all' || row.dataset.status === want;
        row.hidden = !show;
        if (show) shown++;
      });
      btns.forEach(function (b) {
        var on = b.dataset.ustatus === want;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      countEl.textContent = want === 'all'
        ? 'Showing ' + LABEL.all
        : 'Showing ' + shown + ' ' + (shown === 1 ? nounOne : noun) + ' ' + LABEL[want];
      emptyEl.hidden = shown !== 0;
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.ustatus); }); });
    var want = new URLSearchParams(location.search).get('status');
    if (want && LABEL[want]) apply(want);
  })();
</script>
</body>
</html>
