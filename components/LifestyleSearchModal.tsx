// 'use client';

// import { useState, useMemo, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//     Building2, Home, User, Users, Briefcase, Heart,
//     MapPin, Check, ArrowRight, ArrowLeft, Filter, Sparkles
// } from 'lucide-react';
// import Sheet from '@/components/ui/sheet-custom';
// import { Button } from '@/components/ui/button';
// import { Property, SearchState, LifeStage, NonNegotiable } from '@/lib/types';
// import { filterAndRankProperties } from '@/lib/matchAlgorithm';
// import { cn } from '@/lib/utils';

// const LIFE_STAGES: { id: LifeStage; label: string; desc: string; icon: typeof User }[] = [
//     { id: 'alone', label: 'Moving Alone', desc: 'Compact & low maintenance', icon: User },
//     { id: 'couples', label: 'Couples', desc: 'Balanced spatial layout', icon: Heart },
//     { id: 'family', label: 'Family with Kids', desc: 'Multi-room & community focused', icon: Users },

// ];

// const PROPERTY_TYPES = ['Apartment', 'Shops'];

// const NON_NEGOTIABLES: { id: NonNegotiable; label: string }[] = [
//     { id: 'balcony', label: 'Private Balcony / Outdoor Space' },
//     { id: 'spacious_kitchen', label: 'Dedicated Kitchen Space' },
//     { id: 'multi_bedroom', label: 'Minimum 2+ Bedrooms' },
//     { id: 'multi_bathroom', label: 'Minimum 2+ Bathrooms' },
// ];

// const stepVariants = {
//     initial: { opacity: 0, x: 20 },
//     animate: { opacity: 1, x: 0 },
//     exit: { opacity: 0, x: -20 },
// };

// export default function LifestyleSearchModal({
//     open,
//     onClose,
//     allProperties,
//     onApplyFilter,
// }: {
//     open: boolean;
//     onClose: () => void;
//     allProperties: Property[];
//     onApplyFilter: (state: SearchState) => void;
// }) {
//     const [step, setStep] = useState(0);

//     const [searchState, setSearchState] = useState<SearchState>({
//         lifeStage: null,
//         propertyTypes: [],
//         maxPrice: 2000000,
//         city: 'Addis Ababa',
//         nonNegotiables: [],
//     });

//     // Calculate Matches in real-time
//     const matches = useMemo(() => {
//         return filterAndRankProperties(allProperties, searchState);
//     }, [allProperties, searchState]);

//     const matchCount = matches.length;

//     const handleNext = () => setStep((s) => Math.min(2, s + 1));
//     const handleBack = () => setStep((s) => Math.max(0, s - 1));

//     const handleComplete = () => {
//         const updatedState = { ...searchState, lastSearchTimestamp: Date.now() };
//         localStorage.setItem('lifestyle_search_state', JSON.stringify(updatedState));
//         onApplyFilter(updatedState);
//         onClose();
//     };

//     const togglePropertyType = (type: string) => {
//         setSearchState((prev) => ({
//             ...prev,
//             propertyTypes: prev.propertyTypes.includes(type)
//                 ? prev.propertyTypes.filter((t) => t !== type)
//                 : [...prev.propertyTypes, type],
//         }));
//     };

//     const toggleNonNegotiable = (item: NonNegotiable) => {
//         setSearchState((prev) => ({
//             ...prev,
//             nonNegotiables: prev.nonNegotiables.includes(item)
//                 ? prev.nonNegotiables.filter((i) => i !== item)
//                 : [...prev.nonNegotiables, item],
//         }));
//     };

