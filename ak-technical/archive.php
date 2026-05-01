<?php get_header(); ?>
<main>
<?php ak_page_head('04','blog',
  'Field<br>notes<span class="accent">.</span>',
  'Writing on the craft — WordPress patterns, Webflow workflows, Core Web Vitals, and AI.',
  '$ cat ./notes/*.md'
); ?>

<div class="section" style="padding-bottom:72px">
  <?php
  $posts = get_posts(['post_type'=>'post','posts_per_page'=>-1,'post_status'=>'publish']);
  $first = $posts[0] ?? null;
  if ($first) :
    $cat   = get_the_category($first->ID);
    $cat   = $cat ? $cat[0]->name : 'General';
    $date  = get_the_date('M Y', $first->ID);
    $read  = ceil(str_word_count(strip_tags($first->post_content)) / 200) . ' min';
  ?>
  <!-- FEATURED -->
  <a href="<?php echo get_permalink($first->ID); ?>" class="blog-featured reveal-scale" style="text-decoration:none;display:grid">
    <div>
      <div class="blog-featured-cat">// pinned · <?php echo esc_html($cat); ?></div>
      <div class="blog-featured-title"><?php echo esc_html($first->post_title); ?></div>
      <div class="blog-featured-meta"><?php echo esc_html($date); ?> · <?php echo esc_html($read); ?></div>
    </div>
    <div class="blog-featured-visual">&gt; <?php echo esc_html(wp_trim_words($first->post_excerpt ?: $first->post_title, 8)); ?></div>
  </a>
  <?php endif; ?>

  <!-- LIST -->
  <div class="table-wrap blog-table">
    <div class="table-head">
      <span>#</span><span>title</span><span>cat</span><span>date</span><span>read</span>
    </div>
    <?php
    $rest = array_slice($posts, 1);
    if (!$rest) :
      // Fallback static blog data
      $rest_static = [
        ['02','ACF Pro patterns that hold up at 500+ posts',            'Mar 2026','11 min','WordPress'],
        ['03','The Webflow–Finsweet CMS pattern I use on every build',  'Feb 2026','8 min', 'Webflow'],
        ['04','I took four brands from 4s LCP to under 2s — here is how','Jan 2026','14 min','Performance'],
        ['05','Cursor AI in a WordPress workflow, one year in',         'Dec 2025','7 min', 'AI'],
        ['06','The SEMrush audit checklist I run before every launch',  'Nov 2025','9 min', 'SEO'],
        ['07','Webflow component libraries: naming, scope, governance', 'Oct 2025','10 min','Webflow'],
        ['08','When to pick Elementor vs Gutenberg vs custom blocks',   'Sep 2025','8 min', 'WordPress'],
      ];
      foreach ($rest_static as [$n,$t,$d,$r,$c]) : ?>
      <div class="table-row h-row" style="cursor:pointer">
        <span class="col-num"><?php echo esc_html($n); ?></span>
        <span class="post-title"><?php echo esc_html($t); ?></span>
        <span class="post-cat">[<?php echo esc_html($c); ?>]</span>
        <span style="color:var(--mute)"><?php echo esc_html($d); ?></span>
        <span style="color:var(--mute);text-align:right"><?php echo esc_html($r); ?></span>
      </div>
      <?php endforeach;
    else :
      foreach ($rest as $i => $p) :
        $cat  = get_the_category($p->ID);
        $cat  = $cat ? $cat[0]->name : '—';
        $date = get_the_date('M Y', $p->ID);
        $read = ceil(str_word_count(strip_tags($p->post_content)) / 200) . ' min';
      ?>
      <a href="<?php echo get_permalink($p->ID); ?>" class="table-row h-row" style="text-decoration:none">
        <span class="col-num"><?php printf('%02d', $i+2); ?></span>
        <span class="post-title"><?php echo esc_html($p->post_title); ?></span>
        <span class="post-cat">[<?php echo esc_html($cat); ?>]</span>
        <span style="color:var(--mute)"><?php echo esc_html($date); ?></span>
        <span style="color:var(--mute);text-align:right"><?php echo esc_html($read); ?></span>
      </a>
      <?php endforeach; endif; ?>
  </div>
</div>
</main>
<?php get_footer(); ?>
