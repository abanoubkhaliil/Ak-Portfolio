<?php get_header(); ?>
<main>

<!-- HERO ─────────────────────────────────────────────────────────── -->
<section class="home-hero hero-rise" aria-label="Introduction">
  <div class="home-hero-top">
    <div class="cmd">$ whoami<span> — senior wp &amp; webflow developer · cairo, eg</span></div>
    <div class="ver">v1.0.26 · last build <?php echo date('Y-m-d'); ?></div>
  </div>
  <h1 class="home-heading">
    I build<br>
    websites <span class="accent">that</span><br>
    don't <span class="underline">break.</span>
  </h1>
  <div class="home-hero-bottom">
    <p class="home-hero-desc">
      Senior developer specialising in WordPress and Webflow. Five years of
      shipping multi-brand platforms tuned for Core Web Vitals, SEO and 99.9%
      uptime. Currently in-house at <strong>InVitro Capital.</strong>
    </p>
    <div class="home-hero-ctas">
      <a href="<?php echo esc_url(ak_page_url('contact')); ?>" class="btn btn-primary btn-mono btn-lg">
        start_project&nbsp;&nbsp;<span class="btn-arrow">→</span>
      </a>
      <a href="<?php echo esc_url(ak_page_url('work')); ?>" class="btn btn-ghost btn-mono btn-lg">
        view_work [12]
      </a>
    </div>
  </div>
</section>

<!-- TICKER ───────────────────────────────────────────────────────── -->
<div class="ticker" aria-hidden="true">
  <div class="ticker-track">
    <?php
    $pills = ['● WORDPRESS','● WEBFLOW','● ACF PRO','● ELEMENTOR PRO','● JETENGINE',
              '● WOOCOMMERCE','● RELUME','● FINSWEET','● PHP / MYSQL','● SEMRUSH',
              '● CORE WEB VITALS','● llms.txt','● CURSOR AI'];
    foreach (array_merge($pills, $pills) as $i => $p) :
      $cls = ($i % 3 === 0) ? ' class="t-accent"' : '';
    ?>
    <span<?php echo $cls; ?>><?php echo esc_html($p); ?></span>
    <?php endforeach; ?>
  </div>
</div>

<!-- STACK GRID ───────────────────────────────────────────────────── -->
<section class="section" aria-label="Capabilities">
  <div class="home-section-hd">
    <div>
      <div class="home-section-label">[02] / stack</div>
      <div class="home-section-title">One developer. Full stack.</div>
    </div>
    <span class="mono-label">4 capabilities — depth across each</span>
  </div>
  <div class="stack-grid">
    <?php
    $caps = [
      ['wordpress',   'Custom themes, ACF Pro, Elementor, JetEngine, WooCommerce, PHP / MySQL.', '8 yrs'],
      ['webflow',     'CMS collections, Relume, Finsweet, component libraries, Ecommerce.',      '5 yrs'],
      ['performance', 'CWV tuning, caching, asset pipelines, regression testing.',                '99.9%'],
      ['findability', 'SEMrush audits, structured data, llms.txt for AI indexing.',               'SEMrush'],
    ];
    foreach ($caps as $i => [$name, $desc, $key]) : ?>
    <div class="stack-card reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="mono-label">0<?php echo $i+1; ?>.<?php echo esc_html($name); ?></div>
      <div class="stack-card-key"><?php echo esc_html($key); ?></div>
      <div class="stack-card-val"><?php echo esc_html($desc); ?></div>
    </div>
    <?php endforeach; ?>
  </div>
</section>

