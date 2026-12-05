import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Tv, Users, Check, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';

const FIRST_POPUP_IMAGE_URL = "https://res.cloudinary.com/dxjz9ksjg/image/upload/v1794961297/C%EC%95%88_%EC%84%B1%EB%B2%94%EC%A3%84_%EC%9E%AC%EB%B2%94%EB%B0%A9%EC%A7%80%EA%B5%90%EC%9C%A1_%EC%96%91%ED%98%95%EC%9E%90%EB%A3%8C_%EC%A7%80%EC%9B%90%EC%84%BC%ED%84%B0_MHS_2x_qekrbm.png";
const SECOND_POPUP_IMAGE_URL = "https://res.cloudinary.com/dxjz9ksjg/image/upload/v1792067983/%EC%A3%BC%EC%9A%94_%EB%B0%A9%EC%86%A1_%EC%96%B8%EB%A1%A0_%EA%B0%95%EC%A1%B0_%EC%83%81%EB%8B%B4%EC%84%BC%ED%84%B0_%ED%8F%AC%EC%8A%A4%ED%84%B0_e6ln84.png";

const STORAGE_KEY_PROGRAM = 'gumi_landing_popup_program_hide_until';
const STORAGE_KEY_FIRST = 'gumi_landing_popup_hide_until';
const STORAGE_KEY_SECOND = 'gumi_landing_popup_media_hide_until';

type PopupType = 'program' | 'second' | 'first';

interface CourseComparisonCard {
  code: 'A' | 'B' | 'C' | 'S';
  headerLabel: string;
  subtitle: string;
  title: string;
  priceMain: string;
  priceUnit?: string;
  description: string;
  features: string[];
  to: string;
  recommended?: boolean;
  isSpecial?: boolean;
}

const COURSE_CARDS: CourseComparisonCard[] = [
  {
    code: 'A',
    headerLabel: 'COURSE A · BASIC',
    subtitle: '온라인 기초교육 및 실천자료',
    title: '베이직과정',
    priceMain: '200,000',
    priceUnit: '원',
    description: '재범방지교육, 준법정신 강화교육, 반성·성찰 행동변화교육 및 CBT 기반의 기본 실천자료로 구성됩니다.',
    features: [
      '온라인 교육 3종',
      '수료증 및 교육 소감문',
      'CBT 실천계획과 서약자료',
    ],
    to: '/program/a',
  },
  {
    code: 'B',
    headerLabel: 'COURSE B · CORE',
    subtitle: '심리검사 및 전문가 평가',
    title: '코어과정',
    priceMain: '320,000',
    priceUnit: '원',
    description: 'A 온라인 교육과 실천자료에 PAI 성격평가검사(또는 TCI), KISD 검사와 재범 가능성 평가 소견서가 추가됩니다.',
    features: [
      'A 교육 · 작성자료 포함',
      'PAI(또는 TCI) · KISD 심리검사',
      '재범 가능성 평가 소견서',
    ],
    to: '/program/b',
    recommended: true,
  },
  {
    code: 'C',
    headerLabel: 'COURSE C · ADVANCED',
    subtitle: 'Zoom 심화교육 및 평가면담',
    title: '어드밴스드과정',
    priceMain: '500,000',
    priceUnit: '원',
    description: 'B의 교육 · 심리검사 · 평가 소견서에 실시간 Zoom 심화교육과 K-SORAS-G 평가면담이 추가됩니다.',
    features: [
      'B 교육 · 심리검사 포함',
      '실시간 Zoom 심화교육',
      'K-SORAS-G 평가면담',
    ],
    to: '/program/c',
  },
  {
    code: 'S',
    headerLabel: 'COURSE S · SPECIAL CARE',
    subtitle: '대표원장 1:1 맞춤 설계',
    title: '스페셜 케어',
    priceMain: '비용: 상담 후 개별 설계',
    description: 'C 어드밴스드과정 전체를 기본으로, 사건과 심리 상황에 맞춰 필요한 상담 · 검사 · 교육을 더하는 1:1 맞춤 과정입니다.',
    features: [
      'C 과정 전체 포함',
      '대표원장 1:1 개인상담',
      '추가 심리검사 · 가족 상담 · 추가 교육',
      '구성 · 비용 상담 후 안내',
    ],
    to: '/program/s',
    isSpecial: true,
  },
];

