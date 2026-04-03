<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

// Registrar la ruta REST para la ejecución de la IA
add_action( 'rest_api_init', function () {
    register_rest_route( 'doro-ai/v1', '/run', array(
        'methods' => 'POST',
        'callback' => 'doro_ai_run_callback',
        'permission_callback' => 'doro_ai_permission_callback',
        'args' => array(
            'input' => array(
                'required' => true,
                'validate_callback' => function( $param, $request, $key ) {
                    return is_string( $param ) && ! empty( $param );
                }
            ),
        ),
    ) );
} );

// Callback de permisos para la ruta REST
function doro_ai_permission_callback() {
    return is_user_logged_in();
}

// Callback para la ejecución de la IA
function doro_ai_run_callback( WP_REST_Request $request ) {
    $user_id = get_current_user_id();
    if ( ! $user_id ) {
        return new WP_Error( 'not_logged_in', 'User not logged in', array( 'status' => 401 ) );
    }

    // Verificar y deducir créditos
    if ( ! doro_ai_deduct_credits( $user_id ) ) {
        return new WP_REST_Response( array( 'message' => 'No tienes suficientes créditos. Por favor, actualiza tu plan.', 'credits_remaining' => doro_ai_get_user_credits( $user_id ) ), 402 );
    }

    $input = $request->get_param( 'input' );
    $external_api_url = 'https://your-api.com/api/run'; // URL de la API externa

    $body = json_encode( array(
        'input' => $input,
        'user_id' => $user_id
    ) );

    $args = array(
        'body'        => $body,
        'headers'     => array(
            'Content-Type' => 'application/json',
        ),
        'timeout'     => 60, // Tiempo de espera en segundos
        'data_format' => 'body',
    );

    $response = wp_remote_post( $external_api_url, $args );

    if ( is_wp_error( $response ) ) {
        $error_message = $response->get_error_message();
        return new WP_Error( 'api_error', 'Error al conectar con la API externa: ' . $error_message, array( 'status' => 500 ) );
    }

    $body = wp_remote_retrieve_body( $response );
    $data = json_decode( $body, true );

    if ( json_last_error() !== JSON_ERROR_NONE ) {
        return new WP_Error( 'api_response_error', 'La API externa devolvió una respuesta JSON inválida.', array( 'status' => 500 ) );
    }

    // Devolver la respuesta de la API externa junto con los créditos restantes
    return new WP_REST_Response( array(
        'data' => $data,
        'credits_remaining' => doro_ai_get_user_credits( $user_id )
    ), 200 );
}
