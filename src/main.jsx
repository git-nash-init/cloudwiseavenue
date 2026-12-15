import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import HomePage from './pages/HomePage'
import PricingPage from './pages/PricingPage'
import FeaturesPage from './pages/FeaturesPage'
import BrandedAppPage from './pages/BrandedAppPage'
import DiscoverPage from './pages/DiscoverPage'
import NotFoundPage from './pages/NotFoundPage'
import './index.css'
import { startTimeMachineScroll } from './timeMachineScroll'

startTimeMachineScroll()

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'branded-app', element: <BrandedAppPage /> },
      { path: 'discover', element: <DiscoverPage /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
