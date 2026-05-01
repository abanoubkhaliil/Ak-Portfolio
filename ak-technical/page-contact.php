<?php /* Template Name: Contact */ get_header(); ?>
<main>
<?php ak_page_head('05','contact',
  'Start a<br>project<span class="accent">.</span>',
  'Fill the brief or email direct. Typical response within 24h.',
  '$ echo $contact > brief.md'
); ?>

<div class="contact-layout">
  <!-- FORM -->
  <div class="contact-form-wrap">
    <div class="mono-label" style="margin-bottom:20px">// brief.form</div>
    <form class="contact-form form-group" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
      <?php wp_nonce_field('ak_contact','ak_nonce'); ?>
      <input type="hidden" name="action" value="ak_contact">

      <div>
        <label class="form-label" for="cf_name">name</label>
        <input class="form-input" id="cf_name" name="cf_name" type="text" placeholder="your name" required autocomplete="name">
      </div>
      <div>
        <label class="form-label" for="cf_email">email</label>
        <input class="form-input" id="cf_email" name="cf_email" type="email" placeholder="you@domain.com" required autocomplete="email">
      </div>
      <div>
        <label class="form-label">service</label>
        <div class="service-chips">
          <?php foreach (['wp'=>'WordPress','webflow'=>'Webflow','perf'=>'Performance','seo'=>'SEO / AI','ret'=>'Retainer'] as $k => $v) : ?>
          <button type="button" class="service-chip<?php echo $k==='wp' ? ' active' : ''; ?>" data-value="<?php echo esc_attr($k); ?>">
            --<?php echo esc_html($k); ?>
          </button>
          <?php endforeach; ?>
          <input type="hidden" name="cf_service" id="cf_service" value="wp">
        </div>
      </div>
      <div>
        <label class="form-label" for="cf_budget">budget_usd</label>
        <input class="form-input" id="cf_budget" name="cf_budget" type="text" placeholder="e.g. 3000 — 8000" autocomplete="off">
      </div>
      <div>
        <label class="form-label" for="cf_brief">brief</label>
        <textarea class="form-textarea" id="cf_brief" name="cf_brief" placeholder="what are you building, and by when?" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-mono btn-lg" style="align-self:flex-start">
        $ submit_brief <span class="btn-arrow">→</span>
      </button>
    </form>
    <?php if (isset($_GET['sent'])) : ?>
    <div style="margin-top:16px;padding:12px 16px;background:rgba(74,222,128,.1);border:1px solid var(--ok);font-family:var(--mono);font-size:13px;color:var(--ok);border-radius:2px">
      ✓ Brief received — I'll reply within 24h.
    </div>
    <?php endif; ?>
  </div>

  <!-- SIDE INFO -->
  <div class="contact-side">
    <div class="direct-channels">
      <div style="color:var(--mute)">// direct.channels</div>
      <div class="email">abanoubedd<span class="at">@</span>gmail.com</div>
      <div class="row">./phone &nbsp; +20 103 000 1799</div>
      <div class="row">./tz &nbsp;&nbsp;&nbsp; UTC+2 (cairo)</div>
      <div class="row">./reply &nbsp;<span class="ok">&lt; 24h</span></div>
      <div class="row">./status <span class="ok">&#9679; available q3</span></div>
    </div>
    <div class="availability-card">
      <div class="sub">// capacity.q3_2026</div>
      <div class="slots">2 slots<br>left.</div>
      <div class="start">starting july 2026</div>
    </div>
  </div>
</div>

<script>
// Wire chip clicks to hidden input
document.querySelectorAll('.service-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.service-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('cf_service').value = btn.dataset.value;
  });
});
</script>
</main>
<?php get_footer(); ?>
