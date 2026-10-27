import 'package:flutter/material.dart';

import '../../core/constants.dart';
import '../../core/theme.dart';
import '../../data/models.dart';
import '../../data/site_content.dart';
import '../../widgets/common.dart';
import '../../widgets/icons.dart';

/// The five filter disciplines, mirroring `CATEGORY_GROUPS` in
/// `frontend/pages/services.js`.
///
/// The website keys these off each service's slug; the app keeps its catalogue
/// in `site_content.dart` with no slug, so the same mapping is keyed by title
/// here. Both sides must agree or the two surfaces bucket a discipline
/// differently.
const Map<String, String> _categoryByTitle = <String, String>{
  'Project Management': 'Planning & Management',
  'Engineering Management': 'Planning & Management',
  'Construction Management': 'Planning & Management',
  'Structural Engineering': 'Design & Engineering',
  'Mechanical Engineering': 'Design & Engineering',
  'Electrical Engineering': 'Design & Engineering',
  'Architectural Design & Engineering': 'Design & Engineering',
  'Geotechnical Engineering': 'Site & Environment',
  'Water Resources Engineering': 'Site & Environment',
  'Environmental Engineering': 'Site & Environment',
  'Area & Land Development': 'Site & Environment',
  'Chemical Engineering': 'Process & Agriculture',
  'Agricultural Engineering': 'Process & Agriculture',
  'Horticulture Services': 'Process & Agriculture',
  'Building & Construction Material Supply': 'Supply & Support',
  'Engineering Tools & Mechanics': 'Supply & Support',
};

/// The full service catalogue with the website's search and discipline filter.
class ServicesPage extends StatefulWidget {
  const ServicesPage({super.key});

  @override
  State<ServicesPage> createState() => _ServicesPageState();
}

class _ServicesPageState extends State<ServicesPage> {
  final TextEditingController _search = TextEditingController();

  /// '' means every discipline.
  String _category = '';
  String _query = '';

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  List<Service> get _filtered {
    final q = _query.trim().toLowerCase();
    return kServices.where((service) {
      if (_category.isNotEmpty && _categoryByTitle[service.title] != _category) {
        return false;
      }
      return service.matches(q);
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final results = _filtered;
    // A set literal de-duplicates the categories in one pass, so there is no
    // need to build a list first and convert it after.
    final categories = <String>{
      for (final service in kServices)
        if (_categoryByTitle[service.title] != null) _categoryByTitle[service.title]!,
    }.toList();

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
                eyebrow: 'Our services',
                title: 'Engineering & construction',
                subtitle:
                    'Sixteen in-house disciplines covering the full project '
                    'lifecycle, from site investigation to handover.',
              ),
              Gap.lg,
              _SearchField(
                controller: _search,
                onChanged: (value) => setState(() => _query = value),
              ),
              Gap.sm,
              _CategoryChips(
                categories: categories,
                selected: _category,
                onSelected: (value) => setState(() => _category = value),
              ),
              Gap.sm,
              // Announced to screen readers the same way the website's
              // aria-live count is.
              Text(
                'Showing ${results.length} of ${kServices.length} services',
                style: const TextStyle(
                  fontSize: 12,
                  color: AppColors.textMuted,
                  fontWeight: FontWeight.w600,
                ),
              ),
              Gap.sm,
              if (results.isEmpty)
                const _EmptyState()
              else
                for (final service in results)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: _ServiceCard(service: service),
                  ),
              Gap.lg,
            ],
          ),
        ),
      ],
    );
  }
}

class _SearchField extends StatelessWidget {
  const _SearchField({required this.controller, required this.onChanged});

  final TextEditingController controller;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      onChanged: onChanged,
      textInputAction: TextInputAction.search,
      style: const TextStyle(fontSize: 14, color: AppColors.text),
      decoration: InputDecoration(
        hintText: 'Search services',
        prefixIcon: const Icon(Icons.search, size: 20, color: AppColors.textMuted),
        // Only shown when there is something to clear, so the field keeps its
        // full width on first use.
        suffixIcon: controller.text.isEmpty
            ? null
            : IconButton(
                tooltip: 'Clear search',
                icon: const Icon(Icons.close, size: 18),
                onPressed: () {
                  controller.clear();
                  onChanged('');
                },
              ),
      ),
    );
  }
}

class _CategoryChips extends StatelessWidget {
  const _CategoryChips({
    required this.categories,
    required this.selected,
    required this.onSelected,
  });

  final List<String> categories;
  final String selected;
  final ValueChanged<String> onSelected;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 38,
      child: ListView(
        scrollDirection: Axis.horizontal,
        children: <Widget>[
          Padding(
            padding: const EdgeInsets.only(right: 8),
            child: TagChip(
              label: 'All',
              selected: selected.isEmpty,
              onTap: () => onSelected(''),
            ),
          ),
          for (final category in categories)
            Padding(
              padding: const EdgeInsets.only(right: 8),
              child: TagChip(
                label: category,
                selected: selected == category,
                onTap: () => onSelected(selected == category ? '' : category),
              ),
            ),
        ],
      ),
    );
  }
}

class _EmptyState extends StatelessWidget {
  const _EmptyState();

  @override
  Widget build(BuildContext context) {
    return const AppCard(
      child: Column(
        children: <Widget>[
          Icon(Icons.search_off_outlined, size: 34, color: AppColors.textMuted),
          Gap.sm,
          Text(
            'No services match your search',
            style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppColors.text),
          ),
          SizedBox(height: 6),
          Text(
            'Try a different term, or reset to see all sixteen disciplines.',
            textAlign: TextAlign.center,
            style: TextStyle(fontSize: 13, color: AppColors.textMuted, height: 1.5),
          ),
        ],
      ),
    );
  }
}

class _ServiceCard extends StatelessWidget {
  const _ServiceCard({required this.service});

  final Service service;

  @override
  Widget build(BuildContext context) {
    return AppCard(
      padding: EdgeInsets.zero,
      child: Theme(
        // Remove the divider lines ExpansionTile draws by default.
        data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
        child: ExpansionTile(
          tilePadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
          childrenPadding: const EdgeInsets.fromLTRB(14, 0, 14, 12),
          iconColor: AppColors.amber,
          collapsedIconColor: AppColors.textMuted,
          leading: Container(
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
          title: Text(
            service.title,
            style: const TextStyle(
              fontWeight: FontWeight.w600,
              fontSize: 14,
              color: AppColors.navyDark,
            ),
          ),
          children: <Widget>[
            if (_categoryByTitle[service.title] != null) ...<Widget>[
              TagChip(label: _categoryByTitle[service.title]!),
              Gap.sm,
            ],
            if (service.featured) ...<Widget>[
              const TagChip(label: 'Runs every project'),
              Gap.sm,
            ],
            if (service.blurb != null) ...<Widget>[
              Text(
                service.blurb!,
                style: const TextStyle(
                  fontSize: 13,
                  color: AppColors.textMuted,
                  height: 1.55,
                ),
              ),
              Gap.sm,
            ],
            for (final item in service.items)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    const Padding(
                      padding: EdgeInsets.only(top: 4),
                      child: Icon(
                        Icons.check_circle,
                        size: 15,
                        color: AppColors.amber,
                      ),
                    ),
                    Gap.sm,
                    Expanded(
                      child: Text(
                        item,
                        style: const TextStyle(
                          fontSize: 13,
                          color: AppColors.text,
                          height: 1.45,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
          ],
        ),
      ),
    );
  }
}
