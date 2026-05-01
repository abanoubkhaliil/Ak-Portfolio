<?php /* Template Name: Changelog */ get_header(); ?>
<main>
<?php ak_page_head('10','changelog',
  'Change<br>log<span class="accent">.</span>',
  'Every meaningful update to this site. Written for me, left public for you.',
  '$ git log --oneline --tags'
); ?>

<div class="section" style="padding-bottom:72px;max-width:1000px;margin:0 auto">
  <?php
  $entries = [
    ['1.0.26','2026-04-20','feat',   ['New Technical portfolio export — single-file HTML','Added /now, /changelog, /stack, /clients pages','Typography: tightened display tracking at 164px']],
    ['1.0.24','2026-04-02','perf',   ['LCP 1.8s → 1.4s on home via inline critical CSS','Swapped hero font to Space Grotesk (variable)','Replaced Plausible script with server-side proxy']],
    ['1.0.21','2026-03-14','content',['New post: "ACF Pro patterns that hold up at 500+ posts"','Rewrote /about with stats.json block','Added git-log-style work history']],
    ['1.0.18','2026-02-09','feat',   ['New /ai resources page + newsletter signup','Added llms.txt at site root','Schema.org JSON-LD on all post pages']],
    ['1.0.15','2026-01-22','fix',    ['Fixed CLS on services grid (reserved image slots)','Tab focus outline visible across dark surfaces','Contact form now rate-limits at 3/min']],
    ['1.0.12','2025-12-05','feat',   ['Portfolio filter: wordpress / webflow / all','KPI band on home','Dark-first redesign launched']],
    ['1.0.08','2025-10-18','content',['Added 4 new case cards (InVitro brands)','Retired old marketing copy in favour of stats']],
    ['1.0.00','2025-08-01','feat',   ['akstudio.me launch — Webflow → custom','Initial blog with 5 seed posts']],
  ];
  $type_colors = ['feat'=>'var(--accent)','perf'=>'var(--ok)','content'=>'var(--ink2)','fix'=>'var(--warn)'];
  ?>

  <div class="changelog-legend">
    <span class="cl-feat">&#9632; feat</span>
    <span class="cl-perf">&#9632; perf</span>
    <span class="cl-content">&#9632; content</span>
    <span class="cl-fix">&#9632; fix</span>
    <span class="count"><?php echo count($entries); ?> entries · newest first</span>
  </div>

  <div class="changelog-timeline">
    <div class="changelog-axis"></div>

    <?php foreach ($entries as $i => [$v, $d, $type, $items]) :
      $color = $type_colors[$type] ?? 'var(--ink2)';
    ?>
    <div class="changelog-entry reveal-left" data-stagger="<?php echo $i; ?>">
      <div class="changelog-dot cl-<?php echo esc_attr($type); ?>" style="color:<?php echo $color; ?>"></div>
      <div class="changelog-head">
        <span class="changelog-v">v<?php echo esc_html($v); ?></span>
        <span class="changelog-type-tag cl-<?php echo esc_attr($type); ?>"><?php echo esc_html($type); ?></span>
        <span class="changelog-date"><?php echo esc_html($d); ?></span>
      </div>
      <ul class="changelog-items">
        <?php foreach ($items as $item) : ?>
        <li><span class="plus cl-<?php echo esc_attr($type); ?>">+</span> <?php echo esc_html($item); ?></li>
        <?php endforeach; ?>
      </ul>
    </div>
    <?php endforeach; ?>
  </div>

  <div class="changelog-archive">
    $ git log --before=2025-08-01 &nbsp;→&nbsp; <span class="accent">previous-portfolio.archive</span>
  </div>
</div>
</main>
<?php get_footer(); ?>
