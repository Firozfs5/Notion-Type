import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import AppRouter from '../utils/Routes.jsx'

createRoot(document.getElementById('root')).render(
    <RouterProvider router={AppRouter} />
)
