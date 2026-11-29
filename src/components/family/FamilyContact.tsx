import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider, KalashMotif, DiyaMotif, RoyalMonogram } from '../common/RoyalMotifs';
import { Heart, Users, Phone, MessageCircle } from 'lucide-react';

export const FamilyContact: React.FC = () => {
  const { family, couple } = weddingConfig;

  return (
    <section id="family" className="py-16 sm:py-24 px-4 bg-mandala-pattern relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 text-maroon" />
            <span>Family &amp; Blessings</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            Your Presence Is Our Greatest Blessing
          </h2>

          <p className="font-hindi text-maroon-800 text-lg sm:text-xl font-medium mt-1">
            स्नेही स्वजन एवं आशीर्वाद
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            With the sacred blessings of our revered elders, grandparents and the enduring affection of our families.
          </p>
        </div>

        {/* 2 Family Columns: Groom's Side & Bride's Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10">
          {/* Groom's Family */}
          <div className="rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card p-6 sm:p-8 text-center flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-maroon mx-auto mb-3">
                <Users className="w-6 h-6 text-maroon" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-maroon">
                {family.groomSide.title}
              </h3>
              <p className="font-hindi text-maroon-800 text-sm font-semibold">
                {family.groomSide.titleHindi}
              </p>

              <div className="my-4 h-[1px] w-24 bg-gold mx-auto" />

              <div className="space-y-3 text-xs sm:text-sm text-maroon-900">
                {family.groomSide.elders.map((elder, idx) => (
                  <p key={idx} className="font-hindi italic text-maroon-800 font-medium">
                    {elder}
                  </p>
                ))}

                {family.groomSide.parents.map((parent, idx) => (
                  <p key={idx} className="font-semibold text-maroon text-sm sm:text-base">
                    {parent}
                  </p>
                ))}

                {family.groomSide.welcomeMessage && (
                  <p className="font-body text-maroon-800/80 pt-2 text-xs leading-relaxed italic">
                    “{family.groomSide.welcomeMessage}”
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bride's Family */}
          <div className="rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card p-6 sm:p-8 text-center flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-maroon mx-auto mb-3">
                <Users className="w-6 h-6 text-maroon" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-maroon">
                {family.brideSide.title}
              </h3>
              <p className="font-hindi text-maroon-800 text-sm font-semibold">
                {family.brideSide.titleHindi}
              </p>

              <div className="my-4 h-[1px] w-24 bg-gold mx-auto" />

              <div className="space-y-3 text-xs sm:text-sm text-maroon-900">
                {family.brideSide.elders.map((elder, idx) => (
                  <p key={idx} className="font-hindi italic text-maroon-800 font-medium">
                    {elder}
                  </p>
                ))}

                {family.brideSide.parents.map((parent, idx) => (
                  <p key={idx} className="font-semibold text-maroon text-sm sm:text-base">
                    {parent}
                  </p>
                ))}

                {family.brideSide.welcomeMessage && (
                  <p className="font-body text-maroon-800/80 pt-2 text-xs leading-relaxed italic">
                    “{family.brideSide.welcomeMessage}”
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Wedding Coordinators Helpdesk */}
        <div className="my-8 p-6 rounded-3xl bg-white/80 border-2 border-gold/50 shadow-sm max-w-3xl mx-auto">
          <h4 className="font-heading text-xl font-bold text-maroon text-center mb-1">
            Wedding Coordinators &amp; Guest Assistance
          </h4>
          <p className="text-xs text-maroon-800/70 text-center mb-5 font-body">
            Feel free to reach out for travel directions, accommodations or event inquiries.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {family.coordinators.map((coord, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-gold/10 border border-gold/30 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-maroon-700 font-semibold block">
                    {coord.role}
                  </span>
                  <span className="font-heading text-base font-bold text-maroon block mt-0.5">
                    {coord.name || 'Coordinator Desk'}
                  </span>
                  <span className="text-xs text-maroon-800/70 block mt-0.5">
                    {coord.phone ? coord.phone : 'Contact details will be updated soon'}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-gold/20">
                  {coord.phone ? (
                    <a
                      href={`tel:${coord.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-maroon text-white text-xs font-semibold hover:bg-maroon-800 transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call</span>
                    </a>
                  ) : (
                    <button
                      disabled
                      className="px-2.5 py-1 rounded bg-gray-200 text-gray-500 text-[11px] cursor-not-allowed"
                    >
                      Call (Soon)
                    </button>
                  )}

                  {coord.whatsapp ? (
                    <a
                      href={`https://wa.me/${coord.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500 transition-colors"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Auspicious Blessings Card */}
        <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#741B30] via-[#521423] to-[#35131B] text-ivory text-center border-3 border-gold shadow-royal">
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
            {couple.groom.name} &amp; {couple.bride.name}
          </h4>

          <p className="font-heading text-sm sm:text-base text-rose-soft mt-1">
            And their families
          </p>

          <div className="mt-4 flex justify-center">
            <RoyalMonogram size={64} />
          </div>
        </div>
      </div>
    </section>
  );
};
