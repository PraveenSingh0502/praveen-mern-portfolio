import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api, { getErrorMessage } from '../api/api';
import AdminLogin from '../components/admin/AdminLogin';
import AdminLayout from '../components/admin/AdminLayout';
import DashboardOverview from '../components/admin/DashboardOverview';
import ProjectsManager from '../components/admin/ProjectsManager';
import MessagesManager from '../components/admin/MessagesManager';
import ProfileManager from '../components/admin/ProfileManager';
import ExperienceManager from '../components/admin/ExperienceManager';
import SkillsManager from '../components/admin/SkillsManager';

const AdminPage = () => {
  const { admin, loading: authLoading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [dataLoading, setDataLoading] = useState(false);

  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [skills, setSkills] = useState([]);
  const [profile, setProfile] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    if (!admin) return;
    setDataLoading(true);
    try {
      const [portfolioRes, messagesRes] = await Promise.all([
        api.get('/portfolio'),
        api.get('/messages'),
      ]);
      setProfile(portfolioRes.data.profile || null);
      setProjects(portfolioRes.data.projects || []);
      setExperiences(portfolioRes.data.experiences || []);
      setSkills(portfolioRes.data.skills || []);
      setMessages(messagesRes.data || []);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to load dashboard data.'));
    } finally {
      setDataLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060911]">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
      </div>
    );
  }

  if (!admin) {
    return <AdminLogin />;
  }

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <AdminLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      unreadCount={unreadCount}
      admin={admin}
      onLogout={logout}
    >
      {dataLoading && !profile && projects.length === 0 ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
        </div>
      ) : (
        <>
          {activeTab === 'overview' && (
            <DashboardOverview
              projects={projects}
              messages={messages}
              experiences={experiences}
              skills={skills}
              profile={profile}
              onNavigate={setActiveTab}
            />
          )}
          {activeTab === 'projects' && (
            <ProjectsManager projects={projects} onRefresh={fetchDashboardData} />
          )}
          {activeTab === 'messages' && (
            <MessagesManager messages={messages} onRefresh={fetchDashboardData} />
          )}
          {activeTab === 'profile' && (
            <ProfileManager profile={profile} onRefresh={fetchDashboardData} />
          )}
          {activeTab === 'experience' && (
            <ExperienceManager experiences={experiences} onRefresh={fetchDashboardData} />
          )}
          {activeTab === 'skills' && (
            <SkillsManager skills={skills} onRefresh={fetchDashboardData} />
          )}
        </>
      )}
    </AdminLayout>
  );
};

export default AdminPage;
