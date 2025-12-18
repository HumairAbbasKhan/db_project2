const express = require('express');
const router = express.Router();
const billingController = require('../controllers/billingController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.get('/', billingController.getBills);
router.post('/', billingController.createBill);
router.put('/:id', billingController.updateBill);
router.delete('/:id', billingController.deleteBill);

module.exports = router;
