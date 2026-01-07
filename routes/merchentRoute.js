const merchentRouter = require('express').Router();
const merchentController = require('../controllers/merchentController')


merchentRouter.route('/create-payment').post(merchentController.createPayment)
merchentRouter.route('/return').get(merchentController.paymentReturn)
merchentRouter.route('/test').post(merchentController.test)
merchentRouter.route('/cancel').get(merchentController.paymentCancel)
merchentRouter.route('/ipn').post(merchentController.paymentIPN)
module.exports = merchentRouter
