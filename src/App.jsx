import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import QuizBuilder from './pages/QuizBuilder'
import QuizEmbed from './pages/QuizEmbed'
import Analytics from './pages/Analytics'
import Landing from './pages/Landing'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="quiz/:id" element={<QuizBuilder />} />
          <Route path="quiz/:id/embed" element={<QuizEmbed />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </AppProvider>
  )
}

export default App