const { esc } = require('./md');

const slides = [
  {
    photo: 'gathering',
    headline: ['혼자 일해도,', '혼자 버티지 않게.'],
    body: '사업자, 자영업자, 프리랜서가 한자리에 모여<br>서로의 고민을 함께 푸는 커뮤니티입니다.',
    destination: '#meetings', action: '모임 둘러보기',
  },
  {
    photo: 'studio',
    headline: ['같은 고민을', '먼저 겪은 동료들.'],
    body: '격주로 같은 얼굴을 만나는 소그룹, 상단.<br>지금 막힌 일 하나를 테이블에 올려 보세요.',
    destination: '/programs#sangdan', action: '상단 알아보기',
  },
  {
    photo: 'shop',
    headline: ['우리 가게 이야기,', '장날에 만나요.'],
    body: '창업을 준비하는 분도 손님으로 오실 수 있어요.<br>한 달에 한 번, 서울에서 만나는 공개 모임입니다.',
    destination: '/jangnal', action: '장날 알아보기',
  },
];

const meetings = [
  { title: '장날', type: '공개 모임', cadence: '월 1회 · 90분', photo: 'event', url: '/jangnal',
    copy: '처음 오시나요? 두 사람의 일 이야기를 듣고, 테이블에 둘러앉아 요즘 고민을 나눠요.' },
  { title: '상단', type: '정기 소그룹', cadence: '격주 · 6~8명', photo: 'table', url: '/programs#sangdan',
    copy: '같은 동료를 격주로 만나요. 고민 하나를 깊게 다루고, 다음에 만날 때 해 본 일을 들려줘요.' },
  { title: '사랑방', type: '온라인 커뮤니티', cadence: '온라인 · 상시', photo: 'laptop', url: '/programs#p-sarangbang',
    copy: '일하다 막힌 순간에는 사랑방에 물어보세요. 업종과 지역을 넘어 서로의 경험을 빌려요.' },
];

function cover() {
  return `
    <section class="cover" aria-label="열정상회 이야기" aria-roledescription="슬라이드">
      <div class="cover-stories" aria-live="polite">
        ${slides.map((s, i) => `
        <div class="cover-story${i === 0 ? ' current' : ''}" aria-hidden="${i !== 0}"${i ? ' inert' : ''}>
          <img class="cover-photo" src="/assets/rebrand/${s.photo}.webp" alt="" width="1942" height="809" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
          <div class="wrap cover-frame">
            <div class="cover-copy">
              <h${i ? 2 : 1}><span>${s.headline[0]}<i class="rays" aria-hidden="true"></i></span><br>${s.headline[1]}</h${i ? 2 : 1}>
              <p>${s.body}</p>
              <a class="btn btn-glow" href="${s.destination}">${s.action}</a>
            </div>
          </div>
        </div>`).join('')}
      </div>
      <div class="wrap cover-tools">
        <div class="position" aria-hidden="true"><span class="position-now">01</span><span class="track"><span></span></span><span>03</span></div>
        <div class="slide-buttons">
          <button type="button" data-slide="-1" aria-label="이전 이야기"><span></span></button>
          <button type="button" data-slide="1" aria-label="다음 이야기"><span></span></button>
        </div>
      </div>
    </section>`;
}

function homeBody({ posts, personas }, questions, postList, faqDetails) {
  return `${cover()}
    <section id="meetings" class="section meetings">
      <div class="wrap">
        <div class="heading-line">
          <h2>이렇게 만나요<span class="burst" aria-hidden="true"></span></h2>
          <a class="more" href="/programs">프로그램 전체보기</a>
        </div>
        <ul class="meet-list">
          ${meetings.map(m => `<li>
            <a href="${m.url}">
              <div class="meet-frame"><img src="/assets/rebrand/${m.photo}.webp" width="1536" height="1024" alt="" decoding="async"><span>${m.type}</span></div>
              <div class="meet-info"><h3>${m.title}</h3><span>${m.cadence}</span></div>
              <p>${m.copy}</p>
            </a>
          </li>`).join('')}
        </ul>
        <aside class="next-date">
          <div><h3>다음 장날</h3><p data-jangnal-next>알림을 신청하시면 일정이 정해질 때 문자로 알려드려요.</p></div>
          <a class="btn btn-primary" href="/jangnal#apply" data-jangnal-next-link>장날 알림 받기</a>
        </aside>
      </div>
    </section>

    <section class="section people">
      <div class="wrap people-grid">
        <img src="/assets/rebrand/edition0-2.webp" alt="햇살이 비치는 동네 골목에서 대화하며 걷는 세 사람" width="760" height="504" loading="lazy">
        <div>
          <h2>일은 달라도,<br>고민은 닮았어요.</h2>
          <p>가격을 올려도 괜찮을지, 첫 직원을 언제 뽑을지.<br>누군가는 나와 같은 고민을 먼저 겪었을 테니까요.</p>
          <ul>${personas.map(p => `<li><a href="/for/${p.slug}">${esc(p.card)}<span aria-hidden="true">+</span></a></li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="section recent">
      <div class="wrap">
        <div class="heading-line">
          <h2>상회보<span class="burst" aria-hidden="true"></span></h2>
          <a class="more" href="/journal/">모든 글 보기</a>
        </div>
        ${postList(posts.slice(0, 3))}
      </div>
    </section>

    <section class="section alt home-questions">
      <div class="wrap">
        <div><h2>자주 묻는 질문</h2><a class="more" href="/faq">질문 전체보기</a></div>
        ${faqDetails(questions)}
      </div>
    </section>
    <section class="cta">
      <div class="wrap">
        <h2>먼저 팔지 않고, <span>먼저 돕습니다.</span></h2>
        <p>지금 하는 일과 나누고 싶은 고민을 들려주세요.<br>가입비와 회비, 장날 참가비는 모두 무료입니다.</p>
        <div class="actions"><a class="btn btn-light" href="/join">상회원 가입하기</a><a class="btn btn-outline-light" href="/charter">상회 헌장 읽기</a></div>
      </div>
    </section>`;
}

module.exports = { homeBody };
