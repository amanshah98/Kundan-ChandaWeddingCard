import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider } from '../common/RoyalMotifs';
import { useLanguage } from '../../context/LanguageContext';
import { Shirt } from 'lucide-react';

export const DressCodeSection: React.FC = () => {
  const { language, t } = useLanguage();
  const dressCodeEvents = weddingConfig.events.filter((e) => e.dressCode);

  return (
    <section id="dress-code" className="py-16 sm:py-24 px-4 bg-ivory-100 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <Shirt className="w-3.5 h-3.5 text-gold-deep" />
            <span>{t('पारंपरिक परिधान प्रेरणा', 'Attire Inspiration')}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            {t('उत्सव परिधान सुझाव', 'Celebration Dress Themes')}
          </h2>

          <p className="font-hindi text-maroon-800 text-base sm:text-xl font-medium mt-1">
            {t('मांगलिक रंगों का संगम', 'Suggested Color Themes for Memorable Celebrations')}
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            {t(
              'यह परिधान सुझाव आपकी सुविधा एवं उत्सव में एकरूपता के लिए हैं। आप अपनी पसंद का कोई भी सुंदर पारंपरिक परिधान पहन सकते हैं।',
              'These color themes and ethnic styling suggestions are purely for your festive inspiration. Please wear what makes you feel comfortable and joyful.'
            )}
          </p>
        </div>

        {/* Dress Code Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {dressCodeEvents.map((event) => {
            const dressCode = event.dressCode!;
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
                        {language === 'hi' ? event.dateHindi || event.date : event.date}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-maroon">
                        {language === 'hi' ? event.titleHindi : event.title}
                      </h3>
                      <p className="font-hindi text-xs text-maroon-800 font-semibold">
                        {language === 'hi' ? event.title : event.titleHindi}
                      </p>
                    </div>
                  </div>

                  {/* Palette Swatches */}
                  <div className="my-5">
                    <span className="text-xs uppercase tracking-wider text-maroon-900 font-bold block mb-2">
                      {t('सुझावित रंग :', 'Suggested Palette :')} {language === 'hi' ? dressCode.titleHindi || dressCode.title : dressCode.title}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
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
                  <div className="space-y-2.5 pt-3 border-t border-gold/20">
                    <div className="p-3 rounded-xl bg-gold/10 border border-gold/25">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-maroon-800 flex items-center gap-1.5 mb-1">
                        <span>👔</span>
                        <span>{t('पुरुषों के लिए', 'Gentlemen')}</span>
                      </span>
                      <p className="text-xs text-maroon-900 leading-relaxed font-body">
                        {dressCode.menInspiration}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-gold/10 border border-gold/25">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-maroon-800 flex items-center gap-1.5 mb-1">
                        <span>👗</span>
                        <span>{t('महिलाओं के लिए', 'Ladies')}</span>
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
        <div className="mt-10 p-4 rounded-2xl bg-white/70 border border-gold/30 max-w-xl mx-auto text-center">
          <p className="text-xs text-maroon-800/90 font-body">
            ✨ <strong className="font-semibold text-maroon">{t('अतिथियों के लिए विशेष सूचना :', 'Note for our beloved guests:')}</strong> {t('आपका उल्लास एवं स्नेह ही सर्वोपरि है।', 'Your joy and warm presence are what matter most to us.')}
          </p>
        </div>
      </div>
    </section>
  );
};
