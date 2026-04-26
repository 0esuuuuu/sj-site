/* global React, SJ */
const { useState } = React;
const { SectionHeading } = window.SJ;

const PROJECTS = [
  { id: 1, cat: '건축', en: 'RESIDENTIAL · 2024', title: '강남 빌라 신축공사', meta: '서울 강남구 · 연면적 320㎡', tone: ['#3A362F', '#1A2332'] },
  { id: 2, cat: '토목', en: 'BRIDGE · 2024', title: '서판교 도로 확장공사', meta: '경기 성남시 · L=1.2km', tone: ['#475266', '#243044'] },
  { id: 3, cat: '인테리어', en: 'COMMERCIAL · 2023', title: '청담 카페 인테리어', meta: '서울 강남구 · 180㎡', tone: ['#8B8579', '#3A362F'] },
  { id: 4, cat: '건축', en: 'OFFICE · 2023', title: '판교 사옥 리모델링', meta: '경기 성남시 · 4개 층', tone: ['#243044', '#0F1620'] },
  { id: 5, cat: '토목', en: 'CIVIL · 2023', title: '하남 옹벽 보강공사', meta: '경기 하남시 · L=420m', tone: ['#3A362F', '#475266'] },
  { id: 6, cat: '인테리어', en: 'RESIDENTIAL · 2024', title: '용산 주택 리모델링', meta: '서울 용산구 · 110㎡', tone: ['#E86A2C', '#8B8579'] },
];

function Projects() {
  const [filter, setFilter] = useState('전체');
  const tabs = ['전체', '건축', '토목', '인테리어'];
  const list = filter === '전체' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <section id="projects" className="sj-section sj-section--stone">
      <div className="sj-container">
        <SectionHeading eyebrow="PORTFOLIO" title="시공실적" />
        <div className="sj-tabs">
          {tabs.map((t) => (
            <button
              key={t}
              className={`sj-tab ${filter === t ? 'sj-tab--active' : ''}`}
              onClick={() => setFilter(t)}
            >{t}</button>
          ))}
        </div>
        <div className="sj-proj-grid">
          {list.map((p) => (
            <article key={p.id} className="sj-proj-card">
              <div className="sj-proj-card__thumb" style={{ background: `linear-gradient(135deg, ${p.tone[0]} 0%, ${p.tone[1]} 100%)` }}>
                <span className="sj-proj-card__cat">{p.cat}</span>
              </div>
              <div className="sj-proj-card__body">
                <div className="sj-proj-card__en">{p.en}</div>
                <div className="sj-proj-card__title">{p.title}</div>
                <div className="sj-proj-card__meta">{p.meta}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.SJ = window.SJ || {};
window.SJ.Projects = Projects;
