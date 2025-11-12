'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  BookOpen, 
  Calculator, 
  Globe, 
  Clock, 
  Atom, 
  Dna, 
  MessageCircle, 
  Trophy, 
  Target, 
  Brain,
  User,
  Settings,
  BarChart3,
  CheckCircle,
  Star,
  Zap,
  Calendar,
  Award,
  TrendingUp,
  Play,
  ChevronRight,
  Menu,
  X
} from 'lucide-react'

type Subject = {
  id: string
  name: string
  icon: any
  color: string
  progress: number
  questions: number
  accuracy: number
}

type Question = {
  id: string
  subject: string
  question: string
  options: string[]
  correct: number
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
}

type User = {
  name: string
  email: string
  avatar: string
  level: number
  xp: number
  streak: number
  totalQuestions: number
  correctAnswers: number
}

const subjects: Subject[] = [
  { id: 'math', name: 'Matemática', icon: Calculator, color: 'bg-blue-500', progress: 75, questions: 120, accuracy: 85 },
  { id: 'portuguese', name: 'Português', icon: BookOpen, color: 'bg-green-500', progress: 60, questions: 95, accuracy: 78 },
  { id: 'history', name: 'História', icon: Clock, color: 'bg-amber-500', progress: 45, questions: 80, accuracy: 72 },
  { id: 'geography', name: 'Geografia', icon: Globe, color: 'bg-emerald-500', progress: 55, questions: 70, accuracy: 80 },
  { id: 'physics', name: 'Física', icon: Atom, color: 'bg-purple-500', progress: 40, questions: 60, accuracy: 68 },
  { id: 'chemistry', name: 'Química', icon: Zap, color: 'bg-orange-500', progress: 35, questions: 55, accuracy: 65 },
  { id: 'biology', name: 'Biologia', icon: Dna, color: 'bg-pink-500', progress: 50, questions: 75, accuracy: 75 }
]

const sampleQuestions: Question[] = [
  {
    id: '1',
    subject: 'math',
    question: 'Qual é o resultado de 2x + 5 = 15?',
    options: ['x = 5', 'x = 10', 'x = 7', 'x = 3'],
    correct: 0,
    explanation: 'Para resolver: 2x + 5 = 15, subtraímos 5 de ambos os lados: 2x = 10, depois dividimos por 2: x = 5',
    difficulty: 'easy'
  },
  {
    id: '2',
    subject: 'portuguese',
    question: 'Qual figura de linguagem está presente na frase "O vento sussurrava segredos"?',
    options: ['Metáfora', 'Personificação', 'Hipérbole', 'Comparação'],
    correct: 1,
    explanation: 'Personificação é atribuir características humanas a seres inanimados. O vento não pode sussurrar literalmente.',
    difficulty: 'medium'
  },
  {
    id: '3',
    subject: 'history',
    question: 'Em que ano foi proclamada a República no Brasil?',
    options: ['1888', '1889', '1890', '1891'],
    correct: 1,
    explanation: 'A República foi proclamada em 15 de novembro de 1889 pelo Marechal Deodoro da Fonseca.',
    difficulty: 'easy'
  }
]

