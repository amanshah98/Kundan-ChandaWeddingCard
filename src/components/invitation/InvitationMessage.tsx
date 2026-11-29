import React from 'react';
import { GaneshMotif, KalashMotif, DiyaMotif, RoyalDivider, FloralCorner, RoyalMonogram } from '../common/RoyalMotifs';
import { weddingConfig } from '../../config/weddingConfig';
import { Heart } from 'lucide-react';

export const InvitationMessage: React.FC = () => {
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

          <RoyalDivider variant="ornate" className="my-4 text-gold" />

          {/* Hindi Headings */}
          <div className="relative z-10 space-y-2 mb-6">
            <h2 className="font-hindi text-maroon-700 font-bold text-2xl sm:text-4xl tracking-wide">
              स्नेह निमंत्रण
            </h2>
            <p className="font-hindi text-gold-dark font-medium text-lg sm:text-2xl">
              मंगल परिणय
            </p>
            <h3 className="font-hindi text-maroon font-extrabold text-3xl sm:text-5xl tracking-normal py-1">
              कुंदन संग चंदा
            </h3>
          </div>

          {/* Hindi Invitation Text */}
          <div className="relative z-10 max-w-xl mx-auto px-2 py-4 rounded-xl bg-gold/10 border border-gold/30 my-4">
            <p className="font-hindi text-maroon-900 text-base sm:text-xl font-medium leading-relaxed sm:leading-loose">
              ईश्वर की असीम कृपा एवं परिवार के आशीर्वाद से हमारे जीवन के इस शुभ अवसर पर आपकी स्नेहमयी उपस्थिति सादर प्रार्थनीय है।
            </p>
          </div>

          {/* Auspicious Motifs Row */}
          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-10 my-6">
            <DiyaMotif size={40} className="text-gold" />
            <KalashMotif size={48} className="text-gold" />
            <DiyaMotif size={40} className="text-gold" />
          </div>

          <RoyalDivider variant="lotus" className="my-4 text-gold" />

          {/* English Invitation Message */}
          <div className="relative z-10 space-y-3 max-w-xl mx-auto px-2">
            <p className="font-heading italic text-lg sm:text-2xl text-maroon font-semibold">
              With the blessings of our elders and the love of our families,
            </p>
            <p className="font-body text-maroon-900/90 text-sm sm:text-base leading-relaxed">
              We cordially invite you to join us as{' '}
              <strong className="font-couple text-maroon text-base sm:text-lg">
                {weddingConfig.couple.groom.name}
              </strong>{' '}
              and{' '}
              <strong className="font-couple text-maroon text-base sm:text-lg">
                {weddingConfig.couple.bride.name}
              </strong>{' '}
              begin their beautiful journey together. Your presence and blessings will make our celebration truly special.
            </p>
          </div>

          {/* Couple Monogram Crest */}
          <div className="relative z-10 my-6 flex justify-center">
            <RoyalMonogram size={70} />
          </div>

          {/* Closing Warm Message */}
          <div className="relative z-10 mt-6 pt-4 border-t border-gold/40 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-2 text-rose-600 mb-1">
              <Heart className="w-4 h-4 fill-current text-maroon" />
            </div>
            <p className="font-hindi text-maroon font-bold text-lg sm:text-xl tracking-wide">
              “आपकी उपस्थिति ही हमारा सबसे बड़ा उपहार है।”
            </p>
            <p className="font-heading italic text-maroon-700 text-sm sm:text-base mt-1">
              Your presence is the most cherished gift for us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
