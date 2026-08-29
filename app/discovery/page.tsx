
export default function DiscoveryPage() {
    return <div>Discovery Page</div>;
}

// 'use client';

// import { useState, useMemo } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useRouter } from 'next/navigation';
// import {
//     Building2, ArrowRight, ArrowLeft, Check, User, Users,
//     Briefcase, Heart, MapPin, Sparkles, Filter, RefreshCw
// } from 'lucide-react';
// import { Property, SearchState, LifeStage, NonNegotiable, MatchedProperty } from '@/lib/types';
// import { filterAndRankProperties } from '@/lib/matchAlgorithm';
// import PropertyMatchCard from '@/components/PropertyMatchCard';
// import { cn } from '@/lib/utils';
// import { PROPERTIES } from '@/lib/data';

// const LIFE_STAGES: { id: LifeStage; label: string; desc: string; icon: typeof User }[] = [
//     { id: 'alone', label: 'Moving Alone', desc: 'Low maintenance space', icon: User },
//     { id: 'couples', label: 'Couples', desc: 'Balanced spatial layout', icon: Heart },
//     { id: 'family', label: 'Family with Kids', desc: 'Multi-room & community focus', icon: Users },
//     { id: 'wfh', label: 'Remote / WFH', desc: 'Dedicated deep work setup', icon: Briefcase },
// ];

// const PROPERTY_TYPES = ['Apartment', 'Shops'];

// const NON_NEGOTIABLES: { id: NonNegotiable; label: string }[] = [
//     { id: 'balcony', label: 'Private Balcony / Outdoor Space' },
//     { id: 'spacious_kitchen', label: 'Dedicated Kitchen Space' },
//     { id: 'multi_bedroom', label: 'Minimum 2+ Bedrooms' },
//     { id: 'multi_bathroom', label: 'Minimum 2+ Bathrooms' },
// ];

// const stepVariants = {
//     initial: { opacity: 0, x: 25 },
//     animate: { opacity: 1, x: 0 },
//     exit: { opacity: 0, x: -25 },
// };

// const allProperties = PROPERTIES

// export default function FullPageLifestyleSearch() {
//     const router = useRouter();
//     const [step, setStep] = useState(0); // 0, 1, 2 = Questions; 3 = Results
//     const [isSubmitted, setIsSubmitted] = useState(false);

//     const [searchState, setSearchState] = useState<SearchState>({
//         lifeStage: null,
//         propertyTypes: [],
//         maxPrice: 2000000,
//         city: 'Addis Ababa',
//         nonNegotiables: [],
//     });

//     const matches = useMemo(() => {
//         return filterAndRankProperties(allProperties, searchState);
//     }, [allProperties, searchState]);

//     const matchCount = matches.length;

//     const handleNext = () => setStep((s) => Math.min(2, s + 1));
//     const handleBack = () => setStep((s) => Math.max(0, s - 1));

//     const handleFinish = () => {
//         localStorage.setItem('lifestyle_search_state', JSON.stringify(searchState));
//         setIsSubmitted(true);
//         setStep(3);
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

//     // Render Full Screen Questions Phase (Steps 0, 1, 2)
//     if (!isSubmitted) {
//         return (
//             <div className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#042F2C] text-white max-w-md mx-auto overflow-hidden font-sans select-none">
//                 {/* Ambient Glowing Background Elements */}
//                 <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                     <motion.div
//                         animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
//                         transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
//                         className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl"
//                     />
//                     <motion.div
//                         animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
//                         transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
//                         className="absolute -bottom-20 -right-20 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"
//                     />
//                 </div>

