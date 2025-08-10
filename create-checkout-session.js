// /server/vercel/api/create-checkout-session.js
// Vercel Serverless Function — Stripe Checkout session creator
import Stripe from 'stripe';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }
  try {
    const { lineItems } = req.body || {};
    if (!Array.isArray(lineItems) || !lineItems.length){
      res.status(400).send('Missing line items');
      return;
    }
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.SUCCESS_URL || 'https://example.com'}/?success=true`,
      cancel_url: `${process.env.CANCEL_URL || 'https://example.com'}/cart.html`,
      currency: 'eur',
    });
    res.status(200).json({ url: session.url });
  } catch (err) {
    res.status(500).send(err.message);
  }
}
