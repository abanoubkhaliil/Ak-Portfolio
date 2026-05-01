<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div class="site-wrap">

<nav class="site-nav" role="navigation" aria-label="Primary">
  <a href="<?php echo esc_url(home_url('/')); ?>" class="nav-brand" aria-label="Abanoub Khalil — home">
    <div class="nav-logo" aria-hidden="true">ak</div>
    <span class="nav-brand-sub">abanoub.khalil</span>
    <span class="nav-brand-role">/ senior dev</span>
  </a>

  <ul class="nav-links" id="nav-links">
    <?php
    $nav_items = [
      '01' => ['about',    'about'],
      '02' => ['services', 'services'],
      '03' => ['work',     'work'],
      '04' => ['blog',     'blog'],
      '05' => ['now',      'now'],
      '06' => ['stack',    'stack'],
      '07' => ['contact',  'contact'],
    ];
    foreach ($nav_items as $n => [$slug, $label]) :
      $active = ak_is_current($slug);
    ?>
    <li>
      <a href="<?php echo esc_url(ak_page_url($slug)); ?>"
         <?php echo $active ? 'class="active" aria-current="page"' : ''; ?>>
        [<?php echo esc_html($n); ?>] <?php echo esc_html($label); ?>
      </a>
    </li>
    <?php endforeach; ?>
  </ul>

  <button class="nav-toggle" aria-controls="nav-links" aria-expanded="false" aria-label="Toggle navigation"
    style="display:none;background:none;border:1px solid var(--line);color:var(--ink);padding:6px 10px;cursor:pointer;font-family:var(--mono);font-size:12px;border-radius:2px">
    menu
  </button>

  <div class="nav-status" aria-label="Availability">
    <span class="pulse-ok" aria-hidden="true"></span>
    available · q3 2026
  </div>
</nav>

<style>
@media (max-width:900px) {
  .nav-toggle { display:block !important; }
  .nav-links {
    display:none; position:fixed; top:0; left:0; right:0; bottom:0;
    background:rgba(11,11,16,.97); backdrop-filter:blur(12px);
    flex-direction:column; align-items:center; justify-content:center;
    gap:24px; font-size:18px; z-index:200;
  }
  .nav-links.nav-open { display:flex; }
  .nav-status { display:none; }
}
</style>
