import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/launcher.dart';

/// Floating WhatsApp button, matching the website's floating action button.
class WhatsAppFab extends StatelessWidget {
  const WhatsAppFab({super.key});

  @override
  Widget build(BuildContext context) {
    return FloatingActionButton(
      onPressed: () => LinkLauncher.whatsapp(context),
      backgroundColor: AppColors.whatsapp,
      foregroundColor: Colors.white,
      tooltip: 'Chat on WhatsApp',
      child: const Icon(Icons.chat_bubble_outline, size: 24),
    );
  }
}
