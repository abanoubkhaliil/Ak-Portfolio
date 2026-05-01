<?php /* Template Name: Stack */ get_header(); ?>
<main>
<?php ak_page_head('11','stack',
  'The<br>stack<span class="accent">.</span>',
  'Where I\'m expert, competent, and still learning. Honest levels — 5 is shipped-in-production.',
  '$ cat ~/.capabilities'
); ?>

<!-- LEGEND -->
<div class="stack-legend">
  <?php
  $levels = [['1','reading'],['2','comfortable'],['3','shipping'],['4','fluent'],['5','expert']];
  foreach ($levels as [$n, $label]) : ?>
  <div class="stack-legend-item">
    <div class="skill-bar">
      <?php for ($i=1; $i<=5; $i++) : ?>
      <div class="skill-pip" style="background:<?php echo $i<=$n ? 'var(--accent)' : 'var(--line)'; ?>"></div>
      <?php endfor; ?>
    </div>
    <span><span style="color:var(--ink)"><?php echo $n; ?></span> · <?php echo esc_html($label); ?></span>
  </div>
  <?php endforeach; ?>
</div>

<div class="section" style="padding-bottom:72px">
  <?php
  $matrix = [
    ['WordPress',       'var(--accent)',      [['PHP / MySQL',5,'8 yrs'],['ACF Pro',5,'6 yrs'],['Elementor Pro',5,'6 yrs'],['JetEngine',4,'3 yrs'],['WooCommerce',4,'5 yrs'],['Gutenberg blocks',3,'2 yrs'],['Ultimate Member',4,'2 yrs'],['REST / Auth',4,'3 yrs']]],
    ['Webflow',         'var(--accent-glow)', [['CMS collections',5,'5 yrs'],['Relume',5,'3 yrs'],['Finsweet attributes',5,'3 yrs'],['Lumos / client-first',4,'2 yrs'],['IX2 interactions',4,'4 yrs'],['Ecommerce',3,'2 yrs'],['Logic / Memberstack',3,'1 yr']]],
    ['Performance & SEO','var(--ok)',         [['Core Web Vitals',5,'4 yrs'],['SEMrush audits',5,'3 yrs'],['schema.org JSON-LD',4,'3 yrs'],['llms.txt',5,'1 yr'],['Image pipelines',4,'3 yrs'],['Caching (Redis/LSC)',4,'4 yrs'],['Lighthouse CI',3,'2 yrs']]],
    ['Frontend',        'var(--ink2)',        [['HTML / CSS',5,'8 yrs'],['JavaScript (ES6+)',4,'5 yrs'],['React (reading)',3,'2 yrs'],['Tailwind',4,'3 yrs'],['GSAP',3,'2 yrs'],['Figma → code',5,'6 yrs']]],
    ['Ops & Tooling',   'var(--warn)',        [['Git / GitHub',5,'7 yrs'],['Cursor AI',5,'1 yr'],['Linux / SSH',4,'5 yrs'],['CI/CD (GH Actions)',3,'2 yrs'],['Monitoring (Sentry)',3,'3 yrs'],['Loom + docs',5,'5 yrs']]],
  ];
  ?>
  <div class="stack-matrix">
    <?php foreach ($matrix as $i => [$cat, $color, $skills]) : ?>
    <div class="stack-group reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="stack-group-hd">
        <div class="stack-group-title"><?php echo esc_html($cat); ?><span style="color:<?php echo $color; ?>">.</span></div>
        <div class="stack-group-count"><?php echo count($skills); ?> skills</div>
      </div>
      <?php foreach ($skills as [$name, $level, $years]) : ?>
      <div class="skill-row">
        <span class="skill-name"><?php echo esc_html($name); ?></span>
        <div class="skill-bar">
          <?php for ($j=1; $j<=5; $j++) : ?>
          <div class="skill-pip" style="background:<?php echo $j<=$level ? $color : 'var(--line)'; ?>"></div>
          <?php endfor; ?>
        </div>
        <span class="skill-years"><?php echo esc_html($years); ?></span>
      </div>
      <?php endforeach; ?>
    </div>
    <?php endforeach; ?>
  </div>

  <!-- NOT YET -->
  <div class="not-yet">
    <div class="mono-label">// honest.list — not yet expert</div>
    <div class="not-yet-grid">
      <?php foreach (['React production apps','Next.js SSR','TypeScript at scale','Mobile native','Supabase / Postgres','Figma Dev Mode variables','Framer Motion','Container queries'] as $item) : ?>
      <div class="not-yet-item"><span class="circle">&#9675;</span> <?php echo esc_html($item); ?></div>
      <?php endforeach; ?>
    </div>
  </div>
</div>
</main>
<?php get_footer(); ?>
