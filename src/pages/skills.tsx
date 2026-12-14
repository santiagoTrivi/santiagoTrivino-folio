import { HeadingText } from '@/components';
import { skillGroups } from '@/shared';

export const Skills = () => {
  return (
    <section
      id="skills"
      className="border-t border-hairline bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <HeadingText subtitle="Ecosistema Cloud, IaC, orquestación, observabilidad y desarrollo que utilizo para operar plataformas con 99.9%+ uptime.">
          Stack Técnico
        </HeadingText>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="border border-hairline bg-paper p-5 rounded-sm"
            >
              <h3 className="text-xs font-mono uppercase tracking-wider text-muted pb-3 border-b border-hairline">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm font-medium text-ink flex items-center gap-2"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-cobalt/70 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
