'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Calendar, Video, MapPin, Clock, User, Phone, ArrowLeft } from 'lucide-react';
import Sheet from '@/components/ui/sheet-custom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTelegram } from '@/hooks/useTelegram';
import { AGENT, getProperty } from '@/lib/data';
import { cn } from '@/lib/utils';

const TIME_SLOTS = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'];

function getNext7Days() {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    days.push({
      date: d.toISOString().split('T')[0],
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      num: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    });
  }
  return days;
}

const stepVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export default function BookingModal({
  open,
  onClose,
  propertyId,
}: {
  open: boolean;
  onClose: () => void;
  propertyId?: string;
}) {
  const [step, setStep] = useState(0);
  const [tourType, setTourType] = useState<'in-person' | 'video' | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const { user, haptic, hapticSuccess } = useTelegram();
  const days = getNext7Days();
  const property = propertyId ? getProperty(propertyId) : undefined;

  useEffect(() => {
    if (user?.first_name && !name) {
      setName(`${user.first_name} ${user.last_name ?? ''}`.trim());
    }
  }, [user]);

  const reset = () => {
    setStep(0);
    setTourType(null);
    setDate(null);
    setTime(null);
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const handleNext = () => {
    haptic('light');
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    haptic('light');
    setStep((s) => Math.max(0, s - 1));
  };

  const handleSubmit = () => {
    hapticSuccess();
    setStep(3);
  };

  return (
    <Sheet open={open} onClose={handleClose} title="Schedule a Viewing">
      <div className="relative overflow-hidden">
        {step > 0 && step < 3 && (
          <button
            onClick={handleBack}
            className="mb-3 flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {/* Step 0: Tour Type */}
          {step === 0 && (
            <motion.div
              key="step0"
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <p className="text-sm text-muted-foreground">
                Choose how you would like to tour this property.
              </p>
              {property && (
                <div className="rounded-xl border bg-muted/30 p-3">
                  <p className="text-sm font-medium">{property.title}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {property.firstSpecificPlace}, {property.secondSpecificPlace}, {property.city}
                  </p>
                </div>
              )}
              <div className="space-y-3">
                <button
                  onClick={() => {
                    haptic('light');
                    setTourType('in-person');
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors',
                    tourType === 'in-person'
                      ? 'border-primary bg-primary/5'
                      : 'border-border'
                  )}
                >
                  <div className="rounded-full bg-primary/10 p-2.5">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">In-Person Tour</p>
                    <p className="text-xs text-muted-foreground">
                      Visit the property with {AGENT.name.split(' ')[0]}
                    </p>
                  </div>
                  {tourType === 'in-person' && (
                    <Check className="h-5 w-5 text-primary" />
                  )}
                </button>
                <button
                  onClick={() => {
                    haptic('light');
                    setTourType('video');
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors',
                    tourType === 'video' ? 'border-primary bg-primary/5' : 'border-border'
                  )}
                >
                  <div className="rounded-full bg-primary/10 p-2.5">
                    <Video className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Live Video Walkthrough</p>
                    <p className="text-xs text-muted-foreground">
                      Guided video tour from your phone
                    </p>
                  </div>
                  {tourType === 'video' && <Check className="h-5 w-5 text-primary" />}
                </button>
              </div>
              <Button
                disabled={!tourType}
                onClick={handleNext}
                className="w-full"
                size="lg"
              >
                Continue
              </Button>
            </motion.div>
          )}

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <motion.div
              key="step1"
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                  <Calendar className="h-4 w-4" /> Select a Date
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {days.map((d) => (
                    <button
                      key={d.date}
                      onClick={() => {
                        haptic('light');
                        setDate(d.date);
                      }}
                      className={cn(
                        'flex min-w-16 flex-col items-center rounded-xl border-2 p-3 transition-colors',
                        date === d.date
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border'
                      )}
                    >
                      <span className="text-xs">{d.day}</span>
                      <span className="text-lg font-bold">{d.num}</span>
                      <span className="text-[10px]">{d.month}</span>
                    </button>
                  ))}
                </div>
              </div>

              {date && (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <Clock className="h-4 w-4" /> Select a Time
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          haptic('light');
                          setTime(t);
                        }}
                        className={cn(
                          'rounded-lg border-2 py-2.5 text-sm font-medium transition-colors',
                          time === t
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border'
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              <Button
                disabled={!date || !time}
                onClick={handleNext}
                className="w-full"
                size="lg"
              >
                Continue
              </Button>
            </motion.div>
          )}

          {/* Step 2: Contact Info */}
          {step === 2 && (
            <motion.div
              key="step2"
              variants={stepVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <p className="text-sm text-muted-foreground">
                Confirm your details. We have pre-filled from Telegram where possible.
              </p>
              <div className="space-y-3">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <User className="h-3.5 w-3.5" /> Full Name
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      user?.first_name
                        ? `${user.first_name} ${user.last_name ?? ''}`.trim()
                        : 'Your name'
                    }
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" /> Phone Number
                  </label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    type="tel"
                  />
                </div>
              </div>
              <div className="rounded-xl bg-muted/40 p-3 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">Booking Summary</p>
                <p className="mt-1">
                  {tourType === 'in-person'
                    ? 'In-Person Tour'
                    : 'Live Video Walkthrough'}
                </p>
                {date && time && (
                  <p>
                    {new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'short',
                      day: 'numeric',
                    })}{' '}
                    at {time}
                  </p>
                )}
                {property && (
                  <p className="mt-1 font-medium text-foreground">
                    {property.title} ({property.firstSpecificPlace}, {property.city})
                  </p>
                )}
              </div>
              <Button
                disabled={!name}
                onClick={handleSubmit}
                className="w-full"
                size="lg"
              >
                Confirm Booking
              </Button>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1, stiffness: 260, damping: 20 }}
                className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500"
              >
                <Check className="h-10 w-10 text-white" strokeWidth={3} />
              </motion.div>
              <h3 className="text-xl font-bold">Booking Confirmed!</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {AGENT.name.split(' ')[0]} will meet you for an{' '}
                {tourType === 'in-person' ? 'in-person tour' : 'video walkthrough'}{' '}
                {date &&
                  `on ${new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })}`}{' '}
                at {time}.
              </p>
              <Button onClick={handleClose} className="mt-6 w-full" size="lg">
                Done
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Sheet>
  );
}