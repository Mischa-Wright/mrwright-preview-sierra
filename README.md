# Mr Wright Insures — Sierra Preview (Modern Luxury Lifestyle)

Photo-led static design preview for **Mischa Wright Insurance Agency** (`Mr Wright Insures` / `Trusted LTC`).

## Design Direction: Modern Luxury Lifestyle ("Sierra")
- **Audience:** Pre-retirees and retirees ages 50–70, practical debt-free couples (including Dave Ramsey listeners), adult children planning for aging parents, and families who have lived through care.
- **Visual Language:** Warm ivory (`#FCFBF9`), Sierra sand (`#F3EFE8`), deep alpine slate (`#141C20`), and Lake Tahoe teal (`#0D5C63`). Paired with **Inter Tight** display headings and **Manrope** body copy.
- **Photography:** Full-bleed Tahoe & Sierra lifestyle photography (upscaled to 2400px with responsive WebP `srcset` and JPG fallbacks), asymmetric life-worth-protecting mosaic, and Mischa's portrait presented large in a 50/50 architectural split. See `LICENSES.md`.
- **Interactive Features:** Client-side accessible audience switcher (*Planning for us* / *Worried about Mom or Dad* / *We've been through it*) with keyboard navigation and smooth photo/copy updates.

## Client Portal Security Decision
Static GitHub Pages hosting cannot safely hold client PII or medical documents. `portal.html` is a clearly labeled **"Client Portal — Coming Soon (Preview Placeholder)"** with no login fields or upload inputs, stating that documents are never uploaded to this website and that secure upload / e-signature will run through a vetted third-party service (e.g., DocuSign) at launch.

## Launch Checklist (Before Going Live)
1. Remove `<meta name="robots" content="noindex,nofollow">` from all HTML pages.
2. Update `robots.txt` from `Disallow: /` to `Allow: /`.
3. Remove the top `.preview-bar` banner from all HTML pages.
4. Wire the `book.html` email note form to the approved form-to-email endpoint (disabled in preview mode).
5. Replace `portal.html` placeholder copy with the verified external DocuSign / secure upload link once configured.
