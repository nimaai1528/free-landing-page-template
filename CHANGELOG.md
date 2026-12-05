# Changelog

All notable changes to this template are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed
- Accessibility: every content section is now a labelled landmark (`aria-labelledby` pointing at its heading).
- Accessibility: the "How it works" steps and pricing feature lists keep list semantics in Safari/VoiceOver (`role="list"` on lists styled with `list-style: none`).
- Accessibility: the mobile menu button's label now switches between "Open menu" and "Close menu".
- `EDIT:` comments now remind you to give real logos their company name as alt text and to replace the placeholder Privacy/Terms links.

## [1.0.0] - 2026-12-05

### Added
- First public release: responsive SaaS / app launch landing page in plain HTML, CSS and vanilla JavaScript.
- Hero, logo strip, features, how it works, testimonials, pricing, FAQ and email sign-up sections.
- Light and dark mode (follows the system setting, with a remembered toggle).
- Skip link, semantic landmarks, labelled form fields, alt text, visible focus and reduced-motion support.
- Demo sign-up form ready for Netlify Forms.

[Unreleased]: https://github.com/nimaai1528/free-landing-page-template/compare/1a82116...HEAD
[1.0.0]: https://github.com/nimaai1528/free-landing-page-template/commit/1a82116
