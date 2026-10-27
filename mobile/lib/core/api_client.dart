import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as http;

import 'constants.dart';

/// Outcome of a contact form submission.
class ContactResult {
  const ContactResult.success() : ok = true, message = null;
  const ContactResult.failure(this.message) : ok = false;

  final bool ok;
  final String? message;
}

/// Talks to the PHP endpoints on decl.com.pk.
///
/// The only endpoint the app needs is `api/contact.php`. While the site is
/// behind its private preview gate that path returns the HTML maintenance page
/// with HTTP 503 instead of JSON, so every method checks the content type
/// before decoding and reports the situation in plain language rather than
/// throwing a FormatException at the user.
class ApiClient {
  ApiClient({http.Client? client, String? baseUrl})
      : _client = client ?? http.Client(),
        _baseUrl = baseUrl ?? AppInfo.website;

  final http.Client _client;
  final String _baseUrl;

  static const Duration _timeout = Duration(seconds: 20);

  Uri _uri(String path) => Uri.parse('$_baseUrl$path');

  /// Submits the contact form.
  ///
  /// Mirrors the field names `backend/api/contact.php` reads from `$_POST`:
  /// `name`, `email`, `phone`, `subject`, `message`, and the `_gotcha`
  /// honeypot (always sent empty).
  Future<ContactResult> submitContact({
    required String name,
    required String email,
    required String phone,
    required String subject,
    required String message,
  }) async {
    final http.Response response;
    try {
      response = await _client
          .post(
            _uri('/api/contact.php'),
            headers: const {'Accept': 'application/json'},
            body: <String, String>{
              'name': name,
              'email': email,
              'phone': phone,
              'subject': subject,
              'message': message,
              '_gotcha': '',
            },
          )
          .timeout(_timeout);
    } on TimeoutException {
      return const ContactResult.failure(
        'The server took too long to respond. Please try again, or contact us '
        'directly on ${AppInfo.mobileDisplay}.',
      );
    } on SocketException {
      return const ContactResult.failure(
        'No internet connection. Please check your network and try again.',
      );
    } on http.ClientException {
      return const ContactResult.failure(
        'Could not reach decl.com.pk. Please try again shortly.',
      );
    }

    // The maintenance gate answers with HTML, not JSON.
    if (response.statusCode == 503) {
      return const ContactResult.failure(
        'Our website is temporarily under maintenance, so online submissions '
        'are paused. Please call or WhatsApp us and we will respond right '
        'away.',
      );
    }

    final isJson = response.headers['content-type']?.contains('json') ?? false;
    if (!isJson) {
      return const ContactResult.failure(
        'The server returned an unexpected response. Please contact us on '
        '${AppInfo.mobileDisplay}.',
      );
    }

    if (response.statusCode != 200) {
      String detail = 'Submission failed (HTTP ${response.statusCode}).';
      try {
        final decoded = jsonDecode(response.body);
        if (decoded is Map && decoded['error'] is String) {
          detail = decoded['error'] as String;
        }
      } on FormatException {
        // Keep the generic message.
      }
      return ContactResult.failure(detail);
    }

    try {
      final decoded = jsonDecode(response.body);
      if (decoded is Map && decoded['ok'] == true) {
        return const ContactResult.success();
      }
      return const ContactResult.failure(
        'The server did not accept the message. Please try again.',
      );
    } on FormatException {
      return const ContactResult.failure(
        'The server returned an unexpected response. Please contact us on '
        '${AppInfo.mobileDisplay}.',
      );
    }
  }

  void dispose() => _client.close();
}
