import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FiAward, FiCheckCircle, FiFileText } from 'react-icons/fi'
import Navbar from '../components/Navbar'

const testResultStorageKey = 'student-test-result'

const StudentResultPage = () => {
  const navigate = useNavigate()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const storedResult = window.sessionStorage.getItem(testResultStorageKey)

    if (!storedResult) {
      navigate('/student/test', { replace: true })
      return
    }

    try {
      const parsedResult = JSON.parse(storedResult)
      if (!parsedResult?.submitted) {
        navigate('/student/test', { replace: true })
        return
      }

      setResult(parsedResult)
    } catch {
      navigate('/student/test', { replace: true })
    }
  }, [navigate])

  if (!result) {
    return null
  }

  const percentage = result.score
  const passed = result.passed

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <section className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white">
            <FiAward size={26} />
          </div>

          <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">Test Result</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {passed ? 'You passed the digital test' : 'Test completed'}
          </h1>
          <p className="mt-2 text-slate-600">
            {passed
              ? 'Your score qualifies you for the next certification step.'
              : 'Review your weak areas and try again to improve your score.'}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <FiFileText className="text-slate-700" size={20} />
              <p className="mt-3 text-sm text-slate-500">Questions</p>
              <p className="text-2xl font-bold text-slate-900">{result.totalQuestions}</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <FiCheckCircle className="text-emerald-600" size={20} />
              <p className="mt-3 text-sm text-slate-500">Correct Answers</p>
              <p className="text-2xl font-bold text-slate-900">{result.correctCount}</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <FiAward className="text-slate-700" size={20} />
              <p className="mt-3 text-sm text-slate-500">Score</p>
              <p className="text-2xl font-bold text-slate-900">{percentage}%</p>
            </article>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Status</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {passed ? 'Certificate ready' : 'Certificate not yet available'}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {passed
                ? 'You can continue to the certification workflow.'
                : 'Reach the passing score to unlock the certificate.'}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/student/dashboard"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Back to Dashboard
            </Link>
            <Link
              to="/student/test"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Retake Test
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}

export default StudentResultPage
