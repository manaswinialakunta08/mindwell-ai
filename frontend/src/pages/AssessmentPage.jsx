import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight, Edit3 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { mindwellApi } from '../services/api';
import { saveAssessmentToHistory, setLatestResult } from '../services/storage';

const DEFAULT_COUNTRIES = [
  'Australia',
  'Bangladesh',
  'Brazil',
  'Canada',
  'China',
  'Denmark',
  'France',
  'Germany',
  'India',
  'Ireland',
  'Italy',
  'Japan',
  'Malaysia',
  'Maldives',
  'Mexico',
  'Nepal',
  'Netherlands',
  'New Zealand',
  'Other',
  'Pakistan',
  'Poland',
  'Russia',
  'Singapore',
  'South Korea',
  'Spain',
  'Sri Lanka',
  'Switzerland',
  'Turkey',
  'UAE',
  'UK',
  'USA',
];

const GENDERS = ['Female', 'Male'];
const ACADEMIC_LEVELS = ['High School', 'Undergraduate', 'Graduate'];
const PLATFORMS = [
  'Instagram',
  'TikTok',
  'Facebook',
  'LinkedIn',
  'YouTube',
  'Twitter',
  'Snapchat',
  'WhatsApp',
  'LINE',
  'VKontakte',
  'KakaoTalk',
  'WeChat',
];
const PURPOSES = ['Entertainment', 'Education', 'Networking', 'News'];
const STRESS_LEVELS = ['Low', 'Medium', 'High', 'Very High'];

const SECTION_TITLES = [
  'About You',
  'Digital Habits',
  'Daily Routine',
  'Stress Check',
  'Review Your Answers',
];

const createEmptyForm = () => ({
  Age: '',
  Gender: '',
  Country: '',
  Academic_Level: '',
  Most_Used_Platform: '',
  Purpose_Of_Use: '',
  Avg_Daily_Usage_Hours: '',
  Daily_Unlocks: '',
  Study_Hours: '',
  Physical_Activity_Hours: '',
  Sleep_Hours_Per_Night: '',
  Stress_Level: '',
});

