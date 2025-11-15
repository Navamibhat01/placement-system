const db = require('../config/db');

// Get student profile
exports.getStudent = async (req, res) => {
  try {
    const studentId = req.params.id;

    const [students] = await db.query(`
      SELECT u.id, u.name, u.email, sd.usn, sd.department, sd.cgpa, sd.phone
      FROM users u
      LEFT JOIN student_details sd ON u.id = sd.student_id
      WHERE u.id = ? AND u.role = 'student'
    `, [studentId]);

    if (students.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(students[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching student data' });
  }
};

// Update student profile
exports.updateStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    const { usn, department, cgpa, phone } = req.body;

    await db.query(`
      UPDATE student_details 
      SET usn = ?, department = ?, cgpa = ?, phone = ?
      WHERE student_id = ?
    `, [usn, department, cgpa, phone, studentId]);

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating profile' });
  }
};

// Get all active companies for student
exports.getEligibleCompanies = async (req, res) => {
  try {
    const studentId = req.params.id;

    // Get ALL active companies with application status
    const [companies] = await db.query(`
      SELECT c.*, 
        CASE WHEN a.id IS NOT NULL THEN 1 ELSE 0 END as applied,
        a.status as application_status
      FROM companies c
      LEFT JOIN applications a ON c.id = a.company_id AND a.student_id = ?
      WHERE c.status = 'active'
      ORDER BY c.package_offered DESC
    `, [studentId]);

    res.json(companies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching companies' });
  }
};

// Get student applications
exports.getApplications = async (req, res) => {
  try {
    const studentId = req.params.id;

    const [applications] = await db.query(`
      SELECT a.*, c.name as company_name, c.role_offered, c.package_offered,
        pr.round1, pr.round2, pr.round3, pr.hr, pr.final_status
      FROM applications a
      JOIN companies c ON a.company_id = c.id
      LEFT JOIN placement_rounds pr ON a.student_id = pr.student_id AND a.company_id = pr.company_id
      WHERE a.student_id = ?
      ORDER BY a.applied_at DESC
    `, [studentId]);

    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching applications' });
  }
};

// Apply to company
exports.applyToCompany = async (req, res) => {
  try {
    const { student_id, company_id } = req.body;

    // Check if already applied
    const [existing] = await db.query(
      'SELECT id FROM applications WHERE student_id = ? AND company_id = ?',
      [student_id, company_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Already applied to this company' });
    }

    // Insert application
    await db.query(
      'INSERT INTO applications (student_id, company_id) VALUES (?, ?)',
      [student_id, company_id]
    );

    res.status(201).json({ message: 'Application submitted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error submitting application' });
  }
};

// Delete own application
exports.deleteApplication = async (req, res) => {
  try {
    const { application_id } = req.body;
    
    // Get student_id from authenticated token
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    const student_id = req.user.id;

    if (!application_id) {
      return res.status(400).json({ error: 'application_id is required' });
    }

    // Verify the application belongs to this student
    const [application] = await db.query(
      'SELECT id FROM applications WHERE id = ? AND student_id = ?',
      [application_id, student_id]
    );

    if (application.length === 0) {
      return res.status(403).json({ error: 'Unauthorized to delete this application' });
    }

    // Delete application
    const [result] = await db.query(
      'DELETE FROM applications WHERE id = ?',
      [application_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    console.error('Error deleting application:', error);
    res.status(500).json({ error: 'Error deleting application' });
  }
};

// Update own application status (student updates their status)
exports.updateMyApplicationStatus = async (req, res) => {
  try {
    const { application_id, status } = req.body;
    
    console.log('Update status request:', { application_id, status, user: req.user });
    
    // Get student_id from authenticated token
    if (!req.user || !req.user.id) {
      console.log('Authentication failed - no user in request');
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    const student_id = req.user.id;

    if (!application_id || !status) {
      console.log('Missing required fields');
      return res.status(400).json({ error: 'application_id and status are required' });
    }

    // Validate status against allowed ENUM values
    const allowed = new Set(['Applied', 'In Progress', 'Placed', 'Rejected']);
    if (!allowed.has(status)) {
      console.log('Invalid status value:', status);
      return res.status(400).json({ error: `Invalid status value. Allowed: ${Array.from(allowed).join(', ')}` });
    }

    // Verify the application belongs to this student
    const [application] = await db.query(
      'SELECT id, student_id FROM applications WHERE id = ?',
      [application_id]
    );

    console.log('Found application:', application);

    if (application.length === 0) {
      console.log('Application not found');
      return res.status(404).json({ error: 'Application not found' });
    }

    if (application[0].student_id !== student_id) {
      console.log('Authorization failed:', { app_student: application[0].student_id, req_student: student_id });
      return res.status(403).json({ error: 'Unauthorized to update this application' });
    }

    // Update status
    console.log('Updating application status...');
    const [result] = await db.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      [status, application_id]
    );

    console.log('Update result:', result);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }

    console.log('Status updated successfully');
    res.json({ message: 'Application status updated successfully', status });
  } catch (error) {
    console.error('Error updating application status:', error.message, error.code);
    res.status(500).json({ error: 'Error updating application status: ' + error.message });
  }
};
