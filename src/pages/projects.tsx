import { HeadingText } from '@/components';
import { CreatedProjects, personalInfo } from '@/shared';
import { FaGithub } from 'react-icons/fa';
import { ArrowUpRight } from 'lucide-react';

export const Projects = () => {
  return (
    <section
      id="projects"
      className="border-t border-hairline bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <HeadingText subtitle="Plataformas, infraestructura automatizada y servicios backend orientados a disponibilidad, seguridad y escalabilidad.">
          Proyectos Seleccionados
        </HeadingText>

        {CreatedProjects.length === 0 ? (
          <div className="border border-hairline bg-surface p-8 sm:p-10 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-cobalt">Próximamente</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">
                Casos de estudio en preparación
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Estoy documentando nuevos proyectos y arquitecturas de Cloud Infrastructure, Terraform y Kubernetes. Mientras tanto, puedes revisar mis repositorios públicos en GitHub.
              </p>
            </div>
            <a
              href={personalInfo.networkLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm border border-hairline bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:border-ink/40 transition-colors"
            >
              <FaGithub size={16} aria-hidden="true" />
              <span>Ver GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CreatedProjects.map((project, index) => (
              <article
                key={project.heading}
                className={`flex flex-col justify-between border border-hairline bg-surface rounded-sm overflow-hidden ${
                  index === 0 ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <div
                  className={
                    index === 0
                      ? 'md:col-span-5 border-b md:border-b-0 md:border-r border-hairline bg-paper'
                      : 'border-b border-hairline bg-paper'
                  }
                >
                  <img
                    src={project.coverImgUrl}
                    alt={`Vista previa del proyecto ${project.heading}`}
                    className={
                      index === 0
                        ? 'h-56 md:h-full w-full object-cover'
                        : 'h-48 w-full object-cover'
                    }
                  />
                </div>

                <div
                  className={`p-6 flex flex-col justify-between gap-5 ${
                    index === 0 ? 'md:col-span-7' : ''
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs text-cobalt">{project.role}</p>
                    <h3 className="mt-1 text-xl font-bold text-ink">
                      {project.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    {project.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-l-2 border-hairline pl-3.5 text-xs text-ink/80">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pt-2 border-t border-hairline">
                    <ul
                      aria-label={`Tecnologías de ${project.heading}`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.techStack.map((stack) => (
                        <li
                          key={stack}
                          className="font-mono text-xs px-2 py-1 border border-hairline bg-paper text-ink rounded-sm"
                        >
                          {stack}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-ink px-4 py-2 text-xs font-medium text-white hover:bg-cobalt transition-colors"
                      >
                        <span>Ver proyecto</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <a
                        href={project.gitHubRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-ink/40 transition-colors"
                      >
                        <FaGithub size={14} aria-hidden="true" />
                        <span>Código fuente</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
