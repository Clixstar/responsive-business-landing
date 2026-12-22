# Responsive Business Landing Page & Booking Form

A clean, mobile-first landing page for a local service business, built with plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

The demo is set up for **Maple Ridge Home Services**, a fictional home repair company in Kitchener-Waterloo, Ontario. Swap in your own name, colours, services and contact details and it's ready to go.

## Features

- **Mobile-first layout** that scales cleanly from phones up to wide desktop screens
- **Sticky header** with a hamburger menu on smaller screens (closes on link click, outside click, or Escape)
- **Hero section** with a call to action, phone link and trust badges
- **Services grid** with six service cards and starting prices
- **Testimonials** section
- **FAQ accordion** that keeps one answer open at a time and uses proper `aria-expanded` / `aria-controls` attributes
- **Quote / booking request form** with client-side validation:
  - required name, phone, email, service and project details
  - phone and email format checks
  - preferred date can't be in the past
  - consent checkbox
  - inline error messages that clear as you fix each field
  - confirmation screen showing the visitor's name, service and chosen date
- **Footer** with contact info and the current year filled in automatically
- Keyboard focus styles, a skip link, and reduced-motion support

## Running it locally

No install needed. Either open `index.html` directly in your browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Files

```
index.html      Page markup
styles.css      All styling, mobile-first with breakpoints at 640px and 900px
script.js       Menu toggle, FAQ accordion and form validation
favicon.svg     Simple house icon
LICENSE         MIT
```

## Customizing

**Business name and text**
Edit the text in `index.html`. The business name appears in the header, footer and `<title>`. Update the phone number in both the `tel:` links and the visible text.

**Colours**
The colour palette lives at the top of `styles.css`:

```css
:root {
  --green: #1f5f4a;
  --green-dark: #164636;
  --amber: #d98c2b;
}
```

Change those values and the buttons, links, badges and accents update across the page.

**Services**
Each service is an `<article class="service-card">` in the services section. Copy or delete cards as needed, and keep the `<option>` list in the form's service dropdown in sync.

**FAQ**
Each question is a `.faq-item`. If you add one, give the button and answer panel matching, unique ids (`faq-q5` / `faq-a5`) and point `aria-controls` / `aria-labelledby` at them.

**Form submission**
The form validates in the browser and then shows a confirmation message, but it doesn't send anything anywhere yet. To make it live, send the data in the `submit` handler in `script.js` (look for the comment that marks the spot), for example:

```js
fetch("https://your-form-endpoint.example/submit", {
  method: "POST",
  body: new FormData(form)
});
```

That could point to your own backend, a form service, or a WordPress form plugin endpoint.

## Browser support

Works in current versions of Chrome, Firefox, Safari and Edge, on desktop and mobile.

## License

MIT. See [LICENSE](LICENSE).
