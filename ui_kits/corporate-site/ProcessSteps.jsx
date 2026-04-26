/* global React, SJ */
const { SectionHeading } = window.SJ;

const STEPS = [
  { num: '01', title: '문의 · 상담', desc: '온라인 또는 전화로 문의하시면 담당자가 24시간 이내 회신드립니다.' },
  { num: '02', title: '현장 실측', desc: '직접 방문하여 정확한 실측과 현장 여건을 점검합니다.' },
  { num: '03', title: '견적 · 계약', desc: '상세 견적서를 제공하고 항목별로 충분히 설명한 뒤 계약을 체결합니다.' },
  { num: '04', title: '시공', desc: '공정표에 따라 안전하고 정확하게 시공을 진행합니다.' },
  { num: '05', title: '준공 · A/S', desc: '준공 검수 후 인도하며, 1년간 무상 하자보수를 보장합니다.' },
];

function ProcessSteps() {
  return (
    <section id="process" className="sj-section sj-section--dark">
      <div className="sj-container">
        <SectionHeading eyebrow="OUR PROCESS" title="시공절차" onDark />
        <div className="sj-steps">
          {STEPS.map((s, i) => (
            <div key={s.num} className="sj-step">
              <div className="sj-step__num">{s.num}</div>
              <div className="sj-step__title">{s.title}</div>
              <div className="sj-step__desc">{s.desc}</div>
              {i < STEPS.length - 1 && <div className="sj-step__connector" aria-hidden />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.SJ = window.SJ || {};
window.SJ.ProcessSteps = ProcessSteps;
