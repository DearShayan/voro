import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'

const AnimePage = lazy(() =>
  import('./pages/AnimePage').then((m) => ({ default: m.AnimePage })),
)
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
)
const MusicPage = lazy(() =>
  import('./pages/MusicPage').then((m) => ({ default: m.MusicPage })),
)
const DiscordPage = lazy(() =>
  import('./pages/DiscordPage').then((m) => ({ default: m.DiscordPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-accent dark:border-line-dark dark:border-t-accent" />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="anime" element={<AnimePage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="music" element={<MusicPage />} />
              <Route path="discord" element={<DiscordPage />} />
              <Route path="404" element={<NotFoundPage />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  )
}
