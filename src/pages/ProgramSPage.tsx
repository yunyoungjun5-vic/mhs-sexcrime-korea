import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_TABS = [
  { id: 'info', label: '상세정보' },
  { id: 'who', label: '권장 대상' },
  { id: 'design', label: '설계 방식' },
  { id: 'opts', label: '맞춤 구성' },
  { id: 'docs', label: '제공 서류' },
  { id: 'process', label: '진행 절차' },
  { id: 'faq', label: 'FAQ' },
] as const;

const FAQ_ITEMS = [
  {
    q: '왜 비용이 정해져 있지 않나요?',
    a: 'S 스페셜 케어는 사람마다 필요한 상담 회기, 검사, 교육, 서류가 모두 다르기 때문에 미리 정한 금액이 없습니다. 상담을 통해 구성을 함께 정한 뒤, 센터의 항목별 산출 기준에 따라 비용을 안내해 드립니다.',
  },
  {
    q: 'C 어드밴스드과정과 무엇이 다른가요?',
    a: 'C 과정은 정해진 구성으로 진행되는 과정입니다. S 스페셜 케어는 C 과정 전체를 기본으로 하되, 대표원장 1:1 개인상담, 추가 심리검사, 반성문 · 탄원 관련 자료 작성 지도, 가족 상담 · 교육, 추가 교육 등을 사건과 심리 상황에 맞춰 더하는 맞춤 과정입니다.',
  },
  {
    q: '범죄가 중하거나 동종 재범인 경우에도 상담받을 수 있나요?',
    a: '네. 오히려 이런 경우에 S 스페셜 케어를 권합니다. 사건의 무게와 반복의 원인을 깊이 살펴, 그에 맞는 상담과 교육, 서류 구성을 설계합니다.',
  },
  {
    q: '가족도 함께 참여할 수 있나요?',
    a: '네. 부모(양육자) 심리상담과 양육자 교육을 함께 진행할 수 있으며, 진행 내용은 확인서와 소견서 등으로 정리해 드립니다.',
  },
  {
    q: '대면 상담과 비대면 상담 중 선택할 수 있나요?',
    a: '네. 개인상담과 가족 상담은 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) 중에서 선택할 수 있습니다. 구체적인 방식과 일정은 상담 시 안내해 드립니다.',
  },
  {
    q: '구치소에 수감 중인 경우에도 가능한가요?',
    a: '수감 중인 경우에도 교육 · 상담과 서류 준비를 지원합니다. 진행 방법은 상황에 따라 다르므로 전화 상담 시 자세히 안내해 드립니다.',
  },
  {
    q: 'S 스페셜 케어가 양형에 도움이 되나요?',
    a: '한 사건의 양형에는 하한선과 상한선이 있고, 그 범위 안에서 반성의 정도와 재범방지를 위한 노력 등 여러 사정이 함께 고려됩니다. 재범방지교육과 상담, 심리검사를 성실히 이행한 경우와 그렇지 않은 경우는 진정성 측면에서 보여줄 수 있는 차이가 큽니다. 이러한 노력 여하에 따라 같은 범위 안에서도 하한에 가까워지느냐, 상한에 가까워지느냐의 차이가 생길 수 있습니다. 다만 모든 자료는 재범방지 노력을 보여주는 참고자료이며, 최종 판단은 법원이 사건 전체를 종합하여 결정합니다. 그럼에도 어떻게 준비하고 얼마나 성실히 노력하느냐에 따라 결과는 충분히 달라질 수 있습니다.',
  },
];

