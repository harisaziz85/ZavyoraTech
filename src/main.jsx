import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { registerZavyoraWebMcpTools } from './utils/webmcp.js'

// Expose WebMCP tools immediately on page load for in-browser AI agents
registerZavyoraWebMcpTools()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
