import React, { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { FiCheckCircle, FiCircle } from 'react-icons/fi'
import { useNavigate } from 'react-router'
import Navbar from '../components/Navbar'

const allowedCvTypes = ['pdf', 'docx', 'txt']
const allowedPortfolioTypes = ['pdf', 'doc', 'docx', 'txt', 'zip']
const dashboardStorageKey = 'student-dashboard-data'
const testResultStorageKey = 'student-test-result'

const getExtension = (fileName = '') => fileName.split('.').pop()?.toLowerCase() || ''

const StudentDashboardPage = () => {
  const navigate = useNavigate()
  const [testCompleted] = useState(() => {
    const storedResult = window.sessionStorage.getItem(testResultStorageKey)

    if (!storedResult) {
      return false
    }

    try {
      const parsedResult = JSON.parse(storedResult)
      return Boolean(parsedResult?.submitted)
    } catch {
      return false
    }
  })

  const formik = useFormik({
    validateOnMount: true,
    initialValues: {
      fullName: '',
      email: '',
      fieldOfStudy: '',
      cvFile: null,
      projectFile: null,
      projectLink: '',
      projectDescription: '',
    },
    validationSchema: Yup.object({
      fullName: Yup.string().trim().min(2, 'Full name must be at least 2 characters').required('Full name is required'),
      email: Yup.string().trim().email('Enter a valid email').required('Email is required'),
      fieldOfStudy: Yup.string().trim().required('Field of study is required'),
      cvFile: Yup.mixed()
        .required('Please upload your CV')
        .test('cv-format', 'CV must be PDF, DOCX, or TXT', (value) => {
          if (!value) return false
          const ext = getExtension(value.name)
          return allowedCvTypes.includes(ext)
        }),
      projectFile: Yup.mixed().test('project-format', 'Portfolio file must be PDF, DOC, DOCX, TXT, or ZIP', (value) => {
        if (!value) return true
        const ext = getExtension(value.name)
        return allowedPortfolioTypes.includes(ext)
      }),
      projectLink: Yup.string().trim().test('project-link-url', 'Enter a valid project link', (value) => {
        if (!value) return true
        try {
          new URL(value)
          return true
        } catch {
          return false
        }
      }),
      projectDescription: Yup.string().trim().max(600, 'Project description must be 600 characters or less'),
    }).test(
      'project-evidence',
      'Upload a project file, project link, or project description',
      (values) => Boolean(values?.projectFile || values?.projectLink?.trim() || values?.projectDescription?.trim()),
    ),
    onSubmit: (values) => {
      const dashboardData = {
        fullName: values.fullName,
        email: values.email,
        fieldOfStudy: values.fieldOfStudy,
        cvFileName: values.cvFile?.name || '',
        projectFileName: values.projectFile?.name || '',
        projectLink: values.projectLink,
        projectDescription: values.projectDescription,
      }

      window.sessionStorage.setItem(dashboardStorageKey, JSON.stringify(dashboardData))
      navigate('/student/test')
    },
  })

  const isDashboardComplete = formik.isValid
  const projectProvided = Boolean(formik.values.projectFile || formik.values.projectLink.trim() || formik.values.projectDescription.trim())

  const progressSteps = [
    { label: 'Upload CV', completed: Boolean(formik.values.cvFile) },
    { label: 'Upload Projects', completed: projectProvided },
    { label: 'Take Skills Test', completed: testCompleted },
    { label: 'Get Certificate', completed: testCompleted },
  ]

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Student Dashboard</h1>
        </header>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900">Your Progress</h2>
            <p className="mt-1 text-sm text-slate-600">Complete all steps to get certified</p>

            <ul className="mt-5 space-y-3">
              {progressSteps.map((step) => (
                <li key={step.label} className="flex items-center gap-3 text-sm sm:text-base">
                  {step.completed ? (
                    <FiCheckCircle className="text-emerald-600" size={20} />
                  ) : (
                    <FiCircle className="text-slate-400" size={20} />
                  )}
                  <span className={step.completed ? 'font-medium text-emerald-700' : 'text-slate-700'}>{step.label}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900">Personal Information</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.fullName}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
                />
                {formik.touched.fullName && formik.errors.fullName ? <p className="text-sm text-red-600">{formik.errors.fullName}</p> : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
                />
                {formik.touched.email && formik.errors.email ? <p className="text-sm text-red-600">{formik.errors.email}</p> : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="fieldOfStudy" className="block text-sm font-medium text-slate-700">
                  Field of Study
                </label>
                <input
                  id="fieldOfStudy"
                  name="fieldOfStudy"
                  type="text"
                  placeholder="e.g., Computer Science"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.fieldOfStudy}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
                />
                {formik.touched.fieldOfStudy && formik.errors.fieldOfStudy ? (
                  <p className="text-sm text-red-600">{formik.errors.fieldOfStudy}</p>
                ) : null}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900">Upload Your CV</h2>
            <p className="mt-1 text-sm text-slate-600">Upload your resume in PDF, DOCX, or TXT format</p>

            <div className="mt-4 space-y-2">
              <input
                id="cvFile"
                name="cvFile"
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0] || null
                  formik.setFieldValue('cvFile', file)
                  formik.setFieldTouched('cvFile', true, false)
                }}
                onBlur={() => formik.setFieldTouched('cvFile', true)}
                className="block w-full text-sm text-slate-700 file:mr-4 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-800"
              />
              {formik.touched.cvFile && formik.errors.cvFile ? <p className="text-sm text-red-600">{formik.errors.cvFile}</p> : null}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900">Upload Project Portfolio</h2>
            <p className="mt-1 text-sm text-slate-600">Upload documents, links, or descriptions of your projects</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="projectFile" className="block text-sm font-medium text-slate-700">
                  Portfolio File
                </label>
                <input
                  id="projectFile"
                  name="projectFile"
                  type="file"
                  accept=".pdf,.doc,.docx,.txt,.zip"
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0] || null
                    formik.setFieldValue('projectFile', file)
                    formik.setFieldTouched('projectFile', true, false)
                  }}
                  onBlur={() => formik.setFieldTouched('projectFile', true)}
                  className="block w-full text-sm text-slate-700 file:mr-4 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-800"
                />
                {formik.touched.projectFile && formik.errors.projectFile ? (
                  <p className="text-sm text-red-600">{formik.errors.projectFile}</p>
                ) : null}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="projectLink" className="block text-sm font-medium text-slate-700">
                  Project Link
                </label>
                <input
                  id="projectLink"
                  name="projectLink"
                  type="url"
                  placeholder="https://github.com/username/project"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.projectLink}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
                />
                {formik.touched.projectLink && formik.errors.projectLink ? (
                  <p className="text-sm text-red-600">{formik.errors.projectLink}</p>
                ) : null}
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="projectDescription" className="block text-sm font-medium text-slate-700">
                  Project Description (Optional)
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={4}
                  placeholder="Describe your key projects, technologies used, and your role"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.projectDescription}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-slate-700"
                />
                {formik.touched.projectDescription && formik.errors.projectDescription ? (
                  <p className="text-sm text-red-600">{formik.errors.projectDescription}</p>
                ) : null}
              </div>

              {formik.submitCount > 0 && formik.errors.projectLink && !formik.touched.projectLink ? (
                <p className="sm:col-span-2 text-sm text-red-600">{formik.errors.projectLink}</p>
              ) : null}
            </div>
          </section>

          <div>
            <button
              type="submit"
              disabled={!isDashboardComplete}
              className={`rounded-lg px-5 py-3 text-sm font-semibold text-white transition ${
                isDashboardComplete ? 'bg-slate-900 hover:bg-slate-800' : 'cursor-not-allowed bg-slate-400'
              }`}
            >
              {isDashboardComplete ? 'Proceed to skill test' : 'Complete uploads to continue'}
            </button>
          </div>
        </form>
      </main>
    </>
  )
}

export default StudentDashboardPage
