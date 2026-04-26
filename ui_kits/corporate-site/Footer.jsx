/* global React */
function Footer() {
  return (
    <footer className="sj-footer">
      <div className="sj-container sj-footer__inner">
        <div className="sj-footer__brand">
          <div className="sj-logo__kr" style={{ fontSize: 24 }}>서진공사</div>
          <div className="sj-logo__en" style={{ marginTop: 6 }}>SEOJIN CONSTRUCTION</div>
          <p className="sj-footer__tag">정직하고 안전한 공사를 약속합니다.</p>
        </div>
        <div className="sj-footer__cols">
          <div className="sj-footer__col">
            <div className="sj-footer__heading">CONTACT</div>
            <div>대표전화 02-1234-5678</div>
            <div>contact@seojin.co.kr</div>
            <div>평일 09:00 – 18:00</div>
          </div>
          <div className="sj-footer__col">
            <div className="sj-footer__heading">ADDRESS</div>
            <div>서울특별시 강남구 테헤란로 123</div>
            <div>서진빌딩 5층</div>
          </div>
          <div className="sj-footer__col">
            <div className="sj-footer__heading">COMPANY</div>
            <div>대표 김서진</div>
            <div>사업자등록번호 123-45-67890</div>
            <div>건설업면허 제2024-12345호</div>
          </div>
        </div>
      </div>
      <div className="sj-footer__bottom">
        <div className="sj-container sj-footer__legal">
          <span>© 2026 서진공사. All rights reserved.</span>
          <span className="sj-footer__legal-links">
            <a href="#">이용약관</a>
            <a href="#">개인정보처리방침</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

window.SJ = window.SJ || {};
window.SJ.Footer = Footer;
