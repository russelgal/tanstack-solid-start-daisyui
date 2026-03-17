import { createFileRoute } from '@tanstack/solid-router'
import { createSignal, For } from 'solid-js'
import { useQuery } from '@tanstack/solid-query'

export const Route = createFileRoute('/demo')({
  component: Demo,
})

// Демо TanStack Query — JSON Placeholder
function usePosts() {
  return useQuery(() => ({
    queryKey: ['posts'],
    queryFn: async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
      return res.json() as Promise<Array<{ id: number; title: string; body: string }>>
    },
    staleTime: 60_000,
  }))
}

function Demo() {
  const [count, setCount] = createSignal(0)
  const posts = usePosts()

  return (
    <div class="space-y-6">
      {/* Counter */}
      <div class="card bg-base-100 shadow-sm">
        <div class="card-body">
          <h2 class="card-title">
            <i class="i-solar-calculator-bold text-primary" />
            Реактивность SolidJS
          </h2>
          <div class="flex items-center gap-4">
            <button class="btn btn-primary" onClick={() => setCount(c => c - 1)}>
              <i class="i-ph-minus-bold" />
            </button>
            <span class="text-4xl font-bold tabular-nums w-20 text-center">
              {count()}
            </span>
            <button class="btn btn-primary" onClick={() => setCount(c => c + 1)}>
              <i class="i-ph-plus-bold" />
            </button>
          </div>
        </div>
      </div>

      {/* Query demo */}
      <div class="card bg-base-100 shadow-sm">
        <div class="card-body">
          <h2 class="card-title">
            <i class="i-solar-database-bold text-secondary" />
            TanStack Query
          </h2>
          <p class="text-base-content/70">Данные с JSONPlaceholder (кеш 60 сек):</p>

          {posts.isLoading ? (
            <div class="flex justify-center py-8">
              <span class="loading loading-spinner loading-lg" />
            </div>
          ) : posts.isError ? (
            <div class="alert alert-error">
              <i class="i-solar-danger-triangle-bold" />
              <span>Ошибка загрузки: {posts.error?.message}</span>
            </div>
          ) : (
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              <For each={posts.data}>
                {(post) => (
                  <div class="card bg-base-200">
                    <div class="card-body p-4">
                      <h3 class="card-title text-sm line-clamp-2">{post.title}</h3>
                      <p class="text-xs text-base-content/60 line-clamp-3">{post.body}</p>
                    </div>
                  </div>
                )}
              </For>
            </div>
          )}
        </div>
      </div>

      {/* Icons showcase */}
      <div class="card bg-base-100 shadow-sm">
        <div class="card-body">
          <h2 class="card-title">
            <i class="i-solar-star-bold text-warning" />
            Иконки
          </h2>
          <p class="text-base-content/70">Solar и Phosphor через @iconify/tailwind4:</p>
          <div class="flex flex-wrap gap-4 text-2xl">
            <div class="tooltip" data-tip="i-solar-home-bold">
              <i class="i-solar-home-bold text-primary" />
            </div>
            <div class="tooltip" data-tip="i-solar-user-bold">
              <i class="i-solar-user-bold text-secondary" />
            </div>
            <div class="tooltip" data-tip="i-solar-settings-bold">
              <i class="i-solar-settings-bold text-accent" />
            </div>
            <div class="tooltip" data-tip="i-solar-bell-bold">
              <i class="i-solar-bell-bold text-info" />
            </div>
            <div class="tooltip" data-tip="i-solar-heart-bold">
              <i class="i-solar-heart-bold text-error" />
            </div>
            <div class="tooltip" data-tip="i-solar-check-circle-bold">
              <i class="i-solar-check-circle-bold text-success" />
            </div>
            <div class="tooltip" data-tip="i-ph-lightning-bold">
              <i class="i-ph-lightning-bold text-warning" />
            </div>
            <div class="tooltip" data-tip="i-ph-code-bold">
              <i class="i-ph-code-bold text-primary" />
            </div>
            <div class="tooltip" data-tip="i-ph-rocket-bold">
              <i class="i-ph-rocket-bold text-secondary" />
            </div>
          </div>
          <p class="text-xs text-base-content/50 mt-2">
            Каталог: <a href="https://icones.js.org/collection/solar" target="_blank" class="link">Solar</a>
            {' / '}
            <a href="https://icones.js.org/collection/ph" target="_blank" class="link">Phosphor</a>
          </p>
        </div>
      </div>

      {/* daisyUI themes */}
      <div class="card bg-base-100 shadow-sm">
        <div class="card-body">
          <h2 class="card-title">
            <i class="i-solar-palette-bold text-accent" />
            Темы daisyUI
          </h2>
          <p class="text-base-content/70">Нажмите чтобы переключить тему:</p>
          <div class="flex flex-wrap gap-2">
            <For each={['light', 'dark', 'nord', 'dracula', 'cyberpunk', 'valentine', 'aqua']}>
              {(theme) => (
                <button
                  class="btn btn-sm btn-outline"
                  onClick={() => document.documentElement.setAttribute('data-theme', theme)}
                >
                  {theme}
                </button>
              )}
            </For>
          </div>
        </div>
      </div>
    </div>
  )
}
