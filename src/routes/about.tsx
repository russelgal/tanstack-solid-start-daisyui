import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body">
        <h2 class="card-title">
          <i class="i-solar-info-circle-bold text-info" />
          О проекте
        </h2>
        <p>
          Это шаблон-стартер для быстрого старта проектов на SolidJS с TanStack Start.
        </p>

        <div class="divider" />

        <h3 class="font-semibold text-lg">Что включено:</h3>
        <ul class="list-disc list-inside space-y-1 text-base-content/80">
          <li><strong>TanStack Start</strong> — SSR фреймворк для SolidJS</li>
          <li><strong>TanStack Solid Query v5</strong> — data fetching с кешем</li>
          <li><strong>TanStack Router</strong> — file-based routing</li>
          <li><strong>Tailwind CSS v4</strong> — utility-first стили</li>
          <li><strong>daisyUI v5</strong> — компоненты и темы</li>
          <li><strong>Iconify</strong> — Solar и Phosphor иконки через CSS</li>
        </ul>

        <div class="divider" />

        <h3 class="font-semibold text-lg">Быстрый старт:</h3>
        <div class="mockup-code">
          <pre data-prefix="$"><code>pnpm install</code></pre>
          <pre data-prefix="$"><code>pnpm dev</code></pre>
          <pre data-prefix=">" class="text-success"><code>http://localhost:3000</code></pre>
        </div>
      </div>
    </div>
  )
}
