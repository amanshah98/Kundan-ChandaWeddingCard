import React from 'react';
import { GaneshMotif, KalashMotif, DiyaMotif, RoyalDivider, FloralCorner, RoyalMonogram } from '../common/RoyalMotifs';
import { weddingConfig } from '../../config/weddingConfig';
import { useLanguage } from '../../context/LanguageContext';

export const InvitationMessage: React.FC = () => {
  const { language } = useLanguage();
  const { couple, family } = weddingConfig;

  return (
    <section id="invitation-card" className="py-16 sm:py-24 px-4 bg-mandala-pattern relative">
      <div className="max-w-3xl mx-auto">
        {/* Outer Frame with Royal Indian Wedding Border */}
        <div className="relative bg-gradient-to-b from-[#FFFDF9] via-[#FFF9ED] to-[#FFF5E1] rounded-3xl p-6 sm:p-12 border-4 border-gold shadow-royal text-center overflow-hidden">
          {/* Ornate Corner Elements */}
          <FloralCorner position="top-left" size={64} color="#C5A059" className="absolute top-2 left-2" />
          <FloralCorner position="top-right" size={64} color="#C5A059" className="absolute top-2 right-2" />
          <FloralCorner position="bottom-left" size={64} color="#C5A059" className="absolute bottom-2 left-2" />
          <FloralCorner position="bottom-right" size={64} color="#C5A059" className="absolute bottom-2 right-2" />

          {/* Inner Golden Border */}
          <div className="absolute inset-3 sm:inset-4 border border-dashed border-gold/70 rounded-2xl pointer-events-none" />

          {/* Top Auspicious Invocation Header */}
          <div className="relative z-10 flex flex-col items-center justify-center pt-2">
            <GaneshMotif size={56} className="text-gold mb-2" />
            <span className="font-hindi text-maroon font-bold text-lg sm:text-2xl tracking-wider">
              ॥ श्री गणेशाय नमः ॥
            </span>
          </div>

          {/* Sacred Sanskrit Shloka */}
          <div className="relative z-10 my-4 px-4 py-3 rounded-2xl bg-gold/15 border border-gold/40 max-w-lg mx-auto">
            <p className="font-hindi text-maroon-900 font-semibold text-sm sm:text-base leading-relaxed">
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।<br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
            </p>
          </div>

          <RoyalDivider variant="ornate" className="my-4 text-gold" />

          {/* Traditional Invitation Header */}
          <div className="relative z-10 space-y-2 mb-4">
            <p className="font-hindi text-gold-dark font-medium text-base sm:text-xl">
              परमपिता परमेश्वर की असीम अनुकम्पा से
            </p>
            <h2 className="font-hindi text-maroon font-extrabold text-2xl sm:text-4xl tracking-wide py-1">
              मांगलिक परिणयोत्सव
            </h2>
          </div>

          {/* Couple Traditional Titles Card */}
          <div className="relative z-10 max-w-xl mx-auto my-6 p-4 sm:p-6 rounded-2xl bg-white/80 border border-gold/50 shadow-sm space-y-4 text-center">
            {/* Groom */}
            <div className="space-y-1">
              <span className="font-hindi text-maroon font-bold text-xl sm:text-3xl block">
                {couple.groom.traditionalTitle}
              </span>
              <p className="font-hindi text-maroon-800 text-xs sm:text-sm">
                सुपुत्र : {family.groomSide.parents.motherHindi} एवं {family.groomSide.parents.fatherHindi}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 my-2">
              <span className="h-[1px] w-12 bg-gold" />
              <span className="font-script text-2xl text-gold font-normal italic">संग</span>
              <span className="h-[1px] w-12 bg-gold" />
            </div>

            {/* Bride */}
            <div className="space-y-1">
              <span className="font-hindi text-maroon font-bold text-xl sm:text-3xl block">
                {couple.bride.traditionalTitle}
              </span>
              <p className="font-hindi text-maroon-800 text-xs sm:text-sm">
                सुपुत्री : {family.brideSide.parents.motherHindi} एवं {family.brideSide.parents.fatherHindi}
              </p>
              <p className="font-hindi text-maroon-700 text-[11px] sm:text-xs">
                (बड़ी माँ: {family.brideSide.elders.badiMaa} • बड़े पापा: {family.brideSide.elders.badePapa})
              </p>
            </div>
          </div>

          {/* Hindi Invitation Text */}
          <div className="relative z-10 max-w-xl mx-auto px-4 py-3 rounded-xl bg-gold/10 border border-gold/30 my-4">
            <p className="font-hindi text-maroon-900 text-sm sm:text-lg font-medium leading-relaxed sm:leading-loose">
              के पावन परिणयोत्सव की मांगलिक बेला के शुभ अवसर पर पधार कर वर-वधू को आशीर्वाद प्रदान कर हमें अनुगृहीत करें।
            </p>
            <p className="font-hindi text-maroon font-bold text-base sm:text-xl mt-2">
              रविवार, 06 दिसंबर 2026
            </p>
          </div>

          {/* Auspicious Motifs Row */}
          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-10 my-6">
            <DiyaMotif size={40} className="text-gold" />
            <KalashMotif size={48} className="text-gold" />
            <DiyaMotif size={40} className="text-gold" />
          </div>

          <RoyalDivider variant="lotus" className="my-4 text-gold" />

          {/* English Invitation Message (if English mode or bilingual context) */}
          {language === 'en' && (
            <div className="relative z-10 space-y-3 max-w-xl mx-auto px-2">
              <p className="font-heading italic text-lg sm:text-2xl text-maroon font-semibold">
                With the divine grace of Almighty and the blessings of our elders,
              </p>
              <p className="font-body text-maroon-900/90 text-sm sm:text-base leading-relaxed">
                We cordially invite you to grace the auspicious wedding ceremony of{' '}
                <strong className="font-couple text-maroon text-base sm:text-lg">
                  {couple.groom.fullName}
                </strong>{' '}
                with{' '}
                <strong className="font-couple text-maroon text-base sm:text-lg">
                  {couple.bride.fullName}
                </strong>{' '}
                on Sunday, 6 December 2026 at 8:00 PM in Purnea, Bihar.
              </p>
            </div>
          )}

          {/* Couple Monogram Crest */}
          <div className="relative z-10 my-6 flex justify-center">
            <RoyalMonogram size={70} />
          </div>

          {/* Sadar Aamantrit Footer */}
          <div className="relative z-10 mt-6 pt-4 border-t border-gold/40 max-w-md mx-auto">
            <p className="font-hindi text-gold-dark font-semibold text-sm">
              सादर आमंत्रित
            </p>
            <p className="font-hindi text-maroon font-extrabold text-xl sm:text-2xl tracking-wide mt-0.5">
              {family.groomSide.snehSahit}
            </p>
            <p className="font-hindi text-maroon-800 text-xs sm:text-sm italic mt-1">
              “आपकी उपस्थिति ही हमारा सबसे बड़ा उपहार है।”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
