import type { ReactNode } from 'react'
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  useLocation,
  useRouteError,
} from 'react-router'

import brandMark from '@/components/landing/assets/legallife-mark.png'
import { pageLanguage } from '@/components/landing/site-links'
import { buttonVariants } from '@/components/ui/button'
import '@/styles/production.css'

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return (
    <html lang={pageLanguage(pathname)} className="landing-paper">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light" />
        <meta name="theme-color" content="#f2eee8" />
        {!import.meta.env.VITE_WEBSITE_URL && <meta name="robots" content="noindex" />}
        <link rel="icon" type="image/png" href={brandMark} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  return <Outlet />
}

export function ErrorBoundary() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  const title = notFound ? 'Страница не найдена' : 'Не удалось открыть страницу'

  return (
    <main
      className="site-container flex min-h-svh flex-col items-start justify-center gap-6 py-20"
      id="main-content"
    >
      <title>{title}</title>
      <h1 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-xl text-base leading-7 text-muted-foreground text-pretty sm:text-lg">
        {notFound
          ? 'Такой страницы нет. Возможно, её адрес изменился.'
          : 'Произошла ошибка. Вернитесь на главную страницу.'}
      </p>
      <a className={buttonVariants({ size: 'lg' })} href="/">
        На главную
      </a>
    </main>
  )
}
