import React, { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { FaGithub, FaGoogle } from 'react-icons/fa'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { Link, useNavigate, useParams } from 'react-router'
import Navbar from '../components/Navbar'

const roleLabelMap = {
  student: 'Student',
  employer: 'Employer',
}

const LoginPage = () => {
  const { role = 'student' } = useParams()
  const safeRole = role === 'employer' ? 'employer' : 'student'
  const roleLabel = roleLabelMap[safeRole]
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().trim().email('Enter a valid email').required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    }),
    onSubmit: () => {
      if (safeRole === 'student') {
        navigate('/student/dashboard')
        return
      }

      navigate('/')
    },
  })

  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-md items-center px-4 py-10 sm:px-6">
        <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Welcome back</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">Login as {roleLabel}</h1>

          <form className="mt-6 space-y-4" onSubmit={formik.handleSubmit}>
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
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
              />
              {formik.touched.email && formik.errors.email ? (
                <p className="text-sm text-red-600">{formik.errors.email}</p>
              ) : null}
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
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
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
              {formik.touched.password && formik.errors.password ? (
                <p className="text-sm text-red-600">{formik.errors.password}</p>
              ) : null}
            </div>

            <div className="flex items-center justify-between">
              <Link to="#" className="text-sm text-slate-700 underline-offset-2 hover:underline">
                Forgot Password?
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Login
              </button>
            </div>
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
            No account yet?{' '}
            <Link to={`/signup/${safeRole}`} className="font-semibold text-slate-900 underline-offset-2 hover:underline">
              Create one
            </Link>
          </p>
        </section>
      </main>
    </>
  )
}

export default LoginPage
