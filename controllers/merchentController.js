const crypto = require('crypto');
const axios = require('axios');
const md5 = require('crypto-js/md5');
const qs = require('qs'); // Required for form-encoding

const MERCHANT_ID = "1231840";
const MERCHANT_SECRET = 'MTgwNTg4MDc3MTAxNzMyOTIyNTIzNTgwNTY1ODMzNDU4MDg2MTA1';

exports.createPayment = async (req, res) => {
    const {
    order_id, amount, first_name, last_name, email,
    phone, address, city, country
  } = req.body;

  console.log(amount)
  // let hashedSecret    = md5(MERCHANT_SECRET).toString().toUpperCase();
  // let amountFormated = Number(amount).toFixed(2);
  // let currency        = 'LKR';
  // let hash            = md5(MERCHANT_ID + order_id + amountFormated + currency + hashedSecret).toString().toUpperCase();

  let hashedSecret    = md5(MERCHANT_SECRET).toString().toUpperCase();
  let amountFormated  = parseFloat( amount ).toLocaleString( 'en-us', { minimumFractionDigits : 2 } ).replaceAll(',', '');
  let currency        = 'LKR';
  let hash            = md5(MERCHANT_ID + order_id + amountFormated + currency + hashedSecret).toString().toUpperCase();

  const paymentData = {
    merchant_id: MERCHANT_ID,
    return_url: 'https://codementorian.com/return',
    cancel_url: 'https://codementorian.com/cancel',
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
    country:'Sri Lanka',
    hash
  };

  try{
  const response = await axios.post( 'https://sandbox.payhere.lk/pay/checkout', qs.stringify(paymentData),
   { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } } );
  console.log('Responce from payhere',response.data)
res.json({ htmlForm: response.data });
  }
  catch(err){
    console.log("Error At Payhere res", err)
    res.send(err.response.data)
  }


  
};

exports.paymentReturn = (req, res) => {
  console.log('req Return', req)  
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

exports.test = async (req,res)=>{
  console.log("Headers:", req.headers)
}