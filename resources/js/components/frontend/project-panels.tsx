import { ArrowUpRight } from 'lucide-react';

export interface PanelProject {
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
                <article
                    key={project.url}
                    className={`samurai-project samurai-project-${index % 2 === 0 ? 'left' : 'right'}`}
                >
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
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
                                <img
                                    src={project.logo}
                                    alt=""
                                    aria-hidden="true"
                                />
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
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        size={15}
                                    />
                                </span>
                            </div>
                        </div>
                    </a>
                </article>
            ))}
        </div>
    );
}
