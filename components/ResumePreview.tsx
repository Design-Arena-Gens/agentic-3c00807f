"use client";

import { ResumeRenderer } from './ResumeRenderer';
import type { TemplateConfig } from '@/lib/templates';
import type { ResumeData } from '@/lib/sampleData';

export function ResumePreview({ template, data }: { template: TemplateConfig; data: ResumeData }) {
  return (
    <div className="w-full aspect-[3/4] overflow-hidden rounded-lg border bg-gray-100">
      <div className="origin-top-left scale-[0.29] -translate-x-8 -translate-y-8">
        <ResumeRenderer template={template} data={data} />
      </div>
    </div>
  );
}
