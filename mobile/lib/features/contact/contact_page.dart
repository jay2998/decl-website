import 'package:flutter/material.dart';

import '../../core/api_client.dart';
import '../../core/constants.dart';
import '../../core/launcher.dart';
import '../../core/theme.dart';
import '../../widgets/common.dart';

/// Contact details plus the enquiry form that posts to
/// `https://decl.com.pk/api/contact.php`.
class ContactPage extends StatefulWidget {
  const ContactPage({super.key, this.api});

  /// Injectable so tests can supply a stub client.
  final ApiClient? api;

  @override
  State<ContactPage> createState() => _ContactPageState();
}

class _ContactPageState extends State<ContactPage> {
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();

  final TextEditingController _name = TextEditingController();
  final TextEditingController _email = TextEditingController();
  final TextEditingController _phone = TextEditingController();
  final TextEditingController _subject = TextEditingController();
  final TextEditingController _message = TextEditingController();

  late final ApiClient _api = widget.api ?? ApiClient();

  bool _ownsApi = false;
  bool _submitting = false;
  String? _error;
  bool _sent = false;

  @override
  void initState() {
    super.initState();
    _ownsApi = widget.api == null;
  }

  @override
  void dispose() {
    _name.dispose();
    _email.dispose();
    _phone.dispose();
    _subject.dispose();
    _message.dispose();
    if (_ownsApi) _api.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (_submitting) return;
    if (!(_formKey.currentState?.validate() ?? false)) return;

    FocusScope.of(context).unfocus();
    setState(() {
      _submitting = true;
      _error = null;
    });

    final result = await _api.submitContact(
      name: _name.text.trim(),
      email: _email.text.trim(),
      phone: _phone.text.trim(),
      subject: _subject.text.trim(),
      message: _message.text.trim(),
    );

    // The form may have been unmounted while the request was in flight.
    if (!mounted) return;

    setState(() {
      _submitting = false;
      _error = result.ok ? null : result.message;
      _sent = result.ok;
    });

    if (result.ok) {
      _name.clear();
      _email.clear();
      _phone.clear();
      _subject.clear();
      _message.clear();
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Thank you. Your enquiry has been sent.'),
        ),
      );
    }
  }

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
                eyebrow: 'Get in touch',
                title: 'Contact DECL',
                subtitle:
                    'Call, message or send an enquiry and our team will '
                    'respond the same working day.',
              ),
              Gap.md,
              AppCard(
                child: Column(
                  children: <Widget>[
                    DetailRow(
                      icon: Icons.call,
                      label: 'LANDLINE',
                      value: AppInfo.landlineDisplay,
                      onTap: () => LinkLauncher.call(context, AppInfo.landline),
                    ),
                    const Divider(color: AppColors.border, height: 1),
                    DetailRow(
                      icon: Icons.chat_bubble_outline,
                      label: 'MOBILE / WHATSAPP',
                      value: AppInfo.mobileDisplay,
                      onTap: () => LinkLauncher.whatsapp(context),
                    ),
                    const Divider(color: AppColors.border, height: 1),
                    DetailRow(
                      icon: Icons.mail_outline,
                      label: 'EMAIL',
                      value: AppInfo.email,
                      onTap: () => LinkLauncher.email(context, AppInfo.email),
                    ),
                    const Divider(color: AppColors.border, height: 1),
                    DetailRow(
                      icon: Icons.location_on_outlined,
                      label: 'HEAD OFFICE',
                      value: AppInfo.headOffice.address,
                    ),
                    const Divider(color: AppColors.border, height: 1),
                    DetailRow(
                      icon: Icons.badge_outlined,
                      label: 'WEBSITE',
                      value: AppInfo.website,
                      onTap: () => LinkLauncher.open(context, AppInfo.website),
                    ),
                  ],
                ),
              ),
              Gap.xl,
              const SectionHeader(
                title: 'Send an enquiry',
                subtitle:
                    'We reply to every enquiry. For careers, email '
                    '${AppInfo.careersEmail} directly.',
                center: false,
              ),
              Gap.md,
              if (_sent)
                const AppCard(
                  borderColor: AppColors.amber,
                  child: Row(
                    children: <Widget>[
                      Icon(
                        Icons.check_circle,
                        color: AppColors.amberDark,
                        size: 22,
                      ),
                      Gap.sm,
                      Expanded(
                        child: Text(
                          'Your enquiry has been sent. We will be in touch '
                          'shortly.',
                          style: TextStyle(
                            fontSize: 13,
                            color: AppColors.text,
                            height: 1.5,
                          ),
                        ),
                      ),
                    ],
                  ),
                )
              else
                _buildForm(context),
              if (_error != null) ...[
                Gap.md,
                AppCard(
                  borderColor: const Color(0xFFD64545),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: <Widget>[
                      const Icon(
                        Icons.error_outline,
                        color: Color(0xFFD64545),
                        size: 20,
                      ),
                      Gap.sm,
                      Expanded(
                        child: Text(
                          _error!,
                          style: const TextStyle(
                            fontSize: 13,
                            color: Color(0xFF9B2C2C),
                            height: 1.5,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
              Gap.xl,
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildForm(BuildContext context) {
    return Form(
      key: _formKey,
      child: Column(
        children: <Widget>[
          TextFormField(
            controller: _name,
            textInputAction: TextInputAction.next,
            enabled: !_submitting,
            decoration: const InputDecoration(labelText: 'Full name *'),
            validator: (v) =>
                (v == null || v.trim().isEmpty) ? 'Please enter your name' : null,
          ),
          Gap.sm,
          TextFormField(
            controller: _email,
            keyboardType: TextInputType.emailAddress,
            textInputAction: TextInputAction.next,
            enabled: !_submitting,
            decoration: const InputDecoration(labelText: 'Email address *'),
            validator: (v) {
              final value = v?.trim() ?? '';
              if (value.isEmpty) return 'Please enter your email';
              if (!value.contains('@') || !value.contains('.')) {
                return 'That does not look like an email address';
              }
              return null;
            },
          ),
          Gap.sm,
          TextFormField(
            controller: _phone,
            keyboardType: TextInputType.phone,
            textInputAction: TextInputAction.next,
            enabled: !_submitting,
            decoration: const InputDecoration(labelText: 'Phone (optional)'),
          ),
          Gap.sm,
          TextFormField(
            controller: _subject,
            textInputAction: TextInputAction.next,
            enabled: !_submitting,
            decoration: const InputDecoration(labelText: 'Subject'),
          ),
          Gap.sm,
          TextFormField(
            controller: _message,
            maxLines: 5,
            enabled: !_submitting,
            decoration: const InputDecoration(labelText: 'Message *'),
            validator: (v) => (v == null || v.trim().isEmpty)
                ? 'Please tell us about your project'
                : null,
          ),
          Gap.md,
          SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: _submitting ? null : _submit,
              icon: _submitting
                  ? const SizedBox(
                      height: 16,
                      width: 16,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: Colors.white,
                      ),
                    )
                  : const Icon(Icons.send, size: 18),
              label: Text(_submitting ? 'Sending...' : 'Send enquiry'),
            ),
          ),
        ],
      ),
    );
  }
}
