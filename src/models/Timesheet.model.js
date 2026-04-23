const mongoose = require('mongoose');

const TIMESHEET_STATUSES = [
  'Pending',
  'Approved',
  'Blocked',
  'Hold',
  'Completed',
  'In progress',
];

const timesheetSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    task: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    date: {
      type: Date,
      required: true,
    },
    hours: {
      type: Number,
      required: true,
      min: 0,
      max: 24,
    },
    status: {
      type: String,
      required: true,
      enum: TIMESHEET_STATUSES,
    },
  },
  { timestamps: true }
);

timesheetSchema.index({ employee: 1, date: -1 });

module.exports = mongoose.model('Timesheet', timesheetSchema);
module.exports.TIMESHEET_STATUSES = TIMESHEET_STATUSES;
