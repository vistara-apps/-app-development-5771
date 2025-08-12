import React from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import { BarChart3, Users, Target, TrendingUp, FileText } from 'lucide-react'

const Analytics = () => {
  const { quizzes, submissions } = useApp()

  // Calculate analytics data
  const totalQuizzes = quizzes.length
  const totalSubmissions = submissions.length
  const avgCompletionRate = totalQuizzes > 0 ? Math.round((totalSubmissions / totalQuizzes) * 100) : 0
  const avgLeadScore = totalSubmissions > 0 
    ? Math.round(submissions.reduce((sum, s) => sum + s.leadScore, 0) / totalSubmissions)
    : 0

  // Segment distribution
  const segmentCounts = submissions.reduce((acc, submission) => {
    acc[submission.segment] = (acc[submission.segment] || 0) + 1
    return acc
  }, {})

  // Quiz performance
  const quizPerformance = quizzes.map(quiz => {
    const quizSubmissions = submissions.filter(s => s.quizId === quiz.quizId)
    return {
      ...quiz,
      submissions: quizSubmissions.length,
      avgScore: quizSubmissions.length > 0 
        ? Math.round(quizSubmissions.reduce((sum, s) => sum + s.leadScore, 0) / quizSubmissions.length)
        : 0
    }
  }).sort((a, b) => b.submissions - a.submissions)

  // Recent submissions
  const recentSubmissions = submissions
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
        <p className="text-text-secondary">Track your quiz performance and lead generation</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Total Quizzes</p>
                <p className="text-2xl font-bold">{totalQuizzes}</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Total Submissions</p>
                <p className="text-2xl font-bold">{totalSubmissions}</p>
              </div>
              <Users className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Avg. Lead Score</p>
                <p className="text-2xl font-bold">{avgLeadScore}</p>
              </div>
              <Target className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Completion Rate</p>
                <p className="text-2xl font-bold">{avgCompletionRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lead Segments */}
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Lead Segments</h3>
          </CardHeader>
          <CardContent>
            {Object.keys(segmentCounts).length === 0 ? (
              <div className="text-center py-8">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-text-secondary">No lead data yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(segmentCounts).map(([segment, count]) => (
                  <div key={segment} className="flex items-center justify-between">
                    <span className="text-text-primary font-medium">{segment}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(count / totalSubmissions) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-text-secondary text-sm w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quiz Performance */}
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Quiz Performance</h3>
          </CardHeader>
          <CardContent>
            {quizPerformance.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-text-secondary">No quizzes created yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {quizPerformance.map((quiz) => (
                  <div key={quiz.quizId} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-text-primary">{quiz.title}</h4>
                      <span className="text-sm text-text-secondary">{quiz.submissions} submissions</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Avg. Score: {quiz.avgScore}</span>
                      <span className="text-text-secondary">Questions: {quiz.questions?.length || 0}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Recent Submissions</h3>
        </CardHeader>
        <CardContent>
          {recentSubmissions.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">No submissions yet</p>
              <p className="text-sm text-text-secondary mt-2">
                Share your quiz links to start collecting leads
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Contact</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Quiz</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Score</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Segment</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSubmissions.map((submission) => {
                    const quiz = quizzes.find(q => q.quizId === submission.quizId)
                    return (
                      <tr key={submission.submissionId} className="border-b">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-text-primary">
                              {submission.leadInfo.name || 'Anonymous'}
                            </p>
                            <p className="text-sm text-text-secondary">
                              {submission.leadInfo.email}
                            </p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-text-primary">
                          {quiz?.title || 'Unknown Quiz'}
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-text-primary">
                            {submission.leadScore}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            {submission.segment}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-text-secondary">
                          {new Date(submission.submittedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default Analytics