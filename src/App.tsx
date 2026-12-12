import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackToTopButton } from './components/BackToTopButton';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StackSection } from './components/StackSection';
import { WorksSection } from './components/WorksSection';
import {
  PortfolioProject,
  ProjectCategory,
  PROJECTS,
} from './data/portfolio';

const LazyProjectModal = lazy(() =>
  import('./components/ProjectModal').then((mod) => ({
    default: mod.ProjectModal,
  }))
);

const PAGE_SIZE = 4;
const THEME_STORAGE_KEY = 'ciaran-theme';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors in sandboxed iframes
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStartIndex = (safePage - 1) * PAGE_SIZE;

  const paginatedProjects = useMemo(() => {
    return filteredProjects.slice(pageStartIndex, pageStartIndex + PAGE_SIZE);
  }, [filteredProjects, pageStartIndex]);

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [filteredProjects, selectedProjectId]);

  const activeProject: PortfolioProject | null =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handleSelectCategory = useCallback((category: ProjectCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setSelectedProjectId(null);
  }, []);

  const handleOpenProject = useCallback(
    (project: PortfolioProject, triggerEl: HTMLElement | null) => {
      lastTriggerRef.current = triggerEl;
      if (
        activeCategory !== 'all' &&
        project.category !== activeCategory
      ) {
        setActiveCategory('all');
        setCurrentPage(1);
      }
      setSelectedProjectId(project.id);
    },
    [activeCategory]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handlePrevious = useCallback(() => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIdx].id);
    setCurrentPage(Math.floor(prevIdx / PAGE_SIZE) + 1);
  }, [filteredProjects, selectedIndex]);

  const handleNext = useCallback(() => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
    setCurrentPage(Math.floor(nextIdx / PAGE_SIZE) + 1);
  }, [filteredProjects, selectedIndex]);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink dark:bg-[#0B0D0F] dark:text-paper transition-colors duration-200">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="flex-1">
        <HeroSection onOpenProject={handleOpenProject} />

        <AboutSection />

        <WorksSection
          projects={paginatedProjects}
          totalFilteredCount={filteredProjects.length}
          totalCount={PROJECTS.length}
          currentPage={safePage}
          totalPages={totalPages}
          pageStartIndex={pageStartIndex}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onPageChange={setCurrentPage}
          onOpenProject={handleOpenProject}
        />

        <StackSection />

        <ContactSection />
      </main>

      <Footer />

      <BackToTopButton />

      {activeProject && (
        <Suspense fallback={null}>
          <LazyProjectModal
            project={activeProject}
            currentIndex={selectedIndex}
            totalFiltered={filteredProjects.length}
            onClose={handleCloseModal}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        </Suspense>
      )}
    </div>
  );
}
