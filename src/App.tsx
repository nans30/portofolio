import { useCallback, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { StackSection } from './components/StackSection';
import { WorksSection } from './components/WorksSection';
import {
  PortfolioProject,
  ProjectCategory,
  PROJECTS,
} from './data/portfolio';

const PAGE_SIZE = 5;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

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
      setSelectedProjectId(project.id);
    },
    []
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
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Navbar />

      <main className="flex-1">
        <HeroSection />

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

        <AboutSection />

        <StackSection />

        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        currentIndex={selectedIndex}
        totalFiltered={filteredProjects.length}
        onClose={handleCloseModal}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
}
