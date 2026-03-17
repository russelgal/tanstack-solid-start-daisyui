import { createFileRoute } from '@tanstack/solid-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div class="space-y-6">
      {/* Hero */}
      <div class="hero bg-base-100 rounded-box">
        <div class="hero-content text-center py-12">
          <div class="max-w-md">
            <h1 class="text-5xl font-bold">TanStack Solid Start</h1>
            <p class="py-6 text-base-content/70">
              Шаблон с SolidJS, TanStack Router, Solid Query, Tailwind v4, daisyUI v5 и иконками Iconify.
            </p>
            <a
              href="https://tanstack.com/start/latest"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              <i class="i-solar-book-bold" />
              Документация
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="card bg-base-100 shadow-sm">
          <div class="card-body">
            <h2 class="card-title">
              <i class="i-solar-code-bold text-primary" />
              SolidJS
            </h2>
            <p>Реактивный UI без Virtual DOM. Мгновенные обновления.</p>
          </div>
        </div>

        <div class="card bg-base-100 shadow-sm">
          <div class="card-body">
            <h2 class="card-title">
              <i class="i-solar-route-bold text-secondary" />
              TanStack Router
            </h2>
            <p>File-based routing, типобезопасный, SSR из коробки.</p>
          </div>
        </div>

        <div class="card bg-base-100 shadow-sm">
          <div class="card-body">
            <h2 class="card-title">
              <i class="i-solar-palette-bold text-accent" />
              daisyUI v5
            </h2>
            <p>Tailwind v4 + 35 тем + семантические компоненты.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
