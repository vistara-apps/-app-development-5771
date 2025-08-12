import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Input, { Textarea, Select } from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import { Plus, Trash2, Move, Palette, Eye, ExternalLink } from 'lucide-react'

const QuizBuilder = () => {
  const { id } = useParams()
  const { getQuiz, updateQuiz, addQuestion, updateQuestion, deleteQuestion } = useApp()
  const [quiz, setQuiz] = useState(null)
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [questionText, setQuestionText] = useState('')
  const [questionType, setQuestionType] = useState('multiple-choice')
  const [options, setOptions] = useState(['', ''])
  const [showBrandingPanel, setShowBrandingPanel] = useState(false)

  useEffect(() => {
    const quizData = getQuiz(id)
    setQuiz(quizData)
  }, [id, getQuiz])

  const handleAddQuestion = () => {
    setEditingQuestion(null)
    setQuestionText('')
    setQuestionType('multiple-choice')
    setOptions(['', ''])
    setIsQuestionModalOpen(true)
  }

  const handleEditQuestion = (question) => {
    setEditingQuestion(question)
    setQuestionText(question.questionText)
    setQuestionType(question.questionType)
    setOptions(question.options.length > 0 ? question.options : ['', ''])
    setIsQuestionModalOpen(true)
  }

  const handleSaveQuestion = (e) => {
    e.preventDefault()
    if (!questionText.trim()) return

    const questionData = {
      text: questionText,
      type: questionType,
      options: questionType === 'multiple-choice' ? options.filter(opt => opt.trim()) : []
    }

    if (editingQuestion) {
      updateQuestion(id, editingQuestion.questionId, {
        questionText: questionData.text,
        questionType: questionData.type,
        options: questionData.options
      })
    } else {
      addQuestion(id, questionData)
    }

    setIsQuestionModalOpen(false)
  }

  const handleAddOption = () => {
    setOptions([...options, ''])
  }

  const handleUpdateOption = (index, value) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index))
    }
  }

  const handleBrandingUpdate = (field, value) => {
    const updatedBranding = {
      ...quiz.branding,
      [field]: value
    }
    updateQuiz(id, { branding: updatedBranding })
    setQuiz({ ...quiz, branding: updatedBranding })
  }

  if (!quiz) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{quiz.title}</h1>
          <p className="text-text-secondary">{quiz.description}</p>
        </div>
        <div className="flex space-x-3">
          <Button 
            variant="outline" 
            onClick={() => setShowBrandingPanel(!showBrandingPanel)}
          >
            <Palette className="w-4 h-4 mr-2" />
            Branding
          </Button>
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Link to={`/app/quiz/${id}/embed`}>
            <Button>
              <ExternalLink className="w-4 h-4 mr-2" />
              Embed
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Questions */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Questions</h2>
                <Button onClick={handleAddQuestion}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Question
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {quiz.questions?.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-text-secondary mb-4">No questions added yet</p>
                  <Button onClick={handleAddQuestion}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Question
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {quiz.questions?.map((question, index) => (
                    <div key={question.questionId} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="bg-primary text-white text-xs px-2 py-1 rounded">
                              Q{index + 1}
                            </span>
                            <span className="text-xs text-text-secondary uppercase tracking-wide">
                              {question.questionType.replace('-', ' ')}
                            </span>
                          </div>
                          <p className="font-medium text-text-primary mb-2">
                            {question.questionText}
                          </p>
                          {question.options.length > 0 && (
                            <div className="space-y-1">
                              {question.options.map((option, optIndex) => (
                                <div key={optIndex} className="text-sm text-text-secondary">
                                  • {option}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditQuestion(question)}
                            className="text-primary hover:text-blue-700"
                          >
                            <Move className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteQuestion(id, question.questionId)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Branding Panel */}
        {showBrandingPanel && (
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Branding</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Primary Color
                  </label>
                  <input
                    type="color"
                    value={quiz.branding?.primaryColor || '#3b82f6'}
                    onChange={(e) => handleBrandingUpdate('primaryColor', e.target.value)}
                    className="w-full h-10 rounded border"
                  />
                </div>
                <Input
                  label="Logo URL"
                  value={quiz.branding?.logo || ''}
                  onChange={(e) => handleBrandingUpdate('logo', e.target.value)}
                  placeholder="https://your-logo-url.com"
                />
                <Select
                  label="Font Family"
                  value={quiz.branding?.fontFamily || 'Inter'}
                  onChange={(e) => handleBrandingUpdate('fontFamily', e.target.value)}
                >
                  <option value="Inter">Inter</option>
                  <option value="Arial">Arial</option>
                  <option value="Helvetica">Helvetica</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Times New Roman">Times New Roman</option>
                </Select>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Question Modal */}
      <Modal
        isOpen={isQuestionModalOpen}
        onClose={() => setIsQuestionModalOpen(false)}
        title={editingQuestion ? 'Edit Question' : 'Add Question'}
      >
        <form onSubmit={handleSaveQuestion} className="space-y-4">
          <Textarea
            label="Question Text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Enter your question"
            required
          />
          
          <Select
            label="Question Type"
            value={questionType}
            onChange={(e) => setQuestionType(e.target.value)}
          >
            <option value="multiple-choice">Multiple Choice</option>
            <option value="text">Text Input</option>
            <option value="rating">Rating</option>
          </Select>

          {questionType === 'multiple-choice' && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Answer Options
              </label>
              {options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <Input
                    value={option}
                    onChange={(e) => handleUpdateOption(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="flex-1"
                  />
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={handleAddOption} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Option
              </Button>
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <Button type="submit" className="flex-1">
              {editingQuestion ? 'Update' : 'Add'} Question
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsQuestionModalOpen(false)}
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

export default QuizBuilder