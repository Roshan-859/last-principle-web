import React from 'react';
import { siteContent, type EditableLink } from '../data/siteContent';
import { PlaceholderBadge } from './PlaceholderBadge';

const ProjectLinkField: React.FC<{ item: EditableLink }> = ({ item }) => {
  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link-btn"
      >
        <span>{item.label}</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    );
  }

  return (
    <div className="project-link-placeholder">
      <span className="project-link-placeholder__title">{item.label}</span>
      <span className="project-link-placeholder__note">{item.placeholderNote}</span>
    </div>
  );
};

export const ProjectSection: React.FC = () => {
  const { project } = siteContent;

  return (
    <section id="project" tabIndex={-1} className="section section--atlantic">
      <div className="container">
        <div className="project-header reveal-on-scroll">
          <div>
            <span className="section-index section-index--dark">{project.sectionIndex}</span>
            <h2 className="section-heading section-heading--dark">{project.heading}</h2>
          </div>
          <span className="project-status-pill">{project.statusLabel}</span>
        </div>

        <div className="project-dossier reveal-on-scroll">
          {/* Top identity row: Project Name + One-line Description */}
          <div className="project-identity">
            <div className="project-field-header">
              <span className="field-label field-label--dark">Project name</span>
              {project.name.isPlaceholder && (
                <PlaceholderBadge label="Editable project title" tone="dark" />
              )}
            </div>
            <h3 className={`project-name ${project.name.isPlaceholder ? 'is-placeholder-copy--dark' : ''}`}>
              {project.name.value}
            </h3>

            <div className="project-oneliner-block">
              <div className="project-field-header">
                <span className="field-label field-label--dark">One-line description</span>
                {project.oneLineDescription.isPlaceholder && (
                  <PlaceholderBadge label="Editable summary" tone="dark" />
                )}
              </div>
              <p
                className={`project-oneliner ${
                  project.oneLineDescription.isPlaceholder ? 'is-placeholder-copy--dark' : ''
                }`}
              >
                {project.oneLineDescription.value}
              </p>
            </div>
          </div>

          {/* Problem & Proposed Solution Grid */}
          <div className="project-spec-grid">
            <div className="project-spec-cell">
              <div className="project-field-header">
                <span className="field-label field-label--dark">01 / Problem being addressed</span>
                {project.problem.isPlaceholder && (
                  <PlaceholderBadge label="Editable problem" tone="dark" />
                )}
              </div>
              <p className={`project-spec-copy ${project.problem.isPlaceholder ? 'is-placeholder-copy--dark' : ''}`}>
                {project.problem.value}
              </p>
            </div>

            <div className="project-spec-cell">
              <div className="project-field-header">
                <span className="field-label field-label--dark">02 / Proposed solution</span>
                {project.proposedSolution.isPlaceholder && (
                  <PlaceholderBadge label="Editable solution" tone="dark" />
                )}
              </div>
              <p
                className={`project-spec-copy ${
                  project.proposedSolution.isPlaceholder ? 'is-placeholder-copy--dark' : ''
                }`}
              >
                {project.proposedSolution.value}
              </p>
            </div>
          </div>

          {/* Languages & Links row */}
          <div className="project-meta-row">
            <div className="project-languages">
              <div className="project-field-header">
                <span className="field-label field-label--dark">Languages supported</span>
                {project.languagesSupported.isPlaceholder && (
                  <PlaceholderBadge label="Editable languages" tone="dark" />
                )}
              </div>
              <p
                className={`project-languages-value ${
                  project.languagesSupported.isPlaceholder ? 'is-placeholder-copy--dark' : ''
                }`}
              >
                {project.languagesSupported.value}
              </p>
            </div>

            <div className="project-links-group">
              <ProjectLinkField item={project.demoLink} />
              <ProjectLinkField item={project.sourceCodeLink} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
