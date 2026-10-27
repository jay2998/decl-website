import 'package:flutter/material.dart';

import 'constants.dart';

/// The app theme, derived from the website's design tokens.
class AppTheme {
  const AppTheme._();

  static ThemeData build() {
    final scheme = ColorScheme.fromSeed(
      seedColor: AppColors.navy,
      primary: AppColors.navy,
      secondary: AppColors.amber,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: AppColors.surface,
      fontFamily: 'Roboto',
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.navyDeep,
        foregroundColor: Colors.white,
        elevation: 0,
        centerTitle: false,
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 14,
          vertical: 14,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AppColors.amber, width: 2),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.amber,
          foregroundColor: Colors.white,
          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 14),
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 15),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
          ),
        ),
      ),
      textTheme: const TextTheme(
        headlineSmall: TextStyle(
          fontWeight: FontWeight.w800,
          color: AppColors.navyDeep,
        ),
        titleLarge: TextStyle(
          fontWeight: FontWeight.w700,
          color: AppColors.navyDark,
        ),
        titleMedium: TextStyle(
          fontWeight: FontWeight.w600,
          color: AppColors.navyDark,
        ),
        bodyMedium: TextStyle(color: AppColors.text, height: 1.6),
        bodySmall: TextStyle(color: AppColors.textMuted, height: 1.5),
      ),
    );
  }
}

/// Spacing scale so padding stays consistent across pages.
class Gap {
  const Gap._();

  static const xs = SizedBox(height: 8, width: 8);
  static const sm = SizedBox(height: 12, width: 12);
  static const md = SizedBox(height: 20, width: 20);
  static const lg = SizedBox(height: 32, width: 32);
  static const xl = SizedBox(height: 48, width: 48);
}

/// Horizontal page padding, widened on tablets.
EdgeInsets pagePadding(BuildContext context) {
  final width = MediaQuery.of(context).size.width;
  return EdgeInsets.symmetric(horizontal: width > 700 ? 32 : 20);
}
