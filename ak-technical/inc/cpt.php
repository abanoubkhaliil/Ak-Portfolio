<?php
/**
 * AK Technical — Custom Post Types + ACF field documentation.
 *
 * CPTs registered here:
 *   ak_work        — portfolio / work items
 *   ak_service     — services offered
 *   ak_testimonial — client quotes
 *
 * ACF fields expected (install ACF Pro and import the JSON from /inc/acf/):
 *
 *   ak_work:
 *     _ak_stack   (text)   e.g. "wordpress · acf"
 *     _ak_role    (text)   e.g. "lead dev"
 *     _ak_lcp     (text)   e.g. "1.4s"
 *     _ak_year    (text)   e.g. "2025"
 *     _ak_live    (true_false) whether the site is live
 *     _ak_url     (url)    live site URL
 *     _ak_filter  (select: wordpress | webflow | other)
 *
 *   ak_service:
 *     _ak_number  (text)   "01"–"05"
 *     _ak_price   (text)   e.g. "from $3.5k"
 *     _ak_duration (text)  e.g. "2–6 weeks"
 *     _ak_includes (textarea, one item per line)
 *
 *   ak_testimonial:
 *     _ak_quote   (textarea)
 *     _ak_role    (text)   e.g. "Founder"
 *     _ak_company (text)   e.g. "InVitro Capital"
 *     _ak_tag     (text)   e.g. "multi-brand · ACF"
 *     _ak_metric  (text)   e.g. "−40%"
 */

function ak_register_cpts() {

    // ── Work / Portfolio ──────────────────────────────────────────────────────
    register_post_type( 'ak_work', [
        'labels' => [
            'name'               => _x( 'Work',      'post type general', 'ak-technical' ),
            'singular_name'      => _x( 'Work Item',  'post type single',  'ak-technical' ),
            'add_new_item'       => __( 'Add Work Item',   'ak-technical' ),
            'edit_item'          => __( 'Edit Work Item',  'ak-technical' ),
            'not_found'          => __( 'No work items found.', 'ak-technical' ),
        ],
        'public'       => true,
        'has_archive'  => false,
        'show_in_rest' => true,
        'rewrite'      => [ 'slug' => 'work-item', 'with_front' => false ],
        'supports'     => [ 'title', 'thumbnail', 'custom-fields', 'page-attributes' ],
        'menu_icon'    => 'dashicons-portfolio',
        'menu_position'=> 5,
    ] );

    // ── Services ─────────────────────────────────────────────────────────────
    register_post_type( 'ak_service', [
        'labels' => [
            'name'          => _x( 'Services', 'post type general', 'ak-technical' ),
            'singular_name' => _x( 'Service',  'post type single',  'ak-technical' ),
            'add_new_item'  => __( 'Add Service', 'ak-technical' ),
        ],
        'public'       => false,
        'show_ui'      => true,
        'show_in_rest' => true,
        'supports'     => [ 'title', 'editor', 'custom-fields', 'page-attributes' ],
        'menu_icon'    => 'dashicons-admin-tools',
        'menu_position'=> 6,
    ] );

    // ── Testimonials ──────────────────────────────────────────────────────────
    register_post_type( 'ak_testimonial', [
        'labels' => [
            'name'          => _x( 'Testimonials', 'post type general', 'ak-technical' ),
            'singular_name' => _x( 'Testimonial',  'post type single',  'ak-technical' ),
            'add_new_item'  => __( 'Add Testimonial', 'ak-technical' ),
        ],
        'public'       => false,
        'show_ui'      => true,
        'show_in_rest' => true,
        'supports'     => [ 'title', 'editor', 'custom-fields', 'page-attributes' ],
        'menu_icon'    => 'dashicons-format-quote',
        'menu_position'=> 7,
    ] );
}
add_action( 'init', 'ak_register_cpts' );

// ── Flush rewrite rules on theme activation ───────────────────────────────────
function ak_flush_rewrites() {
    ak_register_cpts();
    flush_rewrite_rules();
}
register_activation_hook( __FILE__, 'ak_flush_rewrites' );
