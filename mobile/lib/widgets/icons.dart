import 'package:flutter/material.dart';

import '../data/models.dart';

/// Maps the app's [IconKey] values onto Material icons.
///
/// Keeping the mapping in one place means a page never has to know which
/// concrete glyph stands for "geotechnical engineering".
const Map<IconKey, IconData> kServiceIcons = <IconKey, IconData>{
  IconKey.geotechnical: Icons.science_outlined,
  IconKey.structural: Icons.apartment,
  IconKey.mechanical: Icons.settings_outlined,
  IconKey.electrical: Icons.bolt_outlined,
  IconKey.chemical: Icons.opacity_outlined,
  IconKey.agricultural: Icons.eco_outlined,
  IconKey.water: Icons.water_drop_outlined,
  IconKey.environmental: Icons.forest_outlined,
  IconKey.architectural: Icons.architecture_outlined,
  IconKey.projectManagement: Icons.assignment_outlined,
  IconKey.engineeringManagement: Icons.work_outline,
  IconKey.constructionManagement: Icons.engineering_outlined,
  IconKey.materials: Icons.local_shipping_outlined,
  IconKey.horticulture: Icons.local_florist_outlined,
  IconKey.landDevelopment: Icons.map_outlined,
  IconKey.tools: Icons.handyman_outlined,
  IconKey.target: Icons.track_changes,
  IconKey.vision: Icons.visibility_outlined,
  IconKey.partnership: Icons.handshake_outlined,
  IconKey.shield: Icons.shield_outlined,
  IconKey.expertise: Icons.groups_outlined,
  IconKey.clock: Icons.schedule,
  IconKey.leaf: Icons.energy_savings_leaf_outlined,
  IconKey.value: Icons.savings_outlined,
  IconKey.certificate: Icons.workspace_premium_outlined,
  IconKey.columns: Icons.account_balance_outlined,
  IconKey.invoice: Icons.receipt_long_outlined,
};

/// Resolves an icon, falling back to a neutral glyph so a missing entry can
/// never crash a screen.
IconData iconFor(IconKey key) => kServiceIcons[key] ?? Icons.circle_outlined;
