import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider } from '../common/RoyalMotifs';
import { Shirt } from 'lucide-react';

export const DressCodeSection: React.FC = () => {
  return (
    <section id="dress-code" className="py-16 sm:py-24 px-4 bg-ivory-100 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <Shirt className="w-3.5 h-3.5 text-gold-deep" />
            <span>Attire Inspiration</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            Celebration Dress Code
          </h2>

          <p className="font-hindi text-maroon-800 text-lg sm:text-xl font-medium mt-1">
            पारंपरिक परिधान प्रेरणा
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            These color themes and ethnic styling suggestions are purely for your inspiration to celebrate together in joyful harmony. Please wear what makes you feel comfortable and festive.
          </p>
        </div>

        {/* 3 Event Dress Code Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {weddingConfig.events.map((event) => {
            const { dressCode } = event;
            return (
              <div
                key={`dress-${event.id}`}
                className="rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card hover:shadow-royal p-6 sm:p-7 flex flex-col justify-between text-left transition-all"
              >
                <div>
                  {/* Event Title Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-gold/30">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-maroon-700 font-bold block">
                        {event.date}
                      </span>
                      <h3 className="font-heading text-2xl font-bold text-maroon">
                        {event.title}
                      </h3>
                      <p className="font-hindi text-xs text-maroon-800 font-semibold">
                        {event.titleHindi}
                      </p>
                    </div>
                  </div>

                  {/* Palette Swatches */}
                  <div className="my-5">
                    <span className="text-xs uppercase tracking-wider text-maroon-900 font-bold block mb-2">
                      Suggested Palette: {dressCode.title}
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {dressCode.colors.map((color) => (
                        <div
                          key={color.name}
                          className="flex items-center gap-2 p-2 rounded-xl bg-white border border-gold/30 shadow-2xs"
                        >
                          <span
                            className="w-5 h-5 rounded-full border border-black/15 shadow-inner flex-shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="text-xs font-semibold text-maroon-900 truncate">
                            {color.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Men and Women Attire Suggestions */}
                  <div className="space-y-3 pt-3 border-t border-gold/20">
                    <div className="p-3 rounded-xl bg-gold/10 border border-gold/25">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-maroon-800 flex items-center gap-1.5 mb-1">
                        <span>👔</span>
                        <span>Gentlemen</span>
                      </span>
                      <p className="text-xs text-maroon-900 leading-relaxed font-body">
                        {dressCode.menInspiration}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-gold/10 border border-gold/25">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-maroon-800 flex items-center gap-1.5 mb-1">
                        <span>👗</span>
                        <span>Ladies</span>
                      </span>
                      <p className="text-xs text-maroon-900 leading-relaxed font-body">
                        {dressCode.womenInspiration}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footnote */}
                {dressCode.notes && (
                  <p className="mt-4 pt-3 border-t border-gold/30 text-[11px] text-maroon-700/80 italic font-body">
                    💡 {dressCode.notes}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Gentle Note */}
        <div className="mt-10 p-4 rounded-2xl bg-white/60 border border-gold/30 max-w-xl mx-auto text-center">
          <p className="text-xs text-maroon-800/80 font-body">
            ✨ <strong className="font-semibold text-maroon">Note for our beloved guests:</strong> We want you to feel joyful and comfortable. Feel free to wear your favorite ethnic attire!
          </p>
        </div>
      </div>
    </section>
  );
};
