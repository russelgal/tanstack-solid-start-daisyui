import { Link } from '@tanstack/solid-router'

export function NotFound() {
  return (
    <div class="flex flex-col items-center justify-center min-h-[50vh] gap-4 p-4">
      <div class="text-center space-y-4">
        <i class="i-solar-ghost-bold text-8xl text-base-content/30" />
        <h1 class="text-4xl font-bold">404</h1>
        <p class="text-base-content/60">Страница не найдена</p>
      </div>
      <Link to="/" class="btn btn-primary">
        <i class="i-solar-home-bold" />
        На главную
      </Link>
    </div>
  )
}
