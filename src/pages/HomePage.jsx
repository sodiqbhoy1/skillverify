import React from 'react'
import { Link } from 'react-router'
import { FiAward, FiBarChart2, FiCheckCircle, FiFileText, FiUploadCloud } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Banner from '../assets/banner.jpeg'
import { FcGoogle } from 'react-icons/fc'
import { FaAmazon, FaMeta, FaMicrosoft } from 'react-icons/fa6'

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main className="w-full px-4 py-12 sm:px-8 lg:px-12 xl:px-16">
        <section className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Digital Skills Verification
                <br />
                Made Smart &amp; Trusted
              </h1>
              <p className="max-w-xl text-base text-slate-600 sm:text-lg">
                Verify your skills, showcase your credibility, and stand out to employers globally.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/login/student"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                I&apos;m a Student
              </Link>
              <Link
                to="/login/employer"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                I&apos;m an Employer
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <img
              src={Banner}
              alt="People showcasing digital skills and career growth"
              className="h-64 w-full rounded-xl border border-slate-200 object-cover sm:h-72 md:h-80 lg:h-105"
            />
          </div>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <FiFileText size={20} />
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Smart Analysis</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Upload your CV and project portfolio. Our AI analyzes your skills and experience with precision.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <FiBarChart2 size={20} />
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Skills Assessment</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Take a digital skills test tailored to your profile. Get immediate AI-powered feedback.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2 xl:col-span-1">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <FiAward size={20} />
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Get Certified</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Receive a compliance score, skill gap analysis, and verifiable certificate trusted globally.
            </p>
          </article>
        </section>

        <section className="mt-16 space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Get Verified in 3 Simple Steps
            </h2>
            <p className="text-base text-slate-600 sm:text-lg">
              A seamless process for students and employers.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-sky-200 bg-sky-50 p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold text-sky-950">For Students</h3>
               
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-sky-200 bg-white p-5">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <FiUploadCloud size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">Step 01</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900">Upload CV &amp; Projetcs</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Submit your resume and portfolio for AI-powered analysis.
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-white p-5">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <FiBarChart2 size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">Step 02</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900">Take Skills Test</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Complete a tailored digital assessment in minutes.
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-white p-5">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <FiAward size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">Step 03</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900">Get Certified</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Receive your verified certificate and skill insights.
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold text-emerald-950">For Employers</h3>
                
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-white p-5">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <FiUploadCloud size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">Step 01</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900">Search Candidates</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Find verified talent with AI-analyzed skill profiles
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-white p-5">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <FiCheckCircle size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">Step 02</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900"> Verify Credentials </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Instantly validate certificates and skill assessments

                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-white p-5">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <FiAward size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">Step 03</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900"> Make Decisions </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Hire with confidence backed by data and AI insights
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Trusted by Leading Organizations
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-700">
              <FaMicrosoft size={24} className="text-slate-800" />
              <span className="text-sm font-semibold">Microsoft</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-700">
              <FaAmazon size={24} className="text-slate-800" />
              <span className="text-sm font-semibold">Amazon</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-700">
              <FcGoogle size={24} className="text-slate-800" />
              <span className="text-sm font-semibold">Google</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-700">
              <FaMeta size={24} className="text-slate-800" />
              <span className="text-sm font-semibold">Meta</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-700 sm:col-span-2 lg:col-span-1">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-slate-800 text-[11px] font-bold tracking-tight text-white">
                IBM
              </span>
              <span className="text-sm font-semibold">IBM</span>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default HomePage
