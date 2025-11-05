import classNames from 'classnames';
import { ACCENTS, TemplateConfig } from '@/lib/templates';
import type { ResumeData } from '@/lib/sampleData';

function fontClass(font: TemplateConfig['font']) {
  if (font === 'serif') return 'font-serif';
  if (font === 'mono') return 'font-mono';
  return 'font-sans';
}

function densitySpacing(density: TemplateConfig['density']) {
  switch (density) {
    case 'compact':
      return { sectionGap: 'gap-3', itemGap: 'space-y-1', text: 'text-[13px] leading-5' };
    case 'comfortable':
      return { sectionGap: 'gap-6', itemGap: 'space-y-3', text: 'text-[15px] leading-7' };
    default:
      return { sectionGap: 'gap-4', itemGap: 'space-y-2', text: 'text-[14px] leading-6' };
  }
}

function borderWrapper(borderStyle: TemplateConfig['borderStyle']) {
  if (borderStyle === 'thin') return 'border border-gray-200';
  if (borderStyle === 'dashed') return 'border border-dashed border-gray-300';
  if (borderStyle === 'cards') return '';
  return '';
}

function SectionHeader({ title, accent, style }: { title: string; accent: keyof typeof ACCENTS; style: TemplateConfig['headerStyle'] }) {
  const a = ACCENTS[accent];
  if (style === 'band') {
    return <h2 className={classNames('text-sm font-semibold uppercase tracking-wider px-2 py-1 inline-block rounded', a.bg, a.text)}>{title}</h2>;
  }
  if (style === 'leftbar') {
    return <h2 className={classNames('text-sm font-semibold uppercase tracking-wider pl-3 border-l-4', a.text, a.border)}>{title}</h2>;
  }
  if (style === 'pill') {
    return <h2 className={classNames('text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full', a.bg, a.text)}>{title}</h2>;
  }
  return <h2 className={classNames('text-sm font-semibold uppercase tracking-wider pb-1 border-b', a.text, a.border)}>{title}</h2>;
}

function ItemCard({ children, useCards }: { children: React.ReactNode; useCards: boolean }) {
  if (!useCards) return <div>{children}</div>;
  return <div className="border border-gray-200 rounded-md p-3 bg-white/50">{children}</div>;
}

