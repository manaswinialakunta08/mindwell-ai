import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function AboutPage() {
  return (
    <PageTransition className="py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* About MindWell AI */}
        <section className="space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#443B36]">
            About MindWell <span className="italic text-[#C98268]">AI</span>
          </h1>
          <p className="text-base sm:text-lg text-[#8C796B] leading-relaxed">
            MindWell AI helps you explore the relationship between your daily
            lifestyle and mental wellbeing through a simple, personalized
            assessment.
          </p>
        </section>

        {/* Our Purpose */}
        <section className="organic-card rounded-3xl p-8 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
            Our Purpose
          </h2>
          <p className="text-sm sm:text-base text-[#8C796B] leading-relaxed">
            To make mental wellness awareness more accessible by helping people
            understand their everyday habits.
          </p>
        </section>

        {/* How It Helps */}
        <section className="organic-card rounded-3xl p-8 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
            How It Helps
          </h2>
          <ul className="space-y-3.5 text-sm sm:text-base text-[#443B36]">
            {[
              'Reflect on daily lifestyle habits.',
              'Understand your predicted mental health score.',
              'Explore simple wellness suggestions.',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C98268] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Privacy Note */}
        <section className="organic-card rounded-3xl p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-[#7A7C64]">
            <Lock className="w-4 h-4" />
            <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
              Your Privacy
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8C796B] leading-relaxed">
            Assessments do not require registration or an account. When you
            choose to save your results, your history stays privately inside
            your own browser.
          </p>
        </section>

        {/* Clear Disclaimer */}
        <section className="rounded-3xl bg-[#E8D5C5]/50 border border-[#E8D5C5] p-7 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-[#7A7C64] shrink-0 mt-0.5" />
          <p className="text-sm text-[#443B36] leading-relaxed">
            MindWell AI is an educational wellness-support tool, not a medical
            diagnostic service. Its predictions should not replace professional
            advice.
          </p>
        </section>

        <div className="pt-2">
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
          >
            <span>Start Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
