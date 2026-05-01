<?php get_header(); ?>
<main>
  <?php while (have_posts()) : the_post(); ?>
  <article style="max-width:800px;margin:0 auto;padding:56px 40px 80px;font-size:16px;line-height:1.75;color:var(--ink2)">
    <h1 style="font-size:72px;font-weight:700;letter-spacing:-2px;line-height:.95;color:var(--ink);margin-bottom:40px">
      <?php the_title(); ?>
    </h1>
    <div class="post-body"><?php the_content(); ?></div>
  </article>
  <?php endwhile; ?>
</main>
<?php get_footer(); ?>
