# T-Goda – Travel Booking Website

Next.js 14 + TypeScript + Tailwind CSS — pixel-perfect from Figma (KU Competition Web2026)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | หน้า |
|-------|------|
| `/` | Home — Hero, Trending Destinations, Summer Banner, Newsletter |
| `/search` | Search Results — Filters, Flash Deals, Hotel Cards, Pagination |
| `/hotels/[id]` | Hotel Detail — Photos, Overview, Room Table, Reviews |

## Stack

- **Next.js 14** App Router
- **TypeScript** strict mode
- **Tailwind CSS** v3 with custom colors
- **next/image** for optimized images

## Colors (จาก Figma)

| Variable | Hex | ใช้ที่ |
|----------|-----|--------|
| `primary` | `#1A56DB` | Buttons, links, nav active, score badges |
| `crimson` | `#C0233C` | Book Now, Flash Deals, urgent text |
| `star` | `#F59E0B` | Star ratings |

## Project Structure

```
t-goda/
├── app/
│   ├── layout.tsx          # Root layout + Navbar + Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Tailwind base + Poppins font
│   ├── search/
│   │   └── page.tsx        # Search Results page
│   └── hotels/[id]/
│       └── page.tsx        # Hotel Detail page
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── home/               # Hero, SearchBar, FeatureCards, TrendingDestinations, SummerBanner, Newsletter
│   ├── search/             # SearchHeader, FiltersSidebar, FlashDeals, HotelCard, Pagination
│   ├── hotel/              # PhotoGrid, ScoreCard, RoomTable, ReviewsSection
│   └── ui/                 # StarRating, Badge, Countdown
├── data/
│   └── mock.ts             # Mock data (hotels, rooms, reviews, destinations)
└── types/
    └── index.ts            # TypeScript interfaces
```
