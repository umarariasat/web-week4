import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";

export default async function Home() {
  const { userId } = await auth();

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-red-900 to-black text-white">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">
        <div>
          <h1 className="text-3xl font-bold">
            Motion<span className="text-red-500">Studio</span>
          </h1>

          <p className="text-sm text-gray-400">
            Week 4 • Database & Profile Management
          </p>
        </div>

        {userId ? (
          <UserButton />
        ) : (
          <div className="flex gap-3">
            <Link
              href="/sign-in"
              className="px-5 py-2 rounded-lg border border-red-500 hover:bg-red-500 transition"
            >
              Login
            </Link>

            <Link
              href="/sign-up"
              className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
            >
              Become a Member
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-red-600/20 text-red-300 border border-red-500 mb-6">
            Nexora Cyber Tech • Week 4 Assignment
          </span>

          <h2 className="text-6xl font-extrabold leading-tight">
            Manage Your
            <span className="text-red-500">
              {" "}MotionStudio{" "}
            </span>
            Fitness Profile
          </h2>

          <p className="text-gray-300 text-lg mt-8 leading-8">
            This project demonstrates a complete authenticated member
            management system built with Next.js, Clerk, Prisma, and
            PostgreSQL. Members can securely create an account, sign in,
            access a protected dashboard, create or update their fitness
            profile, and store their membership information in the database.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            {!userId ? (
              <>
                <Link
                  href="/sign-in"
                  className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Login
                </Link>

                <Link
                  href="/sign-up"
                  className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Become a Member
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/dashboard"
                  className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Open Dashboard
                </Link>

                <Link
                  href="/api/profile"
                  className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition"
                >
                  View Profile API
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Right Side Card */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-lg border border-white/10 p-8 shadow-2xl">

          <h3 className="text-3xl font-bold mb-8">
            Week 4 Features
          </h3>

          <div className="space-y-6">

            {/* Authentication */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                👤
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  Clerk Authentication
                </h4>

                <p className="text-gray-300">
                  Secure member registration, login, sessions, and account
                  management using Clerk.
                </p>
              </div>
            </div>

            {/* Protected Dashboard */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                🛡️
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  Protected Dashboard
                </h4>

                <p className="text-gray-300">
                  Authenticated members can access their personal MotionStudio
                  member portal.
                </p>
              </div>
            </div>

            {/* Prisma */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                🗄️
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  Prisma Database
                </h4>

                <p className="text-gray-300">
                  Prisma ORM connects the Next.js application with the
                  PostgreSQL database.
                </p>
              </div>
            </div>

            {/* PostgreSQL */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                🐘
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  PostgreSQL / Neon
                </h4>

                <p className="text-gray-300">
                  Member and fitness profile information is persistently
                  stored in PostgreSQL.
                </p>
              </div>
            </div>

            {/* Profile */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                🏋️
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  Fitness Profile
                </h4>

                <p className="text-gray-300">
                  Members can manage their membership, fitness goal,
                  experience level, and workout preference.
                </p>
              </div>
            </div>

            {/* API */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                ⚡
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  Protected API
                </h4>

                <p className="text-gray-300">
                  Secure API routes authenticate users with Clerk before
                  accessing database information.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="max-w-7xl mx-auto px-8 pb-20">

        <div className="rounded-3xl bg-black/30 border border-white/10 p-8">

          <h3 className="text-2xl font-bold text-center mb-8">
            Week 4 Technology Stack
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

            <div className="border border-white/10 rounded-xl p-5 text-center">
              <p className="text-2xl">⚛️</p>
              <p className="font-semibold mt-2">
                Next.js
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 text-center">
              <p className="text-2xl">🔐</p>
              <p className="font-semibold mt-2">
                Clerk
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 text-center">
              <p className="text-2xl">🗄️</p>
              <p className="font-semibold mt-2">
                Prisma
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 text-center">
              <p className="text-2xl">🐘</p>
              <p className="font-semibold mt-2">
                PostgreSQL
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-5 text-center">
              <p className="text-2xl">🎨</p>
              <p className="font-semibold mt-2">
                Tailwind CSS
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-400">

        <p className="text-lg font-semibold">
          MotionStudio Member Management System
        </p>

        <p className="mt-2">
          Week 4 Assignment • Next.js • Clerk • Prisma • PostgreSQL
        </p>

        <p className="mt-1 text-sm">
          Nexora Cyber Tech • Web Development Internship
        </p>

      </footer>

    </main>
  );
}