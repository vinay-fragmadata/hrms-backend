const mongoose = require('mongoose');
const Employee = require('../models/Employee.model');
const Timesheet = require('../models/Timesheet.model');

function serialize(doc) {
  const emp = doc.employee;
  let employeeId;
  let employeeName = 'Unknown';
  if (emp && typeof emp === 'object' && emp._id != null) {
    employeeId = emp._id.toString();
    employeeName = `${emp.firstName ?? ''} ${emp.lastName ?? ''}`.trim() || 'Unknown';
  } else if (doc.employee != null) {
    employeeId = doc.employee.toString();
  }
  const d = doc.date;
  const dateStr =
    d instanceof Date
      ? d.toISOString().slice(0, 10)
      : typeof d === 'string'
        ? d.slice(0, 10)
        : '';
  return {
    id: doc._id.toString(),
    employeeId,
    employeeName,
    task: doc.task,
    date: dateStr,
    hours: doc.hours,
    status: doc.status,
  };
}

async function listTimesheets(req, res, next) {
  try {
    const rows = await Timesheet.find()
      .populate('employee', 'firstName lastName')
      .sort({ date: -1, createdAt: -1 })
      .lean();
    const timesheets = rows.map((row) => serialize(row));
    return res.status(200).json({
      success: true,
      data: { timesheets },
    });
  } catch (err) {
    next(err);
  }
}

async function createTimesheet(req, res, next) {
  try {
    const { employeeId, task, date, hours, status } = req.body;

    const employee = await Employee.findById(employeeId).lean();
    if (!employee) {
      return res.status(400).json({
        success: false,
        message: 'Employee not found',
      });
    }

    const timesheet = await Timesheet.create({
      employee: employeeId,
      task,
      date: new Date(date),
      hours: Number(hours),
      status,
    });
    await timesheet.populate('employee', 'firstName lastName');

    return res.status(201).json({
      success: true,
      message: 'Timesheet entry created',
      data: { timesheet: serialize(timesheet) },
    });
  } catch (err) {
    next(err);
  }
}

async function updateTimesheet(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid timesheet id',
      });
    }

    const { employeeId, task, date, hours, status } = req.body;

    const employee = await Employee.findById(employeeId).lean();
    if (!employee) {
      return res.status(400).json({
        success: false,
        message: 'Employee not found',
      });
    }

    const timesheet = await Timesheet.findByIdAndUpdate(
      id,
      {
        employee: employeeId,
        task,
        date: new Date(date),
        hours: Number(hours),
        status,
      },
      { new: true, runValidators: true }
    ).populate('employee', 'firstName lastName');

    if (!timesheet) {
      return res.status(404).json({
        success: false,
        message: 'Timesheet not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Timesheet updated',
      data: { timesheet: serialize(timesheet) },
    });
  } catch (err) {
    next(err);
  }
}

async function removeTimesheet(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid timesheet id',
      });
    }

    const deleted = await Timesheet.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Timesheet not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Timesheet deleted',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listTimesheets,
  createTimesheet,
  updateTimesheet,
  removeTimesheet,
};
