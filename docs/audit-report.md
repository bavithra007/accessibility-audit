# Accessibility Audit Report

Website: https://www.tn.gov.in
Date: 16-12-2026
Tool: Lighthouse + Keyboard-only navigation

## 1. Keyboard Trap / No Visible Focus
WCAG: 2.1.1 Keyboard, 2.4.7 Focus Visible
Severity: High
Issue: When pressing Tab, focus is not visible and it gets trapped in the menu.
Fix: Add :focus-visible style and fix the focus order.

## 2. Low Colour Contrast
WCAG: 1.4.3 Contrast
Severity: High
Issue: Light grey text on white background, contrast is less than 4.5:1
Fix: Use dark text, keep contrast above 4.5:1.

## 3. Images Without Alt Text
WCAG: 1.1.1 Non-text Content
Severity: Medium
Issue: Banner images have no alt text, screen reader cannot read them.
Fix: Add meaningful alt="" to all images.

## 4. Form Labels Missing
WCAG: 1.3.1 Info and Relationships, 3.3.2 Labels
Severity: High
Issue: Search / form input has no label, only placeholder.
Fix: Add <label> tag, use aria-label.

## 5. No Skip Link / Wrong Headings
WCAG: 2.4.1 Bypass Blocks, 1.3.1 Headings
Severity: Medium
Issue: No Skip to main content link, H3 comes after H1.
Fix: Add skip link, correct heading order to H1-H2-H3.

## Summary
Total Issues: 5
High: 3, Medium: 2
