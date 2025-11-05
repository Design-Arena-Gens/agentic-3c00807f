"use client";

import { useMemo, useState } from 'react';
import { templates, type TemplateConfig } from '@/lib/templates';
import { ResumeRenderer } from './ResumeRenderer';
import type { ResumeData } from '@/lib/sampleData';

export default function ResumeEditor({ initialTemplate, initialData }: { initialTemplate: TemplateConfig; initialData: ResumeData }) {
  const [templateId, setTemplateId] = useState(initialTemplate.id);
  const template = useMemo(() => templates.find((t) => t.id === templateId) ?? templates[0], [templateId]);

  const [form, setForm] = useState<ResumeData>(initialData);

  function onChange<K extends keyof ResumeData>(key: K, value: ResumeData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function onPrint() {
    window.print();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <div className="no-print sticky top-20 space-y-4">
          <div className="rounded-lg border bg-white p-4">
            <h3 className="font-semibold mb-3">Plantilla</h3>
            <select
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value)}
              className="w-full rounded border px-3 py-2 text-sm"
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
          <div className="rounded-lg border bg-white p-4 space-y-3">
            <h3 className="font-semibold">Datos b?sicos</h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm">Nombre
                <input className="mt-1 w-full rounded border px-2 py-1" value={form.name} onChange={(e) => onChange('name', e.target.value)} />
              </label>
              <label className="text-sm">T?tulo
                <input className="mt-1 w-full rounded border px-2 py-1" value={form.title} onChange={(e) => onChange('title', e.target.value)} />
              </label>
              <label className="text-sm">Ubicaci?n
                <input className="mt-1 w-full rounded border px-2 py-1" value={form.location} onChange={(e) => onChange('location', e.target.value)} />
              </label>
              <label className="text-sm">Email
                <input className="mt-1 w-full rounded border px-2 py-1" value={form.email} onChange={(e) => onChange('email', e.target.value)} />
              </label>
              <label className="text-sm">Tel?fono
                <input className="mt-1 w-full rounded border px-2 py-1" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} />
              </label>
              <label className="text-sm">Web
                <input className="mt-1 w-full rounded border px-2 py-1" value={form.website ?? ''} onChange={(e) => onChange('website', e.target.value)} />
              </label>
            </div>
            <label className="text-sm block">Resumen
              <textarea className="mt-1 w-full rounded border px-2 py-1" rows={4} value={form.summary} onChange={(e) => onChange('summary', e.target.value)} />
            </label>
            <label className="text-sm block">Habilidades (separadas por coma)
              <input className="mt-1 w-full rounded border px-2 py-1" value={form.skills.join(', ')} onChange={(e) => onChange('skills', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} />
            </label>
            <button onClick={onPrint} className="mt-2 inline-flex items-center rounded bg-black px-3 py-2 text-white text-sm">Exportar PDF</button>
          </div>
        </div>
      </div>
      <div>
        <ResumeRenderer template={template} data={form} />
      </div>
    </div>
  );
}
