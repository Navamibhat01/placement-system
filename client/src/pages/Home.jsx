import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center p-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-24 w-80 h-80 bg-purple-500/30 blur-[140px] rounded-full mix-blend-screen" />
        <div className="absolute top-1/3 right-0 w-[28rem] h-[28rem] bg-blue-500/25 blur-[140px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] bg-pink-500/20 blur-[160px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative max-w-5xl w-full text-white">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm uppercase tracking-[0.4em] text-white/70 mb-6">
            <span role="img" aria-hidden="true">🎓</span>
            Placement Portal
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">Campus Opportunities</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mt-4">
            Track applications, collaborate with recruiters, and celebrate your placement journey in one beautiful dashboard.
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <Link to="/login?role=student">
            <div className="group relative bg-white/10 border border-white/15 p-10 rounded-3xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-center relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg shadow-purple-500/30">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Student Portal</h2>
                <p className="text-white/70 mb-6">Browse companies, apply for positions, and track your applications effortlessly.</p>
                <div className="flex items-center justify-center text-white font-semibold">
                  <span className="mr-2">Get Started</span>
                  <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
          
          <Link to="/login?role=admin">
            <div className="group relative bg-white/10 border border-white/15 p-10 rounded-3xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/25">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-center relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg shadow-blue-500/30">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Admin Portal</h2>
                <p className="text-white/70 mb-6">Manage students, companies, and generate placement reports with confidence.</p>
                <div className="flex items-center justify-center text-white font-semibold">
                  <span className="mr-2">Access Dashboard</span>
                  <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Footer Section */}
        <div className="text-center bg-white/10 border border-white/10 backdrop-blur-sm rounded-2xl p-6">
          <p className="text-white/80 text-lg">
            New here?{' '}
            <Link to="/signup" className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 transition-all">
              Create your account →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
