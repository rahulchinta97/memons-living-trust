<?php
/*
 * One property card. Mirrors src/components/PropertyCard.astro so the PHP
 * pages and the static pages look identical.
 *
 * render_unit_card(array $unit)        — a home
 * render_community_card(array $c)      — a property
 */
declare(strict_types=1);

function render_unit_card(array $u): void {
    $hasRent = is_numeric($u['rent'] ?? null);
    $hasSpecs = is_numeric($u['bedrooms'] ?? null);
    $href = '/communities/' . rawurlencode($u['communitySlug']) . '/units';
    $place = $u['streetCity'] ?? (($u['communityShortName'] ?? '') . ' · ' . ($u['neighborhood'] ?? ''));
    $img = $u['photos'][0]['src'] ?? ($u['floorPlanImage'] ?? '/images/og/default.svg');
    $date = fmt_date($u['availableDate'] ?? null);
    $status = $u['status'] ?? 'occupied';
    ?>
  <article class="pc"
    data-unit
    data-beds="<?= h(is_numeric($u['bedrooms'] ?? null) ? (string)$u['bedrooms'] : '') ?>"
    data-rent="<?= h($hasRent ? (string)$u['rent'] : '') ?>"
    data-date="<?= h($u['availableDate'] ?? '') ?>"
    data-community="<?= h($u['communitySlug']) ?>"
    data-status="<?= h($status) ?>">
    <a class="pc__media" href="<?= h($href) ?>" tabindex="-1" aria-hidden="true">
      <span class="ph ph--3x2">
        <img src="<?= h($img) ?>" alt="" width="1200" height="800" loading="lazy" decoding="async"
             sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw">
      </span>
      <span class="badge badge--<?= h($status) ?> pc__status"><?= h(status_label($status)) ?></span>
      <span class="pc__price data<?= $hasRent ? '' : ' pc__price--call' ?>">
        <?php if ($hasRent): ?><?= h(fmt_rent($u['rent'])) ?><small>/mo</small>
        <?php else: ?>Call for rent<?php endif; ?>
      </span>
    </a>
    <div class="pc__body">
      <h3 class="pc__title"><a href="<?= h($href) ?>"><?= h($u['floorPlanName'] ?? '') ?></a></h3>
      <p class="pc__place"><?= h($place) ?></p>
      <ul class="specs pc__specs">
        <?php if ($hasSpecs): ?>
          <li><b><?= (int)$u['bedrooms'] ?></b> bed</li>
          <li><b><?= h((string)($u['bathrooms'] ?? '—')) ?></b> bath</li>
          <li><b><?= is_numeric($u['squareFeet'] ?? null) ? number_format((float)$u['squareFeet']) : '—' ?></b> sq ft</li>
        <?php else: ?>
          <li><b>Call for size and layout</b></li>
        <?php endif; ?>
      </ul>
      <div class="pc__foot">
        <span class="pc__note"><?php
          if ($status === 'available' && $date) echo 'Move in ' . h($date);
          elseif ($status === 'coming-soon' && $date) echo 'Expected ' . h($date);
          else echo 'Ask about the waiting list';
        ?></span>
        <a class="pc__more" href="<?= h($href) ?>">See house</a>
      </div>
    </div>
  </article>
<?php
}

function render_community_card(array $c): void {
    $r = rent_range($c);
    $b = bedroom_range($c);
    $open = count(units_with_status($c['units'], 'available'));
    $hasRent = $r['min'] !== null;
    $href = '/communities/' . rawurlencode($c['slug']);
    $bedsLabel = $b['min'] === null ? 'Varies'
        : ($b['min'] === $b['max'] ? $b['min'] . ' bed' : $b['min'] . '–' . $b['max'] . ' bed');
    ?>
  <article class="pc" data-card
    data-beds="<?= h(implode(',', $b['all'])) ?>"
    data-rent-min="<?= h($hasRent ? (string)$r['min'] : '') ?>">
    <a class="pc__media" href="<?= h($href) ?>" tabindex="-1" aria-hidden="true">
      <span class="ph ph--3x2">
        <img src="<?= h($c['heroImage']) ?>" alt="" width="1200" height="800" loading="lazy" decoding="async"
             sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw">
      </span>
      <?php if ($open > 0): ?>
        <span class="badge badge--available pc__status"><?= (int)$open ?> open now</span>
      <?php endif; ?>
      <span class="pc__price data<?= $hasRent ? '' : ' pc__price--call' ?>">
        <?php if ($hasRent): ?>From <?= h(fmt_rent($r['min'])) ?><small>/mo</small>
        <?php else: ?>Call for rent<?php endif; ?>
      </span>
    </a>
    <div class="pc__body">
      <h3 class="pc__title"><a href="<?= h($href) ?>"><?= h($c['name']) ?></a></h3>
      <p class="pc__place"><?= h(($c['neighborhood'] ?? '') . ' · ' . ($c['city'] ?? '') . ', ' . ($c['state'] ?? '') . ' ' . ($c['zip'] ?? '')) ?></p>
      <ul class="specs pc__specs">
        <li><b><?= h($bedsLabel) ?></b></li>
        <li><b><?= count($c['units']) ?></b> homes</li>
        <li><b><?= (int)$open ?></b> open</li>
      </ul>
      <div class="pc__foot">
        <span class="pc__note"><?= h($c['tagline'] ?? '') ?></span>
        <a class="pc__more" href="<?= h($href) ?>">View property</a>
      </div>
    </div>
  </article>
<?php
}
