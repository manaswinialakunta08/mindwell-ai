import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { ThreeFallback } from '../components/three/ThreeCanvasShell';

const HumanBrainScene = lazy(() => import('../components/three/HumanBrainScene'));

export default function HomePage() {
  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.08] text-[#443B36]">
                Take a Moment for Your{' '}
                <span className="italic text-[#C98268]">Mental Wellbeing.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#8C796B] leading-relaxed max-w-lg">
                Understand how your daily habits, sleep, studies and digital
                lifestyle relate to your mental wellbeing.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  to="/assessment"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
                >
                  <span>Start Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="text-sm font-medium text-[#443B36] hover:text-[#C98268] transition-colors underline underline-offset-4 decoration-[#E8D5C5]"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Prominent Human Brain Visual with Subtle 3D Motion & Particles */}
            <div className="lg:col-span-6 aspect-[4/3] w-full rounded-[2.5rem] bg-[#E8D5C5]/40 border border-[#E8D5C5]/80 overflow-hidden shadow-card">
              <Suspense fallback={<ThreeFallback label="Preparing human brain visual..." />}>
                <HumanBrainScene
                  variant="hero"
                  showParticles
                  className="w-full h-full"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: HOW IT WORKS */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#443B36] text-center">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '1. Share',
                desc: 'Answer a few simple questions.',
              },
              {
                num: '2. Understand',
                desc: 'Receive your personalized predicted score.',
              },
              {
                num: '3. Improve',
                desc: 'Explore helpful everyday wellness suggestions.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="organic-card rounded-3xl p-8 text-center space-y-2.5"
              >
                <h3 className="font-serif text-2xl font-semibold text-[#C98268]">
                  {step.num}
                </h3>
                <p className="text-sm sm:text-base text-[#8C796B]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY MINDWELL? */}
      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#443B36]">
            Why MindWell?
          </h2>
          <p className="text-base text-[#8C796B] leading-relaxed">
            Our daily routines—how much we rest, move, study, and spend time on
            screens—quietly shape how we feel each day. Stepping back to notice
            those patterns makes it easier to care for your wellbeing with
            clarity and intention.
          </p>
        </div>
      </section>

      {/* SECTION 3: A GENTLE REMINDER */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="organic-card rounded-[2.25rem] p-10 sm:p-12 text-center space-y-5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#7A7C64]">
              A Gentle Reminder
            </span>
            <p className="font-serif italic text-2xl sm:text-3xl font-medium text-[#443B36]">
              “Small changes in everyday habits can make a difference to your wellbeing.”
            </p>
            <div className="pt-2">
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
              >
                <span>Start Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
