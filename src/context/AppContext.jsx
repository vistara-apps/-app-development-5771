import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [submissions, setSubmissions] = useState([])

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('quizflow_user')
    const savedQuizzes = localStorage.getItem('quizflow_quizzes')
    const savedSubmissions = localStorage.getItem('quizflow_submissions')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedQuizzes) {
      setQuizzes(JSON.parse(savedQuizzes))
    }
    if (savedSubmissions) {
      setSubmissions(JSON.parse(savedSubmissions))
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('quizflow_user', JSON.stringify(user))
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('quizflow_quizzes', JSON.stringify(quizzes))
  }, [quizzes])

  useEffect(() => {
    localStorage.setItem('quizflow_submissions', JSON.stringify(submissions))
  }, [submissions])

  const login = (email) => {
    const newUser = {
      userId: Date.now().toString(),
      email,
      subscriptionPlan: 'basic',
      createdAt: new Date().toISOString()
    }
    setUser(newUser)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('quizflow_user')
  }

  const createQuiz = (title, description) => {
    const newQuiz = {
      quizId: Date.now().toString(),
      userId: user?.userId,
      title,
      description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      embedCode: `<iframe src="${window.location.origin}/embed/${Date.now()}" width="100%" height="600" frameborder="0"></iframe>`,
      questions: [],
      branding: {
        primaryColor: '#3b82f6',
        logo: '',
        fontFamily: 'Inter'
      }
    }
    setQuizzes(prev => [...prev, newQuiz])
    return newQuiz
  }

  const updateQuiz = (quizId, updates) => {
    setQuizzes(prev => prev.map(quiz => 
      quiz.quizId === quizId 
        ? { ...quiz, ...updates, updatedAt: new Date().toISOString() }
        : quiz
    ))
  }

  const deleteQuiz = (quizId) => {
    setQuizzes(prev => prev.filter(quiz => quiz.quizId !== quizId))
  }

  const addQuestion = (quizId, question) => {
    const newQuestion = {
      questionId: Date.now().toString(),
      quizId,
      questionText: question.text,
      questionType: question.type,
      options: question.options || []
    }
    
    updateQuiz(quizId, {
      questions: [...(getQuiz(quizId)?.questions || []), newQuestion]
    })
  }

  const updateQuestion = (quizId, questionId, updates) => {
    const quiz = getQuiz(quizId)
    if (quiz) {
      const updatedQuestions = quiz.questions.map(q =>
        q.questionId === questionId ? { ...q, ...updates } : q
      )
      updateQuiz(quizId, { questions: updatedQuestions })
    }
  }

  const deleteQuestion = (quizId, questionId) => {
    const quiz = getQuiz(quizId)
    if (quiz) {
      const updatedQuestions = quiz.questions.filter(q => q.questionId !== questionId)
      updateQuiz(quizId, { questions: updatedQuestions })
    }
  }

  const getQuiz = (quizId) => {
    return quizzes.find(quiz => quiz.quizId === quizId)
  }

  const submitQuizResponse = (quizId, leadInfo, answers) => {
    const submission = {
      submissionId: Date.now().toString(),
      quizId,
      submittedAt: new Date().toISOString(),
      leadInfo,
      answers,
      leadScore: calculateLeadScore(answers),
      segment: determineSegment(answers)
    }
    setSubmissions(prev => [...prev, submission])
    return submission
  }

  const calculateLeadScore = (answers) => {
    // Simple scoring algorithm - can be enhanced
    return Math.floor(Math.random() * 100) + 1
  }

  const determineSegment = (answers) => {
    // Simple segmentation - can be enhanced
    const segments = ['Hot Lead', 'Warm Lead', 'Cold Lead', 'Qualified Prospect']
    return segments[Math.floor(Math.random() * segments.length)]
  }

  const value = {
    user,
    quizzes,
    submissions,
    login,
    logout,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    getQuiz,
    submitQuizResponse
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}