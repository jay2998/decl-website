import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import 'constants.dart';

/// Opens external links, falling back to an in-app notice instead of throwing.
class LinkLauncher {
  const LinkLauncher._();

  static Future<void> open(
    BuildContext context,
    String url, {
    String? label,
  }) async {
    final uri = Uri.tryParse(url);
    if (uri == null) {
      _notify(context, 'That link could not be opened.');
      return;
    }

    bool launched = false;
    try {
      launched = await launchUrl(uri, mode: LaunchMode.externalApplication);
    } on Object {
      launched = false;
    }

    if (!launched && context.mounted) {
      _notify(context, 'No app on this device can open ${label ?? url}.');
    }
  }

  static Future<void> call(BuildContext context, String number) =>
      open(context, 'tel:$number', label: 'the phone app');

  static Future<void> email(BuildContext context, String address) =>
      open(context, 'mailto:$address', label: 'your email app');

  static Future<void> whatsapp(BuildContext context) {
    final message = Uri.encodeComponent(AppInfo.whatsappMessage);
    return open(
      context,
      'https://wa.me/${AppInfo.mobile.replaceAll('+', '')}?text=$message',
      label: 'WhatsApp',
    );
  }

  static void _notify(BuildContext context, String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }
}
