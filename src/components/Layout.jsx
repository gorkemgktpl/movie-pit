import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/kesfet', label: 'Keşfet' },
  { to: '/izleme-listesi', label: 'İzleme Listesi' },
  { to: '/hakkimda', label: 'Hakkımda' },
]

export default function Layout() {
  const { pathname } = useLocation()
  // Sayfa değişince en üste kaydır
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-zinc-50/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
          <NavLink to="/" lang="en" className="font-display text-3xl tracking-wide text-pit-500">
            Movie Pit
          </NavLink>
          <ul className="flex flex-1 gap-4 text-sm">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end
                  className={({ isActive }) =>
                    isActive ? 'font-semibold text-pit-500' : 'hover:text-pit-500'
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink
            to="/yeni"
            className="rounded-md bg-pit-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-pit-600"
          >
            + İnceleme Yaz
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
        Film verileri TMDB'den alınır. Bu ürün TMDB API'sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.
      </footer>
    </div>
  )
}
