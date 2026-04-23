const { body } = require('express-validator');

const employeeFields = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 1, max: 80 })
    .withMessage('First name must be at most 80 characters'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 1, max: 80 })
    .withMessage('Last name must be at most 80 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email')
    .normalizeEmail(),
  body('contactNumber')
    .trim()
    .notEmpty()
    .withMessage('Contact number is required')
    .isLength({ min: 5, max: 20 })
    .withMessage('Contact number must be between 5 and 20 characters'),
  body('department')
    .trim()
    .notEmpty()
    .withMessage('Department is required')
    .isLength({ min: 1, max: 120 })
    .withMessage('Department must be at most 120 characters'),
  body('role')
    .trim()
    .notEmpty()
    .withMessage('Role is required')
    .isLength({ min: 1, max: 120 })
    .withMessage('Role must be at most 120 characters'),
];

const createEmployeeValidation = [...employeeFields];

const updateEmployeeValidation = [...employeeFields];

module.exports = {
  createEmployeeValidation,
  updateEmployeeValidation,
};
