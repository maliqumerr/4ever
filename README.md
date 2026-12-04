# 4Ever Miles Tour and Travel — Kashmir Tourism Platform

A modern, responsive React + Tailwind CSS + Supabase web platform built exclusively for **Jammu & Kashmir** tourism.

## Features
- **Kashmir-Only Focus**: 11+ Kashmir tour packages, 15 Jammu & Kashmir destinations, 6 Kashmir accommodation categories (including Dal & Nigeen Lake Houseboats), 11 Himalayan adventures, 9 Kashmir travel guides, Gift Cards & Offers, and a Customized Tour Planner.
- **Zero Fake Data**: No fabricated customer reviews or fake booking confirmations. Guest reviews are submitted for verification and published via the Admin Dashboard; booking actions log structured enquiries for specialist review with 1-click WhatsApp handoff.
- **Supabase Integration**: Complete PostgreSQL schema with Row Level Security (`supabase/schema.sql`), Storage bucket (`kashmir-media`), and Supabase Auth admin protection. Automatically runs in **Local Editable Preview Mode** (`localStorage`) when `.env` is not yet configured.

## Quick Start

```bash
npm install
npm run dev
```

## Connecting Supabase (Production Mode)
1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_WHATSAPP_NUMBER`.
3. Create an admin user in Supabase Authentication and insert their `user_id` and `email` into `public.admin_users`.
4. Build for production with `npm run build`.
