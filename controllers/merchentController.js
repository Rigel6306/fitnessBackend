const crypto = require('crypto');
const axios = require('axios');
const md5 = require('crypto-js/md5');
const qs = require('qs'); // Required for form-encoding

const MERCHANT_ID = "1231840";
const MERCHANT_SECRET = 'MTEyMTQ1MDQyNDg1MTQ4MjgxNTEzNTI1NDA4NDgyNTc5NDg5Mzg4';

exports.createPayment = async (req, res) => {
    const {
    order_id, amount, first_name, last_name, email,
    phone, address, city, country
  } = req.body;

  const hashedSecret = md5(MERCHANT_SECRET).toString().toUpperCase();
  const amountFormatted = parseFloat(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    useGrouping: false
  });

  const rawString = MERCHANT_ID + order_id + amountFormatted + 'LKR' + hashedSecret;
  const hash = md5(rawString).toString().toUpperCase();

  const paymentData = {
    merchant_id: MERCHANT_ID,
    return_url: 'myapp://payment?status=success',
    cancel_url: 'myapp://payment?status=cancel',
    notify_url: 'https://codementorian.com/ipn',
    order_id,
    items: 'Fitness Subscription',
    amount: amountFormatted,
    currency: 'LKR',
    first_name,
    last_name,
    email,
    phone,
    address,
    city,
    country,
    hash
  };

  res.json({ paymentData });
};

exports.paymentReturn = (req, res) => {
  res.send("✅ Payment Completed Successfully");
};

exports.paymentCancel = (req, res) => {
  res.send("❌ Payment Was Cancelled. Please Try Again");
};

exports.paymentIPN = (req, res) => {
   const {
    merchant_id, order_id, payhere_amount, payhere_currency,
    status_code, md5sig
  } = req.body;

  const localMd5 = md5(
    merchant_id +
    order_id +
    payhere_amount +
    payhere_currency +
    status_code +
    md5(MERCHANT_SECRET).toString().toUpperCase()
  ).toString().toUpperCase();

  if (localMd5 === md5sig && status_code === '2') {
    console.log(`✅ Payment verified for order ${order_id}`);
    // Update DB or trigger webhook here
  } else {
    console.log(`❌ IPN verification failed for order ${order_id}`);
  }

  res.sendStatus(200);
};
