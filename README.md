# The Farm by Gharelu.Bake — Website

This is your storefront, ready to deploy for free.

## Deploy in 5 minutes (Vercel)

1. Go to https://vercel.com and sign up (free — GitHub login is easiest).
2. Go to https://github.com/new and create a new repository (e.g. `the-farm-store`).
3. Upload all the files in this folder to that GitHub repo. Easiest way:
   - On the new repo page, click "uploading an existing file"
   - Drag in every file and folder from this project (keep the folder structure: `src/`, `index.html`, `package.json`, etc.)
   - Commit the files
4. Go back to vercel.com, click "Add New Project", and import the GitHub repo you just created.
5. Vercel will detect it's a Vite project automatically. Click **Deploy**.
6. In about a minute, you'll get a live link like:
   `https://the-farm-store.vercel.app`

That's your website. Share that link with anyone.

## Alternative: Netlify

Same idea — go to https://netlify.com, connect the same GitHub repo, and it auto-deploys.
You'll get a link like `https://the-farm-store.netlify.app`.

## If the first deploy fails

Click into the failed deployment's build log on Vercel/Netlify and look for the error
near the top in red — usually a missing file or a typo. You can paste that error back
to Claude to get it fixed.

## Updating products or prices later

All product info lives in `src/App.jsx` near the top, in a list called `PRODUCTS`.
Each product looks like this:

```js
{
  id: "p1",
  name: "A2 Desi Cow Ghee",
  category: "Ghee",
  price: 1100,        // set to null if price isn't decided yet
  unit: "500 ml",
  tag: "A2 Bilona",
  blurb: "Hand-churned from A2 cow milk, slow and traditional.",
  color: "#E8DFC9",
}
```

Edit the `price` field, add new products by copying this pattern, then commit the change
to GitHub — Vercel/Netlify will automatically redeploy with the update.

## What's NOT live yet

Checkout collects name, phone, and address, but does not charge any payment.
That requires a Razorpay merchant account and a small backend — a separate step
once you're ready to accept real online payments.
