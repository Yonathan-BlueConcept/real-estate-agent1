"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import {
    MapPin,
    BedDouble,
    Bath,
    Maximize,
    Wallet,
    Tag,
    ChevronRight,
    BadgePercent,
    Landmark,
} from 'lucide-react';
import { Property } from '@/lib/types';
import { showPrices } from '../../lib/app_status';
import { PaymentPlanCard } from './paymentPlanCard';


interface FeaturedPropertyCardProps {
    property: Property;
}

function formatPrice(num: number): string {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
    return num.toLocaleString();
}

function formatPriceFull(num: number): string {
    return num.toLocaleString('en-US');
}

const badgeStyles: Record<string, string> = {
    Exclusive: 'bg-amber-100 text-amber-800 border-amber-200',
    'Hot Deal': 'bg-rose-100 text-rose-800 border-rose-200',
    'Just Listed': 'bg-sky-100 text-sky-800 border-sky-200',
};

const typeColor: Record<string, string> = {
    apartment: 'bg-[#042F2C]',
    shop: 'bg-emerald-700',
    office: 'bg-indigo-700',
};




export const FeaturedPropertyCard: React.FC<FeaturedPropertyCardProps> = ({ property }) => {
    const router = useRouter();
    const handleCardClick = () => {
        router.push(`/listings/${property.id}`);
    };
    const hasRange = property.priceMax && property.priceMax !== property.price;
    const hasDiscount = property.originalPrice && property.originalPrice > property.price;
    const bestDiscount = property.discountTiers.length > 0
        ? property.discountTiers.reduce((max, d) => d.discountPercent > max.discountPercent ? d : max)
        : null;

    return (
        <div onClick={handleCardClick} className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
            {/* Image Area */}
            <div className="relative h-44 bg-gradient-to-br from-slate-100 to-slate-200">
                {property.images && property.images.length > 0 ? (
                    <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Landmark className="w-10 h-10 opacity-30" />
                    </div>
                )}

                {/* Overlays */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {/* Type Badge */}
                    <span className={`${typeColor[property.type] || 'bg-slate-700'} text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-sm`}>
                        {property.type}
                    </span>

                    {/* Floor Badge */}
                    {property.floor && (
                        <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200/60 inline-flex items-baseline gap-1 leading-none">
                            <span>{property.floor}</span>
                            <span className="text-[9px] font-medium text-slate-500 uppercase tracking-tight">
                                Floor
                            </span>
                        </span>
                    )}

                    {/* Custom Badge */}
                    {property.badge && (
                        <span className={`${badgeStyles[property.badge]} text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1`}>
                            <Tag className="w-3 h-3" />
                            {property.badge}
                        </span>
                    )}
                </div>

                {/* Discount Callout */}
                {bestDiscount && (
                    <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <BadgePercent className="w-3 h-3" />
                        Up to {bestDiscount.discountPercent}% off
                    </div>
                )}

                {/* Project Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <p className="text-white text-xs font-bold truncate drop-shadow-sm">
                        {property.projectName} — {property.secondSpecificPlace}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
                {/* Title & Location */}
                <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-tight line-clamp-1">
                        {property.title}
                    </h3>
                    <div className="flex items-center gap-1 mt-1 text-slate-500">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="text-[11px] font-medium truncate">
                            {property.firstSpecificPlace}, {property.city}
                        </span>
                    </div>
                </div>

                {/* Specs Row */}
                <div className="flex items-center gap-3 flex-wrap">
                    {property.bedrooms !== undefined && property.bedrooms > 0 && (
                        <div className="flex items-center gap-1 text-slate-600">
                            <BedDouble className="w-3.5 h-3.5" />
                            <span className="text-[11px] font-semibold">{property.bedrooms} BR</span>
                        </div>
                    )}
                    {property.bathrooms !== undefined && property.bathrooms > 0 && (
                        <div className="flex items-center gap-1 text-slate-600">
                            <Bath className="w-3.5 h-3.5" />
                            <span className="text-[11px] font-semibold">{property.bathrooms} BA</span>
                        </div>
                    )}
                    {property.meterSquare > 0 && (
                        <div className="flex items-center gap-1 text-slate-600">
                            <Maximize className="w-3.5 h-3.5" />
                            <span className="text-[11px] font-semibold">{property.meterSquare} m²</span>
                        </div>
                    )}
                </div>

                {/* Price Section */}
                {
                    showPrices && <div className="bg-[#F3F7F4] rounded-2xl p-3 space-y-2">
                        <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-lg font-extrabold text-[#042F2C]">
                                {formatPriceFull(property.price)} <span className="text-xs font-semibold">ETB</span>
                            </span>

                            {/* Range indicator */}
                            {hasRange && (
                                <span className="text-xs font-semibold text-slate-500">
                                    – {formatPriceFull(property.priceMax!)} ETB
                                </span>
                            )}

                            {/* Original price with strikethrough */}
                            {hasDiscount && (
                                <span className="text-xs font-medium text-slate-400 line-through">
                                    {formatPriceFull(property.originalPrice!)} ETB
                                </span>
                            )}
                        </div>

                        {/* Advance Payment */}
                        {property.advancePayment !== undefined && property.advancePayment > 0 && (
                            <div className="flex items-center gap-1.5 text-emerald-800">
                                <Wallet className="w-3.5 h-3.5" />
                                <span className="text-[11px] font-bold">
                                    Advance: {formatPriceFull(property.advancePayment)} ETB
                                </span>
                            </div>
                        )}

                        {/* Discount Tiers */}
                        {property.discountTiers.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                                {property.discountTiers.map((tier) => (
                                    <span
                                        key={tier.label}
                                        className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200/60"
                                    >
                                        {tier.label} → {tier.discountPercent}% off
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                }


                {/* Payment Plans */}
                {property.paymentPlans.length > 0 && (
                    <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Payment Plans
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                            {property.paymentPlans.map((plan) => (
                                <span
                                    key={plan.code}
                                    className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-1 rounded-lg border border-slate-200/60"
                                    title={plan.description}
                                >
                                    {plan.code}
                                    {plan.discountPercent ? ` (-${plan.discountPercent}%)` : ''}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {property.addedPaymentPlanTerms && <PaymentPlanCard terms={property.addedPaymentPlanTerms ?? []} />}
                {/* CTA */}
                <button onClick={handleCardClick} className="w-full py-2.5 bg-[#042F2C] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-emerald-950 transition-all active:scale-[0.98] flex items-center justify-center gap-1 cursor-pointer">
                    View Details
                    <ChevronRight className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
    );
};

export default FeaturedPropertyCard;