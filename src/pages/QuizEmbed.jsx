import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Alert from '../components/ui/Alert'
import { Copy, ExternalLink, Code, ArrowLeft } from 'lucide-react'

const QuizEmbed = () => {
  const { id } = useParams()
  const { getQuiz } = useApp()
  const [copiedType, setCopiedType] = useState(null)
  
  const quiz = getQuiz(id)

  if (!quiz) {
    return <div>Quiz not found</div>
  }

  const embedIframe = `<iframe src="${window.location.origin}/embed/${quiz.quizId}" width="100%" height="600" frameborder="0" style="border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);"></iframe>`
  
  const embedScript = `<div id="quizflow-${quiz.quizId}"></div>
<script>
  (function() {
    var iframe = document.createElement('iframe');
    iframe.src = '${window.location.origin}/embed/${quiz.quizId}';
    iframe.width = '100%';
    iframe.height = '600';
    iframe.frameBorder = '0';
    iframe.style.borderRadius = '8px';
    iframe.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    document.getElementById('quizflow-${quiz.quizId}').appendChild(iframe);
  })();
</script>`

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to={`/app/quiz/${id}`}>
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Editor
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Embed Quiz</h1>
            <p className="text-text-secondary">{quiz.title}</p>
          </div>
        </div>
      </div>

      <Alert variant="info">
        <div>
          <p className="font-medium">Ready to embed!</p>
          <p className="text-sm mt-1">
            Copy one of the embed codes below and paste it into your website's HTML where you want the quiz to appear.
          </p>
        </div>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* iFrame Embed */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">iFrame Embed</h3>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(embedIframe, 'iframe')}
              >
                <Copy className="w-4 h-4 mr-2" />
                {copiedType === 'iframe' ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">
                Simple iframe embed. Works on most websites and CMS platforms.
              </p>
              <div className="bg-gray-50 p-4 rounded-md">
                <pre className="text-xs text-text-primary overflow-x-auto whitespace-pre-wrap">
                  {embedIframe}
                </pre>
              </div>
              <div className="text-xs text-text-secondary">
                <p className="font-medium mb-1">Best for:</p>
                <ul className="space-y-1">
                  <li>• WordPress, Webflow, Squarespace</li>
                  <li>• Simple HTML websites</li>
                  <li>• Quick implementation</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* JavaScript Embed */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-accent" />
                <h3 className="font-semibold">JavaScript Embed</h3>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(embedScript, 'script')}
              >
                <Copy className="w-4 h-4 mr-2" />
                {copiedType === 'script' ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">
                JavaScript embed with more control over positioning and styling.
              </p>
              <div className="bg-gray-50 p-4 rounded-md">
                <pre className="text-xs text-text-primary overflow-x-auto whitespace-pre-wrap">
                  {embedScript}
                </pre>
              </div>
              <div className="text-xs text-text-secondary">
                <p className="font-medium mb-1">Best for:</p>
                <ul className="space-y-1">
                  <li>• Custom websites</li>
                  <li>• React, Vue, Angular apps</li>
                  <li>• Advanced integrations</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Preview */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <ExternalLink className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Preview</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="bg-surface rounded-lg shadow-card p-6 max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-text-primary mb-2">{quiz.title}</h2>
                <p className="text-text-secondary">{quiz.description}</p>
              </div>
              
              {quiz.questions?.length > 0 ? (
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="font-medium">{quiz.questions[0].questionText}</p>
                    {quiz.questions[0].options.length > 0 && (
                      <div className="mt-2 space-y-2">
                        {quiz.questions[0].options.map((option, index) => (
                          <label key={index} className="flex items-center space-x-2 text-sm">
                            <input type="radio" name="preview" className="text-primary" />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                  <Button variant="outline" disabled>
                    Continue
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-text-secondary">Add questions to see preview</p>
                  <Link to={`/app/quiz/${id}`}>
                    <Button className="mt-4">
                      Add Questions
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold">How to Embed</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-text-primary mb-2">1. Copy the embed code</h4>
              <p className="text-sm text-text-secondary">
                Choose either the iFrame or JavaScript embed code above and copy it to your clipboard.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">2. Paste into your website</h4>
              <p className="text-sm text-text-secondary">
                Add the code to your website's HTML where you want the quiz to appear. Most page builders have an "Embed" or "HTML" block.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">3. Publish and test</h4>
              <p className="text-sm text-text-secondary">
                Save your changes and publish your page. Test the quiz to make sure it's working properly.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default QuizEmbed