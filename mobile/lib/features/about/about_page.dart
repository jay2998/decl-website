import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/launcher.dart';
import '../../core/theme.dart';
import '../../data/site_content.dart';
import '../../widgets/common.dart';
import '../../widgets/icons.dart';

/// Company story, mission, registrations and offices.
class AboutPage extends StatelessWidget {
  const AboutPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.zero,
      children: <Widget>[
        Padding(
          padding: pagePadding(context),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              Gap.lg,
              const SectionHeader(
                eyebrow: 'About us',
                title: AppInfo.shortName,
                subtitle: 'Founded in 2020, delivering across Pakistan.',
              ),
              Gap.md,
              const Text(kAboutIntro, style: TextStyle(height: 1.65)),
              Gap.sm,
              const Text(kAboutHistory, style: TextStyle(height: 1.65)),
              Gap.xl,
              const SectionHeader(
                title: 'Mission & vision',
                subtitle: 'What guides every project we take on.',
              ),
              Gap.md,
              for (final pillar in kPillars)
                Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: AppCard(
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: <Widget>[
                        Container(
                          height: 38,
                          width: 38,
                          decoration: BoxDecoration(
                            color: AppColors.amberSoft,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          alignment: Alignment.center,
                          child: Icon(
                            iconFor(pillar.icon),
                            size: 19,
                            color: AppColors.amberDark,
                          ),
                        ),
                        Gap.sm,
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: <Widget>[
                              Text(
                                pillar.title,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w700,
                                  fontSize: 15,
                                  color: AppColors.navyDark,
                                ),
                              ),
                              Gap.xs,
                              Text(
                                pillar.description,
                                style: const TextStyle(
                                  fontSize: 13,
                                  color: AppColors.textMuted,
                                  height: 1.55,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              Gap.xl,
              const SectionHeader(
                title: 'Why choose us',
                subtitle:
                    'The key features that set our services apart, ensuring '
                    'client satisfaction and project success.',
              ),
              Gap.md,
              for (final feature in kFeatures)
                Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: AppCard(
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: <Widget>[
                        Container(
                          height: 38,
                          width: 38,
                          decoration: BoxDecoration(
                            color: AppColors.amberSoft,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          alignment: Alignment.center,
                          child: Icon(
                            iconFor(feature.icon),
                            size: 19,
                            color: AppColors.amberDark,
                          ),
                        ),
                        Gap.sm,
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: <Widget>[
                              Text(
                                feature.title,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w700,
                                  fontSize: 15,
                                  color: AppColors.navyDark,
                                ),
                              ),
                              Gap.xs,
                              Text(
                                feature.description,
                                style: const TextStyle(
                                  fontSize: 13,
                                  color: AppColors.textMuted,
                                  height: 1.55,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              Gap.xl,
              const SectionHeader(
                title: 'Registrations',
                subtitle: 'Licensed and compliant with Pakistan regulators.',
              ),
              Gap.md,
              for (final cert in kCertifications)
                Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: AppCard(
                    child: Row(
                      children: <Widget>[
                        const Icon(
                          Icons.verified_outlined,
                          color: AppColors.amber,
                          size: 22,
                        ),
                        Gap.sm,
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: <Widget>[
                              Text(
                                cert.name,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w600,
                                  fontSize: 14,
                                  color: AppColors.navyDark,
                                ),
                              ),
                              const SizedBox.shrink(),
                              Text(
                                cert.description,
                                style: const TextStyle(
                                  fontSize: 12,
                                  color: AppColors.textMuted,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              Gap.xl,
              const SectionHeader(
                title: 'Our offices',
                subtitle:
                    'Head office in Wapda Town, Lahore, with branch offices '
                    'in DHA Phase 8, Lahore and DHA, Gujranwala.',
              ),
              Gap.md,
              for (final office in AppInfo.offices)
                Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: AppCard(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: <Widget>[
                        Row(
                          children: <Widget>[
                            Icon(
                              office.isHeadOffice
                                  ? Icons.location_on
                                  : Icons.location_on_outlined,
                              size: 18,
                              color: office.isHeadOffice
                                  ? AppColors.amber
                                  : AppColors.textMuted,
                            ),
                            Gap.sm,
                            Expanded(
                              child: Text(
                                office.city,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w700,
                                  fontSize: 15,
                                  color: AppColors.navyDark,
                                ),
                              ),
                            ),
                            Gap.sm,
                            TagChip(label: office.label),
                          ],
                        ),
                        Gap.sm,
                        Text(
                          office.address,
                          style: const TextStyle(
                            fontSize: 13,
                            color: AppColors.textMuted,
                            height: 1.5,
                          ),
                        ),
                        Gap.sm,
                        InkWell(
                          onTap: () => LinkLauncher.call(
                            context,
                            office.phone.replaceAll(' ', ''),
                          ),
                          child: Row(
                            children: <Widget>[
                              const Icon(
                                Icons.call,
                                size: 15,
                                color: AppColors.amberDark,
                              ),
                              Gap.xs,
                              Text(
                                office.phone,
                                style: const TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w600,
                                  color: AppColors.amberDark,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ],
    );
  }
}
