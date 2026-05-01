<?php /* Template Name: Work */ get_header(); ?>
<main>
<?php ak_page_head('03','work',
  'Shipped<span class="accent">.</span> Live<span class="accent">.</span> Fast<span class="accent">.</span>',
  '12 selected builds. Real metrics. Sorted by recency.',
  '$ ls -la ./work'
); ?>

<!-- FILTER BAR -->
<div class="work-filter">
  <span class="filter-label">filter:</span>
  <button class="chip active" data-filter="all">--all</button>
  <button class="chip" data-filter="wordpress">--wordpress</button>
  <button class="chip" data-filter="webflow">--webflow</button>
  <span class="filter-count">[12/12] results</span>
</div>

<div class="section-sm" style="padding-bottom:72px">
  <!-- TABLE -->
  <div class="table-wrap work-full">
    <div class="table-head">
      <span>#</span><span>project</span><span>stack</span><span>role</span><span>lcp</span><span>yr</span><span></span>
    </div>
    <?php foreach (ak_work_data() as [$n,$p,$s,$r,$l,$y,$live]) : ?>
    <div class="table-row h-row" data-work-stack="<?php echo esc_attr($s); ?>">
      <span class="col-num"><?php echo esc_html($n); ?></span>
      <span class="col-name">
        <?php echo esc_html($p); ?>
        <?php if ($live) echo '<span class="live-dot"></span>'; ?>
      </span>
      <span><?php echo esc_html($s); ?></span>
      <span><?php echo esc_html($r); ?></span>
      <span class="col-lcp"><?php echo esc_html($l); ?></span>
      <span><?php echo esc_html($y); ?></span>
      <span class="col-link h-link">visit ↗</span>
    </div>
    <?php endforeach; ?>
  </div>

  <!-- TILE GRID -->
  <div class="tile-grid">
    <?php foreach (array_slice(ak_work_data(), 0, 6) as $i => [$n,$p,$s,$r,$l,$y,$live]) : ?>
    <div class="tile-card reveal-scale" data-stagger="<?php echo $i; ?>" data-work-tile="<?php echo esc_attr($s); ?>">
      <div class="tile-img"><?php echo esc_html($p); ?></div>
      <div class="tile-meta">
        <span>./<?php echo esc_html(strtolower(preg_replace('/[^a-z0-9]/i','-',$p))); ?></span>
        <span class="lcp"><?php echo esc_html($l); ?></span>
      </div>
    </div>
    <?php endforeach; ?>
  </div>
</div>
</main>
<?php get_footer(); ?>
