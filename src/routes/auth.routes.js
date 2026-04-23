const { Router } = require('express');
const { signup, login } = require('../controllers/auth.controller');
const { signupValidation, loginValidation } = require('../validators/auth.validator');
const { validateRequest } = require('../middleware/validate.middleware');

const router = Router();

router.post('/signup', signupValidation, validateRequest, signup);
router.post('/login', loginValidation, validateRequest, login);

module.exports = router;