//                 {/* Header Bar */}
//                 <div className="relative z-10 p-6 flex items-center justify-between border-b border-emerald-800/30">
//                     <div className="flex items-center gap-2">
//                         <Building2 className="w-5 h-5 text-emerald-400" />
//                         <span className="text-sm font-extrabold tracking-wider uppercase text-emerald-100">
//                             Apex Estates
//                         </span>
//                     </div>
//                     <button
//                         onClick={() => router.push('/home')}
//                         className="text-xs font-semibold text-emerald-200/80 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 transition-all flex items-center gap-1 active:scale-95"
//                     >
//                         <span>Skip</span>
//                         <ArrowRight className="w-3 h-3 text-emerald-400" />
//                     </button>
//                 </div>

//                 {/* Question Pages Container */}
//                 <div className="relative z-10 px-6 py-4 flex-1 flex flex-col justify-center overflow-y-auto">
//                     {/* Progress Indicators */}
//                     <div className="flex items-center gap-2 mb-6">
//                         {[0, 1, 2].map((i) => (
//                             <div
//                                 key={i}
//                                 className={cn(
//                                     'h-1.5 rounded-full transition-all duration-300',
//                                     i === step ? 'w-8 bg-emerald-400' : i < step ? 'w-3 bg-emerald-400/40' : 'w-3 bg-emerald-950'
//                                 )}
//                             />
//                         ))}
//                     </div>

//                     <AnimatePresence mode="wait">
//                         {/* STEP 1: Life Stage & Intent */}
//                         {step === 0 && (
//                             <motion.div
//                                 key="question0"
//                                 variants={stepVariants}
//                                 initial="initial"
//                                 animate="animate"
//                                 exit="exit"
//                                 className="space-y-6"
//                             >
//                                 <div>
//                                     <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
//                                         Step 01 / 03
//                                     </span>
//                                     <h2 className="text-2xl font-black text-white mt-1">What is your lifestyle setup?</h2>
//                                     <p className="text-xs text-emerald-200/80 mt-1">
//                                         Select your living situation to customize recommendations.
//                                     </p>
//                                 </div>

//                                 <div className="grid grid-cols-2 gap-3">
//                                     {LIFE_STAGES.map((stage) => {
//                                         const Icon = stage.icon;
//                                         const selected = searchState.lifeStage === stage.id;
//                                         return (
//                                             <button
//                                                 key={stage.id}
//                                                 type="button"
//                                                 onClick={() =>
//                                                     setSearchState((prev) => ({
//                                                         ...prev,
//                                                         lifeStage: selected ? null : stage.id,
//                                                     }))
//                                                 }
//                                                 className={cn(
//                                                     'flex flex-col items-start p-4 rounded-2xl border text-left transition-all backdrop-blur-md',
//                                                     selected
//                                                         ? 'border-emerald-400 bg-emerald-500/20 shadow-lg'
//                                                         : 'border-white/10 bg-white/5 hover:bg-white/10'
//                                                 )}
//                                             >
//                                                 <Icon className={cn('h-5 w-5 mb-3', selected ? 'text-emerald-400' : 'text-emerald-200/70')} />
//                                                 <p className="text-xs font-bold text-white">{stage.label}</p>
//                                                 <p className="text-[10px] text-emerald-200/60 mt-0.5 leading-tight">{stage.desc}</p>
//                                             </button>
//                                         );
//                                     })}
//                                 </div>

//                                 <div>
//                                     <h3 className="text-sm font-semibold text-emerald-100 mb-2">Property Type</h3>
//                                     <div className="flex flex-wrap gap-2">
//                                         {PROPERTY_TYPES.map((type) => {
//                                             const selected = searchState.propertyTypes.includes(type);
//                                             return (
//                                                 <button
//                                                     key={type}
//                                                     type="button"
//                                                     onClick={() => togglePropertyType(type)}
//                                                     className={cn(
//                                                         'px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
//                                                         selected
//                                                             ? 'border-emerald-400 bg-emerald-400 text-[#042F2C] font-bold'
//                                                             : 'border-white/10 bg-white/5 text-emerald-200/80 hover:bg-white/10'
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

