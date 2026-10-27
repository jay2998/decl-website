import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/theme.dart';
import '../../widgets/common.dart';
import '../contact/contact_page.dart';

/// A question and its answer.
class FaqEntry {
  const FaqEntry(this.question, this.answer, {this.points = const <String>[]});

  final String question;

  /// Leading paragraph(s), shown before [points] when there are any.
  final String answer;

  /// Bullet list, for the answers the website renders as a <ul>.
  final List<String> points;
}

/// Transcribed from `frontend/pages/faq.js`. The wording has to stay in step
/// with that file — these are public statements about safety and compliance.
const List<FaqEntry> kFaq = <FaqEntry>[
  FaqEntry(
    'What types of projects does DECL undertake?',
    'DECL handles turnkey construction, heavy civil engineering, infrastructure '
        'development (roads, bridges, drainage), structural engineering for '
        'commercial and residential buildings, facility management, and '
        'specialized manpower supply across Pakistan.',
  ),
  FaqEntry(
    'Which regulatory bodies is DECL registered with?',
    'DECL is fully registered with the Pakistan Engineering Council (PEC), the '
        'Securities & Exchange Commission of Pakistan (SECP), and the Federal '
        'Board of Revenue (FBR) - ensuring full legal and professional '
        'compliance.',
  ),
  FaqEntry(
    'Where is DECL headquartered?',
    'Our head office is in Wapda Town, Lahore, Pakistan. We also have a branch '
        'office at 137 A, Phase 8 DHA, Lahore, and one '
        'in DHA, Gujranwala.',
  ),
  FaqEntry(
    'How can I request a quote for my project?',
    'You can call us at ${AppInfo.landlineDisplay}, email ${AppInfo.email}, or '
        'use the Contact section of this app. Our team will respond within 24 '
        'hours with a preliminary assessment and quote.',
  ),
  FaqEntry(
    'Does DECL work on government and public-sector projects?',
    'Yes. DECL has extensive experience delivering public-sector infrastructure '
        'projects, including roads, drainage systems, and government buildings - '
        'following strict NHA and PEC guidelines.',
  ),
  FaqEntry(
    'What safety standards does DECL follow?',
    'All DECL project sites operate under internationally recognized HSE '
        'frameworks. Our safety program includes:',
    points: <String>[
      'OSHA-aligned site safety protocols',
      'ISO 45001:2018 occupational health & safety management',
      'Daily toolbox talks and weekly safety drills',
      'Full-time HSE officers on every project site',
      'Mandatory PPE compliance and regular auditing',
    ],
  ),
  FaqEntry(
    'What is the typical project timeline?',
    'Timelines vary by project scope. After an initial consultation and '
        'feasibility study, we provide a detailed project schedule with '
        'milestones. Our average delivery track record is on-time or ahead of '
        'schedule.',
  ),
  FaqEntry(
    'Does DECL provide post-construction support?',
    'Absolutely. Every project includes a warranty period with '
        'post-construction support, maintenance guidance, and a dedicated point '
        'of contact for any issues that may arise after handover.',
  ),
  FaqEntry(
    'Can DECL arrange project financing?',
    'Yes - we offer structured financial solutions covering feasibility '
        'studies, cost estimation, phased disbursement planning, and bank loan '
        'facilitation.',
  ),
  FaqEntry(
    'How can I join the DECL team?',
    "We're always looking for talented engineers, project managers, and skilled "
        'workers. Email your CV to ${AppInfo.careersEmail} with the subject line '
        '"Application - [Your Role]" and our HR team will reach out.',
  ),
];

/// The FAQ screen. Pushed as its own route from the drawer, so it carries its
/// own app bar and supports normal back navigation.
class FaqPage extends StatelessWidget {
  const FaqPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('FAQ')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 20, 16, 32),
        children: <Widget>[
          const SectionHeader(
            eyebrow: 'Got questions?',
            title: 'We Have Answers',
            subtitle:
                "Find answers to the most common questions about DECL's "
                'services, process, and policies.',
          ),
          Gap.lg,
          for (var i = 0; i < kFaq.length; i++)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _FaqTile(index: i, entry: kFaq[i]),
            ),
          Gap.lg,
          const _StillHaveQuestions(),
        ],
      ),
    );
  }
}

class _FaqTile extends StatelessWidget {
  const _FaqTile({required this.index, required this.entry});

  final int index;
  final FaqEntry entry;

  @override
  Widget build(BuildContext context) {
    return AppCard(
      padding: EdgeInsets.zero,
      child: Theme(
        data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
        child: ExpansionTile(
          tilePadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
          childrenPadding: const EdgeInsets.fromLTRB(14, 0, 14, 14),
          iconColor: AppColors.amber,
          collapsedIconColor: AppColors.textMuted,
          leading: Container(
            height: 30,
            width: 30,
            decoration: BoxDecoration(
              color: AppColors.amberSoft,
              borderRadius: BorderRadius.circular(8),
            ),
            alignment: Alignment.center,
            child: Text(
              '${index + 1}',
              style: const TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w800,
                color: AppColors.amberDark,
              ),
            ),
          ),
          title: Text(
            entry.question,
            style: const TextStyle(
              fontSize: 14.5,
              fontWeight: FontWeight.w700,
              color: AppColors.text,
              height: 1.4,
            ),
          ),
          children: <Widget>[
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: <Widget>[
                Text(
                  entry.answer,
                  style: const TextStyle(
                    fontSize: 13.5,
                    color: AppColors.textMuted,
                    height: 1.6,
                  ),
                ),
                for (final point in entry.points)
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
          ],
        ),
      ),
    );
  }
}

class _StillHaveQuestions extends StatelessWidget {
  const _StillHaveQuestions();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: AppColors.navyDark,
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        children: <Widget>[
          const Text(
            'Still have questions?',
            textAlign: TextAlign.center,
            style: TextStyle(
              color: Colors.white,
              fontSize: 18,
              fontWeight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            "Reach out to our team - we're happy to answer any questions about "
            'your project or our services.',
            textAlign: TextAlign.center,
            style: TextStyle(
              color: Colors.white.withValues(alpha: 0.85),
              fontSize: 13.5,
              height: 1.55,
            ),
          ),
          Gap.sm,
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: AppColors.amber),
            // Pushes rather than pops: a reader who got this far wants the
            // contact form, not the screen they came from.
            onPressed: () => Navigator.of(context).push(
              MaterialPageRoute<void>(builder: (_) => const ContactPage()),
            ),
            child: const Text('Contact Us'),
          ),
          const SizedBox(height: 12),
          Text(
            '${AppInfo.email}  \u00B7  ${AppInfo.landlineDisplay}',
            style: TextStyle(
              color: Colors.white.withValues(alpha: 0.7),
              fontSize: 11.5,
            ),
          ),
        ],
      ),
    );
  }
}
