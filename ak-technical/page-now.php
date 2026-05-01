<?php /* Template Name: Now */ get_header(); ?>
<main>
<?php ak_page_head('09','now',
  'Right<br>now<span class="accent">.</span>',
  'A /now page, in the tradition of Derek Sivers. What I\'m building, reading and learning this quarter.',
  '$ cat /now'
); ?>

<div class="now-meta">
  <span>last_updated <span class="val">2026-04-20</span></span>
  <span>cycle <span class="val-accent">q2.2026</span></span>
  <span>mood <span class="val-ok">&#9679; focused</span></span>
  <span style="margin-left:auto">next_update 2026-05-15</span>
</div>

<div class="section" style="padding-bottom:72px">
  <!-- STATUS BANNER -->
  <div class="now-banner">
    <div>
      <div class="mono-label" style="margin-bottom:12px">// this_quarter</div>
      <div class="now-banner-title">
        Heads-down on four in-house builds at InVitro Capital.
        Two freelance slots open for <span class="accent">July</span>.
      </div>
    </div>
    <div class="now-banner-stats">
      <div><span class="key">in_flight</span>  4 brands</div>
      <div><span class="key">shipping</span>    2 this month</div>
      <div><span class="key">writing</span>     1 post / 2 wks</div>
      <div><span class="key">capacity</span>    <span class="ok">2/3 available q3</span></div>
    </div>
  </div>

  <!-- SECTIONS GRID -->
  <div class="now-grid">
    <?php
    $sections = [
      ['// building', [
        ['AllCare.ai v2',         'WooCommerce migration + new booking flow'],
        ['InVitroCapital.com',    'Investor-facing portal — ACF + custom REST'],
        ['Meezy.eu',              'Quarterly performance pass — target LCP < 1s'],
        ['akstudio.me',           'This site. Iterating tokens + writing field notes'],
      ]],
      ['// reading', [
        ['Refactoring UI',            'Rereading — still the best typography primer'],
        ['The Pragmatic Programmer',  '20th Anniversary edition'],
        ['Shape Up — Basecamp',       'For scoping retainer work'],
      ]],
      ['// learning', [
        ['Laravel Nova',       'For custom admin panels beyond WP'],
        ['OpenAI Agents SDK',  'Shipping a content-audit GPT action'],
        ['Astro islands',      'Where Webflow can\'t reach'],
      ]],
      ['// listening', [
        ['ShopTalk Show',  'Weekly'],
        ['Syntax.fm',      'Weekly'],
        ['The WP Builds',  'Monthly-ish'],
      ]],
    ];
    foreach ($sections as $i => [$label, $items]) : ?>
    <div class="now-card reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="mono-label" style="margin-bottom:18px"><?php echo esc_html($label); ?></div>
      <?php foreach ($items as $item) : ?>
      <div class="now-item">
        <div class="now-item-title"><?php echo esc_html($item[0]); ?></div>
        <div class="now-item-desc"><?php echo esc_html($item[1]); ?></div>
      </div>
      <?php endforeach; ?>
    </div>
    <?php endforeach; ?>
  </div>

  <div class="now-footer">
    // inspired by <span class="accent">nownownow.com</span> · updated monthly
  </div>
</div>
</main>
<?php get_footer(); ?>
