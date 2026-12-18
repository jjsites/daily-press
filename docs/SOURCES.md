# Sources

Scraped 2026-12-18. Every image below was downloaded into the repo. Nothing is hotlinked.

Images were fetched through the cafe's own image endpoint (`https://dailypresscafe.com/_next/image?url=<original>&w=<width>&q=85`), which re-encodes them as WebP. The original URL is listed.

Menu photos credit (from the cafe's about page): photos by saba productions.

## Text and facts

| Fact | Source |
| --- | --- |
| Address, phone, email, hours, Instagram handle | https://dailypresscafe.com/ and https://dailypresscafe.com/about |
| Full menu, prices, descriptions, sold out frappes, drink modifiers and their prices (milk, ice, sweetness, extras, boosters) | https://dailypresscafe.com/order (the page's embedded menu data) |
| Name story, "photos by saba productions", opened 2026 | https://dailypresscafe.com/about |
| Curbside news (launches Mon Dec 21), "we're open" post | https://dailypresscafe.com/news |
| Press pass points (25 to start, 50/100/150 tiers, birthday drink) | https://dailypresscafe.com/ and https://dailypresscafe.com/app |
| Curbside spot on W Village Dr behind the back entrance, app coming soon | https://dailypresscafe.com/app |
| Catering flow | https://dailypresscafe.com/catering |
| Design inspiration: color-per-drink carousel hero, giant word behind the cup, flying ingredients, "make it yours" panel, flavor thumbnails with drag to explore, color menu cards, giant word marquee | https://www.instagram.com/reel/DgQE5V6t-Cs/ (video studied frame by frame, nothing from it is used on the site) |

## Images

### Drink renders (`public/images/drinks/`)

The six hero drinks are AI-styled renders built from the cafe's own product photos, so the cup, logo and drink layers match what they actually serve:

1. The cafe's product photo for each drink (URLs below) was used as the reference image.
2. Rendered with OpenAI gpt-image-2.5 (through ElevenLabs) on a solid backdrop with that drink's ingredients in mid-air, 4 variations each, best one picked.
3. Upscaled 2x with Topaz Image Upscale v2 to 2560x1440.
4. Cup and ingredients separated with rembg (isnet-general-use) into `*-cut-*.webp`; the cup area inpainted (OpenCV Telea) into a backdrop plate `*-plate-*.webp`.
5. `*-card-cut.webp` and `*-thumb.webp` are crops of the same files. Page background colors are sampled from each render's edges.

These are marketing renders, not photos of a specific cup. They should be approved by the cafe before going live on their domain.

| Drink | Reference photo |
| --- | --- |
| Strawberry Matcha (`strawberry-matcha-*`) | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/2u7tIehABDXS-rdaTB275gjgjzkrZaDFqsdgpIIwrui.webp |
| Caramel Macchiato (`caramel-macchiato-*`) | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/jVYLijc4MAeO-TrZdnykbNp6Bd0UiwAD0FWlAIqI7wb.webp |
| Ube Latte (`ube-latte-*`) | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/XizkIXHUsoBO-U0g3ZheKtLZcQGB9l9QmbVhUmeLqUl.webp |
| Mango Dragonfruit (`mango-dragonfruit-*`) | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/Xh-ErNKvW1m_-v8vTkAI4zVFEmSE0AenDY0gcJA1Ffy.webp |
| Peach Sunrise (`peach-sunrise-*`) | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/yuaHYCS7JTTC-9ZzQw3EHy6BmNm30fkeQemDEigf3V1.webp |
| Banana Bread Latte (`banana-bread-latte-*`) | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/jdZqwc0iqU10-fioccLhMZBdqNyub932lGFQXocWKDH.webp |

### Menu photos (`public/images/menu/`)

Photos by Saba Productions, downloaded from the cafe's image endpoint. `*-sm.webp` are 420px versions made locally.

| Local file | Original URL |
| --- | --- |
| `public/images/menu/americano.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/2htskHQLEhsD-UPufcjc276rRkoIHh6jwkWyAU1kL7W.webp |
| `public/images/menu/cold-brew.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/JbNHVk3Kaxkj-pSYeoJc73ziAgxj3nxuPZ9qPn0p0kb.webp |
| `public/images/menu/mocha-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/egzA8c-magE9-vHtbO0wdTvIe2uHa9bu4ScMrhA0PxL.webp |
| `public/images/menu/tiramisu-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/Udcft3QaMqJI-OKz82ofrDXlKskDCXWN1fZmrTO4oBn.webp |
| `public/images/menu/caramel-macchiato.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/jVYLijc4MAeO-TrZdnykbNp6Bd0UiwAD0FWlAIqI7wb.webp |
| `public/images/menu/white-mocha-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/1zkCH4Hw1nh7-UgVNR8bdAc67VjETAseR9kir7Cdaop.webp |
| `public/images/menu/salted-date-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/Wi4bQK5rS3E4-CYzlePbqeegWmHXOXNuYOvOZdk9jge.webp |
| `public/images/menu/banana-bread-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/jdZqwc0iqU10-fioccLhMZBdqNyub932lGFQXocWKDH.webp |
| `public/images/menu/cookie-butter-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/QkNgdhJS4Ved-QGbO2qHpuuCNbLi6nTtEYfZtiZlA5F.webp |
| `public/images/menu/the-daily-press-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/dnMR0pb8ColU-K0mDHDvN9RWKYTtVF7KRUSjt8PR1dJ.webp |
| `public/images/menu/brown-sugar-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/JJ85s45ha0NN-h53F3v7TH3sWybmk7x0HrYi1RWyvdQ.webp |
| `public/images/menu/ube-latte.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/XizkIXHUsoBO-U0g3ZheKtLZcQGB9l9QmbVhUmeLqUl.webp |
| `public/images/menu/banana-bread-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/grGYpf6aRbk0-TGoWEidWnw5E7xMIkbhbS3GO3QT4ql.webp |
| `public/images/menu/cookie-butter-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/POLXFkynAXgb-pSMpKlvpJWDOWCF2rq5TLz7wwevy0v.webp |
| `public/images/menu/salted-date-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/BQSdvJclF_l8-Gh1pHpGpfd6atzt3uEZfvnTJBcHZ7j.webp |
| `public/images/menu/strawberry-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/2u7tIehABDXS-rdaTB275gjgjzkrZaDFqsdgpIIwrui.webp |
| `public/images/menu/ube-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/X2tjMGgv-IjW-VPnqimH6LULBBGUjCvoFctkCxiAPOw.webp |
| `public/images/menu/the-daily-press-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/akGp8LfEjlfO-EYa8L25W5vD6Tdvywdyd1YLaAcyNMm.webp |
| `public/images/menu/classic-matcha.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/LKNvOYD19rgU-b7AKI7SSJSPpoEkbTzpv7ttUY8g9tq.webp |
| `public/images/menu/mango-dragonfruit.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/Xh-ErNKvW1m_-v8vTkAI4zVFEmSE0AenDY0gcJA1Ffy.webp |
| `public/images/menu/peach-sunrise.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/yuaHYCS7JTTC-9ZzQw3EHy6BmNm30fkeQemDEigf3V1.webp |
| `public/images/menu/strawberry-acai.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/Lchh70jvtzhT-9n3dOgfwNMPMz3BnXIxa0HAoyRXo7g.webp |
| `public/images/menu/mint-lemonade.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/BKW0wyn3dORR-rWkaMSNL6ZqWaVfkswJtKLNvTPhlwA.webp |
| `public/images/menu/oreo-frappe.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/l4m3sqgTQlVT-8IBWP5LuXZ0U0xqu759ub3ueTOdrvi.webp |
| `public/images/menu/caramel-frappe.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/OQ9Q1uLwe982-yM7J0lUXDPDkd5QMZ5F5Fm9IbkWM1h.webp |
| `public/images/menu/mocha-frappe.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/CnaDAvsagfcW-YGGtuWY2Z1GzH2T47RqTl95VLhOcGT.webp |
| `public/images/menu/build-your-own-egg-sandwich.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/rr9tgsuS6Jbc-SozojEhZMYEWddIq80jOpTCfcTMkUE.webp |
| `public/images/menu/spicy-avo.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/HskmPeL8XvmQ-LVDj54AdrlLMMxifamQDI04Esyjs5y.webp |
| `public/images/menu/cornacado.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/izB-XNvvC64U-VrA9M4yPSEj2Z3Fh4oByiaxTiuOcGl.webp |
| `public/images/menu/the-daily-levant.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/Xv1_XTKmwP5l-vD9FuBZw4Xa3XjitAphWEG5CvjeY8N.webp |
| `public/images/menu/the-headliner.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/SQSlOMMMvdph-f1fKszG1279WFuebRwtBdBHSQ3H16a.webp |
| `public/images/menu/the-caprese-chronicle.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/rIsz8PoApr-m-k6DRffliNfVSEqn5Q384YaltZsNU19.webp |
| `public/images/menu/the-daily-catch.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/srfiAsKS03IA-6FmQDaYFHTtSD6QDaDDQArvkX6IMzc.webp |
| `public/images/menu/the-italian-edition.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/ZpVcZVaYNSB8-CVYXK3L7NuaRUTTM1QIFIHfHCRTw3f.webp |
| `public/images/menu/brioche-french-toast-sticks.webp` | https://ycqjy9bnmnuywowo.public.blob.vercel-storage.com/menu/YAmOISonuI9--wrs2viORM3RasMZgBYRzOj9AVf3Bq8.webp |

### Brand (`public/images/brand/`)

| Local file | Original URL |
| --- | --- |
| `public/images/brand/logo-badge-144.webp` | https://dailypresscafe.com/brand/badge.png (resized) |
| `public/images/brand/logo-square.png` | https://dailypresscafe.com/icon.png (favicon and share image source) |
| `public/images/brand/latte-lineup.jpg` | https://dailypresscafe.com/photos/og-home.jpg |
