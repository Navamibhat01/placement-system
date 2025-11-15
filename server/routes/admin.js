const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, isAdmin } = require('../middleware/auth');

router.get('/overview', authenticateToken, isAdmin, adminController.getOverview);
router.get('/students', authenticateToken, isAdmin, adminController.getAllStudents);
router.get('/companies', authenticateToken, isAdmin, adminController.getAllCompanies);
router.post('/companies', authenticateToken, isAdmin, adminController.addCompany);
router.put('/companies/:id', authenticateToken, isAdmin, adminController.updateCompany);
router.delete('/companies/:id', authenticateToken, isAdmin, adminController.deleteCompany);
router.get('/applications', authenticateToken, isAdmin, adminController.getAllApplications);
router.put('/applications/status', authenticateToken, isAdmin, adminController.updateApplicationStatus);
router.put('/placement-rounds', authenticateToken, isAdmin, adminController.updatePlacementRound);
router.get('/export/csv', authenticateToken, isAdmin, adminController.exportCSV);
router.get('/export/pdf', authenticateToken, isAdmin, adminController.exportPDF);
router.get('/export/students/csv', authenticateToken, isAdmin, adminController.exportStudentsCSV);

module.exports = router;
