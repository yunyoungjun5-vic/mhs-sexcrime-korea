import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';

type CourseTabId = 'dA' | 'dB' | 'dC' | 'dS';

const COURSE_PARAM_TO_TAB: Record<string, CourseTabId> = {
  a: 'dA',
  b: 'dB',
  c: 'dC',
  s: 'dS',
};

const FAQ_ITEMS = [
  {
    q: '성범죄와 디지털성범죄 모두 신청할 수 있나요?',
    a: '네. 본 과정은 성범죄와 불법촬영, 촬영물 관련 범죄 등 디지털성범죄에 관한 재범방지교육을 함께 다룹니다. 구체적인 사건 유형과 필요한 준비 범위에 따라 과정을 선택하시면 됩니다.',
  },
  {
    q: '모든 교육을 온라인으로 진행할 수 있나요?',
    a: '동영상 교육과 작성과제, PAI(또는 TCI) · KISD 검사는 온라인 또는 모바일로 진행하며, C의 온라인 집중교육(Zoom or 전화)과 맞춤 면담은 정해진 시간에 실시간으로 참여합니다. S 과정의 개인상담과 가족 상담은 대면 또는 비대면(실시간 전화 통화나 Zoom) 중에서 선택할 수 있습니다.',
  },
  {
    q: 'A, B, C, S 과정은 무엇이 다른가요?',
    a: 'A는 온라인 교육과 기본 실천자료로 구성됩니다. B에는 PAI(또는 TCI) · KISD 심리검사와 재범 가능성 평가 소견서가 추가되며, C에는 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담이 추가됩니다. S는 C 과정 전체를 기본으로 대표원장 1:1 개인상담, 추가 심리검사, 가족 상담, 추가 교육 등을 사건과 심리 상황에 맞춰 더하는 맞춤 과정이며, 구성과 비용은 상담 후 개별 안내해 드립니다.',
  },
  {
    q: '스페셜 케어 과정은 어떻게 신청하나요?',
    a: '스페셜 케어 과정은 사건과 심리 상황에 따라 개별 설계되므로 전화 상담(0507-1351-5463) 후 진행합니다. 상담을 통해 구성과 항목별 비용을 안내해 드리며, 동의하신 뒤 시작합니다.',
  },
  {
    q: '교육에서는 어떤 내용을 다루나요?',
    a: '사건에 이르게 된 인식과 판단 과정, 동의와 관계의 경계, 성 관련 인지왜곡, 충동 조절, 디지털 매체 이용 행동과 향후 재범방지 실천계획을 점검합니다.',
  },
  {
    q: 'PAI(또는 TCI)와 KISD 검사는 어떻게 진행되나요?',
    a: '검사 안내를 받은 후 온라인 또는 모바일 방식으로 응답합니다. 완료된 검사 결과는 전문가가 교육 참여 내용 및 작성자료와 함께 검토하여 과정별 평가자료 작성에 활용합니다.',
  },
  {
    q: '온라인 집중교육과 K-SORAS-G 기반 맞춤 면담은 무엇인가요?',
    a: 'C 과정에서 온라인 교육과 심리검사를 마친 뒤, 전문가와 일정을 조율하여 Zoom 또는 전화로 실시간 진행합니다. 사건 발생 과정과 고위험 상황, 성 관련 인식과 행동 패턴, 자기통제와 보호요인, 재범방지 실천계획 등을 심층적으로 점검하며, 그 내용은 재범가능성 심층 의견서에 반영됩니다.',
  },
  {
    q: '교육 완료까지 얼마나 걸리나요?',
    a: '온라인 교육과 작성자료는 참여자의 진행 속도에 따라 달라집니다. 심리검사, 전문가 검토와 온라인 집중교육이 포함된 과정은 검사 완료와 일정 조율을 위한 추가 기간이 필요합니다.',
  },
  {
    q: '결과자료를 경찰 · 검찰 · 법원에 제출할 수 있나요?',
    a: '교육 참여와 재범방지 노력을 정리한 참고자료로 활용할 수 있습니다. 실제 제출 여부, 제출 시기와 자료의 평가 방식은 사건 상황 및 제출기관에 따라 달라질 수 있으므로 담당 전문가와 상의하시는 것이 좋습니다.',
  },
  {
    q: '교육과 상담 내용은 외부에 공개되나요?',
    a: '교육과 검사 자료는 교육 운영과 결과자료 작성에 필요한 범위에서만 관리하며, 본인 동의 없이 외부에 제공하지 않습니다. 자세한 내용은 센터의 개인정보처리방침을 확인해 주세요.',
  },
  {
    q: '재범방지교육 이수가 양형에 도움이 되나요?',
    a: '양형은 법이 정한 형의 범위 안에서 결정되며, 그 범위 안에서 반성의 정도와 재범방지를 위한 노력, 피해 회복 여부 등 여러 사정이 함께 고려됩니다. 재범방지교육과 심리상담, 심리검사를 성실히 마친 기록은 진지한 반성과 변화 노력을 객관적으로 보여주는 자료가 될 수 있으며, 같은 범위 안에서도 유리한 정상으로 참작될 수 있습니다. 최종 판단은 법원이 사건 전체를 종합하여 내리지만, 재범방지를 위해 얼마나 진정성 있게 노력했는지에 따라 그 결과는 충분히 달라질 수 있습니다.',
  },
];

