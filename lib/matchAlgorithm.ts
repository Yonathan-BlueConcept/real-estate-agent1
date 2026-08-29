// import { Property, SearchState, MatchedProperty, NonNegotiable } from './types';

// export function calculateMatchScore(property: Property, state: SearchState): MatchedProperty {
//     let score = 50;
//     const matchReasons: string[] = [];

//     // Safely fallback nonNegotiables to an empty array
//     const nonNegotiables = state?.nonNegotiables ?? [];

//     // 1. Life Stage Context Alignment
//     if (state?.lifeStage === 'wfh') {
//         if (property.beds > 1) {
//             score += 15;
//             matchReasons.push('Extra room for dedicated home office');
//         }
//         if (property.balconies > 0) {
//             score += 10;
//             matchReasons.push('Outdoor balcony break space');
//         }
//     } else if (state?.lifeStage === 'family') {
//         if (property.beds >= 3) {
//             score += 20;
//             matchReasons.push(`${property.beds} spacious bedrooms for family`);
//         }
//         if (property.baths >= 2) {
//             score += 10;
//             matchReasons.push('Multiple bathrooms');
//         }
//     } else if (state?.lifeStage === 'alone') {
//         if (property.beds === 1 || property.beds === 2) {
//             score += 15;
//             matchReasons.push('Manageable single-occupant footprint');
//         }
//     }

//     // 2. Non-Negotiable Rules Evaluation
//     nonNegotiables.forEach((item: NonNegotiable) => {
//         switch (item) {
//             case 'balcony':
//                 if (property.balconies > 0) {
//                     score += 10;
//                     matchReasons.push('Private outdoor balcony');
//                 }
//                 break;
//             case 'spacious_kitchen':
//                 if (property.kitchen >= 1 || property.amenities?.includes('Modern Kitchen')) {
//                     score += 10;
//                     matchReasons.push('Dedicated kitchen layout');
//                 }
//                 break;
//             case 'multi_bedroom':
//                 if (property.beds >= 2) {
//                     score += 10;
//                     matchReasons.push(`${property.beds} bedrooms`);
//                 }
//                 break;
//             case 'multi_bathroom':
//                 if (property.baths >= 2) {
//                     score += 10;
//                     matchReasons.push(`${property.baths} bathrooms`);
//                 }
//                 break;
//         }
//     });

//     const finalScore = Math.min(Math.round(score), 99);

//     return {
//         property,
//         score: finalScore,
//         matchReasons: matchReasons.slice(0, 2),
//     };
// }

// export function filterAndRankProperties(
//     properties: Property[] = [], // Default to empty array if undefined
//     state: SearchState
// ): MatchedProperty[] {
//     // Guard against undefined input arrays
//     if (!Array.isArray(properties) || !properties.length) return [];

//     const propertyTypes = state?.propertyTypes ?? [];
//     const nonNegotiables = state?.nonNegotiables ?? [];

//     return properties
//         .filter((p) => {
//             if (!p) return false;

//             // Hard bounds filter
//             if (state?.maxPrice > 0 && p.price > state.maxPrice) return false;
//             if (state?.city && p.city?.toLowerCase() !== state.city.toLowerCase()) return false;
//             if (propertyTypes.length > 0 && !propertyTypes.includes(p.type)) return false;

//             // Check strict non-negotiables
//             if (nonNegotiables.includes('balcony') && (p.balconies ?? 0) <= 0) return false;
//             if (nonNegotiables.includes('multi_bedroom') && (p.beds ?? 0) < 2) return false;
//             if (nonNegotiables.includes('multi_bathroom') && (p.baths ?? 0) < 2) return false;

//             return true;
//         })
//         .map((p) => calculateMatchScore(p, state))
//         .sort((a, b) => b.score - a.score);
// }