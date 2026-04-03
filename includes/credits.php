<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

// Inicializar créditos para nuevos usuarios
function doro_ai_set_default_credits( $user_id ) {
    add_user_meta( $user_id, 'doro_ai_credits', 10, true );
}
add_action( 'user_register', 'doro_ai_set_default_credits' );

// Función para agregar créditos al usuario
function doro_ai_add_credits_to_user( $user_id, $amount ) {
    $current_credits = doro_ai_get_user_credits( $user_id );
    update_user_meta( $user_id, 'doro_ai_credits', $current_credits + $amount );
}

// Función para deducir créditos
function doro_ai_deduct_credits( $user_id ) {
    $current_credits = doro_ai_get_user_credits( $user_id );
    if ( $current_credits > 0 ) {
        update_user_meta( $user_id, 'doro_ai_credits', $current_credits - 1 );
        return true;
    }
    return false;
}

// Función para obtener créditos
function doro_ai_get_user_credits( $user_id ) {
    $credits = get_user_meta( $user_id, 'doro_ai_credits', true );
    return $credits ? (int) $credits : 0;
}
