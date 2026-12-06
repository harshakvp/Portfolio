"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/lib/data";

type ProjectDialogProps = {
  project: Project;
  onClose: () => void;
};

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="detail-block">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="dialog-topline">
          <span className="eyebrow"><i />PROJECT {project.number} / TECHNICAL OVERVIEW</span>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close project details">
            <X size={20} />
          </button>
        </div>
        <div className="dialog-heading">
          <div>
            <span className="project-category">{project.category}</span>
            <h2 id="dialog-title">{project.title}</h2>
            <p className="dialog-duration">{project.duration}</p>
          </div>
          {project.status && <span className="status-pill">{project.status}</span>}
        </div>
        <p className="dialog-overview">{project.overview}</p>

        <div className="dialog-detail-grid">
          <div className="detail-block detail-objective">
            <h3>Objective</h3>
            <p>{project.objective}</p>
          </div>
          <DetailList title="My contributions" items={project.contributions} />
          <DetailList title="Implementation" items={project.implementation} />
          <DetailList title="Results & evidence" items={project.results} />
        </div>

        <div className="dialog-tech">
          <h3>Technologies</h3>
          <div className="tag-list">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>

        {project.note && <p className="project-note">{project.note}</p>}
        <div className="dialog-actions">
          {project.github ? (
            <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">
              <Github size={16} /> View GitHub <ArrowUpRight size={15} />
            </a>
          ) : null}
          {project.resource && (
            <a className="button button-outline" href={project.resource.url} target="_blank" rel="noreferrer">
              <ExternalLink size={15} /> {project.resource.label}
            </a>
          )}
          <button className="text-action" type="button" onClick={onClose}>Close details <span>↗</span></button>
        </div>
      </section>
    </div>
  );
}
