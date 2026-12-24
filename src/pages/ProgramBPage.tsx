import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_TABS = [
  { id: 'info', label: '상세정보' },
  { id: 'edu', label: '교육 구성' },
  { id: 'assess', label: '심리평가' },
  { id: 'mats', label: '제공 자료' },
  { id: 'process', label: '진행 절차' },
  { id: 'compare', label: '과정 비교' },
  { id: 'faq', label: 'FAQ' },
] as const;

const FAQ_ITEMS = [
  {
    q: '성범죄와 디지털성범죄 모두 신청할 수 있나요?',
    a: '네. 본 과정은 성범죄와 불법촬영, 촬영물 관련 범죄 등 디지털성범죄에 관한 재범방지교육을 함께 다룹니다. 구체적인 사건 유형과 필요한 준비 범위에 따라 과정을 선택하시면 됩니다.',
  },
  {
    q: 'B 코어과정은 A 베이직과정과 무엇이 다른가요?',
    a: 'B 코어과정은 A 베이직과정의 온라인 교육과 결과자료에 PAI 성격평가검사(또는 TCI), KISD 검사, 재범 가능성 평가 소견서가 추가된 과정입니다.',
  },
  {
    q: 'PAI(또는 TCI)와 KISD 검사는 어떻게 진행되나요?',
    a: '교육 진행 중 검사 안내를 받은 후 온라인 또는 모바일로 실시합니다. 구체적인 진행 방법과 일정은 신청 확인 후 별도로 안내해 드립니다.',
  },
  {
    q: '평가 소견서는 어떻게 작성되나요?',
    a: '교육 참여 내용과 소감문 · CBT 등 작성 자료, PAI(또는 TCI) & KISD 검사 결과를 전문가가 종합적으로 검토하여 재범 가능성에 대한 평가 소견서를 작성합니다.',
  },
  {
    q: 'B 과정에 실시간 온라인 집중교육도 포함되나요?',
    a: 'B 코어과정에는 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담이 포함되지 않습니다. 해당 내용은 C 어드밴스드과정에 포함되어 있습니다.',
  },
  {
    q: '수료증과 평가 소견서는 언제 받을 수 있나요?',
    a: '온라인 교육과 작성 자료 제출, 심리검사를 모두 마친 뒤 전문가의 검토를 거쳐 발급됩니다. 제출 일정이 정해져 있다면 신청 시 미리 알려 주세요. 일정에 맞춰 진행 순서를 안내해 드립니다.',
  },
  {
    q: '형사절차에서 양형 참고자료로 제출할 수 있나요?',
    a: '교육 결과와 심리평가 결과는 재범방지 노력을 보여주는 참고자료로 활용할 수 있습니다. 다만 실제 제출 여부와 활용 방식은 사건 상황과 기관의 판단에 따라 달라질 수 있으므로 담당 변호인과 상의하시기 바랍니다.',
  },
];

