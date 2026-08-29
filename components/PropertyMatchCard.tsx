// 'use client';

// import { useState } from 'react';
// import { MatchedProperty } from '@/lib/types';
// // import { formatPrice } from './PropertyCard';
// // import FavoriteButton from './FavoriteButton';
// import { Sparkles } from 'lucide-react';
// import FavoriteButton from './property/FavoriteButton';
// import { formatPrice } from './property/PropertyCard';

// export default function PropertyMatchCard({
//     matchedItem,
//     onClick,
// }: {
//     matchedItem: MatchedProperty;
//     onClick: () => void;
// }) {
//     const { property, score, matchReasons } = matchedItem;
//     const [imgIdx, setImgIdx] = useState(0);

//     const locationText = [
//         property.firstSpecificPlace,
//         property.secondSpecificPlace,
//         property.city,
//     ]
//         .filter(Boolean)
//         .join(', ');

//     return (
//         <div
//             onClick={onClick}
//             className="group cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:shadow-md"
//         >
//             <div className="relative aspect-[4/3] overflow-hidden">
//                 <img
//                     src={property.images[imgIdx] || '/placeholder.jpg'}
//                     alt={property.title}
//                     className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//                 />

//                 {/* Lifestyle Match Score Badge */}
//                 <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-emerald-600/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
//                     <Sparkles className="h-3 w-3" />
//                     <span>{score}% Match</span>
//                 </div>

//                 <FavoriteButton
//                     propertyId={property.id}
//                     className="absolute right-2 top-2"
//                 />
//             </div>

//             <div className="p-3">
//                 {/* Curated Reason Badge */}
//                 {matchReasons.length > 0 && (
//                     <div className="mb-2 rounded-lg bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
//                         ✨ {matchReasons[0]}
//                     </div>
//                 )}

//                 <div>
//                     <div className="flex items-baseline justify-between gap-2">
//                         <span className="text-lg font-bold text-foreground">
//                             {formatPrice(property.price, property.listingType)}
//                         </span>
//                         <span className="text-xs text-muted-foreground">{property.type}</span>
//                     </div>
//                     <p className="mt-1 line-clamp-1 text-sm font-medium text-foreground">
//                         {property.title}
//                     </p>
//                     <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
//                         {locationText}
//                     </p>
//                 </div>

//                 <div className="mt-3 flex items-center gap-3 border-t pt-2 text-xs text-muted-foreground">
//                     <span>{property.beds} bd</span>
//                     <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
//                     <span>{property.baths} ba</span>
//                     <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
//                     <span>{property.meterSquare} m²</span>
//                 </div>
//             </div>
//         </div>
//     );
// }