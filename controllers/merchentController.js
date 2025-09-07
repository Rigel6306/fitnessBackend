const crypto = require('crypto');
const axios = require('axios');
const md5 = require('crypto-js/md5');
const qs = require('qs'); // Required for form-encoding

const MERCHANT_ID = 1231840;
const MERCHANT_SECRET = 'MTg4ODg0NDkyNDE1MzM4Mzg2OTUxNzU3NjgyMDUwOTU0MjEzNDQ0';

exports.createPayment = async (req, res) => {
  console.log("Merchant Controller Firedd");

  const generateHash = () => {
    const hashedSecret = md5(MERCHANT_SECRET).toString().toUpperCase();
    const amountFormatted = parseFloat(1000).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      useGrouping: false
    });
    const rawString = MERCHANT_ID + 'ItemNo12345' + amountFormatted + 'LKR' + hashedSecret;
    const hash = md5(rawString).toString().toUpperCase();
    return { hash, amountFormatted };
  };

  const { hash: finalHash, amountFormatted } = generateHash();

  const paymentData = {
    merchant_id: MERCHANT_ID,
    return_url: 'https://www.codementorian.com/return',
    cancel_url: 'https://www.codementorian.com/cancel', // ✅ fixed spelling
    notify_url: 'https://www.codementorian.com/ipn',
    order_id: 'ItemNo12345',
    items: 'Fitness Subscription',
    amount: amountFormatted, // ✅ match hash format
    currency: 'LKR',
    first_name: 'Saman',
    last_name: 'Perera',
    email: 'samanp@gmail.com',
    phone: '0771234567',
    address: 'No.1, Galle Road',
    city: 'Colombo',
    country: 'Sri Lanka',
    hash: finalHash
  };

  res.json({paymentData})

  // try {
  //   // const response = await axios.post(
  //   //   'https://sandbox.payhere.lk/pay/checkout',
  //   //   qs.stringify(paymentData), // ✅ form-encoded
  //   //   {
  //   //     headers: {
  //   //       'Content-Type': 'application/x-www-form-urlencoded'
  //   //     }
  //   //   }
  //   // );

  //   // const redirectUrl = response.request.res.responseUrl;
  //   // console.log(response.request.res)
  //   // res.json({ url: redirectUrl });
  // } catch (err) {
  //   console.error("Payment Initiation Failed:", err.response?.data || err.message);
  //   res.status(500).send("Payment initiation failed");
  // }
};

exports.paymentReturn = (req, res) => {
  res.send("✅ Payment Completed Successfully");
};

exports.paymentCancel = (req, res) => {
  res.send("❌ Payment Was Cancelled. Please Try Again");
};

exports.paymentIPN = (req, res) => {
  const {
    merchant_id,
    order_id,
    payment_id,
    payhere_amount,
    payhere_currency,
    status_code,
    md5sig
  } = req.body;

  const hashedSecret = md5(MERCHANT_SECRET).toString().toUpperCase();
  const localSignature = crypto
    .createHash('md5')
    .update(`${merchant_id}${order_id}${payhere_amount}${payhere_currency}${status_code}${hashedSecret}`)
    .digest('hex')
    .toUpperCase();

  if (localSignature === md5sig && status_code === '2') {
    console.log("✅ IPN verified: payment successful");
    // TODO: Update your DB here
  } else {
    console.log("⚠️ IPN verification failed or payment not completed");
  }

  res.sendStatus(200);
};
