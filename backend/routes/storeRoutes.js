const express = require('express');
const storeController = require('../controllers/storeController');

const router = express.Router();

router
  .route('/')
  .get(storeController.getAllStores)

  router.route('/monthly-plan/:month').get(storeController.getMonthlyPlan);
  router.route('/monthly-stat/:month').get(storeController.getMonthlyStat);
  router.route('/monthly-stat-pie/:month').get(storeController.getMonthlyStatForPie);
  router.route('/combineAllApi/:month').get(storeController.combineAllApi);
  router.route('/barChartApi/:month').get(storeController.barChartApi);
  router.route('/monthly/:month').get(storeController.getMonthlyDetails);


  

module.exports = router;
