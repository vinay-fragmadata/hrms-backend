const { body } = require('express-validator');
const { TIMESHEET_STATUSES } = require('../models/Timesheet.model');

const timesheetBody = [
  body('employeeId')
    .notEmpty()
    .withMessage('Employee is required')
    .isMongoId()
    .withMessage('Invalid employee'),
  body('task')
    .trim()
    .notEmpty()
    .withMessage('Task is required')
    .isLength({ max: 500 })
    .withMessage('Task is too long'),
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage('Date must be YYYY-MM-DD')
    .custom((v) => {
      const d = new Date(`${v}T12:00:00.000Z`);
      return !Number.isNaN(d.getTime());
    })
    .withMessage('Invalid date'),
  body('hours')
    .notEmpty()
    .withMessage('Hours is required')
    .toFloat()
    .isFloat({ min: 0, max: 24 })
    .withMessage('Hours must be between 0 and 24'),
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(TIMESHEET_STATUSES)
    .withMessage('Invalid status'),
];

const createTimesheetValidation = [...timesheetBody];

const updateTimesheetValidation = [...timesheetBody];

module.exports = {
  createTimesheetValidation,
  updateTimesheetValidation,
};
