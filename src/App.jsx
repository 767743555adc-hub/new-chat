import { useCallback, useRef, useState } from "react";
import {
  AboutSection,
  ContactSection,
  HeroSection,
  LiquidBackdrop,
  NavBar,
  ProjectModal,
  ProjectsSection,
  StrengthsSection,
} from "./components";
import {
  experiences,
  metrics,
  MODAL_MUSIC_VOLUME,
  MUSIC_VOLUME,
  navItems,
  projects,
  strengths,
  tags,
} from "./data/portfolio";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";
import { useModalLock } from "./hooks/useModalLock";
import { usePortfolioMotion } from "./hooks/usePortfolioMotion";

function App() {
  const backgroundMusicRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  useBackgroundMusic({
    audioRef: backgroundMusicRef,
    isDucked: Boolean(activeProject),
    normalVolume: MUSIC_VOLUME,
    duckedVolume: MODAL_MUSIC_VOLUME,
  });
  usePortfolioMotion();
  useModalLock(Boolean(activeProject), closeProject);

  return (
    <main>
      <div className="opening-curtain" aria-hidden="true">
        <span>AIGC PORTFOLIO</span>
      </div>
      <audio
        ref={backgroundMusicRef}
        className="background-music"
        src="/media/background-music.ogg"
        autoPlay
        loop
        preload="none"
      />
      <NavBar navItems={navItems} />
      <HeroSection />
      <LiquidBackdrop />
      <AboutSection metrics={metrics} experiences={experiences} />
      <ProjectsSection projects={projects} onProjectOpen={setActiveProject} />
      <StrengthsSection strengths={strengths} tags={tags} />
      <ContactSection />
      <ProjectModal project={activeProject} onClose={closeProject} />
    </main>
  );
}

export default App;