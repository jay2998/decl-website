import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/launcher.dart';
import '../../widgets/common.dart';
import '../about/about_page.dart';
import '../contact/contact_page.dart';
import '../home/home_page.dart';
import '../services/services_page.dart';
import 'decl_drawer.dart';
import 'whatsapp_fab.dart';

/// Root scaffold: bottom navigation across the four main sections, plus a
/// drawer for the sections that do not fit in the bar.
///
/// An [IndexedStack] keeps each tab's scroll position alive while switching,
/// which matters on the long services list.
class AppShell extends StatefulWidget {
  const AppShell({super.key});

  /// Exposed for the tests so a title can be asserted against the visible tab.
  ///
  /// Lives on the public widget rather than its State class: the state is
  /// private, so a static there is unreachable from the test package.
  ///
  /// Reads [kTabTitles] — the same list the drawer and the bar are built from,
  /// so the three cannot drift apart.
  static String titleForIndex(int index) =>
      index >= 0 && index < kTabTitles.length ? kTabTitles[index] : '';

  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  int _index = 0;

  void _goToTab(int index) => setState(() => _index = index);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        titleSpacing: 16,
        title: Row(
          children: <Widget>[
            // The mark's own maroon rim is dark, so a translucent hairline
            // keeps it legible against the navy app bar.
            Container(
              height: 40,
              width: 40,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: Colors.white.withValues(alpha: 0.28), width: 1.2),
              ),
              padding: const EdgeInsets.all(2),
              child: const AppLogo(height: 34),
            ),
            const SizedBox(width: 10),
            const Text(
              AppInfo.name,
              style: TextStyle(
                fontWeight: FontWeight.w800,
                letterSpacing: 1.2,
                fontSize: 17,
              ),
            ),
          ],
        ),
        actions: <Widget>[
          IconButton(
            tooltip: 'Website',
            icon: const Icon(Icons.language),
            onPressed: () => LinkLauncher.open(context, AppInfo.website),
          ),
        ],
      ),
      // The bar carries four destinations; the drawer carries all of them
      // plus the sections the bar has no room for.
      drawer: DeclDrawer(currentTab: _index, onTab: _goToTab),
      body: IndexedStack(
        index: _index,
        children: <Widget>[
          HomePage(onNavigate: _goToTab),
          const ServicesPage(),
          const AboutPage(),
          const ContactPage(),
        ],
      ),
      floatingActionButton: const WhatsAppFab(),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _index,
        onTap: _goToTab,
        type: BottomNavigationBarType.fixed,
        selectedItemColor: AppColors.navy,
        unselectedItemColor: AppColors.textMuted,
        selectedFontSize: 11,
        unselectedFontSize: 11,
        backgroundColor: Colors.white,
        elevation: 8,
        // Not a const list: the labels come from [kTabTitles], which is not a
        // compile-time constant in this position. Sharing the list with the
        // drawer is worth more than the keyword.
        items: <BottomNavigationBarItem>[
          BottomNavigationBarItem(
            icon: const Icon(Icons.home_outlined),
            activeIcon: const Icon(Icons.home),
            label: kTabTitles[0],
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.engineering_outlined),
            activeIcon: const Icon(Icons.engineering),
            label: kTabTitles[1],
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.info_outline),
            activeIcon: const Icon(Icons.info),
            label: kTabTitles[2],
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.mail_outline),
            activeIcon: const Icon(Icons.mail),
            label: kTabTitles[3],
          ),
        ],
      ),
    );
  }
}
