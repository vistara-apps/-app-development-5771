import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import { BarChart3, Code, Users, Zap } from 'lucide-react'

const Landing = () => {
  const { user, login } = useApp()
  const [email, setEmail] = useState('')
  const [isLoginMode, setIsLoginMode] = useState(false)

  if (user) {
    return <Navigate to="/app" replace />
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (email) {
      login(email)
    }
  }

  const features = [
    {
      icon: Code,
      title: 'No-Code Quiz Builder',
      description: 'Create professional quizzes with our intuitive drag-and-drop interface. No technical skills required.'
    },
    {
      icon: Zap,
      title: 'Easy Website Integration',
      description: 'Embed quizzes anywhere with simple copy-paste embed codes. Works on any website or platform.'
    },
    {
      icon: Users,
      title: 'Lead Capture & Qualification',
      description: 'Automatically collect and qualify leads based on quiz responses. Segment prospects intelligently.'
    },
    {
      icon: BarChart3,
      title: 'Insightful Analytics',
      description: 'Track performance, completion rates, and user behavior to optimize your lead generation strategy.'
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <div className="container">
        <div className="flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-primary">QuizFlow</div>
          <Button 
            variant="outline" 
            onClick={() => setIsLoginMode(true)}
            className={isLoginMode ? 'hidden' : ''}
          >
            Sign In
          </Button>
        </div>

        <div className="py-20 text-center">
          <h1 className="text-5xl font-extrabold text-text-primary mb-6">
            Build & Embed Branded Quizzes Seamlessly
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto leading-7">
            Capture leads instantly with interactive quizzes. Create, customize, and embed branded quizzes on your website to engage visitors and qualify prospects automatically.
          </p>
          
          {!isLoginMode ? (
            <Button 
              size="lg" 
              onClick={() => setIsLoginMode(true)}
              className="px-8 py-4 text-lg"
            >
              Get Started Free
            </Button>
          ) : (
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <h2 className="text-2xl font-bold text-center">Get Started</h2>
                <p className="text-text-secondary text-center">Enter your email to begin</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <Input
                    type="email"
                    label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                  <Button type="submit" className="w-full">
                    Continue
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setIsLoginMode(false)}
                  >
                    Back
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Features Section */}
        <div className="py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Everything you need to capture leads</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-text-secondary">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="py-20 text-center">
          <h2 className="text-3xl font-bold mb-8">Simple, transparent pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-2">Basic</h3>
                <div className="text-4xl font-extrabold text-primary mb-4">$19<span className="text-lg text-text-secondary">/mo</span></div>
                <ul className="space-y-2 text-text-secondary">
                  <li>✓ Unlimited quizzes</li>
                  <li>✓ Basic analytics</li>
                  <li>✓ Email support</li>
                  <li>✓ Website embedding</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-primary border-2">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="text-4xl font-extrabold text-primary mb-4">$49<span className="text-lg text-text-secondary">/mo</span></div>
                <ul className="space-y-2 text-text-secondary">
                  <li>✓ Everything in Basic</li>
                  <li>✓ Advanced analytics</li>
                  <li>✓ Lead segmentation</li>
                  <li>✓ Priority support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing