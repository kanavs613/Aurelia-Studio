# AURELIA STUDIO — salon website demo

**Your Style. Your Signature.**

A portfolio demonstration by **Nexora Webworks**: a premium beauty salon and hair studio website
built with React, TypeScript, Vite and Tailwind CSS.

> AURELIA STUDIO is a fictional brand. The address, phone number, WhatsApp number, email,
> prices and testimonials are placeholder content for demonstration only.

## Commands

```bash
npm install
npm run dev      # local development
npm run build    # production build → dist/index.html (single self-contained file)
npm run preview  # preview the production build
```

## Pages

| Route         | Page                                                              |
| ------------- | ----------------------------------------------------------------- |
| `#/`          | Home — hero, introduction, featured services, gallery, testimonials |
| `#/about`     | About — philosophy, personal styling, experience, standards        |
| `#/services`  | Services & pricing with category filters (`?category=hair`)        |
| `#/gallery`   | Filterable gallery with a full-screen image viewer                 |
| `#/contact`   | Contact details, opening hours, enquiry form, map placeholder      |
| `#/book`      | Appointment enquiry form (`?service=hair-spa` pre-selects)         |

Hash routing is used so the single built file can be hosted anywhere without server rewrites.

## Project structure

```
src/
  App.tsx                 Route table, focus + scroll management
  index.css               Design tokens (colours, fonts, motion)
  data/                   All content: site details, services, gallery, testimonials, photos
  lib/                    Router, dates, validation, enquiry submission, WhatsApp, image URLs
  hooks/                  useForm, usePageMeta, focus trap / scroll lock
  components/
    ui/                   Button, Photo, Reveal, FilterTabs, icons, layout primitives
    layout/               Header, Footer, Logo, PageHeader
    forms/                Field components, AppointmentForm, ContactForm
    gallery/              GalleryGrid, Lightbox
    services/             Service cards
    home/ · sections/     Page sections
  pages/                  One file per page
```

## Adapting it for a real salon

1. **Business details** — edit `src/data/site.ts` (name, phone, WhatsApp number, email,
   address, map link, opening hours). Opening hours also drive the appointment time slots.
2. **Services and prices** — edit `src/data/services.ts`.
3. **Photography** — edit `src/data/photos.ts` and `src/data/gallery.ts`
   (currently Pexels stock images served through their CDN).
4. **Testimonials** — replace the fictional entries in `src/data/testimonials.ts`.

## Enquiry forms

The appointment and contact forms are **enquiry** forms, not a real-time booking engine.
The interface never states that an appointment is confirmed — the salon confirms availability
afterwards.

- **Demo mode (default):** submissions are fully validated and the loading, success and error
  states all work, but nothing is sent anywhere. The success message says so.
- **Live delivery:** set `VITE_ENQUIRY_ENDPOINT` to a URL that accepts a JSON `POST`
  (your own API, Formspree, Basin, etc.) and rebuild:

  ```bash
  VITE_ENQUIRY_ENDPOINT="https://example.com/your-form-endpoint" npm run build
  ```

- **WhatsApp:** the "Enquire on WhatsApp" button opens a `wa.me` chat pre-filled with the
  visitor's details. Update `whatsappNumber` in `src/data/site.ts` (digits only, with country code).

Validation rules live in `src/lib/validation.ts` (Indian mobile numbers, optional email,
no past dates, times within opening hours).
