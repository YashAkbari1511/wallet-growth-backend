const express = require('express');
const { 
  incomeController, 
  investmentController, 
  goalController, 
  bankController, 
  emiController,
  dashboardController,
  taxController
} = require('../controllers');

const router = express.Router();

const registerCrudRoutes = (path, controller) => {
  router.get(path, controller.getAll);
  router.get(`${path}/:id`, controller.getOne);
  router.post(path, controller.create);
  router.put(`${path}/:id`, controller.update);
  router.delete(`${path}/:id`, controller.remove);
};

registerCrudRoutes('/incomes', incomeController);
registerCrudRoutes('/investments', investmentController);
registerCrudRoutes('/goals', goalController);
registerCrudRoutes('/banks', bankController);
registerCrudRoutes('/emis', emiController);
registerCrudRoutes('/taxes', taxController);

router.get('/dashboard', dashboardController.getDashboardSummary);

module.exports = router;