const ProgramBPage: React.FC = () => {
  const [activeNav, setActiveNav] = useState<string>('info');
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      let current = 'info';
      for (const tab of NAV_TABS) {
        const el = document.getElementById(tab.id);
        if (el && el.getBoundingClientRect().top < 200) {
          current = tab.id;
        }
      }
      setActiveNav(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveNav(id);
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
    <div className="program-b-page">
      {/* 사이트 공통 헤더 아래에 위치 */}
      <section className="subtop">
        <div className="wrap">
          <div className="crumb">
            HOME &nbsp;›&nbsp; 프로그램 및 비용 &nbsp;›&nbsp; 성범죄 재범방지교육 &nbsp;›&nbsp; <b>B 코어과정</b>
          </div>

          <div className="prod">
            <div className="thumb">
              <div>
                <span className="chip">ONLINE + 심리평가</span>
                <div className="t1">COURSE B · CORE</div>
                <div className="t2">
                  성범죄 · 디지털성범죄
                  <br />
                  재범방지교육
                </div>
                <div className="tags">
                  <span>PAI(또는 TCI) 검사</span>
                  <span>KISD 검사</span>
                  <span>평가 소견서</span>
                </div>
              </div>
              <div className="big">
                <b>B</b>
                <span>
                  <small>CORE COURSE</small>코어과정
                </span>
              </div>
            </div>

            <div className="pinfo">
              <div className="cat">성범죄 재범방지교육 · COURSE B</div>
              <h1>
                성범죄 · 디지털성범죄 재범방지교육
                <br />B 코어과정
              </h1>
              <p className="desc">
                A 베이직과정에 PAI(또는 TCI) &amp; KISD 온라인 심리검사와 재범 가능성 평가 소견서가 더해진 과정입니다.
              </p>
              <div className="price">
                <b>320,000원</b>
                <span>VAT 포함</span>
              </div>
              <dl className="spec">
                <div>
                  <dt>교육 방식</dt>
                  <dd>온라인 강의 (PC · 모바일)</dd>
                </div>
                <div>
                  <dt>교육 구성</dt>
                  <dd>재범방지 · 준법·책임의식 · 반성·성찰 행동변화교육</dd>
                </div>
                <div>
                  <dt>심리검사</dt>
                  <dd>
                    <em>2종</em>
                    <span className="d-block">
                      ① PAI 성격평가검사 또는 TCI (택 1)
                      <br />② KISD 성일탈검사
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>전문가 소견</dt>
                  <dd>
                    <em>재범 가능성 평가 소견서</em>
                  </dd>
                </div>
                <div>
                  <dt>제공 자료</dt>
                  <dd>수료증 포함 15종</dd>
                </div>
                <div>
                  <dt>진행 절차</dt>
                  <dd>6단계</dd>
                </div>
              </dl>
              <div className="total">
                <span>총 결제금액</span>
                <b>320,000원</b>
              </div>
              <div className="acts">
                <a href="tel:050713515463" className="btn btn-g full">
                  B 코어과정 신청하기 0507-1351-5463
                </a>
              </div>
              <p className="tel">
                상담 전화 <a href="tel:050713515463">0507-1351-5463</a> · 상황에 맞는 과정을 먼저 안내해 드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav className="tnav">
        <div className="wrap">
          {NAV_TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(e) => handleNavClick(e, tab.id)}
              className={activeNav === tab.id ? 'on' : ''}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>

      {/* INFO */}
      <section className="sec" id="info">
        <div className="narrow">
          <span className="eyebrow">MHS Sexual Offense Recidivism Prevention</span>
          <h2 className="h2">
            성범죄 · 디지털성범죄 재범방지교육
            <br />
            <em>B 코어과정</em>
          </h2>
          <div className="intro">
            <p>
              성범죄 또는 디지털성범죄와 관련해 <b>재범방지교육과 전문 심리검사, 전문가 평가를 함께 준비</b>하는 과정입니다.
            </p>
            <p>
              성범죄 재범방지교육, 준법·책임의식 강화교육, 반성·성찰 행동변화교육을 이수한 뒤 <b>PAI 성격평가검사(또는 TCI)와 KISD 검사</b>를 실시합니다. 교육 참여 내용과 작성 자료, 심리검사 결과를 바탕으로 전문가가 종합적으로 검토하여 <b>재범 가능성 평가 소견서</b>를 작성합니다.
            </p>
          </div>

          <div className="blk">
            <span className="eyebrow">01. Course Overview</span>
            <h2 className="h2">
              과정 <em>한눈에 보기</em>
            </h2>
            <table className="ov">
              <tbody>
                <tr className="hl">
                  <td>교육 방식</td>
                  <td className="in">온라인 동영상 강의 (PC · 모바일)</td>
                </tr>
                <tr>
                  <td>온라인 교육</td>
                  <td>
                    <b>성범죄 재범방지 · 준법·책임의식 강화 · 반성·성찰 행동변화</b>
                  </td>
                </tr>
                <tr className="hl">
                  <td>CBT 재범방지 실천자료</td>
                  <td className="in">기본 자기점검지 · 재범방지 행동변화 계획서 포함</td>
                </tr>
                <tr className="hl">
                  <td>심리검사 2종</td>
                  <td className="in">
                    2종 포함<span className="bd">B 추가</span>
                  </td>
                </tr>
                <tr className="hl sub">
                  <td>검사 ① 성격 · 기질 검사</td>
                  <td className="in">
                    PAI 성격평가검사 <span className="or">또는</span> TCI 기질 및 성격검사 <span className="pick">택 1</span>
                  </td>
                </tr>
                <tr className="hl sub last">
                  <td>검사 ② 성일탈 검사</td>
                  <td className="in">KISD 성일탈검사</td>
                </tr>
                <tr className="hl">
                  <td>평가 소견서</td>
                  <td className="in">
                    재범 가능성 평가 소견서 포함<span className="bd">B 추가</span>
                  </td>
                </tr>
                <tr>
                  <td>실시간 온라인 집중교육 · K-SORAS-G 기반 맞춤 면담</td>
                  <td className="no">미포함 (C 어드밴스드과정부터)</td>
                </tr>
                <tr>
                  <td>교육 비용</td>
                  <td>
                    <b>320,000원</b>
                  </td>
                </tr>
                <tr>
                  <td>제공 자료</td>
                  <td>수료증 3종 · 소감문 · CBT · 문답자료 5종 · 서약 및 후속관리 4종 · 심리평가 · 소견자료 3종 (총 15종)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="blk">
            <span className="eyebrow">02. Recommended For</span>
            <h2 className="h2">
              이런 분께 <em>권합니다</em>
            </h2>
            <ul className="rec">
              <li>
                <b>01</b>성범죄 · 디지털성범죄 재범방지교육과 함께 심리검사를 준비하려는 분
              </li>
              <li>
                <b>02</b>자신의 심리적 특성과 행동 패턴을 객관적인 자료로 확인하고 싶은 분
              </li>
              <li>
                <b>03</b>PAI 성격평가검사(또는 TCI)와 KISD 검사가 포함된 교육과정이 필요한 분
              </li>
              <li>
                <b>04</b>교육 참여 내용과 심리검사 결과를 전문가가 검토한 소견서가 필요한 분
              </li>
              <li>
                <b>05</b>교육 수료증, CBT 실천자료, 심리검사 결과, 평가 소견서를 한 번에 준비하려는 분
              </li>
            </ul>
          </div>

          <div className="blk">
            <span className="eyebrow">03. Course Features</span>
            <h2 className="h2">
              B 코어과정의 <em>핵심 특징</em>
            </h2>
            <div className="feat">
              B 코어과정은 A 베이직과정의 온라인 교육과 기본 재범방지 실천자료에 <b>PAI 성격평가검사(또는 TCI), KISD 검사와 재범 가능성 평가 소견서</b>가 추가된 과정입니다. 교육 참여 내용과 심리검사 결과를 함께 검토하여 재범방지 노력을 객관적인 자료로 정리합니다.
            </div>
            <div className="cls">
              <h6>과정 구분 안내</h6>
              B 코어과정에는 인지행동치료(CBT) 심층 자기점검지, 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담이 포함되지 않습니다. 해당 내용은 <em>C 어드밴스드과정</em>에 포함됩니다.
            </div>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="banner">
        <div className="wrap">
          <span className="tg">COURSE B · CORE</span>
          <h2>
            반성을 넘어
            <br />
            <em>객관적인 근거로 보여주는 과정</em>
          </h2>
          <p>교육으로 돌아보고, 심리검사로 확인하고, 전문가 소견으로 정리합니다.</p>
          <div className="kpis">
            <div>
              <b>3종</b>
              <small>온라인 교육</small>
            </div>
            <div>
              <b>2종</b>
              <small>전문 심리검사</small>
            </div>
            <div>
              <b>15종</b>
              <small>수료 후 제공 자료</small>
            </div>
            <div>
              <b>6단계</b>
              <small>진행 절차</small>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sec">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Course Points</span>
            <h2 className="h2">
              B 코어과정으로
              <br />
              <em>준비할 수 있는 것</em>
            </h2>
            <p className="lead">A 베이직과정의 교육과 실천자료 위에 심리평가와 전문가 소견이 더해집니다.</p>
          </div>
          <div className="fg">
            <div className="fc">
              <span className="n">01</span>
              <div>
                <small>언제 어디서든 편하게 수강하는</small>
                <h4>PC · 모바일 온라인 교육</h4>
              </div>
            </div>
            <div className="fc new">
              <span className="n">02</span>
              <div>
                <small>나의 심리 특성을 객관적으로 확인하는</small>
                <h4>PAI(또는 TCI) &amp; KISD 심리검사</h4>
              </div>
            </div>
            <div className="fc new">
              <span className="n">03</span>
              <div>
                <small>교육과 검사 결과를 종합 검토한</small>
                <h4>평가 소견서</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANYTIME */}
      <section className="sec any">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Anytime · Anywhere</span>
            <h2 className="h2">
              교육도 심리검사도
              <br />
              <em>온라인으로 진행합니다</em>
            </h2>
            <p className="lead">센터 방문 없이 PC와 모바일로 수강하고, 심리검사까지 온라인으로 마칩니다.</p>
          </div>
          <div className="anyg">
            <div className="device">
              <div className="bar">
                <i />
                <i />
                <i />
              </div>
              <div className="lec">
                <div className="dn">
                  <span className="pl">▶</span>성범죄 재범방지교육<span className="st">수강 완료</span>
                </div>
                <div className="dn">
                  <span className="pl">▶</span>준법·책임의식 강화교육<span className="st">수강 완료</span>
                </div>
                <div className="dn">
                  <span className="pl">▶</span>반성·성찰 행동변화교육<span className="st">수강 완료</span>
                </div>
                <div className="ts">
                  <span className="pl">✎</span>PAI(또는 TCI) &amp; KISD 검사<span className="st">진행 중</span>
                </div>
                <div className="ts">
                  <span className="pl">✎</span>평가 소견서<span className="st">대기</span>
                </div>
              </div>
              <div className="prog">
                <i />
              </div>
              <small>전체 진행률 60%</small>
            </div>
            <div className="anyl">
              <div>
                <span className="n">01</span>
                <div>
                  <h4>24시간 수강</h4>
                  <p>새벽이든 주말이든 원하는 시간에 강의를 들을 수 있습니다.</p>
                </div>
              </div>
              <div>
                <span className="n">02</span>
                <div>
                  <h4>온라인 심리검사</h4>
                  <p>교육 이수 후 안내받은 링크로 PAI(또는 TCI) &amp; KISD 검사를 진행합니다.</p>
                </div>
              </div>
              <div>
                <span className="n">03</span>
                <div>
                  <h4>수강 이력 자동 기록</h4>
                  <p>강의별 수강 시간과 진도가 기록되어 이수 근거로 남습니다.</p>
                </div>
              </div>
              <div>
                <span className="n">04</span>
                <div>
                  <h4>개인정보 보호</h4>
                  <p>검사 결과와 제출 자료는 교육 · 평가 목적 외에 사용하지 않습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARE */}
      <section className="sec care">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow eyebrow-mint">MHS Care Service</span>
            <h2 className="h2">
              교육부터 소견서 발송까지
              <br />
              과정 전체를 함께 관리합니다
            </h2>
            <p className="lead">신청부터 자료 발급까지 담당자가 단계별로 확인하고 안내합니다.</p>
          </div>
          <div className="cg">
            <div className="cc">
              <span className="no">CARE 01</span>
              <h4>신청 전 상담</h4>
              <p>사건 단계와 상황을 듣고 B 과정이 맞는지 먼저 확인합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 02</span>
              <h4>수강 · 검사 관리</h4>
              <p>교육 진도와 심리검사 진행 여부를 확인하고 남은 일정을 안내합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 03</span>
              <h4>작성 자료 검토</h4>
              <p>소감문과 CBT 양식이 형식적으로 작성되지 않도록 작성 방향을 안내합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 04</span>
              <h4>소견서 작성 · 발송</h4>
              <p>전문가가 교육 자료와 검사 결과를 종합 검토해 소견서를 작성합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DIAGRAM */}
      <section className="sec" id="edu">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Course Structure</span>
            <h2 className="h2">
              B 코어과정은
              <br />
              <em>
                교육 3종 + 심리검사
                <br />+ 평가 소견서
              </em>
              로 구성됩니다
            </h2>
            <p className="lead">범죄에 대한 이해, 법을 지키는 태도, 자기 성찰에 심리검사와 전문가 소견을 더합니다.</p>
          </div>
          <div className="dia">
            <div className="ring" />
            <div className="core">
              <b>B</b>
              <span>코어과정</span>
            </div>
            <div className="nd n1">
              <small>EDU 01</small>
              <b>
                성범죄
                <br />
                재범방지교육
              </b>
            </div>
            <div className="nd n2">
              <small>EDU 02</small>
              <b>
                준법·책임의식
                <br />
                강화교육
              </b>
            </div>
            <div className="nd n3">
              <small>EDU 03</small>
              <b>
                반성·성찰
                <br />
                행동변화교육
              </b>
            </div>
            <div className="nd n5 ps2">
              <small>EXPERT</small>
              <b>
                재범 가능성
                <br />
                평가 소견서
              </b>
              <span className="ad">B 추가</span>
            </div>
            <div className="nd n4 ps">
              <small>TEST</small>
              <b>
                PAI(또는 TCI)
                <br />
                &amp; KISD 검사
              </b>
              <span className="ad">B 추가</span>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE 1 */}
      <section className="msg m1">
        <div className="narrow">
          <div className="qm">“</div>
          <h3>
            “반성하고 있습니다.”
            <br />
            <em>그 말을 무엇으로 보여줄 수 있을까요</em>
          </h3>
          <p>
            반성문만으로는 내가 어떤 사람이고, 어떤 부분이 위험한지 충분히 설명하기 어렵습니다.
            <br />
            B 코어과정은 교육 이수에 더해 표준화된 심리검사와 전문가의 검토를 거쳐
            <br />
            재범방지 노력을 객관적인 자료로 정리합니다.
          </p>
        </div>
      </section>

      {/* EDU 3 */}
      <section className="sec">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Online Education</span>
            <h2 className="h2">
              온라인 교육 강의
              <br />
              <em>무엇을 배우나요</em>
            </h2>
          </div>
          <div className="eg">
            <div className="ec">
              <div className="top">
                <small>EDU 01</small>
                <h4>
                  성범죄 · 디지털성범죄
                  <br />
                  재범방지교육
                </h4>
              </div>
              <ul>
                <li>성범죄 · 디지털성범죄의 범위와 법적 책임</li>
                <li>동의의 의미와 성인지 감수성</li>
                <li>피해자가 겪는 신체적 · 심리적 영향</li>
                <li>재범으로 이어지는 위험 요인 이해</li>
              </ul>
            </div>
            <div className="ec">
              <div className="top">
                <small>EDU 02</small>
                <h4>
                  준법·책임의식
                  <br />
                  강화교육
                </h4>
              </div>
              <ul>
                <li>법과 규범을 지켜야 하는 이유</li>
                <li>처벌 구조와 보안처분의 이해</li>
                <li>사회 구성원으로서의 책임</li>
                <li>준법 생활을 위한 실천 기준</li>
              </ul>
            </div>
            <div className="ec">
              <div className="top">
                <small>EDU 03</small>
                <h4>
                  반성·성찰
                  <br />
                  행동변화교육
                </h4>
              </div>
              <ul>
                <li>사건 당시 나의 생각과 감정 돌아보기</li>
                <li>자기합리화와 인지 왜곡 알아차리기</li>
                <li>책임 수용과 진정한 반성의 의미</li>
                <li>앞으로의 행동 변화 다짐</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ASSESSMENT */}
      <section className="sec asm" id="assess">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Psychological Assessment</span>
            <h2 className="h2">
              전문 심리검사 및 평가
              <br />
              <em>B 코어과정에서 추가됩니다</em>
            </h2>
            <p className="lead">표준화된 심리검사와 전문가의 검토로 재범방지 노력을 객관적으로 정리합니다.</p>
          </div>
          <div className="ag">
            <div className="ac">
              <span className="lb">TEST 01</span>
              <h4>
                PAI 성격평가검사 (또는 TCI)<small>PAI · TCI 중 택일</small>
              </h4>
              <p>
                정서 · 성격 · 대인관계 및 충동 조절과 관련된 심리적 특성을 살펴봅니다. 과정에 따라 PAI 대신 TCI(기질 및 성격검사)를 실시할 수 있습니다.
              </p>
              <ul>
                <li>정서 · 성격 특성 확인</li>
                <li>충동 조절 · 자기조절 특성 확인</li>
                <li>온라인 또는 모바일로 실시</li>
              </ul>
            </div>
            <div className="ac">
              <span className="lb">TEST 02</span>
              <h4>
                KISD 검사<small>성일탈검사</small>
              </h4>
              <p>성 관련 심리적 특성을 살펴보고, 사건과 관련된 인식 및 판단 과정을 교육자료와 함께 검토합니다.</p>
              <ul>
                <li>성 관련 인식 확인</li>
                <li>인지왜곡 점검에 연계</li>
                <li>온라인 또는 모바일로 실시</li>
              </ul>
            </div>
            <div className="ac wide">
              <div>
                <span className="lb">EXPERT OPINION</span>
                <h4>
                  재범 가능성 평가 소견서<small>교육 · 작성자료 · 심리검사 결과 종합 검토</small>
                </h4>
                <p>
                  교육 참여 내용, 소감문과 CBT 작성 자료, PAI(또는 TCI) &amp; KISD 검사 결과를 전문가가 종합적으로 검토하여 재범 가능성에 대한 평가 소견서를 작성합니다.
                </p>
              </div>
              <div className="flow">
                <div>
                  <b>1</b>온라인 교육 3종 이수
                </div>
                <div>
                  <b>2</b>소감문 · CBT 자료 작성 및 제출
                </div>
                <div>
                  <b>3</b>PAI(또는 TCI) &amp; KISD 온라인 검사
                </div>
                <div>
                  <b>4</b>전문가 종합 검토 → 소견서 발송
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE 2 */}
      <section className="msg m2">
        <div className="narrow">
          <h3>
            말로 하는 반성과
            <br />
            <em>근거가 있는 반성은 다릅니다</em>
          </h3>
          <p>B 코어과정의 결과 자료는 네 가지를 함께 보여줍니다.</p>
          <div className="lines">
            <div>
              <b>교육</b>재범방지 · 준법·책임의식 · 반성·성찰 행동변화교육을 이수했다는 기록
            </div>
            <div>
              <b>실천</b>CBT 기본 자기점검지와 재범방지 행동변화 계획서
            </div>
            <div>
              <b>검사</b>PAI(또는 TCI) &amp; KISD 검사로 확인한 나의 심리적 특성
            </div>
            <div>
              <b>소견</b>이 모두를 검토한 전문가의 재범 가능성 평가
            </div>
          </div>
        </div>
      </section>

      {/* MATERIALS */}
      <section className="sec mats" id="mats">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Materials</span>
            <h2 className="h2">
              수료 후 받으시는
              <br />
              <em>준비 자료 15종</em>
            </h2>
            <p className="lead">
              온라인 교육과 작성과제, PAI(또는 TCI) &amp; KISD 심리평가를 완료하면 교육 이수 내용과 평가 결과, 재범방지 계획을 정리한 총 15종의 결과자료를 제공합니다.
            </p>
          </div>
          <div className="mbox">
            <div className="mhd">
              <h4>
                B 코어과정 제공 자료<span>15종</span>
              </h4>
              <p>심리검사 완료 및 자료 제출 확인 후 발급</p>
            </div>
            <div className="mgrp">
              <h6>
                A. 교육 수료증<i>3종</i>
              </h6>
              <div className="chk">
                <div>성범죄 재범방지교육 수료증 1부</div>
                <div>준법·책임의식 강화교육 수료증 1부</div>
                <div>반성·성찰 행동변화교육 수료증 1부</div>
              </div>
            </div>
            <div className="mgrp">
              <h6>
                B. 교육 · 인지행동 · 반성·성찰 자료<i>5종</i>
              </h6>
              <div className="chk">
                <div>성범죄 재범방지교육 소감문 1부</div>
                <div>준법·책임의식 강화교육 이수 소감문 1부</div>
                <div>인지행동치료(CBT) 기본 자기점검지 1부</div>
                <div>인지행동치료(CBT) 기반 재범방지 행동변화 계획서 1부</div>
                <div>반성·성찰 행동변화교육 문답자료 1부</div>
              </div>
            </div>
            <div className="mgrp">
              <h6>
                C. 재범방지 서약 및 후속관리<i>4종</i>
              </h6>
              <div className="chk">
                <div>성범죄 영구단절 확약서 1부</div>
                <div>준법생활 실천 서약서 1부</div>
                <div className="sel">
                  <span>
                    단주 이행 서약서 1부<small>필요 시 선택적으로 제공</small>
                  </span>
                </div>
                <div>재범방지 사후지원 참여 동의서 1부</div>
              </div>
            </div>
            <div className="mgrp">
              <h6>
                D. 심리평가 · 전문가 소견자료<i>3종</i>
              </h6>
              <div className="chk">
                <div className="add">
                  <span>
                    PAI 성격평가검사(또는 TCI) 결과자료 1부<small>온라인 또는 모바일 검사 실시 후 결과자료 제공</small>
                  </span>
                </div>
                <div className="add">
                  <span>
                    KISD 검사 결과자료 1부<small>온라인 또는 모바일 검사 실시 후 결과자료 제공</small>
                  </span>
                </div>
                <div className="add">
                  <span>
                    재범가능성 평가 소견서 1부<small>교육 참여내용, 작성자료와 PAI(또는 TCI) &amp; KISD 검사결과를 종합적으로 검토하여 작성</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="mnote">
              실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담, 재범가능성 심층 의견서가 필요하다면 C 어드밴스드과정을 선택해 주세요.
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec" id="process">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Process</span>
            <h2 className="h2">
              B 코어과정
              <br />
              <em>진행 절차</em>
            </h2>
            <p className="lead">녹색으로 표시된 단계가 A 베이직과정에 더해지는 절차입니다.</p>
          </div>
          <div className="steps">
            <div className="st">
              <div className="no">01</div>
              <div>
                <h5>
                  회원가입 및
                  <br />
                  교육신청
                </h5>
                <p>과정 선택 후 결제</p>
              </div>
            </div>
            <div className="st">
              <div className="no">02</div>
              <div>
                <h5>온라인 수강</h5>
                <p>성범죄 · 준법 · 반성·성찰</p>
              </div>
            </div>
            <div className="st">
              <div className="no">03</div>
              <div>
                <h5>
                  수료증 발급신청
                  <br />및 문답 작성
                </h5>
                <p>소감문 · CBT 기본 자기점검지</p>
              </div>
            </div>
            <div className="st b">
              <div className="no">04</div>
              <div>
                <h5>
                  카톡채널 제출 및
                  <br />
                  온라인 심리검사
                </h5>
                <p>PAI(또는 TCI) &amp; KISD</p>
              </div>
            </div>
            <div className="st b">
              <div className="no">05</div>
              <div>
                <h5>
                  의견서 작성
                  <br />및 발송
                </h5>
                <p>전문가 종합 검토</p>
              </div>
            </div>
            <div className="st">
              <div className="no">06</div>
              <div>
                <h5>
                  교육 종료 및
                  <br />
                  자료 발급
                </h5>
                <p>15종 자료 수령</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT GUIDE */}
      <section className="sec sec-pt0">
        <div className="narrow">
          <span className="eyebrow">Payment &amp; Course Guide</span>
          <h2 className="h2">
            결제 및 <em>수강 안내</em>
          </h2>
          <table className="tbl">
            <tbody>
              <tr>
                <th>STEP 01</th>
                <td>
                  <b className="b-dk">전화 상담 신청 후 프로그램 선택</b>
                  <br />
                  먼저 0507-1351-5463로 전화 상담을 신청해 주세요. 상담을 통해 현재 상황과 필요한 준비 범위를 확인한 뒤 알맞은 프로그램을 선택하고 결제를 진행합니다.
                </td>
              </tr>
              <tr>
                <th>STEP 02</th>
                <td>
                  <b className="b-dk">원하는 결제수단 선택</b>
                  <br />
                  무통장 입금 또는 신용카드 결제 중 선택할 수 있습니다. 무통장 입금은 입금자명을 알려주시면 확인 후 수강이 시작됩니다.
                  <br />
                  <b className="b-dk">농협 741011-56-147395 · 예금주 윤영준</b>
                </td>
              </tr>
              <tr>
                <th>심리검사 안내</th>
                <td>온라인 교육 이수와 자료 제출이 확인되면 PAI(또는 TCI) &amp; KISD 검사 링크를 카카오톡 채널로 안내해 드립니다.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* COMPARE */}
      <section className="sec sec-bg" id="compare">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Compare</span>
            <h2 className="h2">
              성범죄 · 디지털성범죄
              <br />
              <em>재범방지교육 과정 비교</em>
            </h2>
            <p className="lead">온라인 교육 · 심리검사 · 전문가 평가와 집중교육 포함 여부를 비교해 보세요.</p>
          </div>
          <p className="ctm">모바일에서는 표를 좌우로 밀어 전체 내용을 확인할 수 있습니다.</p>
          <div className="ctw">
            <table className="cv">
              <thead>
                <tr>
                  <th className="lb">구성 항목</th>
                  <th>
                    <div className="hd">
                      <b>A</b>
                      <span>베이직</span>
                      <small>200,000원</small>
                    </div>
                  </th>
                  <th className="on">
                    <div className="hd">
                      <em>현재 과정</em>
                      <b>B</b>
                      <span>코어</span>
                      <small>320,000원</small>
                    </div>
                  </th>
                  <th>
                    <div className="hd">
                      <b>C</b>
                      <span>어드밴스드</span>
                      <small>500,000원</small>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="gp">
                  <th colSpan={4}>
                    <span>온라인 교육</span>
                  </th>
                </tr>
                <tr>
                  <th>성범죄 재범방지교육</th>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>준법·책임의식 강화교육</th>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>반성·성찰 행동변화교육</th>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr className="gp">
                  <th colSpan={4}>
                    <span>재범방지 실천자료</span>
                  </th>
                </tr>
                <tr>
                  <th>인지행동치료(CBT) 기반 재범방지 행동변화 계획서</th>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>인지행동치료(CBT) 심층 자기점검지</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr className="gp">
                  <th colSpan={4}>
                    <span>심리평가 · 전문가 소견</span>
                  </th>
                </tr>
                <tr>
                  <th>PAI 성격평가검사 (또는 TCI)</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>KISD 성일탈검사</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>전문가 소견서 · 의견서</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <span className="tx">평가 소견서</span>
                  </td>
                  <td>
                    <span className="tx">심층 의견서</span>
                  </td>
                </tr>
                <tr className="gp">
                  <th colSpan={4}>
                    <span>집중교육 · 맞춤 면담</span>
                  </th>
                </tr>
                <tr>
                  <th>실시간 온라인 집중교육(Zoom or 전화)</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>K-SORAS-G 기반 맞춤 면담</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <th>수료 후 제공 자료</th>
                  <td>
                    <strong>12종</strong>
                  </td>
                  <td className="on">
                    <strong>15종</strong>
                  </td>
                  <td>
                    <strong>18종</strong>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="cvl">
            <span>
              <i className="ok" />
              포함
            </span>
            <span>
              <i className="no" />
              미포함
            </span>
          </div>

          <h3 className="subh">과정별 핵심 차이</h3>
          <div className="kd">
            <div>
              <b>A 베이직</b>
              <span>재범방지 교육 3종과 CBT 및 기본적인 재범방지 실천자료로 구성됩니다.</span>
            </div>
            <div className="on">
              <b>B 코어</b>
              <span>A 구성에 PAI(또는 TCI) &amp; KISD 심리검사와 평가 소견서가 추가됩니다.</span>
            </div>
            <div>
              <b>C 어드밴스드</b>
              <span>B 구성에 인지행동치료(CBT) 심층 자기점검지, 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담과 심층 의견서가 추가됩니다.</span>
            </div>
            <div className="s">
              <b>S 스페셜 케어</b>
              <span>
                C 구성을 바탕으로 사건의 성격과 진행 단계, 내담자의 심리적 특성을 종합적으로 검토하여 1:1로 설계하는 맞춤 과정입니다. 정해진 틀에 맞추기보다 한 사람의 상황에 가장 필요한 준비를 함께 설계하며, 구성과 비용은 전화 상담 후 개별 안내해 드립니다.
              </span>
            </div>
          </div>

          <h3 className="subh">과정별 비용</h3>
          <div className="cmp">
            <div className="cm">
              <div className="lt">A</div>
              <h5>베이직과정</h5>
              <div className="pr">200,000원</div>
              <ul>
                <li>온라인 교육 3종</li>
                <li>CBT 기본 자기점검지 · 재범방지 행동변화 계획서</li>
                <li>수료 자료 12종</li>
                <li className="x">심리검사</li>
                <li className="x">평가 소견서</li>
              </ul>
              <Link to="/program/a">A 과정 자세히 보기 →</Link>
            </div>
            <div className="cm on">
              <div className="lt">B</div>
              <h5>코어과정</h5>
              <div className="pr">320,000원</div>
              <ul>
                <li>A 과정 전체</li>
                <li>PAI(또는 TCI) &amp; KISD 온라인 심리검사</li>
                <li>재범 가능성 평가 소견서</li>
                <li>수료 자료 15종</li>
                <li className="x">온라인 집중교육</li>
              </ul>
            </div>
            <div className="cm">
              <div className="lt">C</div>
              <h5>어드밴스드과정</h5>
              <div className="pr">500,000원</div>
              <ul>
                <li>B 과정 전체</li>
                <li>실시간 온라인 집중교육(Zoom or 전화)</li>
                <li>K-SORAS-G 기반 맞춤 면담</li>
                <li>심층 의견서 · 수료 자료 18종</li>
              </ul>
              <Link to="/program/c">C 과정 자세히 보기 →</Link>
            </div>
            <div className="cm s">
              <span className="pm">PREMIUM 1:1</span>
              <div className="lt">S</div>
              <h5>스페셜 케어</h5>
              <div className="pr">비용: 상담 후 개별 설계</div>
              <p className="sd">
                사건의 성격과 진행 단계, 내담자의 심리적 상태를 면밀히 검토한 뒤 그에 맞는 구성과 비용을 개별적으로 설계합니다.
              </p>
              <ul>
                <li>C 어드밴스드과정 전체 포함</li>
                <li>사건 · 심리 상황 맞춤 1:1 설계</li>
                <li>구성 · 비용 전화 상담 후 개별 안내</li>
              </ul>
              <Link to="/program/s" className="slk">
                S 과정 자세히 보기 →
              </Link>
              <a href="tel:050713515463" className="sbtn">
                1:1 상담 신청 0507-1351-5463
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NOTICE + FAQ */}
      <section className="sec" id="faq">
        <div className="narrow">
          <div className="notice">
            <h5>신청 전 꼭 확인해 주세요</h5>
            <ul>
              <li>교육 이수 자료와 소견서는 재범방지 노력을 보여주는 참고자료이며, 감형이나 처분 결과를 보장하지 않습니다.</li>
              <li>법원 · 검찰 제출 여부와 시기는 담당 변호인과 상의하시기 바랍니다.</li>
              <li>소감문 · CBT 양식과 심리검사는 본인이 직접 작성 · 응답해야 하며, 대리 작성은 허용되지 않습니다.</li>
              <li>평가 소견서는 검사 결과와 제출 자료에 근거해 작성되며, 특정 내용으로 작성해 달라는 요청은 반영할 수 없습니다.</li>
              <li>수강 시작 후 환불 기준은 신청 시 안내되는 환불 규정을 따릅니다.</li>
            </ul>
          </div>
          <div className="center center-mt">
            <span className="eyebrow">FAQ</span>
            <h2 className="h2">자주 묻는 질문</h2>
          </div>
          <div className="faq">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.q} className={`fq ${openFaqs[idx] ? 'on' : ''}`}>
                <button type="button" onClick={() => toggleFaq(idx)}>
                  {item.q}
                </button>
                <div className="a">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="next">
        <div className="wrap">
          <div className="big">NO NEXT TIME</div>
          <h3>
            다음은 없어야 합니다.
            <br />
            지금이 다시 시작할 때입니다.
          </h3>
          <p>성범죄 재범방지교육 · 양형자료 지원센터 MHS가 그 과정을 함께합니다.</p>
          <div className="acts2">
            <a href="tel:050713515463" className="btn btn-g">
              B 코어과정 신청하기 0507-1351-5463
            </a>
          </div>
          <div className="ph">
            <small>CALL CENTER</small>0507-1351-5463
          </div>
        </div>
      </section>

      <footer className="pb-footer">
        <div className="wrap">
          <b>성범죄 재범방지교육 · 양형자료 지원센터 MHS</b>
          <br />
          상담 0507-1351-5463
        </div>
      </footer>

      <div className="mbar">
        <a href="tel:050713515463" className="btn btn-g">
          신청하기 0507-1351-5463
        </a>
      </div>
    </div>
  );
};

export default ProgramBPage;