const ProgramOverviewPage: React.FC = () => {
  const { course } = useParams<{ course?: string }>();
  const location = useLocation();
  const normalizedCourse = course?.toLowerCase();
  const matchedTab = normalizedCourse ? COURSE_PARAM_TO_TAB[normalizedCourse] : undefined;

  const [activeTab, setActiveTab] = useState<CourseTabId>(matchedTab || 'dA');
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (matchedTab) {
      setActiveTab(matchedTab);
      const timer = window.setTimeout(() => {
        const el = document.getElementById('course-details');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    setActiveTab('dA');
    return undefined;
  }, [matchedTab, location.key]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="program-overview-page">
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="crumb">
            성범죄 재범방지교육·양형자료 지원센터 MHS &nbsp;›&nbsp; 프로그램 및 비용 &nbsp;›&nbsp; 성범죄 · 디지털성범죄 재범방지교육
          </div>
          <h1>
            성범죄 · 디지털성범죄
            <br />
            <em>A · B · C · S</em> 과정 및 신청
          </h1>
          <p>온라인 교육 · 전문 심리검사 · 실시간 온라인 집중교육</p>
          <div className="tags">
            <span>온라인 교육</span>
            <span>PC · 모바일 수강</span>
            <span>과정별 결과자료 제공</span>
            <span>1:1 교육 (대면 또는 실시간 Zoom · 전화)</span>
            <span>1:1 심리상담 (대면 또는 실시간 Zoom · 전화)</span>
            <span>비밀보장</span>
          </div>
        </div>
      </section>

      {/* QUICK */}
      <div className="wrap quick">
        <div className="qbox">
          <div>
            <h3>나에게 필요한 성범죄 재범방지교육은?</h3>
            <p>과정별 차이를 비교하거나, 심리평가와 교육방식을 먼저 확인해 보세요.</p>
          </div>
          <div className="bt">
            <a
              href="#courses"
              onClick={(e) => scrollToSection(e, 'courses')}
              className="btn btn-g"
            >
              A,B,C,S 과정 비교하기 ↓
            </a>
            <a
              href="#assess"
              onClick={(e) => scrollToSection(e, 'assess')}
              className="btn btn-o"
            >
              심리평가 · 교육방식 살펴보기 ↓
            </a>
          </div>
        </div>
      </div>

      {/* INTRO */}
      <section>
        <div className="wrap">
          <div className="eyebrow">Sexual Offense Prevention Education</div>
          <h2 className="h2">
            성범죄 · 디지털성범죄 재범방지교육은
            <br />
            <em>무엇을 점검하는 과정인가요?</em>
          </h2>
          <p className="lead">
            사건에 이르게 된 판단과 행동 과정을 돌아보고, 동의와 경계에 대한 인식, 성 관련 인지왜곡, 충동 조절과 디지털 매체 이용 행동을 구체적으로 점검하는 심리교육 과정입니다.
          </p>
          <p className="lead lead-mt">
            재범방지교육, 준법·책임의식 강화교육, 반성⁠·⁠성찰 행동변화교육을 기본으로 운영하며, 선택 과정에 따라{' '}
            <b>PAI(또는 TCI) · KISD 심리검사, 재범 가능성 평가 소견서, 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담</b>을 제공합니다.
          </p>
          <div className="notebar">
            본 교육은 사건에 대한 법률적 판단이나 공식 감정평가를 대신하지 않습니다. 교육방식과 제공자료는 선택 과정에 따라 달라질 수 있습니다.
          </div>
        </div>
      </section>

      {/* STANDARD */}
      <section className="bg">
        <div className="wrap">
          <div className="eyebrow">Professional Education System</div>
          <h2 className="h2">
            성범죄 재범방지교육·양형자료 지원센터 MHS
            <br />
            <em>교육 운영 기준</em>
          </h2>
          <p className="lead">
            단순한 영상 수강에 그치지 않고, 교육 참여 내용과 심리검사, 작성 자료를 바탕으로 재범 위험요인과 행동변화 계획을 단계적으로 점검합니다.
          </p>
          <div className="sgrid">
            <div className="card hv sc">
              <span className="no">01</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
                </svg>
              </div>
              <h4>범죄심리 전문가 직접 운영</h4>
              <p>25년 이상 범죄심리 상담 경력의 전문가가 교육 참여 내용과 검사, 작성 자료를 직접 검토합니다.</p>
            </div>
            <div className="card hv sc">
              <span className="no">02</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="13" rx="2" />
                  <path d="M8 21h8M12 17v4M10 8.5l4 2-4 2z" />
                </svg>
              </div>
              <h4>온라인 심리교육 3종</h4>
              <p>성범죄 재범방지교육, 준법·책임의식 강화교육, 반성⁠·⁠성찰 행동변화교육을 온라인으로 이수합니다.</p>
            </div>
            <div className="card hv sc">
              <span className="no">03</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3 8-8" />
                  <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
                </svg>
              </div>
              <h4>CBT(인지행동치료) 기반 행동변화 계획</h4>
              <p>CBT(Cognitive Behavioral Therapy, 인지행동치료) 기반 작성 자료로 사건 관련 인식, 위험 상황과 재범방지 실천계획을 구체화합니다.</p>
            </div>
            <div className="card hv sc">
              <span className="no">04</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6l-1 4h-4z" />
                  <path d="M6 7h12l-1 14H7z" />
                  <path d="M10 12h4M10 16h4" />
                </svg>
              </div>
              <h4>PAI(또는 TCI) · KISD 전문 심리검사</h4>
              <p>B 이상 과정에서는 PAI(또는 TCI) 성격 · 기질 검사와 KISD 성일탈검사로 심리적 특성과 위험요인을 점검합니다.</p>
            </div>
            <div className="card hv sc">
              <span className="no">05</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                  <path d="M16 10l6-3v10l-6-3z" />
                </svg>
              </div>
              <h4>온라인 집중교육과 맞춤 면담</h4>
              <p>C 과정에서는 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G(한국 성범죄자 위험성 평가척도) 기반 맞춤 면담을 진행합니다.</p>
            </div>
            <div className="card hv sc">
              <span className="no">06</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6M8 13h8M8 17h5" />
                </svg>
              </div>
              <h4>과정별 결과자료 제공</h4>
              <p>교육 완료 후 수료증, CBT(인지행동치료) 자기점검지, 재범방지 행동변화 계획서와 과정별 심리검사 · 평가자료를 제공합니다.</p>
            </div>
          </div>
          <div className="notebar notebar-full">
            심리검사, 맞춤 면담과 소견서 · 의견서는 선택한 과정에 따라 포함 여부가 달라집니다.
          </div>
        </div>
      </section>

      {/* ASSESS */}
      <section id="assess">
        <div className="wrap">
          <div className="eyebrow">Professional Assessment</div>
          <h2 className="h2">
            심리검사로 끝나지 않습니다.
            <br />
            <em>평가 결과를 행동변화 계획으로 연결합니다.</em>
          </h2>
          <p className="lead">
            PAI(또는 TCI) · KISD 심리검사와 K-SORAS-G 기반 맞춤 면담을 과정에 따라 실시하고, 전문가가 결과와 교육 참여 자료를 종합적으로 검토합니다.{' '}
            <b>무엇을 점검하고, 무엇을 개선해야 하는지 구체화하는 과정</b>입니다.
          </p>
          <div className="chips">
            <span>객관적 심리검사</span>
            <span>전문가 검토</span>
            <span>개인별 실천과제</span>
          </div>
          <div className="agroup">
            <div className="g1">
              <b>심리검사</b>
              <span>객관적 검사 도구로 심리적 특성 측정</span>
            </div>
            <div className="g2">
              <b>맞춤 면담</b>
              <span>전문가 면담으로 위험요인 검토</span>
            </div>
          </div>
          <div className="agrid">
            <div className="card ac c1">
              <div className="top">
                <span>검사 01-1</span>
                <b>코스 B · 코스 C 시행</b>
                <em className="alt">PAI · TCI 중 택일</em>
              </div>
              <div className="bd">
                <div className="nm">PAI</div>
                <div className="ko">성격평가검사</div>
                <h4>
                  심리적 특성과
                  <br />
                  자기조절 특성 점검
                </h4>
                <p>정서 · 성격 · 대인관계 및 충동 조절과 관련된 심리적 특성을 살펴보고, 교육 과정에서 중점적으로 다룰 부분을 검토합니다.</p>
                <div className="use">
                  <small>교육에서는 이렇게 활용</small>
                  <span>자기인식 및 자기통제 과제의 참고자료</span>
                </div>
              </div>
            </div>
            <div className="card ac c1">
              <div className="top">
                <span>검사 01-2</span>
                <b>코스 B · 코스 C 시행</b>
                <em className="alt">PAI · TCI 중 택일</em>
              </div>
              <div className="bd">
                <div className="nm">TCI</div>
                <div className="ko">기질 및 성격검사 (Temperament and Character Inventory)</div>
                <h4>
                  타고난 기질과
                  <br />
                  성격 성숙도 점검
                </h4>
                <p>자극추구 · 위험회피 등 타고난 기질과 자율성 · 연대감 등 성격 특성을 살펴보고, 충동성과 자기조절 능력을 함께 검토합니다. 과정에 따라 PAI 대신 실시할 수 있습니다.</p>
                <div className="use">
                  <small>교육에서는 이렇게 활용</small>
                  <span>충동 조절 및 행동변화 과제의 참고자료</span>
                </div>
              </div>
            </div>
            <div className="card ac c2">
              <div className="top">
                <span>검사 02</span>
                <b>코스 B · 코스 C 시행</b>
              </div>
              <div className="bd">
                <div className="nm">KISD</div>
                <div className="ko">성일탈검사</div>
                <h4>
                  성 관련 인식과
                  <br />
                  심리적 특성 점검
                </h4>
                <p>성 관련 심리적 특성을 살펴보고, 사건과 관련된 인식 및 판단 과정을 상담과 교육자료를 통해 함께 검토합니다.</p>
                <div className="use">
                  <small>교육에서는 이렇게 활용</small>
                  <span>인지왜곡 점검과 적응적 판단 훈련에 연계</span>
                </div>
              </div>
            </div>
            <div className="card ac c3">
              <div className="top">
                <span>맞춤 면담</span>
                <b>코스 C 시행</b>
              </div>
              <div className="bd">
                <div className="nm">K-SORAS-G</div>
                <div className="ko">한국 성범죄자 위험성 평가척도 (Korean Sex Offender Risk Assessment Scale) 기반 맞춤 면담</div>
                <h4>
                  재범 관련 위험요인을
                  <br />
                  구조적으로 검토
                </h4>
                <p>Zoom 또는 전화로 진행하는 맞춤 면담을 통해 재범 관련 위험요인을 살펴보고, 면담 결과를 다른 교육 · 평가자료와 함께 종합적으로 검토합니다.</p>
                <div className="use">
                  <small>C 과정에서는 이렇게 활용</small>
                  <span>위험 상황 대처 및 재범방지 계획의 참고자료</span>
                </div>
              </div>
            </div>
          </div>
          <div className="purpose">
            <div className="hd">
              <h4>
                평가의 목적은 <em>실제 행동변화</em>에 있습니다.
              </h4>
              <small>ASSESSMENT → EDUCATION</small>
            </div>
            <div className="pflow">
              <div>
                <b>01 / ASSESS</b>
                <strong>심리평가</strong>
                <span>심리검사 및 과정별 면담</span>
              </div>
              <div>
                <b>02 / ANALYZE</b>
                <strong>위험요인 이해</strong>
                <span>사고 · 감정 · 행동 특성 검토</span>
              </div>
              <div>
                <b>03 / PLAN</b>
                <strong>변화 과제 설계</strong>
                <span>인지왜곡 · 자기통제 개선 목표</span>
              </div>
              <div>
                <b>04 / DOCUMENT</b>
                <strong>교육과정 자료화</strong>
                <span>실천계획 및 과정별 결과자료 정리</span>
              </div>
            </div>
          </div>
          <div className="arow">
            <p>
              * PAI(또는 TCI) · KISD는 B~C, K-SORAS-G 기반 맞춤 면담은 C에 포함됩니다. 검사는 서로 다른 목적의 도구이며, 단일 검사만으로 재범 여부를 확정하지 않습니다. 센터의 자료는 공공기관의 공식 평가나 법률적 판단을 대신하지 않습니다.
            </p>
            <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')} className="btn btn-g">
              <span className="arr">A,B,C,S 과정 비교하기 </span>
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="dark">
        <div className="wrap">
          <div className="eyebrow">Education Process</div>
          <h2 className="h2">
            성범죄 · 디지털성범죄 재범방지교육은
            <br />
            <em>어떻게 진행되나요?</em>
          </h2>
          <p className="lead">과정 선택과 온라인 교육부터 심리검사, 집중교육 · 맞춤 면담과 결과자료 제공까지 단계별로 진행합니다.</p>
          <div className="steps">
            <div className="st">
              <span className="n">01</span>
              <small>COURSE SELECTION</small>
              <h5>과정 확인 및 신청</h5>
              <p>필요한 교육과 평가 범위를 확인한 후 A부터 C 중 적절한 과정을 선택합니다.</p>
            </div>
            <div className="st">
              <span className="n">02</span>
              <small>ONLINE EDUCATION</small>
              <h5>온라인 교육 및 작성과제</h5>
              <p>온라인 교육 3종을 수강하고 소감문, 반성⁠·⁠성찰 문답자료와 CBT 자기점검지 · 행동변화 계획서를 작성합니다.</p>
            </div>
            <div className="st">
              <span className="n">03</span>
              <small>PSYCHOLOGICAL TEST</small>
              <h5>전문 심리검사</h5>
              <p>B와 C 과정은 안내에 따라 PAI 성격평가검사(또는 TCI)와 KISD 검사를 실시합니다.</p>
            </div>
            <div className="st">
              <span className="n">04</span>
              <small>ADVANCED INTERVIEW</small>
              <h5>온라인 집중교육 · 맞춤 면담</h5>
              <p>C 과정은 일정을 조율하여 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담을 진행합니다.</p>
            </div>
            <div className="st">
              <span className="n">05</span>
              <small>COMPLETION</small>
              <h5>검토 및 결과자료 제공</h5>
              <p>완료된 교육 · 과제 · 검사와 면담 내용을 확인한 후 과정별 수료자료와 평가자료를 제공합니다.</p>
            </div>
          </div>
          <p className="foot foot-dark">심리검사는 B~C, 실시간 집중교육과 맞춤 면담은 C 과정의 구성에 따라 진행됩니다.</p>
        </div>
      </section>

      {/* MATERIALS VISUAL */}
      <section>
        <div className="wrap">
          <div className="eyebrow">Education Materials</div>
          <h2 className="h2">
            교육의 과정과 변화 노력,
            <br />
            <em>어떤 자료로 남을까요?</em>
          </h2>
          <p className="lead">성범죄 · 디지털성범죄 재범방지교육의 수료자료부터 전문 평가자료, 집중교육 참여 기록까지 체계적으로 정리합니다.</p>
          <div className="mgrid">
            <div className="card hv mv">
              <div className="img">
                <div className="paper" />
                <div className="paper" />
                <div className="paper" />
              </div>
              <div className="tx">
                <small>01 / 03</small>
                <h5>교육 수료자료</h5>
                <p>성범죄 재범방지 · 준법·책임의식 · 반성⁠·⁠성찰 행동변화교육 수료자료</p>
              </div>
            </div>
            <div className="card hv mv">
              <div className="img">
                <div className="paper" />
                <div className="paper" />
                <div className="paper" />
              </div>
              <div className="tx">
                <small>02 / 03</small>
                <h5>전문 평가 · 실천자료</h5>
                <p>평가 소견서 · 심층 의견서 · CBT 행동변화 계획서 · 서약 및 사후지원 자료</p>
              </div>
            </div>
            <div className="card hv mv">
              <div className="img">
                <div className="paper" />
                <div className="paper" />
                <div className="paper" />
              </div>
              <div className="tx">
                <small>03 / 03</small>
                <h5>집중교육 · 맞춤 면담 자료</h5>
                <p>성범죄 재범방지 집중교육 수료증과 K-SORAS-G 기반 맞춤 면담 자료</p>
              </div>
            </div>
          </div>
          <div className="materials-cta">
            <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')} className="btn btn-g">
              <span className="arr">A,B,C,S 교육과정 비교하기 </span>
            </a>
          </div>
          <p className="foot">* 이미지는 교육자료 구성의 이해를 돕기 위한 예시입니다. 실제 제공자료는 선택한 과정에 따라 다릅니다.</p>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses">
        <div className="wrap">
          <div className="eyebrow">Course Comparison</div>
          <h2 className="h2">
            성범죄 · 디지털성범죄 재범방지교육
            <br />
            <em>A · B · C · S 과정 비교</em>
          </h2>
          <p className="lead">
            온라인 교육과 기본 실천자료부터 전문 심리검사, 전문가 평가와 실시간 집중교육까지 필요한 준비 범위에 따라 선택할 수 있습니다.
          </p>
          <div className="cgrid">
            <Link to="/program/a" className="card hv cc n1">
              <div className="top">COURSE A · BASIC</div>
              <div className="bd">
                <span className="cat">온라인 기초교육 및 실천자료</span>
                <h3>
                  <b className="lt">A</b>베이직과정
                </h3>
                <div className="pr">
                  200,000<small>원</small>
                </div>
                <p className="ds">재범방지교육, 준법·책임의식 강화교육, 반성⁠·⁠성찰 행동변화교육 및 CBT 기반의 기본 실천자료로 구성됩니다.</p>
                <ul>
                  <li>온라인 교육 3종</li>
                  <li>수료증 및 교육 소감문</li>
                  <li>CBT 자기점검지 · 행동변화 계획서</li>
                </ul>
                <span className="lk">상세내용 확인 및 신청하기</span>
              </div>
            </Link>
            <Link to="/program/b" className="card hv cc n2">
              <div className="top">COURSE B · CORE</div>
              <span className="rib">추천</span>
              <div className="bd">
                <span className="cat">심리검사 및 전문가 평가</span>
                <h3>
                  <b className="lt">B</b>코어과정
                </h3>
                <div className="pr">
                  320,000<small>원</small>
                </div>
                <p className="ds">A 온라인 교육과 실천자료에 PAI 성격평가검사(또는 TCI), KISD 검사와 재범 가능성 평가 소견서가 추가됩니다.</p>
                <ul>
                  <li>A 교육 · 작성자료 포함</li>
                  <li>PAI(또는 TCI) · KISD 심리검사</li>
                  <li>재범 가능성 평가 소견서</li>
                </ul>
                <span className="lk">상세내용 확인 및 신청하기</span>
              </div>
            </Link>
            <Link to="/program/c" className="card hv cc n3">
              <div className="top">COURSE C · ADVANCED</div>
              <div className="bd">
                <span className="cat">온라인 집중교육 및 맞춤 면담</span>
                <h3>
                  <b className="lt">C</b>어드밴스드과정
                </h3>
                <div className="pr">
                  500,000<small>원</small>
                </div>
                <p className="ds">B의 교육 · 심리검사 · 평가 소견서에 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담이 추가됩니다.</p>
                <ul>
                  <li>B 교육 · 심리검사 포함</li>
                  <li>실시간 온라인 집중교육 (Zoom or 전화)</li>
                  <li>K-SORAS-G 기반 맞춤 면담</li>
                  <li>재범가능성 심층 의견서</li>
                </ul>
                <span className="lk">상세내용 확인 및 신청하기</span>
              </div>
            </Link>
            <Link to="/program/s" className="card hv cc sp">
              <div className="top">COURSE S · SPECIAL CARE</div>
              <div className="bd">
                <span className="cat">대표원장 1:1 맞춤 설계</span>
                <h3>
                  <b className="lt">S</b>스페셜 케어
                </h3>
                <div className="pr pr-consult">비용: 상담 후 개별 설계</div>
                <p className="ds">
                  C 어드밴스드과정 전체를 기본으로, 사건과 심리 상황에 맞춰 필요한 상담 · 검사 · 교육을 더하는 1:1 맞춤 과정입니다.
                </p>
                <ul>
                  <li>C 과정 전체 포함</li>
                  <li>대표원장 1:1 개인상담</li>
                  <li>추가 심리검사 · 가족 상담 · 추가 교육</li>
                  <li>구성 · 비용 상담 후 안내</li>
                </ul>
                <span className="lk">상세내용 확인 및 상담신청</span>
              </div>
            </Link>
          </div>
          <p className="foot">과정 선택은 사건명이나 혐의만으로 결정되지 않으며, 현재 진행 단계와 필요한 준비자료를 함께 확인해야 합니다.</p>
        </div>
      </section>

      {/* DETAIL TABS */}
      <section className="detail" id="course-details">
        <div className="wrap">
          <div className="dbox">
            <div className="eyebrow">Course Details</div>
            <h2 className="h2">
              교육과정의
              <br />
              <em>상세 내용을 확인하세요</em>
            </h2>
            <p className="lead">과정을 선택하면 구체적인 진행 절차와 수료 후 제공되는 자료를 확인할 수 있습니다.</p>
            <div className="tabbar">
              <button
                type="button"
                className={activeTab === 'dA' ? 'on' : ''}
                onClick={() => setActiveTab('dA')}
              >
                <b>A</b>
                <span>
                  베이직과정<small>200,000원</small>
                </span>
              </button>
              <button
                type="button"
                className={activeTab === 'dB' ? 'on' : ''}
                onClick={() => setActiveTab('dB')}
              >
                <b>B</b>
                <span>
                  코어과정<small>320,000원</small>
                </span>
              </button>
              <button
                type="button"
                className={activeTab === 'dC' ? 'on' : ''}
                onClick={() => setActiveTab('dC')}
              >
                <b>C</b>
                <span>
                  어드밴스드과정<small>500,000원</small>
                </span>
              </button>
              <button
                type="button"
                className={`s ${activeTab === 'dS' ? 'on' : ''}`}
                onClick={() => setActiveTab('dS')}
              >
                <b>S</b>
                <span>
                  스페셜 케어<small>비용: 상담 후 개별 설계</small>
                </span>
              </button>
            </div>

            <div className={`tp ${activeTab === 'dA' ? 'on' : ''}`} id="dA">
              <div className="tmain">
                <div className="thd">
                  <div className="tl1">
                    <span className="big">A</span>
                    <div>
                      <small>COURSE A · BASIC</small>
                      <h4>성범죄 A 베이직과정</h4>
                    </div>
                  </div>
                  <div className="p">200,000원</div>
                </div>
                <div className="tsum">
                  <div className="y">
                    <small>온라인 교육</small>
                    <b>3종</b>
                  </div>
                  <div className="n">
                    <small>심리검사</small>
                    <b>—</b>
                  </div>
                  <div className="n">
                    <small>평가 소견서</small>
                    <b>—</b>
                  </div>
                  <div className="n">
                    <small>온라인 집중교육</small>
                    <b>—</b>
                  </div>
                </div>
                <div className="tbd">
                  <p className="tdesc">온라인 교육 3종과 CBT 기반 실천자료로 재범방지교육의 기본을 이수합니다.</p>
                  <h5>
                    수료 후 준비 자료 <span>12종</span>
                  </h5>
                  <div className="chk">
                    <div>성범죄 재범방지교육 수료증</div>
                    <div>준법·책임의식 강화교육 수료증</div>
                    <div>반성⁠·⁠성찰 행동변화교육 수료증</div>
                    <div>성범죄 재범방지교육 소감문</div>
                    <div>준법·책임의식 강화교육 이수 소감문</div>
                    <div>인지행동치료(CBT) 기본 자기점검지</div>
                    <div>인지행동치료(CBT) 기반 재범방지 행동변화 계획서</div>
                    <div>반성⁠·⁠성찰 행동변화교육 문답자료</div>
                    <div>성범죄 영구단절 확약서</div>
                    <div>준법생활 실천 서약서</div>
                    <div>단주 이행 서약서 (필요시 제공)</div>
                    <div>재범방지 사후지원 참여 동의서</div>
                  </div>
                  <div className="tnote">과정별 결과자료는 교육 참여와 재범방지 노력을 정리하여 제출용 참고자료로 활용할 수 있도록 제공합니다.</div>
                  <div className="tbtn">
                    <a href="tel:050713515463" className="btn btn-g">
                      <span className="arr">이 과정 신청하기 0507-1351-5463 </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="tside">
                <h5>진행 절차 안내</h5>
                <p className="tsd">총 5단계로 진행됩니다.</p>
                <ul className="tl">
                  <li>
                    <b>01</b>
                    <div>
                      <small>STEP 01</small>
                      <span>회원가입 및 교육신청</span>
                    </div>
                  </li>
                  <li>
                    <b>02</b>
                    <div>
                      <small>STEP 02</small>
                      <span>온라인 수강</span>
                      <em>성범죄 · 준법 · 반성⁠·⁠성찰</em>
                    </div>
                  </li>
                  <li>
                    <b>03</b>
                    <div>
                      <small>STEP 03</small>
                      <span>수료증 발급신청 및 문답 작성</span>
                    </div>
                  </li>
                  <li>
                    <b>04</b>
                    <div>
                      <small>STEP 04</small>
                      <span>카톡채널 자료 제출</span>
                    </div>
                  </li>
                  <li className="last">
                    <b>05</b>
                    <div>
                      <small>STEP 05</small>
                      <span>교육 종료 및 자료 발급</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`tp ${activeTab === 'dB' ? 'on' : ''}`} id="dB">
              <div className="tmain">
                <div className="thd">
                  <div className="tl1">
                    <span className="big">B</span>
                    <div>
                      <small>COURSE B · CORE</small>
                      <h4>성범죄 B 코어과정</h4>
                    </div>
                  </div>
                  <div className="p">320,000원</div>
                </div>
                <div className="tsum">
                  <div className="y">
                    <small>온라인 교육</small>
                    <b>3종</b>
                  </div>
                  <div className="y">
                    <small>심리검사</small>
                    <b>PAI(또는 TCI) · KISD</b>
                  </div>
                  <div className="y">
                    <small>평가 소견서</small>
                    <b>포함</b>
                  </div>
                  <div className="n">
                    <small>온라인 집중교육</small>
                    <b>—</b>
                  </div>
                </div>
                <div className="tbd">
                  <p className="tdesc">A 과정에 PAI(또는 TCI) · KISD 온라인 심리검사와 재범가능성 평가 소견서가 더해집니다.</p>
                  <h5>
                    수료 후 준비 자료 <span>15종</span>
                  </h5>
                  <div className="chk">
                    <div>성범죄 재범방지교육 수료증</div>
                    <div>준법·책임의식 강화교육 수료증</div>
                    <div>반성⁠·⁠성찰 행동변화교육 수료증</div>
                    <div>성범죄 재범방지교육 소감문</div>
                    <div>준법·책임의식 강화교육 이수 소감문</div>
                    <div>인지행동치료(CBT) 기본 자기점검지</div>
                    <div>인지행동치료(CBT) 기반 재범방지 행동변화 계획서</div>
                    <div>반성⁠·⁠성찰 행동변화교육 문답자료</div>
                    <div>성범죄 영구단절 확약서</div>
                    <div>준법생활 실천 서약서</div>
                    <div>단주 이행 서약서 (필요시 제공)</div>
                    <div>재범방지 사후지원 참여 동의서</div>
                    <div className="add" data-tag="B 추가">
                      PAI 성격평가검사(또는 TCI) 결과자료
                    </div>
                    <div className="add" data-tag="B 추가">
                      KISD 검사 결과자료
                    </div>
                    <div className="add" data-tag="B 추가">
                      재범가능성 평가 소견서
                    </div>
                  </div>
                  <div className="tnote">과정별 결과자료는 교육 참여와 재범방지 노력을 정리하여 제출용 참고자료로 활용할 수 있도록 제공합니다.</div>
                  <div className="tbtn">
                    <a href="tel:050713515463" className="btn btn-g">
                      <span className="arr">이 과정 신청하기 0507-1351-5463 </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="tside">
                <h5>진행 절차 안내</h5>
                <p className="tsd">총 6단계로 진행됩니다.</p>
                <ul className="tl">
                  <li>
                    <b>01</b>
                    <div>
                      <small>STEP 01</small>
                      <span>회원가입 및 교육신청</span>
                    </div>
                  </li>
                  <li>
                    <b>02</b>
                    <div>
                      <small>STEP 02</small>
                      <span>온라인 수강</span>
                      <em>성범죄 · 준법 · 반성⁠·⁠성찰</em>
                    </div>
                  </li>
                  <li>
                    <b>03</b>
                    <div>
                      <small>STEP 03</small>
                      <span>수료증 발급신청 및 문답 작성</span>
                    </div>
                  </li>
                  <li>
                    <b>04</b>
                    <div>
                      <small>STEP 04</small>
                      <span>카톡채널 제출 및 온라인 심리검사</span>
                    </div>
                  </li>
                  <li>
                    <b>05</b>
                    <div>
                      <small>STEP 05</small>
                      <span>의견서 작성 및 발송</span>
                    </div>
                  </li>
                  <li className="last">
                    <b>06</b>
                    <div>
                      <small>STEP 06</small>
                      <span>교육 종료 및 자료 발급</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`tp ${activeTab === 'dC' ? 'on' : ''}`} id="dC">
              <div className="tmain">
                <div className="thd">
                  <div className="tl1">
                    <span className="big">C</span>
                    <div>
                      <small>COURSE C · ADVANCED</small>
                      <h4>성범죄 C 어드밴스드과정</h4>
                    </div>
                  </div>
                  <div className="p">500,000원</div>
                </div>
                <div className="tsum">
                  <div className="y">
                    <small>온라인 교육</small>
                    <b>3종 + 집중교육</b>
                  </div>
                  <div className="y">
                    <small>심리검사</small>
                    <b>PAI(또는 TCI) · KISD</b>
                  </div>
                  <div className="y">
                    <small>평가 소견서</small>
                    <b>심층 의견서</b>
                  </div>
                  <div className="y">
                    <small>온라인 집중교육</small>
                    <b>포함</b>
                  </div>
                </div>
                <div className="tbd">
                  <p className="tdesc">B 과정에 인지행동치료(CBT) 심층 자기점검지, 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담과 심층 의견서가 더해집니다.</p>
                  <h5>
                    수료 후 준비 자료 <span>18종</span>
                  </h5>
                  <div className="chk">
                    <div className="add" data-tag="C 추가">
                      성범죄 재범방지 집중교육 수료증
                    </div>
                    <div>성범죄 재범방지교육 수료증</div>
                    <div>준법·책임의식 강화교육 수료증</div>
                    <div>반성⁠·⁠성찰 행동변화교육 수료증</div>
                    <div>성범죄 재범방지교육 소감문</div>
                    <div>준법·책임의식 강화교육 이수 소감문</div>
                    <div>인지행동치료(CBT) 기본 자기점검지</div>
                    <div className="add" data-tag="C 추가">
                      인지행동치료(CBT) 심층 자기점검지
                    </div>
                    <div>인지행동치료(CBT) 기반 재범방지 행동변화 계획서</div>
                    <div>반성⁠·⁠성찰 행동변화교육 문답자료</div>
                    <div>성범죄 영구단절 확약서</div>
                    <div>준법생활 실천 서약서</div>
                    <div>단주 이행 서약서 (필요시 제공)</div>
                    <div>재범방지 사후지원 참여 동의서</div>
                    <div className="add" data-tag="B 추가">
                      PAI 성격평가검사(또는 TCI) 결과자료
                    </div>
                    <div className="add" data-tag="B 추가">
                      KISD 검사 결과자료
                    </div>
                    <div className="add" data-tag="C 추가">
                      K-SORAS-G 기반 맞춤 면담 자료
                    </div>
                    <div className="add" data-tag="C 심화">
                      재범가능성 심층 의견서
                    </div>
                  </div>
                  <div className="tnote">과정별 결과자료는 교육 참여와 재범방지 노력을 정리하여 제출용 참고자료로 활용할 수 있도록 제공합니다.</div>
                  <div className="tbtn">
                    <a href="tel:050713515463" className="btn btn-g">
                      <span className="arr">이 과정 신청하기 0507-1351-5463 </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="tside">
                <h5>진행 절차 안내</h5>
                <p className="tsd">총 7단계로 진행됩니다.</p>
                <ul className="tl">
                  <li>
                    <b>01</b>
                    <div>
                      <small>STEP 01</small>
                      <span>회원가입 및 교육신청</span>
                    </div>
                  </li>
                  <li>
                    <b>02</b>
                    <div>
                      <small>STEP 02</small>
                      <span>온라인 수강</span>
                      <em>성범죄 · 준법 · 반성⁠·⁠성찰</em>
                    </div>
                  </li>
                  <li>
                    <b>03</b>
                    <div>
                      <small>STEP 03</small>
                      <span>수료증 발급신청 및 문답 작성</span>
                    </div>
                  </li>
                  <li>
                    <b>04</b>
                    <div>
                      <small>STEP 04</small>
                      <span>카톡채널 제출 및 온라인 심리검사</span>
                    </div>
                  </li>
                  <li>
                    <b>05</b>
                    <div>
                      <small>STEP 05</small>
                      <span>온라인 성범죄 집중교육 진행</span>
                      <em>Zoom or 전화 · 맞춤 면담</em>
                    </div>
                  </li>
                  <li>
                    <b>06</b>
                    <div>
                      <small>STEP 06</small>
                      <span>심층 의견서 작성 및 발송</span>
                    </div>
                  </li>
                  <li className="last">
                    <b>07</b>
                    <div>
                      <small>STEP 07</small>
                      <span>교육 종료 및 자료 발급</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`tp ${activeTab === 'dS' ? 'on' : ''}`} id="dS">
              <div className="tmain sp">
                <div className="thd">
                  <div className="tl1">
                    <span className="big">S</span>
                    <div>
                      <small>COURSE S · SPECIAL CARE</small>
                      <h4>성범죄 S 스페셜 케어 과정</h4>
                    </div>
                  </div>
                  <div className="p p-consult">비용: 상담 후 개별 설계</div>
                </div>
                <div className="tsum">
                  <div className="y">
                    <small>기본 구성</small>
                    <b>C 과정 전체</b>
                  </div>
                  <div className="y">
                    <small>설계 · 진행</small>
                    <b>대표원장 1:1</b>
                  </div>
                  <div className="y">
                    <small>진행 방식</small>
                    <b>온라인 + 대면 · 비대면</b>
                  </div>
                  <div className="y">
                    <small>비용</small>
                    <b>상담 후 개별 안내</b>
                  </div>
                </div>
                <div className="tbd">
                  <p className="tdesc">
                    C 어드밴스드과정 전체를 기본으로, 사건의 성격과 진행 단계, 심리적 특성을 검토하여 아래 항목 중 필요한 것을 골라 1:1로 설계합니다.
                  </p>
                  <h5>
                    맞춤 구성 항목 <span>선택</span>
                  </h5>
                  <div className="chk">
                    <div>C 어드밴스드과정 전체 (기본 포함)</div>
                    <div className="add opt">대표원장 1:1 개인상담 (대면 또는 비대면 Zoom · 전화)</div>
                    <div className="add opt">추가 심리검사 (MMPI · 교류분석 등)</div>
                    <div className="add opt">반성문 · 탄원 관련 자료 작성 지도</div>
                    <div className="add opt">가족 상담 · 양육자 교육</div>
                    <div className="add opt">추가 교육 (성인지 감수성 회복 등)</div>
                  </div>
                  <div className="tnote">
                    구성에 따라 상담 확인서 · 소견서, 추가 검사 결과, 교육 이수 확인서 등 맞춤 서류가 함께 제공됩니다. 비용은 선택한 구성에 따라 상담 후 개별 안내합니다.
                  </div>
                  <div className="tbtn tbtn-two">
                    <Link to="/program/s" className="btn btn-o">
                      <span className="arr">S 과정 자세히 보기 </span>
                    </Link>
                    <a href="tel:050713515463" className="btn btn-g">
                      상담신청하기 0507-1351-5463
                    </a>
                  </div>
                </div>
              </div>
              <div className="tside">
                <h5>진행 절차 안내</h5>
                <p className="tsd">총 6단계로 진행됩니다.</p>
                <ul className="tl">
                  <li>
                    <b>01</b>
                    <div>
                      <small>STEP 01</small>
                      <span>전화 상담 신청</span>
                    </div>
                  </li>
                  <li>
                    <b>02</b>
                    <div>
                      <small>STEP 02</small>
                      <span>사건 · 심리 상황 검토</span>
                    </div>
                  </li>
                  <li>
                    <b>03</b>
                    <div>
                      <small>STEP 03</small>
                      <span>맞춤 구성 및 비용 안내</span>
                    </div>
                  </li>
                  <li>
                    <b>04</b>
                    <div>
                      <small>STEP 04</small>
                      <span>C 과정 및 맞춤 항목 진행</span>
                      <em>교육 · 검사 · 상담 · 가족</em>
                    </div>
                  </li>
                  <li>
                    <b>05</b>
                    <div>
                      <small>STEP 05</small>
                      <span>서류 작성 및 검토</span>
                    </div>
                  </li>
                  <li>
                    <b>06</b>
                    <div>
                      <small>STEP 06</small>
                      <span>자료 발급 및 사후관리</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTOR */}
      <section className="dark">
        <div className="wrap">
          <div className="dir">
            <div>
              <div className="eyebrow l">From the Director</div>
              <h2 className="h2">
                수료증보다 중요한 건,
                <br />
                <em>무엇이 달라졌는가</em>입니다.
              </h2>
              <p className="lead">
                센터 MHS의 교육자료와 심리평가는 범죄심리 전문가인 대표원장이 직접 확인하고, 과정에 따라 소견서를 작성합니다.
              </p>
              <div className="qt">
                <p>사건 이후 무엇을 돌아보고, 앞으로 어떻게 달라지려 하는지를 구체적인 기록으로 남기도록 돕는 것이 이 교육의 목적입니다.</p>
                <small>성범죄 재범방지교육·양형자료 지원센터 MHS 대표원장 윤영준</small>
              </div>
              <div className="dst">
                <div>
                  <b>
                    12,000<small>+</small>
                  </b>
                  <span>누적 상담 케이스</span>
                </div>
                <div>
                  <b>
                    25<small>년+</small>
                  </b>
                  <span>범죄심리 상담 경력</span>
                </div>
              </div>
              <div className="dcols">
                <div>
                  <h6>학력 · 자격</h6>
                  <ul>
                    <li>상담학 박사</li>
                    <li>동국대학교 상담학 석사</li>
                    <li>심신통합치유 · 뇌인지과학 박사과정</li>
                    <li>NLP 마스터 프랙티셔너 · 프로코치</li>
                  </ul>
                </div>
                <div>
                  <h6>주요 활동</h6>
                  <ul>
                    <li>한국MHS심리상담센터 대표원장</li>
                    <li>KBS · SBS · tvN · JTBC 등 방송 출연</li>
                    <li>성범죄 가해자 상담 · 교정 프로그램 운영</li>
                  </ul>
                </div>
              </div>
              <div className="dbtn">
                <a href="tel:050713515463" className="btn btn-ln">
                  상담신청하기 0507-1351-5463
                </a>
              </div>
              <p className="dir-note">교육 이수와 자료 제출은 특정 수사 · 재판 결과를 보장하지 않습니다.</p>
            </div>
            <div className="dimg">
              <div className="ph2">
                <img
                  src="https://res.cloudinary.com/dxjz9ksjg/image/upload/v1776971435/be1df2d6-1459-41c0-9573-25ead7c90602_wuzimg.png"
                  alt="대표원장 윤영준"
                  className="object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="nm">
                <b>대표원장 윤영준</b>
                <span>성범죄 재범방지교육·양형자료 지원센터 MHS</span>
              </div>
            </div>
          </div>
          <div className="banner">
            <div>
              <small>맞춤 교육과정 안내</small>
              <h3>
                A · B · C · S,
                <br />
                어떤 과정을 선택해야 할지 고민되시나요?
              </h3>
              <p>심리검사와 집중교육의 필요 여부, 제공자료의 차이를 확인하고 현재 상황에 맞는 과정을 선택해 보세요.</p>
            </div>
            <a href="tel:050713515463" className="btn">
              <span className="arr">상담신청하기 0507-1351-5463 </span>
            </a>
          </div>
        </div>
      </section>

      {/* PREP */}
      <section className="bg">
        <div className="wrap">
          <div className="eyebrow">Education Materials</div>
          <h2 className="h2">
            성범죄 재범방지교육에서
            <br />
            <em>준비할 수 있는 자료</em>
          </h2>
          <p className="lead">모든 자료가 모든 과정에 포함되는 것은 아니며, 선택한 과정에 따라 교육자료와 평가자료의 범위가 달라집니다.</p>
          <div className="pgrid">
            <div className="card hv pc">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="9" r="6" />
                  <path d="M9 14l-2 7 5-3 5 3-2-7" />
                </svg>
              </div>
              <div>
                <small>EDUCATION COMPLETION</small>
                <h5>교육 이수자료</h5>
                <p>성범죄 재범방지교육 수료증, 준법·책임의식 강화교육 수료증, 반성⁠·⁠성찰 행동변화교육 수료증 및 교육 소감문을 제공합니다.</p>
              </div>
            </div>
            <div className="card hv pc">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                </svg>
              </div>
              <div>
                <small>BEHAVIOR CHANGE</small>
                <h5>재범방지 실천자료</h5>
                <p>CBT 기본 자기점검지, 재범방지 행동변화 계획서, 반성⁠·⁠성찰 행동변화교육 문답자료, 성범죄 영구단절 확약서 · 준법생활 실천 서약서 등 서약자료를 작성합니다.</p>
              </div>
            </div>
            <div className="card hv pc">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3v18h18" />
                  <path d="M7 15l4-4 3 3 5-6" />
                </svg>
              </div>
              <div>
                <small>PSYCHOLOGICAL ASSESSMENT</small>
                <h5>전문 심리검사와 평가자료</h5>
                <p>B와 C 과정에는 PAI 성격평가검사(또는 TCI), KISD 검사자료와 재범 가능성 평가 소견서가 포함됩니다.</p>
              </div>
            </div>
            <div className="card hv pc">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                  <path d="M16 10l6-3v10l-6-3z" />
                </svg>
              </div>
              <div>
                <small>INTENSIVE EDUCATION</small>
                <h5>집중교육 및 맞춤 면담 자료</h5>
                <p>C 과정에는 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담과 집중교육 수료자료가 포함됩니다.</p>
              </div>
            </div>
          </div>
          <div className="notebar notebar-full">
            결과자료는 교육 참여와 재범방지 노력을 정리하기 위한 참고자료입니다. 실제 제출 여부와 평가 방식은 사건 상황 및 제출기관에 따라 달라질 수 있습니다.
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="wrap">
          <div className="eyebrow">Frequently Asked Questions</div>
          <h2 className="h2">
            성범죄 · 디지털성범죄 재범방지교육
            <br />
            <em>자주 묻는 질문</em>
          </h2>
          <p className="lead">교육 대상, 과정 선택, 심리검사와 맞춤 면담, 결과자료에 관한 주요 내용을 확인하세요.</p>
          <div className="fl">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = !!openFaqs[idx];
              return (
                <div key={item.q} className={`fi ${isOpen ? 'open' : ''}`}>
                  <button type="button" onClick={() => toggleFaq(idx)}>
                    <i>Q</i>
                    <span>{item.q}</span>
                  </button>
                  <div className="fa">
                    <div className="fa-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PAY */}
      <section className="bg">
        <div className="wrap">
          <div className="pay">
            <div>
              <div className="eyebrow l">Payment Guide</div>
              <h2 className="h2">
                편한 방법으로
                <br />
                <em>결제하실 수 있습니다.</em>
              </h2>
            </div>
            <p className="lead">
              교육 신청 후 원하시는 결제 방법을 선택해 주세요. 결제가 확인되면 수강 안내와 과정별 진행 일정을 순차적으로 안내해 드립니다.
            </p>
          </div>
          <div className="pygrid">
            <div className="card hv py">
              <div className="n">01</div>
              <h5>무통장 입금</h5>
              <p>안내된 계좌로 입금 후 입금자명을 알려주시면 확인 후 수강이 시작됩니다.</p>
              <div className="acc">농협 741011-56-147395 · 예금주 윤영준</div>
            </div>
            <div className="card hv py">
              <div className="n">02</div>
              <h5>신용카드 결제</h5>
              <p>프로그램 신청 후 안내에 따라 신용카드 결제 가능합니다.</p>
            </div>
            <div className="card hv py">
              <div className="n">03</div>
              <h5>전화 문의</h5>
              <p>결제나 과정 선택이 어려우시면 상담 후 안내받으실 수 있습니다.</p>
              <div className="tg">
                <span>0507-1351-5463</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramOverviewPage;
