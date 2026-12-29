=== AGAPOVDEV Smart Contact Buttons ===
Contributors: agapovdev
Tags: contact buttons, telegram, whatsapp, viber, phone
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.1.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Smart floating contact buttons with working-hours scheduling, page targeting and device visibility controls.

== Description ==

AGAPOVDEV Smart Contact Buttons is a lightweight contact widget for WordPress sites that need more control than a static set of messenger icons.

It adds Phone, Viber, Telegram and WhatsApp buttons and lets the site owner decide when and where the widget is available. No external service, account, tracking script, subscription or premium unlock is required.

= What makes it useful =

* Working-hours schedule using the WordPress site timezone
* Day-of-week availability controls
* Show the widget everywhere, only on selected post/page IDs, or exclude selected IDs
* Show on all devices, desktop only, or mobile only
* Optional pre-filled WhatsApp message
* Phone, Viber, Telegram and WhatsApp contact methods
* Empty contact methods are never rendered
* Left or right position
* Adjustable button size
* Optional text labels and pulse animation
* No jQuery dependency
* No external API or remote service
* No frontend backlink or advertising
* Keyboard-accessible toggle and Escape-key close behavior
* Reduced-motion support

= Support and Website =

Official website: https://agapov.dev/

Telegram support: https://t.me/AgapovDevSupportBot

Plugin website: https://agapov.dev/product/floating-contact-buttons/

== Installation ==

1. Upload and activate the plugin.
2. Go to Settings > AGAPOVDEV Contact.
3. Add one or more contact methods.
4. Optionally configure device visibility, page targeting and working hours.
5. Save changes.

== Frequently Asked Questions ==

= Is any paid plan or external account required? =

No. All plugin features are available locally in WordPress without a subscription, license key or external service.

= What happens when a contact field is empty? =

That contact button is not rendered. If every contact field is empty, the entire widget stays hidden.

= How does the working-hours schedule work? =

The plugin uses the timezone configured in WordPress under Settings > General. You can select active days and a start/end time. Overnight ranges such as 18:00 to 02:00 are supported.

= Can I show the widget only on specific pages? =

Yes. Select the inclusion mode and enter the post or page IDs. You can also use exclusion mode to hide the widget on selected singular content.

= Can I show it only on mobile? =

Yes. Device visibility can be set to all devices, desktop only, or mobile only.

= Can WhatsApp start with a prepared message? =

Yes. Enter an optional message in the settings. It is URL-encoded and added to the WhatsApp chat link.

= Does the plugin track visitors or load remote scripts? =

No. It does not include analytics, tracking, remote JavaScript or external API calls.

= Does the plugin add an AGAPOVDEV backlink to the frontend? =

No.

== Screenshots ==

1. Floating contact widget.
2. Expanded contact methods.
3. Contact settings.
4. Working-hours, device and page targeting settings.

== Changelog ==

= 1.1.1 =
* Fixed Viber URL escaping and native app link handling.
* Isolated button and SVG sizing from theme styles.
* Restored responsive device visibility and hidden menu focus behavior.

= 1.1.0 =
* Added working-hours and day-of-week scheduling based on the WordPress site timezone.
* Added include/exclude targeting for specific post and page IDs.
* Added desktop-only and mobile-only visibility controls.
* Added optional pre-filled WhatsApp messages.
* Hardened Telegram username/link normalization.
* Kept empty contact methods out of frontend markup.
* Updated the plugin description to document privacy and local-only operation.

= 1.0.4 =
* Contact buttons are rendered only when the corresponding contact field contains a usable value.
* The main floating toggle stays hidden when no contact methods are configured.

= 1.0.3 =
* Updated the official plugin website URL.

= 1.0.2 =
* Improved internationalization and uninstall cleanup.

= 1.0.1 =
* Fixed Viber deep-link output and expanded documentation.

= 1.0.0 =
* Initial release.
