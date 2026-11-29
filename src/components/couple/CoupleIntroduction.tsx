import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider, FloralCorner } from '../common/RoyalMotifs';
import { useLanguage } from '../../context/LanguageContext';
import { Heart } from 'lucide-react';

export const CoupleIntroduction: React.FC = () => {
  const { t } = useLanguage();
  const { couple, family } = weddingConfig;

  return (
    <section id="couple" className="py-16 sm:py-24 px-4 bg-ivory-50 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 text-maroon" />
            <span>{t('वर एवं वधू परिचय', 'The Royal Couple')}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            {t('वर एवं वधू का पावन परिचय', 'Introducing Kundan & Chanda')}
          </h2>

          <p className="font-hindi text-maroon-800 text-base sm:text-xl font-medium mt-1">
            {t('दो आत्माओं का पवित्र मिलन', 'Two Hearts, United in Eternal Love')}
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            {t(
              'बड़ों के आशीर्वाद एवं ईश्वर की असीम कृपा से एक नए दांपत्य जीवन की ओर अग्रसर।',
              'Embarking on a beautiful new chapter of life with the loving blessings of their parents and family elders.'
            )}
          </p>
        </div>

        {/* 2 Portrait Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {/* Groom Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card hover:shadow-royal p-6 sm:p-8 text-center flex flex-col justify-between overflow-hidden group">
            <FloralCorner position="top-left" size={48} color="#C5A059" className="absolute top-2 left-2" />
            <FloralCorner position="top-right" size={48} color="#C5A059" className="absolute top-2 right-2" />

            <div>
              {/* Portrait Frame */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full p-2 bg-gradient-to-br from-gold-light via-gold to-gold-dark shadow-royal-gold mb-5">
                <div className="w-full h-full rounded-full overflow-hidden bg-maroon-900 flex items-center justify-center border-4 border-ivory-50 relative">
                  <img
                    src={couple.groom.image}
                    alt={couple.groom.fullName}
                    onError={(e) => {
                      // Fallback to elegant royal groom illustration
                      e.currentTarget.src = "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80";
                    }}
                    className="w-full h-full object-cover object-[center_top] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 to-transparent" />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-maroon text-gold-light text-[10px] font-bold uppercase tracking-widest border border-gold shadow-sm">
                  {t('वर (Groom)', 'Groom')}
                </div>
              </div>

              {/* Title & Names */}
              <span className="font-hindi text-gold-dark font-semibold text-sm sm:text-base block">
                {couple.groom.traditionalTitle}
              </span>
              <h3 className="font-couple text-2xl sm:text-3xl font-bold text-maroon mt-0.5">
                {couple.groom.fullName}
              </h3>

              <div className="my-3 h-[1px] w-20 bg-gold mx-auto" />

              {/* Parentage */}
              <div className="space-y-1 text-xs sm:text-sm text-maroon-900 font-body">
                <p className="font-hindi text-maroon-800 font-medium">
                  {t('सुपुत्र :', 'Son of :')}
                </p>
                <p className="font-bold text-maroon text-sm sm:text-base font-hindi">
                  {family.groomSide.parents.motherHindi}
                </p>
                <p className="font-bold text-maroon text-sm sm:text-base font-hindi">
                  {family.groomSide.parents.fatherHindi}
                </p>
                <p className="text-[11px] text-maroon-700/80 pt-1 italic font-body">
                  {couple.groom.bio}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-gold/30 text-[11px] text-maroon-700 font-medium">
              📍 {t('निवास : बनमनखी, पूर्णियाँ (बिहार)', 'Residence: Banmankhi, Purnea (Bihar)')}
            </div>
          </div>

          {/* Bride Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card hover:shadow-royal p-6 sm:p-8 text-center flex flex-col justify-between overflow-hidden group">
            <FloralCorner position="top-left" size={48} color="#C5A059" className="absolute top-2 left-2" />
            <FloralCorner position="top-right" size={48} color="#C5A059" className="absolute top-2 right-2" />

            <div>
              {/* Portrait Frame */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full p-2 bg-gradient-to-br from-gold-light via-gold to-gold-dark shadow-royal-gold mb-5">
                <div className="w-full h-full rounded-full overflow-hidden bg-maroon-900 flex items-center justify-center border-4 border-ivory-50 relative">
                  <img
                    src={couple.bride.image}
                    alt={couple.bride.fullName}
                    onError={(e) => {
                      // Fallback to elegant royal bride illustration
                      e.currentTarget.src = "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80";
                    }}
                    className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/60 to-transparent" />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-maroon text-gold-light text-[10px] font-bold uppercase tracking-widest border border-gold shadow-sm">
                  {t('वधू (Bride)', 'Bride')}
                </div>
              </div>

              {/* Title & Names */}
              <span className="font-hindi text-gold-dark font-semibold text-sm sm:text-base block">
                {couple.bride.traditionalTitle}
              </span>
              <h3 className="font-couple text-2xl sm:text-3xl font-bold text-maroon mt-0.5">
                {couple.bride.fullName}
              </h3>

              <div className="my-3 h-[1px] w-20 bg-gold mx-auto" />

              {/* Parentage & Family Elders */}
              <div className="space-y-1 text-xs sm:text-sm text-maroon-900 font-body">
                <p className="font-hindi text-maroon-800 font-medium">
                  {t('सुपुत्री :', 'Daughter of :')}
                </p>
                <p className="font-bold text-maroon text-sm sm:text-base font-hindi">
                  {family.brideSide.parents.motherHindi}
                </p>
                <p className="font-bold text-maroon text-sm sm:text-base font-hindi">
                  {family.brideSide.parents.fatherHindi}
                </p>
                <div className="pt-1.5 text-xs text-maroon-800 font-hindi">
                  <p>बड़ी माँ : <strong className="text-maroon">{family.brideSide.elders.badiMaa}</strong></p>
                  <p>बड़े पापा : <strong className="text-maroon">{family.brideSide.elders.badePapa}</strong></p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-gold/30 text-[11px] text-maroon-700 font-medium">
              📍 {t('निवास : सतडोभ, बेलौरी, पूर्णियाँ (बिहार)', 'Residence: Satdobh, Belauri, Purnea (Bihar)')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