//     return (
//         <Sheet open={open} onClose={onClose} title="Lifestyle Search Finder">
//             <div className="flex flex-col justify-between min-h-[460px]">
//                 {/* Step Indicator Header */}
//                 <div className="flex items-center justify-between pb-4 border-b">
//                     <div className="flex items-center gap-2">
//                         {[0, 1, 2].map((i) => (
//                             <div
//                                 key={i}
//                                 className={cn(
//                                     'h-1.5 rounded-full transition-all duration-300',
//                                     i === step ? 'w-8 bg-primary' : i < step ? 'w-3 bg-primary/40' : 'w-3 bg-muted'
//                                 )}
//                             />
//                         ))}
//                     </div>
//                     {step > 0 && (
//                         <button
//                             onClick={handleBack}
//                             className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
//                         >
//                             <ArrowLeft className="h-3.5 w-3.5" /> Back
//                         </button>
//                     )}
//                 </div>

//                 {/* Step Content */}
//                 <div className="py-4 flex-1">
//                     <AnimatePresence mode="wait">
//                         {/* STEP 1: Property Type & Lifestyle Intent */}
//                         {step === 0 && (
//                             <motion.div
//                                 key="step0"
//                                 variants={stepVariants}
//                                 initial="initial"
//                                 animate="animate"
//                                 exit="exit"
//                                 className="space-y-4"
//                             >
//                                 <div>
//                                     <h4 className="text-sm font-semibold">What is your current stage or setup?</h4>
//                                     <p className="text-xs text-muted-foreground">Select what fits best right now.</p>
//                                 </div>

//                                 <div className="grid grid-cols-2 gap-2">
//                                     {LIFE_STAGES.map((stage) => {
//                                         const Icon = stage.icon;
//                                         const selected = searchState.lifeStage === stage.id;
//                                         return (
//                                             <button
//                                                 key={stage.id}
//                                                 onClick={() =>
//                                                     setSearchState((prev) => ({
//                                                         ...prev,
//                                                         lifeStage: selected ? null : stage.id,
//                                                     }))
//                                                 }
//                                                 className={cn(
//                                                     'flex flex-col items-start p-3 rounded-xl border-2 text-left transition-all',
//                                                     selected ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/30'
//                                                 )}
//                                             >
//                                                 <Icon className={cn('h-5 w-5 mb-2', selected ? 'text-primary' : 'text-muted-foreground')} />
//                                                 <p className="text-xs font-semibold">{stage.label}</p>
//                                                 <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{stage.desc}</p>
//                                             </button>
//                                         );
//                                     })}
//                                 </div>

//                                 <div>
//                                     <h4 className="text-sm font-semibold mt-4 mb-2">Preferred Property Types</h4>
//                                     <div className="flex flex-wrap gap-2">
//                                         {PROPERTY_TYPES.map((type) => {
//                                             const selected = searchState.propertyTypes.includes(type);
//                                             return (
//                                                 <button
//                                                     key={type}
//                                                     onClick={() => togglePropertyType(type)}
//                                                     className={cn(
//                                                         'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors',
//                                                         selected
//                                                             ? 'border-primary bg-primary text-primary-foreground'
//                                                             : 'border-border bg-background text-muted-foreground hover:bg-muted'
//                                                     )}
//                                                 >
//                                                     {type}
//                                                 </button>
//                                             );
//                                         })}
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         )}

//                         {/* STEP 2: Location & Budget Range Slider */}
//                         {step === 1 && (
//                             <motion.div
//                                 key="step1"
//                                 variants={stepVariants}
//                                 initial="initial"
//                                 animate="animate"
//                                 exit="exit"
//                                 className="space-y-5"
//                             >
//                                 <div>
//                                     <h4 className="text-sm font-semibold mb-1">Target Location</h4>
//                                     <div className="relative">
//                                         <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                                         <input
//                                             type="text"
//                                             value={searchState.city}
//                                             onChange={(e) => setSearchState({ ...searchState, city: e.target.value })}
//                                             placeholder="e.g. Addis Ababa"
//                                             className="w-full pl-9 pr-4 py-2 text-sm border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
//                                         />
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <div className="flex justify-between items-center mb-2">
//                                         <h4 className="text-sm font-semibold">Maximum Budget</h4>
//                                         <span className="text-sm font-bold text-primary">
//                                             ${(searchState.maxPrice / 1000).toFixed(0)}k
//                                         </span>
//                                     </div>
//                                     <input
//                                         type="range"
//                                         min="100000"
//                                         max="5000000"
//                                         step="50000"
//                                         value={searchState.maxPrice}
//                                         onChange={(e) =>
//                                             setSearchState({ ...searchState, maxPrice: Number(e.target.value) })
//                                         }
//                                         className="w-full accent-primary cursor-pointer"
//                                     />
//                                     <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
//                                         <span>$100k</span>
//                                         <span>$2.5M</span>
//                                         <span>$5.0M+</span>
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         )}