<!-- WORK TABLE ───────────────────────────────────────────────────── -->
<section class="section-sm" style="padding-bottom:48px">
  <div class="home-section-hd" style="margin-bottom:20px">
    <div>
      <div class="home-section-label">[03] / selected_work</div>
      <div class="home-section-title">Shipped. Live. Fast.</div>
    </div>
    <a href="<?php echo esc_url(ak_page_url('work')); ?>" class="h-link" style="font-family:var(--mono);font-size:12px;color:var(--accent)">
      $ ls -la ./work <span class="h-arrow">→</span>
    </a>
  </div>

  <div class="table-wrap home-work">
    <div class="table-head">
      <span>#</span><span>project</span><span>stack</span><span>role</span><span>lcp</span><span>year</span>
    </div>
    <?php
    $work_q = new WP_Query(['post_type'=>'ak_work','posts_per_page'=>6,'orderby'=>'menu_order','order'=>'ASC']);
    if ($work_q->have_posts()) :
      $i = 0;
      while ($work_q->have_posts()) : $work_q->the_post(); $i++;
        $stack = get_post_meta(get_the_ID(),'_ak_stack',true);
        $role  = get_post_meta(get_the_ID(),'_ak_role', true);
        $lcp   = get_post_meta(get_the_ID(),'_ak_lcp',  true);
        $year  = get_post_meta(get_the_ID(),'_ak_year', true);
        $live  = get_post_meta(get_the_ID(),'_ak_live', true);
    ?>
    <div class="table-row h-row">
      <span class="col-num"><?php printf('%02d', $i); ?></span>
      <span class="col-name"><?php the_title(); ?><?php if ($live) echo '<span class="live-dot" aria-label="Live"></span>'; ?></span>
      <span><?php echo esc_html($stack); ?></span>
      <span><?php echo esc_html($role); ?></span>
      <span class="col-lcp"><?php echo esc_html($lcp); ?></span>
      <span><?php echo esc_html($year); ?></span>
    </div>
    <?php endwhile; wp_reset_postdata();
    else :
      foreach (array_slice(ak_work_data(), 0, 6) as [$n,$p,$s,$r,$l,$y,$live]) : ?>
    <div class="table-row h-row">
      <span class="col-num"><?php echo esc_html($n); ?></span>
      <span class="col-name"><?php echo esc_html($p); ?><?php if ($live) echo '<span class="live-dot"></span>'; ?></span>
      <span><?php echo esc_html($s); ?></span>
      <span><?php echo esc_html($r); ?></span>
      <span class="col-lcp"><?php echo esc_html($l); ?></span>
      <span><?php echo esc_html($y); ?></span>
    </div>
    <?php endforeach; endif; ?>
  </div>
</section>

<!-- METRICS ──────────────────────────────────────────────────────── -->
<div class="metrics-band" aria-label="Key metrics">
  <?php
  $metrics = [
    ['5+',    'years shipping sites', 'exp'],
    ['−40%',  'content update time',  'ops'],
    ['99.9%', 'uptime / 4 brands',    'rel'],
    ['−60%',  'post-launch bugs',     'qa'],
  ];
  foreach ($metrics as $i => [$n, $label, $key]) :
    $neg = str_starts_with($n, '−');
    $num = preg_replace('/[^0-9.]/', '', $n);
    preg_match('/[%+]/', $n, $m); $sym = $m[0] ?? '';
  ?>
  <div class="metric-item reveal" data-stagger="<?php echo $i; ?>">
    <div class="metric-key">&#916;.<?php echo esc_html($key); ?></div>
    <div class="metric-num">
      <?php if ($neg) : ?>
        <span class="accent">−</span><?php echo esc_html($num.$sym); ?>
      <?php else : ?>
        <?php echo esc_html($num); ?><span class="accent"><?php echo esc_html($sym); ?></span>
      <?php endif; ?>
    </div>
    <div class="metric-label"><?php echo esc_html($label); ?></div>
  </div>
  <?php endforeach; ?>
</div>

<!-- BOTTOM CTA ───────────────────────────────────────────────────── -->
<section class="home-cta">
  <div class="home-cta-prompt">$ echo $contact</div>
  <div class="home-cta-email">
    abanoubedd<br><span class="mute">@gmail.com</span>
  </div>
  <div class="home-cta-bottom">
    <p class="home-cta-desc">Open to full-time, contract and multi-brand in-house work. Usually replies within a day.</p>
    <a href="<?php echo esc_url(ak_page_url('contact')); ?>" class="btn btn-primary btn-mono btn-lg">
      $ start_project <span class="btn-arrow">→</span>
    </a>
  </div>
</section>

</main>
<?php get_footer(); ?>
