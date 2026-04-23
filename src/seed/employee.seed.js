const Employee = require('../models/Employee.model');

const SAMPLE_EMPLOYEES = [
  {
    firstName: 'Ananya',
    lastName: 'Sharma',
    email: 'ananya.sharma@hrms.demo',
    contactNumber: '+91 98765 43210',
    department: 'Human Resources',
    role: 'HR Manager',
  },
  {
    firstName: 'Rahul',
    lastName: 'Verma',
    email: 'rahul.verma@hrms.demo',
    contactNumber: '+91 98765 43211',
    department: 'Engineering',
    role: 'Software Engineer',
  },
  {
    firstName: 'Priya',
    lastName: 'Nair',
    email: 'priya.nair@hrms.demo',
    contactNumber: '+91 98765 43212',
    department: 'Engineering',
    role: 'Tech Lead',
  },
  {
    firstName: 'Vikram',
    lastName: 'Patel',
    email: 'vikram.patel@hrms.demo',
    contactNumber: '+91 98765 43213',
    department: 'Sales',
    role: 'Account Executive',
  },
  {
    firstName: 'Sneha',
    lastName: 'Iyer',
    email: 'sneha.iyer@hrms.demo',
    contactNumber: '+91 98765 43214',
    department: 'Finance',
    role: 'Payroll Specialist',
  },
  {
    firstName: 'Arjun',
    lastName: 'Mehta',
    email: 'arjun.mehta@hrms.demo',
    contactNumber: '+91 98765 43215',
    department: 'Operations',
    role: 'Operations Coordinator',
  },
];

/**
 * Inserts sample employees when the collection is empty (dev/demo data).
 */
async function seedEmployeesIfEmpty() {
  const count = await Employee.countDocuments();
  if (count > 0) {
    return { seeded: false, count };
  }
  await Employee.insertMany(SAMPLE_EMPLOYEES);
  return { seeded: true, count: SAMPLE_EMPLOYEES.length };
}

module.exports = { seedEmployeesIfEmpty, SAMPLE_EMPLOYEES };
