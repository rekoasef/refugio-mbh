# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 + React 19 + Tailwind 4 + Motion, same as TiendaRopa and TiendaTortas (user's choice, 2026-12-10).

## Users

- **Primary reader of this proposal:** Santiago, host of Refugio MBH (Airbnb Superhost). The page is a proposal from Renzo, a past guest, for the cabin's own website.
- **End visitors:** couples, friends and small families (up to 4 people, plus up to 3 pets) from Buenos Aires (CABA, ~2 h) and Rosario (~1 h) looking for a private weekend in nature.

## Product Purpose

A landing page for Refugio MBH that makes a weekend there desirable and gets the visitor to check dates and book. Booking happens on Airbnb; the page deep-links to the listing with the chosen dates and guests.

## Positioning

A hand-built cabin of reclaimed wood on a private hectare of eucalyptus, 200 m on foot from the Paraná river, with its own pool, quincho, fire pits and gym. Everything on the land is for the guests alone.

## Operating Context

Visitors plan on the phone, often from a link shared in a chat, comparing with other Airbnbs. They need: what the place is, what is included, how to get there, whether pets fit, and the dates/price (price lives on Airbnb).

## Capabilities and Constraints

- Facts from the Airbnb listing (fetched 2026-12-10): entire cabin, ~60 m² + large gallery, 1 private hectare; 4 guests, 2 bedrooms (queen; small room with 2 singles, no closet, best for kids), 3 beds, 1.5 baths on Airbnb; the site says 1 bath in the house, the other is in the quincho (Santiago, 2026-12-28).
- Pool among eucalyptus with a shallow wet deck ("playita húmeda"); quincho with bathroom and sound; fire pits; full gym; split AC; salamander wood stove; Starlink wifi (276 Mbps); well water, potable, with softener; washing machine; free parking.
- Pets welcome, up to 3. Crib, high chair and baby bath on request.
- Kitchen equipped for 4; coffee, tea, sugar, salt, oil provided; guests bring their food.
- Paraná river ~200 m on foot, free access. Posada/restaurant of the gated community ~200 m (seasonal).
- Inside Estrella Federal, a gated community with guards (client, 2026-12-28).
- Firewood: two wheelbarrows included all year, for the grill and the fire pit.
- Access: 2 h to 2 h 30 from CABA, ~1 h from Rosario; last 5 km dirt road, hard in heavy rain. Location: El Paraíso, Partido de Ramallo, Buenos Aires.
- Rural honesty: mosquitoes in summer, no pool towels, biodigesters (no paper in toilets).
- Undecided: price (not shown; lives on Airbnb), check-in/out times, contact channel other than Airbnb messaging.

## Brand Commitments

- Name: Refugio MBH. Signs on the property read "MBH" and "REFUGIO".
- Visual references provided by the user (binding look): dark forest-green ground, warm serif display, cream panels, warm amber light, and a hand-drawn meandering line connecting sections (references 1–4 in the 2026-12-10 request).
- Voice: Rioplatense Spanish, always "ustedes" (never vos), and "nosotros" for the hosts; warm and plain.

## Evidence on Hand

- 59 listing photos (Airbnb), originals in `raw/`, optimized in `public/img/`.
- 4 drone videos by Renzo (2026-12-10), optimized in `public/video/`.
- Listing description: long stays include pool and garden maintenance, scheduled with the guest.
- Rating: 5.0 from 7 reviews (2026-12-28; value 4.9, the rest 5.0), "Favorito entre huéspedes", top 10% of listings. Host: Santiago, Superhost, 4 years hosting, 100% response rate, replies within an hour.
- Review excerpts in `lib/refugio.ts` are real, from the listing: do not invent others. No price: do not invent one.

## Product Principles

1. Show the place, don't describe it: real photos and drone footage carry the page.
2. Every fact is from the listing; nothing invented.
3. Tell the rural truths up front (dirt road, mosquitoes) so the right guests book.
4. The booking action is always one tap away.
