import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookmarkCheck,
  History,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { ThreeFallback } from '../components/three/ThreeCanvasShell';
import { useAssessmentHistory } from '../hooks/useAssessmentHistory';
import { readLatestResult } from '../services/storage';

const HumanBrainScene = lazy(() => import('../components/three/HumanBrainScene'));

export default function ResultsPage() {
  const location = useLocation();
  const initialPrediction = location.state?.prediction || readLatestResult();

  const [record, setRecord] = useState(initialPrediction);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [savedNotice, setSavedNotice] = useState(false);
  const { saveRecord, hasRecord } = useAssessmentHistory();

  useEffect(() => {
    if (location.state?.prediction) {
      setRecord(location.state.prediction);
    }
  }, [location.state]);

  useEffect(() => {
    if (!record) return;
    const target = Number(record.predicted_score);
    let frameId;
    const start = performance.now();
    const duration = 850;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Number((target * eased).toFixed(2)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [record]);

  if (!record) {
    return (
      <PageTransition className="py-16 px-4 max-w-xl mx-auto text-center">
        <div className="organic-card rounded-[2rem] p-10 space-y-4">
          <h1 className="font-serif text-3xl font-semibold text-[#443B36]">
            No Result Available Yet
          </h1>
          <p className="text-sm text-[#8C796B]">
            Complete a short check-in to receive your personalized mental
            wellbeing score.
          </p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra"
          >
            <span>Start Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PageTransition>
    );
  }

  const targetStats = record.dataset_context?.target_stats || {
    min: 3.6,
    max: 9.4,
    mean: 6.23,
  };
  const features = record.input_features || {};
  const isSaved = hasRecord(record.id);

  const scorePct = Math.max(
    0,
    Math.min(
      100,
      ((record.predicted_score - targetStats.min) /
        (targetStats.max - targetStats.min)) *
        100
    )
  );

  const handleSave = () => {
    saveRecord(record);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <PageTransition className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Clean Human Brain Visual + Score Result */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 aspect-[4/3] w-full rounded-[2.25rem] bg-[#E8D5C5]/40 border border-[#E8D5C5] relative overflow-hidden shadow-card">
            <Suspense fallback={<ThreeFallback label="Preparing calm brain view..." />}>
              <HumanBrainScene
                variant="score"
                className="w-full h-full"
              />
            </Suspense>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="rounded-full bg-[#FFFCF8]/92 px-5 py-2 text-center border border-[#E8D5C5] shadow-soft flex items-center gap-2.5">
                <span className="text-[11px] uppercase tracking-wider text-[#8C796B]">
                  Score
                </span>
                <motion.span
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-serif text-2xl font-semibold text-[#C98268]"
                >
                  {animatedScore.toFixed(2)}
                </motion.span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 organic-card rounded-[2.25rem] p-7 sm:p-9 space-y-6">
            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#443B36]">
                Your Wellbeing Score:{' '}
                <span className="italic text-[#C98268]">
                  {record.predicted_score.toFixed(2)}
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#8C796B] leading-relaxed">
                Based on your habits, this estimate sits on the student wellness
                survey scale from {targetStats.min} to {targetStats.max}, where
                typical student scores average around {targetStats.mean}.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-[#8C796B]">
                <span>{targetStats.min}</span>
                <span>Average ({targetStats.mean})</span>
                <span>{targetStats.max}</span>
              </div>
              <div className="relative h-3 rounded-full bg-[#E8D5C5]/75">
                <div
                  className="h-full rounded-full bg-[#C98268]"
                  style={{ width: `${scorePct}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#E8D5C5]/45 border border-[#E8D5C5] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#7A7C64] shrink-0 mt-0.5" />
              <p className="text-xs text-[#443B36] leading-relaxed">
                This result is a machine-learning prediction based on everyday
                lifestyle patterns, not a medical diagnosis.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>
                  {savedNotice
                    ? 'Saved!'
                    : isSaved
                    ? 'Saved in Browser ✓'
                    : 'Save Result'}
                </span>
              </button>

              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium bg-[#FFFCF8] border border-[#E8D5C5] text-[#443B36] hover:border-[#C98268] transition-colors"
              >
                <RefreshCw className="w-4 h-4 text-[#C98268]" />
                <span>Retake Assessment</span>
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium bg-[#E8D5C5]/60 text-[#443B36] hover:bg-[#E8D5C5] transition-colors"
              >
                <History className="w-4 h-4 text-[#7A7C64]" />
                <span>Saved History</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Summary & Everyday Suggestions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 organic-card rounded-[2rem] p-7 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
              Your Lifestyle Snapshot
            </h2>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {[
                ['Age', `${features.Age} yrs`],
                ['Stage', features.Academic_Level],
                ['Main platform', features.Most_Used_Platform],
                ['Social media', `${features.Avg_Daily_Usage_Hours} hrs/day`],
                ['Phone unlocks', `${features.Daily_Unlocks}/day`],
                ['Study time', `${features.Study_Hours} hrs/day`],
                ['Movement', `${features.Physical_Activity_Hours} hrs/day`],
                ['Sleep', `${features.Sleep_Hours_Per_Night} hrs/night`],
                ['Stress', features.Stress_Level],
                ['Country', features.Country],
              ].map(([label, val]) => (
                <div key={label} className="rounded-2xl bg-[#F5EFE6]/80 p-3">
                  <div className="text-[#8C796B] text-[11px]">{label}</div>
                  <div className="text-[#443B36] font-medium mt-0.5 truncate">
                    {val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 organic-card rounded-[2rem] p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                Helpful Wellness Suggestions
              </h2>
              <Link
                to="/wellness"
                className="text-xs font-medium text-[#C98268] hover:underline"
              >
                More tips →
              </Link>
            </div>

            <div className="space-y-3.5">
              {(record.insights || []).slice(0, 3).map((item) => (
                <div
                  key={item.area}
                  className="rounded-2xl bg-[#F5EFE6]/75 border border-[#E8D5C5] p-4 space-y-1.5"
                >
                  <div className="font-serif text-lg font-semibold text-[#C98268]">
                    {item.area}
                  </div>
                  <p className="text-xs sm:text-sm text-[#443B36] leading-relaxed">
                    {item.observation}
                  </p>
                  <p className="text-xs text-[#8C796B] leading-relaxed">
                    {item.suggestion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
