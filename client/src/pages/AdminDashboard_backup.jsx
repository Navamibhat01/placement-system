import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState({});
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [showAddCompany, setShowAddCompany] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: '', role_offered: '', package_offered: '', eligibility_cgpa: '', location: '', status: 'active'
  });
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchOverview();
    fetchStudents();
    fetchCompanies();
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await api.get('/admin/overview');
      setOverview(response.data);
    } catch (error) {
      console.error('Error fetching overview:', error);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await api.get('/admin/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchCompanies = async () => {
    try {
      const response = await api.get('/admin/companies');
      setCompanies(response.data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const handleAddCompany = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/companies', newCompany);
      alert('Company added successfully!');
      setShowAddCompany(false);
      setNewCompany({ name: '', role_offered: '', package_offered: '', eligibility_cgpa: '', location: '', status: 'active' });
      fetchCompanies();
    } catch (error) {
      alert('Error adding company');
    }
  };

  const handleDeleteCompany = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await api.delete(`/admin/companies/${id}`);
        alert('Company deleted successfully!');
        fetchCompanies();
      } catch (error) {
        alert('Error deleting company');
      }
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await api.get('/admin/export/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'placement_report.csv');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert('Error exporting CSV');
    }
  };

  const handleExportPDF = async () => {
    try {
      const response = await api.get('/admin/export/pdf', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'placement_report.pdf');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert('Error exporting PDF');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Admin Portal</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">{user.name}</span>
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-6 overflow-x-auto">
          <button onClick={() => setActiveTab('overview')} className={`px-6 py-2 rounded whitespace-nowrap ${activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
            Overview
          </button>
          <button onClick={() => setActiveTab('students')} className={`px-6 py-2 rounded whitespace-nowrap ${activeTab === 'students' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
            Students
          </button>
          <button onClick={() => setActiveTab('companies')} className={`px-6 py-2 rounded whitespace-nowrap ${activeTab === 'companies' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
            Companies
          </button>
          <button onClick={() => setActiveTab('reports')} className={`px-6 py-2 rounded whitespace-nowrap ${activeTab === 'reports' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>
            Reports
          </button>
        </div>

        {activeTab === 'overview' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-blue-600">{overview.totalStudents || 0}</div>
                <div className="text-gray-600 mt-2">Total Students</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-green-600">{overview.totalCompanies || 0}</div>
                <div className="text-gray-600 mt-2">Active Companies</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-purple-600">{overview.totalApplications || 0}</div>
                <div className="text-gray-600 mt-2">Total Applications</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-orange-600">{overview.placedStudents || 0}</div>
                <div className="text-gray-600 mt-2">Placed Students</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6">All Students</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">USN</th>
                    <th className="px-4 py-2 text-left">Department</th>
                    <th className="px-4 py-2 text-left">CGPA</th>
                    <th className="px-4 py-2 text-left">Phone</th>
                    <th className="px-4 py-2 text-left">Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id} className="border-b">
                      <td className="px-4 py-3">{student.name}</td>
                      <td className="px-4 py-3">{student.email}</td>
                      <td className="px-4 py-3">{student.usn || 'N/A'}</td>
                      <td className="px-4 py-3">{student.department || 'N/A'}</td>
                      <td className="px-4 py-3">{student.cgpa || 'N/A'}</td>
                      <td className="px-4 py-3">{student.phone || 'N/A'}</td>
                      <td className="px-4 py-3">{student.applications_count || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'companies' && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Companies</h2>
              <button onClick={() => setShowAddCompany(!showAddCompany)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                {showAddCompany ? 'Cancel' : 'Add Company'}
              </button>
            </div>

            {showAddCompany && (
              <form onSubmit={handleAddCompany} className="mb-6 p-4 bg-gray-50 rounded">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Company Name" value={newCompany.name} onChange={(e) => setNewCompany({...newCompany, name: e.target.value})} className="px-4 py-2 border rounded" required />
                  <input type="text" placeholder="Role Offered" value={newCompany.role_offered} onChange={(e) => setNewCompany({...newCompany, role_offered: e.target.value})} className="px-4 py-2 border rounded" required />
                  <input type="text" placeholder="Package (e.g., 10 LPA)" value={newCompany.package_offered} onChange={(e) => setNewCompany({...newCompany, package_offered: e.target.value})} className="px-4 py-2 border rounded" required />
                  <input type="number" step="0.01" placeholder="Eligibility CGPA" value={newCompany.eligibility_cgpa} onChange={(e) => setNewCompany({...newCompany, eligibility_cgpa: e.target.value})} className="px-4 py-2 border rounded" required />
                  <input type="text" placeholder="Location" value={newCompany.location} onChange={(e) => setNewCompany({...newCompany, location: e.target.value})} className="px-4 py-2 border rounded" required />
                  <select value={newCompany.status} onChange={(e) => setNewCompany({...newCompany, status: e.target.value})} className="px-4 py-2 border rounded">
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <button type="submit" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                  Add Company
                </button>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Company Name</th>
                    <th className="px-4 py-2 text-left">Role</th>
                    <th className="px-4 py-2 text-left">Package</th>
                    <th className="px-4 py-2 text-left">CGPA Required</th>
                    <th className="px-4 py-2 text-left">Location</th>
                    <th className="px-4 py-2 text-left">Status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map(company => (
                    <tr key={company.id} className="border-b">
                      <td className="px-4 py-3 font-semibold">{company.name}</td>
                      <td className="px-4 py-3">{company.role_offered}</td>
                      <td className="px-4 py-3">{company.package_offered}</td>
                      <td className="px-4 py-3">{company.eligibility_cgpa}</td>
                      <td className="px-4 py-3">{company.location}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-sm ${company.status === 'active' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'}`}>
                          {company.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleDeleteCompany(company.id)} className="text-red-600 hover:text-red-800">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-6">Export Reports</h2>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-bold text-lg mb-2">CSV Report</h3>
                <p className="text-gray-600 mb-4">Download all placement data in CSV format</p>
                <button onClick={handleExportCSV} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                  Download CSV
                </button>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-bold text-lg mb-2">PDF Report</h3>
                <p className="text-gray-600 mb-4">Download placed students report in PDF format</p>
                <button onClick={handleExportPDF} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
