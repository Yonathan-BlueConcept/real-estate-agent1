"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
    X,
    RotateCcw,
    Star,
    Wallet,
    Landmark,
    ChevronDown,
    ChevronUp,
    Check,
} from 'lucide-react';
import { FilterState, DEFAULT_FILTERS } from '@/lib/types';

// ── Static Options ─────────────────────────────────────────

const PROPERTY_TYPES = ['All', 'Apartment', 'Shop', 'Office'] as const;
const ROOM_OPTIONS = ['Any', '1', '2', '3', '4'] as const;
const FLOOR_OPTIONS = ['Any', 'Ground', '1st', '2nd', '3rd', '4th', '5th', 'Semi-Basement'] as const;

const PAYMENT_PLAN_OPTIONS = [
    { label: 'Any', value: 'Any' },
    { label: '20/80', value: '20/80' },
    { label: '40/60', value: '40/60' },
    { label: '65/35', value: '65/35' },
    { label: 'Full Payment', value: '100%' },
] as const;

const PRICE_PRESETS = [
    { label: 'All Prices', min: 0, max: Number.MAX_SAFE_INTEGER },
    { label: 'Under 5M ETB', min: 0, max: 5000000 },
    { label: 'Under 10M ETB', min: 0, max: 10000000 },
    { label: 'Under 25M ETB', min: 0, max: 25000000 },
    { label: 'Under 50M ETB', min: 0, max: 50000000 },
    { label: '50M+ ETB', min: 50000000, max: Number.MAX_SAFE_INTEGER },
];

const ADVANCE_PRESETS = [
    { label: 'Any', value: Number.MAX_SAFE_INTEGER },
    { label: 'Under 1M', value: 1000000 },
    { label: 'Under 2M', value: 2000000 },
    { label: 'Under 3M', value: 3000000 },
    { label: 'Under 5M', value: 5000000 },
    { label: 'Under 10M', value: 10000000 },
];

// ── Helpers ────────────────────────────────────────────────

function countActiveFilters(filters: FilterState): number {
    let count = 0;
    if (filters.propertyType !== 'All') count++;
    if (filters.beds !== 'Any') count++;
    if (filters.baths !== 'Any') count++;
    if (filters.floor !== 'Any') count++;
    if (filters.paymentPlan !== 'Any') count++;
    if (filters.projectName.trim()) count++;
    if (filters.minPrice !== 0 || filters.maxPrice !== Number.MAX_SAFE_INTEGER) count++;
    if (filters.maxAdvance !== Number.MAX_SAFE_INTEGER) count++;
    if (filters.amenities.length > 0) count++;
    return count;
}

