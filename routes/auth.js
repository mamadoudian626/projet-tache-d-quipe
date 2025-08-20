const express = require('express');
const router = express.Router();
const { register, login} = require('../controllers/authController');
const { requireRole, auth } = require('../middleware/auth');


const { validate, schemas } = require('../middleware/validation');


router.post('/register', validate(schemas.register), register);


router.post('/login', validate(schemas.login), login);


module.exports = router;
