import { Link, router } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { FrontendProject } from '@/data/frontend-projects';
import { show } from '@/routes/projects';

export interface ProjectPanelsLabels {
    visit: string;
    visitSite: string;
    newTab: string;
    site: string;
}

const PROJECT_EXIT_DURATION = 480;

function ProjectPanel({
    project,
    total,
    labels,
}: {
    project: FrontendProject;
    total: number;
    labels: ProjectPanelsLabels;
}) {
    const [isLeaving, setIsLeaving] = useState(false);
    const timeoutRef = useRef<number | undefined>(undefined);
    const caseStudyUrl = show.url(project.slug);

    useEffect(() => {
        return () => window.clearTimeout(timeoutRef.current);
    }, []);

    const handleCaseStudyClick = (event: MouseEvent<Element>) => {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        if (isLeaving) {
            return;
        }

        setIsLeaving(true);

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            router.visit(caseStudyUrl);

            return;
        }

        timeoutRef.current = window.setTimeout(() => {
            router.visit(caseStudyUrl);
        }, PROJECT_EXIT_DURATION);
    };

    return (
        <article
            className={`archive-entry ${isLeaving ? 'is-leaving' : ''}`}
            aria-labelledby={`project-${project.slug}`}
        >
            <p className="archive-entry__index">
                <strong>{project.number}</strong>
                <span>/ {String(total).padStart(2, '0')}</span>
            </p>

            <Link
                href={caseStudyUrl}
                onClick={handleCaseStudyClick}
                className="archive-entry__shot"
                tabIndex={-1}
            >
                <span className="archive-entry__caption" aria-hidden="true">
                    {project.host}
                </span>
                <span className="archive-entry__frame">
                    <img
                        src={project.screenshot}
                        alt={project.screenshotAlt}
                        width={1440}
                        height={900}
                        loading="lazy"
                        decoding="async"
                    />
                </span>
            </Link>

            <div className="archive-entry__body">
                <p className="archive-entry__category">{project.category}</p>
                <h3
                    id={`project-${project.slug}`}
                    className="archive-entry__title"
                >
                    <Link href={caseStudyUrl} onClick={handleCaseStudyClick}>
                        {project.name}
                    </Link>
                </h3>
                <p className="archive-entry__description">
                    {project.description}
                </p>

                <dl className="archive-entry__facts">
                    <dt>{labels.site}</dt>
                    <dd>{project.host}</dd>
                </dl>

                <div className="archive-entry__actions">
                    <Link
                        href={caseStudyUrl}
                        onClick={handleCaseStudyClick}
                        className="archive-link archive-link--primary"
                        aria-label={`${labels.visit}: ${project.name}`}
                    >
                        {labels.visit}
                        <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="archive-link archive-link--secondary"
                    >
                        {labels.visitSite}
                        <span className="sr-only">
                            {project.name} ({labels.newTab})
                        </span>
                        <ArrowUpRight aria-hidden="true" size={16} />
                    </a>
                </div>
            </div>
        </article>
    );
}

export default function ProjectPanels({
    projects,
    labels,
}: {
    projects: FrontendProject[];
    labels: ProjectPanelsLabels;
}) {
    return (
        <div className="archive-list">
            {projects.map((project) => (
                <ProjectPanel
                    key={project.url}
                    project={project}
                    total={projects.length}
                    labels={labels}
                />
            ))}
        </div>
    );
}
