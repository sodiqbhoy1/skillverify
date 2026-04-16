import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
            skillVerify
          </Link>

          <nav className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/login/student"
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              for students
            </Link>
            <Link
              to="/login/employer"
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              For Employers
            </Link>
          </nav>
        </div>
      </header>

      <div className="h-[73px]" aria-hidden="true" />
    </>
  )
}

export default Navbar
