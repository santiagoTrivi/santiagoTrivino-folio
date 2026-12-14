import { personalInfo } from '@/shared';
import resumeEN from '../assets/CV_Santiago_Trivino_Cloud_EN.pdf';
import profilePhoto from '../assets/1767215480547.jpg';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FileText, ArrowUpRight } from 'lucide-react';

export const Intro = () => {
  const { networkLinks } = personalInfo;

  return (
    <section
      id="home"
      className="mx-auto max-w-5xl px-6 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="hero-reveal grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        <div className="md:col-span-8 flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 border border-hairline bg-surface px-3 py-1.5 rounded-sm text-xs font-mono text-ink">
            <span className="h-2 w-2 rounded-full bg-cobalt shrink-0" aria-hidden="true" />
            <span>{personalInfo.role}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.1]">
            {personalInfo.greeting}
          </h1>

          <p className="max-w-2xl text-lg sm:text-xl text-muted leading-relaxed">
            {personalInfo.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={resumeEN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-cobalt transition-colors"
            >
              <FileText size={16} aria-hidden="true" />
              <span>Download CV (EN)</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={networkLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de LinkedIn de Santiago Triviño"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-surface text-muted hover:text-cobalt hover:border-cobalt/40 transition-colors"
              >
                <FaLinkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={networkLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de GitHub de Santiago Triviño"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-surface text-muted hover:text-ink hover:border-ink/40 transition-colors"
              >
                <FaGithub size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 flex md:justify-end">
          <figure className="w-full max-w-[260px] border border-hairline bg-surface p-3 rounded-sm">
            <img
              src={profilePhoto}
              alt="Retrato profesional de Santiago Triviño"
              className="aspect-square w-full object-cover rounded-sm bg-paper"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-2 border-t border-hairline pt-2.5 text-xs">
              <span className="font-mono text-muted">LinkedIn</span>
              <a
                href={networkLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink hover:text-cobalt transition-colors"
              >
                <span>/in/santiago-triviño</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
