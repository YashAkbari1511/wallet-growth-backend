const express = require('express');
const { 
  transactionController, 
  investmentController, 
  goalController, 
  accountController, 
  emiController,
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

registerCrudRoutes('/transactions', transactionController);
registerCrudRoutes('/investments', investmentController);
registerCrudRoutes('/goals', goalController);
registerCrudRoutes('/accounts', accountController);
registerCrudRoutes('/emis', emiController);
registerCrudRoutes('/taxes', taxController);

module.exports = router;
