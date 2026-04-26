/* global React, SJ */
const { useState } = React;
const { SectionHeading, Button } = window.SJ;

function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', type: '건축', message: '' });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <section id="inquiry" className="sj-section sj-section--paper sj-section--bordered">
      <div className="sj-container sj-container--narrow">
        <SectionHeading eyebrow="GET A QUOTE" title="온라인 문의" />
        {submitted ? (
          <div className="sj-thanks">
            <div className="sj-thanks__check">✓</div>
            <div className="sj-thanks__title">문의가 접수되었습니다</div>
            <div className="sj-thanks__desc">담당자가 24시간 이내 연락드리겠습니다. 감사합니다.</div>
            <Button variant="ghost" onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', type: '건축', message: '' }); }}>
              다시 작성하기
            </Button>
          </div>
        ) : (
          <form className="sj-form" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div className="sj-form__row">
              <div className="sj-field">
                <label className="sj-field__label">성함</label>
                <input className="sj-field__input" placeholder="홍길동" value={form.name} onChange={update('name')} required />
              </div>
              <div className="sj-field">
                <label className="sj-field__label">연락처 *</label>
                <input className="sj-field__input" placeholder="010-0000-0000" value={form.phone} onChange={update('phone')} required />
              </div>
            </div>
            <div className="sj-field">
              <label className="sj-field__label">공사 유형 *</label>
              <select className="sj-field__input" value={form.type} onChange={update('type')}>
                <option>건축 (Architecture)</option>
                <option>토목 (Civil Engineering)</option>
                <option>인테리어 (Interior)</option>
                <option>기타 / 복합공사</option>
              </select>
            </div>
            <div className="sj-field">
              <label className="sj-field__label">문의 내용</label>
              <textarea className="sj-field__input sj-field__input--ta" rows={5} placeholder="공사 위치, 규모, 일정 등을 간단히 적어주세요." value={form.message} onChange={update('message')} />
            </div>
            <div className="sj-form__submit">
              <Button type="submit" variant="primary" size="lg" arrow>문의 신청하기</Button>
              <span className="sj-form__note">개인정보는 문의 처리 목적으로만 사용됩니다.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

window.SJ = window.SJ || {};
window.SJ.InquiryForm = InquiryForm;
