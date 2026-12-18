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
  // quiz
  const Q = [
    ['1897년 10월 31일, 여선교회의 모체가 된 모임이 처음 열린 곳은?', ['정동교회', '상동교회', '대전중앙교회', '배화학당'], 0, '정동교회에서 조직된 조이스회(Joyce Chapter)가 여선교회의 모체입니다.'],
    ['처음 모임의 이름은 무엇이었을까요?', ['보호여회', '조이스회', '부녀회', '전도부인회'], 1, '조이스회로 시작해 보호여회, 여선교회, 부녀회를 거쳐 다시 여선교회가 되었습니다.'],
    ['1953년 대전중앙교회에서 열린 전국연합회가 결의한 일은?', ['연합회관 건축', '해외 선교사 첫 파송', '부녀회 이름을 다시 여선교회로', '청소녀선교회 창립'], 2, '1949년 ‘부녀회’로 바뀐 이름을 1953년 대전에서 여선교회로 되돌리기로 결의했습니다.'],
    ['이화학당 보호여회의 첫 회장으로 연합회 명부에 오른 사람은?', ['하란사', '김세지', '여메례', '홍에스더'], 2, '연합회 역대 회장 명부는 보호여회 제1대 회장을 여메례(1900)로 적고 있습니다.'],
    ['창립 130주년이 되는 날은 언제일까요?', ['2027년 10월 31일', '2027년 4월 5일', '2026년 10월 22일', '2028년 10월 31일'], 0, '1897년 10월 31일로부터 만 130년, 2027년 10월 31일(주일)입니다.']
  ];
  const qn = $('#qn'), qq = $('#qq'), qa = $('#qa'), qf = $('#qf'), nx = $('#qnext');
  if (!qq) return;
  let i = 0, score = 0;
  const show = () => {
    const [q, opts, ans, why] = Q[i];
    qn.textContent = `${i + 1} / ${Q.length}`; qq.textContent = q; qf.textContent = ''; nx.hidden = true; qa.innerHTML = '';
    opts.forEach((o, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = o;
      b.addEventListener('click', () => {
        $$('button', qa).forEach(x => x.disabled = true);
        qa.children[ans].classList.add('ok');
        if (k === ans) { score++; qf.textContent = '맞았습니다. ' + why; } else { b.classList.add('no'); qf.textContent = '정답은 ‘' + opts[ans] + '’입니다. ' + why; }
        nx.hidden = false; nx.textContent = i < Q.length - 1 ? '다음 문제' : '결과 보기';
      });
      qa.appendChild(b);
    });
  };
  let done = false;
  nx.addEventListener('click', () => {
    if (done) { done = false; i = 0; score = 0; show(); return; }
    if (i < Q.length - 1) { i++; show(); return; }
    done = true;
    qn.textContent = '결과'; qq.textContent = `다섯 문제 가운데 ${score}문제를 맞혔습니다.`;
    qa.innerHTML = ''; qf.textContent = '1897년 정동의 스물일곱 명에서 시작된 이야기를 다음 세대와 함께 이어 가 주세요.';
    nx.textContent = '처음부터 다시';
  });
  show();
})();