export function ResumeRenderer({ template, data }: { template: TemplateConfig; data: ResumeData }) {
  const a = ACCENTS[template.accent];
  const spacing = densitySpacing(template.density);
  const rounded = template.rounded ? 'rounded-xl' : 'rounded-none';
  const wrapper = classNames('print-page p-8', borderWrapper(template.borderStyle), rounded, fontClass(template.font));

  const Header = (
    <header className={classNames('mb-6 pb-4 flex items-end justify-between border-b', a.border)}>
      <div>
        <h1 className={classNames('text-3xl font-bold', a.text)}>{data.name}</h1>
        <p className="text-gray-600 mt-1">{data.title}</p>
      </div>
      <div className="text-right text-xs text-gray-600">
        <p>{data.location}</p>
        <p>{data.email} ? {data.phone}</p>
        {data.website && <p>{data.website}</p>}
      </div>
    </header>
  );

  const Summary = (
    <section className="mb-5">
      <SectionHeader title="Resumen" accent={template.accent} style={template.headerStyle} />
      <p className={classNames('mt-2 text-gray-700', spacing.text)}>{data.summary}</p>
    </section>
  );

  const Skills = (
    <section className="mb-5">
      <SectionHeader title="Habilidades" accent={template.accent} style={template.headerStyle} />
      <ul className={classNames('mt-2 flex flex-wrap gap-2 text-xs')}>
        {data.skills.map((s, i) => (
          <li key={i} className={classNames('px-2 py-1 rounded border', a.border)}>{s}</li>
        ))}
      </ul>
    </section>
  );

  const Links = (
    <section className="mb-5">
      <SectionHeader title="Enlaces" accent={template.accent} style={template.headerStyle} />
      <ul className={classNames('mt-2', spacing.itemGap)}>
        {data.links.map((l, i) => (
          <li key={i} className="text-xs text-gray-700">
            <span className={classNames('font-medium', a.text)}>{l.label}:</span> {l.url}
          </li>
        ))}
      </ul>
    </section>
  );

  const Experience = (
    <section className="mb-5">
      <SectionHeader title="Experiencia" accent={template.accent} style={template.headerStyle} />
      <div className={classNames('mt-3', spacing.itemGap)}>
        {data.experience.map((e, i) => (
          <ItemCard key={i} useCards={template.borderStyle === 'cards'}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold text-gray-900">{e.role} ? <span className={classNames(a.text)}>{e.company}</span></h3>
              <span className="text-xs text-gray-500">{e.start} ? {e.end}</span>
            </div>
            <ul className={classNames('mt-1 list-disc pl-5 text-gray-700', spacing.text)}>
              {e.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </ItemCard>
        ))}
      </div>
    </section>
  );

  const Education = (
    <section className="mb-5">
      <SectionHeader title="Educaci?n" accent={template.accent} style={template.headerStyle} />
      <div className={classNames('mt-3', spacing.itemGap)}>
        {data.education.map((e, i) => (
          <ItemCard key={i} useCards={template.borderStyle === 'cards'}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-medium text-gray-900">{e.degree}</h3>
              <span className="text-xs text-gray-500">{e.start} ? {e.end}</span>
            </div>
            <p className={classNames('text-gray-700', spacing.text)}>{e.school}</p>
          </ItemCard>
        ))}
      </div>
    </section>
  );

  // Layout variants
  function Classic() {
    return (
      <div className={wrapper}>
        {Header}
        {Summary}
        {Experience}
        {Education}
        {Skills}
        {Links}
      </div>
    );
  }

  function Modern() {
    return (
      <div className={wrapper}>
        {Header}
        <div className={classNames('grid grid-cols-3', spacing.sectionGap)}>
          <div className="col-span-2">
            {Summary}
            {Experience}
            {Education}
          </div>
          <aside>
            {Skills}
            {Links}
          </aside>
        </div>
      </div>
    );
  }

  function SidebarLeft() {
    return (
      <div className={wrapper}>
        <div className="grid grid-cols-3 gap-6">
          <aside className="col-span-1">
            <div className={classNames('p-4 rounded-md', ACCENTS[template.accent].bg)}>
              <h2 className={classNames('text-sm font-semibold uppercase tracking-wider mb-2', a.text)}>Perfil</h2>
              <p className={classNames('text-gray-700', spacing.text)}>{data.summary}</p>
            </div>
            <div className="mt-4">{Skills}</div>
            {Links}
          </aside>
          <div className="col-span-2">
            {Header}
            {Experience}
            {Education}
          </div>
        </div>
      </div>
    );
  }

  function SidebarRight() {
    return (
      <div className={wrapper}>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            {Header}
            {Summary}
            {Experience}
            {Education}
          </div>
          <aside className="col-span-1">
            {Skills}
            {Links}
          </aside>
        </div>
      </div>
    );
  }

  function TwoColumn() {
    return (
      <div className={wrapper}>
        {Header}
        <div className="grid grid-cols-2 gap-6">
          <div>
            {Summary}
            {Experience}
          </div>
          <div>
            {Skills}
            {Education}
            {Links}
          </div>
        </div>
      </div>
    );
  }

  function Minimal() {
    return (
      <div className={wrapper}>
        {Header}
        {Summary}
        <div className="grid grid-cols-2 gap-6">
          <div>{Experience}</div>
          <div>
            {Education}
            {Skills}
            {Links}
          </div>
        </div>
      </div>
    );
  }

  function Timeline() {
    return (
      <div className={wrapper}>
        {Header}
        {Summary}
        <section className="mb-5">
          <SectionHeader title="Experiencia" accent={template.accent} style={template.headerStyle} />
          <div className="mt-4 relative pl-6">
            <div className={classNames('absolute left-2 top-0 h-full w-px', a.border)} />
            {data.experience.map((e, i) => (
              <div key={i} className="mb-4 relative">
                <div className={classNames('absolute -left-1.5 mt-1 h-3 w-3 rounded-full border bg-white', a.border)} />
                <h3 className="font-semibold">{e.role} ? <span className={a.text}>{e.company}</span></h3>
                <span className="text-xs text-gray-500">{e.start} ? {e.end}</span>
                <ul className={classNames('mt-1 list-disc pl-5 text-gray-700', spacing.text)}>
                  {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
        {Education}
        {Skills}
        {Links}
      </div>
    );
  }

  function Boxed() {
    return (
      <div className={wrapper}>
        {Header}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <ItemCard useCards>
              <div>
                <SectionHeader title="Resumen" accent={template.accent} style={template.headerStyle} />
                <p className={classNames('mt-2 text-gray-700', spacing.text)}>{data.summary}</p>
              </div>
            </ItemCard>
            <ItemCard useCards>
              <div>
                <SectionHeader title="Educaci?n" accent={template.accent} style={template.headerStyle} />
                <div className={classNames('mt-3', spacing.itemGap)}>
                  {data.education.map((e, i) => (
                    <div key={i}>
                      <div className="flex items-baseline justify-between">
                        <h3 className="font-medium text-gray-900">{e.degree}</h3>
                        <span className="text-xs text-gray-500">{e.start} ? {e.end}</span>
                      </div>
                      <p className={classNames('text-gray-700', spacing.text)}>{e.school}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ItemCard>
          </div>
          <div className="space-y-4">
            <ItemCard useCards>
              <div>
                <SectionHeader title="Experiencia" accent={template.accent} style={template.headerStyle} />
                <div className={classNames('mt-3', spacing.itemGap)}>
                  {data.experience.map((e, i) => (
                    <div key={i}>
                      <div className="flex items-baseline justify-between">
                        <h3 className="font-semibold text-gray-900">{e.role} ? <span className={a.text}>{e.company}</span></h3>
                        <span className="text-xs text-gray-500">{e.start} ? {e.end}</span>
                      </div>
                      <ul className={classNames('mt-1 list-disc pl-5 text-gray-700', spacing.text)}>
                        {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </ItemCard>
            <ItemCard useCards>
              <div>
                <SectionHeader title="Habilidades & Enlaces" accent={template.accent} style={template.headerStyle} />
                <div className="mt-2">
                  <div className="mb-3">
                    <ul className="flex flex-wrap gap-2 text-xs">
                      {data.skills.map((s, i) => (
                        <li key={i} className={classNames('px-2 py-1 rounded border', a.border)}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <ul className="text-xs text-gray-700">
                    {data.links.map((l, i) => (
                      <li key={i}><span className={classNames('font-medium', a.text)}>{l.label}:</span> {l.url}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ItemCard>
          </div>
        </div>
      </div>
    );
  }

  switch (template.layout) {
    case 'classic':
      return <Classic />;
    case 'modern':
      return <Modern />;
    case 'sidebar-left':
      return <SidebarLeft />;
    case 'sidebar-right':
      return <SidebarRight />;
    case 'two-column':
      return <TwoColumn />;
    case 'minimal':
      return <Minimal />;
    case 'timeline':
      return <Timeline />;
    case 'boxed':
      return <Boxed />;
    default:
      return <Classic />;
  }
}
