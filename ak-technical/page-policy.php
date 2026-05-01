<?php /* Template Name: Policy */ get_header(); ?>
<main>
<?php ak_page_head('08','policy',
  'Fine<br>print<span class="accent">.</span>',
  'Privacy, cookies, client terms. Short. Human.',
  '$ cat LICENSE.md'
); ?>

<div class="policy-layout">
  <?php
  $sections = [
    ['privacy',      'I don\'t sell your data — full stop. Plausible analytics (cookieless) + ConvertKit newsletter. Emails stay with me.'],
    ['collected',    'Form fields (name, email, brief). Aggregated pageviews. Nothing else.'],
    ['usage',        'Reply to you. Improve the site. Never shared with third parties except to deliver services.'],
    ['cookies',      'Strictly necessary only. No marketing cookies. No cross-site trackers.'],
    ['gdpr',         'Data export, deletion, and objection handled within 7 days of request.'],
    ['client terms', '50% deposit · scope + timeline in writing · 2 revisions per milestone · late-payment after 30d · full contract pre-kickoff.'],
    ['contact',      'abanoubedd@gmail.com · Cairo, Egypt.'],
  ]; ?>

  <!-- TOC -->
  <nav class="policy-toc" aria-label="On this page">
    <div class="policy-toc-label">// on this page</div>
    <?php foreach ($sections as $s) : ?>
    <a class="policy-toc-item" href="#policy-<?php echo esc_attr(sanitize_title($s[0])); ?>">
      ./<?php echo esc_html($s[0]); ?>
    </a>
    <?php endforeach; ?>
    <div class="policy-toc-updated">// updated 2026-04-20</div>
  </nav>

  <!-- CONTENT -->
  <div>
    <?php foreach ($sections as $s) : ?>
    <div class="policy-section" id="policy-<?php echo esc_attr(sanitize_title($s[0])); ?>">
      <div class="policy-section-title">
        <span class="accent">##</span> <?php echo esc_html($s[0]); ?>
      </div>
      <div class="policy-section-body"><?php echo esc_html($s[1]); ?></div>
    </div>
    <?php endforeach; ?>
  </div>
</div>
</main>
<?php get_footer(); ?>
