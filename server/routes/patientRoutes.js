const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Protect routes
router.use(authenticateToken);

router.get('/', authorizeRoles('admin', 'doctor', 'receptionist'), patientController.getAllPatients);
router.get('/:id', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), patientController.getPatientById);
router.post('/', authorizeRoles('admin', 'receptionist'), patientController.createPatient);
router.put('/:id', authorizeRoles('admin', 'receptionist'), patientController.updatePatient);
router.delete('/:id', authorizeRoles('admin'), patientController.deletePatient);

module.exports = router;
