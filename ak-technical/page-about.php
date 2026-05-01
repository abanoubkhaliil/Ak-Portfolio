<?php /* Template Name: About */ get_header(); ?>
<main>
<?php ak_page_head('01','about',
  'One <span class="accent">dev.</span><br>Full stack.',
  'Senior WordPress & Webflow developer, five years in production.',
  '$ whoami'
); ?>

<div class="about-layout">
  <div>
    <div class="about-bio">
      <p>I'm <strong>Abanoub Khalil</strong> — a senior dev based in Cairo, currently in-house at
        <span class="accent">InVitro Capital</span> running four portfolio websites concurrently.</p>
      <p>My day is split between custom PHP, ACF architecture, Webflow CMS builds, SEMrush audits,
         Core Web Vitals tuning, and making sites machine-legible via <span class="accent">llms.txt</span>.</p>
      <p>I care about: builds that pass QA first time, sites that stay fast a year in, and component
         libraries marketing can use without breaking.</p>
    </div>

    <div class="stats-block">
      <div style="color:var(--mute)">// stats.json</div>
      <div><span class="c-mute">"years_shipping":</span> <span class="c-accent">5+</span>,</div>
      <div><span class="c-mute">"brands_in_flight":</span> <span class="c-accent">4</span>,</div>
      <div><span class="c-mute">"uptime":</span> <span class="c-ok">"99.9%"</span>,</div>
      <div><span class="c-mute">"avg_lcp":</span> <span class="c-ok">"1.5s"</span>,</div>
      <div><span class="c-mute">"qa_first_pass":</span> <span class="c-ok">true</span></div>
    </div>
  </div>

  <div>
    <div class="git-log-label">// git log --oneline</div>
    <div class="git-log">
      <?php
      $history = [
        ['8f2a1','invitro capital — senior wp & webflow','2024 → now'],
        ['c91bd','meezy — senior webflow',               '2024 → 2025'],
        ['4ed77','marketex — senior wp',                 '2024'],
        ['1aab3','indigo media — full-stack wp',         '2023 → 2024'],
        ['f02c9','orthoplex — senior wp',                '2023'],
        ['7bc41','kaii lab — wp & webflow',              '2021 → 2023'],
        ['3d8fa','zatmasr — wp',                         '2020 → 2021'],
        ['9ce12','marvelous — wp & frontend',            '2019 → 2020'],
        ['0b7ee','hosterz — junior wp',                  '2018 → 2019'],
      ];
      foreach ($history as $c) : ?>
      <div class="git-row h-row">
        <span class="git-hash"><?php echo esc_html($c[0]); ?></span>
        <span class="git-msg"><?php echo esc_html($c[1]); ?></span>
        <span class="git-date"><?php echo esc_html($c[2]); ?></span>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</div>
</main>
<?php get_footer(); ?>