const ProgramSPage: React.FC = () => {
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
    <div className="program-s-page">
      {/* 사이트 공통 헤더 아래에 위치 */}
      <section className="subtop">
        <div className="wrap">
          <div className="crumb">
            HOME &nbsp;›&nbsp; 프로그램 및 비용 &nbsp;›&nbsp; 성범죄 재범방지교육 &nbsp;›&nbsp; <b>S 스페셜 케어</b>
          </div>

          <div className="prod">
            <div className="thumb sx">
              <div>
                <span className="chip">PREMIUM 1:1</span>
                <div className="t1">COURSE S · SPECIAL CARE</div>
                <div className="t2">
                  성범죄 · 디지털성범죄
                  <br />
                  재범방지 맞춤 케어
                </div>
                <div className="tags">
                  <span>C 과정 전체 포함</span>
                  <span>대표원장 1:1</span>
                  <span>사건 · 심리 맞춤 설계</span>
                </div>
              </div>
              <div className="big">
                <b>S</b>
                <span>
                  <small>SPECIAL CARE</small>스페셜 케어
                </span>
              </div>
            </div>

            <div className="pinfo sx">
              <div className="cat">성범죄 재범방지교육 · COURSE S</div>
              <h1>
                성범죄 · 디지털성범죄 재범방지교육
                <br />S 스페셜 케어
              </h1>
              <p className="desc">
                정해진 과정이 아닌, 한 사람의 사건과 심리 상황에 맞춰 설계하는 1:1 맞춤 과정입니다.
              </p>
              <div className="price sx">
                <b>비용: 상담 후 개별 설계</b>
              </div>
              <dl className="spec">
                <div>
                  <dt>기본 구성</dt>
                  <dd>C 어드밴스드과정 전체 포함</dd>
                </div>
                <div>
                  <dt>맞춤 구성</dt>
                  <dd>
                    <em className="gd">개인상담 · 추가 심리검사 · 자료 작성 지도 · 가족 상담 · 추가 교육</em>
                  </dd>
                </div>
                <div>
                  <dt>진행 방식</dt>
                  <dd>온라인 강의 + 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) · 구성에 따라</dd>
                </div>
                <div>
                  <dt>설계 · 진행</dt>
                  <dd>대표원장 1:1</dd>
                </div>
                <div>
                  <dt>비용</dt>
                  <dd>선택 구성에 따라 상담 시 개별 안내</dd>
                </div>
              </dl>
              <div className="acts">
                <a href="tel:050713515463" className="btn btn-gd full">
                  1:1 상담 신청 0507-1351-5463
                </a>
              </div>
              <p className="tel">
                상담 전화 <a href="tel:050713515463">0507-1351-5463</a> · 사건과 상황을 먼저 듣고 필요한 구성을 안내해 드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav className="tnav sx">
        <div className="wrap">
          {NAV_TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className={activeNav === tab.id ? 'on' : ''}
              onClick={(e) => handleNavClick(e, tab.id)}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>

      {/* INFO */}
      <section className="sec" id="info">
        <div className="narrow">
          <span className="eyebrow eyebrow-gold">MHS Special Care Program</span>
          <h2 className="h2">
            성범죄 · 디지털성범죄 재범방지교육
            <br />
            <em className="em-gold">S 스페셜 케어</em>
          </h2>
          <div className="intro">
            <p>
              같은 죄명이라도 사건에 이르게 된 경위와 심리 상태, 놓인 상황은 사람마다 다릅니다. S 스페셜 케어는{' '}
              <b>정해진 틀에 사람을 맞추지 않고, 한 사람에게 꼭 필요한 준비를 처음부터 함께 설계</b>하는 1:1 맞춤 과정입니다.
            </p>
            <p>
              C 어드밴스드과정의 교육 · 심리검사 · Zoom 심화교육 · 평가면담을 기본으로, 사건의 성격과 진행 단계, 내담자의 심리적 특성을 종합적으로 검토하여{' '}
              <b>개인상담, 추가 심리검사, 자료 작성 지도, 가족 상담과 추가 교육</b>을 필요한 만큼 더합니다.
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
                  <td>기본 구성</td>
                  <td className="in">
                    C 어드밴스드과정 전체 (교육 · 심리검사 · Zoom 심화교육 · K-SORAS-G 평가면담)
                  </td>
                </tr>
                <tr className="hc">
                  <td>대표원장 1:1 개인상담</td>
                  <td className="in">필요 회기만큼 추가 · 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해)</td>
                </tr>
                <tr className="hc">
                  <td>추가 심리검사</td>
                  <td className="in">MMPI · 교류분석 검사 등</td>
                </tr>
                <tr className="hc">
                  <td>자료 작성 지도</td>
                  <td className="in">반성문 · 탄원 관련 자료</td>
                </tr>
                <tr className="hc">
                  <td>가족 상담 · 가족 교육</td>
                  <td className="in">부모(양육자) 상담 및 양육자 교육</td>
                </tr>
                <tr className="hc">
                  <td>추가 교육</td>
                  <td className="in">성인지 감수성 회복 교육 · 성인지 왜곡 교정 교육 등</td>
                </tr>
                <tr>
                  <td>진행 방식</td>
                  <td>온라인 강의 + 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) · 구성에 따라</td>
                </tr>
                <tr>
                  <td>비용</td>
                  <td>
                    <b>선택 구성에 따라 상담 후 개별 안내</b>
                  </td>
                </tr>
                <tr>
                  <td>신청 방법</td>
                  <td>전화 상담 0507-1351-5463</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WHO */}
      <section className="sec sec-bg" id="who">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow eyebrow-gold">Recommended For</span>
            <h2 className="h2">
              이런 경우
              <br />
              <em className="em-gold">S 스페셜 케어를 권합니다</em>
            </h2>
            <p className="lead">
              정해진 과정만으로는 충분한 준비가 어렵다고 판단되는 경우, 1:1 맞춤 설계가 필요합니다.
            </p>
          </div>
          <div className="who">
            <div>
              <b>01</b>
              <h4>범죄가 중한 경우</h4>
              <p>사건의 무게가 큰 만큼, 재범방지를 위한 노력도 더 깊고 구체적으로 준비되어야 합니다.</p>
            </div>
            <div>
              <b>02</b>
              <h4>동종 재범인 경우</h4>
              <p>
                같은 잘못이 반복된 데에는 이유가 있습니다. 반복의 고리를 끊기 위한 근본적인 점검과 변화가 필요합니다.
              </p>
            </div>
            <div>
              <b>03</b>
              <h4>사건 경위가 복잡한 경우</h4>
              <p>
                여러 사건이 얽혀 있거나 경위가 복잡해, 사건별로 세심한 검토와 맞춤 구성이 필요한 경우입니다.
              </p>
            </div>
            <div>
              <b>04</b>
              <h4>심리적 어려움이 큰 경우</h4>
              <p>
                불안 · 우울 · 충동 조절 등 심리적 어려움이 커, 교육과 함께 전문적인 개인상담이 필요한 경우입니다.
              </p>
            </div>
            <div>
              <b>05</b>
              <h4>가족의 동참이 필요한 경우</h4>
              <p>
                가족이 함께 재범방지에 힘쓰고 있음을 보여주어야 할 때, 가족 상담과 양육자 교육을 함께 진행합니다.
              </p>
            </div>
            <div>
              <b>06</b>
              <h4>C 과정 이상의 준비가 필요한 경우</h4>
              <p>C 어드밴스드과정의 구성만으로는 부족하다고 판단될 때, 필요한 항목을 더해 설계합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="banner sx">
        <div className="wrap">
          <span className="tg">COURSE S · SPECIAL CARE</span>
          <h2>
            정해진 과정이 아닌,
            <br />
            <em>한 사람을 위한 설계</em>
          </h2>
          <p>
            사건의 성격과 진행 단계, 내담자의 심리적 상태를 면밀히 살핀 뒤
            <br />그 사람에게 가장 필요한 준비를 함께 설계합니다.
          </p>
          <div className="kpis">
            <div>
              <b>C 전체</b>
              <small>기본 구성 포함</small>
            </div>
            <div>
              <b>1:1</b>
              <small>대표원장 직접 설계</small>
            </div>
            <div>
              <b>5가지</b>
              <small>맞춤 구성 영역</small>
            </div>
            <div>
              <b>25년+</b>
              <small>범죄심리 상담 경력</small>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN */}
      <section className="sec care" id="design">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow eyebrow-gold-light">How We Design</span>
            <h2 className="h2">
              S 스페셜 케어는
              <br />
              이렇게 설계됩니다
            </h2>
            <p className="lead">
              비용과 구성을 미리 정해 두지 않는 이유는, 설계가 사람을 이해하는 데서 시작되기 때문입니다.
            </p>
          </div>
          <div className="dsg">
            <div>
              <b>1</b>
              <small>CASE REVIEW</small>
              <h5>사건 검토</h5>
              <p>사건의 성격, 경위, 현재 진행 단계를 확인합니다.</p>
            </div>
            <div>
              <b>2</b>
              <small>PSYCHOLOGY</small>
              <h5>심리 상태 파악</h5>
              <p>상담과 검사로 심리적 특성과 위험요인을 살핍니다.</p>
            </div>
            <div>
              <b>3</b>
              <small>PROPOSAL</small>
              <h5>맞춤 구성 제안</h5>
              <p>필요한 상담 · 검사 · 교육 · 서류를 골라 구성과 비용을 안내합니다.</p>
            </div>
            <div>
              <b>4</b>
              <small>CARE</small>
              <h5>1:1 진행</h5>
              <p>대표원장이 직접 교육과 상담을 진행하고 과정을 점검합니다.</p>
            </div>
            <div>
              <b>5</b>
              <small>DOCUMENT</small>
              <h5>자료 정리 · 사후관리</h5>
              <p>과정 전체를 서류로 정리하고 이후 재범방지까지 함께합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BASE + OPTIONS */}
      <section className="sec" id="opts">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow eyebrow-gold">Base &amp; Custom Options</span>
            <h2 className="h2">
              기본 구성 위에
              <br />
              <em className="em-gold">필요한 만큼 더합니다</em>
            </h2>
            <p className="lead">
              C 어드밴스드과정 전체를 기본으로 하고, 상담을 통해 아래 항목 중 필요한 것을 골라 구성합니다.
            </p>
          </div>
          <div className="base">
            <div className="lt">C</div>
            <div>
              <h4>기본 구성 · C 어드밴스드과정 전체</h4>
              <ul>
                <li>온라인 교육 3종</li>
                <li>PAI(또는 TCI) · KISD 검사</li>
                <li>CBT 기본 · 심층 자기점검지</li>
                <li>실시간 Zoom 심화교육</li>
                <li>K-SORAS-G 평가면담</li>
                <li>심층 의견서</li>
                <li>결과자료 18종</li>
              </ul>
            </div>
            <Link to="/program/c">C 과정 자세히 보기 →</Link>
          </div>
          <div className="opt2">
            <div className="oc">
              <span className="no">OPTION 01</span>
              <h4>
                대표원장 1:1 개인상담 추가 회기
                <small>대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) 선택</small>
              </h4>
              <p>
                교육만으로 다루기 어려운 개인의 심리적 문제를 대표원장이 직접 상담합니다. 사건에 이른 심리적 배경을 깊이 살피고, 변화의 과정을 회기마다 점검합니다.
              </p>
              <ul>
                <li>필요 회기만큼 추가</li>
                <li>센터 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) 상담</li>
                <li>대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) 심리상담 확인서 발급 가능</li>
              </ul>
            </div>
            <div className="oc">
              <span className="no">OPTION 02</span>
              <h4>
                추가 심리검사
                <small>MMPI · 교류분석 검사 등</small>
              </h4>
              <p>
                기본 검사(PAI 또는 TCI · KISD)에 더해, 필요에 따라 다면적 인성검사(MMPI)와 교류분석 검사 등을 실시해 심리적 특성을 더 입체적으로 확인합니다.
              </p>
              <ul>
                <li>MMPI 다면적 인성검사</li>
                <li>교류분석 검사</li>
                <li>필요 시 종합심리검사(풀배터리)</li>
              </ul>
            </div>
            <div className="oc">
              <span className="no">OPTION 03</span>
              <h4>
                반성문 · 탄원 관련 자료 작성 지도
                <small>본인의 언어로 진정성 있게</small>
              </h4>
              <p>
                대신 써 주는 것이 아니라, 무엇을 돌아보고 어떻게 달라지려 하는지 본인의 언어로 정리할 수 있도록 작성 방향과 내용을 지도합니다.
              </p>
              <ul>
                <li>반성문 작성 방향 지도</li>
                <li>탄원 관련 자료 작성 지도</li>
                <li>개인 서사 맞춤형 서약서</li>
              </ul>
            </div>
            <div className="oc">
              <span className="no">OPTION 04</span>
              <h4>
                가족 상담 · 가족 대상 교육
                <small>부모(양육자) 상담 및 양육자 교육</small>
              </h4>
              <p>
                재범방지는 본인만의 노력으로 완성되지 않습니다. 가족이 함께 이해하고 합심하여 재범방지에 힘쓰고 있음을 보여주어야 할 때, 가족 상담과 양육자 교육을 진행합니다.
              </p>
              <ul>
                <li>성범죄 가해자 가족(부모) 심리상담</li>
                <li>자녀 행동관리 및 재범예방을 위한 양육자 교육</li>
                <li>자녀 성인지 감수성 향상 · 왜곡 교정 양육자 교육</li>
                <li>자녀의 준법의식 형성을 위한 양육자 교육</li>
              </ul>
            </div>
            <div className="oc wide">
              <span className="no">OPTION 05</span>
              <h4>
                추가 교육 실시
                <small>사건과 위험요인에 맞춘 심화 주제 교육</small>
              </h4>
              <p>
                상담과 검사에서 확인된 위험요인에 맞춰 필요한 주제의 교육을 추가로 진행합니다. 잘못된 인식을 바로잡고, 다른 사람의 경계와 감정을 존중하는 태도를 회복하는 데 초점을 둡니다.
              </p>
              <ul>
                <li>성인지 감수성 회복 교육</li>
                <li>성인지 왜곡 교정 교육</li>
                <li>필요 시 집단상담 · 성범죄 예방 캠페인 참여</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE */}
      <section className="msg m2">
        <div className="narrow">
          <h3>
            무거운 사건일수록,
            <br />
            <em className="em-gold-light">준비는 더 깊어야 합니다</em>
          </h3>
          <p>
            범죄가 중하거나 같은 잘못이 반복되었다면, 형식적인 교육 이수만으로는 변화를 설명하기 어렵습니다.
            <br />S 스페셜 케어는 본인과 가족이 함께 무엇을 돌아보고 어떻게 달라지고 있는지를
            <br />
            상담과 교육, 검사와 서류로 구체적으로 보여줄 수 있도록 돕습니다.
          </p>
        </div>
      </section>

      {/* DOCS */}
      <section className="sec mats" id="docs">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow eyebrow-gold">Documents</span>
            <h2 className="h2">
              구성에 따라 제공되는
              <br />
              <em className="em-gold">맞춤 서류</em>
            </h2>
            <p className="lead">
              C 어드밴스드과정의 결과자료 18종에 더해, 선택한 구성에 따라 아래 서류를 함께 준비합니다.
            </p>
          </div>
          <div className="dg">
            <div className="dc">
              <h6>
                교육 이수 확인서 <i>대면 · 비대면 교육</i>
              </h6>
              <ul>
                <li>성범죄 재범방지 교육 이수 확인서</li>
                <li>성인지 감수성 교육 이수 확인서</li>
                <li>성인지 왜곡 교정 교육 이수 확인서</li>
                <li>준법·책임의식 강화교육 이수 확인서</li>
                <li className="pm">
                  양육자 교육 이수 확인서<small>가족 교육 진행 시</small>
                </li>
              </ul>
            </div>
            <div className="dc">
              <h6>
                심리상담 확인서 · 소견서 <i>상담</i>
              </h6>
              <ul>
                <li>성범죄 가해자 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) 심리상담 확인서</li>
                <li className="pm">
                  성범죄 가해자 부모 대면 또는 비대면(실시간 전화 통화나 Zoom을 통해) 심리상담 확인서
                  <small>가족 상담 진행 시</small>
                </li>
                <li>심리상담 소견서 및 의견서</li>
                <li className="pm">
                  부모 심리상담 소견서 및 의견서<small>가족 상담 진행 시</small>
                </li>
                <li>심리상담 및 재범방지 교육 후 소감문</li>
              </ul>
            </div>
            <div className="dc">
              <h6>
                심리검사 결과 <i>검사</i>
              </h6>
              <ul>
                <li>KISD 성일탈 검사 결과</li>
                <li>PAI 성격평가 결과</li>
                <li className="pm">
                  MMPI · 교류분석 검사 결과<small>추가 검사 진행 시</small>
                </li>
                <li className="pm">
                  종합심리검사(풀배터리) 결과<small>필요 시</small>
                </li>
              </ul>
            </div>
            <div className="dc">
              <h6>
                서약서 <i>서약</i>
              </h6>
              <ul>
                <li>성범죄 심리상담 치료 서약서</li>
                <li>성범죄 재범방지 서약서</li>
                <li>성범죄 준법 서약서</li>
                <li>디지털 성범죄 재범방지 서약서</li>
                <li>성인지 개선 및 왜곡 교정 서약서</li>
                <li className="pm">
                  개인 서사 맞춤형 서약서<small>프리미엄형</small>
                </li>
              </ul>
            </div>
            <div className="dc">
              <h6>
                계획서 · 확인서 <i>계획</i>
              </h6>
              <ul>
                <li>심리상담 · 심리검사 및 재범방지교육 시행계획 확인서</li>
                <li>성범죄 심리상담 치료 계획서</li>
              </ul>
            </div>
            <div className="dc">
              <h6>
                참여 확인서 <i>선택</i>
              </h6>
              <ul>
                <li>집단상담 참여 확인서</li>
                <li>워크숍 · 세미나 참여 확인서</li>
                <li>캠페인(성범죄 예방 등) 참여 확인서</li>
              </ul>
            </div>
          </div>
          <p className="lead docs-note">
            * 서류의 종류와 분량은 상담을 통해 정한 구성에 따라 달라집니다. 구치소 수감 중인 경우에도 교육 · 상담과 서류 준비를 지원합니다.
          </p>
        </div>
      </section>

      {/* DIRECTOR */}
      <section className="sec">
        <div className="wrap">
          <div className="dir2">
            <div className="ph">
              <img
                src="https://res.cloudinary.com/dxjz9ksjg/image/upload/v1776971435/be1df2d6-1459-41c0-9573-25ead7c90602_wuzimg.png"
                alt="대표원장 윤영준"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="eyebrow eyebrow-gold">From the Director</span>
              <h2 className="h2">
                사람을 먼저 이해해야
                <br />
                <em className="em-gold">변화를 설계할 수 있습니다</em>
              </h2>
              <div className="qt">
                같은 사건은 없습니다. 무엇이 그 사람을 그 자리에 이르게 했는지 이해하는 것에서 재범방지는 시작됩니다. 스페셜 케어는 그 이해를 바탕으로 한 사람만을 위한 길을 함께 만드는 과정입니다.
                <small>성범죄 재범방지교육·양형자료 지원센터 MHS 대표원장 윤영준</small>
              </div>
              <div className="st2">
                <div>
                  <b>25년+</b>
                  <span>범죄심리 상담 경력</span>
                </div>
                <div>
                  <b>1:1</b>
                  <span>대표원장 직접 설계 · 진행</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec sec-bg" id="process">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow eyebrow-gold">Process</span>
            <h2 className="h2">
              S 스페셜 케어
              <br />
              <em className="em-gold">진행 절차</em>
            </h2>
          </div>
          <div className="steps s6">
            <div className="st g">
              <div className="no">01</div>
              <div>
                <h5>
                  전화
                  <br />
                  상담 신청
                </h5>
                <p>0507-1351-5463</p>
              </div>
            </div>
            <div className="st g">
              <div className="no">02</div>
              <div>
                <h5>
                  사건 · 심리
                  <br />
                  상황 검토
                </h5>
                <p>경위 · 단계 · 심리 상태 확인</p>
              </div>
            </div>
            <div className="st g">
              <div className="no">03</div>
              <div>
                <h5>
                  맞춤 구성 및
                  <br />
                  비용 안내
                </h5>
                <p>항목별 구성 제안</p>
              </div>
            </div>
            <div className="st">
              <div className="no">04</div>
              <div>
                <h5>
                  C 과정 및
                  <br />
                  맞춤 항목 진행
                </h5>
                <p>교육 · 검사 · 상담 · 가족</p>
              </div>
            </div>
            <div className="st">
              <div className="no">05</div>
              <div>
                <h5>
                  서류 작성
                  <br />
                  및 검토
                </h5>
                <p>대표원장 최종 검토</p>
              </div>
            </div>
            <div className="st">
              <div className="no">06</div>
              <div>
                <h5>
                  자료 발급 및
                  <br />
                  사후관리
                </h5>
                <p>재범방지 지속 점검</p>
              </div>
            </div>
          </div>

          <div className="fee">
            <h4>비용은 어떻게 정해지나요?</h4>
            <p>
              S 스페셜 케어의 비용은 미리 정해진 금액이 아니라, <b>상담을 통해 함께 정한 구성</b>에 따라 산정됩니다. 센터의 항목별 산출 기준에 따라 상담 · 검사 · 교육 · 서류 구성을 하나하나 안내해 드리며, 구성에 동의하신 뒤에 진행합니다.
            </p>
            <div className="fl3">
              <div>
                <b>STEP 1</b>
                <strong>상황 확인</strong>
                <span>사건과 심리 상황을 충분히 듣습니다.</span>
              </div>
              <div>
                <b>STEP 2</b>
                <strong>항목별 안내</strong>
                <span>필요한 구성과 항목별 비용을 투명하게 안내합니다.</span>
              </div>
              <div>
                <b>STEP 3</b>
                <strong>동의 후 진행</strong>
                <span>구성과 비용에 동의하신 뒤 시작합니다.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="sec" id="compare">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Compare</span>
            <h2 className="h2">
              성범죄 · 디지털성범죄
              <br />
              <em>재범방지교육 과정 비교</em>
            </h2>
          </div>
          <h3 className="subh subh-mt">과정별 핵심 차이</h3>
          <div className="kd">
            <div>
              <b>A 베이직</b>
              <span>재범방지 교육 3종과 CBT 및 기본적인 재범방지 실천자료로 구성됩니다.</span>
            </div>
            <div>
              <b>B 코어</b>
              <span>A 구성에 PAI(또는 TCI) &amp; KISD 심리검사와 평가 소견서가 추가됩니다.</span>
            </div>
            <div>
              <b>C 어드밴스드</b>
              <span>
                B 구성에 인지행동치료(CBT) 심층 자기점검지, 실시간 온라인 집중교육(Zoom or 전화), K-SORAS-G 기반 맞춤 면담과 심층 의견서가 추가됩니다.
              </span>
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
            <div className="cm s sp">
              <span className="pm">현재 과정 · PREMIUM 1:1</span>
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
              <a href="tel:050713515463" className="pbtn">
                1:1 상담 신청 0507-1351-5463
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NOTICE + FAQ */}
      <section className="sec sec-bg" id="faq">
        <div className="narrow">
          <div className="notice">
            <h5>신청 전 꼭 확인해 주세요</h5>
            <ul>
              <li>
                교육 이수 자료, 소견서 · 의견서와 각종 서류는 재범방지 노력을 보여주는 참고자료이며, 감형이나 처분 결과를 보장하지 않습니다.
              </li>
              <li>반성문 · 탄원 관련 자료는 작성 방향을 지도하는 것이며, 대리 작성은 하지 않습니다.</li>
              <li>
                소견서 · 의견서는 상담 · 검사 · 교육 내용에 근거해 작성되며, 특정 내용으로 작성해 달라는 요청은 반영할 수 없습니다.
              </li>
              <li>법원 · 검찰 제출 여부와 시기는 담당 변호인과 상의하시기 바랍니다.</li>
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
      <section className="next sx">
        <div className="wrap">
          <div className="big">ONLY FOR YOU</div>
          <h3>
            같은 사건은 없습니다.
            <br />
            당신에게 맞는 준비를 함께 설계합니다.
          </h3>
          <p>성범죄 재범방지교육 · 양형자료 지원센터 MHS 대표원장이 직접 상담합니다.</p>
          <div className="acts2">
            <a href="tel:050713515463" className="btn btn-gd">
              1:1 상담 신청 0507-1351-5463
            </a>
          </div>
          <div className="ph">
            <small>CALL CENTER</small>0507-1351-5463
          </div>
        </div>
      </section>

      <div className="ps-footer">
        <div className="wrap">
          <b>성범죄 재범방지교육 · 양형자료 지원센터 MHS</b>
          <br />
          상담 0507-1351-5463
        </div>
      </div>

      <div className="mbar">
        <a href="tel:050713515463" className="btn btn-gd">
          1:1 상담 신청 0507-1351-5463
        </a>
      </div>
    </div>
  );
};

export default ProgramSPage;
