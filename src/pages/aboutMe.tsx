import { HeadingText } from '@/components';
import { personalInfo, timelineEntries } from '@/shared';
import { ArrowUpRight } from 'lucide-react';

export const AboutMe = () => {
  return (
    <section
      id="aboutMe"
      className="border-t border-hairline bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <HeadingText subtitle="Experiencia en infraestructura cloud, automatización CI/CD y formación académica sincronizada con LinkedIn.">
          Perfil y Trayectoria
        </HeadingText>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-3">
              Sobre mí
            </h3>
            <p className="text-base leading-relaxed text-ink/90 max-w-[65ch]">
              {personalInfo.mainDescription}
            </p>
            <div className="mt-6 border border-hairline bg-paper p-4 rounded-sm">
              <p className="text-xs font-mono text-muted">Titular en LinkedIn</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {personalInfo.linkedinHeadline}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-4">
              Experiencia, Educación y Certificaciones
            </h3>
            <ol className="divide-y divide-hairline border-t border-b border-hairline">
              {timelineEntries.map((entry) => (
                <li
                  key={`${entry.period}-${entry.title}`}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-xs text-muted block">
                      {entry.period}
                    </span>
                    <span className="mt-1 inline-block text-xs font-medium text-cobalt">
                      {entry.type}
                    </span>
                  </div>
                  <div className="sm:col-span-8">
                    <h4 className="text-base font-semibold text-ink">
                      {entry.title}
                    </h4>
                    <p className="text-sm font-medium text-muted">
                      {entry.organization}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted max-w-[65ch]">
                      {entry.description}
                    </p>
                    {entry.credentialUrl && (
                      <a
                        href={entry.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-cobalt hover:underline"
                      >
                        <span>{entry.credentialLabel ?? 'Ver credencial'}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
