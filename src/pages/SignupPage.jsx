import React, { useState } from 'react'
import { FaGithub, FaGoogle } from 'react-icons/fa'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { Link, useParams } from 'react-router'
import Navbar from '../components/Navbar'

const roleLabelMap = {
  student: 'Student',
  employer: 'Employer',
}

const SignupPage = () => {
  const { role = 'student' } = useParams()
  const safeRole = role === 'employer' ? 'employer' : 'student'
  const roleLabel = roleLabelMap[safeRole]

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-lg items-center px-4 py-10 sm:px-6">
        <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Create account</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">Create Account as {roleLabel}</h1>

          <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
            <Link
              to="/signup/student"
              className={`rounded-md px-3 py-2 text-center text-sm font-medium transition ${
                safeRole === 'student' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student
            </Link>
            <Link
              to="/signup/employer"
              className={`rounded-md px-3 py-2 text-center text-sm font-medium transition ${
                safeRole === 'employer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Employer
            </Link>
          </div>

          <form className="mt-6 space-y-4">
            <div className="space-y-2">
              <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 pr-11 text-slate-900 outline-none transition focus:border-slate-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700">
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 pr-11 text-slate-900 outline-none transition focus:border-slate-700"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-600"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              By signing up, you agree to our{' '}
              <Link to="#" className="font-medium text-slate-900 underline-offset-2 hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="#" className="font-medium text-slate-900 underline-offset-2 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>

            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Create Account as {roleLabel}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-sm text-slate-500">
            <span className="h-px flex-1 bg-slate-200" />
            <span>or continue with</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <FaGoogle /> Google
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <FaGithub /> GitHub
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to={`/login/${safeRole}`} className="font-semibold text-slate-900 underline-offset-2 hover:underline">
              Login
            </Link>
          </p>
        </section>
      </main>
    </>
  )
}

export default SignupPage
