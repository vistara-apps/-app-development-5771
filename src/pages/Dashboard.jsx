import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import Input, { Textarea } from '../components/ui/Input'
import { Plus, FileText, BarChart3, Trash2, ExternalLink } from 'lucide-react'

const Dashboard = () => {
  const { quizzes, createQuiz, deleteQuiz, submissions } = useApp()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleCreateQuiz = (e) => {
    e.preventDefault()
    if (title.trim()) {
      createQuiz(title, description)
      setTitle('')
      setDescription('')
      setIsCreateModalOpen(false)
    }
  }

  const getQuizStats = (quizId) => {
    const quizSubmissions = submissions.filter(s => s.quizId === quizId)
    return {
      submissions: quizSubmissions.length,
      avgScore: quizSubmissions.length > 0 
        ? Math.round(quizSubmissions.reduce((sum, s) => sum + s.leadScore, 0) / quizSubmissions.length)
        : 0
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">Manage your quizzes and track performance</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Quiz
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Total Quizzes</p>
                <p className="text-2xl font-bold">{quizzes.length}</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Total Submissions</p>
                <p className="text-2xl font-bold">{submissions.length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Avg. Lead Score</p>
                <p className="text-2xl font-bold">
                  {submissions.length > 0 
                    ? Math.round(submissions.reduce((sum, s) => sum + s.leadScore, 0) / submissions.length)
                    : 0
                  }
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quizzes List */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Quizzes</h2>
        {quizzes.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No quizzes yet</h3>
              <p className="text-text-secondary mb-4">Create your first quiz to start capturing leads</p>
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Quiz
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => {
              const stats = getQuizStats(quiz.quizId)
              return (
                <Card key={quiz.quizId}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-text-primary">{quiz.title}</h3>
                        <p className="text-sm text-text-secondary mt-1">{quiz.description}</p>
                      </div>
                      <button
                        onClick={() => deleteQuiz(quiz.quizId)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Questions:</span>
                        <span className="font-medium">{quiz.questions?.length || 0}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Submissions:</span>
                        <span className="font-medium">{stats.submissions}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Avg. Score:</span>
                        <span className="font-medium">{stats.avgScore}</span>
                      </div>
                      <div className="flex space-x-2 pt-2">
                        <Link to={`/app/quiz/${quiz.quizId}`} className="flex-1">
                          <Button variant="outline" className="w-full text-xs">
                            Edit
                          </Button>
                        </Link>
                        <Link to={`/app/quiz/${quiz.quizId}/embed`} className="flex-1">
                          <Button className="w-full text-xs">
                            <ExternalLink className="w-3 h-3 mr-1" />
                            Embed
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Create Quiz Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Quiz"
      >
        <form onSubmit={handleCreateQuiz} className="space-y-4">
          <Input
            label="Quiz Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter quiz title"
            required
          />
          <Textarea
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of your quiz"
            rows={3}
          />
          <div className="flex space-x-3 pt-4">
            <Button type="submit" className="flex-1">
              Create Quiz
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsCreateModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Dashboard