const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authenticateToken } = require('../middleware/auth');

router.post('/apply', authenticateToken, studentController.applyToCompany);
router.put('/application-status', authenticateToken, studentController.updateMyApplicationStatus);
router.delete('/application', authenticateToken, studentController.deleteApplication);
router.get('/:id', authenticateToken, studentController.getStudent);
router.put('/:id', authenticateToken, studentController.updateStudent);
router.get('/:id/companies', authenticateToken, studentController.getEligibleCompanies);
router.get('/:id/applications', authenticateToken, studentController.getApplications);

module.exports = router;
