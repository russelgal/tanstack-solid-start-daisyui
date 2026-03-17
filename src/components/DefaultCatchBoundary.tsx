import {
  ErrorComponent,
  Link,
  rootRouteId,
  useMatch,
  useRouter,
} from '@tanstack/solid-router'
import type { ErrorComponentProps } from '@tanstack/solid-router'

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
  const router = useRouter()
  const isRoot = useMatch({
    strict: false,
    select: (state) => state.id === rootRouteId,
  })

  console.error('DefaultCatchBoundary Error:', error)

  return (
    <div class="flex flex-col items-center justify-center min-h-[50vh] gap-4 p-4">
      <div class="alert alert-error max-w-lg">
        <i class="i-solar-danger-triangle-bold text-2xl" />
        <div>
          <h3 class="font-bold">Что-то пошло не так</h3>
          <ErrorComponent error={error} />
        </div>
      </div>
      <div class="flex gap-2">
        <button
          class="btn btn-primary"
          onClick={() => router.invalidate()}
        >
          <i class="i-solar-refresh-bold" />
          Попробовать снова
        </button>
        {isRoot() ? (
          <Link to="/" class="btn btn-ghost">
            <i class="i-solar-home-bold" />
            На главную
          </Link>
        ) : (
          <Link
            to="/"
            class="btn btn-ghost"
            onClick={(e) => {
              e.preventDefault()
              window.history.back()
            }}
          >
            <i class="i-solar-arrow-left-bold" />
            Назад
          </Link>
        )}
      </div>
    </div>
  )
}
