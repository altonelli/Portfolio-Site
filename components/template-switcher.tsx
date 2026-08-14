'use client'

import { useState } from 'react'
import { TemplateGridRuled } from '@/components/template-grid-ruled'
import { TemplateGridIndex } from '@/components/template-grid-index'

const templates = [
  {
    id: 'ruled-ink',
    label: 'Ruled — ink',
    Component: () => <TemplateGridRuled palette="tpl-grid-ink" />,
  },
  {
    id: 'ruled-oxblood',
    label: 'Ruled — oxblood',
    Component: () => <TemplateGridRuled palette="tpl-grid-oxblood" />,
  },
  {
    id: 'ruled-roomy',
    label: 'Ruled — ink, roomy',
    Component: () => <TemplateGridRuled palette="tpl-grid-ink" spacious />,
  },
  {
    id: 'index',
    label: 'Index',
    Component: () => <TemplateGridIndex palette="tpl-grid-ink" />,
  },
] as const

type TemplateId = (typeof templates)[number]['id']

export function TemplateSwitcher() {
  const [active, setActive] = useState<TemplateId>('ruled-ink')
  const ActiveComponent = templates.find((t) => t.id === active)!.Component

  return (
    <div className="relative">
      <ActiveComponent />

      <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
        <div
          role="tablist"
          aria-label="Layout template"
          className="flex items-center gap-1 rounded-full border border-black/10 bg-white/80 p-1 shadow-lg backdrop-blur-md"
        >
          {templates.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === t.id}
              onClick={() => setActive(t.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active === t.id
                  ? 'bg-neutral-900 text-white'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
