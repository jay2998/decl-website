import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/launcher.dart';
import '../../core/theme.dart';
import '../../widgets/common.dart';
import '../faq/faq_page.dart';
import '../legal/legal_pages.dart';

/// The four sections that are real tabs, in the order the bottom bar shows
/// them. Keeping the list here means the drawer and the bar can never drift.
const List<String> kTabTitles = <String>['Home', 'Services', 'About', 'Contact'];

/// Navigation drawer.
///
/// The bottom bar only has room for four destinations, so the drawer is where
/// the rest of the site lives — FAQ, Privacy and Terms — alongside the same
/// four tabs for anyone who prefers a drawer over a bar. Secondary pages are
/// pushed as their own routes rather than added to the [IndexedStack], which
/// keeps them out of the tab stack and gives them normal back behaviour.
class DeclDrawer extends StatelessWidget {
  const DeclDrawer({super.key, required this.currentTab, required this.onTab});

  /// Index of the tab currently showing, so its tile can read as selected.
  final int currentTab;

  final ValueChanged<int> onTab;

  @override
  Widget build(BuildContext context) {
    return Drawer(
      backgroundColor: Colors.white,
      child: SafeArea(
        child: Column(
          children: <Widget>[
            const _DrawerHeader(),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.symmetric(vertical: 8),
                children: <Widget>[
                  for (var i = 0; i < kTabTitles.length; i++)
                    _NavTile(
                      icon: _tabIcons[i],
                      label: kTabTitles[i],
                      selected: currentTab == i,
                      onTap: () {
                        // Close first: onTab changes the IndexedStack index, and
                        // dismissing afterwards would rebuild against a stale
                        // context.
                        Navigator.of(context).pop();
                        onTab(i);
                      },
                    ),
                  const Padding(
                    padding: EdgeInsets.symmetric(horizontal: 16),
                    child: Divider(height: 24),
                  ),
                  _NavTile(
                    icon: Icons.help_outline,
                    label: 'FAQ',
                    onTap: () => _push(context, const FaqPage()),
                  ),
                  const Padding(
                    padding: EdgeInsets.symmetric(horizontal: 16),
                    child: Divider(height: 24),
                  ),
                  _NavTile(
                    icon: Icons.privacy_tip_outlined,
                    label: 'Privacy',
                    onTap: () => _push(context, const LegalPage.privacy()),
                  ),
                  _NavTile(
                    icon: Icons.description_outlined,
                    label: 'Terms',
                    onTap: () => _push(context, const LegalPage.terms()),
                  ),
                ],
              ),
            ),
            const _DrawerFooter(),
          ],
        ),
      ),
    );
  }

  static const List<IconData> _tabIcons = <IconData>[
    Icons.home_outlined,
    Icons.engineering_outlined,
    Icons.info_outline,
    Icons.mail_outline,
  ];

  static void _push(BuildContext context, Widget page) {
    Navigator.of(context).pop();
    Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));
  }
}

class _DrawerHeader extends StatelessWidget {
  const _DrawerHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      color: AppColors.navyDark,
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 22),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Row(
            children: <Widget>[
              Container(
                height: 46,
                width: 46,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(color: Colors.white.withValues(alpha: 0.28), width: 1.2),
                ),
                padding: const EdgeInsets.all(3),
                child: const AppLogo(height: 40),
              ),
              Gap.sm,
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    const Text(
                      AppInfo.name,
                      style: TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w800,
                        fontSize: 19,
                        letterSpacing: 1.2,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      AppInfo.tagline,
                      style: TextStyle(
                        color: Colors.white.withValues(alpha: 0.82),
                        fontSize: 11,
                        height: 1.35,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          Gap.sm,
          Text(
            AppInfo.legalName,
            style: TextStyle(
              color: Colors.white.withValues(alpha: 0.62),
              fontSize: 10.5,
              height: 1.4,
            ),
          ),
        ],
      ),
    );
  }
}

class _NavTile extends StatelessWidget {
  const _NavTile({
    required this.icon,
    required this.label,
    required this.onTap,
    this.selected = false,
  });

  final IconData icon;
  final String label;
  final VoidCallback onTap;
  final bool selected;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      selected: selected,
      selectedTileColor: AppColors.amberSoft,
      // 48px tall: clears the 44px accessibility floor used across the site.
      minLeadingWidth: 24,
      contentPadding: const EdgeInsets.symmetric(horizontal: 20),
      leading: Icon(
        icon,
        size: 22,
        color: selected ? AppColors.amberDark : AppColors.textMuted,
      ),
      title: Text(
        label,
        style: TextStyle(
          fontSize: 15,
          fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
          color: selected ? AppColors.amberDark : AppColors.text,
        ),
      ),
      trailing: selected
          ? Container(
              height: 6,
              width: 6,
              decoration: const BoxDecoration(
                color: AppColors.amber,
                shape: BoxShape.circle,
              ),
            )
          : null,
      onTap: onTap,
    );
  }
}

class _DrawerFooter extends StatelessWidget {
  const _DrawerFooter();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(color: AppColors.surface),
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Text(
            AppInfo.headOffice.address,
            style: const TextStyle(fontSize: 11.5, color: AppColors.textMuted, height: 1.5),
          ),
          Gap.xs,
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: <Widget>[
              _QuickAction(
                icon: Icons.call_outlined,
                label: AppInfo.mobileDisplay,
                onTap: () => LinkLauncher.call(context, AppInfo.mobile),
              ),
              _QuickAction(
                icon: Icons.chat_bubble_outline,
                label: 'WhatsApp',
                onTap: () => LinkLauncher.whatsapp(context),
              ),
              _QuickAction(
                icon: Icons.email_outlined,
                label: AppInfo.email,
                onTap: () => LinkLauncher.email(context, AppInfo.email),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _QuickAction extends StatelessWidget {
  const _QuickAction({required this.icon, required this.label, required this.onTap});

  final IconData icon;
  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(999),
        side: const BorderSide(color: AppColors.border),
      ),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              Icon(icon, size: 14, color: AppColors.navy),
              const SizedBox(width: 5),
              Text(
                label,
                style: const TextStyle(
                  fontSize: 11.5,
                  fontWeight: FontWeight.w600,
                  color: AppColors.text,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
