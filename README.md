# FT-WEB-101 · Task 1 — Profile Page

**Mohamed Haytham Juma** · Student ID 225112465

A one-page personal profile written in plain HTML, CSS and JavaScript: no framework, no build step, no dependencies except the two Google fonts.

**Live site:** https://mohamedhaytham2.github.io/FT-WEB-101-Task1-225112465/

## The page in motion

![The profile page: the name arrives letter by letter in the hero, the sections reveal as the page scrolls, the interest cards lift on hover, the social icons show their names, and the theme switches to dark mode](demo/profile-page-motion.gif)

That is a 20-second recording of the live site. The sharper copy is `demo/profile-page-motion.mp4` in this repo, and it [plays in a browser tab](https://mohamedhaytham2.github.io/FT-WEB-101-Task1-225112465/demo/profile-page-motion.mp4) as well.

## What is on the page

| Part | What it does |
| --- | --- |
| Nav | Sticky, with links that scroll smoothly to About, My interests and Contact |
| Hero | The name, a one-line introduction and two buttons |
| About | The photo and a short introduction |
| My interests | Three cards, Skills, Hobbies and Goals, that lift on hover |
| Contact | A name and email form that checks its fields before it accepts, and the social links |

The theme toggle switches between the light and the dark palette. On a first visit it follows the operating system's setting, and after that it remembers the choice.

## The motion

- The hero name arrives letter by letter. The heading keeps an `aria-label` with the full name so a screen reader reads it once, and a timer forces every letter visible after 2.5 seconds, so a slow device can never leave the name half-drawn.
- Sections and cards reveal in a stagger as they scroll into view.
- The social icons pop in one after another, and each one shows the platform name on hover or keyboard focus.
- The hero glow follows the pointer a little and drifts with the scroll. The photo floats gently.
- Buttons sweep on hover and press down. Cards and nav links press too.
- All of it is `transform` and `opacity` only, and `prefers-reduced-motion: reduce` turns every piece of it off.

## Accessibility

- Icon-only links carry an `aria-label` and a visible focus ring, and the tooltip appears on keyboard focus as well as hover.
- The theme button reports its state with `aria-pressed` and changes its own label with the theme.
- The form is labelled, reports its errors in a live region, and moves focus to the first field that needs fixing.
- Contrast holds in both themes, and the page does not scroll sideways on a phone.

## Files

```
index.html      the page
css/style.css   all of the styling and the motion
js/script.js    theme, form checking, scroll reveal, the hero animation and the glow parallax
images/me.jpg   the profile photo
demo/           the recording above, as MP4 and as GIF
```

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```
