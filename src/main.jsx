import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/figtree'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>

// Built pages arrive with their HTML already in place; the dev server's don't.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
