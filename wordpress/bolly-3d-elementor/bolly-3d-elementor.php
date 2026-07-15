<?php
/**
 * Plugin Name: Bolly 3D Landing for Elementor
 * Description: Interactive 3D bolly shampoo bottle landing page widgets for Elementor.
 * Version: 1.0.0
 * Author: Frontend Assignment
 * Requires Plugins: elementor
 * Text Domain: bolly-3d
 */

if (!defined('ABSPATH')) {
    exit;
}

define('BOLLY_3D_VERSION', '1.0.0');
define('BOLLY_3D_PATH', plugin_dir_path(__FILE__));
define('BOLLY_3D_URL', plugin_dir_url(__FILE__));

final class Bolly_3D_Plugin
{
    public static function init()
    {
        add_action('wp_enqueue_scripts', [__CLASS__, 'register_assets']);
        add_action('elementor/widgets/register', [__CLASS__, 'register_widgets']);
        add_shortcode('bolly_landing', [__CLASS__, 'render_landing_shortcode']);
        add_shortcode('bolly_3d_bottle', [__CLASS__, 'render_bottle_shortcode']);
    }

    public static function register_assets()
    {
        wp_register_style(
            'bolly-landing',
            BOLLY_3D_URL . 'assets/css/style.css',
            [],
            BOLLY_3D_VERSION
        );

        wp_register_script(
            'bolly-bottle-3d',
            BOLLY_3D_URL . 'assets/js/bottle3d.js',
            [],
            BOLLY_3D_VERSION,
            true
        );

        wp_script_add_data('bolly-bottle-3d', 'type', 'module');
    }

    public static function register_widgets($widgets_manager)
    {
        require_once BOLLY_3D_PATH . 'widgets/class-bolly-landing-widget.php';
        require_once BOLLY_3D_PATH . 'widgets/class-bolly-bottle-widget.php';

        $widgets_manager->register(new \Bolly_Landing_Widget());
        $widgets_manager->register(new \Bolly_Bottle_Widget());
    }

    public static function enqueue_frontend()
    {
        wp_enqueue_style('bolly-landing');
        wp_enqueue_style(
            'bolly-fonts',
            'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap',
            [],
            null
        );
        wp_enqueue_script('bolly-bottle-3d');

        // Ensure ES module import map for Three.js
        add_action('wp_head', [__CLASS__, 'print_importmap'], 5);
    }

    public static function print_importmap()
    {
        static $printed = false;
        if ($printed) {
            return;
        }
        $printed = true;
        echo <<<HTML
<script type="importmap">
{
  "imports": {
    "three": "https://unpkg.com/three@0.170.0/build/three.module.js",
    "three/addons/": "https://unpkg.com/three@0.170.0/examples/jsm/"
  }
}
</script>
HTML;
    }

    public static function render_landing_markup()
    {
        ob_start();
        include BOLLY_3D_PATH . 'templates/landing.php';
        return ob_get_clean();
    }

    public static function render_landing_shortcode()
    {
        self::enqueue_frontend();
        return self::render_landing_markup();
    }

    public static function render_bottle_shortcode()
    {
        self::enqueue_frontend();
        return '<div id="bottle-canvas" class="bottle-canvas" aria-label="Interactive 3D shampoo bottle"></div><p class="drag-hint">Drag to rotate</p>';
    }
}

add_action('plugins_loaded', ['Bolly_3D_Plugin', 'init']);

/**
 * Force script tag type=module for the bottle viewer.
 */
add_filter('script_loader_tag', function ($tag, $handle, $src) {
    if ($handle === 'bolly-bottle-3d') {
        return '<script type="module" src="' . esc_url($src) . '" id="bolly-bottle-3d-js"></script>';
    }
    return $tag;
}, 10, 3);
