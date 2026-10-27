import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/theme.dart';
import '../../widgets/common.dart';

/// One legal heading and its body, transcribed from `frontend/pages/privacy.js`
/// and `frontend/pages/terms.js`.
class LegalSection {
  const LegalSection(this.heading, this.body, {this.points = const <String>[]});

  final String heading;
  final String body;

  /// Bullet list, where the website renders a <ul> inside the section.
  final List<String> points;
}

class _LegalDoc {
  const _LegalDoc(this.title, this.eyebrow, this.intro, this.sections);

  final String title;
  final String eyebrow;
  final String intro;
  final List<LegalSection> sections;
}

const _LegalDoc _privacy = _LegalDoc(
  'Privacy Policy',
  'Your data',
  'How Developex Engineering & Construction (Private) Limited collects, uses, '
      'and protects your personal data.',
  <LegalSection>[
    LegalSection(
      'Information We Collect',
      'When you contact us through our website forms, we collect the '
          'information you provide - including your name, email address, phone '
          'number, and project details. This information is used solely to '
          'respond to your inquiries and provide our services.',
    ),
    LegalSection(
      'How We Use Your Information',
      'We use the information you provide to:',
      points: <String>[
        'Respond to your inquiries and project requests',
        'Send relevant information about our services',
        'Improve our website and service offerings',
        'Comply with legal obligations',
      ],
    ),
    LegalSection(
      'Data Protection',
      'We implement appropriate technical and organizational measures to '
          'protect your personal data against unauthorized access, alteration, '
          'disclosure, or destruction. Your data is stored securely and access '
          'is restricted to authorized personnel only.',
    ),
    LegalSection(
      'Third-Party Sharing',
      'We do not sell, trade, or rent your personal information to third '
          'parties. We may share data with trusted service providers who assist '
          'us in operating our website and conducting business, provided they '
          'agree to keep your information confidential.',
    ),
    LegalSection(
      'Cookies',
      'Our website may use cookies to enhance your browsing experience. You '
          'can choose to disable cookies through your browser settings, though '
          'this may affect certain functionality of the site.',
    ),
    LegalSection(
      'Your Rights',
      'You have the right to request access to, correction of, or deletion of '
          'your personal data held by us. To exercise these rights, please '
          'contact us at ${AppInfo.email}.',
    ),
    LegalSection(
      'Contact Us',
      'If you have any questions about this Privacy Policy, please contact us '
          'at ${AppInfo.email} or call ${AppInfo.landlineDisplay}.',
    ),
  ],
);

const _LegalDoc _terms = _LegalDoc(
  'Terms of Use',
  'Using this site',
  'The terms and conditions for using the DECL website and services.',
  <LegalSection>[
    LegalSection(
      'Acceptance of Terms',
      'By accessing and using this website, you accept and agree to be bound '
          'by these Terms of Use. If you do not agree with any part of these '
          'terms, you should not use our website.',
    ),
    LegalSection(
      'Use of Content',
      'All content on this website - including text, images, graphics, logos, '
          'and project descriptions - is the property of Developex Engineering '
          '& Construction (Private) Limited unless otherwise stated. You may '
          'not reproduce, distribute, or modify any content without prior '
          'written permission.',
    ),
    LegalSection(
      'Accuracy of Information',
      'We strive to ensure that all information on our website is accurate and '
          'up-to-date. However, we make no warranties regarding the '
          'completeness or accuracy of the content. Project details, '
          'timelines, and specifications are subject to change without notice.',
    ),
    LegalSection(
      'Intellectual Property',
      'All trademarks, service marks, and trade names displayed on this '
          'website are the property of DECL. Unauthorized use of any '
          'intellectual property is strictly prohibited.',
    ),
    LegalSection(
      'Limitation of Liability',
      'DECL shall not be liable for any direct, indirect, incidental, or '
          'consequential damages arising from your use of this website or '
          'reliance on any information provided herein.',
    ),
    LegalSection(
      'External Links',
      'Our website may contain links to third-party websites. We are not '
          'responsible for the content or practices of these external sites and '
          'encourage you to review their respective terms and policies.',
    ),
    LegalSection(
      'Changes to Terms',
      'We reserve the right to update these Terms of Use at any time. Changes '
          'will be posted on this page, and continued use of the website '
          'constitutes acceptance of the updated terms.',
    ),
    LegalSection(
      'Contact',
      'For questions about these Terms of Use, please contact us at '
          '${AppInfo.email} or call ${AppInfo.landlineDisplay}.',
    ),
  ],
);

/// Either legal document, selected by constructor.
///
/// Two named constructors rather than a required enum argument so the drawer
/// reads `const LegalPage.privacy()` and cannot mix the two up.
class LegalPage extends StatelessWidget {
  const LegalPage.privacy({super.key}) : _doc = _privacy;
  const LegalPage.terms({super.key}) : _doc = _terms;

  final _LegalDoc _doc;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(_doc.title)),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 20, 16, 32),
        children: <Widget>[
          SectionHeader(
            eyebrow: _doc.eyebrow,
            title: _doc.title,
            subtitle: _doc.intro,
          ),
          Gap.lg,
          for (final section in _doc.sections)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: AppCard(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    Text(
                      section.heading,
                      style: const TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.w800,
                        color: AppColors.text,
                        height: 1.35,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      section.body,
                      style: const TextStyle(
                        fontSize: 13.5,
                        color: AppColors.textMuted,
                        height: 1.65,
                      ),
                    ),
                    for (final point in section.points)
                      Padding(
                        padding: const EdgeInsets.only(top: 8),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: <Widget>[
                            Padding(
                              padding: const EdgeInsets.only(top: 6),
                              child: Container(
                                height: 5,
                                width: 5,
                                decoration: const BoxDecoration(
                                  color: AppColors.amber,
                                  shape: BoxShape.circle,
                                ),
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Text(
                                point,
                                style: const TextStyle(
                                  fontSize: 13.5,
                                  color: AppColors.textMuted,
                                  height: 1.5,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                  ],
                ),
              ),
            ),
          Gap.md,
          const Text(
            '${AppInfo.legalName}\n${AppInfo.email}  \u00B7  '
            '${AppInfo.landlineDisplay}',
            textAlign: TextAlign.center,
            style: TextStyle(fontSize: 11.5, color: AppColors.textMuted, height: 1.6),
          ),
        ],
      ),
    );
  }
}
