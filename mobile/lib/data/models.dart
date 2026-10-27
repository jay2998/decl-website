/// The DECL catalogue's data types.
///
/// The app keeps its copy transcribed in `site_content.dart` rather than
/// reading the website's JSON at runtime: that keeps every screen working with
/// no signal, and makes the wording reviewable in one place. Change the copy
/// in `frontend/pages/` and it has to change here too.
library;

/// Every concept the app draws an icon for.
///
/// An enum rather than a string so a typo is a compile error instead of a
/// silently blank icon on a shipped screen.
enum IconKey {
  // Services.
  projectManagement,
  geotechnical,
  structural,
  mechanical,
  electrical,
  chemical,
  agricultural,
  water,
  environmental,
  architectural,
  engineeringManagement,
  constructionManagement,
  materials,
  horticulture,
  landDevelopment,
  tools,

  // Company and "why choose us".
  target,
  vision,
  partnership,
  shield,
  expertise,
  clock,
  leaf,
  value,
  certificate,
  columns,
  invoice,
}

/// One discipline from the services list.
class Service {
  const Service({
    required this.icon,
    required this.title,
    this.featured = false,
    this.blurb,
    required this.items,
  });

  final IconKey icon;
  final String title;

  /// Leads the list because every other discipline is delivered through it.
  final bool featured;

  /// A short paragraph shown under the title when set; otherwise the card
  /// leads straight into [items].
  final String? blurb;

  /// The capability bullets.
  final List<String> items;

  /// Case-insensitive match over the title and bullets, so the services screen
  /// search behaves the way it does on the website.
  bool matches(String query) {
    final q = query.trim().toLowerCase();
    if (q.isEmpty) return true;
    if (title.toLowerCase().contains(q)) return true;
    for (final item in items) {
      if (item.toLowerCase().contains(q)) return true;
    }
    return false;
  }
}

/// A registration or accreditation shown on the About screen.
class Certification {
  const Certification({required this.name, required this.description});

  final String name;
  final String description;
}

/// A mission/vision/feature block: an icon, a heading and a paragraph.
class Pillar {
  const Pillar({required this.title, required this.description, required this.icon});

  final String title;
  final String description;
  final IconKey icon;
}
