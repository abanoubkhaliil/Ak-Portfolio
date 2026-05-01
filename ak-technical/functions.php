<?php
/**
 * AK Technical — functions.php
 * Theme setup, enqueue, SEO meta, schema, helpers.
 */

// ── Theme setup ──────────────────────────────────────────────────────────────
function ak_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', [ 'search-form', 'gallery', 'caption', 'style', 'script' ] );
    add_theme_support( 'custom-logo' );
    add_theme_support( 'menus' );

    register_nav_menus( [
        'primary' => __( 'Primary Navigation', 'ak-technical' ),
        'footer'  => __( 'Footer Navigation',  'ak-technical' ),
    ] );
}
add_action( 'after_setup_theme', 'ak_setup' );

// ── Enqueue ───────────────────────────────────────────────────────────────────
function ak_enqueue() {
    wp_enqueue_style(
        'ak-fonts',
        'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
        [], null
    );
    wp_enqueue_style(
        'ak-main',
        get_template_directory_uri() . '/assets/css/main.css',
        [ 'ak-fonts' ], '1.0.0'
    );
    wp_enqueue_script(
        'ak-main',
        get_template_directory_uri() . '/assets/js/main.js',
        [], '1.0.0', true
    );
    wp_localize_script( 'ak-main', 'AK', [
        'homeUrl' => esc_url( home_url( '/' ) ),
    ]);
}
add_action( 'wp_enqueue_scripts', 'ak_enqueue' );

// ── Custom Post Types ─────────────────────────────────────────────────────────
require_once get_template_directory() . '/inc/cpt.php';

// ── SEO / Open Graph ──────────────────────────────────────────────────────────
function ak_head_meta() {
    global $post;

    $site_name = 'AK Studio';
    $default_desc = 'Senior WordPress & Webflow developer based in Cairo. Five years shipping multi-brand platforms tuned for Core Web Vitals, SEO and 99.9% uptime.';
    $og_img = get_template_directory_uri() . '/assets/img/og-default.jpg';

    if ( is_singular() ) {
        $title = get_the_title() . ' · ' . $site_name;
        $desc  = $post->post_excerpt
            ? wp_strip_all_tags( $post->post_excerpt )
            : $default_desc;
        $url   = get_permalink();
        if ( has_post_thumbnail() ) {
            $og_img = get_the_post_thumbnail_url( null, 'large' );
        }
        $type = is_single() ? 'article' : 'website';
    } elseif ( is_home() || is_front_page() ) {
        $title = $site_name . ' · Senior WordPress & Webflow Developer';
        $desc  = $default_desc;
        $url   = home_url( '/' );
        $type  = 'website';
    } else {
        $title = get_the_archive_title() . ' · ' . $site_name;
        $desc  = $default_desc;
        $url   = get_permalink();
        $type  = 'website';
    }
    ?>
    <meta name="description" content="<?php echo esc_attr( $desc ); ?>">
    <meta name="author"      content="Abanoub Khalil">

    <!-- Open Graph -->
    <meta property="og:site_name"   content="<?php echo esc_attr( $site_name ); ?>">
    <meta property="og:type"        content="<?php echo esc_attr( $type ); ?>">
    <meta property="og:title"       content="<?php echo esc_attr( $title ); ?>">
    <meta property="og:description" content="<?php echo esc_attr( $desc ); ?>">
    <meta property="og:url"         content="<?php echo esc_url( $url ); ?>">
    <meta property="og:image"       content="<?php echo esc_url( $og_img ); ?>">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">

    <!-- Twitter / X -->
    <meta name="twitter:card"        content="summary_large_image">
    <meta name="twitter:title"       content="<?php echo esc_attr( $title ); ?>">
    <meta name="twitter:description" content="<?php echo esc_attr( $desc ); ?>">
    <meta name="twitter:image"       content="<?php echo esc_url( $og_img ); ?>">

    <!-- Canonical -->
    <link rel="canonical" href="<?php echo esc_url( $url ); ?>">
    <?php
}
add_action( 'wp_head', 'ak_head_meta', 5 );

// ── Schema.org JSON-LD ────────────────────────────────────────────────────────
function ak_schema_ld() {
    global $post;

    // Person schema on every page
    $person = [
        '@context' => 'https://schema.org',
        '@type'    => 'Person',
        'name'     => 'Abanoub Khalil',
        'jobTitle' => 'Senior WordPress & Webflow Developer',
        'url'      => home_url(),
        'email'    => 'abanoubedd@gmail.com',
        'telephone' => '+20103000​1799',
        'address'  => [
            '@type'           => 'PostalAddress',
            'addressLocality' => 'Cairo',
            'addressCountry'  => 'EG',
        ],
        'sameAs'   => [
            'https://www.linkedin.com/in/abanoubkhalil/',
        ],
        'knowsAbout' => [
            'WordPress', 'Webflow', 'SEO', 'Core Web Vitals',
            'ACF Pro', 'WooCommerce', 'PHP', 'MySQL',
        ],
    ];
    echo '<script type="application/ld+json">'
        . wp_json_encode( $person, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE )
        . '</script>' . "\n";

    // Article schema on blog posts
    if ( is_single() && get_post_type() === 'post' ) {
        $article = [
            '@context'        => 'https://schema.org',
            '@type'           => 'Article',
            'headline'        => get_the_title(),
            'author'          => [ '@type' => 'Person', 'name' => 'Abanoub Khalil' ],
            'datePublished'   => get_the_date( 'c' ),
            'dateModified'    => get_the_modified_date( 'c' ),
            'url'             => get_permalink(),
            'description'     => wp_strip_all_tags( $post->post_excerpt ?: get_the_excerpt() ),
        ];
        if ( has_post_thumbnail() ) {
            $article['image'] = get_the_post_thumbnail_url( null, 'large' );
        }
        echo '<script type="application/ld+json">'
            . wp_json_encode( $article, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE )
            . '</script>' . "\n";
    }
}
add_action( 'wp_head', 'ak_schema_ld' );

