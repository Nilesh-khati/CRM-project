import { useState, useEffect } from 'react';
import svgPaths from "./imports/svg-fcs5fiad5s";
import { LeadsPage } from './components/LeadsPage';
import { EmployeesPage } from './components/EmployeesPage';
import { LogoutModal } from './components/LogoutModal';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { ProfilePage } from './components/ProfilePage';
import { getToken, authAPI, userAPI } from './services/api';
import { leadsAPI } from './services/api';
import { employeesAPI } from './services/api';
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState('login');
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    profileImage: null
  });
  const [stats, setStats] = useState({ leads: 0, employees: 0 });
  const [loading, setLoading] = useState(true);

  // Check authentication on mount
  useEffect(() => {
    const token = getToken();
    if (token) {
      fetchUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch user profile
  const fetchUserProfile = async () => {
    try {
      const userData = await userAPI.getProfile();
      // Split name into firstName and lastName
      const nameParts = (userData.name || '').split(' ');
      setUser({
        firstName: nameParts[0] || '',
        lastName: nameParts.slice(1).join(' ') || '',
        email: userData.email || '',
        phone: userData.phone || '',
        company: userData.company || '',
        position: userData.position || '',
        profileImage: userData.profileImage || null
      });
      setIsAuthenticated(true);
    } catch (err) {
      console.error('Error fetching user profile:', err);
      authAPI.logout();
    } finally {
      setLoading(false);
    }
  };

  // Fetch dashboard stats
  useEffect(() => {
    if (isAuthenticated) {
      fetchStats();
    }
  }, [isAuthenticated]);

  const fetchStats = async () => {
    try {
      const [leadsCount, employeesCount] = await Promise.all([
        leadsAPI.getCount(),
        employeesAPI.getCount()
      ]);
      setStats({
        leads: leadsCount.count || 0,
        employees: employeesCount.count || 0
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const getInitials = () => {
    if (!user.firstName && !user.lastName) return 'U';
    const firstInitial = user.firstName.charAt(0).toUpperCase() || '';
    const lastInitial = user.lastName.charAt(0).toUpperCase() || '';
    return `${firstInitial}${lastInitial}` || 'U';
  };
  const handleNavClick = (item) => {
    if (item === 'logout') {
      setIsLogoutModalOpen(true);
    }
    else {
      setActiveNav(item);
    }
  };
  const handleLogin = (userData) => {
    // Split name into firstName and lastName
    const nameParts = (userData.name || '').split(' ');
    setUser({
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || '',
      email: userData.email || '',
      phone: userData.phone || '',
      company: userData.company || '',
      position: userData.position || '',
      profileImage: userData.profileImage || null
    });
    setIsAuthenticated(true);
    fetchStats();
  };
  const handleRegister = (userData) => {
    // Split name into firstName and lastName
    const nameParts = (userData.name || '').split(' ');
    setUser({
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || '',
      email: userData.email || '',
      phone: userData.phone || '',
      company: userData.company || '',
      position: userData.position || '',
      profileImage: userData.profileImage || null
    });
    setIsAuthenticated(true);
    fetchStats();
  };
  const handleLogout = () => {
    authAPI.logout();
    setIsAuthenticated(false);
    setActiveNav('dashboard');
    setUser({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      position: '',
      profileImage: null
    });
  };
  // Show loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#fbfbfb] flex items-center justify-center">
        <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77]">Loading...</p>
      </div>
    );
  }
  // Show auth screens if not authenticated
  if (!isAuthenticated) {
    if (authView === 'login') {
      return <LoginPage onLogin={handleLogin} onSwitchToRegister={() => setAuthView('register')} />;
    }
    else {
      return <RegisterPage onRegister={handleRegister} onSwitchToLogin={() => setAuthView('login')} />;
    }
  }
  return (<div className="bg-[#fbfbfb] min-h-screen flex flex-col lg:flex-row">
    {/* Sidebar */}
    <aside className="bg-white border-2 border-[#e8e8ea] w-full lg:w-[257px] lg:min-h-screen flex-shrink-0">
      <div className="p-5 lg:p-6">
        {/* Connect CRM Button */}
        <button className="bg-[#ff3a3a] w-full rounded-[10px] px-[44px] py-[14px] hover:bg-[#e63333] transition-colors mb-10">
          <p className="font-['Inter:Bold',sans-serif] font-bold text-[15px] text-white">Connect CRM</p>
        </button>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-[17px]">
          {/* Dashboard */}
          <div className={`rounded-[7px] cursor-pointer transition-colors ${activeNav === 'dashboard' ? 'bg-[#fff6f6]' : 'hover:bg-gray-50'}`} onClick={() => handleNavClick('dashboard')}>
            <div className="flex items-center gap-[13px] p-[9px]">
              <div className="shrink-0 size-[26px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                  <path d={svgPaths.p31c55c00} fill={activeNav === 'dashboard' ? '#FF0000' : '#888888'} />
                </svg>
              </div>
              <p className={`font-['Inter:Medium',sans-serif] font-medium text-[19px] ${activeNav === 'dashboard' ? 'text-[#2c2c2c]' : 'text-[#888888]'}`}>Dashboard</p>
            </div>
          </div>

          {/* Leads */}
          <div className={`rounded-[7px] cursor-pointer transition-colors ${activeNav === 'leads' ? 'bg-[#fff6f6]' : 'hover:bg-gray-50'}`} onClick={() => handleNavClick('leads')}>
            <div className="flex items-center gap-[13px] p-[9px]">
              <div className="shrink-0 size-[26px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                  <g>
                    <mask height="30" id="mask0_1_4702" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
                      <rect fill="var(--fill-0, #D9D9D9)" height="30" width="30" />
                    </mask>
                    <g mask="url(#mask0_1_4702)">
                      <path d={svgPaths.p328a3c00} fill={activeNav === 'leads' ? '#FF0000' : '#888888'} />
                    </g>
                  </g>
                </svg>
              </div>
              <p className={`font-['Inter:Medium',sans-serif] font-medium text-[19px] ${activeNav === 'leads' ? 'text-[#2c2c2c]' : 'text-[#888888]'}`}>Leads</p>
            </div>
          </div>

          {/* Employee */}
          <div className={`rounded-[7px] cursor-pointer transition-colors ${activeNav === 'employee' ? 'bg-[#fff6f6]' : 'hover:bg-gray-50'}`} onClick={() => handleNavClick('employee')}>
            <div className="flex items-center gap-[13px] p-[9px]">
              <div className="shrink-0 size-[26px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                  <g>
                    <mask height="30" id="mask0_1_4698" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
                      <rect fill="var(--fill-0, #D9D9D9)" height="30" width="30" />
                    </mask>
                    <g mask="url(#mask0_1_4698)">
                      <path d={svgPaths.p399101c0} fill={activeNav === 'employee' ? '#FF0000' : '#888888'} />
                    </g>
                  </g>
                </svg>
              </div>
              <p className={`font-['Inter:Medium',sans-serif] font-medium text-[19px] ${activeNav === 'employee' ? 'text-[#2c2c2c]' : 'text-[#888888]'}`}>Employee</p>
            </div>
          </div>

          {/* Logout */}
          <div className="rounded-[7px] cursor-pointer transition-colors hover:bg-gray-50" onClick={() => handleNavClick('logout')}>
            <div className="flex items-center gap-[13px] p-[9px]">
              <div className="shrink-0 size-[26px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                  <g>
                    <mask height="30" id="mask0_1_4706" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
                      <rect fill="var(--fill-0, #D9D9D9)" height="30" width="30" />
                    </mask>
                    <g mask="url(#mask0_1_4706)">
                      <path d={svgPaths.p28e6a800} fill="#888888" />
                    </g>
                  </g>
                </svg>
              </div>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#888888] text-[19px]">Logout</p>
            </div>
          </div>
        </nav>
      </div>
    </aside>

    {/* Main Content */}
    <main className="flex-1 p-5 lg:p-9">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row gap-3 mb-10">
        {/* Search Bar */}
        <div className="bg-white border-2 border-zinc-200 rounded-[7px] flex items-center justify-between p-[9px] flex-1">
          <input type="text" placeholder="Search" className="font-['Inter:Medium',sans-serif] font-medium text-[15px] bg-transparent outline-none border-none w-full text-[#888888] placeholder:text-[#888888]" />
          <div className="shrink-0 size-[34px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
              <g>
                <mask height="40" id="mask0_1_4712" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="40" x="0" y="0">
                  <rect fill="var(--fill-0, #D9D9D9)" height="40" width="40" />
                </mask>
                <g mask="url(#mask0_1_4712)">
                  <path d={svgPaths.pdc9a080} fill="var(--fill-0, #888888)" />
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* User Profile */}
        <div
          onClick={() => handleNavClick('profile')}
          className="bg-white border border-zinc-200 rounded-[7px] flex items-center gap-[20px] px-[17px] py-[9px] w-full md:w-auto cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <p className="font-['Inter:Medium',sans-serif] font-medium text-[19px] text-black">
            {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : 'User'}
          </p>
          {user.profileImage ? (
            <img
              src={user.profileImage}
              alt="Profile"
              className="rounded-full size-[43px] object-cover border border-zinc-200"
            />
          ) : (
            <div className="rounded-full shrink-0 size-[43px] bg-[#ff3a3a] border border-zinc-200 flex items-center justify-center">
              <span className="font-['Inter:Bold',sans-serif] font-bold text-[16px] text-white">
                {getInitials()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="flex flex-col gap-[38px]">
        {activeNav === 'dashboard' && (<>
          {/* Header */}
          <div className="flex flex-col gap-[7px]">
            <h1 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[27px] lg:text-[34px] text-black">CRM Admin Dashboard</h1>
            <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77] text-[15px]">Total number of Subadmin in CRM.</p>
          </div>

          {/* Stats Cards */}
          <div className="flex flex-wrap gap-4">
            {/* Leads Card */}
            <div className="bg-white border-2 border-zinc-200 rounded-[14px] p-[26px] flex flex-col gap-[28px] inline-flex">
              <div className="flex flex-col gap-[7px]">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[#2c2c2c] text-[30px]">Leads</p>
                <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77] text-[15px]">Total number of leads in CRM.</p>
              </div>
              <p className="font-['Inter:Bold',sans-serif] font-bold text-[#2c2c2c] text-[36px]">{stats.leads}</p>
            </div>

            {/* Employees Card */}
            <div className="bg-white border-2 border-zinc-200 rounded-[14px] p-[26px] flex flex-col gap-[28px] inline-flex">
              <div className="flex flex-col gap-[7px]">
                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[#2c2c2c] text-[30px]">Employees</p>
                <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77] text-[15px]">Total number of employees in CRM.</p>
              </div>
              <p className="font-['Inter:Bold',sans-serif] font-bold text-[#2c2c2c] text-[36px]">{stats.employees}</p>
            </div>
          </div>
        </>)}

        {activeNav === 'leads' && <LeadsPage />}

        {activeNav === 'employee' && (<EmployeesPage />)}

        {activeNav === 'profile' && <ProfilePage user={user} setUser={setUser} />}
      </div>
    </main>

    {/* Logout Modal */}
    <LogoutModal isOpen={isLogoutModalOpen} onClose={() => setIsLogoutModalOpen(false)} onConfirm={handleLogout} />
  </div>);
}
