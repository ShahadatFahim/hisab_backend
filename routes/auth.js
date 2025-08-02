const express = require('express');
const router = express.Router();

// ✅ Auth controller থেকে register ও login ফাংশন ইমপোর্ট করুন
const { register, login } = require('../controllers/authController');

// ✅ Test route
router.get('/', (req, res) => {
  res.send('✅ Auth API is working!');
});

// ✅ Real register route
router.post('/register', register);

// ✅ Real login route
router.post('/login', login);

module.exports = router;



