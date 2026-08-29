// 'use client';

// import { useEffect, useState } from 'react';
// import { SearchState, Property } from '@/lib/types';
// import { filterAndRankProperties } from '@/lib/matchAlgorithm';
// import { Sparkles, ArrowRight, X } from 'lucide-react';
// import { Button } from '@/components/ui/button';

// export default function SmartStateBanner({
//     allProperties,
//     onApplySavedSearch,
// }: {
//     allProperties: Property[];
//     onApplySavedSearch: (savedState: SearchState) => void;
// }) {
//     const [savedSearch, setSavedSearch] = useState<SearchState | null>(null);
//     const [matchCount, setMatchCount] = useState(0);
//     const [dismissed, setDismissed] = useState(false);

//     useEffect(() => {
//         const raw = localStorage.getItem('lifestyle_search_state');
//         if (raw) {
//             try {
//                 const parsed: SearchState = JSON.parse(raw);
//                 const matches = filterAndRankProperties(allProperties, parsed);
//                 if (matches.length > 0) {
//                     setSavedSearch(parsed);
//                     setMatchCount(matches.length);
//                 }
//             } catch (e) {
//                 console.error('Failed to parse saved search state', e);
//             }
//         }
//     }, [allProperties]);

//     if (!savedSearch || dismissed || matchCount === 0) return null;

//     return (
//         <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-card-foreground shadow-sm">
//             <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                     <Sparkles className="h-5 w-5" />
//                 </div>
//                 <div>
//                     <p className="text-sm font-semibold">Welcome back!</p>
//                     <p className="text-xs text-muted-foreground">
//                         We found <span className="font-bold text-foreground">{matchCount} matching properties</span> in{' '}
//                         <span className="font-medium text-foreground">{savedSearch.city || 'your area'}</span> matching your criteria.
//                     </p>
//                 </div>
//             </div>
//             <div className="flex items-center gap-2">
//                 <Button
//                     size="sm"
//                     onClick={() => onApplySavedSearch(savedSearch)}
//                     className="gap-1.5 text-xs font-semibold"
//                 >
//                     View Matches <ArrowRight className="h-3.5 w-3.5" />
//                 </Button>
//                 <button
//                     onClick={() => setDismissed(true)}
//                     className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
//                 >
//                     <X className="h-4 w-4" />
//                 </button>
//             </div>
//         </div>
//     );
// }