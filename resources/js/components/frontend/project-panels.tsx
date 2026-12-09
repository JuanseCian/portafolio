import { Link, router } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { show } from '@/routes/projects';

export interface PanelProject {
    slug: string;
    number: string;
    name: string;
    category: string;
    description: string;
    url: string;
    host: string;
    mark: string;
    logo: string;
}

export interface ProjectPanelsLabels {
    visit: string;
}

const PROJECT_EXIT_DURATION = 480;

function ProjectPanel({
    project,
    index,
    labels,
}: {
    project: PanelProject;
    index: number;
    labels: ProjectPanelsLabels;
}) {
    const [isLeaving, setIsLeaving] = useState(false);
    const timeoutRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        return () => window.clearTimeout(timeoutRef.current);
    }, []);

    const handleClick = (event: MouseEvent<Element>) => {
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
            router.visit(show.url(project.slug));

            return;
        }

        timeoutRef.current = window.setTimeout(() => {
            router.visit(show.url(project.slug));
        }, PROJECT_EXIT_DURATION);
    };

    return (
        <article
            className={`samurai-project samurai-project-${index % 2 === 0 ? 'left' : 'right'} ${isLeaving ? 'is-leaving' : ''}`}
        >
            <Link
                href={show.url(project.slug)}
                onClick={handleClick}
                className="samurai-project-link"
                aria-label={`${labels.visit}: ${project.name}`}
            >
                <div className="samurai-project-art">
                    <span
                        className="samurai-project-brush"
                        aria-hidden="true"
                    />
                    <span
                        className="samurai-project-wind samurai-project-wind-one"
                        aria-hidden="true"
                    />
                    <span
                        className="samurai-project-wind samurai-project-wind-two"
                        aria-hidden="true"
                    />
                    <div className="samurai-project-seal">
                        <span>{project.number}</span>
                        <img src={project.logo} alt="" aria-hidden="true" />
                    </div>
                    <span
                        className="samurai-project-art-mark"
                        aria-hidden="true"
                    >
                        {project.mark}
                    </span>
                </div>

                <div className="samurai-project-copy">
                    <div className="samurai-project-meta">
                        <span>
                            {project.number} / {project.category}
                        </span>
                        <ArrowUpRight
                            aria-hidden="true"
                            size={19}
                            strokeWidth={1.5}
                        />
                    </div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="samurai-project-footer">
                        <span>{project.host}</span>
                        <span className="samurai-project-visit">
                            {labels.visit}
                            <ArrowUpRight aria-hidden="true" size={15} />
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    );
}

export default function ProjectPanels({
    projects,
    labels,
}: {
    projects: PanelProject[];
    labels: ProjectPanelsLabels;
}) {
    return (
        <div className="samurai-projects">
            {projects.map((project, index) => (
                <ProjectPanel
                    key={project.url}
                    project={project}
                    index={index}
                    labels={labels}
                />
            ))}
        </div>
    );
}
