import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { App } from './App'
import './styles.css'
import './catalog.css'
import './practice.css'
import './lab.css'
import './math.css'
import './components/animations/problemLabs.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></HashRouter>
  </React.StrictMode>,
)
