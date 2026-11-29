import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider, KalashMotif, DiyaMotif, RoyalMonogram } from '../common/RoyalMotifs';
import { useLanguage } from '../../context/LanguageContext';
import { Heart, Users, Phone, MessageCircle } from 'lucide-react';

export const FamilyContact: React.FC = () => {
  const { language, t } = useLanguage();
  const { family, couple } = weddingConfig;

  return (
    <section id="family" className="py-16 sm:py-24 px-4 bg-mandala-pattern relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 text-maroon" />
            <span>{t('पारिवारिक स्नेह एवं आशीर्वाद', 'Family & Blessings')}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            {t('आपकी उपस्थिति ही हमारा सबसे बड़ा उपहार है', 'Your Presence Is Our Greatest Blessing')}
          </h2>

          <p className="font-hindi text-maroon-800 text-base sm:text-xl font-medium mt-1">
            {t('स्नेही स्वजन एवं शुभाशीर्वाद', 'Affectionate Greetings from the Host Families')}
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            {t(
              'बुजुर्गों के पावन आशीर्वाद, माता-पिता के स्नेह एवं समस्त परिवार की ओर से आपका हार्दिक अभिनंदन।',
              'With the sacred blessings of our revered elders, parentage, and the affectionate warmth of the Mahaldar family.'
            )}
          </p>
        </div>

        {/* 2 Family Columns: Groom's Side & Bride's Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
          {/* Groom's Family Column */}
          <div className="rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card p-6 sm:p-8 text-center flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-maroon mx-auto mb-3">
                <Users className="w-6 h-6 text-maroon" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-maroon">
                {language === 'hi' ? family.groomSide.titleHindi : family.groomSide.title}
              </h3>
              <p className="font-hindi text-maroon-800 text-xs sm:text-sm font-semibold">
                कुन्दन कुंज का परिवार (बनमनखी)
              </p>

              <div className="my-4 h-[1px] w-24 bg-gold mx-auto" />

              <div className="space-y-3 text-xs sm:text-sm text-maroon-900 font-body">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-maroon-700 font-bold block mb-1">
                    {t('आकांक्षी (माता-पिता)', 'Parents & Guardians')}
                  </span>
                  <p className="font-bold text-maroon text-base sm:text-lg font-hindi">
                    {family.groomSide.akankshi.mother}
                  </p>
                  <p className="font-bold text-maroon text-base sm:text-lg font-hindi">
                    {family.groomSide.akankshi.father}
                  </p>
                </div>

                <div className="pt-2 border-t border-gold/20">
                  <span className="text-[10px] uppercase tracking-wider text-maroon-700 font-bold block mb-1">
                    {t('स्वागताकांक्षी', 'Welcoming Hosts')}
                  </span>
                  <p className="text-xs text-maroon-900 font-hindi">
                    <strong>मामा जी :</strong> {family.groomSide.swagatakankshi.mamaJi.join(', ')}
                  </p>
                  <p className="text-xs text-maroon-900 font-hindi mt-0.5">
                    <strong>जीजा जी :</strong> {family.groomSide.swagatakankshi.jijaJi.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gold/20 text-xs font-hindi text-gold-dark font-bold">
              स्नेह सहित : {family.groomSide.snehSahit}
            </div>
          </div>

          {/* Bride's Family Column */}
          <div className="rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card p-6 sm:p-8 text-center flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-maroon mx-auto mb-3">
                <Users className="w-6 h-6 text-maroon" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-maroon">
                {language === 'hi' ? family.brideSide.titleHindi : family.brideSide.title}
              </h3>
              <p className="font-hindi text-maroon-800 text-xs sm:text-sm font-semibold">
                कुमारी चंदा का परिवार (बेलौरी, पूर्णियाँ)
              </p>

              <div className="my-4 h-[1px] w-24 bg-gold mx-auto" />

              <div className="space-y-3 text-xs sm:text-sm text-maroon-900 font-body">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-maroon-700 font-bold block mb-1">
                    {t('माता-पिता', 'Parents')}
                  </span>
                  <p className="font-bold text-maroon text-base sm:text-lg font-hindi">
                    {family.brideSide.parents.motherHindi}
                  </p>
                  <p className="font-bold text-maroon text-base sm:text-lg font-hindi">
                    {family.brideSide.parents.fatherHindi}
                  </p>
                </div>

                <div className="pt-2 border-t border-gold/20">
                  <span className="text-[10px] uppercase tracking-wider text-maroon-700 font-bold block mb-1">
                    {t('सम्मानित परिजन', 'Respected Elders')}
                  </span>
                  <p className="text-xs text-maroon-900 font-hindi">
                    <strong>बड़ी माँ :</strong> {family.brideSide.elders.badiMaa}
                  </p>
                  <p className="text-xs text-maroon-900 font-hindi mt-0.5">
                    <strong>बड़े पापा :</strong> {family.brideSide.elders.badePapa}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gold/20 text-xs font-hindi text-gold-dark font-bold">
              {t('वधू पक्ष के समस्त स्नेहीजन', 'Warm regards from Bride’s Family')}
            </div>
          </div>
        </div>

        {/* Bal Manuhar Special Card */}
        <div className="my-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-gold/15 via-gold/25 to-gold/15 border-2 border-gold/60 text-center max-w-2xl mx-auto shadow-md">
          <span className="text-xs uppercase tracking-widest text-maroon font-bold block mb-1">
            🌸 {t('बाल मनुहार', 'Bal Manuhar (Little Ones’ Welcome)')} 🌸
          </span>
          <p className="font-hindi text-maroon font-extrabold text-lg sm:text-2xl mt-1 leading-relaxed">
            “{family.groomSide.balManuhar.text}”
          </p>
          <p className="font-hindi text-maroon-900 font-bold text-base sm:text-xl mt-1 leading-relaxed">
            “{family.groomSide.balManuhar.subtext}”
          </p>
        </div>

        {/* Wedding Contacts & Assistance Section */}
        {family.contactsVisible && (
          <div className="my-8 p-6 sm:p-8 rounded-3xl bg-white/90 border-2 border-gold/60 shadow-royal max-w-3xl mx-auto text-left">
            <h4 className="font-heading text-xl sm:text-2xl font-bold text-maroon text-center mb-1">
              {t('सम्पर्क सूत्र एवं अतिथि सहायता', 'Wedding Assistance & Contact Numbers')}
            </h4>
            <p className="text-xs text-maroon-800/80 text-center mb-6 font-body">
              {t(
                'यात्रा, आवास, बारात या किसी भी मार्गदर्शन हेतु निम्नलिखित नंबरों पर संपर्क करें:',
                'Feel free to contact the host family for travel directions, Baraat assembly, or wedding inquiries:'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {family.contacts.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-gold/10 border border-gold/40 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-maroon-700 font-bold block">
                      {language === 'hi' ? c.labelHindi : c.label}
                    </span>
                    <span className="font-heading text-lg font-bold text-maroon block mt-0.5">
                      {c.displayPhone}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-gold/25">
                    <a
                      href={`tel:${c.phone}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-maroon text-white text-xs font-semibold hover:bg-maroon-800 transition-colors shadow-xs"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t('कॉल करें', 'Call')}</span>
                    </a>

                    <a
                      href={`https://wa.me/${c.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500 transition-colors shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final Auspicious Blessings Card */}
        <div className="mt-12 p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#741B30] via-[#521423] to-[#35131B] text-ivory text-center border-3 border-gold shadow-royal">
          <div className="flex items-center justify-center gap-3 mb-3 text-gold">
            <DiyaMotif size={36} />
            <KalashMotif size={44} />
            <DiyaMotif size={36} />
          </div>

          <h3 className="font-hindi text-gold-shimmer text-xl sm:text-3xl font-bold tracking-wide">
            “आइए, हमारे इस शुभ अवसर को अपने स्नेह और आशीर्वाद से और भी यादगार बनाइए।”
          </h3>

          <RoyalDivider variant="ornate" color="#FFE8A3" className="my-4 text-gold" />

          <p className="font-heading italic text-base sm:text-xl text-ivory/90 max-w-lg mx-auto">
            “With love and warm regards,”
          </p>

          <h4 className="font-couple text-3xl sm:text-4xl text-gold-shimmer font-bold mt-2">
            {couple.groom.displayName} &amp; {couple.bride.displayName}
          </h4>

          <p className="font-hindi text-sm sm:text-base text-rose-soft mt-1">
            {couple.groom.nameHindi} संग {couple.bride.nameHindi}
          </p>

          <p className="font-heading text-sm sm:text-base text-gold-light mt-1 font-semibold">
            {family.groomSide.snehSahit}
          </p>

          <div className="mt-5 flex justify-center">
            <RoyalMonogram size={64} />
          </div>
        </div>
      </div>
    </section>
  );
};
