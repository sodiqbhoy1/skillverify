import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { FiCheckCircle, FiClock, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Navbar from '../components/Navbar'

const dashboardStorageKey = 'student-dashboard-data'
const testResultStorageKey = 'student-test-result'
const totalSeconds = 15 * 60

const questions = [
  {
    question: 'Which file type is most suitable for a resume upload when the platform asks for PDF, DOCX, or TXT?',
    options: ['.png', '.pdf', '.mp4', '.exe'],
    answer: '.pdf',
  },
  {
    question: 'Which of these is the best description of a portfolio?',
    options: ['A list of passwords', 'A collection of your work samples', 'A browser extension', 'A type of compiler'],
    answer: 'A collection of your work samples',
  },
  {
    question: 'What does URL stand for?',
    options: [
      'Uniform Resource Locator',
      'Universal Research Link',
      'User Route List',
      'Unified Record Loader',
    ],
    answer: 'Uniform Resource Locator',
  },
  {
    question: 'Which skill is most useful when writing a project description?',
    options: ['Copying random text', 'Explaining your role and tools used', 'Hiding your contributions', 'Using only emojis'],
    answer: 'Explaining your role and tools used',
  },
  {
    question: 'What is a common benefit of using version control like Git?',
    options: ['It deletes your files', 'It tracks changes and collaboration', 'It creates viruses', 'It slows the browser'],
    answer: 'It tracks changes and collaboration',
  },
  {
    question: 'If a link is invalid, what should you do before submitting?',
    options: ['Ignore it', 'Fix the URL format', 'Delete the project', 'Close the browser'],
    answer: 'Fix the URL format',
  },
  {
    question: 'Which item is most likely to show technical ability in a project portfolio?',
    options: ['A shopping list', 'A working app with screenshots and explanation', 'A blank page', 'A social media bio only'],
    answer: 'A working app with screenshots and explanation',
  },
  {
    question: 'What is the best practice when naming uploaded project files?',
    options: ['Use clear names', 'Use random letters only', 'Use spaces only', 'Use emojis only'],
    answer: 'Use clear names',
  },
  {
    question: 'Which action helps you stay within a test timer?',
    options: ['Ignore the timer', 'Track the remaining time', 'Refresh the page repeatedly', 'Leave the test open forever'],
    answer: 'Track the remaining time',
  },
  {
    question: 'A skill verification test is mainly used to:',
    options: ['Verify competence', 'Replace all learning', 'Delete certificates', 'Stop collaboration'],
    answer: 'Verify competence',
  },
  {
    question: 'Which of the following is an example of a project link?',
    options: ['https://github.com/user/repo', 'project-folder', 'resume.docx', 'Skill Test'],
    answer: 'https://github.com/user/repo',
  },
  {
    question: 'What should you do after completing all questions?',
    options: ['Submit the test', 'Close the tab without saving', 'Change the timer', 'Delete your answers'],
    answer: 'Submit the test',
  },
]

const formatTime = (seconds) => {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const remainingSeconds = String(seconds % 60).padStart(2, '0')
  return `${minutes}:${remainingSeconds}`
}

const StudentTestPage = () => {
  const navigate = useNavigate()
  const intervalRef = useRef(null)
  const hasSubmittedRef = useRef(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds)
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(''))
  const [dashboardData, setDashboardData] = useState(null)

  useEffect(() => {
    const storedDashboard = window.sessionStorage.getItem(dashboardStorageKey)

    if (!storedDashboard) {
      navigate('/student/dashboard', { replace: true })
      return
    }

    try {
      setDashboardData(JSON.parse(storedDashboard))
    } catch {
      navigate('/student/dashboard', { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setRemainingSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(intervalRef.current)
          return 0
        }

        return value - 1
      })
    }, 1000)

    return () => {
      window.clearInterval(intervalRef.current)
    }
  }, [])

  useEffect(() => {
    if (remainingSeconds === 0 && !hasSubmittedRef.current) {
      submitTest()
    }
  }, [remainingSeconds])

  const answeredCount = answers.filter(Boolean).length

  const submitTest = () => {
    if (hasSubmittedRef.current) {
      return
    }

    hasSubmittedRef.current = true
    window.clearInterval(intervalRef.current)

    const correctCount = answers.reduce((count, selectedAnswer, index) => {
      return selectedAnswer === questions[index].answer ? count + 1 : count
    }, 0)

    const score = Math.round((correctCount / questions.length) * 100)
    const result = {
      submitted: true,
      score,
      correctCount,
      answeredCount,
      totalQuestions: questions.length,
      passed: score >= 70,
      answers,
      submittedAt: new Date().toISOString(),
      studentName: dashboardData?.fullName || 'Student',
    }

    window.sessionStorage.setItem(testResultStorageKey, JSON.stringify(result))
    navigate('/student/result', { replace: true })
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Digital Skill Test</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {dashboardData?.fullName ? `${dashboardData.fullName},` : 'Student,'} complete your CBT assessment
              </h1>
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700">
              <FiClock className="text-slate-900" />
              <span className="text-sm font-semibold">{formatTime(remainingSeconds)}</span>
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-slate-900 transition-all"
              style={{ width: `${(answeredCount / questions.length) * 100}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Answered {answeredCount} of {questions.length} questions
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  answers[currentQuestionIndex] ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {answers[currentQuestionIndex] ? 'Answered' : 'Not answered'}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-semibold text-slate-900">{currentQuestion.question}</h2>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = answers[currentQuestionIndex] === option

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestionIndex}`}
                      value={option}
                      checked={isSelected}
                      onChange={() => {
                        const nextAnswers = [...answers]
                        nextAnswers[currentQuestionIndex] = option
                        setAnswers(nextAnswers)
                      }}
                      className="sr-only"
                    />
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs font-bold">
                      {String.fromCharCode(65 + currentQuestion.options.indexOf(option))}
                    </span>
                    <span>{option}</span>
                  </label>
                )
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setCurrentQuestionIndex((value) => Math.max(value - 1, 0))}
                disabled={currentQuestionIndex === 0}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft /> Previous
              </button>

              <button
                type="button"
                onClick={() => {
                  if (currentQuestionIndex === questions.length - 1) {
                    submitTest()
                    return
                  }

                  setCurrentQuestionIndex((value) => Math.min(value + 1, questions.length - 1))
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {currentQuestionIndex === questions.length - 1 ? 'Submit Test' : 'Next'}
                {currentQuestionIndex === questions.length - 1 ? null : <FiChevronRight />}
              </button>
            </div>
          </section>

          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-lg font-semibold text-slate-900">Question Navigator</h3>
            <p className="mt-1 text-sm text-slate-600">Answered questions are highlighted.</p>

            <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-4">
              {questions.map((question, index) => {
                const isAnswered = Boolean(answers[index])
                const isActive = index === currentQuestionIndex

                return (
                  <button
                    key={question.question}
                    type="button"
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`flex h-10 items-center justify-center rounded-lg text-sm font-semibold transition ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : isAnswered
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 space-y-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <FiCheckCircle className="text-emerald-600" />
                <span>{answeredCount} answered</span>
              </div>
              <p>Timer runs automatically and submits the test when it reaches zero.</p>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}

export default StudentTestPage
