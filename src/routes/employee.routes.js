const { Router } = require('express');
const {
  listEmployees,
  createEmployee,
  updateEmployee,
  removeEmployee,
} = require('../controllers/employee.controller');
const {
  createEmployeeValidation,
  updateEmployeeValidation,
} = require('../validators/employee.validator');
const { validateRequest } = require('../middleware/validate.middleware');

const router = Router();

router.get('/', listEmployees);
router.post(
  '/',
  createEmployeeValidation,
  validateRequest,
  createEmployee
);
router.patch(
  '/:id',
  updateEmployeeValidation,
  validateRequest,
  updateEmployee
);
router.delete('/:id', removeEmployee);

module.exports = router;
