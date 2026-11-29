import React, { useState } from 'react';
import { GaneshMotif, RoyalDivider, FloralCorner, RoyalMonogram } from '../common/RoyalMotifs';
import { weddingConfig } from '../../config/weddingConfig';
import { useLanguage } from '../../context/LanguageContext';
import { BookOpen, Maximize2, X } from 'lucide-react';

export const OriginalCardViewer: React.FC = () => {
  const { t } = useLanguage();
  const { couple, family, weddingDate, venues } = weddingConfig;
  const [activeTab, setActiveTab] = useState<'cover' | 'inside'>('cover');
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <section id="card-viewer" className="py-16 sm:py-24 px-4 bg-mandala-pattern relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5 text-gold-deep" />
            <span>{t('मूल निमंत्रण पत्र', 'Traditional Invitation Card')}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            {t('हमारा शुभ विवाह निमंत्रण पत्र', 'Traditional Wedding Invitation')}
          </h2>

          <p className="font-hindi text-maroon-800 text-base sm:text-xl font-medium mt-1">
            {t('पारंपरिक मुद्रित कार्ड का डिजिटल स्वरूप', 'Digital Reproduction of the Official Printed Wedding Card')}
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            {t(
              'हमारे पारंपरिक मुद्रित विवाह निमंत्रण पत्र का आदरपूर्वक डिजिटल अवलोकन करें।',
              'Explore the traditional printed wedding card with authentic Vedic shlokas, auspicious blessing verses and family invitations.'
            )}
          </p>
        </div>

        {/* Card View Switcher Tabs: Front Cover vs Inside Page */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <button
            onClick={() => setActiveTab('cover')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border shadow-sm ${
              activeTab === 'cover'
                ? 'bg-maroon text-white border-maroon shadow-md'
                : 'bg-white text-maroon-900 border-gold/40 hover:bg-gold/15'
            }`}
          >
            {t('प्रथम पृष्ठ (Front Cover)', 'Front Cover')}
          </button>

          <button
            onClick={() => setActiveTab('inside')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border shadow-sm ${
              activeTab === 'inside'
                ? 'bg-maroon text-white border-maroon shadow-md'
                : 'bg-white text-maroon-900 border-gold/40 hover:bg-gold/15'
            }`}
          >
            {t('अंतरंग पृष्ठ (Inside Pages)', 'Inside Invitation Details')}
          </button>

          <button
            onClick={() => setIsFullscreen(true)}
            className="p-2.5 rounded-full bg-white text-maroon border border-gold/40 hover:bg-gold/15 transition-all shadow-sm"
            title="Open Fullscreen View"
            aria-label="Open Fullscreen Card View"
          >
            <Maximize2 className="w-4 h-4 text-gold-deep" />
          </button>
        </div>

        {/* Card Display Container */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-4 border-gold p-6 sm:p-10 shadow-2xl overflow-hidden min-h-[500px]">
          <FloralCorner position="top-left" size={60} color="#C5A059" className="absolute top-2 left-2" />
          <FloralCorner position="top-right" size={60} color="#C5A059" className="absolute top-2 right-2" />
          <FloralCorner position="bottom-left" size={60} color="#C5A059" className="absolute bottom-2 left-2" />
          <FloralCorner position="bottom-right" size={60} color="#C5A059" className="absolute bottom-2 right-2" />

          {/* Golden Dashed Inset Border */}
          <div className="absolute inset-3 sm:inset-4 border border-dashed border-gold/60 rounded-2xl pointer-events-none" />

          {/* TAB 1: FRONT COVER */}
          {activeTab === 'cover' && (
            <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-4 py-4 animate-in fade-in duration-300">
              <GaneshMotif size={64} className="text-gold mb-1" />
              <p className="font-hindi text-maroon font-bold text-lg sm:text-2xl tracking-wider">
                ॥ श्री गणेशाय नमः ॥
              </p>

              <div className="my-2 p-3 rounded-2xl bg-gold/15 border border-gold/30 max-w-md">
                <p className="font-hindi text-maroon-900 font-semibold text-xs sm:text-sm">
                  वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।<br />
                  निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
                </p>
              </div>

              <div className="my-3">
                <RoyalMonogram size={88} />
              </div>

              <h3 className="font-hindi text-maroon-700 font-bold text-2xl sm:text-4xl">
                मांगलिक परिणयोत्सव
              </h3>

              <div className="space-y-1">
                <h4 className="font-couple text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
                  {couple.groom.displayName} &amp; {couple.bride.displayName}
                </h4>
                <p className="font-hindi text-gold-dark font-extrabold text-xl sm:text-2xl">
                  {couple.groom.nameHindi} संग {couple.bride.nameHindi}
                </p>
              </div>

              <RoyalDivider variant="ornate" className="my-3 text-gold" />

              <div className="px-5 py-2 rounded-xl bg-gold/20 border border-gold/50 inline-block">
                <p className="font-hindi text-maroon font-bold text-base sm:text-lg">
                  {weddingDate.displayHi}
                </p>
                <p className="font-body text-xs text-maroon-800 font-semibold">
                  {weddingDate.ceremonyTimeHindi}
                </p>
              </div>

              <p className="font-hindi text-xs sm:text-sm text-maroon-800 font-medium pt-2">
                स्थान : वधू निवास (सतडोभ, बेलौरी, पूर्णियाँ)
              </p>

              <p className="font-hindi text-xs text-maroon-700/80">
                आकांक्षी : श्रीमती दया देवी एवं श्री चन्द्रेश्वरी महलदार
              </p>
            </div>
          )}

          {/* TAB 2: INSIDE INVITATION DETAILS */}
          {activeTab === 'inside' && (
            <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-4 py-4 animate-in fade-in duration-300">
              <span className="font-hindi text-maroon font-bold text-base sm:text-xl">
                ॥ श्री गणेशाय नमः ॥
              </span >

              <p className="font-hindi text-gold-dark font-medium text-sm sm:text-base">
                परमपिता परमेश्वर की असीम अनुकम्पा से
              </p>

              {/* Groom Details */}
              <div className="p-3.5 rounded-2xl bg-white/90 border border-gold/40 w-full max-w-lg">
                <span className="font-hindi text-maroon font-bold text-lg sm:text-2xl block">
                  {couple.groom.traditionalTitle}
                </span>
                <span className="font-hindi text-xs sm:text-sm text-maroon-800 block">
                  सुपुत्र : {family.groomSide.parents.motherHindi} एवं {family.groomSide.parents.fatherHindi}
                </span>
                <span className="text-[11px] text-maroon-700 block font-hindi mt-0.5">
                  (निवास : {venues[0].addressHi})
                </span>
              </div>

              <div className="font-script text-2xl text-gold font-normal">संग</div>

              {/* Bride Details */}
              <div className="p-3.5 rounded-2xl bg-white/90 border border-gold/40 w-full max-w-lg">
                <span className="font-hindi text-maroon font-bold text-lg sm:text-2xl block">
                  {couple.bride.traditionalTitle}
                </span>
                <span className="font-hindi text-xs sm:text-sm text-maroon-800 block">
                  सुपुत्री : {family.brideSide.parents.motherHindi} एवं {family.brideSide.parents.fatherHindi}
                </span>
                <span className="text-[11px] text-maroon-700 block font-hindi mt-0.5">
                  (बड़ी माँ: {family.brideSide.elders.badiMaa} • बड़े पापा: {family.brideSide.elders.badePapa})
                </span>
                <span className="text-[11px] text-maroon-700 block font-hindi mt-0.5">
                  (निवास : {venues[1].addressHi})
                </span>
              </div>

              {/* Blessing Text */}
              <p className="font-hindi text-maroon-900 text-xs sm:text-sm max-w-lg leading-relaxed pt-2">
                के पावन परिणयोत्सव की मांगलिक बेला के शुभ अवसर पर पधार कर वर-वधू को आशीर्वाद प्रदान कर हमें अनुगृहीत करें।
              </p>

              {/* Bal Manuhar Poem */}
              <div className="my-2 p-3 rounded-xl bg-gold/15 border border-gold/40 max-w-md">
                <span className="text-[11px] uppercase tracking-wider text-maroon-800 font-bold block mb-1">
                  बाल मनुहार
                </span>
                <p className="font-hindi text-maroon text-xs sm:text-sm font-semibold italic">
                  “{family.groomSide.balManuhar.text}”
                </p>
                <p className="font-hindi text-maroon text-xs sm:text-sm font-semibold italic">
                  “{family.groomSide.balManuhar.subtext}”
                </p>
              </div>

              {/* Extended Family & Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg text-xs font-hindi text-left pt-2 border-t border-gold/30">
                <div className="p-2.5 rounded-lg bg-white/70 border border-gold/20">
                  <span className="font-bold text-maroon block mb-0.5">स्वागताकांक्षी :</span>
                  <p>मामा जी: {family.groomSide.swagatakankshi.mamaJi.join(', ')}</p>
                  <p>जीजा जी: {family.groomSide.swagatakankshi.jijaJi.join(', ')}</p>
                </div>

                <div className="p-2.5 rounded-lg bg-white/70 border border-gold/20">
                  <span className="font-bold text-maroon block mb-0.5">सम्पर्क सूत्र :</span>
                  {family.contacts.map((c, i) => (
                    <p key={i}>📞 {c.displayPhone}</p>
                  ))}
                </div>
              </div>

              <p className="font-hindi text-maroon font-bold text-sm sm:text-base pt-2">
                स्नेह सहित : {family.groomSide.snehSahit}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isFullscreen && (
        <div
          onClick={() => setIsFullscreen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-maroon-900/90 border border-gold/70 text-white hover:text-gold transition-colors"
            aria-label="Close fullscreen view"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-4 border-gold p-6 sm:p-10 shadow-2xl relative text-center"
          >
            <div className="flex justify-center gap-2 mb-4">
              <button
                onClick={() => setActiveTab('cover')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                  activeTab === 'cover' ? 'bg-maroon text-white' : 'bg-gold/20 text-maroon'
                }`}
              >
                Front Cover
              </button>
              <button
                onClick={() => setActiveTab('inside')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                  activeTab === 'inside' ? 'bg-maroon text-white' : 'bg-gold/20 text-maroon'
                }`}
              >
                Inside Details
              </button>
            </div>

            {activeTab === 'cover' ? (
              <div className="space-y-4">
                <GaneshMotif size={64} className="text-gold mx-auto" />
                <h3 className="font-hindi text-2xl font-bold text-maroon">॥ श्री गणेशाय नमः ॥</h3>
                <h2 className="font-couple text-3xl sm:text-4xl font-bold text-maroon">
                  {couple.groom.displayName} &amp; {couple.bride.displayName}
                </h2>
                <p className="font-hindi text-xl text-gold-dark font-bold">
                  {couple.groom.nameHindi} संग {couple.bride.nameHindi}
                </p>
                <p className="font-hindi text-sm text-maroon-900">
                  {weddingDate.displayHi} • {weddingDate.ceremonyTimeHindi}
                </p>
                <p className="font-hindi text-xs text-maroon-800">
                  स्थान : {venues[1].addressHi}
                </p>
              </div>
            ) : (
              <div className="space-y-3 font-hindi text-maroon-900 text-xs sm:text-sm">
                <h3 className="text-lg font-bold text-maroon">मांगलिक परिणयोत्सव</h3>
                <p className="font-bold text-maroon text-base">{couple.groom.traditionalTitle}</p>
                <p>सुपुत्र : {family.groomSide.parents.motherHindi} एवं {family.groomSide.parents.fatherHindi}</p>
                <p className="text-gold font-bold">संग</p>
                <p className="font-bold text-maroon text-base">{couple.bride.traditionalTitle}</p>
                <p>सुपुत्री : {family.brideSide.parents.motherHindi} एवं {family.brideSide.parents.fatherHindi}</p>
                <p>बड़ी माँ: {family.brideSide.elders.badiMaa} • बड़े पापा: {family.brideSide.elders.badePapa}</p>
                <div className="p-3 rounded-xl bg-gold/15 my-2">
                  <p className="font-semibold italic">“{family.groomSide.balManuhar.text}”</p>
                  <p className="font-semibold italic">“{family.groomSide.balManuhar.subtext}”</p>
                </div>
                <p className="font-bold text-maroon">स्नेह सहित : {family.groomSide.snehSahit}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