//                         {/* STEP 3: Absolute Non-Negotiables */}
//                         {step === 2 && (
//                             <motion.div
//                                 key="step2"
//                                 variants={stepVariants}
//                                 initial="initial"
//                                 animate="animate"
//                                 exit="exit"
//                                 className="space-y-4"
//                             >
//                                 <div>
//                                     <h4 className="text-sm font-semibold">Absolute Non-Negotiables</h4>
//                                     <p className="text-xs text-muted-foreground">
//                                         Select criteria you are unwilling to trade off on.
//                                     </p>
//                                 </div>

//                                 <div className="space-y-2">
//                                     {NON_NEGOTIABLES.map((item) => {
//                                         const selected = searchState.nonNegotiables.includes(item.id);
//                                         return (
//                                             <button
//                                                 key={item.id}
//                                                 onClick={() => toggleNonNegotiable(item.id)}
//                                                 className={cn(
//                                                     'flex items-center justify-between w-full p-3 rounded-xl border-2 text-left transition-all',
//                                                     selected ? 'border-primary bg-primary/5' : 'border-border'
//                                                 )}
//                                             >
//                                                 <span className="text-xs font-medium">{item.label}</span>
//                                                 <div
//                                                     className={cn(
//                                                         'h-5 w-5 rounded-md border flex items-center justify-center transition-colors',
//                                                         selected ? 'bg-primary border-primary text-primary-foreground' : 'border-muted-foreground/40'
//                                                     )}
//                                                 >
//                                                     {selected && <Check className="h-3.5 w-3.5" />}
//                                                 </div>
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </motion.div>
//                         )}
//                     </AnimatePresence>
//                 </div>

//                 {/* Dynamic Live Result Counter & Action Bar */}
//                 <div className="pt-4 border-t space-y-3">
//                     <div className="flex items-center justify-between text-xs">
//                         <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
//                             <Filter className="h-3.5 w-3.5 text-primary" /> Dynamic Counter:
//                         </span>
//                         <span className="font-bold text-foreground bg-muted px-2.5 py-0.5 rounded-full">
//                             {matchCount} {matchCount === 1 ? 'property' : 'properties'} match
//                         </span>
//                     </div>

//                     <div className="flex gap-2">
//                         {/* Early exit button triggers as soon as results are narrowed down (< 15 matches) */}
//                         {matchCount > 0 && matchCount < 15 && step < 2 && (
//                             <Button
//                                 variant="outline"
//                                 onClick={handleComplete}
//                                 className="flex-1 text-xs font-semibold"
//                             >
//                                 Show {matchCount} Matches Early
//                             </Button>
//                         )}

//                         {step < 2 ? (
//                             <Button onClick={handleNext} className="flex-1 gap-1.5 text-xs font-semibold">
//                                 Continue <ArrowRight className="h-3.5 w-3.5" />
//                             </Button>
//                         ) : (
//                             <Button onClick={handleComplete} className="flex-1 gap-1.5 text-xs font-semibold">
//                                 <Sparkles className="h-3.5 w-3.5" /> Reveal {matchCount} Curated Matches
//                             </Button>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </Sheet>
//     );
// }