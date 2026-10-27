import 'package:flutter_test/flutter_test.dart';

import 'package:decl_mobile/core/constants.dart';
import 'package:decl_mobile/data/site_content.dart';
import 'package:decl_mobile/features/shell/app_shell.dart';
import 'package:decl_mobile/main.dart';
import 'package:decl_mobile/widgets/icons.dart';

void main() {
  testWidgets('boots into the shell and shows the four tabs', (tester) async {
    await tester.pumpWidget(const DeclApp());
    await tester.pump();

    expect(find.text('Home'), findsOneWidget);
    expect(find.text('Services'), findsOneWidget);
    expect(find.text('About'), findsOneWidget);
    expect(find.text('Contact'), findsOneWidget);
  });

  test('every service has a mapped icon', () {
    for (final service in kServices) {
      expect(
        kServiceIcons[service.icon],
        isNotNull,
        reason: 'no icon mapped for ${service.title}',
      );
    }
  });

  test('the service catalogue matches the sixteen disciplines on the site', () {
    expect(kServices.length, 16);
    // Project Management runs every project, so it leads the list on both.
    expect(kServices.first.title, 'Project Management');
    expect(kServices.first.featured, isTrue);
    expect(kServices.first.blurb, isNotNull);
  });

  test('offices match the website: one head office in Wapda Town', () {
    expect(AppInfo.offices.length, 3);
    expect(AppInfo.headOffice.city, 'Wapda Town, Lahore');
    expect(AppInfo.headOffice.isHeadOffice, isTrue);
    expect(
      AppInfo.offices.where((o) => o.isHeadOffice).length,
      1,
      reason: 'exactly one office may be flagged as the head office',
    );
    for (final office in AppInfo.offices) {
      expect(office.address, isNotEmpty);
      expect(office.label, isNotEmpty);
    }
  });

  test('tab titles resolve', () {
    expect(AppShell.titleForIndex(0), 'Home');
    expect(AppShell.titleForIndex(3), 'Contact');
    expect(AppShell.titleForIndex(99), '');
  });
}