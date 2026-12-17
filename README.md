# Basheer Ahamed & Sumaiya Banu — Nikah Invitation

A responsive Next.js wedding invitation website, ready to deploy to Vercel.

## Included
- Pastel romantic invitation design
- Live countdown to 03 January 2027 (India time)
- Venue details and Google Maps directions
- RSVP form (accept / decline, guest count, optional phone and message)
- No background music
- Responsive mobile layout and social sharing metadata

## Run locally
1. Install Node.js 18.17+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the Supabase values (see below).
4. Run `npm run dev` and open http://localhost:3000.

## Enable RSVP submissions
The RSVP endpoint stores responses in Supabase.

1. Create a project at https://supabase.com.
2. In the Supabase SQL Editor, run `supabase/schema.sql`.
3. Open Project Settings → API and copy the Project URL and `service_role` key.
4. Add these environment variables to `.env.local` locally and to Vercel → Project → Settings → Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Redeploy after adding the variables.

**Security:** `SUPABASE_SERVICE_ROLE_KEY` is a secret. Never prefix it with `NEXT_PUBLIC_` or place it in client-side code. The API validates incoming fields and inserts server-side.

If RSVP is not configured, the form displays a friendly setup message instead of pretending a response was saved.

## Deploy to Vercel
1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com/new and import the repository.
3. Keep the framework preset as Next.js.
4. Add the two Supabase environment variables.
5. Click Deploy. Vercel will provide the public invitation URL.

## Event details
- Couple: Basheer Ahamed & Sumaiya Banu
- Date: Sunday, 03 January 2027
- Venue: Taj Rayed Mahal, Ammapet, Thanjavur – 614401
- Time: Not displayed because no ceremony time was provided.

## Customizing
Edit `app/page.tsx` to update names, date, venue, or RSVP fields. Update `app/globals.css` to change colors and typography.
