import { X } from "lucide-react";

export function ProjectModal({ project, onClose }) {
  return (
    <>
      {project && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} 案例视频播放`}
          onClick={() => onClose()}
        >
          <div className="project-modal-panel" onClick={(event) => event.stopPropagation()}>
            <button
              className="project-modal-close"
              type="button"
              aria-label="关闭视频弹窗"
              onClick={() => onClose()}
            >
              <X size={22} />
            </button>
            <div className="project-modal-meta">
              <p>{project.type}</p>
              <h2>{project.title}</h2>
              <span>{project.summary}</span>
            </div>
            <video
              className="project-modal-video"
              src={project.video}
              controls
              autoPlay
              playsInline
              poster={project.poster}
              preload="metadata"
            />
          </div>
        </div>
      )}    </>
  );
}