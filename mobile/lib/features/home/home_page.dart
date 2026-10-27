import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/launcher.dart';
import '../../core/theme.dart';
import '../../data/site_content.dart';
import '../../widgets/common.dart';
import '../../widgets/icons.dart';

/// Landing screen: hero, service teaser, our-work link, and a call to action.
class HomePage extends StatelessWidget {
  const HomePage({super.key, required this.onNavigate});

  /// Switches the shell to another tab.
  final void Function(int index) onNavigate;

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.zero,
      children: <Widget>[
        const _Hero(),
        Padding(
          padding: pagePadding(context),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              Gap.lg,
              const SectionHeader(
                eyebrow: 'What we do',
                title: 'Sixteen disciplines, one accountable team',
                subtitle:
                    'From geotechnical investigation to landscaping, DECL '
                    'delivers every discipline a project needs in-house.',
              ),
              Gap.md,
              _ServiceTeaser(onViewAll: () => onNavigate(1)),
              Gap.xl,
              const SectionHeader(
                eyebrow: 'Our work',
                title: 'See the work, not just a list',
                subtitle:
                    'A walkthrough of finished properties - the finishes, the '
                    'facades and the detailing our teams handle from first '
                    'drawing to final handover.',
                center: false,
              ),
              Gap.md,
              AppCard(
                onTap: () => onNavigate(1),
                child: const Row(
                  children: <Widget>[
                    Icon(
                      Icons.play_circle_outline,
                      color: AppColors.amber,
                    ),
                    Gap.sm,
                    Expanded(
                      child: Text(
                        'See what we do',
                        style: TextStyle(
                          fontWeight: FontWeight.w600,
                          fontSize: 14,
                          color: AppColors.navyDark,
                        ),
                      ),
                    ),
                    Icon(Icons.chevron_right, color: AppColors.textMuted),
                  ],
                ),
              ),
              Gap.md,
              const _CallToAction(onContact: null),
              Gap.xl,
            ],
          ),
        ),
      ],
    );
  }
}

class _Hero extends StatelessWidget {
  const _Hero();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: <Color>[AppColors.navy, AppColors.navyDeep],
        ),
      ),
      child: Padding(
        padding: pagePadding(context),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Gap.lg,
            const Text(
              AppInfo.legalName,
              style: TextStyle(
                color: AppColors.amber,
                fontSize: 12,
                fontWeight: FontWeight.w700,
                letterSpacing: 1.2,
              ),
            ),
            Gap.sm,
            const Text(
              AppInfo.tagline,
              style: TextStyle(
                color: Colors.white,
                fontSize: 28,
                fontWeight: FontWeight.w800,
                height: 1.2,
              ),
            ),
            Gap.sm,
            // The three words set inside the DECL badge, as on the website hero.
            Wrap(
              spacing: 8,
              runSpacing: 4,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: <Widget>[
                for (final value in AppInfo.brandValues)
                  Text(
                    value.toUpperCase(),
                    style: const TextStyle(
                      color: AppColors.amber,
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 2,
                    ),
                  ),
              ],
            ),
            Gap.sm,
            const Text(
              'Turnkey construction, infrastructure development and '
              'professional facility management for government agencies, '
              'private developers and industrial clients.',
              style: TextStyle(
                color: Colors.white70,
                fontSize: 14,
                height: 1.6,
              ),
            ),
            Gap.md,
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: <Widget>[
                ElevatedButton.icon(
                  onPressed: () => LinkLauncher.whatsapp(context),
                  icon: const Icon(Icons.chat_bubble_outline, size: 18),
                  label: const Text('WhatsApp us'),
                ),
                OutlinedButton.icon(
                  onPressed: () => LinkLauncher.call(context, AppInfo.landline),
                  icon: const Icon(Icons.call, size: 18, color: Colors.white),
                  label: const Text(
                    'Call now',
                    style: TextStyle(color: Colors.white),
                  ),
                  style: OutlinedButton.styleFrom(
                    side: const BorderSide(color: Colors.white54),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 20,
                      vertical: 14,
                    ),
                  ),
                ),
              ],
            ),
            Gap.xl,
          ],
        ),
      ),
    );
  }
}

class _ServiceTeaser extends StatelessWidget {
  const _ServiceTeaser({required this.onViewAll});

  final VoidCallback onViewAll;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: <Widget>[
        AppCard(
          onTap: onViewAll,
          child: const Row(
            children: <Widget>[
              Icon(Icons.grid_view_rounded, color: AppColors.amber),
              Gap.sm,
              Expanded(
                child: Text(
                  'Browse all sixteen services and their full scope of work.',
                  style: TextStyle(fontSize: 14, color: AppColors.text),
                ),
              ),
              Icon(Icons.chevron_right, color: AppColors.textMuted),
            ],
          ),
        ),
        Gap.sm,
        for (final service in kServices.take(4))
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: AppCard(
              child: Row(
                children: <Widget>[
                  Container(
                    height: 40,
                    width: 40,
                    decoration: BoxDecoration(
                      color: AppColors.amberSoft,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    alignment: Alignment.center,
                    child: Icon(
                      iconFor(service.icon),
                      size: 20,
                      color: AppColors.amberDark,
                    ),
                  ),
                  Gap.sm,
                  Expanded(
                    child: Text(
                      service.title,
                      style: const TextStyle(
                        fontWeight: FontWeight.w600,
                        fontSize: 14,
                        color: AppColors.navyDark,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
      ],
    );
  }
}

class _CallToAction extends StatelessWidget {
  const _CallToAction({this.onContact});

  final VoidCallback? onContact;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: AppColors.amberSoft,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.amber.withValues(alpha: 0.3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          const Text(
            'Ready to start your project?',
            style: TextStyle(
              fontWeight: FontWeight.w700,
              fontSize: 17,
              color: AppColors.navyDeep,
            ),
          ),
          Gap.xs,
          const Text(
            'Call our head office, message us on WhatsApp, or send an enquiry '
            'and our team will respond the same working day.',
            style: TextStyle(fontSize: 13, color: AppColors.textMuted, height: 1.55),
          ),
          Gap.md,
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: <Widget>[
              ElevatedButton.icon(
                onPressed: onContact ??
                    () => LinkLauncher.whatsapp(context),
                icon: const Icon(Icons.chat_bubble_outline, size: 18),
                label: const Text('Message us'),
              ),
              if (onContact != null)
                ElevatedButton.icon(
                  onPressed: () => onContact!(),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.navy,
                  ),
                  icon: const Icon(Icons.mail_outline, size: 18),
                  label: const Text('Send an enquiry'),
                ),
            ],
          ),
        ],
      ),
    );
  }
}
