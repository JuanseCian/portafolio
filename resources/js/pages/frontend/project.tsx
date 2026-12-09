import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useSiteLanguage } from '@/components/frontend/site-language';
import {
    frontendProjects,
    frontendTechnologies,
} from '@/data/frontend-projects';
import { home } from '@/routes';
import { lazy, Suspense } from 'react';

const ForestScene = lazy(() => import('@/components/frontend/forest-scene'));

type ProjectPageProps = {
    projectSlug: string;
};

const copy = {
    es: {
        back: 'Volver al inicio',
        selected: 'Proyecto seleccionado',
        overview: 'Una mirada general',
        technologies: 'Stack de trabajo',
        technologiesBody:
            'Tecnologías que forman parte del stack con el que diseño y construyo sistemas digitales.',
        visit: 'Visitar proyecto',
        next: 'El siguiente movimiento',
        nextBody:
            'Si tenés una idea o un problema que ordenar, podemos empezar por una conversación.',
        contact: 'Hablemos',
    },
    en: {
        back: 'Back to home',
        selected: 'Selected project',
        overview: 'A closer look',
        technologies: 'Working stack',
        technologiesBody:
            'Technologies that are part of the stack I use to design and build digital systems.',
        visit: 'Visit project',
        next: 'The next move',
        nextBody:
            'If you have an idea or a problem to organize, we can start with a conversation.',
        contact: 'Let’s talk',
    },
} as const;

export default function Project({ projectSlug }: ProjectPageProps) {
    const { language } = useSiteLanguage();
    const labels = copy[language];
    const project = frontendProjects[language].find(
        (item) => item.slug === projectSlug,
    );

    if (!project) {
        return (
            <>
                <main className="forest-page forest-page-empty">
                    <div className="forest-page-inner">
                        <Link href={home.url()} className="forest-back-link">
                            <ArrowLeft aria-hidden="true" size={16} />
                            {labels.back}
                        </Link>
                        <h1>Proyecto no encontrado.</h1>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <main className="forest-page overflow-clip">
                <Suspense fallback={null}>
                    <ForestScene />
                </Suspense>
                <div className="forest-atmosphere" aria-hidden="true">
                    <span className="forest-orb forest-sun" />
                    <span className="forest-orb forest-moon" />
                    <span className="forest-haze forest-haze-one" />
                    <span className="forest-haze forest-haze-two" />
                    <span className="forest-wind forest-wind-one" />
                    <span className="forest-wind forest-wind-two" />
                    <span className="forest-trees forest-trees-back" />
                    <span className="forest-trees forest-trees-mid" />
                    <span className="forest-trees forest-trees-front" />
                </div>

                <div className="forest-page-inner relative z-10">
                    <header className="forest-header">
                        <Link href={home.url()} className="forest-back-link">
                            <ArrowLeft aria-hidden="true" size={16} />
                            {labels.back}
                        </Link>
                        <span className="forest-index">
                            {project.number} / {labels.selected}
                        </span>
                    </header>

                    <section
                        className="forest-hero"
                        aria-labelledby="project-heading"
                    >
                        <div className="forest-hero-copy">
                            <p className="forest-kicker">{project.category}</p>
                            <h1 id="project-heading">{project.name}</h1>
                            <p className="forest-description">
                                {project.description}
                            </p>
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noreferrer"
                                className="forest-project-link"
                            >
                                {labels.visit}
                                <ArrowUpRight aria-hidden="true" size={17} />
                            </a>
                        </div>

                        <div className="forest-arrival-card">
                            <div className="forest-card-art">
                                <span className="forest-card-ring" />
                                <span className="forest-card-mark">
                                    {project.mark}
                                </span>
                                <img
                                    src={project.logo}
                                    alt=""
                                    aria-hidden="true"
                                />
                                <span className="forest-card-number">
                                    {project.number}
                                </span>
                            </div>
                            <div className="forest-card-footer">
                                <span>{project.host}</span>
                                <span>{labels.overview}</span>
                            </div>
                        </div>
                    </section>

                    <section
                        className="forest-details"
                        aria-labelledby="technology-heading"
                    >
                        <div>
                            <p className="forest-kicker">{labels.overview}</p>
                            <h2>
                                {language === 'es'
                                    ? 'Una experiencia clara para una necesidad concreta.'
                                    : 'A clear experience for a concrete need.'}
                            </h2>
                        </div>
                        <div className="forest-stack">
                            <p
                                id="technology-heading"
                                className="forest-kicker"
                            >
                                {labels.technologies}
                            </p>
                            <div className="forest-technology-list">
                                {frontendTechnologies.map((technology) => (
                                    <span key={technology}>{technology}</span>
                                ))}
                            </div>
                            <p className="forest-stack-body">
                                {labels.technologiesBody}
                            </p>
                        </div>
                    </section>

                    <section className="forest-next">
                        <div>
                            <p className="forest-kicker">{labels.next}</p>
                            <h2>{labels.nextBody}</h2>
                        </div>
                        <Link
                            href={`${home.url()}#contacto`}
                            className="forest-project-link"
                        >
                            {labels.contact}
                            <ArrowUpRight aria-hidden="true" size={17} />
                        </Link>
                    </section>
                </div>
            </main>
        </>
    );
}