export default function StudyMasterAI() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'ai', content: string}>>([])
  const [chatInput, setChatInput] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [onboardingStep, setOnboardingStep] = useState(0)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' })
  const [showSignup, setShowSignup] = useState(false)

  const [user, setUser] = useState<User>({
    name: 'Ana Silva',
    email: 'ana@email.com',
    avatar: '/api/placeholder/40/40',
    level: 12,
    xp: 2450,
    streak: 7,
    totalQuestions: 485,
    correctAnswers: 378
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.email && loginForm.password) {
      setIsAuthenticated(true)
      setShowOnboarding(true)
    }
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    if (signupForm.name && signupForm.email && signupForm.password) {
      setUser(prev => ({ ...prev, name: signupForm.name, email: signupForm.email }))
      setIsAuthenticated(true)
      setShowOnboarding(true)
    }
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false)
    setCurrentView('dashboard')
  }

  const startQuestion = (subjectId: string) => {
    const question = sampleQuestions.find(q => q.subject === subjectId) || sampleQuestions[0]
    setCurrentQuestion(question)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setCurrentView('question')
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const submitAnswer = () => {
    if (selectedAnswer !== null && currentQuestion) {
      setShowExplanation(true)
      if (selectedAnswer === currentQuestion.correct) {
        setUser(prev => ({
          ...prev,
          xp: prev.xp + 10,
          correctAnswers: prev.correctAnswers + 1,
          totalQuestions: prev.totalQuestions + 1
        }))
      } else {
        setUser(prev => ({
          ...prev,
          totalQuestions: prev.totalQuestions + 1
        }))
      }
    }
  }

  const sendChatMessage = () => {
    if (chatInput.trim()) {
      setChatMessages(prev => [...prev, { role: 'user', content: chatInput }])
      
      // Simular resposta da IA
      setTimeout(() => {
        setChatMessages(prev => [...prev, { 
          role: 'ai', 
          content: 'Ótima pergunta! Vou te ajudar com isso. Baseado no que você está estudando, recomendo focar primeiro nos conceitos fundamentais antes de partir para exercícios mais complexos.' 
        }])
      }, 1000)
      
      setChatInput('')
    }
  }

  // Tela de Login/Cadastro
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              StudyMaster AI
            </CardTitle>
            <CardDescription>
              Sua preparação inteligente para vestibulares
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={showSignup ? 'signup' : 'login'} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login" onClick={() => setShowSignup(false)}>Entrar</TabsTrigger>
                <TabsTrigger value="signup" onClick={() => setShowSignup(true)}>Cadastrar</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">Senha</Label>
                    <Input
                      id="password"
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                    Entrar
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nome</Label>
                    <Input
                      id="name"
                      value={signupForm.name}
                      onChange={(e) => setSignupForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-password">Senha</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      value={signupForm.password}
                      onChange={(e) => setSignupForm(prev => ({ ...prev, password: e.target.value }))}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                    Criar Conta
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Onboarding
  if (showOnboarding) {
    const onboardingSteps = [
      {
        title: "Bem-vindo(a) ao StudyMaster AI! 🚀",
        subtitle: "Vamos criar um plano de estudos personalizado para você",
        content: (
          <div className="text-center py-8">
            <div className="mx-auto w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6">
              <Brain className="w-12 h-12 text-white" />
            </div>
            <p className="text-gray-600">Sua jornada para o sucesso nos vestibulares começa aqui!</p>
          </div>
        )
      },
      {
        title: "Qual é seu objetivo?",
        subtitle: "Para que você está estudando?",
        content: (
          <div className="grid grid-cols-1 gap-4">
            {['ENEM', 'Vestibular específico', 'Concurso público', 'Reforço escolar'].map((option) => (
              <Button key={option} variant="outline" className="h-16 text-left justify-start">
                <Target className="w-5 h-5 mr-3" />
                {option}
              </Button>
            ))}
          </div>
        )
      },
      {
        title: "Quanto tempo você tem?",
        subtitle: "Quanto tempo por dia você pode dedicar aos estudos?",
        content: (
          <div className="grid grid-cols-1 gap-4">
            {['1-2 horas por dia', '3-4 horas por dia', '5-6 horas por dia', 'Mais de 6 horas'].map((option) => (
              <Button key={option} variant="outline" className="h-16 text-left justify-start">
                <Clock className="w-5 h-5 mr-3" />
                {option}
              </Button>
            ))}
          </div>
        )
      },
      {
        title: "Suas matérias favoritas",
        subtitle: "Quais matérias você quer focar mais?",
        content: (
          <div className="grid grid-cols-2 gap-4">
            {subjects.map((subject) => (
              <Button key={subject.id} variant="outline" className="h-20 flex-col">
                <subject.icon className="w-6 h-6 mb-2" />
                {subject.name}
              </Button>
            ))}
          </div>
        )
      },
      {
        title: "Plano criado! ✨",
        subtitle: "Seu cronograma personalizado está pronto",
        content: (
          <div className="text-center py-8">
            <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <p className="text-gray-600 mb-6">
              Criamos um plano de estudos baseado em suas respostas. Vamos começar sua jornada!
            </p>
            <Button onClick={handleOnboardingComplete} className="bg-gradient-to-r from-blue-500 to-purple-600">
              Ir para meu painel
            </Button>
          </div>
        )
      }
    ]

    const currentStep = onboardingSteps[onboardingStep]

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Progress value={(onboardingStep + 1) / onboardingSteps.length * 100} className="w-64" />
            </div>
            <CardTitle className="text-2xl">{currentStep.title}</CardTitle>
            <CardDescription>{currentStep.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            {currentStep.content}
            {onboardingStep < onboardingSteps.length - 1 && (
              <div className="flex justify-between mt-8">
                <Button 
                  variant="outline" 
                  onClick={() => setOnboardingStep(Math.max(0, onboardingStep - 1))}
                  disabled={onboardingStep === 0}
                >
                  Voltar
                </Button>
                <Button 
                  onClick={() => setOnboardingStep(onboardingStep + 1)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600"
                >
                  Próximo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // App Principal
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  StudyMaster AI
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'dashboard' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('subjects')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'subjects' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Matérias
              </button>
              <button
                onClick={() => setCurrentView('chat')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'chat' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Chat IA
              </button>
              <button
                onClick={() => setCurrentView('profile')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'profile' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Perfil
              </button>
            </nav>

            {/* User Avatar */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">{user.xp} XP</span>
              </div>
              <Avatar>
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['dashboard', 'subjects', 'chat', 'profile'].map((view) => (
                <button
                  key={view}
                  onClick={() => {
                    setCurrentView(view)
                    setMobileMenuOpen(false)
                  }}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors ${
                    currentView === view 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {view.charAt(0).toUpperCase() + view.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard */}
        {currentView === 'dashboard' && (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Olá, {user.name}! 👋</h2>
                  <p className="text-blue-100 mb-4">Pronto para mais um dia de estudos?</p>
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-5 h-5" />
                      <span>Nível {user.level}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5" />
                      <span>{user.streak} dias seguidos</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                    <Brain className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total de Questões</p>
                      <p className="text-2xl font-bold text-gray-900">{user.totalQuestions}</p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Acertos</p>
                      <p className="text-2xl font-bold text-green-600">{user.correctAnswers}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Precisão</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {Math.round((user.correctAnswers / user.totalQuestions) * 100)}%
                      </p>
                    </div>
                    <Target className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">XP Total</p>
                      <p className="text-2xl font-bold text-yellow-600">{user.xp}</p>
                    </div>
                    <Star className="w-8 h-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Continuar Estudando</span>
                  </CardTitle>
                  <CardDescription>Suas matérias com maior prioridade</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {subjects.slice(0, 3).map((subject) => (
                    <div key={subject.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${subject.color} rounded-lg flex items-center justify-center`}>
                          <subject.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{subject.name}</p>
                          <p className="text-sm text-gray-600">{subject.progress}% completo</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        onClick={() => startQuestion(subject.id)}
                        className="bg-gradient-to-r from-blue-500 to-purple-600"
                      >
                        Estudar
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Progresso Semanal</span>
                  </CardTitle>
                  <CardDescription>Seu desempenho nos últimos 7 dias</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Questões respondidas</span>
                      <span className="font-medium">47</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Taxa de acerto</span>
                      <span className="font-medium text-green-600">82%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Tempo estudado</span>
                      <span className="font-medium">8h 30min</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sequência atual</span>
                      <span className="font-medium text-orange-600">{user.streak} dias</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Subjects View */}
        {currentView === 'subjects' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Suas Matérias</h2>
              <p className="text-gray-600">Escolha uma matéria para começar a estudar</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject) => (
                <Card key={subject.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${subject.color} rounded-xl flex items-center justify-center`}>
                        <subject.icon className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="secondary">{subject.accuracy}% precisão</Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
                    <p className="text-gray-600 mb-4">{subject.questions} questões respondidas</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progresso</span>
                        <span>{subject.progress}%</span>
                      </div>
                      <Progress value={subject.progress} className="h-2" />
                    </div>
                    
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      onClick={() => startQuestion(subject.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Começar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Question View */}
        {currentView === 'question' && currentQuestion && (
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="capitalize">
                    {subjects.find(s => s.id === currentQuestion.subject)?.name}
                  </Badge>
                  <Badge 
                    variant={currentQuestion.difficulty === 'easy' ? 'default' : 
                            currentQuestion.difficulty === 'medium' ? 'secondary' : 'destructive'}
                  >
                    {currentQuestion.difficulty === 'easy' ? 'Fácil' : 
                     currentQuestion.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                        selectedAnswer === index
                          ? showExplanation
                            ? index === currentQuestion.correct
                              ? 'border-green-500 bg-green-50 text-green-800'
                              : 'border-red-500 bg-red-50 text-red-800'
                            : 'border-blue-500 bg-blue-50'
                          : showExplanation && index === currentQuestion.correct
                          ? 'border-green-500 bg-green-50 text-green-800'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="font-medium mr-3">
                        {String.fromCharCode(65 + index)})
                      </span>
                      {option}
                    </button>
                  ))}
                </div>

                {showExplanation && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Explicação:</h4>
                    <p className="text-blue-800">{currentQuestion.explanation}</p>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setCurrentView('subjects')}
                  >
                    Voltar às Matérias
                  </Button>
                  
                  {!showExplanation ? (
                    <Button 
                      onClick={submitAnswer}
                      disabled={selectedAnswer === null}
                      className="bg-gradient-to-r from-blue-500 to-purple-600"
                    >
                      Responder
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => {
                        const nextQuestion = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)]
                        setCurrentQuestion(nextQuestion)
                        setSelectedAnswer(null)
                        setShowExplanation(false)
                      }}
                      className="bg-gradient-to-r from-blue-500 to-purple-600"
                    >
                      Próxima Questão
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Chat View */}
        {currentView === 'chat' && (
          <div className="max-w-4xl mx-auto">
            <Card className="h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat com IA Tutor</span>
                </CardTitle>
                <CardDescription>
                  Tire suas dúvidas sobre qualquer matéria
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {chatMessages.length === 0 && (
                    <div className="text-center text-gray-500 py-8">
                      <Brain className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>Olá! Sou seu tutor de IA. Como posso te ajudar hoje?</p>
                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {['Explicar uma fórmula', 'Dicas de estudo', 'Resolver exercício', 'Revisar conteúdo'].map((suggestion) => (
                          <Button 
                            key={suggestion}
                            variant="outline" 
                            size="sm"
                            onClick={() => setChatInput(suggestion)}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {chatMessages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.role === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        {message.content}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Digite sua pergunta..."
                    onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                    className="flex-1"
                  />
                  <Button 
                    onClick={sendChatMessage}
                    className="bg-gradient-to-r from-blue-500 to-purple-600"
                  >
                    Enviar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Profile View */}
        {currentView === 'profile' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Meu Perfil</CardTitle>
                <CardDescription>Gerencie suas informações e configurações</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-6 mb-8">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-2xl font-bold">{user.name}</h3>
                    <p className="text-gray-600">{user.email}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-600">
                        Nível {user.level}
                      </Badge>
                      <span className="text-sm text-gray-600">{user.xp} XP</span>
                    </div>
                  </div>
                </div>

                <Tabs defaultValue="stats" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="stats">Estatísticas</TabsTrigger>
                    <TabsTrigger value="achievements">Conquistas</TabsTrigger>
                    <TabsTrigger value="settings">Configurações</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="stats" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Desempenho Geral</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex justify-between">
                            <span>Questões respondidas</span>
                            <span className="font-medium">{user.totalQuestions}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Respostas corretas</span>
                            <span className="font-medium text-green-600">{user.correctAnswers}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Taxa de acerto</span>
                            <span className="font-medium">
                              {Math.round((user.correctAnswers / user.totalQuestions) * 100)}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Sequência atual</span>
                            <span className="font-medium text-orange-600">{user.streak} dias</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Progresso por Matéria</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {subjects.slice(0, 4).map((subject) => (
                            <div key={subject.id}>
                              <div className="flex justify-between text-sm mb-1">
                                <span>{subject.name}</span>
                                <span>{subject.progress}%</span>
                              </div>
                              <Progress value={subject.progress} className="h-2" />
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="achievements" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: 'Primeira Questão', description: 'Respondeu sua primeira questão', earned: true },
                        { title: 'Sequência de 7 dias', description: 'Estudou por 7 dias seguidos', earned: true },
                        { title: 'Mestre em Matemática', description: '100 questões corretas em Matemática', earned: false },
                        { title: 'Perfeccionista', description: '95% de acerto em uma matéria', earned: false },
                      ].map((achievement, index) => (
                        <Card key={index} className={achievement.earned ? 'border-yellow-200 bg-yellow-50' : 'opacity-60'}>
                          <CardContent className="p-4 flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              achievement.earned ? 'bg-yellow-500' : 'bg-gray-300'
                            }`}>
                              <Award className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-medium">{achievement.title}</h4>
                              <p className="text-sm text-gray-600">{achievement.description}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="settings" className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name">Nome</Label>
                        <Input id="name" value={user.name} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={user.email} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="notifications">Notificações</Label>
                        <div className="mt-2 space-y-2">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Lembretes de estudo</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked />
                            <span className="text-sm">Conquistas e progresso</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" />
                            <span className="text-sm">Newsletter semanal</span>
                          </label>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
                        Salvar Alterações
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}