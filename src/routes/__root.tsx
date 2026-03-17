import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/solid-router'
import { HydrationScript } from 'solid-js/web'
import { SolidQueryDevtools } from '@tanstack/solid-query-devtools'
import type { QueryClient } from '@tanstack/solid-query'
import appCss from '~/styles/app.css?url'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'TanStack Solid Start + daisyUI' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <html lang="ru" data-theme="nord">
      <head>
        <HydrationScript />
        <HeadContent />
      </head>
      <body class="min-h-screen bg-base-200">
        {/* Navbar */}
        <div class="navbar bg-base-100 shadow-sm">
          <div class="flex-1">
            <Link to="/" class="btn btn-ghost text-xl">
              <i class="i-solar-home-smile-bold" />
              Starter
            </Link>
          </div>
          <div class="flex-none">
            <ul class="menu menu-horizontal px-1">
              <li>
                <Link to="/" activeProps={{ class: 'active' }}>
                  Главная
                </Link>
              </li>
              <li>
                <Link to="/about" activeProps={{ class: 'active' }}>
                  О проекте
                </Link>
              </li>
              <li>
                <Link to="/demo" activeProps={{ class: 'active' }}>
                  Демо
                </Link>
              </li>
            </ul>

            {/* Theme toggle */}
            <label class="swap swap-rotate btn btn-ghost btn-circle">
              <input
                type="checkbox"
                class="theme-controller"
                value="dark"
              />
              <i class="i-solar-sun-bold swap-off" />
              <i class="i-solar-moon-bold swap-on" />
            </label>
          </div>
        </div>

        {/* Content */}
        <main class="container mx-auto p-4">
          <Outlet />
        </main>

        <SolidQueryDevtools buttonPosition="bottom-right" />
        <Scripts />
      </body>
    </html>
  )
}
