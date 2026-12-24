import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_TABS = [
  { id: 'info', label: '상세정보' },
  { id: 'edu', label: '교육 구성' },
  { id: 'assess', label: '심리평가 · 면담' },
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
    q: 'C 어드밴스드과정은 B 코어과정과 무엇이 다른가요?',
    a: 'C 어드밴스드과정은 B 코어과정의 온라인 교육과 PAI(또는 TCI) · KISD 심리검사에 인지행동치료(CBT) 심층 자기점검지, 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담이 추가되고, 이를 모두 반영한 재범가능성 심층 의견서를 작성하는 과정입니다.',
  },
  {
    q: 'PAI(또는 TCI)와 KISD 검사는 어떻게 진행되나요?',
    a: '교육 진행 중 검사 안내를 받은 후 온라인 또는 모바일로 실시합니다. 구체적인 진행 방법과 일정은 신청 확인 후 별도로 안내해 드립니다.',
  },
  {
    q: '온라인 집중교육과 K-SORAS-G 기반 맞춤 면담은 어떻게 진행되나요?',
    a: '온라인 교육과 심리검사를 마친 뒤 전문가와 일정을 조율하여 실시간 화상으로 진행합니다. 사건 관련 인식, 고위험 상황, 자기통제와 보호요인, 재범방지 실천계획 등을 보다 심층적으로 점검합니다.',
  },
  {
    q: 'C 과정의 심층 의견서는 B 과정 소견서와 어떻게 다른가요?',
    a: 'B 코어과정의 소견서는 교육 참여 내용, 작성 자료, PAI(또는 TCI) · KISD 검사 결과를 바탕으로 작성됩니다. C 어드밴스드과정의 심층 의견서는 여기에 전문가가 직접 진행한 온라인 집중교육과 K-SORAS-G 기반 맞춤 면담 내용, 인지행동치료(CBT) 심층 자기점검지까지 더해 위험요인과 보호요인, 재범방지 실천계획을 보다 구체적으로 담아 작성합니다.',
  },
  {
    q: '수료증과 심층 의견서는 언제 받을 수 있나요?',
    a: '온라인 교육, 작성 자료 제출, 심리검사, 온라인 집중교육과 맞춤 면담을 모두 마친 뒤 전문가의 검토를 거쳐 발급됩니다. 제출 일정이 정해져 있다면 신청 시 미리 알려 주세요. 일정에 맞춰 진행 순서를 안내해 드립니다.',
  },
  {
    q: '형사절차에서 양형 참고자료로 제출할 수 있나요?',
    a: '교육 결과와 심리평가 · 면담 결과는 재범방지 노력을 보여주는 참고자료로 활용할 수 있습니다. 다만 실제 제출 여부와 활용 방식은 사건 상황과 기관의 판단에 따라 달라질 수 있으므로 담당 변호인과 상의하시기 바랍니다.',
  },
  {
    q: 'C 어드밴스드과정이 양형에 도움이 되나요?',
    a: '양형은 법이 정한 범위 안에서 반성의 정도, 재범방지를 위한 노력 등 여러 사정을 함께 고려하여 정해집니다. C 어드밴스드과정은 온라인 교육과 심리검사에 그치지 않고, 전문가와의 실시간 온라인 집중교육(Zoom or 전화)와 K-SORAS-G 기반 맞춤 면담까지 거쳐 재범방지 노력을 심층 의견서로 정리합니다. 이처럼 교육 · 검사 · 면담을 성실히 이행한 과정은 진정성을 구체적으로 보여줄 수 있는 근거가 되며, 같은 범위 안에서도 판단에 의미 있는 차이를 만들 수 있습니다. 다만 모든 자료는 재범방지 노력을 보여주는 참고자료이며, 최종 판단은 법원이 사건 전체를 종합하여 결정합니다. 하지만 노력 여하에 따라 결과는 달라질 수 있습니다.',
  },
];

