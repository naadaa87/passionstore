// One editorial photo may illustrate several related program or journal subjects.
const photos = {
  storefront: ['edition0-0', '나무 그늘 아래 초록 차양이 달린 동네 가게'],
  notebook: ['edition0-1', '커피 옆에 펼친 공책에 계획을 적는 손'],
  walk: ['edition0-2', '골목을 걸으며 이야기를 나누는 세 사람'],
  drinks: ['edition0-3', '마주 앉아 나누는 커피와 공책'],
  designer: ['edition1-0', '작업실에서 원단을 고르는 디자이너'],
  study: ['edition1-1', '보드 앞에서 진행하는 작은 워크숍'],
  maker: ['edition1-2', '제품의 포장 견본을 살펴보는 창업자'],
  packing: ['edition1-3', '함께 상품을 포장하는 두 사람의 손'],
  talk: ['event', '열린 모임에서 경험을 나누는 발표자와 참석자들'],
  team: ['table', '탁자에 둘러앉아 서로의 고민을 듣는 동료들'],
  online: ['laptop', '노트북으로 소식을 나누는 작업 공간'],
  cafe: ['shop', '카페에서 이야기를 나누는 두 사람'],
  collab: ['studio', '시안을 함께 검토하는 두 사람'],
  hello: ['gathering', '모임에서 대화를 나누는 사람들']
};
const choices = {
  'shop-front': 'storefront', 'street-bench': 'drinks', 'sangdan-hotseat': 'team',
  'sangdan-online': 'online', 'ledger-hand': 'notebook', 'jangnal-talk': 'talk',
  'jangnal-table': 'team', sarangbang: 'online', pumasi: 'collab', hakdang: 'study',
  gyeolsan: 'drinks', gaeeop: 'hello', giljabi: 'walk', tambang: 'cafe', together: 'designer',
  shimteo: 'walk', 'photo-workshop': 'maker', packing: 'packing', stall: 'storefront',
  hanjan: 'drinks', interview: 'cafe', 'tea-tray': 'drinks', toolbox: 'maker', growing: 'notebook'
};
function photo(key) {
  const [name, alt] = photos[choices[key]];
  return {src: '/assets/rebrand/' + name + '.webp', alt};
}
module.exports = { photo, choices };
