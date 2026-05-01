
<footer class="site-footer" role="contentinfo">
  <div class="footer-grid">
    <div>
      <div class="footer-brand-name">
        abanoub<br>khalil<span>.</span>
      </div>
      <p class="footer-brand-sub">
        senior_wp_webflow_developer · cairo.eg · currently @ invitro_capital
      </p>
    </div>

    <?php
    $cols = [
      '// site'    => ['home','about','services','work'],
      '// writing' => ['blog','ai','uses','policy'],
      '// more'    => ['now','changelog','stack','clients'],
    ];
    foreach ($cols as $title => $links) : ?>
    <div>
      <span class="footer-col-title"><?php echo esc_html($title); ?></span>
      <ul class="footer-col-links">
        <?php foreach ($links as $slug) : ?>
        <li><a href="<?php echo esc_url(ak_page_url($slug)); ?>">./ <?php echo esc_html($slug); ?></a></li>
        <?php endforeach; ?>
      </ul>
    </div>
    <?php endforeach; ?>
  </div>

  <div class="footer-bar">
    <span>// &copy; <?php echo date('Y'); ?> &middot; all rights &middot; some reserved</span>
    <span class="ok">&#9679; build:passing &nbsp; &#9679; uptime:99.9%</span>
    <span>akstudio.me</span>
  </div>
</footer>

</div><!-- .site-wrap -->
<?php wp_footer(); ?>
</body>
</html>
