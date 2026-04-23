const { Router } = require('express');
const authRoutes = require('./auth.routes');
const employeeRoutes = require('./employee.routes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/employees', employeeRoutes);

module.exports = router;
