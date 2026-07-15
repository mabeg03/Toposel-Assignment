<?php
if (!defined('ABSPATH')) {
    exit;
}

class Bolly_Landing_Widget extends \Elementor\Widget_Base
{
    public function get_name()
    {
        return 'bolly_landing';
    }

    public function get_title()
    {
        return 'Bolly Landing Page';
    }

    public function get_icon()
    {
        return 'eicon-product-pages';
    }

    public function get_categories()
    {
        return ['general'];
    }

    public function get_keywords()
    {
        return ['bolly', 'shampoo', 'landing', '3d'];
    }

    protected function render()
    {
        Bolly_3D_Plugin::enqueue_frontend();
        echo Bolly_3D_Plugin::render_landing_markup();
    }

    public function get_script_depends()
    {
        return ['bolly-bottle-3d'];
    }

    public function get_style_depends()
    {
        return ['bolly-landing'];
    }
}
