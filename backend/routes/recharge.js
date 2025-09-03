const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Recharge = require('../models/Recharge');

// POST /api/recharge
router.post('/', auth, [
  body('phone','Phone must be 10 digits').matches(/^\d{10}$/),
  body('operator','Operator is required').isIn(['Jio','Airtel','VI','BSNL']),
  body('amount','Amount must be a positive number').isFloat({ gt: 0 })
], async (req,res)=>{
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { phone, operator, amount } = req.body;
  try {
    const recharge = new Recharge({ user: req.user.id, phone, operator, amount, status: 'SUCCESS' });
    await recharge.save();
    res.json(recharge);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// GET /api/recharge/history
router.get('/history', auth, async (req,res)=>{
  try {
    const history = await Recharge.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