const ProgramCPage: React.FC = () => {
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
    <div className="program-c-page">
      {/* 사이트 공통 헤더 아래에 위치 */}
      <section className="subtop">
        <div className="wrap">
          <div className="crumb">
            HOME &nbsp;›&nbsp; 프로그램 및 비용 &nbsp;›&nbsp; 성범죄 재범방지교육 &nbsp;›&nbsp; <b>C 어드밴스드과정</b>
          </div>

          <div className="prod">
            <div className="thumb">
              <div>
                <span className="chip">ONLINE + LIVE</span>
                <div className="t1">COURSE C · ADVANCED</div>
                <div className="t2">
                  성범죄 · 디지털성범죄
                  <br />
                  재범방지교육
                </div>
                <div className="tags">
                  <span>PAI(또는 TCI) 검사</span>
                  <span>KISD 검사</span>
                  <span className="c">온라인 집중교육</span>
                  <span className="c">맞춤 면담</span>
                </div>
              </div>
              <div className="big">
                <b>C</b>
                <span>
                  <small>ADVANCED COURSE</small>어드밴스드과정
                </span>
              </div>
            </div>

            <div className="pinfo">
              <div className="cat">성범죄 재범방지교육 · COURSE C</div>
              <h1>
                성범죄 · 디지털성범죄 재범방지교육
                <br />C 어드밴스드과정
              </h1>
              <p className="desc">
                B 코어과정에 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담과 재범가능성 심층 의견서가 더해진 과정입니다.
              </p>
              <div className="price">
                <b>500,000원</b>
                <span>VAT 포함</span>
              </div>
              <dl className="spec">
                <div>
                  <dt>교육 방식</dt>
                  <dd>
                    온라인 강의 + <em>실시간 온라인 집중교육(Zoom or 전화)</em>
                  </dd>
                </div>
                <div>
                  <dt>교육 구성</dt>
                  <dd>재범방지 · 준법·책임의식 · 반성·성찰 행동변화교육 + 집중교육</dd>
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
                  <dt>맞춤 면담</dt>
                  <dd>
                    <em>K-SORAS-G 기반 맞춤 면담</em>
                  </dd>
                </div>
                <div>
                  <dt>전문가 소견</dt>
                  <dd>
                    <em>재범가능성 심층 의견서</em>
                  </dd>
                </div>
                <div>
                  <dt>제공 자료</dt>
                  <dd>수료증 포함 18종</dd>
                </div>
                <div>
                  <dt>수강 기간</dt>
                  <dd>최대 30일</dd>
                </div>
                <div>
                  <dt>진행 절차</dt>
                  <dd>7단계</dd>
                </div>
              </dl>
              <div className="total">
                <span>총 결제금액</span>
                <b>500,000원</b>
              </div>
              <div className="acts">
                <a href="tel:050713515463" className="btn btn-g full">
                  C 어드밴스드과정 신청하기 0507-1351-5463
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
            <em>C 어드밴스드과정</em>
          </h2>
          <div className="intro">
            <p>
              성범죄 또는 디지털성범죄와 관련해 <b>재범방지교육, 전문 심리검사, 실시간 집중교육과 전문가 맞춤 면담까지 함께 준비</b>하는 심화 과정입니다.
            </p>
            <p>
              성범죄 재범방지교육, 준법·책임의식 강화교육, 반성·성찰 행동변화교육을 이수한 뒤 <b>PAI 성격평가검사(또는 TCI)와 KISD 검사</b>를 실시합니다. 이어서 전문가와 <b>실시간 온라인 집중교육(Zoom or 전화) 및 K-SORAS-G 기반 맞춤 면담</b>을 진행하고, 교육 · 검사 · 면담 내용을 종합 검토하여 <b>재범가능성 심층 의견서</b>를 작성합니다.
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
                  <td className="in">온라인 동영상 강의 + 실시간 온라인 집중교육(Zoom or 전화)</td>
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
                <tr className="hc">
                  <td>인지행동치료(CBT) 심층 자기점검지</td>
                  <td className="in">
                    포함<span className="bd c">C 추가</span>
                  </td>
                </tr>
                <tr className="hl">
                  <td>심리검사 2종</td>
                  <td className="in">
                    2종 포함<span className="bd">B부터</span>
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
                <tr className="hc">
                  <td>실시간 온라인 집중교육(Zoom or 전화)</td>
                  <td className="in">
                    포함<span className="bd c">C 추가</span>
                  </td>
                </tr>
                <tr className="hc">
                  <td>K-SORAS-G 기반 맞춤 면담</td>
                  <td className="in">
                    포함<span className="bd c">C 추가</span>
                  </td>
                </tr>
                <tr className="hc">
                  <td>전문가 의견서</td>
                  <td className="in">
                    재범가능성 심층 의견서<span className="bd c">C 심화</span>
                  </td>
                </tr>
                <tr>
                  <td>교육 비용</td>
                  <td>
                    <b>500,000원</b>
                  </td>
                </tr>
                <tr>
                  <td>수강 기간</td>
                  <td>결제일로부터 최대 30일</td>
                </tr>
                <tr>
                  <td>제공 자료</td>
                  <td>수료증 4종 · 소감문 · CBT · 문답자료 6종 · 서약 및 사후지원 4종 · 심리평가 · 면담 · 의견서 4종 (총 18종)</td>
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
                <b>01</b>온라인 교육과 심리검사뿐 아니라 전문가의 실시간 집중교육이 필요한 분
              </li>
              <li>
                <b>02</b>자신의 심리적 특성과 성 관련 인식 · 행동 위험요인을 깊이 있게 점검하고 싶은 분
              </li>
              <li>
                <b>03</b>PAI(또는 TCI) · KISD 검사와 K-SORAS-G 기반 맞춤 면담을 함께 진행하려는 분
              </li>
              <li>
                <b>04</b>전문가와 직접 고위험 상황 대처와 재범방지 계획을 점검하고 싶은 분
              </li>
              <li>
                <b>05</b>교육 · 검사 · 면담 · CBT 심층 자기점검지와 심층 의견서를 종합적으로 준비하려는 분
              </li>
            </ul>
          </div>

          <div className="blk">
            <span className="eyebrow">03. Course Features</span>
            <h2 className="h2">
              C 어드밴스드과정의 <em>핵심 특징</em>
            </h2>
            <div className="feat">
              C 어드밴스드과정은 B 코어과정의 온라인 교육, PAI(또는 TCI) · KISD 심리검사에 <b>인지행동치료(CBT) 심층 자기점검지, 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담</b>이 추가된 과정입니다. 전문가가 직접 면담한 내용까지 반영하여, 서면 자료 중심의 B 과정 소견서보다 한층 깊이 있는 <b>재범가능성 심층 의견서</b>를 작성합니다.
            </div>
            <div className="cls">
              <h6>과정 구분 안내</h6>
              사건별 1:1 맞춤 설계가 필요한 경우에는 C 과정 전체를 포함하는 <em>S 스페셜 케어</em>를 전화 상담 후 안내해 드립니다.
            </div>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="banner">
        <div className="wrap">
          <span className="tg">COURSE C · ADVANCED</span>
          <h2>
            교육과 검사에서 끝나지 않고
            <br />
            <em>전문가와 직접 마주하는 과정</em>
          </h2>
          <p>교육으로 돌아보고, 검사로 확인하고, 전문가와의 면담으로 깊이 점검합니다.</p>
          <div className="kpis">
            <div>
              <b>3+1</b>
              <small>온라인 교육 + 집중교육</small>
            </div>
            <div>
              <b>2종+1</b>
              <small>심리검사 + 맞춤 면담</small>
            </div>
            <div>
              <b>18종</b>
              <small>수료 후 제공 자료</small>
            </div>
            <div>
              <b>7단계</b>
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
              C 어드밴스드과정으로
              <br />
              <em>준비할 수 있는 것</em>
            </h2>
            <p className="lead">B 코어과정의 교육 · 심리검사 위에 실시간 집중교육과 맞춤 면담, 심층 의견서가 더해집니다.</p>
          </div>
          <div className="fg">
            <div className="fc">
              <span className="n">01</span>
              <div>
                <small>B 코어과정 구성을 모두 포함하는</small>
                <h4>온라인 교육 · PAI(또는 TCI) &amp; KISD</h4>
              </div>
            </div>
            <div className="fc new c">
              <span className="n">02</span>
              <div>
                <small>전문가가 직접 진행하는</small>
                <h4 data-tag="C 추가">실시간 온라인 집중교육(Zoom or 전화)</h4>
              </div>
            </div>
            <div className="fc new c">
              <span className="n">03</span>
              <div>
                <small>구조화된 면담으로 위험요인을 살피는</small>
                <h4 data-tag="C 추가">K-SORAS-G 기반 맞춤 면담</h4>
              </div>
            </div>
          </div>
          <div className="svs">
            <h5>
              전문가 의견서, <em>B와 C는 이렇게 다릅니다</em>
            </h5>
            <div className="svg">
              <div>
                <span className="k">B 코어과정</span>
                <h6>재범가능성 평가 소견서</h6>
                <ul>
                  <li>온라인 교육 3종 참여 내용</li>
                  <li>소감문 · CBT 기초 작성자료</li>
                  <li>PAI(또는 TCI) · KISD 검사 결과</li>
                  <li>서면 자료 중심의 종합 검토</li>
                </ul>
              </div>
              <div className="c">
                <span className="k">C 어드밴스드과정</span>
                <h6>재범가능성 심층 의견서</h6>
                <ul>
                  <li>B 소견서의 검토 자료 전체</li>
                  <li>
                    <b>인지행동치료(CBT) 심층 자기점검지</b> 작성 내용
                  </li>
                  <li>
                    <b>실시간 온라인 집중교육(Zoom or 전화)</b>에서 확인한 사건 과정 · 고위험 상황
                  </li>
                  <li>
                    <b>K-SORAS-G 기반 맞춤 면담</b>으로 정리한 위험요인 · 보호요인
                  </li>
                  <li>전문가가 직접 면담한 내용을 반영한 개인별 재범방지 계획</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANYTIME */}
      <section className="sec any">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Online · Live</span>
            <h2 className="h2">
              온라인 교육과
              <br />
              <em>실시간 Zoom · 전화로 진행합니다</em>
            </h2>
            <p className="lead">센터 방문 없이 PC와 모바일로 수강하고, 집중교육과 맞춤 면담은 Zoom 또는 전화로 진행합니다.</p>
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
                  <span className="pl">▶</span>온라인 교육 3종<span className="st">수강 완료</span>
                </div>
                <div className="dn">
                  <span className="pl">✎</span>PAI(또는 TCI) &amp; KISD 검사<span className="st">완료</span>
                </div>
                <div className="lz">
                  <span className="pl">●</span>실시간 온라인 집중교육(Zoom or 전화)<span className="st">일정 확정</span>
                </div>
                <div className="lz">
                  <span className="pl">●</span>K-SORAS-G 기반 맞춤 면담<span className="st">대기</span>
                </div>
                <div className="ts">
                  <span className="pl">✎</span>심층 의견서<span className="st">대기</span>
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
                  <h4>24시간 온라인 수강</h4>
                  <p>온라인 교육 3종은 원하는 시간에 PC · 모바일로 들을 수 있습니다.</p>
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
                  <h4>실시간 Zoom · 전화 진행</h4>
                  <p>집중교육과 K-SORAS-G 기반 맞춤 면담은 전문가와 일정을 맞춰 화상으로 진행합니다.</p>
                </div>
              </div>
              <div>
                <span className="n">04</span>
                <div>
                  <h4>개인정보 보호</h4>
                  <p>검사 결과와 면담 내용은 교육 · 평가 목적 외에 사용하지 않습니다.</p>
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
              교육부터 면담, 의견서 발송까지
              <br />
              전문가가 함께합니다
            </h2>
            <p className="lead">신청부터 자료 발급까지 담당자와 전문가가 단계별로 확인하고 안내합니다.</p>
          </div>
          <div className="cg">
            <div className="cc">
              <span className="no">CARE 01</span>
              <h4>신청 전 상담</h4>
              <p>사건 단계와 상황을 듣고 C 과정이 맞는지 먼저 확인합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 02</span>
              <h4>수강 · 검사 · 일정 관리</h4>
              <p>교육 진도와 검사 완료를 확인한 뒤 온라인 집중교육 · 면담 일정을 잡습니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 03</span>
              <h4>실시간 집중교육</h4>
              <p>전문가가 사건 과정과 고위험 상황을 함께 짚고 대처 방법을 교육합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 04</span>
              <h4>심층 의견서 작성 · 발송</h4>
              <p>교육 · 작성자료 · 검사 · 면담 내용을 종합해 심층 의견서를 작성합니다.</p>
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
              C 어드밴스드과정은
              <br />
              <em>
                교육 3종 + 심리검사
                <br />+ 집중교육 · 맞춤 면담 + 심층 의견서
              </em>
              로 구성됩니다
            </h2>
            <p className="lead">B 코어과정의 교육과 심리검사에 실시간 집중교육과 맞춤 면담, 심층 의견서를 더합니다.</p>
          </div>
          <div className="dia">
            <div className="ring" />
            <div className="core">
              <b>C</b>
              <span>어드밴스드과정</span>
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
            <div className="nd n4 ps">
              <small>TEST</small>
              <b>
                PAI(또는 TCI)
                <br />
                &amp; KISD 검사
              </b>
            </div>
            <div className="nd n5 cz">
              <small>LIVE</small>
              <b>
                실시간 온라인
                <br />
                집중교육
              </b>
              <span className="ad">C 추가</span>
            </div>
            <div className="nd n6 cz">
              <small>INTERVIEW</small>
              <b>
                K&#8209;SORAS&#8209;G
                <br />
                기반 맞춤 면담
              </b>
              <span className="ad">C 추가</span>
            </div>
            <div className="nd n7 ps2">
              <small>EXPERT</small>
              <b>
                재범가능성
                <br />
                심층 의견서
              </b>
              <span className="ad">C 심화</span>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE 1 */}
      <section className="msg m1">
        <div className="narrow">
          <div className="qm">“</div>
          <h3>
            “다시는 그러지 않겠습니다.”
            <br />
            <em>그 다짐을 전문가와 함께 점검합니다</em>
          </h3>
          <p>
            혼자 쓰는 반성문으로는 내가 어떤 상황에서 위험해지는지 끝까지 들여다보기 어렵습니다.
            <br />
            C 어드밴스드과정은 전문가와의 실시간 집중교육과 맞춤 면담을 통해
            <br />
            사건의 과정과 고위험 상황, 앞으로의 실천 계획을 함께 확인합니다.
          </p>
        </div>
      </section>

      {/* EDU 4 */}
      <section className="sec">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Basic &amp; Advanced Education</span>
            <h2 className="h2">
              기본 및 집중 교육과정
              <br />
              <em>무엇을 배우나요</em>
            </h2>
            <p className="lead">온라인 교육 3종을 이수한 뒤 실시간 온라인 집중교육(Zoom or 전화)를 함께 진행합니다.</p>
          </div>
          <div className="eg e4">
            <div className="ec">
              <div className="top">
                <small>EDU 01 · ONLINE</small>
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
                <small>EDU 02 · ONLINE</small>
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
                <small>EDU 03 · ONLINE</small>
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
            <div className="ec cz">
              <div className="top">
                <small>EDU 04 · LIVE · C 추가</small>
                <h4>
                  성범죄 재범방지
                  <br />
                  실시간 온라인 집중교육(Zoom or 전화)
                </h4>
              </div>
              <ul>
                <li>전문가가 직접 진행하는 실시간 교육</li>
                <li>사건 발생 과정과 고위험 상황 확인</li>
                <li>성 관련 인식과 행동 패턴 점검</li>
                <li>자기통제와 고위험 상황 대처 교육</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ASSESSMENT */}
      <section className="sec asm" id="assess">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Assessment &amp; Interview</span>
            <h2 className="h2">
              심리평가 · 전문가 면담
              <br />
              <em>심화 검토</em>
            </h2>
            <p className="lead">심리검사 결과에 실시간 집중교육과 맞춤 면담 내용까지 더해 종합적으로 검토합니다.</p>
          </div>
          <div className="ag">
            <div className="ac">
              <span className="lb">
                TEST 01<span className="tg">B부터</span>
              </span>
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
              <span className="lb">
                TEST 02<span className="tg">B부터</span>
              </span>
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
            <div className="ac cz">
              <span className="lb">
                INTERVIEW<span className="tg c">C 추가</span>
              </span>
              <h4>
                K-SORAS-G 기반 맞춤 면담<small>한국 성범죄자 위험성 평가척도(K-SORAS-G) 활용</small>
              </h4>
              <p>
                전문가가 Zoom 또는 전화로 진행하는 맞춤 면담입니다. 재범 관련 위험요인을 구조적으로 살펴보고, 면담 결과를 다른 교육 · 평가자료와 함께 종합적으로 검토합니다.
              </p>
              <ul>
                <li>재범 관련 위험요인 확인</li>
                <li>보호요인과 변화 가능성 확인</li>
                <li>Zoom 또는 전화로 진행</li>
              </ul>
            </div>
            <div className="ac cz">
              <span className="lb">
                CBT ADVANCED<span className="tg c">C 추가</span>
              </span>
              <h4>
                인지행동치료(CBT) 심층 자기점검지<small>Cognitive Behavioral Therapy 심층 자기점검</small>
              </h4>
              <p>
                기본 자기점검지에서 한 단계 나아가 위험 상황별 생각 · 감정 · 행동을 구체적으로 정리하고, 집중교육에서 전문가와 함께 점검합니다.
              </p>
              <ul>
                <li>상황별 인지왜곡 점검</li>
                <li>대처 행동의 구체화</li>
                <li>집중교육에서 함께 점검</li>
              </ul>
            </div>
            <div className="ac wide">
              <div>
                <span className="lb">INTENSIVE EDUCATION &amp; INTERVIEW</span>
                <h4>
                  전문가 집중교육 · 맞춤 면담 → 심층 의견서<small>교육 · 작성자료 · 검사 · 면담 내용 종합 검토</small>
                </h4>
                <p>
                  온라인 교육과 작성 자료, PAI(또는 TCI) &amp; KISD 검사 결과를 바탕으로 전문가가 실시간 집중교육과 맞춤 면담을 진행하고, 그 내용을 모두 종합해 재범가능성 심층 의견서를 작성합니다.
                </p>
              </div>
              <div className="flow">
                <div className="cz">
                  <b>1</b>실시간 온라인 재범방지 집중교육
                </div>
                <div className="cz">
                  <b>2</b>사건 발생 과정 및 고위험 상황 확인
                </div>
                <div className="cz">
                  <b>3</b>성 관련 인식과 행동 패턴 점검
                </div>
                <div className="cz">
                  <b>4</b>자기통제 및 고위험 상황 대처교육
                </div>
                <div className="cz">
                  <b>5</b>K-SORAS-G 기반 맞춤 면담
                </div>
                <div className="cz">
                  <b>6</b>개인별 재범방지 실천계획 점검
                </div>
                <div className="cz">
                  <b>7</b>재범가능성 심층 의견서 작성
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
            교육, 검사, 그리고
            <br />
            <em>전문가와 마주한 시간</em>
          </h3>
          <p>C 어드밴스드과정의 결과 자료는 다섯 가지를 함께 보여줍니다.</p>
          <div className="lines">
            <div>
              <b>교육</b>재범방지 · 준법·책임의식 · 반성·성찰 행동변화교육과 집중교육을 이수한 기록
            </div>
            <div>
              <b>실천</b>CBT 기본 자기점검지 · 심층 자기점검지와 재범방지 행동변화 계획서
            </div>
            <div>
              <b>검사</b>PAI(또는 TCI) &amp; KISD 검사로 확인한 나의 심리적 특성
            </div>
            <div>
              <b>면담</b>전문가와 진행한 K-SORAS-G 기반 맞춤 면담
            </div>
            <div>
              <b>의견</b>이 모두를 종합 검토한 전문가의 재범가능성 심층 의견서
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
              <em>준비 자료 18종</em>
            </h2>
            <p className="lead">
              온라인 교육과 작성과제, PAI(또는 TCI) &amp; KISD 심리평가, 실시간 온라인 집중교육(Zoom or 전화) 및 K-SORAS-G 기반 맞춤 면담을 완료하면 총 18종의 결과자료를 제공합니다.
            </p>
          </div>
          <div className="mbox">
            <div className="mhd">
              <h4>
                C 어드밴스드과정 제공 자료<span>18종</span>
              </h4>
              <p>교육 · 검사 · 면담 완료 및 자료 제출 확인 후 발급</p>
            </div>
            <div className="mgrp">
              <h6>
                A. 교육 수료증<i>4종</i>
              </h6>
              <div className="chk">
                <div className="add c" data-tag="C 추가">
                  성범죄 재범방지 집중교육 수료증 1부
                </div>
                <div>성범죄 재범방지교육 수료증 1부</div>
                <div>준법·책임의식 강화교육 수료증 1부</div>
                <div>반성·성찰 행동변화교육 수료증 1부</div>
              </div>
            </div>
            <div className="mgrp">
              <h6>
                B. 교육 · 인지행동 · 반성·성찰 자료<i>6종</i>
              </h6>
              <div className="chk">
                <div>성범죄 재범방지교육 소감문 1부</div>
                <div>준법·책임의식 강화교육 이수 소감문 1부</div>
                <div>인지행동치료(CBT) 기본 자기점검지 1부</div>
                <div className="add c" data-tag="C 추가">
                  인지행동치료(CBT) 심층 자기점검지 1부
                </div>
                <div>인지행동치료(CBT) 기반 재범방지 행동변화 계획서 1부</div>
                <div>반성·성찰 행동변화교육 문답자료 1부</div>
              </div>
            </div>
            <div className="mgrp">
              <h6>
                C. 재범방지 서약 및 사후지원<i>4종</i>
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
                D. 심리평가 · 맞춤 면담 · 전문가 의견자료<i>4종</i>
              </h6>
              <div className="chk">
                <div className="add" data-tag="B부터">
                  <span>
                    PAI 성격평가검사(또는 TCI) 결과자료 1부<small>온라인 또는 모바일 검사 실시 후 결과자료 제공</small>
                  </span>
                </div>
                <div className="add" data-tag="B부터">
                  <span>
                    KISD 검사 결과자료 1부<small>온라인 또는 모바일 검사 실시 후 결과자료 제공</small>
                  </span>
                </div>
                <div className="add c" data-tag="C 추가">
                  <span>
                    K-SORAS-G 기반 맞춤 면담 자료 1부<small>전문가 면담을 통해 확인한 관련 위험요인 및 보호요인 정리</small>
                  </span>
                </div>
                <div className="add c" data-tag="C 심화">
                  <span>
                    재범가능성 심층 의견서 1부<small>교육 · CBT 작성자료 · PAI(또는 TCI) · KISD · 온라인 집중교육 및 K-SORAS-G 기반 맞춤 면담 내용을 종합하여 작성</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="mnote">
              사건별 1:1 맞춤 케어가 필요하다면 C 과정 전체를 포함하는 S 스페셜 케어를 전화 상담으로 안내해 드립니다.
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
              C 어드밴스드과정
              <br />
              <em>진행 절차</em>
            </h2>
            <p className="lead">녹색은 B 코어과정부터, 금색은 C 어드밴스드과정에서 더해지는 절차입니다.</p>
            <div className="lg">
              <span className="b">B 코어과정부터</span>
              <span className="c">C 어드밴스드과정 추가</span>
            </div>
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
                <p>소감문 · CBT 기본 자기점검지 · 심층 자기점검지</p>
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
            <div className="st c">
              <div className="no">05</div>
              <div>
                <h5>
                  온라인 성범죄
                  <br />
                  집중교육 진행
                </h5>
                <p>Zoom or 전화 · 맞춤 면담</p>
              </div>
            </div>
            <div className="st c">
              <div className="no">06</div>
              <div>
                <h5>
                  심층 의견서
                  <br />
                  작성 및 발송
                </h5>
                <p>전문가 종합 검토</p>
              </div>
            </div>
            <div className="st">
              <div className="no">07</div>
              <div>
                <h5>
                  교육 종료 및
                  <br />
                  자료 발급
                </h5>
                <p>18종 자료 수령</p>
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
                <th>수강 기간</th>
                <td>결제일로부터 최대 30일 동안 이용할 수 있습니다.</td>
              </tr>
              <tr>
                <th>검사 · 집중교육 안내</th>
                <td>
                  온라인 교육 이수와 자료 제출이 확인되면 PAI(또는 TCI) &amp; KISD 검사 링크를 카카오톡 채널로 안내하고, 검사 완료 후 온라인 집중교육 · 맞춤 면담 일정을 조율해 드립니다.
                </td>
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
                  <th>
                    <div className="hd">
                      <b>B</b>
                      <span>코어</span>
                      <small>320,000원</small>
                    </div>
                  </th>
                  <th className="on">
                    <div className="hd">
                      <em>현재 과정</em>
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
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>준법·책임의식 강화교육</th>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>반성·성찰 행동변화교육</th>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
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
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>인지행동치료(CBT) 심층 자기점검지</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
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
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>KISD 성일탈검사</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>전문가 소견서 · 의견서</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td>
                    <span className="tx">평가 소견서</span>
                  </td>
                  <td className="on">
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
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>K-SORAS-G 기반 맞춤 면담</th>
                  <td>
                    <i className="no" />
                  </td>
                  <td>
                    <i className="no" />
                  </td>
                  <td className="on">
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
                  <td>
                    <strong>15종</strong>
                  </td>
                  <td className="on">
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
            <div>
              <b>B 코어</b>
              <span>A 구성에 PAI(또는 TCI) &amp; KISD 심리검사와 평가 소견서가 추가됩니다.</span>
            </div>
            <div className="on">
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
            <div className="cm">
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
              <Link to="/program/b">B 과정 자세히 보기 →</Link>
            </div>
            <div className="cm on">
              <div className="lt">C</div>
              <h5>어드밴스드과정</h5>
              <div className="pr">500,000원</div>
              <ul>
                <li>B 과정 전체</li>
                <li>실시간 온라인 집중교육(Zoom or 전화)</li>
                <li>K-SORAS-G 기반 맞춤 면담</li>
                <li>심층 의견서 · 수료 자료 18종</li>
              </ul>
            </div>
            <div className="cm s sp">
              <span className="pm">PREMIUM 1:1</span>
              <div className="lt">S</div>
              <h5>스페셜 케어</h5>
              <div className="pr">비용: 상담 후 개별 설계</div>
              <p className="pd">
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
              <a href="tel:050713515463" className="pbtn">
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
              <li>교육 이수 자료와 의견서는 재범방지 노력을 보여주는 참고자료이며, 감형이나 처분 결과를 보장하지 않습니다.</li>
              <li>법원 · 검찰 제출 여부와 시기는 담당 변호인과 상의하시기 바랍니다.</li>
              <li>소감문 · CBT 양식과 심리검사는 본인이 직접 작성 · 응답해야 하며, 대리 작성은 허용되지 않습니다.</li>
              <li>온라인 집중교육과 K-SORAS-G 기반 맞춤 면담은 정해진 일정에 본인이 직접 실시간으로 참여해야 합니다.</li>
              <li>심층 의견서는 검사 결과, 제출 자료와 면담 내용에 근거해 작성되며, 특정 내용으로 작성해 달라는 요청은 반영할 수 없습니다.</li>
              <li>수강 기간은 결제일로부터 최대 30일이며, 수강 시작 후 환불 기준은 신청 시 안내되는 환불 규정을 따릅니다.</li>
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
              C 어드밴스드과정 신청하기 0507-1351-5463
            </a>
          </div>
          <div className="ph">
            <small>CALL CENTER</small>0507-1351-5463
          </div>
        </div>
      </section>

      <footer className="pc-footer">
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

export default ProgramCPage;
