<?php /* Template Name: Services */ get_header(); ?>
<main>
<?php ak_page_head('02','services',
  'Services<span class="accent">.</span>',
  'Five services, priced from, scoped clearly, delivered on time.',
  '$ ls ./services'
); ?>

<div class="section" style="padding-bottom:72px">
  <div class="services-grid">
    <?php
    $services = [
      ['01','WordPress Development',
       'Custom themes, plugins, and CMS architectures built on ACF Pro, Elementor Pro, JetEngine and WooCommerce. Clean PHP, real engineering — not page-builder soup.',
       ['Custom themes from Figma','ACF field architecture','WooCommerce stores','Custom post types & relations','Plugin extensions (e.g. Ultimate Member)','REST API integrations'],
       'from $3.5k','2–6 weeks'],
      ['02','Webflow Development',
       'Webflow CMS builds with Relume, Finsweet and Lumos. Reusable component libraries, dynamic interactions, and global style systems that designers love handing off.',
       ['Figma-to-Webflow builds','CMS collection architecture','Finsweet CMS attributes','Relume component libraries','Webflow Ecommerce','Client training & handoff'],
       'from $2.5k','1–4 weeks'],
      ['03','Performance & Core Web Vitals',
       'Diagnose and fix slow sites. LCP, CLS, FID tuning with measurable before/after. Caching, image pipelines, render-blocking audits, and regression workflows.',
       ['Lighthouse audits','LCP / CLS / FID tuning','Image & asset pipelines','Caching strategy','Third-party script audit','Regression monitoring'],
       'from $1.2k','3–10 days'],
      ['04','SEO & AI Findability',
       'Full SEMrush audits, structured data, on-page SEO, and llms.txt for AI language-model indexing so your content surfaces in ChatGPT and Claude.',
       ['SEMrush technical audit','Schema / structured data','On-page optimization','llms.txt for AI indexing','Internal linking','Core Web Vitals SEO'],
       'from $900','1–2 weeks'],
      ['05','Multi-brand maintenance',
       'Monthly retainer for teams running 2+ brands. Uptime, updates, backups, regression testing, and a shared component library so nothing drifts.',
       ['99.9% uptime SLA','Weekly updates & backups','Shared component library','Regression testing','Security patching','Priority response'],
       'from $1.8k/mo','ongoing'],
    ];

    foreach ($services as $i => [$n, $title, $desc, $items, $price, $dur]) : ?>
    <div class="service-card reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="service-card-hd">
        <span>/ <?php echo esc_html($n); ?></span>
        <span class="price"><?php echo esc_html($price); ?></span>
      </div>
      <div class="service-card-title"><?php echo esc_html($title); ?></div>
      <div class="service-card-desc"><?php echo esc_html($desc); ?></div>
      <div class="mono-label" style="margin:22px 0 10px">// includes</div>
      <div class="service-includes">
        <?php foreach ($items as $item) : ?>
        <div><span class="plus">+ </span><?php echo esc_html($item); ?></div>
        <?php endforeach; ?>
      </div>
      <div class="service-card-ft">
        <span>duration: <span class="dur-val"><?php echo esc_html($dur); ?></span></span>
        <a href="<?php echo esc_url(ak_page_url('contact')); ?>" class="h-link" style="color:var(--accent)">
          ./brief <span class="h-arrow">→</span>
        </a>
      </div>
    </div>
    <?php endforeach; ?>

    <!-- Custom CTA card -->
    <div class="service-cta-card reveal h-card" data-stagger="5">
      <div>
        <div style="font-family:var(--mono);font-size:11px;opacity:.85">// need something custom?</div>
        <div style="font-size:36px;font-weight:700;letter-spacing:-.8px;margin-top:16px;line-height:1">
          Build me a<br>stack.
        </div>
      </div>
      <a href="<?php echo esc_url(ak_page_url('contact')); ?>" class="btn btn-white btn-mono">
        $ start_brief <span class="btn-arrow">→</span>
      </a>
    </div>
  </div>
</div>
</main>
<?php get_footer(); ?>
