// Secure Razorpay backend starter. Never put secret keys in browser JavaScript.
require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;
const razorpay = keyId && keySecret ? new Razorpay({key_id:keyId,key_secret:keySecret}) : null;

app.post("/api/create-order", async (req,res) => {
  try {
    if (!razorpay) return res.status(503).json({error:"Razorpay is not configured"});
    const {amount,customer,items} = req.body;
    if (!Number.isInteger(amount) || amount < 1 || !customer?.name || !customer?.phone || !customer?.address || !Array.isArray(items) || !items.length) {
      return res.status(400).json({error:"Invalid order details"});
    }
    // Production: calculate prices from a server-side product catalogue, not client values.
    const order = await razorpay.orders.create({amount:amount*100,currency:"INR",receipt:"tgs_"+Date.now(),notes:{customer_name:customer.name,phone:customer.phone}});
    res.json({keyId,orderId:order.id,amount:order.amount});
  } catch(e) { console.error(e); res.status(500).json({error:"Could not create payment order"}); }
});

app.post("/api/verify-payment", (req,res) => {
  try {
    if (!keySecret) return res.status(503).json({error:"Razorpay is not configured"});
    const {razorpay_order_id,razorpay_payment_id,razorpay_signature} = req.body;
    const expected = crypto.createHmac("sha256",keySecret).update(razorpay_order_id+"|"+razorpay_payment_id).digest("hex");
    if (expected !== razorpay_signature) return res.status(400).json({error:"Payment signature mismatch"});
    // Production: save verified order to a database and fulfil only after verification.
    res.json({verified:true});
  } catch(e) { res.status(500).json({error:"Verification failed"}); }
});

const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`The Gift Story running at http://localhost:${port}`));
