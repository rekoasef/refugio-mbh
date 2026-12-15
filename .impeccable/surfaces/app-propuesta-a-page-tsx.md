---
version: 1
slug: "app-propuesta-a-page-tsx"
primary_target: "app/propuesta-a/page.tsx"
related_targets: []
---

# Surface: Propuesta A, Folleto de turismo (app/propuesta-a/page.tsx)

Mode: Persuade. One of three directions shown to Santiago (host) to choose before closing the site. Audience and facts as PRODUCT.md. Action: dates + guests → Airbnb, or the same query → WhatsApp (+54 9 11 6808-6819). Photos live in lib/refugio.ts slots; new shoot comes later.

## Direction contract

THESIS: The site is a printed tourism brochure of the Litoral, a tríptico you unfold: cover, inside spread, back panel with the route map and the tear-off reservation coupon. Refuses the hero + amenity grid + reviews carousel template and the dark-lodge mood of the demo.

OWN-WORLD: Two flat spot inks plus paper. Ink green "río" #0c4a3c and ink orange "sol" #ec5f24 on pale litoral paper #e9ece4; overprint (multiply) makes a dark brown where they meet; halftone dot tints for secondary fields. Caprasimo (Cooper-style soft display) for headlines, Archivo (wdth axis, condensed for labels) for text. Pictograms: the brochure's own authored set (components/folleto/pictos.tsx): solid chunky shapes on a 48 grid with 4.5 rounded strokes where a line is needed, set inside solid ink discs and taking the disc's ink, photos in full color inside printed frames with a white paper border, fold creases between panels, dashed coupon border with scissors.

STORY: Cover sells the cabin by the Paraná; inside spread shows the house and the hectárea with pictograms; "Un día" as a strip of perforated stamps named by time of day; a night panel printed in rio ink (added at the fix round, keeps the demo's best photos in the brochure's own inks); route map CABA/Rosario → El Paraíso with the 5 km dirt stretch; honest notes as the brochure's fine print; host and 5,0; the coupon books.

FIRST VIEWPORT: Desktop: a three-panel cover. Left 2/3: orange panel with H1 in Caprasimo, green ink printed in multiply so it overprints, "Una casita de madera a 200 metros del Paraná" over-printing a full-color framed photo of the house at night; right 1/3: green panel = the reservation coupon (dates, guests, pets, "Ver precio en Airbnb" + "Consultar por WhatsApp"). Top strip: wordmark, links. Phone: H1, cover photo with the overprinted stamp, coupon directly below (blurb dropped on phones so the dates arrive sooner). Text on orange is dark ink: paper on sol measures 2.8:1.

SIGNATURE: the tríptico unfolds: on scroll the inside spread's panels rotate open from the fold (perspective, rotateY) once; route line on the map draws with scroll. Motion grammar: print-registration snaps, expo-out, nothing floats.

FORM: Folleto de turismo del litoral, grounded candidate 4 of 7 (assigned by the roll); seed:463b853af3e4fa3b.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- Price and check-in/out times live on Airbnb.
- DESIGN.md is rewritten only for the direction Santiago picks.