//                         {/* STEP 2: Location & Budget */}
//                         {step === 1 && (
//                             <motion.div
//                                 key="question1"
//                                 variants={stepVariants}
//                                 initial="initial"
//                                 animate="animate"
//                                 exit="exit"
//                                 className="space-y-6"
//                             >
//                                 <div>
//                                     <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
//                                         Step 02 / 03
//                                     </span>
//                                     <h2 className="text-2xl font-black text-white mt-1">Location & Investment</h2>
//                                     <p className="text-xs text-emerald-200/80 mt-1">
//                                         Set your geographical preference and upper budget limit.
//                                     </p>
//                                 </div>

//                                 <div className="space-y-4">
//                                     <div>
//                                         <label className="text-xs font-medium text-emerald-200 block mb-2">Target City / Area</label>
//                                         <div className="relative">
//                                             <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-400" />
//                                             <input
//                                                 type="text"
//                                                 value={searchState.city}
//                                                 onChange={(e) => setSearchState({ ...searchState, city: e.target.value })}
//                                                 placeholder="e.g. Addis Ababa"
//                                                 className="w-full pl-10 pr-4 py-3 text-xs font-medium border border-white/10 rounded-2xl bg-white/5 text-white placeholder-emerald-300/40 focus:outline-none focus:border-emerald-400"
//                                             />
//                                         </div>
//                                     </div>

//                                     <div>
//                                         <div className="flex justify-between items-center mb-2">
//                                             <label className="text-xs font-medium text-emerald-200">Maximum Price</label>
//                                             <span className="text-sm font-bold text-emerald-400">
//                                                 ${(searchState.maxPrice / 1000).toFixed(0)}k
//                                             </span>
//                                         </div>
//                                         <input
//                                             type="range"
//                                             min="2700000"
//                                             max="25000000"
//                                             step="50000"
//                                             value={searchState.maxPrice}
//                                             onChange={(e) =>
//                                                 setSearchState({ ...searchState, maxPrice: Number(e.target.value) })
//                                             }
//                                             className="w-full accent-emerald-400 cursor-pointer"
//                                         />
//                                         <div className="flex justify-between text-[10px] text-emerald-300/60 mt-1 font-semibold">
//                                             <span>2.7M</span>
//                                             <span>$11.0M</span>
//                                             <span>$25.0M+</span>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         )}

//                         {/* STEP 3: Absolute Non-Negotiables */}
//                         {step === 2 && (
//                             <motion.div
//                                 key="question2"
//                                 variants={stepVariants}
//                                 initial="initial"
//                                 animate="animate"
//                                 exit="exit"
//                                 className="space-y-6"
//                             >
//                                 <div>
//                                     <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
//                                         Step 03 / 03
//                                     </span>
//                                     <h2 className="text-2xl font-black text-white mt-1">Non-Negotiable Criteria</h2>
//                                     <p className="text-xs text-emerald-200/80 mt-1">
//                                         Select mandatory features you cannot compromise on.
//                                     </p>
//                                 </div>

//                                 <div className="space-y-2.5">
//                                     {NON_NEGOTIABLES.map((item) => {
//                                         const selected = searchState.nonNegotiables.includes(item.id);
//                                         return (
//                                             <button
//                                                 key={item.id}
//                                                 type="button"
//                                                 onClick={() => toggleNonNegotiable(item.id)}
//                                                 className={cn(
//                                                     'flex items-center justify-between w-full p-4 rounded-2xl border text-left transition-all backdrop-blur-md',
//                                                     selected ? 'border-emerald-400 bg-emerald-500/20' : 'border-white/10 bg-white/5'
//                                                 )}
//                                             >
//                                                 <span className="text-xs font-semibold text-white">{item.label}</span>
//                                                 <div
//                                                     className={cn(
//                                                         'h-5 w-5 rounded-lg border flex items-center justify-center transition-colors',
//                                                         selected ? 'bg-emerald-400 border-emerald-400 text-[#042F2C]' : 'border-white/30'
//                                                     )}
//                                                 >
//                                                     {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
//                                                 </div>
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </motion.div>
//                         )}
//                     </AnimatePresence>
//                 </div>

