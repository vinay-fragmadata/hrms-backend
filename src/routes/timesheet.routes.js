const { Router } = require('express');
const {
  listTimesheets,
  createTimesheet,
  updateTimesheet,
  removeTimesheet,
} = require('../controllers/timesheet.controller');
const {
  createTimesheetValidation,
  updateTimesheetValidation,
} = require('../validators/timesheet.validator');
const { validateRequest } = require('../middleware/validate.middleware');

const router = Router();

router.get('/', listTimesheets);
router.post(
  '/',
  createTimesheetValidation,
  validateRequest,
  createTimesheet
);
router.patch(
  '/:id',
  updateTimesheetValidation,
  validateRequest,
  updateTimesheet
);
router.delete('/:id', removeTimesheet);

module.exports = router;
