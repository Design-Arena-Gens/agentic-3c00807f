import Link from 'next/link';
import { templates } from '@/lib/templates';
import { ResumePreview } from '@/components/ResumePreview';
import { SAMPLE_DATA } from '@/lib/sampleData';

export default function HomePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">40 Plantillas de CV 2025</h1>
        <p className="text-gray-600 mt-2">Explora dise?os modernos y exporta a PDF. Haz clic en cualquier plantilla para personalizar.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {templates.map((t) => (
          <Link key={t.id} href={`/plantilla/${t.id}`} className="group">
            <div className="relative">
              <ResumePreview template={t} data={SAMPLE_DATA} />
              <div className="mt-2 flex items-center justify-between">
                <div>
                  <p className="font-medium leading-tight">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.layout}</p>
                </div>
                <span className="text-xs text-gray-400 group-hover:text-gray-600">Personalizar ?</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
