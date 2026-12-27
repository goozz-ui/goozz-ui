# Starters

Four Next.js App Router projects that open already looking like Goozz. One command creates the project and installs `@goozz-ui/ui`. Their names and text are sample content: replace them with yours.

The pictures are the starters as they build, in the Village palette. Every page follows the system to Lantern at night. To add Goozz UI to a project you already have, see [Installation](https://www.goozz.io/docs/installation/).

## Cozy site

![The home page of Cozy site](https://www.goozz.io/starters/cozy-site.jpg)

A small studio's website: a home page with a list of dated classes, a journal post and a contact form, in the Paper material.

Routes: `/`, `/journal`, `/visit`

```bash
npx shadcn@latest init goozz-ui/goozz-ui/cozy-site -t next -n my-project
```

Yours to fill in: handleSend in app/visit/page.tsx: send the message to your own endpoint.

## Cozy app

![The home page of Cozy app](https://www.goozz.io/starters/cozy-app.jpg)

A small team tool: this week's jobs, a board you can drag or move by menu, settings and a sign-in form, in compact Plastic.

Routes: `/`, `/jobs`, `/settings`, `/sign-in`

```bash
npx shadcn@latest init goozz-ui/goozz-ui/cozy-app -t next -n my-project
```

Yours to fill in: onMove, handleSave and handleSignIn: keep the order and the settings, and call your auth provider.

## Cozy shop

![The home page of Cozy shop](https://www.goozz.io/starters/cozy-shop.jpg)

A small shop: a shelf of jars, a basket with a shipping rule and a delivery page, in the Paper material.

Routes: `/`, `/basket`, `/delivery`

```bash
npx shadcn@latest init goozz-ui/goozz-ui/cozy-shop -t next -n my-project
```

Yours to fill in: handleCheckout in app/basket/page.tsx starts your payment provider; the basket in components/basket.tsx is in memory only.

## Cozy booking

![The home page of Cozy booking](https://www.goozz.io/starters/cozy-booking.jpg)

A small workshop's booking site: services and prices, a calendar with time slots and a find-us page, in the Paper material.

Routes: `/`, `/book`, `/visit`

```bash
npx shadcn@latest init goozz-ui/goozz-ui/cozy-booking -t next -n my-project
```

Yours to fill in: submitBooking and slotsFor in app/book/page.tsx: send the request, and read taken times from your calendar.

Docs: https://www.goozz.io/docs/starters/
