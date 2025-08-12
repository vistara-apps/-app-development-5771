import React from 'react'
import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'

const Layout = () => {
  return (
    <div className="min-h-screen bg-bg">
      <Navigation />
      <main className="container py-lg">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout