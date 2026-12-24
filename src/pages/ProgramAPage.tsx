import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_TABS = [
  { id: 'info', label: '상세정보' },
  { id: 'edu', label: '교육 구성' },
  { id: 'mats', label: '제공 자료' },
  { id: 'process', label: '진행 절차' },
  { id: 'compare', label: '과정 비교' },
  { id: 'faq', label: 'FAQ' },
] as const;

const FAQ_ITEMS = [
  {
    q: 'A 베이직과정만으로 충분한가요?',
    a: '교육 이수 자료가 주로 필요한 경우에는 A 과정으로 시작할 수 있습니다. PAI(또는 TCI) & KISD 검사 결과나 재범가능성 평가 소견서가 필요한 상황이라면 B 코어과정 이상을 권합니다. 신청 전 상담에서 상황에 맞는 과정을 안내해 드립니다.',
  },
  {
    q: '수강 기간은 얼마나 걸리나요?',
    a: '온라인 강의라 일정은 본인이 조절할 수 있습니다. 제출 기한이 정해져 있다면 신청 시 알려 주세요. 기한에 맞춰 진행 일정을 안내해 드립니다.',
  },
  {
    q: '모바일로도 수강할 수 있나요?',
    a: '네. PC와 스마트폰 모두 브라우저에서 바로 수강할 수 있으며, 별도 프로그램 설치는 필요하지 않습니다.',
  },
  {
    q: 'A 과정을 듣다가 상위 과정으로 바꿀 수 있나요?',
    a: '가능합니다. 진행 중 B · C 과정으로 변경하실 경우 차액만 결제하시면 되고, 이미 이수한 교육은 그대로 인정됩니다.',
  },
  {
    q: '자료는 어떻게 받나요?',
    a: '교육을 마치고 작성 자료를 카카오톡 채널로 제출하시면, 확인 후 수료증과 제공 자료를 발급해 드립니다.',
  },
];

const ProgramAPage: React.FC = () => {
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
    <div className="program-a-page">
      {/* 사이트 공통 헤더 아래에 위치 */}
      <section className="subtop">
        <div className="wrap">
          <div className="crumb">
            HOME &nbsp;›&nbsp; 프로그램 및 비용 &nbsp;›&nbsp; 성범죄 재범방지교육 &nbsp;›&nbsp; <b>A 베이직과정</b>
          </div>

          <div className="prod">
            <div className="thumb">
              <span className="chip">ONLINE</span>
              <div>
                <div className="t1">COURSE A · BASIC</div>
                <div className="t2">
                  성범죄 · 디지털성범죄
                  <br />
                  재범방지교육
                </div>
              </div>
              <div className="big">
                <b>A</b>
                <span>
                  <small>BASIC COURSE</small>베이직과정
                </span>
              </div>
            </div>

            <div className="pinfo">
              <div className="cat">성범죄 재범방지교육 · COURSE A</div>
              <h1>
                성범죄 · 디지털성범죄 재범방지교육
                <br />A 베이직과정
              </h1>
              <p className="desc">
                온라인 교육 3종과 인지행동치료(CBT) 기반 실천자료로 재범방지교육의 기본을 이수하는 과정입니다.
              </p>
              <div className="price">
                <b>200,000원</b>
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
                  <dt>제공 자료</dt>
                  <dd>수료증 포함 12종</dd>
                </div>
                <div>
                  <dt>진행 절차</dt>
                  <dd>5단계</dd>
                </div>
              </dl>
              <div className="total">
                <span>총 결제금액</span>
                <b>200,000원</b>
              </div>
              <div className="acts">
                <a href="tel:050713515463" className="btn btn-g full">
                  A 베이직과정 신청하기 0507-1351-5463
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
            <em>A 베이직과정</em>
          </h2>
          <div className="intro">
            <p>
              성범죄 또는 디지털성범죄와 관련해 <b>재범방지교육의 기본을 온라인으로 이수</b>하는 입문 과정입니다.
            </p>
            <p>
              성범죄 재범방지교육, 준법·책임의식 강화교육, 반성·성찰 행동변화교육을 통해 사건으로 이어진 잘못된 생각과 행동을 점검하고, 인지행동치료(CBT) 양식을 활용해 같은 일을 반복하지 않기 위한 구체적인 실천계획을 세웁니다.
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
                  <td className="in">기본 자기점검지 · 재범방지 행동 변화 계획서 포함</td>
                </tr>
                <tr>
                  <td>심리검사 2종 (PAI 성격평가검사 또는 TCI · KISD 성일탈검사)</td>
                  <td className="no">미포함 (B 코어과정부터)</td>
                </tr>
                <tr>
                  <td>재범가능성 평가 소견서</td>
                  <td className="no">미포함 (B 코어과정부터)</td>
                </tr>
                <tr>
                  <td>인지행동치료(CBT) 심층 자기점검지</td>
                  <td className="no">미포함 (C 어드밴스드과정부터)</td>
                </tr>
                <tr>
                  <td>실시간 온라인 집중교육(Zoom or 전화) · K-SORAS-G 기반 맞춤 면담</td>
                  <td className="no">미포함 (C 어드밴스드과정부터)</td>
                </tr>
                <tr>
                  <td>교육 비용</td>
                  <td>
                    <b>200,000원</b>
                  </td>
                </tr>
                <tr>
                  <td>제공 자료</td>
                  <td>수료증 3종 · 소감문 · CBT · 문답자료 5종 · 서약 및 후속관리 4종 (총 12종)</td>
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
                <b>01</b>성범죄 · 디지털성범죄와 관련해 기본 재범방지교육 이수가 필요한 분
              </li>
              <li>
                <b>02</b>심리검사나 전문가 면담 전에 온라인 교육부터 시작하고 싶은 분
              </li>
              <li>
                <b>03</b>사건에 이르기까지의 내 생각과 판단을 차분히 돌아보고 싶은 분
              </li>
              <li>
                <b>04</b>준법의식과 재범방지 행동계획을 체계적으로 정리하고 싶은 분
              </li>
              <li>
                <b>05</b>교육 수료증, 소감문, CBT 실천자료를 준비해야 하는 분
              </li>
            </ul>
          </div>

          <div className="blk">
            <span className="eyebrow">03. Course Features</span>
            <h2 className="h2">
              A 베이직과정의 <em>핵심 특징</em>
            </h2>
            <div className="feat">
              A 베이직과정은 별도의 심리검사나 전문가 면담 없이, <b>온라인 동영상 교육과 기본 재범방지 실천자료</b>로 구성됩니다. 재범방지교육을 처음 시작하거나 기본 교육 이수가 우선 필요한 경우에 알맞은 과정입니다.
            </div>
            <div className="cls">
              <h6>과정 구분 안내</h6>
              A 베이직과정에는 심리검사와 재범가능성 평가 소견서가 포함되지 않습니다. PAI(또는 TCI) &amp; KISD 검사와 평가 소견서는{' '}
              <em>B 코어과정</em>부터, 실시간 온라인 집중교육(Zoom or 전화)과 K-SORAS-G 기반 맞춤 면담은 <em>C 어드밴스드과정</em>에 포함됩니다.
            </div>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="banner">
        <div className="wrap">
          <span className="tg">COURSE A · BASIC</span>
          <h2>
            반성의 첫걸음을
            <br />
            <em>기록으로 남기는 과정</em>
          </h2>
          <p>무엇이 잘못이었는지 이해하고, 같은 일을 반복하지 않기 위한 기준을 세웁니다.</p>
          <div className="kpis">
            <div>
              <b>3종</b>
              <small>온라인 교육</small>
            </div>
            <div>
              <b>12종</b>
              <small>수료 후 제공 자료</small>
            </div>
            <div>
              <b>5단계</b>
              <small>진행 절차</small>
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
              언제, 어디서든
              <br />
              <em>내 일정에 맞춰 수강합니다</em>
            </h2>
            <p className="lead">센터 방문 없이 PC와 모바일로 수강하고, 수강 이력은 자동으로 기록됩니다.</p>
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
                <div>
                  <span className="pl">▶</span>반성·성찰 행동변화교육<span className="st">수강 중</span>
                </div>
              </div>
              <div className="prog">
                <i />
              </div>
              <small>전체 진도율 66%</small>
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
                  <h4>PC · 모바일 지원</h4>
                  <p>별도 프로그램 설치 없이 브라우저에서 바로 수강합니다.</p>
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
                  <p>수강 정보와 제출 자료는 교육 목적 외에 사용하지 않습니다.</p>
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
              교육만 듣고 끝나지 않도록
              <br />
              과정 전체를 함께 관리합니다
            </h2>
            <p className="lead">신청부터 자료 발급까지 담당자가 단계별로 확인하고 안내합니다.</p>
          </div>
          <div className="cg">
            <div className="cc">
              <span className="no">CARE 01</span>
              <h4>신청 전 상담</h4>
              <p>사건 단계와 상황을 듣고 지금 필요한 과정이 맞는지 먼저 확인합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 02</span>
              <h4>수강 진행 관리</h4>
              <p>진도가 멈춰 있으면 안내 메시지로 남은 일정을 알려 드립니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 03</span>
              <h4>작성 자료 검토</h4>
              <p>소감문과 CBT 양식이 형식적으로 작성되지 않도록 작성 방향을 안내합니다.</p>
            </div>
            <div className="cc">
              <span className="no">CARE 04</span>
              <h4>후속관리 연계</h4>
              <p>교육 종료 후에도 필요한 경우 상위 과정이나 개인상담으로 연결합니다.</p>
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
              A 베이직과정은
              <br />
              <em>세 가지 교육</em>으로 구성됩니다
            </h2>
            <p className="lead">범죄에 대한 이해, 법을 지키는 태도, 나 자신에 대한 성찰을 함께 다룹니다.</p>
          </div>
          <div className="dia">
            <div className="ring" />
            <div className="core">
              <b>A</b>
              <span>베이직과정</span>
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
          </div>
        </div>
      </section>

      {/* MESSAGE 1 */}
      <section className="msg m1">
        <div className="narrow">
          <div className="qm">“</div>
          <h3>
            “그때는 별일 아니라고 생각했습니다.”
            <br />
            <em>그 생각이 바뀌는 데서 변화가 시작됩니다</em>
          </h3>
          <p>
            성범죄 · 디지털성범죄는 순간의 충동이나 잘못된 인식에서 시작되는 경우가 많습니다.
            <br />
            무엇이 문제였는지 정확히 이해하지 못하면, 같은 상황에서 같은 선택을 반복할 수 있습니다.
            <br />A 베이직과정은 그 출발점이 되는 이해를 다룹니다.
          </p>
        </div>
      </section>

      {/* MESSAGE 2 */}
      <section className="msg m2">
        <div className="narrow">
          <h3>
            한 번의 선택이
            <br />
            <em>삶의 많은 부분을 바꿉니다</em>
          </h3>
          <p>사건 이후에는 법적 절차뿐 아니라 가족, 직장, 인간관계까지 영향을 받습니다.</p>
          <div className="lines">
            <div>
              <b>법적</b>수사 · 재판 절차와 처벌, 보안처분에 대한 부담
            </div>
            <div>
              <b>관계</b>가족과 주변 사람들의 신뢰 회복이라는 과제
            </div>
            <div>
              <b>생활</b>직장 · 사회생활에서 겪게 되는 제약과 불안
            </div>
            <div>
              <b>심리</b>죄책감, 불안, 수치심 속에서 흔들리는 일상
            </div>
          </div>
          <p className="msg-mt">
            지금 해야 할 일은 상황을 피하는 것이 아니라,
            <br />
            책임을 인정하고 다시 반복하지 않을 준비를 하는 것입니다.
          </p>
        </div>
      </section>

      {/* EDU 3 */}
      <section className="sec">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Online Education</span>
            <h2 className="h2">
              세 가지 온라인 교육에서
              <br />
              <em>무엇을 배우나요</em>
            </h2>
          </div>
          <div className="eg">
            <div className="ec">
              <div className="top">
                <small>EDU 01</small>
                <h4>성범죄 재범방지교육</h4>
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
                <h4>준법·책임의식 강화교육</h4>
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
                <h4>반성·성찰 행동변화교육</h4>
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

      {/* MESSAGE 3 */}
      <section className="msg m3">
        <div className="narrow">
          <h3>
            반성은 말보다
            <br />
            <em>구체적인 계획</em>으로 증명됩니다
          </h3>
          <p>
            A 베이직과정은 CBT 기본 자기점검지와 재범방지 행동 변화 계획서를 통해
            <br />
            어떤 상황이 위험한지, 그때 어떻게 다르게 행동할지를 직접 적어 보게 합니다.
            <br />
            스스로 작성한 계획은 교육이 끝난 뒤에도 생활의 기준이 됩니다.
          </p>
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
              <em>준비 자료 12종</em>
            </h2>
            <p className="lead">교육 참여와 재범방지 노력을 정리한 자료로, 제출용 참고자료로 활용할 수 있습니다.</p>
          </div>
          <div className="mbox">
            <div className="mhd">
              <h4>
                A 베이직과정 제공 자료<span>12종</span>
              </h4>
              <p>온라인 교육과 작성과제를 마치면 교육 이수 내용과 재범방지 실천계획을 정리한 결과자료를 드립니다.</p>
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
                <div>인지행동치료(CBT) 기반 재범방지 행동 변화 계획서 1부</div>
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
            <div className="mnote">
              PAI(또는 TCI) &amp; KISD 검사 결과자료와 재범가능성 평가 소견서가 필요하다면 B 코어과정 이상을 선택해 주세요.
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
              A 베이직과정
              <br />
              <em>진행 절차</em>
            </h2>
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
            <div className="st">
              <div className="no">04</div>
              <div>
                <h5>
                  카톡채널
                  <br />
                  자료 제출
                </h5>
                <p>작성 자료 확인</p>
              </div>
            </div>
            <div className="st">
              <div className="no">05</div>
              <div>
                <h5>
                  교육 종료 및
                  <br />
                  자료 발급
                </h5>
                <p>12종 자료 수령</p>
              </div>
            </div>
          </div>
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
                  <th className="on">
                    <div className="hd">
                      <em>현재 과정</em>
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
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>준법·책임의식 강화교육</th>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>반성·성찰 행동변화교육</th>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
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
                  <th>인지행동치료(CBT) 기반 재범방지 행동 변화 계획서</th>
                  <td className="on">
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>인지행동치료(CBT) 심층 자기점검지</th>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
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
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>KISD 성일탈검사</th>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>전문가 소견서 · 의견서</th>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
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
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
                    <i className="no" />
                  </td>
                  <td>
                    <i className="ok" />
                  </td>
                </tr>
                <tr>
                  <th>K-SORAS-G 기반 맞춤 면담</th>
                  <td className="on">
                    <i className="no" />
                  </td>
                  <td>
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
                  <td className="on">
                    <strong>12종</strong>
                  </td>
                  <td>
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
            <div className="on">
              <b>A 베이직</b>
              <span>재범방지 교육 3종과 CBT 및 기본적인 재범방지 실천자료로 구성됩니다.</span>
            </div>
            <div>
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
            <div className="cm on">
              <div className="lt">A</div>
              <h5>베이직과정</h5>
              <div className="pr">200,000원</div>
              <ul>
                <li>온라인 교육 3종</li>
                <li>CBT 기본 자기점검지 · 행동 변화 계획서</li>
                <li>수료 자료 12종</li>
                <li className="x">심리검사</li>
                <li className="x">평가 소견서</li>
              </ul>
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
              <li>교육 이수 자료는 재범방지 노력을 보여주는 참고자료이며, 감형이나 처분 결과를 보장하지 않습니다.</li>
              <li>법원 · 검찰 제출 여부와 시기는 담당 변호인과 상의하시기 바랍니다.</li>
              <li>소감문과 CBT 양식은 본인이 직접 작성해야 하며, 대리 작성은 허용되지 않습니다.</li>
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
          <p>성범죄 재범방지교육 · 양형자료 지원센터 MHS가 그 첫걸음을 함께합니다.</p>
          <div className="acts2">
            <a href="tel:050713515463" className="btn btn-g">
              A 베이직과정 신청하기 0507-1351-5463
            </a>
          </div>
          <div className="ph">
            <small>CALL CENTER</small>0507-1351-5463
          </div>
        </div>
      </section>

      <footer className="pa-footer">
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

export default ProgramAPage;
