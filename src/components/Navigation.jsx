import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BarChart3, FileText, Settings, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './ui/Button'

const Navigation = () => {
  const location = useLocation()
  const { user, logout } = useApp()

  const navItems = [
    { path: '/app', label: 'Dashboard', icon: FileText },
    { path: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  ]

  return (
    <nav className="bg-surface border-b border-gray-200 shadow-card">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/app" className="text-xl font-bold text-primary">
              QuizFlow
            </Link>
            <div className="flex space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-text-secondary">{user?.email}</span>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation