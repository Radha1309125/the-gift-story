# The Gift Story

Pink Pinterest-style gift hamper storefront with product cards, cart, custom hamper builder, WhatsApp ordering and a Razorpay backend starter.

## Run locally
1. Install Node.js.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and add your Razorpay test keys.
4. Edit `public/app.js` and replace `91YOURNUMBER` with your WhatsApp number including country code.
5. Run `npm start` and open `http://localhost:3000`.

## Important before accepting real payments
- Create/verify your Razorpay merchant account and use test keys first.
- Keep `RAZORPAY_KEY_SECRET` only in `.env` on the server. Never expose it in frontend code.
- The sample backend verifies the Razorpay signature, but it is a starter only. For production, calculate product prices on the server from a trusted catalogue, persist orders, add rate limiting, validate inputs, configure HTTPS, and use Razorpay webhooks for payment status.
- The displayed gift prices are the sample prices supplied for the poster. Confirm stock, delivery and final pricing before launch.
- Product photos are illustrative stock photography from Unsplash and can be replaced with your own actual product photos.
