import { notFound } from 'next/navigation';
import { getTemplateById } from '@/lib/templates';
import { SAMPLE_DATA } from '@/lib/sampleData';
import ResumeEditor from '@/components/ResumeEditor';

export default function TemplatePage({ params }: { params: { id: string } }) {
  const template = getTemplateById(params.id);
  if (!template) return notFound();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{template.name}</h1>
        <p className="text-gray-600 text-sm">Dise?o: {template.layout}</p>
      </div>
      <ResumeEditor initialTemplate={template} initialData={SAMPLE_DATA} />
    </div>
  );
}
