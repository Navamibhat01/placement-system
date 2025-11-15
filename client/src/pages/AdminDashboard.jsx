import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const OVERVIEW_CARDS = [
  { key: 'totalStudents', label: 'Total Students', accent: 'from-blue-500 to-cyan-500', icon: '🎓' },
  { key: 'totalCompanies', label: 'Active Companies', accent: 'from-emerald-500 to-teal-500', icon: '🏢' },
  { key: 'totalApplications', label: 'Applications', accent: 'from-purple-500 to-pink-500', icon: '📝' },
  { key: 'placedStudents', label: 'Placed Students', accent: 'from-orange-500 to-amber-500', icon: '🏆' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState({});
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [showAddCompany, setShowAddCompany] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(null);
  const [newCompany, setNewCompany] = useState({
    name: '', role_offered: '', package_offered: '', eligibility_cgpa: '', location: '', status: 'active'
  });
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchOverview();
    fetchStudents();
    fetchCompanies();
    fetchApplications();

    // Auto-refresh applications every 10 seconds when on applications tab
    const interval = setInterval(() => {
      if (activeTab === 'applications') {
        fetchApplications();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [activeTab]);

  const fetchOverview = async () => {
    try {
      const response = await api.get('/admin/overview');
      setOverview(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await api.get('/admin/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchCompanies = async () => {
    try {
      const response = await api.get('/admin/companies');
      setCompanies(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await api.get('/admin/applications');
      setApplications(response.data);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAddCompany = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/companies', newCompany);
      alert('✅ Company added successfully!');
      setShowAddCompany(false);
      setNewCompany({ name: '', role_offered: '', package_offered: '', eligibility_cgpa: '', location: '', status: 'active' });
      fetchCompanies();
      fetchOverview();
    } catch (error) {
      alert('❌ Error adding company');
    }
  };

  const handleDeleteCompany = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await api.delete(`/admin/companies/${id}`);
        alert('✅ Company deleted successfully!');
        fetchCompanies();
        fetchOverview();
      } catch (error) {
        alert('❌ Error deleting company');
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
      alert('❌ Error exporting CSV');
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
      alert('❌ Error exporting PDF');
    }
  };

  const handleExportStudentsCSV = async () => {
    try {
      const response = await api.get('/admin/export/students/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'students_report.csv');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert('❌ Error exporting Students CSV');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-10 w-80 h-80 bg-cyan-500/25 blur-3xl rounded-full mix-blend-screen" />
        <div className="absolute top-1/3 right-0 w-[28rem] h-[28rem] bg-blue-500/20 blur-[140px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-10 left-1/3 w-[26rem] h-[26rem] bg-purple-500/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <nav className="relative bg-white/10 backdrop-blur-xl border border-white/10 shadow-xl">
        <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/70">Placement Control Center</p>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              🎯 Admin Dashboard
              <span className="text-sm font-normal text-white/60 hidden sm:inline">Monitor, manage, and accelerate placements.</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <div className="text-xs text-white/60 uppercase tracking-wide">Signed in as</div>
              <div className="text-white font-semibold">{user.name}</div>
            </div>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl transition shadow-lg border border-white/20"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="relative max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          <button onClick={() => setActiveTab('overview')} className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${activeTab === 'overview' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'}`}>
            📊 Overview
          </button>
          <button onClick={() => setActiveTab('applications')} className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${activeTab === 'applications' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'}`}>
            📝 All Applications
          </button>
          <button onClick={() => setActiveTab('students')} className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${activeTab === 'students' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'}`}>
            👥 Students
          </button>
          <button onClick={() => setActiveTab('companies')} className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${activeTab === 'companies' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'}`}>
            🏢 Companies
          </button>
          <button onClick={() => setActiveTab('reports')} className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${activeTab === 'reports' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'}`}>
            📈 Reports
          </button>
        </div>

        {activeTab === 'overview' && (
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
              <p className="text-white/70 text-sm max-w-xl">
                Get a quick pulse on student participation, recruiter activity, and placement momentum. Numbers update in real time.
              </p>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
              {OVERVIEW_CARDS.map((card) => (
                <div key={card.key} className="bg-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center justify-center w-11 h-11 rounded-xl text-lg bg-gradient-to-br ${card.accent} text-white shadow-lg`}>
                      {card.icon}
                    </span>
                    <span className="text-white/50 text-xs uppercase tracking-wide">Live</span>
                  </div>
                  <div className="mt-6 text-4xl font-bold text-white">{overview[card.key] ?? 0}</div>
                  <div className="text-white/70 mt-2 font-medium">{card.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">All Student Applications</h2>
                <p className="text-white/70 mt-1">
                  View all applications and their current status (Auto-refreshes every 10s)
                  {lastRefresh && (
                    <span className="text-sm text-blue-200 ml-2">
                      • Last updated: {lastRefresh.toLocaleTimeString()}
                    </span>
                  )}
                </p>
              </div>
              <button 
                onClick={fetchApplications}
                className="bg-blue-500/80 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-500 transition flex items-center gap-2 shadow-lg border border-white/20"
              >
                🔄 Refresh Now
              </button>
            </div>
            
            {applications.length === 0 ? (
              <div className="text-center py-12 text-white/60">
                <p className="text-lg">No applications yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white/10 border border-white/5 text-white/80">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Student Name</th>
                      <th className="px-4 py-3 text-left font-semibold">USN</th>
                      <th className="px-4 py-3 text-left font-semibold">Department</th>
                      <th className="px-4 py-3 text-left font-semibold">CGPA</th>
                      <th className="px-4 py-3 text-left font-semibold">Company</th>
                      <th className="px-4 py-3 text-left font-semibold">Role</th>
                      <th className="px-4 py-3 text-left font-semibold">Status</th>
                      <th className="px-4 py-3 text-left font-semibold">Applied Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/5 text-white/80">
                    {applications.map(app => (
                      <tr key={app.application_id} className="border-b border-white/5 hover:bg-white/10 transition">
                        <td className="px-4 py-4 font-semibold text-white">{app.student_name}</td>
                        <td className="px-4 py-4">{app.usn || 'N/A'}</td>
                        <td className="px-4 py-4">{app.department || 'N/A'}</td>
                        <td className="px-4 py-4">{app.cgpa || 'N/A'}</td>
                        <td className="px-4 py-4 font-semibold text-cyan-200">{app.company_name}</td>
                        <td className="px-4 py-4">{app.role_offered}</td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            app.status === 'Placed' ? 'bg-green-100 text-green-800' :
                            app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                            app.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-gray-700">{new Date(app.applied_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'students' && (
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-bold mb-6 text-white">All Students</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/10 border border-white/5 text-white/80">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Name</th>
                    <th className="px-4 py-3 text-left font-semibold">Email</th>
                    <th className="px-4 py-3 text-left font-semibold">USN</th>
                    <th className="px-4 py-3 text-left font-semibold">Department</th>
                    <th className="px-4 py-3 text-left font-semibold">CGPA</th>
                    <th className="px-4 py-3 text-left font-semibold">Phone</th>
                    <th className="px-4 py-3 text-left font-semibold">Applications</th>
                  </tr>
                </thead>
                <tbody className="bg-white/5 text-white/80">
                  {students.map(student => (
                    <tr key={student.id} className="border-b border-white/5 hover:bg-white/10 transition">
                      <td className="px-4 py-3 font-semibold text-white">{student.name}</td>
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
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-white">Manage Companies</h2>
              <button onClick={() => setShowAddCompany(!showAddCompany)} className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition shadow-lg border border-white/20">
                {showAddCompany ? 'Cancel' : '+ Add Company'}
              </button>
            </div>

            {showAddCompany && (
              <form onSubmit={handleAddCompany} className="mb-6 p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur">
                <h3 className="font-bold text-lg mb-4 text-white">Add New Company</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Company Name" value={newCompany.name} onChange={(e) => setNewCompany({...newCompany, name: e.target.value})} className="px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder:text-white/50 focus:ring-2 focus:ring-emerald-400/40" required />
                  <input type="text" placeholder="Role Offered" value={newCompany.role_offered} onChange={(e) => setNewCompany({...newCompany, role_offered: e.target.value})} className="px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder:text-white/50 focus:ring-2 focus:ring-emerald-400/40" required />
                  <input type="text" placeholder="Package (e.g., 10 LPA)" value={newCompany.package_offered} onChange={(e) => setNewCompany({...newCompany, package_offered: e.target.value})} className="px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder:text-white/50 focus:ring-2 focus:ring-emerald-400/40" required />
                  <input type="number" step="0.01" placeholder="Eligibility CGPA" value={newCompany.eligibility_cgpa} onChange={(e) => setNewCompany({...newCompany, eligibility_cgpa: e.target.value})} className="px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder:text-white/50 focus:ring-2 focus:ring-emerald-400/40" required />
                  <input type="text" placeholder="Location" value={newCompany.location} onChange={(e) => setNewCompany({...newCompany, location: e.target.value})} className="px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white placeholder:text-white/50 focus:ring-2 focus:ring-emerald-400/40" required />
                  <select value={newCompany.status} onChange={(e) => setNewCompany({...newCompany, status: e.target.value})} className="px-4 py-2 border border-white/20 rounded-lg bg-white/10 text-white focus:ring-2 focus:ring-emerald-400/40">
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <button type="submit" className="mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-600 transition shadow-lg">
                  Add Company
                </button>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white/10 border border-white/5 text-white/80">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Company Name</th>
                    <th className="px-4 py-3 text-left font-semibold">Role</th>
                    <th className="px-4 py-3 text-left font-semibold">Package</th>
                    <th className="px-4 py-3 text-left font-semibold">CGPA Required</th>
                    <th className="px-4 py-3 text-left font-semibold">Location</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white/5 text-white/80">
                  {companies.map(company => (
                    <tr key={company.id} className="border-b border-white/5 hover:bg-white/10 transition">
                      <td className="px-4 py-3 font-semibold text-white">{company.name}</td>
                      <td className="px-4 py-3">{company.role_offered}</td>
                      <td className="px-4 py-3">{company.package_offered}</td>
                      <td className="px-4 py-3">{company.eligibility_cgpa}</td>
                      <td className="px-4 py-3">{company.location}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${company.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}`}>
                          {company.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleDeleteCompany(company.id)} className="text-red-300 hover:text-red-200 font-medium">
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
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-bold mb-6 text-white">Export Reports</h2>
            <div className="space-y-4">
              <div className="p-6 bg-blue-500/10 rounded-xl border border-blue-400/30">
                <h3 className="font-bold text-lg mb-2 text-white">📄 Applications CSV</h3>
                <p className="text-white/70 mb-4">Download all applications with statuses</p>
                <button onClick={handleExportCSV} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-lg">
                  Download Applications CSV
                </button>
              </div>
              <div className="p-6 bg-indigo-500/10 rounded-xl border border-indigo-400/30">
                <h3 className="font-bold text-lg mb-2 text-white">👥 Students CSV</h3>
                <p className="text-white/70 mb-4">Download student profiles and placement status</p>
                <button onClick={handleExportStudentsCSV} className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition shadow-lg">
                  Download Students CSV
                </button>
              </div>
              <div className="p-6 bg-emerald-500/10 rounded-xl border border-emerald-400/30">
                <h3 className="font-bold text-lg mb-2 text-white">📑 PDF Report</h3>
                <p className="text-white/70 mb-4">Download placed students report in PDF format</p>
                <button onClick={handleExportPDF} className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition shadow-lg">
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