const isBlank = (val) => val === '' || val === null || val === undefined;

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [countries, setCountries] = useState(DEFAULT_COUNTRIES);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState(createEmptyForm);

  useEffect(() => {
    setForm(createEmptyForm());
    setStep(1);
    setError('');
  }, []);

  useEffect(() => {
    let active = true;
    mindwellApi
      .modelInfo()
      .then((data) => {
        if (active && Array.isArray(data?.countries) && data.countries.length > 0) {
          setCountries(data.countries);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const validateStep = (targetStep) => {
    if (targetStep === 1) {
      if (isBlank(form.Age)) return 'Please enter your age.';
      const age = Number(form.Age);
      if (!Number.isInteger(age) || age < 15 || age > 60) {
        return 'Please enter an age between 15 and 60.';
      }
      if (!GENDERS.includes(form.Gender)) return 'Please select your gender.';
      if (!form.Country.trim()) return 'Please choose your country.';
      if (!ACADEMIC_LEVELS.includes(form.Academic_Level)) {
        return 'Please choose your stage of study.';
      }
    }
    if (targetStep === 2) {
      if (!PLATFORMS.includes(form.Most_Used_Platform)) {
        return 'Please select your most used platform.';
      }
      if (!PURPOSES.includes(form.Purpose_Of_Use)) {
        return 'Please select your main purpose of use.';
      }
      if (isBlank(form.Avg_Daily_Usage_Hours)) {
        return 'Please enter your daily social media hours.';
      }
      const usage = Number(form.Avg_Daily_Usage_Hours);
      if (Number.isNaN(usage) || usage < 0 || usage > 24) {
        return 'Daily social media hours must be between 0 and 24.';
      }
      if (isBlank(form.Daily_Unlocks)) {
        return 'Please enter your daily phone unlocks.';
      }
      const unlocks = Number(form.Daily_Unlocks);
      if (!Number.isInteger(unlocks) || unlocks < 0 || unlocks > 1000) {
        return 'Daily phone unlocks must be a whole number between 0 and 1000.';
      }
    }
    if (targetStep === 3) {
      if (isBlank(form.Study_Hours)) {
        return 'Please enter your daily study hours.';
      }
      const study = Number(form.Study_Hours);
      if (Number.isNaN(study) || study < 0 || study > 24) {
        return 'Daily study hours must be between 0 and 24.';
      }
      if (isBlank(form.Physical_Activity_Hours)) {
        return 'Please enter your daily physical activity hours.';
      }
      const activity = Number(form.Physical_Activity_Hours);
      if (Number.isNaN(activity) || activity < 0 || activity > 24) {
        return 'Daily physical activity hours must be between 0 and 24.';
      }
      if (isBlank(form.Sleep_Hours_Per_Night)) {
        return 'Please enter your nightly sleep hours.';
      }
      const sleep = Number(form.Sleep_Hours_Per_Night);
      if (Number.isNaN(sleep) || sleep < 0 || sleep > 24) {
        return 'Nightly sleep hours must be between 0 and 24.';
      }
    }
    if (targetStep === 4) {
      if (!STRESS_LEVELS.includes(form.Stress_Level)) {
        return 'Please select your stress level.';
      }
    }
    return '';
  };

  const handleContinue = () => {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handlePrevious = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    for (let s = 1; s <= 4; s += 1) {
      const err = validateStep(s);
      if (err) {
        setStep(s);
        setError(err);
        return;
      }
    }

    setSubmitting(true);
    setError('');
    try {
      const payload = {
        Age: parseInt(form.Age, 10),
        Gender: form.Gender,
        Country: form.Country,
        Academic_Level: form.Academic_Level,
        Most_Used_Platform: form.Most_Used_Platform,
        Purpose_Of_Use: form.Purpose_Of_Use,
        Avg_Daily_Usage_Hours: Number(form.Avg_Daily_Usage_Hours),
        Daily_Unlocks: parseInt(form.Daily_Unlocks, 10),
        Study_Hours: Number(form.Study_Hours),
        Physical_Activity_Hours: Number(form.Physical_Activity_Hours),
        Sleep_Hours_Per_Night: Number(form.Sleep_Hours_Per_Night),
        Stress_Level: form.Stress_Level,
      };
      const result = await mindwellApi.predict(payload);
      setLatestResult(result);
      saveAssessmentToHistory(result);
      navigate('/results', { state: { prediction: result } });
    } catch (err) {
      setError(err.message || 'Unable to generate your score right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = Math.round((step / 5) * 100);

  return (
    <PageTransition className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Minimal Header & Progress */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-[#8C796B]">
            <span className="uppercase tracking-wider font-medium text-[#C98268]">
              Step {step} of 5 — {SECTION_TITLES[step - 1]}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-[#E8D5C5]/75 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[#C98268]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#443B36] pt-1">
            Lifestyle Check-In
          </h1>
        </div>

        {/* Distraction-Free Soft White Form Card */}
        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          noValidate
          className="organic-card rounded-[2rem] p-7 sm:p-10 space-y-6"
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#E8D5C5]/60 border border-[#C98268]/50 text-[#443B36] text-sm"
            >
              <AlertCircle className="w-4 h-4 text-[#C98268] mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                    About You
                  </h2>
                  <p className="text-sm text-[#8C796B]">
                    A few basic details to personalize your check-in.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="field-age" className="block text-sm font-medium text-[#443B36]">
                      How old are you?
                    </label>
                    <input
                      id="field-age"
                      type="number"
                      min={15}
                      max={60}
                      placeholder="Enter age (e.g. 20)"
                      value={form.Age}
                      onChange={(e) => updateField('Age', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] placeholder-[#8C796B]/60 focus:outline-none focus:border-[#C98268]"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="field-gender" className="block text-sm font-medium text-[#443B36]">
                      Gender
                    </label>
                    <select
                      id="field-gender"
                      value={form.Gender}
                      onChange={(e) => updateField('Gender', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] focus:outline-none focus:border-[#C98268]"
                      required
                    >
                      <option value="" disabled>
                        Select gender
                      </option>
                      {GENDERS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="field-country" className="block text-sm font-medium text-[#443B36]">
                      Country
                    </label>
                    <select
                      id="field-country"
                      value={form.Country}
                      onChange={(e) => updateField('Country', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] focus:outline-none focus:border-[#C98268]"
                      required
                    >
                      <option value="" disabled>
                        Select country
                      </option>
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="field-academic" className="block text-sm font-medium text-[#443B36]">
                      Current stage of study
                    </label>
                    <select
                      id="field-academic"
                      value={form.Academic_Level}
                      onChange={(e) => updateField('Academic_Level', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] focus:outline-none focus:border-[#C98268]"
                      required
                    >
                      <option value="" disabled>
                        Select stage of study
                      </option>
                      {ACADEMIC_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                    Digital Habits
                  </h2>
                  <p className="text-sm text-[#8C796B]">
                    Your typical social media and phone routine.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="field-platform" className="block text-sm font-medium text-[#443B36]">
                      Which platform do you use most?
                    </label>
                    <select
                      id="field-platform"
                      value={form.Most_Used_Platform}
                      onChange={(e) => updateField('Most_Used_Platform', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] focus:outline-none focus:border-[#C98268]"
                      required
                    >
                      <option value="" disabled>
                        Select platform
                      </option>
                      {PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="field-purpose" className="block text-sm font-medium text-[#443B36]">
                      What do you mainly use it for?
                    </label>
                    <select
                      id="field-purpose"
                      value={form.Purpose_Of_Use}
                      onChange={(e) => updateField('Purpose_Of_Use', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] focus:outline-none focus:border-[#C98268]"
                      required
                    >
                      <option value="" disabled>
                        Select main purpose
                      </option>
                      {PURPOSES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="field-usage" className="block text-sm font-medium text-[#443B36]">
                      Hours per day on social media
                    </label>
                    <input
                      id="field-usage"
                      type="number"
                      min={0}
                      max={24}
                      step={0.1}
                      placeholder="e.g. 3.5"
                      value={form.Avg_Daily_Usage_Hours}
                      onChange={(e) => updateField('Avg_Daily_Usage_Hours', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] placeholder-[#8C796B]/60 focus:outline-none focus:border-[#C98268]"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="field-unlocks" className="block text-sm font-medium text-[#443B36]">
                      Daily phone unlocks
                    </label>
                    <input
                      id="field-unlocks"
                      type="number"
                      min={0}
                      max={1000}
                      placeholder="e.g. 120"
                      value={form.Daily_Unlocks}
                      onChange={(e) => updateField('Daily_Unlocks', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] placeholder-[#8C796B]/60 focus:outline-none focus:border-[#C98268]"
                      required
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                    Daily Routine
                  </h2>
                  <p className="text-sm text-[#8C796B]">
                    Your typical balance of study, movement, and sleep.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="field-study" className="block text-sm font-medium text-[#443B36]">
                      How many hours a day do you usually study?
                    </label>
                    <input
                      id="field-study"
                      type="number"
                      min={0}
                      max={24}
                      step={0.1}
                      placeholder="e.g. 4.0"
                      value={form.Study_Hours}
                      onChange={(e) => updateField('Study_Hours', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] placeholder-[#8C796B]/60 focus:outline-none focus:border-[#C98268]"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="field-activity" className="block text-sm font-medium text-[#443B36]">
                      How many hours are you physically active each day?
                    </label>
                    <input
                      id="field-activity"
                      type="number"
                      min={0}
                      max={24}
                      step={0.1}
                      placeholder="e.g. 1.5"
                      value={form.Physical_Activity_Hours}
                      onChange={(e) => updateField('Physical_Activity_Hours', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] placeholder-[#8C796B]/60 focus:outline-none focus:border-[#C98268]"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="field-sleep" className="block text-sm font-medium text-[#443B36]">
                      How many hours of sleep do you get most nights?
                    </label>
                    <input
                      id="field-sleep"
                      type="number"
                      min={0}
                      max={24}
                      step={0.1}
                      placeholder="e.g. 7.5"
                      value={form.Sleep_Hours_Per_Night}
                      onChange={(e) => updateField('Sleep_Hours_Per_Night', e.target.value)}
                      autoComplete="off"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] text-[#443B36] placeholder-[#8C796B]/60 focus:outline-none focus:border-[#C98268]"
                      required
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                    Stress Check
                  </h2>
                  <p className="text-sm text-[#8C796B]">
                    How would you describe your stress level lately?
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {STRESS_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateField('Stress_Level', lvl)}
                      className={`py-4 px-5 rounded-2xl text-left border transition-all ${
                        form.Stress_Level === lvl
                          ? 'bg-[#C98268]/15 border-[#C98268] text-[#443B36]'
                          : 'bg-[#F5EFE6]/60 border-[#E8D5C5] text-[#8C796B] hover:text-[#443B36]'
                      }`}
                    >
                      <div className="font-serif text-xl font-semibold text-[#443B36]">
                        {lvl}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                    Review Your Answers
                  </h2>
                  <p className="text-sm text-[#8C796B]">
                    Make sure everything looks right before viewing your result.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {[
                    {
                      label: 'About You',
                      targetStep: 1,
                      items: [
                        ['Age', `${form.Age} years`],
                        ['Gender', form.Gender],
                        ['Country', form.Country],
                        ['Stage of study', form.Academic_Level],
                      ],
                    },
                    {
                      label: 'Digital Habits',
                      targetStep: 2,
                      items: [
                        ['Main platform', form.Most_Used_Platform],
                        ['Main purpose', form.Purpose_Of_Use],
                        ['Social media time', `${form.Avg_Daily_Usage_Hours} hrs/day`],
                        ['Phone unlocks', `${form.Daily_Unlocks} /day`],
                      ],
                    },
                    {
                      label: 'Daily Routine',
                      targetStep: 3,
                      items: [
                        ['Study time', `${form.Study_Hours} hrs/day`],
                        ['Physical activity', `${form.Physical_Activity_Hours} hrs/day`],
                        ['Nightly sleep', `${form.Sleep_Hours_Per_Night} hrs`],
                      ],
                    },
                    {
                      label: 'Stress Check',
                      targetStep: 4,
                      items: [['Recent stress', form.Stress_Level]],
                    },
                  ].map((group) => (
                    <div
                      key={group.label}
                      className="rounded-2xl bg-[#F5EFE6]/70 border border-[#E8D5C5] p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium uppercase tracking-wider text-[#C98268]">
                          {group.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(group.targetStep)}
                          className="inline-flex items-center gap-1 text-xs text-[#8C796B] hover:text-[#C98268]"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {group.items.map(([k, v]) => (
                          <div
                            key={k}
                            className="flex justify-between gap-2 bg-[#FFFCF8] rounded-xl px-3 py-2"
                          >
                            <span className="text-[#8C796B]">{k}</span>
                            <span className="font-medium text-[#443B36]">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="pt-4 border-t border-[#E8D5C5] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={step === 1 || submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[#E8D5C5] bg-[#FFFCF8] text-[#8C796B] hover:text-[#443B36] disabled:opacity-40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra disabled:opacity-60 transition-colors"
              >
                <span>{submitting ? 'Preparing Result...' : 'See My Score'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </div>
    </PageTransition>
  );
}
