import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Leaf, Moon, Smartphone, Wind } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { ThreeFallback } from '../components/three/ThreeCanvasShell';

const HumanBrainScene = lazy(() => import('../components/three/HumanBrainScene'));

const CATEGORIES = [
  {
    icon: Moon,
    title: 'Better Sleep',
    description:
      'Steady, unhurried rest helps your mind recover from busy days of study and screen time.',
    suggestions: [
      'Keep a consistent wake-up time, even on weekends.',
      'Dim bright screens 30 to 45 minutes before going to sleep.',
      'Charge your phone away from your bed overnight.',
    ],
  },
  {
    icon: Wind,
    title: 'Manage Stress',
    description:
      'Simple breathing and planning habits can soften pressure during demanding weeks.',
    suggestions: [
      'Take three slow, deep breaths whenever your day feels rushed.',
      'Write down tomorrow’s top priorities before closing your desk.',
      'Talk openly with friends, family, or a trusted advisor when overwhelmed.',
    ],
  },
  {
    icon: Activity,
    title: 'Stay Active',
    description:
      'Gentle daily movement supports steady mood, clearer focus, and deeper rest at night.',
    suggestions: [
      'Take a 20-minute outdoor walk between study sessions.',
      'Stretch your shoulders and back after sitting for an hour.',
      'Pick movement you genuinely enjoy, like walking, cycling, or yoga.',
    ],
  },
  {
    icon: Smartphone,
    title: 'Healthy Digital Habits',
    description:
      'Small boundaries around notifications and scrolling help keep your attention calm.',
    suggestions: [
      'Turn off non-urgent app notifications during study hours.',
      'Give yourself a phone-free first 20 minutes each morning.',
      'Take brief screen-free breaks to rest your eyes and mind.',
    ],
  },
];

export default function WellnessPage() {
  return (
    <PageTransition className="py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Calm Header + Breathing Brain Variation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#443B36] leading-tight">
              Everyday <span className="italic text-[#C98268]">Wellness Guides</span>
            </h1>
            <p className="text-base text-[#8C796B] leading-relaxed">
              Practical, gentle ideas for sleep, stress, movement, and digital
              balance. Pick one small habit that feels comfortable today.
            </p>
            <div className="pt-2">
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
              >
                <span>Take Your Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] w-full rounded-[2.25rem] bg-[#E8D5C5]/40 border border-[#E8D5C5] overflow-hidden shadow-card">
            <Suspense fallback={<ThreeFallback label="Opening calm space..." />}>
              <HumanBrainScene
                variant="calm"
                className="w-full h-full"
              />
            </Suspense>
          </div>
        </div>

        {/* 4 Clean Wellness Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CATEGORIES.map(({ icon: Icon, title, description, suggestions }) => (
            <div
              key={title}
              className="organic-card organic-card-hover rounded-3xl p-8 space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#E8D5C5]/75 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#C98268]" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#443B36]">
                  {title}
                </h2>
              </div>

              <p className="text-sm text-[#8C796B] leading-relaxed">{description}</p>

              <ul className="space-y-2.5 pt-1">
                {suggestions.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 text-sm text-[#443B36]"
                  >
                    <Leaf className="w-4 h-4 text-[#7A7C64] shrink-0 mt-1" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quiet Support Reminder */}
        <div className="rounded-3xl bg-[#E8D5C5]/45 border border-[#E8D5C5] p-7 text-center max-w-3xl mx-auto space-y-2">
          <p className="text-sm text-[#443B36] leading-relaxed">
            If stress or sleep difficulties feel persistent, consider reaching out
            to your campus counseling service or a qualified healthcare
            professional.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
