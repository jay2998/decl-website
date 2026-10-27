/// Company facts and network endpoints for the DECL app.
///
/// Everything here is duplicated from the website (decl.com.pk) on purpose:
/// the app has to render even when the site is unreachable or gated, so it
/// must never depend on a network round trip to show an address or a phone
/// number.
library;

import 'package:flutter/material.dart';

/// Brand palette. Mirrors `styles/globals.css` on the website.
class AppColors {
  const AppColors._();

  static const navy = Color(0xFF2563A0);
  static const navyDark = Color(0xFF1A3A5C);
  static const navyDeep = Color(0xFF0F2A44);
  static const amber = Color(0xFFC8762A);
  static const amberDark = Color(0xFFA85F1E);
  static const amberSoft = Color(0xFFFEF3E7);

  static const surface = Color(0xFFF8F9FB);
  static const border = Color(0xFFE3E8EF);
  static const text = Color(0xFF111827);
  static const textMuted = Color(0xFF4B5563);
  static const whatsapp = Color(0xFF25D366);
}

/// Company identity, offices and social links.
class AppInfo {
  const AppInfo._();

  static const name = 'DECL';
  static const legalName = 'Developex Engineering & Construction (Pvt) Ltd';
  static const shortName = 'Developex Engineering & Construction';

  /// Mirrors the hero headline on the website, so both surfaces lead with the
  /// same line. Do not invent a slogan here that the site does not carry.
  static const tagline = 'Building Pakistan’s Future Infrastructure';

  /// The three words set inside the DECL badge, as shown under the strapline.
  static const brandValues = <String>[
    'Innovation',
    'Quality',
    'Optimization',
  ];

  static const foundedYear = 2020;

  static const website = 'https://decl.com.pk';
  static const email = 'declpk@gmail.com';
  static const careersEmail = 'careers@decl.com.pk';

  /// Landline, digits only - used for the tel: URI.
  static const landline = '+924237180101';
  static const landlineDisplay = '+92 42 37180101';

  /// Mobile / WhatsApp, digits only for the wa.me link.
  static const mobile = '+923377486486';
  static const mobileDisplay = '+92 337 7486486';

  static const whatsappMessage =
      "Hello DECL - I'd like to discuss a project";

  static const headOffice = Office(
    city: 'Wapda Town, Lahore',
    label: 'Head Office',
    address: 'Wapda Town, Lahore, Punjab, Pakistan',
    phone: landlineDisplay,
    isHeadOffice: true,
  );

  static const offices = <Office>[
    headOffice,
    Office(
      city: 'DHA Phase 8, Lahore',
      label: 'Branch Office',
      address: '137 A, Phase 8 DHA, Lahore, Pakistan',
      phone: landlineDisplay,
    ),
    Office(
      city: 'DHA, Gujranwala',
      label: 'Branch Office',
      address: 'DHA, Gujranwala, Punjab, Pakistan',
      phone: mobileDisplay,
    ),
  ];

  static const socials = <SocialLink>[
    SocialLink('LinkedIn', 'https://linkedin.com/company/decl-pakistan', Icons.work_outline),
    SocialLink('Facebook', 'https://facebook.com/decl.com.pk', Icons.facebook),
    SocialLink('Instagram', 'https://instagram.com/decl_pakistan', Icons.photo_camera_outlined),
    SocialLink('TikTok', 'https://tiktok.com/@decl_pakistan', Icons.music_note),
    SocialLink('YouTube', 'https://youtube.com/@declpakistan', Icons.play_circle_outline),
    SocialLink('Website', website, Icons.language),
  ];
}

/// A physical office address.
class Office {
  const Office({
    required this.city,
    required this.label,
    required this.address,
    required this.phone,
    this.isHeadOffice = false,
  });

  final String city;
  final String label;
  final String address;
  final String phone;
  final bool isHeadOffice;
}

/// An external social profile.
class SocialLink {
  const SocialLink(this.label, this.url, this.icon);

  final String label;
  final String url;
  final IconData icon;
}
