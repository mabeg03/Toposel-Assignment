<?php
/**
 * Bolly Landing theme — Elementor compatible shell.
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('align-wide');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
});

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('bolly-theme', get_stylesheet_uri(), [], '1.0.0');
});

/**
 * If Elementor is not active, fall back to the Bolly shortcode on the front page.
 */
add_filter('the_content', function ($content) {
    if (is_front_page() && !did_action('elementor/loaded') && shortcode_exists('bolly_landing')) {
        return do_shortcode('[bolly_landing]');
    }
    return $content;
});
