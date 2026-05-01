<?php /* Template Name: AI Resources */ get_header(); ?>
<main>
<?php ak_page_head('06','ai_resources',
  'AI<br>resources<span class="accent">.</span>',
  'Templates, prompts and patterns for making sites legible to LLMs.',
  '$ cat ./ai/README.md'
); ?>

<div class="section" style="padding-bottom:72px">
  <div class="ai-grid">
    <?php
    $resources = [
      ['llms.txt template',    'The exact file I drop on every site.',          'template',    'txt'],
      ['Cursor AI for WP',     'One year shipping WordPress with Cursor.',       'workflow',    'md'],
      ['Schema for AI search', 'JSON-LD patterns that resurface in LLM answers.','pattern',    'json'],
      ['AI content audit',     'Ask Claude about your site. Fix hallucinations.','checklist',  'md'],
      ['Prompt library · QA',  'Prompts for pre-launch QA and SEO audits.',      'prompts',    'md'],
      ['GPT Actions + Webflow','Webflow CMS → custom GPT actions.',              'integration','yml'],
    ];
    foreach ($resources as $i => [$title, $desc, $tag, $ext]) : ?>
    <div class="ai-card reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="ai-card-tag">
        <span>// <?php echo esc_html($tag); ?></span>
        <span class="ext">.<?php echo esc_html($ext); ?></span>
      </div>
      <div class="ai-card-title"><?php echo esc_html($title); ?></div>
      <div class="ai-card-desc"><?php echo esc_html($desc); ?></div>
      <div class="ai-card-cta">$ open_resource →</div>
    </div>
    <?php endforeach; ?>
  </div>

  <!-- NEWSLETTER -->
  <div class="ai-newsletter">
    <div>
      <div style="font-family:var(--mono);font-size:11px;color:var(--accent)">$ subscribe --newsletter</div>
      <div class="newsletter-title">
        One email / month.<br>
        What I learned <span class="accent">building for AI.</span>
      </div>
    </div>
    <form class="newsletter-form" method="post" action="#">
      <input class="newsletter-input" type="email" name="email" placeholder="you@domain.com" required autocomplete="email">
      <button type="submit" class="btn btn-primary btn-mono" style="border-radius:0">$ subscribe</button>
    </form>
  </div>
</div>
</main>
<?php get_footer(); ?>
