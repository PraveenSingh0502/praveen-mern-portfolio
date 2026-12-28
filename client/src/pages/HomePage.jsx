import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import api from '../api/api';
import {
  fallbackExperiences,
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
} from '../data/fallbackData';
import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
  const [data, setData] = useState({
    profile: fallbackProfile,
    skills: fallbackSkills,
    experiences: fallbackExperiences,
    projects: fallbackProjects,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadPortfolio = async () => {
      try {
        const { data: payload } = await api.get('/portfolio');
        if (!active) return;

        setData({
          profile: payload.profile || fallbackProfile,
          skills: payload.skills?.length ? payload.skills : fallbackSkills,
          experiences: payload.experiences?.length ? payload.experiences : fallbackExperiences,
          projects: payload.projects?.length ? payload.projects : fallbackProjects,
        });
      } catch (err) {
        // Gracefully keep fallback portfolio data if API/DB is unreachable
        console.warn('Using fallback portfolio data:', err?.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPortfolio();
    return () => {
      active = false;
    };
  }, []);

  if (loading && !data.profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060911]">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#060911] ambient-glow">
      <ScrollProgress />
      <Navbar profile={data.profile} />

      <main>
        <Hero
          profile={data.profile}
          stats={{
            projectCount: data.projects.length,
            skillCount: data.skills.length,
          }}
        />
        <About profile={data.profile} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience experiences={data.experiences} />
        <Contact profile={data.profile} />
      </main>

      <Footer profile={data.profile} />
    </div>
  );
};

export default HomePage;
