/* 사진첩 시기 고르기 · 크게 보기 · 다음 세대 퀴즈 */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // era tabs
  const tabs = $$('.era-tabs button'), cards = $$('.ph-card');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === t ? 'true' : 'false'));
    const f = t.dataset.f;
    cards.forEach(c => { c.hidden = !(f === 'all' || c.dataset.era === f); if (!c.hidden) $$('.rv', c).forEach(r => r.classList.add('in')); });
  }));
  // lightbox
  const lb = $('#lightbox');
  if (lb) {
    const li = $('img', lb), lc = $('figcaption', lb);
    let last = null;
    const close = () => { lb.hidden = true; document.body.style.overflow = ''; last && last.focus(); };
    $$('.ph-open').forEach(b => b.addEventListener('click', () => {
      const im = $('img', b); li.src = im.src; li.alt = im.alt; lc.textContent = b.nextElementSibling.textContent;
      last = b; lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-close', lb).focus();
    }));
    $('.lb-close', lb).addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) close(); });
  }
  // 이름 제자리 찾기
  const tagsEl = $('#ngTags'), slotsEl = $('#ngSlots'), msg = $('#ngMsg'), reset = $('#ngReset');
  if (!tagsEl) return;
  const N = [['1897', '조이스회', '엡웟청년회 여성지회로 시작'], ['1900', '보호여회', '장년 여성들의 구제·전도 모임'], ['1916', '여선교회', '전국 공식 명칭'], ['1941', '부인회', '일제의 압력으로 바뀐 이름'], ['1949', '부녀회', '총리원 부녀국 설치로 바뀐 이름']];
  let pick = null, done = 0;
  const build = () => {
    pick = null; done = 0; tagsEl.innerHTML = ''; slotsEl.innerHTML = '';
    msg.textContent = '이름표를 먼저 고르세요.';
    const order = N.map((x, i) => i).sort(() => Math.random() - .5);
    order.forEach(i => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = N[i][1]; b.dataset.i = i; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { pick = i; $$('button', tagsEl).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); msg.textContent = `‘${N[i][1]}’. 이 이름이 처음 쓰인 해를 누르세요.`; });
      tagsEl.appendChild(b);
    });
    N.forEach(([y], i) => {
      const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button';
      b.innerHTML = `<span class="lp" aria-hidden="true"></span><span class="y">${y}</span><span class="nm">?</span>`;
      b.setAttribute('aria-label', `${y}년 자리`);
      b.addEventListener('click', () => {
        if (li.classList.contains('ok')) return;
        if (pick === null) { msg.textContent = '이름표를 먼저 고르세요.'; return; }
        if (pick === i) {
          li.classList.add('ok'); $('.nm', b).textContent = N[i][1]; b.setAttribute('aria-label', `${y}년 ${N[i][1]}`);
          const t = $(`button[data-i="${i}"]`, tagsEl); t && t.remove(); pick = null; done++;
          msg.textContent = done < N.length ? `맞았습니다. ${y}년, ${N[i][1]}: ${N[i][2]}.` : '다섯 등잔에 모두 불이 켜졌습니다. 1951~1953년 여선교회는 이 이름을 다시 되찾았습니다.';
        } else {
          li.classList.remove('no'); void li.offsetWidth; li.classList.add('no');
          msg.textContent = `‘${N[pick][1]}’은 ${y}년의 이름이 아닙니다. 다시 골라 보세요.`;
        }
      });
      li.appendChild(b); slotsEl.appendChild(li);
    });
  };
  reset.addEventListener('click', build);
  build();
})();
