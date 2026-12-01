"use client";
import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import { useTranslations } from "next-intl";
import { PackageDetails } from "@/services/Booking/packageDetails/types";
//Icons
import { ChevronDown, Clock, MapPin, Leaf, Zap, Utensils, Bed, ArrowRight } from "lucide-react";

type ItinerarySectionProps = {
  tour: PackageDetails;
};

const normalizeList = (val?: string[] | string): string[] => {
  if (!val) return [];
  if (Array.isArray(val)) return val.filter((item) => typeof item === "string" && item.trim().length > 0);
  if (typeof val === "string" && val.trim().length > 0) return [val.trim()];
  return [];
};

export default function ItinerarySection({ tour }: ItinerarySectionProps) {
  const t = useTranslations("Booking.Itinerary");
  const [openDay, setOpenDay] = useState<number | null>(1);

  const toggleDay = (dayNum: number) => {
    setOpenDay(openDay === dayNum ? null : dayNum);
  };
  if (!tour.itinerary || tour.itinerary.length === 0) return null;

  return (
    <section id="itinerary" className="mb-10 md:mb-14 px-1">
      <SectionHeading>{t("title")}</SectionHeading>

      <div className="mb-8 flex flex-col gap-4">
        {tour.itinerary.map((day) => {
          const isOpen = openDay === day.day;
          const mealList = normalizeList(day.meals);
          const accommodationList = normalizeList(day.accommodation);
          return (
            <div
              key={day.day}
              className={`flex flex-col overflow-hidden rounded-2xl border transition-colors duration-500 ${
                isOpen ? "border-gold/40 bg-white/5 shadow-xl" : "border-white/10 bg-black/40 hover:border-white/20"
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleDay(day.day)}
                className="relative flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-4 text-left transition-colors sm:gap-4 sm:px-5 md:gap-6 md:px-6 md:py-5"
                aria-expanded={isOpen}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl transition-colors md:h-14 md:w-14 ${
                    isOpen ? "bg-gold text-lanka-black" : "bg-white/10 text-white"
                  }`}
                >
                  <span className="text-tiny font-black uppercase tracking-widest">{t("day")}</span>
                  <span className="mt-0.5 text-body font-black leading-none">{day.day}</span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col pt-0.5">
                  <h3 className="text-body font-bold leading-snug tracking-wide text-white ">{day.title}</h3>

                  <div className="mt-1.5 flex flex-wrap items-start gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/10 px-2.5 py-1 text-caption font-medium tracking-wide text-gold">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span className="whitespace-nowrap">{t("travelTime", { time: day.travelTime })}</span>
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-center pt-1.5 sm:pt-2 self-end">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full bg-gold/10 transition-colors sm:h-9 sm:w-9 ${
                      isOpen ? "bg-gold/20" : ""
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 text-gold transition-transform duration-500 sm:h-5 sm:w-5 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
              </button>

              {/* BUTTERY SMOOTH CSS ACCORDION BODY */}
              <div className={`accordion-content-wrapper ${isOpen ? "is-open" : ""}`}>
                <div className="accordion-content-inner">
                  <div className="border-t border-white/5 p-4 pt-4 sm:p-5 md:p-6">
                    <div className="space-y-4 mb-6 border-b border-white/5 pb-6 pt-4">
                      {/* 1. Route Section */}
                      <div>
                        <h4 className="text-caption font-bold uppercase tracking-[0.25em] text-gold/80 mb-3">
                          {t("routeOverview")}
                        </h4>
                        {/* Mobile: Compact vertical timeline | Desktop: Sleek borderless inline flow */}
                        <div className="flex flex-col gap-2 border-l border-gold/25 pl-3.5 sm:border-l-0 sm:pl-0 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 sm:gap-y-2">
                          {day.route.map((loc: string, idx: number) => (
                            <div key={idx} className="relative flex items-center gap-2.5">
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                  idx === 0 || idx === day.route.length - 1
                                    ? "bg-gold shadow-[0_0_8px_rgba(197,160,89,0.6)]"
                                    : "bg-gold/50"
                                } -left-[17.5px] absolute sm:static`}
                              />
                              <span className="text-body-sm font-medium tracking-wide text-slate-200 leading-snug">
                                {loc}
                              </span>
                              {idx < day.route.length - 1 && (
                                <ArrowRight
                                  className="hidden sm:inline-block h-3.5 w-3.5 shrink-0 text-gold/50"
                                  strokeWidth={2}
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2. Locations Section */}
                      <div className="pt-2">
                        <h4 className="text-caption font-bold uppercase tracking-[0.25em] text-gold/80 mb-2">
                          {t("keyDestinations")}
                        </h4>
                        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-1.5 md:gap-3">
                          {day.locations.map((loc: string, idx: number) => (
                            <span key={idx} className="flex items-center gap-2 text-body-sm font-medium text-slate-300">
                              <MapPin className="h-3.5 w-3.5 text-gold/70 shrink-0" />
                              {loc}
                              {idx < day.locations.length - 1 && (
                                <span className="hidden md:inline text-gold/50 ml-1">•</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h4 className="text-caption font-bold uppercase tracking-[0.25em] text-gold/80 mb-3">
                        {t("dayItinerary")}
                      </h4>
                      <ul className="relative space-y-4 pl-6 before:absolute before:inset-y-2 before:left-1.75 before:w-px before:bg-white/10">
                        {day.details.map((detail: string, idx: number) => (
                          <li
                            key={idx}
                            className="relative text-body-sm font-light leading-relaxed text-slate-300 wrap-break-word"
                          >
                            <span className="absolute -left-5 top-1.5 h-2 w-2 rounded-full bg-gold ring-4 ring-lanka-black" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {day.scenicStops && day.scenicStops.length > 0 && (
                        <div>
                          <h4 className="mb-3 flex items-center gap-2 text-caption font-bold uppercase tracking-widest text-emerald-400">
                            <Leaf className="h-3.5 w-3.5" />
                            {t("scenicStops")}
                          </h4>
                          <ul className="space-y-2">
                            {day.scenicStops.map((stop: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-body-sm text-slate-300">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/50" />
                                {stop}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {day.activities && day.activities.length > 0 && (
                        <div>
                          <h4 className="mb-3 flex items-center gap-2 text-caption font-bold uppercase tracking-widest text-gold">
                            <Zap className="h-3.5 w-3.5 text-gold" /> {t("activities")}
                          </h4>
                          <ul className="space-y-2">
                            {day.activities.map((activity: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-body-sm text-slate-300">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/50" />
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/*  Meals & Accommodation Section (Exact same UI with mapped icons) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-6 border-t border-white/5 mt-6">
                      {/* Meals Section */}
                      {mealList.length > 0 && (
                        <div className="rounded-xl border border-white/5 bg-white/5 p-4 md:p-5 space-y-2.5">
                          <span className="mb-1 block text-tiny font-bold uppercase tracking-widest text-slate-500">
                            {t("mealsIncluded")}
                          </span>
                          {mealList.map((meal, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-body-sm font-bold text-white min-w-0">
                              <Utensils className="mt-0.5 h-4 w-4 text-gold shrink-0" />
                              <span className="leading-relaxed wrap-break-word overflow-hidden">{meal}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {/* Accommodation Section */}
                      {accommodationList.length > 0 && (
                        <div className="rounded-xl border border-white/5 bg-white/5 p-4 md:p-5 space-y-2.5">
                          <span className="mb-1 block text-tiny font-bold uppercase tracking-widest text-slate-500">
                            {t("accommodation")}
                          </span>
                          {accommodationList.map((acc, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-body-sm font-bold text-white min-w-0">
                              <Bed className="mt-0.5 h-4 w-4 text-gold shrink-0" />
                              <span className="leading-relaxed wrap-break-word overflow-hidden">{acc}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
