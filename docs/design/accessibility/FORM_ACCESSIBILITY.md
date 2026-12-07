# Form Accessibility

For contact, guestbook, CMS editors, profile, appearance, media and settings:

- Visible persistent label for every field; placeholders are examples only. Group related controls with `fieldset`/`legend` when helpful.
- State required/optional in text, identify input type and format, and give instructions before submission.
- On error, identify field and problem in text, associate description/error, preserve safe values, and provide a correction. Do not rely on red border alone.
- On submit, prevent accidental duplicates, announce progress/result, and keep focus stable. On invalid submit, use summary link to fields or focus first invalid field; do not lose draft.
- Password/auth flow supports accessible authentication; no puzzle-only challenge. Turnstile error has a supported recovery path and a non-deceptive fallback.
- Mobile virtual keyboard must not obscure focused field, dialog actions, or validation message. Use appropriate native input modes.
- Studio unsaved-change warning appears only when needed; cancellation returns to editing and retains content.

Accessibility and abuse/security validation remain separate: valid labels do not replace server-side input validation, rate limits, Turnstile verification, or authorization.
