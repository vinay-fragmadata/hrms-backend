const mongoose = require('mongoose');
const Employee = require('../models/Employee.model');

function serialize(doc) {
  return {
    id: doc._id.toString(),
    firstName: doc.firstName,
    lastName: doc.lastName,
    email: doc.email,
    contactNumber: doc.contactNumber,
    department: doc.department,
    role: doc.role,
  };
}

async function listEmployees(req, res, next) {
  try {
    const rows = await Employee.find().sort({ createdAt: -1 }).lean();
    const employees = rows.map((doc) => serialize(doc));
    return res.status(200).json({
      success: true,
      data: { employees },
    });
  } catch (err) {
    next(err);
  }
}

async function createEmployee(req, res, next) {
  try {
    const { firstName, lastName, email, contactNumber, department, role } =
      req.body;

    const existing = await Employee.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An employee with this email already exists',
      });
    }

    const employee = await Employee.create({
      firstName,
      lastName,
      email,
      contactNumber,
      department,
      role,
    });

    return res.status(201).json({
      success: true,
      message: 'Employee added successfully',
      data: { employee: serialize(employee) },
    });
  } catch (err) {
    next(err);
  }
}

async function updateEmployee(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee id',
      });
    }

    const { firstName, lastName, email, contactNumber, department, role } =
      req.body;

    const emailTaken = await Employee.findOne({
      email,
      _id: { $ne: id },
    }).lean();
    if (emailTaken) {
      return res.status(409).json({
        success: false,
        message: 'Another employee already uses this email',
      });
    }

    const employee = await Employee.findByIdAndUpdate(
      id,
      { firstName, lastName, email, contactNumber, department, role },
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: { employee: serialize(employee) },
    });
  } catch (err) {
    next(err);
  }
}

async function removeEmployee(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee id',
      });
    }

    const deleted = await Employee.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listEmployees,
  createEmployee,
  updateEmployee,
  removeEmployee,
};
