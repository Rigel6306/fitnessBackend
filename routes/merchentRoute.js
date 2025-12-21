const merchentRouter = require('express').Router();
const merchentController = require('../controllers/merchentController')

merchentRouter.route('/').get((req,res)=>{
    console.log('recieved')
})
merchentRouter.route('/create-payment').post(merchentController.createPayment)
merchentRouter.route('/return').get(merchentController.paymentReturn)
merchentRouter.route('/cancel').get(merchentController.paymentCancel)
merchentRouter.route('/ipn').post(merchentController.paymentCancel)
module.exports = merchentRouter
