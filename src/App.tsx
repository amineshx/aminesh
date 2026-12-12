import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import { ModeProvider } from './contexts/ModeContext'
import { modes } from './data/modes'
import Gateway from './pages/Gateway'
import ModePage from './pages/Mode'

const router = createBrowserRouter([
  {
    path: '/',
    element: <ModeProvider><Outlet /></ModeProvider>,
    children: [
      { index: true, element: <Gateway /> },
      ...modes.map((mode) => ({ path: mode.route.slice(1), element: <ModePage mode={mode} /> })),
      { path: '*', element: <Navigate replace to="/" /> },
    ],
  },
])

export default function App() {
  return <MotionConfig reducedMotion="user"><RouterProvider router={router} /></MotionConfig>
}
