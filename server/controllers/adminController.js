const db = require('../config/db');
const { Parser } = require('json2csv');
const PDFDocument = require('pdfkit');

// Get admin dashboard overview
exports.getOverview = async (req, res) => {
  try {
    const [totalStudents] = await db.query('SELECT COUNT(*) as count FROM users WHERE role = "student"');
    const [totalCompanies] = await db.query('SELECT COUNT(*) as count FROM companies WHERE status = "active"');
    const [totalApplications] = await db.query('SELECT COUNT(*) as count FROM applications');
    const [placedStudents] = await db.query('SELECT COUNT(DISTINCT student_id) as count FROM applications WHERE status = "Placed"');

    res.json({
      totalStudents: totalStudents[0].count,
      totalCompanies: totalCompanies[0].count,
      totalApplications: totalApplications[0].count,
      placedStudents: placedStudents[0].count
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching overview' });
  }
};

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    // Avoid ONLY_FULL_GROUP_BY issues by using subqueries instead of grouping non-aggregated columns
    const [students] = await db.query(`
      SELECT 
        u.id, u.name, u.email,
        sd.usn, sd.department, sd.cgpa, sd.phone,
        (
          SELECT COUNT(*) 
          FROM applications a 
          WHERE a.student_id = u.id
        ) AS applications_count,
        CASE 
          WHEN EXISTS (
            SELECT 1 
            FROM applications a2 
            WHERE a2.student_id = u.id AND a2.status = 'Placed'
          ) THEN 'Placed' 
          ELSE 'Not Placed' 
        END AS placement_status
      FROM users u
      LEFT JOIN student_details sd ON u.id = sd.student_id
      WHERE u.role = 'student'
      ORDER BY u.id DESC
    `);

    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching students' });
  }
};

