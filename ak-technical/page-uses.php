<?php /* Template Name: Uses */ get_header(); ?>
<main>
<?php ak_page_head('07','uses',
  'Daily<br>drivers<span class="accent">.</span>',
  'Software, services and setups I use daily. Updated quarterly.',
  '$ cat ~/.uses'
); ?>

<div class="section" style="padding-bottom:72px">
  <div class="uses-grid">
    <?php
    $groups = [
      ['desktop',   [['editor','Cursor AI · VS Code'],['terminal','iTerm2 + zsh'],['design','Figma · Adobe XD'],['local','Local by Flywheel']]],
      ['wordpress', [['themes','Hello Elementor · custom'],['core','ACF Pro · Elementor · JetEngine'],['commerce','WooCommerce'],['members','Ultimate Member']]],
      ['webflow',   [['libs','Relume · Finsweet · Lumos'],['cms','Finsweet attributes'],['anim','Native IX2 + JS'],['commerce','Webflow Ecommerce']]],
      ['seo / perf',[['audits','SEMrush · Ahrefs'],['vitals','PageSpeed · WebPageTest'],['schema','schema.org JSON-LD'],['ai','llms.txt · GPT actions']]],
      ['ops',       [['vcs','Git · GitHub'],['pm','ClickUp · Notion · Trello'],['comms','Slack · Loom'],['monitor','UptimeRobot · Sentry']]],
      ['learning',  [['books','Refactoring UI'],['courses','The Complete JS · Udemy'],['newsletters','CSS-Tricks · Smashing'],['podcasts','ShopTalk · WP Builds']]],
    ];
    foreach ($groups as $i => [$group_title, $items]) : ?>
    <div class="uses-card reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="mono-label" style="margin-bottom:14px">// <?php echo esc_html($group_title); ?></div>
      <?php foreach ($items as [$k, $v]) : ?>
      <div class="uses-row">
        <span class="key"><?php echo esc_html($k); ?></span>
        <span class="val"><?php echo esc_html($v); ?></span>
      </div>
      <?php endforeach; ?>
    </div>
    <?php endforeach; ?>
  </div>
</div>
</main>
<?php get_footer(); ?>
