import { Play } from "lucide-react";
import { BorderGlow } from "./BorderGlow.jsx";

function ProjectPoster({ project }) {
  if (project.poster) {
    return (
      <img
        className="project-poster"
        src={project.poster}
        alt={`${project.title} 案例封面`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className="project-poster project-poster-fallback" aria-hidden="true">
      <b className="project-poster-label">{project.type.split(" / ")[0]}</b>
      <strong className="project-poster-title">{project.title}</strong>
      <i className="project-poster-stat">{project.stat}</i>
    </div>
  );
}

export function ProjectsSection({ projects, onProjectOpen }) {
  return (
    <section className="projects section-block" id="projects">
      <div className="container section-head">
        <p className="section-kicker">Selected Projects</p>
        <h2>精选项目与商业试稿</h2>
        <p>
          点击卡片播放完整案例视频。列表区使用轻量封面展示，避免大视频提前加载，保证页面滚动与首屏打开更顺滑。
        </p>
      </div>

      <div className="container project-grid">
        {projects.map((project) => (
          <BorderGlow
            className={`glow-card-frame project-glow tone-${project.tone}`}
            key={project.title}
            role="button"
            tabIndex={0}
            aria-label={`播放 ${project.title} 案例视频`}
            onClick={() => onProjectOpen(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onProjectOpen(project);
              }
            }}
            edgeSensitivity={24}
            glowRadius={42}
            glowIntensity={0.88}
            fillOpacity={0.22}
          >
            <article className={`project-card tone-${project.tone}`}>
              <div className="project-visual">
                <ProjectPoster project={project} />
                <div className="scan-line" />
                <span>{project.stat}</span>
                <div className="project-open-hint" aria-hidden="true">
                  <Play size={15} />
                  播放案例
                </div>
              </div>
              <div className="project-info">
                <p>{project.type}</p>
                <h3>{project.title}</h3>
                <span>{project.summary}</span>
              </div>
            </article>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}