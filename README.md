# Hotel del Luna

**Guest website · open dusk till dawn** — the public site of a hotel that only opens at night, where guests find a cabin, book their nights, check in online, keep their receipts and write to the front desk, in a day and a night theme lit by the moon.

**Live site:** [hoteldelluna.vivianaein.dev](https://hoteldelluna.vivianaein.dev). Create an account with your email or Google to reserve a cabin. Bookings arrive at the hotel's staff console, [hoteldelluna-console.vivianaein.dev](https://hoteldelluna-console.vivianaein.dev).

![Hotel del Luna — Where the night comes to rest.](app/opengraph-image.jpg)

## Table of contents

- [How I built it](#how-i-built-it)
- [Screenshots](#screenshots)
- [Performance and SEO](#performance-and-seo)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [License](#license)

## How I built it

I started from a small cabin booking website in Next.js: a list of cabins, a cabin page with a date picker, and a guest area with a profile and a list of reservations, all reading from Supabase.

Then I gave it the same identity as the hotel's staff console. It is named after *Hotel del Luna*, the Korean drama about a hotel that only opens its doors after dark, with the half-moon logo and the ivory, midnight steel and moonlight brass of the console, so the two read as one hotel.

After that I turned it into a website a real guest could use:

1. **One scene, day and night:** the home page opens on a glass cabin by a lake. Switching between the day and night themes keeps the same cabin, lake, trees and mountains, and only the light changes, from a blue sky with a rainbow to a moon and green aurora with the windows lit.
2. **Finding a free cabin:** a search in the header and on the home page takes dates and a number of guests and shows only the cabins that are free for those nights.
3. **Booking properly:** each cabin page has a two-month calendar with taken nights struck through, a guest count, breakfast, a note for the front desk and a live price. Reservations are written by database functions that check the hotel's house rules, never directly from the browser.
4. **A guest area worth coming back to:** the next stay at a glance, reservations with a timeline, a printable receipt, an event to add to your calendar, edits and cancellations before arrival, online check-in in the week before you come, saved cabins and reviews after a stay.
5. **Accounts done properly:** sign up with an email or Google, reset a forgotten password, change your password and close your account, with error messages that never reveal which emails have an account.
6. **Talking to the front desk:** messages from the contact form land in the console's inbox, and reviews wait there until staff approve them for the website.
7. **Polish:** a drawing for every empty and error state, a designed 404 page, a title and share image for every page, a sitemap, and a layout that works from phones to wide screens.

The website shares its database with the staff console, [hoteldelluna-console.vivianaein.dev](https://hoteldelluna-console.vivianaein.dev) ([source](https://github.com/naked-vivi/the-wild-oasis)), where the front desk runs bookings, check-in, reviews and messages.

## Screenshots

| Home (night) | Home (day) |
| --- | --- |
| ![Home page at night with the cabin under a moon and green aurora](docs/screenshots/home-night.png) | ![The same home page by day with a blue sky and a rainbow](docs/screenshots/home-day.png) |

| Cabins free for your dates (night) | Cabin page |
| --- | --- |
| ![Search results for four nights and two guests with cabin cards](docs/screenshots/cabin-search.png) | ![Cabin 003 with its rate, a save button and a photo carousel](docs/screenshots/cabin.png) |

| Choose your nights (night) | About the house |
| --- | --- |
| ![Two-month booking calendar with guests, breakfast, a note and the price](docs/screenshots/choose-nights.png) | ![About page with the heading A hotel that wakes at dusk](docs/screenshots/about.png) |

| Write to the front desk (night) | Sign in (night) |
| --- | --- |
| ![Contact form with name, email, topic and message beside the front desk details](docs/screenshots/contact.png) | ![Sign in page with email, password and Continue with Google](docs/screenshots/sign-in.png) |

| Forgot password (night) | Page not found (night) |
| --- | --- |
| ![Forgot password page beside a lantern-lit path](docs/screenshots/forgot-password.png) | ![404 page that reads This room does not exist](docs/screenshots/not-found.png) |

## Performance and SEO

Measured with [Lighthouse](https://developer.chrome.com/docs/lighthouse) on the live site in December 2026: 100 for accessibility, best practices and SEO on both phones and desktop, 98 for performance on desktop and 90 or more on mobile across five runs.

| Mobile | Desktop |
| --- | --- |
| ![Lighthouse on mobile: 91 performance, 100 accessibility, 100 best practices, 100 SEO](docs/screenshots/lighthouse-mobile.png) | ![Lighthouse on desktop: 98 performance, 100 accessibility, 100 best practices, 100 SEO](docs/screenshots/lighthouse-desktop.png) |

- Every public page has its own title, description and canonical link, with a share image for link previews, a sitemap and robots rules
- Pages render on the server, the hero photo is preloaded first, Cloudflare Images serves each photo at the size the screen needs, and a full-height loader keeps the layout from shifting while content streams in

## Features

**Finding a cabin**
- A home page with the cabins, the grounds, the evening at the hotel, numbers about the house, guest reviews and common questions
- A search in the header and on the home page for dates and guests, saved in the URL so a search can be shared
- Cabin results that show only the cabins free for your dates and big enough for your party
- Cabin cards with a photo carousel, the nightly rate, any discount, and a heart to save the cabin

**Cabin pages**
- Photos, the cabin number, the rate, and whether the hotel is taking reservations
- A closer look at how many it sleeps, the beds and the size, plus its comforts and published reviews
- A booking panel with a two-month calendar where taken nights are struck through, a guest count, breakfast, a note for the front desk and a live price
- Dates and guests from a search fill the booking panel in for you

**Your stays**
- A guest area with your next stay, the number of upcoming stays, nights booked and past stays
- Reservations with view, edit, cancel, check in online, add to calendar and review actions
- A reservation page with a stay timeline from booking to checkout and a printable one-page receipt
- A confirmation page after booking, with an `.ics` file for your calendar
- Change your dates, guests, breakfast or note, or cancel, before the day you arrive
- Online check-in in the seven days before arrival, with your arrival time and travel details
- Saved cabins in one place
- A moon rating and a few words after a stay, published once the front desk approves it

**Your account**
- Sign up and sign in with an email and password or with Google
- Forgot password and a reset page, with messages that never reveal which emails have an account
- A profile with your name, where you're from and your ID or passport number for check-in
- Change your password, or close your account: your sign-in, saved cabins and details go, and past stays stay in the hotel's records

**The front desk**
- A contact form with a topic and, when you're signed in, the stay it's about
- Messages land in the staff console's inbox, with a limit on how many can be sent in a row
- Common questions answered on the home page, one click from the contact page

**Experience**
- Day and night themes, with night as the default
- A drawing for every empty and error state, and a designed 404 page
- Notifications for every action, loading states and a button back to the top
- A title, description and share image for every page, plus a sitemap and robots rules
- Lighthouse scores of 100 for accessibility, best practices and SEO
- A layout that works from phones to wide screens

## Tech stack

- [Next.js](https://nextjs.org) 16 with the App Router, React 19 and TypeScript
- [Auth.js](https://authjs.dev) for sign-in with an email or Google, with every guest a real Supabase user
- [Supabase](https://supabase.com): Postgres with row-level security, auth, storage and database functions for every booking change
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com) with [shadcn/ui](https://ui.shadcn.com) on [Radix UI](https://www.radix-ui.com)
- [Zod](https://zod.dev) for form and search validation
- [React DayPicker](https://daypicker.dev), [Sonner](https://sonner.emilkowal.ski) and [date-fns](https://date-fns.org)
- Hosted on [Cloudflare Workers](https://workers.cloudflare.com) with [OpenNext](https://opennext.js.org/cloudflare)

## Project structure

```text
app/
  (auth)/              Sign in, sign up, forgot and reset password
  (main)/              Home, cabins, cabin pages, about and contact
    (site)/account/    Guest area: reservations, receipt, check-in, saved cabins and profile
  api/auth/            Auth.js route
  _components/
    about/             About page sections
    account/           Guest area, reservation page, receipt, check-in and settings
    auth/              Sign-in, sign-up and password forms
    cabin/             Cabin page, facts, reviews and the booking panel
    contact/           Contact form and front desk details
    landing/           Home page sections
    saved/             Saved cabins
    search/            Date and guest search
    icons/             Hand-drawn SVG icons
    ui/                shadcn/ui building blocks
  _data/               Copy for the home and about pages, and countries
  _hooks/              Data hooks, grouped by area
  _lib/                Auth, Supabase client, data service, server actions, constants, helpers and schemas
  _styles/             Global styles and theme colors
  _types/              Shared TypeScript types
  opengraph-image.jpg  Link-preview image
  robots.ts, sitemap.ts
proxy.ts               Keeps the sign-in session fresh on every page
wrangler.jsonc         Cloudflare Workers settings and bindings
open-next.config.ts    OpenNext settings for Cloudflare
public/images/         Photos for the home and about pages
docs/screenshots/      Screenshots for this README
```

## Getting started

```bash
git clone git@github.com:naked-vivi/hotel-del-luna.git
cd hotel-del-luna
npm install
cp .env.example .env.local
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run prod` | Build, then serve the production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Build for Cloudflare and run it locally in the Workers runtime |
| `npm run deploy` | Build for Cloudflare and deploy with Wrangler |

### Environment variables

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The project's public anon key |
| `NEXT_PUBLIC_SITE_URL` | The site's own address, used for links and share images |
| `AUTH_SECRET` | A long random string that Auth.js uses to sign sessions |
| `AUTH_GOOGLE_ID` | The Google OAuth client ID for Continue with Google |
| `AUTH_GOOGLE_SECRET` | The Google OAuth client secret |

Only the public anon key belongs here. What each guest can read and change is decided by row-level security and database functions in Supabase.

### Database

The website runs on the same Supabase project as the staff console. The SQL for it lives in the console's repository: the scripts in [`supabase/migrations`](https://github.com/naked-vivi/the-wild-oasis/tree/main/supabase/migrations) add the roles, the house rules, the booking functions, reviews, messages, saved cabins and online check-in, and its [`supabase/README.md`](https://github.com/naked-vivi/the-wild-oasis/blob/main/supabase/README.md) walks through running them in order.

In Supabase, also add `http://localhost:3000/**` and your production address to the allowed redirect URLs, so the links in sign-up and password reset emails come back to the site, and add your Google client ID to the Google provider.

## Deployment

The site runs on [Cloudflare Workers](https://workers.cloudflare.com) through the [OpenNext](https://opennext.js.org/cloudflare) adapter, with every push to `main` built and deployed by Workers Builds:

- **Build command:** `npx opennextjs-cloudflare build`
- **Deploy command:** `npx opennextjs-cloudflare deploy`
- **Environment variables:** add the variables above as build variables, since `NEXT_PUBLIC_` values are baked in at build time, and add `AUTH_SECRET`, `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` as runtime secrets so later deploys keep them

Pages are rendered on each visit, so changes made in the staff console show up straight away. Photos are resized by Cloudflare Images through the `IMAGES` binding in [`wrangler.jsonc`](wrangler.jsonc). To try the Workers build locally, run `npm run preview`.

## License

Released under the [MIT License](LICENSE).