// Get all companies
exports.getAllCompanies = async (req, res) => {
  try {
    const [companies] = await db.query('SELECT * FROM companies ORDER BY id DESC');
    res.json(companies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching companies' });
  }
};

// Add new company
exports.addCompany = async (req, res) => {
  try {
    const { name, role_offered, package_offered, eligibility_cgpa, location, status } = req.body;

    const [result] = await db.query(
      'INSERT INTO companies (name, role_offered, package_offered, eligibility_cgpa, location, status) VALUES (?, ?, ?, ?, ?, ?)',
      [name, role_offered, package_offered, eligibility_cgpa, location, status || 'active']
    );

    res.status(201).json({ 
      message: 'Company added successfully',
      companyId: result.insertId 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error adding company' });
  }
};

// Update company
exports.updateCompany = async (req, res) => {
  try {
    const companyId = req.params.id;
    const { name, role_offered, package_offered, eligibility_cgpa, location, status } = req.body;

    await db.query(
      'UPDATE companies SET name = ?, role_offered = ?, package_offered = ?, eligibility_cgpa = ?, location = ?, status = ? WHERE id = ?',
      [name, role_offered, package_offered, eligibility_cgpa, location, status, companyId]
    );

    res.json({ message: 'Company updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating company' });
  }
};

// Delete company
exports.deleteCompany = async (req, res) => {
  try {
    const companyId = req.params.id;
    await db.query('DELETE FROM companies WHERE id = ?', [companyId]);
    res.json({ message: 'Company deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error deleting company' });
  }
};

// Update placement round
exports.updatePlacementRound = async (req, res) => {
  try {
    const { student_id, company_id, round1, round2, round3, hr, final_status } = req.body;

    await db.query(
      'UPDATE placement_rounds SET round1 = ?, round2 = ?, round3 = ?, hr = ?, final_status = ? WHERE student_id = ? AND company_id = ?',
      [round1, round2, round3, hr, final_status, student_id, company_id]
    );

    res.json({ message: 'Placement round updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating placement round' });
  }
};

// Export CSV report (applications)
exports.exportCSV = async (req, res) => {
  try {
    const [data] = await db.query(`
      SELECT u.name, u.email, sd.usn, sd.department, sd.cgpa, 
        c.name as company_name, a.status, a.applied_at
      FROM applications a
      JOIN users u ON a.student_id = u.id
      LEFT JOIN student_details sd ON u.id = sd.student_id
      JOIN companies c ON a.company_id = c.id
      ORDER BY a.applied_at DESC
    `);

    const fields = ['name', 'email', 'usn', 'department', 'cgpa', 'company_name', 'status', 'applied_at'];
    const parser = new Parser({ fields });
    const csv = parser.parse(data);

    res.header('Content-Type', 'text/csv');
    res.attachment('placement_report.csv');
    res.send(csv);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error generating CSV report' });
  }
};

// Export Students CSV (profiles + aggregate status)
exports.exportStudentsCSV = async (req, res) => {
  try {
    const [students] = await db.query(`
      SELECT 
        u.id, u.name, u.email,
        sd.usn, sd.department, sd.cgpa, sd.phone,
        (
          SELECT COUNT(*) 
          FROM applications a 
          WHERE a.student_id = u.id
        ) AS applications_count,
        CASE 
          WHEN EXISTS (
            SELECT 1 
            FROM applications a2 
            WHERE a2.student_id = u.id AND a2.status = 'Placed'
          ) THEN 'Placed' 
          ELSE 'Not Placed' 
        END AS placement_status
      FROM users u
      LEFT JOIN student_details sd ON u.id = sd.student_id
      WHERE u.role = 'student'
      ORDER BY u.id DESC
    `);

    const fields = ['id','name','email','usn','department','cgpa','phone','applications_count','placement_status'];
    const parser = new Parser({ fields });
    const csv = parser.parse(students);

    res.header('Content-Type', 'text/csv');
    res.attachment('students_report.csv');
    res.send(csv);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error generating students CSV report' });
  }
};

// Get all applications with student and company details
exports.getAllApplications = async (req, res) => {
  try {
    const [applications] = await db.query(`
      SELECT 
        a.id as application_id,
        a.status,
        a.applied_at,
        u.id as student_id,
        u.name as student_name,
        u.email as student_email,
        sd.usn,
        sd.department,
        sd.cgpa,
        c.id as company_id,
        c.name as company_name,
        c.role_offered,
        c.package_offered,
        pr.round1,
        pr.round2,
        pr.round3,
        pr.hr,
        pr.final_status
      FROM applications a
      JOIN users u ON a.student_id = u.id
      LEFT JOIN student_details sd ON u.id = sd.student_id
      JOIN companies c ON a.company_id = c.id
      LEFT JOIN placement_rounds pr ON a.student_id = pr.student_id AND a.company_id = pr.company_id
      ORDER BY a.applied_at DESC
    `);

    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching applications' });
  }
};

// Update application status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { application_id, status } = req.body;

    await db.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      [status, application_id]
    );

    res.json({ message: 'Application status updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating application status' });
  }
};

// Export PDF report
exports.exportPDF = async (req, res) => {
  try {
    const [data] = await db.query(`
      SELECT u.name, sd.usn, sd.department, sd.cgpa, 
        c.name as company_name, a.status
      FROM applications a
      JOIN users u ON a.student_id = u.id
      JOIN student_details sd ON u.id = sd.student_id
      JOIN companies c ON a.company_id = c.id
      WHERE a.status = 'Placed'
      ORDER BY u.name
    `);

    const doc = new PDFDocument();
    res.header('Content-Type', 'application/pdf');
    res.attachment('placement_report.pdf');
    doc.pipe(res);

    doc.fontSize(20).text('Placement Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12);

    data.forEach(student => {
      doc.text(`Name: ${student.name}`);
      doc.text(`USN: ${student.usn}`);
      doc.text(`Department: ${student.department}`);
      doc.text(`CGPA: ${student.cgpa}`);
      doc.text(`Company: ${student.company_name}`);
      doc.text(`Status: ${student.status}`);
      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error generating PDF report' });
  }
};