export const LandingPopup: React.FC = () => {
  const [activePopup, setActivePopup] = useState<PopupType | null>(null);

  const isSuppressed = (key: string): boolean => {
    try {
      const hideUntil = localStorage.getItem(key);
      if (hideUntil) {
        const expiryTime = parseInt(hideUntil, 10);
        if (!isNaN(expiryTime) && Date.now() < expiryTime) {
          return true;
        }
      }
    } catch {
      // Ignore localStorage read errors
    }
    return false;
  };

  const getEndOfDayTimestamp = () => {
    const now = new Date();
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
      999
    ).getTime();
  };

  useEffect(() => {
    const programSuppressed = isSuppressed(STORAGE_KEY_PROGRAM);
    const secondSuppressed = isSuppressed(STORAGE_KEY_SECOND);
    const firstSuppressed = isSuppressed(STORAGE_KEY_FIRST);

    if (!programSuppressed) {
      setActivePopup('program');
    } else if (!secondSuppressed) {
      setActivePopup('second');
    } else if (!firstSuppressed) {
      setActivePopup('first');
    } else {
      setActivePopup(null);
    }
  }, []);

  const handleCloseProgram = (advanceToNext: boolean = true) => {
    if (advanceToNext) {
      if (!isSuppressed(STORAGE_KEY_SECOND)) {
        setTimeout(() => {
          setActivePopup('second');
        }, 150);
        return;
      }
      if (!isSuppressed(STORAGE_KEY_FIRST)) {
        setTimeout(() => {
          setActivePopup('first');
        }, 150);
        return;
      }
    }
    setActivePopup(null);
  };

  const handleHideTodayProgram = () => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRAM, getEndOfDayTimestamp().toString());
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
    handleCloseProgram(true);
  };

  const handleCloseSecond = (advanceToFirst: boolean = true) => {
    if (advanceToFirst && !isSuppressed(STORAGE_KEY_FIRST)) {
      setTimeout(() => {
        setActivePopup('first');
      }, 150);
    } else {
      setActivePopup(null);
    }
  };

  const handleHideTodaySecond = () => {
    try {
      localStorage.setItem(STORAGE_KEY_SECOND, getEndOfDayTimestamp().toString());
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
    handleCloseSecond(true);
  };

  const handleCloseFirst = () => {
    setActivePopup(null);
  };

  const handleHideTodayFirst = () => {
    try {
      localStorage.setItem(STORAGE_KEY_FIRST, getEndOfDayTimestamp().toString());
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
    setActivePopup(null);
  };

  const handleDismissCurrent = () => {
    if (activePopup === 'program') {
      handleCloseProgram(true);
    } else if (activePopup === 'second') {
      handleCloseSecond(true);
    } else {
      handleCloseFirst();
    }
  };

  const handleHideTodayCurrent = () => {
    if (activePopup === 'program') {
      handleHideTodayProgram();
    } else if (activePopup === 'second') {
      handleHideTodaySecond();
    } else {
      handleHideTodayFirst();
    }
  };

  if (!activePopup) return null;

  const dialogLabel =
    activePopup === 'program'
      ? '성범죄 재범방지교육 A·B·C·S 과정 비교 안내 팝업'
      : activePopup === 'second'
      ? '방송 출연 및 강연 안내 팝업'
      : '상담 안내 팝업';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-[2px] transition-opacity duration-200 animate-fadeIn"
      onClick={handleDismissCurrent}
      role="dialog"
      aria-modal="true"
      aria-label={dialogLabel}
    >
      <div
        key={activePopup}
        className={
          activePopup === 'program'
            ? "relative w-[95vw] max-w-[1060px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[93vh] animate-fadeIn"
            : activePopup === 'first'
            ? "landing-third-popup relative rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fadeIn"
            : "relative w-[89vw] max-w-[541px] bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-700/60 flex flex-col max-h-[89vh] animate-fadeIn"
        }
        style={
          activePopup === 'second'
            ? { maxWidth: 'min(541px, 89vw)' }
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Close Button */}
        <button
          type="button"
          onClick={handleDismissCurrent}
          aria-label="창 닫기"
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-sm transition-all hover:scale-105 shadow-lg cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Scrollable Container if viewport height is limited */}
        <div
          className={
            activePopup === 'first'
              ? "flex-1 overflow-y-auto md:overflow-y-hidden overflow-x-hidden overscroll-contain md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden"
              : "flex-1 overflow-y-auto overflow-x-hidden overscroll-contain"
          }
        >
          {activePopup === 'program' ? (
            <div className="bg-white px-4 pt-9 pb-5 sm:px-6 sm:pt-7 sm:pb-6 lg:px-8 lg:pt-8 lg:pb-7">
              {/* Popup Header */}
              <div className="text-center max-w-[660px] mx-auto mb-5 sm:mb-6 lg:mb-7">
                <h2 className="text-[19px] sm:text-[26px] lg:text-[31px] font-extrabold tracking-[-0.025em] leading-[1.28] text-[#141A17] break-keep">
                  성범죄 · 디지털성범죄 재범방지교육
                  <span className="block text-[#0F8C56] mt-0.5">
                    A · B · C · S 과정 비교
                  </span>
                </h2>
                <p className="mt-2.5 sm:mt-3 text-[12.5px] sm:text-[14px] leading-[1.6] text-[#555F5B] break-keep">
                  온라인 교육과 기본 실천자료부터 전문 심리검사, 전문가 평가와 실시간 심화교육까지 필요한 준비 범위에 따라 선택할 수 있습니다.
                </p>
              </div>

              {/* 4-Column Comparison Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
                {COURSE_CARDS.map((card) => {
                  const topBarClass =
                    card.code === 'A'
                      ? 'bg-[#5B6760] text-white'
                      : card.code === 'B'
                      ? 'bg-[#0E935A] text-white'
                      : card.code === 'C'
                      ? 'bg-[#0F3B28] text-white'
                      : 'bg-[#CEA946] text-[#132219]';

                  const cardWrapperClass =
                    card.code === 'B'
                      ? 'bg-white border-2 border-[#0E935A] shadow-[0_8px_22px_rgba(14,147,90,0.1)]'
                      : card.code === 'S'
                      ? 'bg-[#0A291C] border border-[#243E2D] shadow-[0_10px_24px_rgba(8,29,20,0.22)]'
                      : 'bg-white border border-[#E2E7E4] shadow-[0_6px_18px_rgba(15,23,42,0.06)]';

                  const subtitleClass =
                    card.code === 'A'
                      ? 'text-[#5C6862]'
                      : card.code === 'B'
                      ? 'text-[#0E935A]'
                      : card.code === 'C'
                      ? 'text-[#0F8453]'
                      : 'text-[#D9B85B]';

                  const badgeClass =
                    card.code === 'A'
                      ? 'bg-[#E8F1EC] text-[#167F54]'
                      : card.code === 'B'
                      ? 'bg-[#0E935A] text-white'
                      : card.code === 'C'
                      ? 'bg-[#0F3B28] text-white'
                      : 'bg-[#CEA946] text-[#112318]';

                  return (
                    <Link
                      key={card.code}
                      to={card.to}
                      onClick={() => setActivePopup(null)}
                      className={`group rounded-[14px] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${cardWrapperClass}`}
                    >
                      {/* Card Top Bar */}
                      <div
                        className={`px-4 py-2.5 flex items-center justify-between text-[11px] font-bold tracking-[0.07em] uppercase ${topBarClass}`}
                      >
                        <span>{card.headerLabel}</span>
                        {card.recommended && (
                          <span className="bg-white text-[#0E935A] text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full tracking-normal normal-case leading-tight">
                            추천
                          </span>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="p-4 sm:p-[18px] flex-1 flex flex-col">
                        <p className={`text-[12px] font-semibold tracking-[-0.01em] ${subtitleClass}`}>
                          {card.subtitle}
                        </p>

                        <div className="mt-1.5 flex items-center gap-2.5">
                          <span
                            className={`w-8 h-8 rounded-[8px] font-extrabold text-[17px] flex items-center justify-center shrink-0 ${badgeClass}`}
                          >
                            {card.code}
                          </span>
                          <h3
                            className={`text-[19px] sm:text-[20px] font-extrabold tracking-[-0.025em] leading-tight ${
                              card.isSpecial ? 'text-white' : 'text-[#141A17]'
                            }`}
                          >
                            {card.title}
                          </h3>
                        </div>

                        {/* Price / Fee */}
                        <div className="mt-3 sm:mt-3.5">
                          {card.isSpecial ? (
                            <span className="text-[17.5px] sm:text-[18px] font-extrabold tracking-[-0.02em] text-[#E0BF60]">
                              {card.priceMain}
                            </span>
                          ) : (
                            <div
                              className={`flex items-baseline gap-0.5 ${
                                card.code === 'B' ? 'text-[#0E935A]' : 'text-[#141A17]'
                              }`}
                            >
                              <span className="text-[24px] sm:text-[26px] font-extrabold tracking-[-0.03em] leading-none">
                                {card.priceMain}
                              </span>
                              <span className="text-[14px] font-bold">{card.priceUnit}</span>
                            </div>
                          )}
                        </div>

                        {/* Description */}
                        <p
                          className={`mt-2.5 sm:mt-3 text-[12.5px] leading-[1.58] break-keep ${
                            card.isSpecial ? 'text-[#BFD1C7]' : 'text-[#525D58]'
                          }`}
                        >
                          {card.description}
                        </p>

                        {/* Feature Checklist Box */}
                        <div className="mt-auto pt-3.5 sm:pt-4">
                          <ul
                            className={`rounded-[10px] p-3.5 space-y-2 ${
                              card.isSpecial ? 'bg-[#163B2A]' : 'bg-[#F5F7F6]'
                            }`}
                          >
                            {card.features.map((feat) => (
                              <li
                                key={feat}
                                className={`flex items-start gap-2 text-[12px] sm:text-[12.5px] font-medium leading-[1.45] break-keep ${
                                  card.isSpecial ? 'text-[#E9F1EC]' : 'text-[#28332E]'
                                }`}
                              >
                                <Check
                                  className={`w-3.5 h-3.5 shrink-0 mt-[3px] stroke-[2.8] ${
                                    card.isSpecial
                                      ? 'text-[#DFBC59]'
                                      : card.code === 'B'
                                      ? 'text-[#0E935A]'
                                      : 'text-[#168A57]'
                                  }`}
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : activePopup === 'first' ? (
            <>
              {/* First Popup Image */}
              <Link
                to="/about/experts"
                onClick={() => setActivePopup(null)}
                className="w-full block leading-none cursor-pointer overflow-hidden"
              >
                <img
                  src={FIRST_POPUP_IMAGE_URL}
                  alt="성범죄 가해자 상담 및 재범방지 교육 안내"
                  className="block w-full h-auto md:max-h-[calc(89vh-116px)] md:object-contain select-none"
                  loading="eager"
                />
              </Link>

              {/* Action Button: 상담전문가 페이지 바로가기 */}
              <Link
                to="/about/experts"
                onClick={() => setActivePopup(null)}
                className="w-full py-3 sm:py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-center text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
              >
                <Users className="w-5 h-5 text-emerald-100 shrink-0" />
                <span>상담전문가 페이지 바로가기</span>
                <ArrowRight className="w-5 h-5 text-emerald-100 shrink-0" />
              </Link>
            </>
          ) : (
            <>
              {/* Second Popup: 방송 출연 · 언론 보도 · 강연 안내 */}
              <Link
                to="/media/appearance"
                onClick={() => setActivePopup(null)}
                className="w-full block group relative cursor-pointer overflow-hidden isolate"
              >
                <img
                  src={SECOND_POPUP_IMAGE_URL}
                  alt="주요 방송 언론 보도 및 강연 안내 포스터"
                  className="w-full h-auto block select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="eager"
                />
              </Link>

              {/* Action Button: 방송 출연 · 강연 기록보기 */}
              <Link
                to="/media/appearance"
                onClick={() => setActivePopup(null)}
                className="w-full py-3.5 sm:py-4 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold text-center text-sm sm:text-base flex items-center justify-center gap-2 transition-colors shadow-inner"
              >
                <Tv className="w-5 h-5 text-indigo-100" />
                <span>방송 출연 · 강연 기록보기</span>
                <ArrowRight className="w-5 h-5 text-indigo-100" />
              </Link>
            </>
          )}
        </div>

        {/* Program Popup Bottom CTA Button */}
        {activePopup === 'program' && (
          <Link
            to="/program"
            onClick={() => setActivePopup(null)}
            className="w-full py-3.5 sm:py-4 px-4 bg-[#0D7A4D] hover:bg-[#0A643F] active:bg-[#085334] text-white font-bold text-center text-sm sm:text-base flex items-center justify-center gap-2 transition-colors shrink-0 border-t border-emerald-900/15"
          >
            <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-100 shrink-0" />
            <span>프로그램 및 비용 안내 보기</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-100 shrink-0" />
          </Link>
        )}

        {/* Bottom Bar: 오늘 하루 보지 않기 & 창 닫기 */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-900 text-slate-300 text-xs sm:text-sm border-t border-slate-800 shrink-0">
          <button
            type="button"
            onClick={handleHideTodayCurrent}
            className="hover:text-white transition-colors py-1 px-1 flex items-center gap-1.5 underline-offset-2 hover:underline cursor-pointer"
          >
            오늘 하루 보지 않기
          </button>
          <button
            type="button"
            onClick={handleDismissCurrent}
            className="hover:text-white font-semibold transition-colors py-1.5 px-3 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
          >
            창 닫기
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPopup;
