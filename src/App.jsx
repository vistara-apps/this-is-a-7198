import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { ProjectView } from './components/ProjectView'
import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentProject, setCurrentProject] = useState(null)
  const [user, setUser] = useLocalStorage('narrative-weaver-user', {
    userId: 'demo-user',
    username: 'Demo Writer',
    email: 'demo@example.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  })
  const [projects, setProjects] = useLocalStorage('narrative-weaver-projects', [])

  const handleSelectProject = (project) => {
    setCurrentProject(project)
    setCurrentView('project')
  }

  const handleCreateProject = (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: user.userId,
      title: projectData.title,
      genre: projectData.genre,
      status: 'active',
      createdAt: new Date().toISOString(),
      installments: [],
      characterBible: [],
      publishingSchedule: []
    }
    setProjects([...projects, newProject])
    handleSelectProject(newProject)
  }

  const handleUpdateProject = (updatedProject) => {
    setProjects(projects.map(p => 
      p.projectId === updatedProject.projectId ? updatedProject : p
    ))
    setCurrentProject(updatedProject)
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            projects={projects}
            onSelectProject={handleSelectProject}
            onCreateProject={handleCreateProject}
          />
        )
      case 'project':
        return (
          <ProjectView
            project={currentProject}
            onUpdateProject={handleUpdateProject}
            onBack={() => setCurrentView('dashboard')}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppShell
        user={user}
        currentView={currentView}
        onNavigate={setCurrentView}
        currentProject={currentProject}
      >
        {renderCurrentView()}
      </AppShell>
    </div>
  )
}

export default App