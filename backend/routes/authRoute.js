const express = require('express');

//Middlewares
const { authMiddleware } = require('../middleware/authMiddleware')
const { checkAdmin } = require('../middleware/checkAdmin')

//Controllers
const router = express.Router();


const { register } = require('../controllers/userRegister')
const { login } = require('../controllers/userLogin')

//routes - registration is restricted to authenticated admins only
router.post('/register', authMiddleware, checkAdmin, register);
router.post('/login', login);

module.exports = router;