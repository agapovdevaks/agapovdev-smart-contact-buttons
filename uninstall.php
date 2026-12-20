<?php
/**
 * Uninstall cleanup for AGAPOVDEV Floating Contact Buttons.
 *
 * @package AGAPOVDEV_Floating_Contact_Buttons
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

delete_option( 'agapovdev_fcb_options' );
