import React, { useState } from 'react'
import { Plus, BookOpen, Calendar, TrendingUp } from 'lucide-react'
import { StoryCard } from './StoryCard'
import { CreateProjectModal } from './CreateProjectModal'

export function Dashboard({ projects, onSelectProject, onCreateProject }) {
  const [showCreateModal, setShowCreateModal] = useState(false)

  const stats = {
    totalProjects: projects.length,
    activeInstallments: projects.reduce((sum, p) => sum + (p.installments?.length || 0), 0),
    wordsWritten: projects.reduce((sum, p) => 
      sum + (p.installments?.reduce((wordSum, inst) => 
        wordSum + (inst.content?.split(' ').length || 0), 0) || 0), 0)
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-5xl font-bold text-text-primary mb-2">
          Your Stories
        </h1>
        <p className="text-base lg:text-lg text-text-secondary">
          Unleash your serialized stories, effortlessly.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-8">
        <div className="card">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-bold text-text-primary">{stats.totalProjects}</p>
              <p className="text-sm text-text-secondary">Active Projects</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <Calendar className="h-8 w-8 text-accent" />
            <div>
              <p className="text-2xl font-bold text-text-primary">{stats.activeInstallments}</p>
              <p className="text-sm text-text-secondary">Installments</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold text-text-primary">{stats.wordsWritten.toLocaleString()}</p>
              <p className="text-sm text-text-secondary">Words Written</p>
            </div>
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <h2 className="text-xl lg:text-3xl font-semibold text-text-primary mb-4 sm:mb-0">
          Your Projects
        </h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="card text-center py-12">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            No projects yet
          </h3>
          <p className="text-text-secondary mb-6">
            Create your first serialized story project to get started.
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            Create Your First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <StoryCard
              key={project.projectId}
              project={project}
              onClick={() => onSelectProject(project)}
            />
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={onCreateProject}
        />
      )}
    </div>
  )
}