//                 {/* Bottom Bar Controls */}
//                 <div className="relative z-10 p-6 bg-black/20 border-t border-emerald-800/30 space-y-3">
//                     <div className="flex items-center justify-between text-xs">
//                         <span className="flex items-center gap-1.5 text-emerald-200/70 font-semibold">
//                             <Filter className="h-3.5 w-3.5 text-emerald-400" /> Matches Found:
//                         </span>
//                         <span className="font-extrabold text-emerald-300 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/40">
//                             {matchCount} {matchCount === 1 ? 'Property' : 'Properties'}
//                         </span>
//                     </div>

//                     <div className="flex gap-2">
//                         {step > 0 && (
//                             <button
//                                 type="button"
//                                 onClick={handleBack}
//                                 className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/10 transition-all flex items-center justify-center"
//                             >
//                                 <ArrowLeft className="h-4 w-4" />
//                             </button>
//                         )}

//                         {matchCount > 0 && matchCount < 15 && step < 2 && (
//                             <button
//                                 type="button"
//                                 onClick={handleFinish}
//                                 className="flex-1 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-emerald-200 font-bold text-xs border border-white/10 transition-all"
//                             >
//                                 Show {matchCount} Early
//                             </button>
//                         )}

//                         {step < 2 ? (
//                             <button
//                                 type="button"
//                                 onClick={handleNext}
//                                 className="flex-1 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-[#042F2C] font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-lg shadow-emerald-900/40"
//                             >
//                                 <span>Continue</span>
//                                 <ArrowRight className="h-4 w-4" />
//                             </button>
//                         ) : (
//                             <button
//                                 type="button"
//                                 onClick={handleFinish}
//                                 className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-amber-300 text-[#042F2C] font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-lg shadow-emerald-900/40"
//                             >
//                                 <Sparkles className="h-4 w-4" />
//                                 <span>Show Matches</span>
//                             </button>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     // Render Filter Results Screen (Step 3)
//     return (
//         <div className="min-h-screen bg-background text-foreground max-w-md mx-auto p-4 pb-12 space-y-4">
//             {/* Result Header Bar */}
//             <div className="flex items-center justify-between border-b pb-3 pt-2">
//                 <div>
//                     <h1 className="text-lg font-extrabold">Curated Matches</h1>
//                     <p className="text-xs text-muted-foreground">
//                         {matches.length} properties match your criteria
//                     </p>
//                 </div>
//                 <button
//                     onClick={() => setIsSubmitted(false)}
//                     className="flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-full transition-colors"
//                 >
//                     <RefreshCw className="h-3 w-3" /> Adjust Criteria
//                 </button>
//             </div>

//             {/* Matching Listings Grid OR No Results Fallback */}
//             {matches.length > 0 ? (
//                 <div className="grid grid-cols-1 gap-4">
//                     {matches.map((item) => (
//                         <PropertyMatchCard
//                             key={item.property.id}
//                             matchedItem={item}
//                             onClick={() => router.push(`/listings/${item.property.id}`)}
//                         />
//                     ))}
//                 </div>
//             ) : (
//                 <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-3xl border border-dashed bg-muted/30 my-6">
//                     <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4">
//                         <Building2 className="h-7 w-7" />
//                     </div>
//                     <h3 className="text-base font-bold text-foreground">No Matches Found</h3>
//                     <p className="text-xs text-muted-foreground mt-1 max-w-xs mb-6">
//                         We couldn’t find properties matching all your strict criteria. Try broadening your criteria or browsing all listings.
//                     </p>
//                     <button
//                         onClick={() => router.push('/home')}
//                         className="w-full py-3.5 px-4 rounded-2xl bg-[#042F2C] hover:bg-[#06423e] text-white font-extrabold text-xs transition-all shadow-md active:scale-95"
//                     >
//                         Show All Listings
//                     </button>
//                 </div>
//             )}
//         </div>
//     );
// }