// ── Component ──────────────────────────────────────────────

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
    filters: FilterState;
    onApply: (filters: FilterState) => void;
    onReset: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
    isOpen,
    onClose,
    filters: parentFilters,
    onApply,
    onReset,
}) => {
    // Internal draft state — only applies when user clicks "Apply"
    const [draft, setDraft] = useState<FilterState>(parentFilters);
    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
        price: true,
        advance: false,
        type: true,
        floor: false,
        plan: false,
        rooms: true,
        amenities: false,
    });

    // Sync draft when modal opens
    useEffect(() => {
        if (isOpen) {
            setDraft(parentFilters);
        }
    }, [isOpen, parentFilters]);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const activeCount = countActiveFilters(draft);

    const toggleSection = (key: string) => {
        setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleApply = useCallback(() => {
        onApply(draft);
        onClose();
    }, [draft, onApply, onClose]);

    const handleReset = useCallback(() => {
        setDraft(DEFAULT_FILTERS);
        onReset();
    }, [onReset]);

    const SectionHeader = ({
        title,
        sectionKey,
        icon,
    }: {
        title: string;
        sectionKey: string;
        icon?: React.ReactNode;
    }) => (
        <button
            type="button"
            onClick={() => toggleSection(sectionKey)}
            className="w-full flex items-center justify-between py-3 group"
        >
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                {icon}
                {title}
            </span>
            {expandedSections[sectionKey] ? (
                <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            )}
        </button>
    );

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Sheet */}
            <div className="relative bg-white rounded-t-[28px] shadow-2xl max-h-[92vh] flex flex-col animate-in slide-in-from-bottom duration-300">
                {/* Drag Handle */}
                <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 bg-slate-300 rounded-full" />
                </div>

                {/* Header */}
                <div className="px-5 pb-3 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Filters</h2>
                        {activeCount > 0 && (
                            <p className="text-[11px] text-emerald-700 font-semibold">
                                {activeCount} filter{activeCount > 1 ? 's' : ''} active
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        {activeCount > 0 && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors px-3 py-2 rounded-xl hover:bg-emerald-50"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-1">

                    {/* ── Price Range ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader title="Price Range (ETB)" sectionKey="price" />
                        {expandedSections.price && (
                            <div className="pb-4 grid grid-cols-2 gap-2">
                                {PRICE_PRESETS.map((preset) => {
                                    const isActive =
                                        draft.minPrice === preset.min && draft.maxPrice === preset.max;
                                    return (
                                        <button
                                            key={preset.label}
                                            type="button"
                                            onClick={() =>
                                                setDraft({ ...draft, minPrice: preset.min, maxPrice: preset.max })
                                            }
                                            className={`py-2.5 px-3 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {preset.label}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ── Advance Payment Budget ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader
                            title="Advance Payment Budget"
                            sectionKey="advance"
                            icon={<Wallet className="w-3.5 h-3.5" />}
                        />
                        {expandedSections.advance && (
                            <div className="pb-4 grid grid-cols-3 gap-2">
                                {ADVANCE_PRESETS.map((preset) => {
                                    const isActive = draft.maxAdvance === preset.value;
                                    return (
                                        <button
                                            key={preset.label}
                                            type="button"
                                            onClick={() =>
                                                setDraft({ ...draft, maxAdvance: preset.value })
                                            }
                                            className={`py-2.5 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {preset.label}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ── Property Type ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader title="Property Type" sectionKey="type" />
                        {expandedSections.type && (
                            <div className="pb-4 grid grid-cols-4 gap-2">
                                {PROPERTY_TYPES.map((type) => {
                                    const isActive = draft.propertyType === type;
                                    return (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setDraft({ ...draft, propertyType: type })}
                                            className={`py-2.5 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ── Floor ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader
                            title="Floor"
                            sectionKey="floor"
                            icon={<Star className="w-3.5 h-3.5" />}
                        />
                        {expandedSections.floor && (
                            <div className="pb-4 flex flex-wrap gap-2">
                                {FLOOR_OPTIONS.map((floor) => {
                                    const isActive = draft.floor === floor;
                                    return (
                                        <button
                                            key={floor}
                                            type="button"
                                            onClick={() => setDraft({ ...draft, floor })}
                                            className={`py-2 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {floor}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ── Payment Plan ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader title="Payment Plan" sectionKey="plan" />
                        {expandedSections.plan && (
                            <div className="pb-4 flex flex-wrap gap-2">
                                {PAYMENT_PLAN_OPTIONS.map((plan) => {
                                    const isActive = draft.paymentPlan === plan.value;
                                    return (
                                        <button
                                            key={plan.value}
                                            type="button"
                                            onClick={() => setDraft({ ...draft, paymentPlan: plan.value })}
                                            className={`py-2 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${isActive
                                                ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                }`}
                                        >
                                            {plan.label}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* ── Bedrooms & Bathrooms ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader title="Bedrooms & Bathrooms" sectionKey="rooms" />
                        {expandedSections.rooms && (
                            <div className="pb-4 space-y-4">
                                <div>
                                    <span className="text-[11px] font-semibold text-slate-500 block mb-2">
                                        Bedrooms
                                    </span>
                                    <div className="grid grid-cols-5 gap-2">
                                        {ROOM_OPTIONS.map((option) => {
                                            const isActive = draft.beds === option;
                                            return (
                                                <button
                                                    key={`bed-${option}`}
                                                    type="button"
                                                    onClick={() => setDraft({ ...draft, beds: option })}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${isActive
                                                        ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                        : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                        }`}
                                                >
                                                    {option}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-[11px] font-semibold text-slate-500 block mb-2">
                                        Bathrooms
                                    </span>
                                    <div className="grid grid-cols-5 gap-2">
                                        {ROOM_OPTIONS.map((option) => {
                                            const isActive = draft.baths === option;
                                            return (
                                                <button
                                                    key={`bath-${option}`}
                                                    type="button"
                                                    onClick={() => setDraft({ ...draft, baths: option })}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${isActive
                                                        ? 'bg-[#042F2C] text-white border-[#042F2C] shadow-md'
                                                        : 'bg-[#F3F7F4] text-slate-700 border-slate-200/60 hover:bg-slate-100'
                                                        }`}
                                                >
                                                    {option}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ── Project Name ── */}
                    <div className="border-b border-slate-100 pb-4">
                        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block py-3 flex items-center gap-1.5">
                            <Landmark className="w-3.5 h-3.5" />
                            Project Name
                        </span>
                        <div className="relative">
                            <Landmark className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={draft.projectName}
                                onChange={(e) => setDraft({ ...draft, projectName: e.target.value })}
                                placeholder="e.g. City Plus, Ajwa..."
                                className="w-full bg-[#F3F7F4] pl-9 pr-3 py-3 rounded-xl text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 border border-slate-200/60"
                            />
                        </div>
                    </div>

                    {/* ── Amenities ── */}
                    <div className="border-b border-slate-100">
                        <SectionHeader title="Amenities" sectionKey="amenities" />
                        {expandedSections.amenities && (
                            <div className="pb-4 grid grid-cols-2 gap-2">
                                {[
                                    { id: 'parking', label: 'Parking' },
                                    { id: 'pool', label: 'Pool' },
                                    { id: 'balcony', label: 'Balcony' },
                                    { id: 'pet_friendly', label: 'Pet Friendly' },
                                    { id: 'gym', label: 'Gym' },
                                    { id: 'air_conditioning', label: 'Air Conditioning' },
                                ].map((item) => {
                                    const isSelected = draft.amenities.includes(item.id);
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => {
                                                const exists = draft.amenities.includes(item.id);
                                                setDraft({
                                                    ...draft,
                                                    amenities: exists
                                                        ? draft.amenities.filter((a) => a !== item.id)
                                                        : [...draft.amenities, item.id],
                                                });
                                            }}
                                            className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all cursor-pointer ${isSelected
                                                ? 'bg-[#EBF3ED] border-emerald-800/40 text-emerald-950'
                                                : 'bg-[#F3F7F4] border-slate-200/60 text-slate-700 hover:bg-slate-100'
                                                }`}
                                        >
                                            <span className="text-xs font-semibold flex-1">{item.label}</span>
                                            {isSelected && <Check className="w-3.5 h-3.5 text-emerald-800 shrink-0" />}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Sticky Bottom Actions */}
                <div className="shrink-0 bg-white border-t border-slate-100 px-5 py-4 flex items-center gap-3">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-3 rounded-2xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all active:scale-95"
                    >
                        Reset All
                    </button>
                    <button
                        type="button"
                        onClick={handleApply}
                        className="flex-1 py-3 rounded-2xl text-xs font-bold text-white bg-[#042F2C] hover:bg-emerald-950 transition-all shadow-md shadow-emerald-950/20 active:scale-95 flex items-center justify-center gap-2"
                    >
                        {/* {activeCount > 0 && (
                            <span className="bg-white/20 px-2 py-0.5 rounded-lg text-[10px]">
                                {activeCount}
                            </span>
                        )} */}
                        Show Results
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterModal;