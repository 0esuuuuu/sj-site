/* global React, SJ */
const { Eyebrow, Button, Stat } = window.SJ;

function Hero({ onCta, onSecondary }) {
  return (
    <section id="home" className="sj-hero">
      <div className="sj-hero__motif" aria-hidden>
        <svg viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="180" stroke="#E86A2C" strokeWidth="1" opacity="0.35"/>
          <circle cx="200" cy="200" r="140" stroke="#E86A2C" strokeWidth="1" opacity="0.20"/>
          <circle cx="200" cy="200" r="100" stroke="#E86A2C" strokeWidth="1" opacity="0.12"/>
          <line x1="20" y1="200" x2="380" y2="200" stroke="#E86A2C" strokeWidth="0.5" opacity="0.18"/>
          <line x1="200" y1="20" x2="200" y2="380" stroke="#E86A2C" strokeWidth="0.5" opacity="0.18"/>
        </svg>
      </div>
      <div className="sj-hero__inner">
        <Eyebrow onDark>SEOJIN CONSTRUCTION</Eyebrow>
        <h1 className="sj-hero__title">
          믿을 수 있는 공사,<br/>
          <span style={{color: '#E86A2C'}}>서진공사</span>가 함께합니다
        </h1>
        <p className="sj-hero__sub">
          20년 이상의 현장 경험을 바탕으로<br/>
          건축·토목·인테리어 전반에 걸쳐<br/>
          정직하고 안전한 공사를 진행합니다.
        </p>
        <div className="sj-hero__cta">
          <Button variant="primary" size="lg" arrow onClick={onCta}>무료 견적 문의하기</Button>
          <Button variant="ghost-dark" size="lg" onClick={onSecondary}>시공 사례 보기</Button>
        </div>
        <div className="sj-hero__stats">
          <Stat value="20" suffix="+" label="업력 (년)" onDark/>
          <Stat value="1,200" suffix="+" label="누적 시공 건수" onDark/>
          <Stat value="98" suffix="%" label="고객 만족도" onDark/>
          <Stat value="0" suffix="건" label="하자보수 미처리" onDark/>
        </div>
      </div>
    </section>
  );
}

window.SJ = window.SJ || {};
window.SJ.Hero = Hero;