// ── llms.txt rewrite ──────────────────────────────────────────────────────────
function ak_llms_rewrite() {
    add_rewrite_rule( '^llms\.txt$', 'index.php?ak_llms=1', 'top' );
    add_rewrite_tag( '%ak_llms%', '([1])' );
}
add_action( 'init', 'ak_llms_rewrite' );

function ak_llms_template_redirect() {
    if ( get_query_var( 'ak_llms' ) ) {
        header( 'Content-Type: text/plain; charset=UTF-8' );
        header( 'Cache-Control: public, max-age=3600' );
        echo "# Abanoub Khalil — Senior WordPress & Webflow Developer\n";
        echo "> Cairo-based developer. 5+ years shipping WordPress and Webflow sites tuned for Core Web Vitals, SEO, and 99.9% uptime.\n\n";
        echo "## Core\n";
        echo "- [About](/about/): Who I am, experience, tech stack\n";
        echo "- [Services](/services/): WordPress, Webflow, Performance, SEO/AI Findability, Retainer\n";
        echo "- [Work](/work/): 12 selected builds with metrics\n";
        echo "- [Contact](/contact/): Start a project or retainer\n\n";
        echo "## Writing\n";
        echo "- [Blog](/blog/): Field notes on WordPress, Webflow, CWV, AI\n";
        echo "- [AI Resources](/ai/): llms.txt templates, schema patterns, prompts\n";
        echo "- [Uses](/uses/): Tools and stack I use daily\n\n";
        echo "## More\n";
        echo "- [Stack](/stack/): Engineering capability matrix\n";
        echo "- [Clients](/clients/): Testimonials and logo wall\n";
        echo "- [Now](/now/): What I'm building this quarter\n";
        exit;
    }
}
add_action( 'template_redirect', 'ak_llms_template_redirect' );

// ── Helper: page URL by slug ──────────────────────────────────────────────────
function ak_page_url( $slug ) {
    static $cache = [];
    if ( isset( $cache[ $slug ] ) ) return $cache[ $slug ];

    if ( $slug === 'home' )      return $cache[ $slug ] = home_url( '/' );
    if ( $slug === 'blog' )      return $cache[ $slug ] = ( get_post_type_archive_link( 'post' ) ?: home_url( '/blog/' ) );
    if ( $slug === 'clients' || $slug === 'testimonials' ) $slug = 'clients';

    $page = get_page_by_path( $slug );
    return $cache[ $slug ] = $page ? get_permalink( $page->ID ) : home_url( '/' . $slug . '/' );
}

// ── Helper: is current page? ──────────────────────────────────────────────────
function ak_is_current( $slug ) {
    if ( $slug === 'home' )  return is_front_page();
    if ( $slug === 'blog' )  return is_home() || is_archive() || is_single();
    return is_page( $slug );
}

// ── Helper: nav active class ──────────────────────────────────────────────────
function ak_nav_active( $slug ) {
    return ak_is_current( $slug ) ? ' class="active" aria-current="page"' : '';
}

// ── Helper: render page head ──────────────────────────────────────────────────
function ak_page_head( $n, $label, $title, $sub = '', $prompt = '' ) {
    if ( ! $prompt ) $prompt = '$ cd ./' . $label;
    ?>
    <header class="page-head hero-rise">
        <div>
            <div class="page-head-prompt"><?php echo esc_html( $prompt ); ?></div>
            <div class="page-head-label">[<?php echo esc_html( $n ); ?>] / <?php echo esc_html( $label ); ?></div>
        </div>
        <h1 class="page-head-title"><?php echo $title; /* may contain HTML, caller is responsible */ ?></h1>
        <?php if ( $sub ) : ?>
        <p class="page-head-sub"><?php echo esc_html( $sub ); ?></p>
        <?php endif; ?>
    </header>
    <?php
}

// ── Helper: work data (fallback if CPT empty) ─────────────────────────────────
function ak_work_data() {
    return [
        ['01','InVitroCapital.com','wordpress · acf · semrush','lead dev','1.4s','2025',true],
        ['02','AllCare.ai',        'wordpress · woocommerce',  'lead dev','1.8s','2025',true],
        ['03','AllRx.ai',          'wordpress · acf',          'lead dev','1.7s','2025',true],
        ['04','Electricians-la.com','wordpress · seo',         'lead dev','1.5s','2025',true],
        ['05','Meezy.eu',          'webflow · finsweet',       'sr webflow','1.2s','2024',true],
        ['06','Kaii Lab',          'webflow · relume',         'dev',    '1.6s','2023',false],
        ['07','Beltone Holding',   'wordpress · elementor',    'full-stack','2.1s','2024',true],
        ['08','AwkwardAds',        'webflow',                  'dev',    '1.1s','2022',false],
        ['09','Asfour Crystal',    'wordpress',                'dev',    '1.9s','2024',true],
        ['10','Rainman.co',        'webflow',                  'dev',    '1.0s','2022',false],
        ['11','Cutmethane.eu',     'wordpress',                'dev',    '1.7s','2023',true],
        ['12','Obourplast',        'webflow',                  'dev',    '1.4s','2022',false],
    ];
}
