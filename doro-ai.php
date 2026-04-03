<?php
/**
 * Plugin Name: Doro AI
 * Description: Un plugin de WordPress que integra una aplicación de IA de pantalla completa con sistema de créditos y conexión a API externa.
 * Version: 1.0
 * Author: Manus AI
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

// Incluir archivos de backend
require_once plugin_dir_path( __FILE__ ) . 'includes/credits.php';
require_once plugin_dir_path( __FILE__ ) . 'includes/api.php';

// Función para encolar scripts y estilos
function doro_ai_enqueue_scripts() {
    wp_enqueue_style( 'doro-ai-style', plugins_url( 'assets/style.css', __FILE__ ) );
    wp_enqueue_script( 'doro-ai-react', plugins_url( 'assets/app.js', __FILE__ ), array( 'wp-element' ), '1.0', true );

    // Pasar datos a la aplicación React
    wp_localize_script( 'doro-ai-react', 'doroAiData', array(
        'apiUrl' => get_rest_url( null, 'doro-ai/v1/run' ),
        'nonce' => wp_create_nonce( 'wp_rest' ),
        'userId' => get_current_user_id(),
        'credits' => doro_ai_get_user_credits( get_current_user_id() ),
        'paypalSuccessUrl' => get_rest_url( null, 'doro-ai/v1/paypal-success' ),
    ) );
}
add_action( 'wp_enqueue_scripts', 'doro_ai_enqueue_scripts' );

// Función para renderizar la aplicación React
function doro_ai_app_shortcode() {
    if ( ! is_user_logged_in() ) {
        return '<p>Por favor, inicia sesión para usar Doro AI.</p>';
    }
    return '<div id="doro-ai-app"></div>';
}
add_shortcode( 'doro_ai_app', 'doro_ai_app_shortcode' );

// Registrar la ruta REST para PayPal
add_action( 'rest_api_init', function () {
    register_rest_route( 'doro-ai/v1', '/paypal-success', array(
        'methods' => 'POST',
        'callback' => 'doro_ai_paypal_success_callback',
        'permission_callback' => function () {
            return is_user_logged_in();
        }
    ) );
} );

function doro_ai_paypal_success_callback( WP_REST_Request $request ) {
    $user_id = get_current_user_id();
    if ( ! $user_id ) {
        return new WP_Error( 'not_logged_in', 'User not logged in', array( 'status' => 401 ) );
    }

    // Aquí se simula la adición de créditos después de una compra exitosa de PayPal
    // En un entorno real, se verificaría la transacción de PayPal antes de añadir créditos.
    doro_ai_add_credits_to_user( $user_id, 500 );

    return new WP_REST_Response( array( 'message' => 'Créditos añadidos con éxito!', 'new_credits' => doro_ai_get_user_credits( $user_id ) ), 200 );
}
