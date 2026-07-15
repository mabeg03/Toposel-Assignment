<?php
/**
 * Template Name: Bolly Full Landing
 * Description: Renders the interactive bolly landing via shortcode (works without Elementor canvas).
 */

get_header();

if (shortcode_exists('bolly_landing')) {
    echo do_shortcode('[bolly_landing]');
} else {
    echo '<p style="padding:2rem;font-family:sans-serif">Activate the <strong>Bolly 3D Landing for Elementor</strong> plugin to display this page.</p>';
}

get_footer();
