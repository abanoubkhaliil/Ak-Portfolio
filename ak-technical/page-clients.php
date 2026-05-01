<?php /* Template Name: Clients */ get_header(); ?>
<main>
<?php ak_page_head('12','clients',
  'Kind<br>words<span class="accent">.</span>',
  'What founders, CMOs and design leads have said after shipping together.',
  '$ cat ./clients/kind-words.md'
); ?>

<?php
$logos = ['InVitro Capital','AllCare.ai','AllRx.ai','Meezy','Kaii Lab','Beltone','AwkwardAds','Asfour','Rainman','Cutmethane','Obourplast','Electricians LA'];
$quotes = [
  ['Abanoub shipped our four brand sites under a single component system. Content updates that used to take a day now take an hour.',
   'Karim Elsahy','Founder','InVitro Capital','multi-brand · ACF','−40%'],
  ['We went from 4.1s to 1.6s LCP on Meezy.eu in three weeks. No drama, just a very senior pair of hands.',
   'Lena Visser','Head of Design','Meezy','webflow · performance','−61%'],
  ['The llms.txt work paid for itself. AllRx.ai now shows up correctly when investors ask ChatGPT about our portfolio.',
   'Maya Cohen','CMO','AllRx.ai','AI findability','+3× LLM refs'],
  ['Handed off a Webflow project cleaner than I thought was possible. Named components, CMS governance doc, the whole thing.',
   'David Okafor','Creative Director','Kaii Lab','webflow · handoff','0 tickets / 6mo'],
  ['Took over a crumbling Elementor site and made it a system. Our marketing team can finally publish without breaking things.',
   'Farida Hassan','Marketing Lead','Beltone Holding','wordpress · elementor','−60% bugs'],
  ['Pragmatic, fast, communicates every Friday. Exactly what a retainer is supposed to feel like.',
   'Robert Yun','Operations','Cutmethane.eu','retainer','99.98% uptime'],
];
?>

<!-- LOGO WALL -->
<div class="logo-wall" aria-label="Clients">
  <?php foreach ($logos as $logo) : ?>
  <div class="logo-cell reveal" data-stagger="<?php echo array_search($logo,$logos) % 6; ?>">
    <?php echo esc_html($logo); ?>
  </div>
  <?php endforeach; ?>
</div>

<div class="section" style="padding-bottom:72px">
  <!-- PULL QUOTE -->
  <div class="pull-quote">
    <div class="pull-quote-label">// featured</div>
    <div class="pull-quote-text">"<?php echo esc_html($quotes[0][0]); ?>"</div>
    <div class="pull-quote-attr">
      <?php
      $initials = implode('', array_map(fn($w) => $w[0], explode(' ', $quotes[0][1])));
      ?>
      <div class="avatar avatar-lg"><?php echo esc_html($initials); ?></div>
      <span class="attr-name"><?php echo esc_html($quotes[0][1]); ?></span>
      <span class="attr-role">/ <?php echo esc_html($quotes[0][2]); ?> · <?php echo esc_html($quotes[0][3]); ?></span>
      <span class="attr-metric"><?php echo esc_html($quotes[0][5]); ?></span>
    </div>
  </div>

  <!-- TESTIMONIAL GRID -->
  <div class="testimonials-grid">
    <?php foreach (array_slice($quotes, 1) as $i => $q) :
      $initials = implode('', array_map(fn($w) => $w[0], explode(' ', $q[1])));
    ?>
    <div class="testimonial-card reveal h-card" data-stagger="<?php echo $i; ?>">
      <div class="testimonial-tag">
        <span>// <?php echo esc_html($q[4]); ?></span>
        <span class="metric"><?php echo esc_html($q[5]); ?></span>
      </div>
      <div class="testimonial-text">"<?php echo esc_html($q[0]); ?>"</div>
      <div class="testimonial-person">
        <div class="avatar avatar-sm"><?php echo esc_html($initials); ?></div>
        <div>
          <span class="name"><?php echo esc_html($q[1]); ?></span>
          <span class="role"><?php echo esc_html($q[2]); ?> · <?php echo esc_html($q[3]); ?></span>
        </div>
      </div>
    </div>
    <?php endforeach; ?>
  </div>

  <!-- CTA -->
  <div class="clients-cta">
    <div>
      <div class="sub">// next.client</div>
      <div class="num">Be the 13th.</div>
      <div class="when">two retainer slots open starting july 2026.</div>
    </div>
    <div style="justify-self:end">
      <a href="<?php echo esc_url(ak_page_url('contact')); ?>" class="btn btn-white btn-mono btn-lg">
        $ start_brief <span class="btn-arrow">→</span>
      </a>
    </div>
  </div>
</div>
</main>
<?php get_footer(); ?>
