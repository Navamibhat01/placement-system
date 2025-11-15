import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const STATUS_OPTIONS = [
  { value: 'Applied', label: 'Applied' },
  { value: 'In Progress', label: 'In Progress (Shortlisted)' },
  { value: 'Placed', label: 'Placed (Selected)' },
  { value: 'Rejected', label: 'Rejected' },
];

const STATUS_LABELS = STATUS_OPTIONS.reduce((acc, option) => {
  acc[option.value] = option.label;
  return acc;
}, {});

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('companies');
  const [profile, setProfile] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [statusModal, setStatusModal] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.role !== 'student') {
      navigate('/');
      return;
    }
    fetchProfile();
    fetchCompanies();
    fetchApplications();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get(`/students/${user.id}`);
      setProfile(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCompanies = async () => {
    try {
      const response = await api.get(`/students/${user.id}/companies`);
      setCompanies(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await api.get(`/students/${user.id}/applications`);
      setApplications(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/students/${user.id}`, profile);
      alert('✅ Profile updated successfully');
      setEditMode(false);
      fetchProfile();
    } catch (error) {
      alert('❌ Error updating profile');
    }
  };

  const handleApply = async (companyId) => {
    try {
      await api.post('/students/apply', { student_id: user.id, company_id: companyId });
      alert('✅ Application submitted successfully!');
      fetchCompanies();
      fetchApplications();
    } catch (error) {
      alert(error.response?.data?.error || '❌ Error applying');
    }
  };

  const handleUpdateStatus = async () => {
    if (!statusModal) return;
    
    try {
      console.log('Sending status update request:', {
        application_id: statusModal.applicationId,
        status: statusModal.newStatus
      });
      
      const response = await api.put('/students/application-status', {
        application_id: statusModal.applicationId,
        status: statusModal.newStatus
      });
      
      console.log('Status update response:', response.data);
      alert('✅ Status updated successfully!');
      setStatusModal(null);
      await fetchApplications();
      await fetchCompanies();
    } catch (error) {
      console.error('Status update error:', error);
      console.error('Error response:', error.response);
      const errorMessage = error.response?.data?.error || error.message || 'Unknown error';
      alert(`❌ Error updating status: ${errorMessage}`);
    }
  };

  const handleDeleteApplication = async (applicationId, companyName) => {
    if (!window.confirm(`Are you sure you want to delete your application to ${companyName}?`)) {
      return;
    }

    try {
      await api.delete('/students/application', {
        data: { application_id: applicationId }
      });
      alert('✅ Application deleted successfully!');
      fetchApplications();
      fetchCompanies();
    } catch (error) {
      alert(error.response?.data?.error || '❌ Error deleting application');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-xl">Loading...</div>
    </div>
  );

  const totalApplications = applications.length;
  const placedCount = applications.filter((app) => app.status === 'Placed').length;
  const inProgress = applications.filter((app) => app.status === 'In Progress').length;
  const pendingApplications = totalApplications - placedCount;
  const availableCompanies = companies.filter((company) => !company.applied).length;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-purple-500/30 blur-3xl rounded-full mix-blend-screen" />
        <div className="absolute top-1/3 -right-10 w-96 h-96 bg-pink-500/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[32rem] h-[32rem] bg-blue-500/20 blur-[140px] rounded-full mix-blend-screen" />
      </div>

      {/* Header */}
      <nav className="relative bg-white/10 backdrop-blur-xl border border-white/10 shadow-xl">
        <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/70">Student Experience</p>
            <h1 className="text-3xl font-bold text-white">Welcome back, {user.name?.split(' ')[0] || 'Student'} 👋</h1>
            <p className="text-sm text-white/70 mt-1">
              Track your journey, update progress, and explore new opportunities curated for you.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <div className="text-right text-white/80 text-sm">Current status</div>
              <div className="text-xl font-semibold text-white">{placedCount > 0 ? 'On track to success' : 'Keep exploring!'}</div>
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

      {/* Tabs */}
      <div className="relative max-w-7xl mx-auto px-4 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 border border-white/10 rounded-2xl p-5 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wide text-white/70">Applications</span>
              <span className="text-white/60 text-lg">📬</span>
            </div>
            <div className="mt-4 text-3xl font-bold text-white">{totalApplications}</div>
            <p className="text-xs text-white/60 mt-2">Total jobs you&apos;ve applied to so far</p>
          </div>
          <div className="bg-white/10 border border-white/10 rounded-2xl p-5 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wide text-white/70">Active Progress</span>
              <span className="text-white/60 text-lg">⏳</span>
            </div>
            <div className="mt-4 text-3xl font-bold text-white">{inProgress}</div>
            <p className="text-xs text-white/60 mt-2">Applications currently moving forward</p>
          </div>
          <div className="bg-white/10 border border-white/10 rounded-2xl p-5 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wide text-white/70">Offers</span>
              <span className="text-white/60 text-lg">🎉</span>
            </div>
            <div className="mt-4 text-3xl font-bold text-white">{placedCount}</div>
            <p className="text-xs text-white/60 mt-2">Companies where you&apos;ve been placed</p>
          </div>
          <div className="bg-white/10 border border-white/10 rounded-2xl p-5 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-wide text-white/70">Open Roles</span>
              <span className="text-white/60 text-lg">🚀</span>
            </div>
            <div className="mt-4 text-3xl font-bold text-white">{availableCompanies}</div>
            <p className="text-xs text-white/60 mt-2">New opportunities waiting for your application</p>
          </div>
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          <button 
            onClick={() => setActiveTab('companies')} 
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === 'companies'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'
            }`}
          >
            📋 All Companies
          </button>
          <button 
            onClick={() => setActiveTab('applications')} 
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === 'applications'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'
            }`}
          >
            📊 My Applications
          </button>
          <button 
            onClick={() => setActiveTab('profile')} 
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === 'profile'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10 backdrop-blur'
            }`}
          >
            👤 Profile
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && profile && (
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">My Profile</h2>
                <p className="text-sm text-white/60 mt-1">Keep your academic information up to date for better matches</p>
              </div>
              <button 
                onClick={() => setEditMode(!editMode)} 
                className={`px-4 py-2 rounded-lg font-medium border border-white/20 ${
                  editMode ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-blue-500/80 hover:bg-blue-500 text-white'
                } transition`}
              >
                {editMode ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>
            <form onSubmit={handleUpdateProfile}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium mb-2 text-white/80">Name</label>
                  <input type="text" value={profile.name || ''} disabled className="w-full px-4 py-3 border border-white/10 rounded-lg bg-white/10 text-white" />
                </div>
                <div>
                  <label className="block font-medium mb-2 text-white/80">Email</label>
                  <input type="email" value={profile.email || ''} disabled className="w-full px-4 py-3 border border-white/10 rounded-lg bg-white/10 text-white" />
                </div>
                <div>
                  <label className="block font-medium mb-2 text-white/80">USN</label>
                  <input 
                    type="text" 
                    value={profile.usn || ''} 
                    onChange={(e) => setProfile({...profile, usn: e.target.value})} 
                    disabled={!editMode} 
                    className={`w-full px-4 py-3 border rounded-lg ${
                      editMode ? 'bg-white text-gray-900 border-white/40' : 'bg-white/10 text-white border-white/10'
                    }`} 
                  />
                </div>
                <div>
                  <label className="block font-medium mb-2 text-white/80">Department</label>
                  <input 
                    type="text" 
                    value={profile.department || ''} 
                    onChange={(e) => setProfile({...profile, department: e.target.value})} 
                    disabled={!editMode} 
                    className={`w-full px-4 py-3 border rounded-lg ${
                      editMode ? 'bg-white text-gray-900 border-white/40' : 'bg-white/10 text-white border-white/10'
                    }`} 
                  />
                </div>
                <div>
                  <label className="block font-medium mb-2 text-white/80">CGPA</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    value={profile.cgpa || ''} 
                    onChange={(e) => setProfile({...profile, cgpa: e.target.value})} 
                    disabled={!editMode} 
                    className={`w-full px-4 py-3 border rounded-lg ${
                      editMode ? 'bg-white text-gray-900 border-white/40' : 'bg-white/10 text-white border-white/10'
                    }`} 
                  />
                </div>
                <div>
                  <label className="block font-medium mb-2 text-white/80">Phone</label>
                  <input 
                    type="text" 
                    value={profile.phone || ''} 
                    onChange={(e) => setProfile({...profile, phone: e.target.value})} 
                    disabled={!editMode} 
                    className={`w-full px-4 py-3 border rounded-lg ${
                      editMode ? 'bg-white text-gray-900 border-white/40' : 'bg-white/10 text-white border-white/10'
                    }`} 
                  />
                </div>
              </div>
              {editMode && (
                <button type="submit" className="mt-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-3 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition shadow-lg">
                  Save Changes
                </button>
              )}
            </form>
          </div>
        )}

        {/* Companies Tab */}
        {activeTab === 'companies' && (
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">All Available Companies</h2>
                <p className="text-white/70">Curated opportunities based on your profile</p>
              </div>
              <span className="text-xs uppercase tracking-[0.3em] text-white/60">Updated Daily</span>
            </div>
            
            {companies.length === 0 ? (
              <div className="text-center py-12 text-white/60">
                <p className="text-lg">No companies available at the moment</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.map(company => (
                  <div
                    key={company.id}
                    className="bg-white/10 border border-white/10 rounded-2xl p-6 hover:shadow-2xl hover:border-purple-300/80 transition duration-300 transform hover:-translate-y-1 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white mb-3">{company.name}</h3>
                      <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 border border-white/10">
                        {company.status === 'active' ? 'Open' : 'Closed'}
                      </span>
                    </div>
                    <div className="space-y-2 text-white/70">
                      <p><span className="text-white font-semibold">Role:</span> {company.role_offered}</p>
                      <p><span className="text-white font-semibold">Package:</span> {company.package_offered}</p>
                      <p><span className="text-white font-semibold">Location:</span> {company.location}</p>
                      <p><span className="text-white font-semibold">Required CGPA:</span> {company.eligibility_cgpa}</p>
                    </div>
                    
                    <div className="mt-4">
                      {company.applied ? (
                        <div>
                          <div className="bg-white/15 text-white py-2 px-4 rounded-lg text-center font-medium mb-2 border border-white/10">
                            ✓ Applied
                          </div>
                          {company.application_status && (
                            <span
                              className={`block text-center text-sm px-3 py-2 rounded-lg font-medium ${
                                company.application_status === 'Placed'
                                  ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-400/40'
                                  : company.application_status === 'Rejected'
                                  ? 'bg-red-500/15 text-red-200 border border-red-400/30'
                                  : company.application_status === 'In Progress'
                                  ? 'bg-amber-500/20 text-amber-100 border border-amber-400/40'
                                  : 'bg-blue-500/20 text-blue-100 border border-blue-400/40'
                              }`}
                            >
                              {STATUS_LABELS[company.application_status] || company.application_status}
                            </span>
                          )}
                        </div>
                      ) : (
                        <button 
                          onClick={() => handleApply(company.id)} 
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-2.5 rounded-xl font-medium transition shadow-lg"
                        >
                          Apply Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">My Applications</h2>
                <p className="text-white/70 mt-1">Track and update your application statuses</p>
              </div>
              <button 
                onClick={() => { fetchApplications(); fetchCompanies(); }}
                className="bg-blue-500/80 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-500 transition flex items-center gap-2 shadow-lg border border-white/20"
              >
                🔄 Refresh
              </button>
            </div>
            
            {applications.length === 0 ? (
              <div className="text-center py-12 text-white/60">
                <p className="text-lg">You haven't applied to any companies yet</p>
                <button 
                  onClick={() => setActiveTab('companies')} 
                  className="mt-4 bg-gradient-to-r from-blue-600 to-purple-500 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-600 transition shadow-lg"
                >
                  Browse Companies
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white/10 border border-white/5 text-white/80">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Company</th>
                      <th className="px-4 py-3 text-left font-semibold">Role</th>
                      <th className="px-4 py-3 text-left font-semibold">Package</th>
                      <th className="px-4 py-3 text-left font-semibold">Status</th>
                      <th className="px-4 py-3 text-left font-semibold">Applied Date</th>
                      <th className="px-4 py-3 text-left font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/5 text-white/80">
                    {applications.map(app => (
                      <tr key={app.id} className="border-b border-white/5 hover:bg-white/10 transition">
                        <td className="px-4 py-4 font-semibold text-white">{app.company_name}</td>
                        <td className="px-4 py-4">{app.role_offered}</td>
                        <td className="px-4 py-4">{app.package_offered}</td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            app.status === 'Placed' ? 'bg-green-100 text-green-800' :
                            app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                            app.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {STATUS_LABELS[app.status] || app.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">{new Date(app.applied_at).toLocaleDateString()}</td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setStatusModal({ 
                                applicationId: app.id, 
                                companyName: app.company_name,
                                currentStatus: app.status, 
                                newStatus: app.status 
                              })}
                              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg border border-white/20"
                            >
                              Update
                            </button>
                            <button
                              onClick={() => handleDeleteApplication(app.id, app.company_name)}
                              className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-lg border border-white/20"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Status Update Modal */}
      {statusModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold mb-4 text-white">Update Application Status</h3>
            <p className="text-white/80 mb-2">Company: <strong>{statusModal.companyName}</strong></p>
            <p className="text-white/70 mb-6">
              Current Status: <strong className="text-white">{STATUS_LABELS[statusModal.currentStatus] || statusModal.currentStatus}</strong>
            </p>
            
            <label className="block font-medium mb-3 text-white/80">Select New Status:</label>
            <select
              value={statusModal.newStatus}
              onChange={(e) => setStatusModal({ ...statusModal, newStatus: e.target.value })}
              className="w-full px-4 py-3 border border-white/10 bg-white text-gray-900 rounded-lg mb-6 focus:ring-2 focus:ring-blue-500/70"
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="flex gap-3">
              <button
                onClick={handleUpdateStatus}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition shadow-lg"
              >
                Update Status
              </button>
              <button
                onClick={() => setStatusModal(null)}
                className="flex-1 bg-white/10 text-white py-3 rounded-lg font-medium hover:bg-white/20 transition border border-white/10"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
