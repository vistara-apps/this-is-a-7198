import React from 'react'
import { 
  PenTool, 
  BookOpen, 
  Settings, 
  User, 
  Home,
  ArrowLeft
} from 'lucide-react'

export function AppShell({ user, currentView, onNavigate, currentProject, children }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar */}
      <div className="w-full lg:w-64 bg-surface border-b lg:border-b-0 lg:border-r border-gray-200">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <PenTool className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">Narrative Weaver</span>
          </div>
          
          <nav className="space-y-2">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                currentView === 'dashboard' 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <Home className="h-5 w-5" />
              <span>Dashboard</span>
            </button>
            
            {currentProject && (
              <button
                onClick={() => onNavigate('project')}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                  currentView === 'project' 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                <BookOpen className="h-5 w-5" />
                <span>{currentProject.title}</span>
              </button>
            )}
          </nav>
        </div>
        
        {/* User Info */}
        <div className="absolute bottom-0 left-0 right-0 lg:relative lg:mt-auto p-6 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {user.username}
              </p>
              <p className="text-xs text-text-secondary capitalize">
                {user.subscriptionTier} Plan
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 pb-20 lg:pb-0">
        {children}
      </div>
    </div>
  )
}