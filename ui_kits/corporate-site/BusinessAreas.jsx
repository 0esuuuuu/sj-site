/* global React, SJ */
const { SectionHeading } = window.SJ;

function BusinessAreas() {
  const items = [
    {
      key: 'arch',
      eyebrow: 'ARCHITECTURE',
      title: '건축',
      desc: '주거·상업 건물의 신축, 증축, 리모델링까지. 설계부터 준공까지 일괄 책임 시공합니다.',
      tags: ['주거', '상업시설', '리모델링'],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="3" width="16" height="18"/>
          <line x1="8" y1="7" x2="10" y2="7"/><line x1="14" y1="7" x2="16" y2="7"/>
          <line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/>
          <line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/>
          <rect x="10" y="18" width="4" height="3"/>
        </svg>
      ),
    },
    {
      key: 'civil',
      eyebrow: 'CIVIL ENGINEERING',
      title: '토목',
      desc: '도로·교량·옹벽·배수공사 등 안전과 내구성이 핵심인 인프라 공사를 전문으로 합니다.',
      tags: ['도로', '교량', '배수'],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
          <line x1="7" y1="3" x2="7" y2="21"/>
          <line x1="13" y1="3" x2="13" y2="21"/>
          <line x1="19" y1="3" x2="19" y2="21"/>
        </svg>
      ),
    },
    {
      key: 'interior',
      eyebrow: 'INTERIOR',
      title: '인테리어',
      desc: '주거·사무실·매장 인테리어. 공간의 목적에 맞는 마감재 선정과 시공으로 완성합니다.',
      tags: ['주거', '사무공간', '매장'],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18"/>
          <line x1="3" y1="8" x2="21" y2="8"/>
          <line x1="8" y1="8" x2="8" y2="21"/>
          <line x1="14" y1="8" x2="14" y2="14"/>
          <line x1="14" y1="14" x2="21" y2="14"/>
        </svg>
      ),
    },
  ];

  return (
    <section id="business" className="sj-section sj-section--paper">
      <div className="sj-container">
        <SectionHeading eyebrow="OUR BUSINESS" title="사업분야" />
        <div className="sj-biz-grid">
          {items.map((it) => (
            <article key={it.key} className="sj-biz-card">
              <div className="sj-biz-card__icon">{it.icon}</div>
              <div className="sj-biz-card__eyebrow">{it.eyebrow}</div>
              <h3 className="sj-biz-card__title">{it.title}</h3>
              <p className="sj-biz-card__desc">{it.desc}</p>
              <div className="sj-biz-card__tags">
                {it.tags.map((t) => <span key={t} className="sj-tag">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.SJ = window.SJ || {};
window.SJ.BusinessAreas = BusinessAreas;
