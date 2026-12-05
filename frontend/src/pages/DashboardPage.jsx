import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, PlusCircle, Sparkles, Trash2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useAssessmentHistory } from '../hooks/useAssessmentHistory';
import { setLatestResult } from '../services/storage';

const CHART_TOOLTIP = {
  backgroundColor: '#FFFCF8',
  border: '1px solid #E8D5C5',
  borderRadius: '14px',
  color: '#443B36',
  fontSize: '12px',
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { history, summary, removeRecord, clearAll } = useAssessmentHistory();

  const hasData = history.length > 0;
  const latest = hasData ? history[0] : null;
  const chronological = [...history].reverse();

  const trendData = chronological.map((item, idx) => ({
    label: new Date(item.created_at).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    }),
    key: idx + 1,
    score: Number(item.predicted_score),
  }));

  const lifestyleData = chronological.map((item, idx) => ({
    label: `#${idx + 1}`,
    sleep: Number(item.input_features?.Sleep_Hours_Per_Night || 0),
    study: Number(item.input_features?.Study_Hours || 0),
    screen: Number(item.input_features?.Avg_Daily_Usage_Hours || 0),
  }));

  const openResult = (item) => {
    setLatestResult(item);
    navigate('/results', { state: { prediction: item } });
  };

  return (
    <PageTransition className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#443B36]">
              Saved <span className="italic text-[#C98268]">Assessments</span>
            </h1>
            <p className="text-sm text-[#8C796B]">
              Your previous check-ins and habit trends stored privately in this browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasData && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium border border-[#E8D5C5] bg-[#FFFCF8] text-[#8C796B] hover:text-[#443B36]"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Start Assessment</span>
            </Link>
          </div>
        </div>

        {/* Empty State */}
        {!hasData ? (
          <div className="organic-card rounded-[2.25rem] p-12 text-center space-y-4">
            <Sparkles className="w-10 h-10 text-[#C98268] mx-auto" />
            <h2 className="font-serif text-3xl font-semibold text-[#443B36]">
              No Saved Assessments Yet
            </h2>
            <p className="text-sm text-[#8C796B] max-w-md mx-auto leading-relaxed">
              Complete a check-in to see your score and track how your everyday
              habits evolve over time.
            </p>
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra"
            >
              <span>Start Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Latest Assessment Highlight */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="organic-card rounded-3xl p-6 space-y-1.5">
                <div className="text-xs uppercase tracking-wider text-[#8C796B]">
                  Latest Score
                </div>
                <div className="font-serif text-4xl font-semibold text-[#C98268]">
                  {Number(latest.predicted_score).toFixed(2)}
                </div>
                <div className="text-xs text-[#8C796B]">
                  {new Date(latest.created_at).toLocaleDateString()}
                </div>
              </div>

              <div className="organic-card rounded-3xl p-6 space-y-1.5">
                <div className="text-xs uppercase tracking-wider text-[#8C796B]">
                  Saved Check-Ins
                </div>
                <div className="font-serif text-4xl font-semibold text-[#443B36]">
                  {summary.totalAssessments}
                </div>
                <div className="text-xs text-[#8C796B]">Stored in this browser</div>
              </div>

              <div className="organic-card rounded-3xl p-6 space-y-1.5">
                <div className="text-xs uppercase tracking-wider text-[#8C796B]">
                  Average Sleep
                </div>
                <div className="font-serif text-4xl font-semibold text-[#7A7C64]">
                  {summary.avgSleepHours} hrs
                </div>
                <div className="text-xs text-[#8C796B]">Across saved check-ins</div>
              </div>
            </div>

            {/* Meaningful Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {history.length >= 2 && (
                <div className="organic-card rounded-[2rem] p-7 space-y-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                    Score Trend
                  </h2>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <defs>
                          <linearGradient id="scoreWash" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C98268" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#E8D5C5" stopOpacity={0.05} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(140,121,107,0.16)" />
                        <XAxis dataKey="label" stroke="#8C796B" fontSize={11} />
                        <YAxis domain={[3, 10]} stroke="#8C796B" fontSize={11} />
                        <Tooltip contentStyle={CHART_TOOLTIP} />
                        <Area
                          type="monotone"
                          dataKey="score"
                          name="Score"
                          stroke="#C98268"
                          strokeWidth={2.4}
                          fill="url(#scoreWash)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              <div
                className={`organic-card rounded-[2rem] p-7 space-y-4 ${
                  history.length < 2 ? 'lg:col-span-2' : ''
                }`}
              >
                <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                  Daily Habits Over Time
                </h2>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lifestyleData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(140,121,107,0.16)" />
                      <XAxis dataKey="label" stroke="#8C796B" fontSize={11} />
                      <YAxis stroke="#8C796B" fontSize={11} />
                      <Tooltip contentStyle={CHART_TOOLTIP} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line
                        type="monotone"
                        dataKey="sleep"
                        name="Sleep (hrs)"
                        stroke="#7A7C64"
                        strokeWidth={2.4}
                      />
                      <Line
                        type="monotone"
                        dataKey="study"
                        name="Study (hrs)"
                        stroke="#C98268"
                        strokeWidth={2.4}
                      />
                      <Line
                        type="monotone"
                        dataKey="screen"
                        name="Screen Time (hrs)"
                        stroke="#8C796B"
                        strokeWidth={2.2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Previous Assessment History */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                Previous Assessments
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {history.map((item) => {
                  const f = item.input_features || {};
                  return (
                    <div
                      key={item.id}
                      className="organic-card organic-card-hover rounded-3xl p-6 space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-xs text-[#8C796B]">
                            {new Date(item.created_at).toLocaleString()}
                          </div>
                          <div className="font-serif text-3xl font-semibold text-[#C98268] mt-1">
                            {Number(item.predicted_score).toFixed(2)}
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#E8D5C5]/70 text-[#443B36] text-xs font-medium">
                          {f.Stress_Level} stress
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-[#8C796B]">
                        <div>
                          Sleep:{' '}
                          <span className="text-[#443B36] font-medium">
                            {f.Sleep_Hours_Per_Night}h
                          </span>
                        </div>
                        <div>
                          Screen:{' '}
                          <span className="text-[#443B36] font-medium">
                            {f.Avg_Daily_Usage_Hours}h
                          </span>
                        </div>
                        <div>
                          Study:{' '}
                          <span className="text-[#443B36] font-medium">
                            {f.Study_Hours}h
                          </span>
                        </div>
                        <div>
                          Platform:{' '}
                          <span className="text-[#443B36] font-medium">
                            {f.Most_Used_Platform}
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#E8D5C5]/80 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => openResult(item)}
                          className="px-4 py-2 rounded-full text-xs font-medium bg-[#E8D5C5]/75 text-[#443B36] hover:bg-[#C98268] hover:text-[#FFFCF8] transition-colors"
                        >
                          View Result
                        </button>
                        <button
                          type="button"
                          onClick={() => removeRecord(item.id)}
                          aria-label="Remove assessment"
                          className="p-2 rounded-full text-[#8C796B] hover:text-[#C98268]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </PageTransition>
  );
}
