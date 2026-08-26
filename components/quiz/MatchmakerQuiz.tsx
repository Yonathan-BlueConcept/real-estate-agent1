'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, TrendingUp, Crown, Check } from 'lucide-react';
import Sheet from '@/components/ui/sheet-custom';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import { useTelegram } from '@/hooks/useTelegram';
import { PROPERTIES } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const GOALS = [
  { id: 'first-home', label: 'Buying my first home', icon: Home },
  { id: 'investing', label: 'Investing', icon: TrendingUp },
  { id: 'renting-luxury', label: 'Renting luxury', icon: Crown },
];

const BUDGETS = ['Under $500k', '$500k–$1M', '$1M–$3M', '$3M+'];
const STYLES = ['Modern', 'Traditional', 'Beachfront', 'Urban Loft'];

const AMENITIES = [
  'Pool',
  'Garage',
  'Balcony',
  'Pet Friendly',
  'Smart Home',
  'Fireplace',
  'Garden',
  'Gym',
];

export default function MatchmakerQuiz({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const { quiz, setQuiz, resetQuiz, setQuizResults } = useAppStore();
  const { haptic, hapticSuccess } = useTelegram();
  const router = useRouter();

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(0);
      resetQuiz();
    }, 300);
  };

  const computeResults = () => {
    let results = [...PROPERTIES];

    if (quiz.budget) {
      const ranges: Record<string, (p: number) => boolean> = {
        'Under $500k': (p) => p < 500000,
        '$500k–$1M': (p) => p >= 500000 && p < 1000000,
        '$1M–$3M': (p) => p >= 1000000 && p < 3000000,
        '$3M+': (p) => p >= 3000000,
      };
      const fn = ranges[quiz.budget];
      if (fn) results = results.filter((p) => fn(p.price));
    }

    if (quiz.style) {
      const styleMap: Record<string, string[]> = {
        Modern: ['Villa', 'Penthouse', 'Condo'],
        Traditional: ['Single Family'],
        Beachfront: ['Estate'],
        'Urban Loft': ['Loft', 'Condo'],
      };
      const types = styleMap[quiz.style];
      if (types) results = results.filter((p) => types.includes(p.type));
    }

    if (quiz.amenities && quiz.amenities.length > 0) {
      results = results.filter((p) =>
        quiz.amenities.every((a) => p.amenities.includes(a))
      );
    }

    if (results.length === 0) results = [...PROPERTIES].slice(0, 2);
    return results.map((p) => p.id);
  };

  const handleFinish = () => {
    hapticSuccess();
    const ids = computeResults();
    setQuizResults(ids);
    handleClose();
    router.push('/listings?filter=quiz');
  };

  const toggleAmenity = (a: string) => {
    haptic('light');
    const current = quiz.amenities || [];
    if (current.includes(a)) {
      setQuiz({ amenities: current.filter((x) => x !== a) });
    } else {
      setQuiz({ amenities: [...current, a] });
    }
  };

  return (
    <Sheet open={open} onClose={handleClose} title="Property Matchmaker">
      <div className="mb-4 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors',
              i <= step ? 'bg-primary' : 'bg-muted'
            )}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="q1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <p className="text-sm text-muted-foreground">What is your goal?</p>
            {GOALS.map((g) => {
              const Icon = g.icon;
              return (
                <button
                  key={g.id}
                  onClick={() => {
                    haptic('light');
                    setQuiz({ goal: g.id });
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors',
                    quiz.goal === g.id ? 'border-primary bg-primary/5' : 'border-border'
                  )}
                >
                  <div className="rounded-full bg-primary/10 p-2.5">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="flex-1 font-medium">{g.label}</span>
                  {quiz.goal === g.id && <Check className="h-5 w-5 text-primary" />}
                </button>
              );
            })}
            <Button
              disabled={!quiz.goal}
              onClick={() => {
                haptic('light');
                setStep(1);
              }}
              className="w-full"
              size="lg"
            >
              Next
            </Button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="q2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Your budget?</p>
              <div className="grid grid-cols-2 gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => {
                      haptic('light');
                      setQuiz({ budget: b });
                    }}
                    className={cn(
                      'rounded-xl border-2 p-3 text-sm font-medium transition-colors',
                      quiz.budget === b
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border'
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Preferred style?</p>
              <div className="grid grid-cols-2 gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      haptic('light');
                      setQuiz({ style: s });
                    }}
                    className={cn(
                      'rounded-xl border-2 p-3 text-sm font-medium transition-colors',
                      quiz.style === s
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <Button
              disabled={!quiz.budget || !quiz.style}
              onClick={() => {
                haptic('light');
                setStep(2);
              }}
              className="w-full"
              size="lg"
            >
              Next
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="q3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <p className="text-sm text-muted-foreground">
              Must-have amenities? Select all that apply.
            </p>
            <div className="flex flex-wrap gap-2">
              {AMENITIES.map((a) => (
                <button
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={cn(
                    'rounded-full border-2 px-4 py-2 text-sm font-medium transition-colors',
                    (quiz.amenities || []).includes(a)
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border'
                  )}
                >
                  {a}
                </button>
              ))}
            </div>
            <Button onClick={handleFinish} className="w-full" size="lg">
              See My Matches
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
