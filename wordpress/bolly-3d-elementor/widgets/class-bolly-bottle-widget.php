<?php
if (!defined('ABSPATH')) {
    exit;
}

class Bolly_Bottle_Widget extends \Elementor\Widget_Base
{
    public function get_name()
    {
        return 'bolly_3d_bottle';
    }

    public function get_title()
    {
        return 'Bolly 3D Bottle';
    }

    public function get_icon()
    {
        return 'eicon-instagram-carousel';
    }

    public function get_categories()
    {
        return ['general'];
    }

    public function get_keywords()
    {
        return ['bolly', '3d', 'bottle', 'shampoo', 'webgl'];
    }

    protected function register_controls()
    {
        $this->start_controls_section('section_content', [
            'label' => 'Viewer',
        ]);

        $this->add_responsive_control('height', [
            'label' => 'Height',
            'type' => \Elementor\Controls_Manager::SLIDER,
            'size_units' => ['px', 'vh'],
            'range' => [
                'px' => ['min' => 240, 'max' => 900],
                'vh' => ['min' => 30, 'max' => 90],
            ],
            'default' => ['unit' => 'vh', 'size' => 60],
            'selectors' => [
                '{{WRAPPER}} .bottle-canvas' => 'height: {{SIZE}}{{UNIT}};',
            ],
        ]);

        $this->end_controls_section();
    }

    protected function render()
    {
        Bolly_3D_Plugin::enqueue_frontend();
        echo '<div class="hero-stage"><div id="bottle-canvas" class="bottle-canvas"></div><p class="drag-hint">Drag to rotate</p></div>';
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
