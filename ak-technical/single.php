<?php get_header(); the_post(); ?>
<main>
<div class="post-wrap">
  <div class="post-header">
    <a href="<?php echo esc_url(get_post_type_archive_link('post') ?: ak_page_url('blog')); ?>" class="post-back">← $ cd ..</a>
    <?php
    $cat  = get_the_category();
    $cat  = $cat ? $cat[0]->name : '';
    $read = ceil(str_word_count(strip_tags(get_the_content())) / 200);
    ?>
    <div class="post-meta">[<?php echo esc_html($cat); ?>] · <?php echo $read; ?> min read · <?php the_date('Y-m-d'); ?></div>
    <h1 class="post-title"><?php the_title(); ?></h1>
    <?php if (has_excerpt()) : ?>
    <div class="post-intro"><?php the_excerpt(); ?></div>
    <?php endif; ?>
  </div>

  <div class="post-body">
    <?php the_content(); ?>
  </div>
</div>

<?php
// Related posts
$cats    = get_the_category();
$cat_ids = array_column($cats, 'term_id');
$related = get_posts(['post_type'=>'post','posts_per_page'=>2,'post__not_in'=>[get_the_ID()],'category__in'=>$cat_ids]);
if ($related) : ?>
<div class="post-related">
  <?php foreach ($related as $r) :
    $rcat = get_the_category($r->ID);
    $rcat = $rcat ? $rcat[0]->name : '';
  ?>
  <a href="<?php echo get_permalink($r->ID); ?>" class="post-related-item">
    <div class="cat">./next [<?php echo esc_html($rcat); ?>]</div>
    <div class="title"><?php echo esc_html($r->post_title); ?></div>
  </a>
  <?php endforeach; ?>
</div>
<?php endif; ?>
</main>
<?php get_footer(); ?>
