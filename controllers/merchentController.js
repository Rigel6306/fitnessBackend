const crypto = require('crypto');
const axios = require('axios');
const md5 = require('crypto-js/md5');
const qs = require('qs'); // Required for form-encoding

const MERCHANT_ID = "4OVxzjPSEHA4JFnJo1DYrn3D4";
const MERCHANT_SECRET = '8X1FzQEMvF24fWWYum9WJG8QjwMJhilSz4DxJe06FD2R';

exports.createPayment = async (req, res) => {
    const {
    order_id, amount, first_name, last_name, email,
    phone, address, city, country
  } = req.body;

  let hashedSecret    = md5(MERCHANT_SECRET).toString().toUpperCase();
  let amountFormated  = parseFloat( amount ).toLocaleString( 'en-us', { minimumFractionDigits : 2 } ).replaceAll(',', '');
  let currency        = 'LKR';
  let hash            = md5(MERCHANT_ID + order_id + amountFormated + currency + hashedSecret).toString().toUpperCase();

  const paymentData = {
    merchant_id: MERCHANT_ID,
    return_url: 'myapp://payment?status=success',
    cancel_url: 'myapp://payment?status=cancel',
    notify_url: 'https://codementorian.com/ipn',
    order_id,
    items: 'Fitness Subscription',
    amount: amountFormated,
    currency: currency,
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
