# Testable Profile Card (Stage 1B)

This project is a semantic, accessible, and responsive profile card built with plain HTML, CSS, and JavaScript.

## Files

- `index.html` - semantic profile card markup with required `data-testid` values
- `styles.css` - responsive and accessible styling (mobile-first)
- `index.js` - live epoch milliseconds display and avatar update behavior
- `avatar.jpg` - default profile image

## Run locally

1. Clone the repository.
1. Open the project folder.
1. Start a local server from the root of the project (recommended):

```bash
python3 -m http.server 8000
```

1. Open `http://localhost:8000` in your browser.

You can also open `index.html` directly, but a local server is better for consistent browser behavior.

## Requirement Coverage

### Required test IDs

The required IDs are implemented exactly:

- `test-profile-card`
- `test-user-name`
- `test-user-bio`
- `test-user-time`
- `test-user-avatar`
- `test-user-social-links`
- `test-user-hobbies`
- `test-user-dislikes`

Additional optional IDs are included for social network links and other visible elements.

### Semantics and accessibility

- Uses semantic tags: `article`, `header`, `figure`, `nav`, `section`, headings, and lists.
- Avatar image includes meaningful `alt` text.
- Time output (`test-user-time`) updates every second using `Date.now()` and has `aria-live="polite"`.
- Social links are keyboard-focusable and include visible focus styles.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.

### Responsiveness

- Mobile-first layout with stacked content on small screens.
- At wider widths, card shifts to two-column layout (avatar + content).
- Text wrapping is enabled to avoid layout breaks with longer content.

## Avatar behavior notes

- You can change the avatar by:
  - Entering an image URL and clicking **Apply URL**
  - Uploading a local image file (`image/*`)
- The selected image is shown in the same profile avatar element (`test-user-avatar`).
