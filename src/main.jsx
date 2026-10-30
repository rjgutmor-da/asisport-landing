import React from 'react'
import ReactDOM from 'react-dom/client'
import { PostHogProvider } from '@posthog/react'
import App from './App.jsx'
import './index.css'
import { POSTHOG_KEY, POSTHOG_OPTIONS } from './services/posthogService.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PostHogProvider apiKey={POSTHOG_KEY} options={POSTHOG_OPTIONS}>
      <App />
    </PostHogProvider>
  </React.StrictMode>,
)
