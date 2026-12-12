/**
 * Koko - 学校見学のふりかえりから親子の対話を増やす2画面アプリ (app.js)
 * 構成：🧒 子ども画面（診断でさがす ＋ ふりかえりリスト） / 👩 保護者画面（見学ふりかえりタイムライン ＋ 希望条件フィルター）
 */

const STORAGE_KEY = 'koko_two_screen_v1';

// ========================================================
// 1. 首都圏の代表8校マスターデータ
// ========================================================
const SCHOOLS = [
  {
    id: 'sch_hiroo',
    name: '広尾学園中学校',
    ruby: 'ひろおがくえんちゅうがっこう',
    scene: 'lab',
    genderType: 'coed',
    station: '広尾駅',
    commuteTime: 30,
    tuition: 1050000,
    officialUrl: 'https://www.hiroogakuen.ed.jp/',
    dailyPoints: [
      { emoji: '🔬', bg: '#DBEAFE', text: '毎日じっけんができる理科室' },
      { emoji: '🌍', bg: '#FEF3C7', text: '世界のことばを楽しく学べる' },
      { emoji: '💻', bg: '#EDE9FE', text: '1人1台パソコンで調べる授業' }
    ]
  },
  {
    id: 'sch_shibushibu',
    name: '渋谷教育学園渋谷中学校',
    ruby: 'しぶやきょういくがくえんしぶやちゅうがっこう',
    scene: 'library',
    genderType: 'coed',
    station: '渋谷駅',
    commuteTime: 25,
    tuition: 980000,
    officialUrl: 'https://www.shibushibu.jp/',
    dailyPoints: [
      { emoji: '📚', bg: '#FEF3C7', text: 'じぶんで調べて発表する授業' },
      { emoji: '🌍', bg: '#DBEAFE', text: '世界とつながる自由な毎日' },
      { emoji: '🤝', bg: '#DCFCE7', text: 'いろんな仲間とのびのび学べる' }
    ]
  },
  {
    id: 'sch_shibaura',
    name: '芝浦工業大学附属中学校',
    ruby: 'しばうらこうぎょうだいがくふぞくちゅうがっこう',
    scene: 'lab',
    genderType: 'coed',
    station: '豊洲駅',
    commuteTime: 35,
    tuition: 880000,
    officialUrl: 'https://www.fzk.shibaura-it.ac.jp/',
    dailyPoints: [
      { emoji: '🤖', bg: '#EDE9FE', text: '3Dプリンターやロボットづくり' },
      { emoji: '🔬', bg: '#DBEAFE', text: '手を動かすじっけんがいっぱい' },
      { emoji: '😄', bg: '#FEF3C7', text: 'ものづくり好きな仲間と先生' }
    ]
  },
  {
    id: 'sch_kaisei',
    name: '開成中学校',
    ruby: 'かいせいちゅうがっこう',
    scene: 'ground',
    genderType: 'boys',
    station: '西日暮里駅',
    commuteTime: 25,
    tuition: 820000,
    officialUrl: 'https://kaiseigakuen.jp/',
    dailyPoints: [
      { emoji: '⚽', bg: '#DCFCE7', text: 'あつい運動会と活発な部活' },
      { emoji: '📚', bg: '#FEF3C7', text: 'ふかく学べるワクワク授業' },
      { emoji: '🤝', bg: '#DBEAFE', text: 'たよりになる先輩と一生の仲間' }
    ]
  },
  {
    id: 'sch_azabu',
    name: '麻布中学校',
    ruby: 'あざぶちゅうがっこう',
    scene: 'ground',
    genderType: 'boys',
    station: '広尾駅',
    commuteTime: 35,
    tuition: 860000,
    officialUrl: 'https://www.azabu-jh.ed.jp/',
    dailyPoints: [
      { emoji: '✨', bg: '#FEF3C7', text: 'ルールでしばらない自由な校風' },
      { emoji: '🎉', bg: '#FCE7F3', text: 'みんなで作る大もりあがり文化祭' },
      { emoji: '🔬', bg: '#DBEAFE', text: 'すきなことをとことん研究できる' }
    ]
  },
  {
    id: 'sch_oin',
    name: '桜蔭中学校',
    ruby: 'おういんちゅうがっこう',
    scene: 'library',
    genderType: 'girls',
    station: '水道橋駅',
    commuteTime: 30,
    tuition: 850000,
    officialUrl: 'https://www.oin.ed.jp/',
    dailyPoints: [
      { emoji: '🔬', bg: '#DBEAFE', text: '本格的な理科のじっけんができる' },
      { emoji: '📚', bg: '#FEF3C7', text: '本がたくさんある静かな図書館' },
      { emoji: '🤝', bg: '#FCE7F3', text: 'みんなで助け合うやさしい仲間' }
    ]
  },
  {
    id: 'sch_jg',
    name: '女子学院中学校',
    ruby: 'じょしがくいんちゅうがっこう',
    scene: 'campus',
    genderType: 'girls',
    station: '市ケ谷駅',
    commuteTime: 25,
    tuition: 860000,
    officialUrl: 'https://www.joshigakuin.ed.jp/',
    dailyPoints: [
      { emoji: '👕', bg: '#FEF3C7', text: 'じぶんで考える自由な毎日' },
      { emoji: '🎵', bg: '#FCE7F3', text: '音楽や部活を思いっきり楽しめる' },
      { emoji: '🗣️', bg: '#DBEAFE', text: 'みんなで意見を出し合う授業' }
    ]
  },
  {
    id: 'sch_mita',
    name: '三田国際学園中学校',
    ruby: 'みたこくさいがくえんちゅうがっこう',
    scene: 'campus',
    genderType: 'coed',
    station: '用賀駅',
    commuteTime: 30,
    tuition: 960000,
    officialUrl: 'https://www.mita-is.ed.jp/',
    dailyPoints: [
      { emoji: '🌍', bg: '#DBEAFE', text: '英語や世界の文化にふれる毎日' },
      { emoji: '💻', bg: '#EDE9FE', text: 'タブレットでみんなと考える授業' },
      { emoji: '🌳', bg: '#DCFCE7', text: '緑ゆたかな明るいキャンパス' }
    ]
  }
];

// ========================================================
// 2. 2択×全10問の学校タイプ診断（全8タイプ）
// ========================================================
const STYLE_QUESTIONS = [
  {
    num: 1, axis: 1,
    question: '休み時間にやりたいのはどっち？',
    optionA: { emoji: '🔬', bg: '#DBEAFE', text: '実験や工作、読書にむちゅうになる' },
    optionB: { emoji: '⚽', bg: '#FFEDD5', text: 'グラウンドや体育館で思いっきり動く' }
  },
  {
    num: 2, axis: 2,
    question: '自由研究をするならどっちがワクワクする？',
    optionA: { emoji: '🧭', bg: '#DBEAFE', text: 'テーマもやり方も、全部じぶんで決める！' },
    optionB: { emoji: '🤝', bg: '#DCFCE7', text: '先生や友だちと相談しながら進める！' }
  },
  {
    num: 3, axis: 3,
    question: '毎日すごすなら、どんな学校がいい？',
    optionA: { emoji: '✨', bg: '#FEF3C7', text: '文化祭や体育祭がもりあがる元気な学校' },
    optionB: { emoji: '📚', bg: '#DBEAFE', text: 'きれいな図書室や教室で、おちついてすごせる学校' }
  },
  {
    num: 4, axis: 1,
    question: '学校の施設で一番うれしいのはどっち？',
    optionA: { emoji: '💻', bg: '#DBEAFE', text: 'パソコンや実験道具がそろっている理科室' },
    optionB: { emoji: '🏟️', bg: '#FFEDD5', text: '広いグラウンドやプール、体育館' }
  },
  {
    num: 5, axis: 2,
    question: '授業のスタイルはどっちが好き？',
    optionA: { emoji: '💡', bg: '#FEF3C7', text: '「なんでだろう？」とじぶんで調べて発表する授業' },
    optionB: { emoji: '📝', bg: '#DCFCE7', text: '先生がわかりやすく教えてくれて、しっかり身につく授業' }
  },
  {
    num: 6, axis: 1,
    question: '放課後にやってみたいのはどっち？',
    optionA: { emoji: '🎨', bg: '#DCFCE7', text: '絵や音楽、プログラミングなどのものづくり' },
    optionB: { emoji: '🏅', bg: '#FFEDD5', text: 'スポーツやチームで協力するクラブ活動' }
  },
  {
    num: 7, axis: 3,
    question: '学校のルール（校則）はどうがいい？',
    optionA: { emoji: '👕', bg: '#FFEDD5', text: '服装やもちものも、じぶんで考えられる自由な学校' },
    optionB: { emoji: '🏫', bg: '#DBEAFE', text: 'しっかりしたルールがあって、安心してすごせる学校' }
  },
  {
    num: 8, axis: 1,
    question: '修学旅行や校外学習で行きたいのはどっち？',
    optionA: { emoji: '🏛️', bg: '#DBEAFE', text: '科学館や博物館、海外の文化にふれる旅' },
    optionB: { emoji: '🏕️', bg: '#FFEDD5', text: 'キャンプやスポーツ体験など、体を動かす旅' }
  },
  {
    num: 9, axis: 2,
    question: '友だちと何かをするとき、どっちが多い？',
    optionA: { emoji: '🚀', bg: '#DBEAFE', text: '「これやろう！」とアイデアを出して引っ張る' },
    optionB: { emoji: '🌟', bg: '#FEF3C7', text: 'みんなの意見を聞いて、協力してまとめる' }
  },
  {
    num: 10, axis: 3,
    question: '中学校で一番楽しみにしたいことはどっち？',
    optionA: { emoji: '🎉', bg: '#FEF3C7', text: 'たくさんの仲間とイベントや行事を成功させること！' },
    optionB: { emoji: '🔍', bg: '#DCFCE7', text: 'じぶんの好きなこと・得意なことをとことん極めること！' }
  }
];

const STYLE_TYPES = {
  'A-A-A': {
    key: 'A-A-A', icon: '🚀', title: 'ワクワク発明リーダー', color: '#2563EB', lightBg: '#EFF6FF',
    desc: 'じぶんでアイデアを出して、新しいことにどんどんちょうせんできるタイプ！実験やパソコン、自由なイベントがある学校だと毎日がワクワクするよ！',
    recommendedIds: ['sch_hiroo', 'sch_shibaura', 'sch_shibushibu', 'sch_mita']
  },
  'A-A-B': {
    key: 'A-A-B', icon: '🔬', title: 'じっくり研究博士', color: '#2563EB', lightBg: '#EFF6FF',
    desc: 'すきなテーマを見つけて、とことん調べるのがとくいなタイプ！本格的な理科室や大きな図書館がある学校で、じぶんの「すき」を深めよう！',
    recommendedIds: ['sch_oin', 'sch_hiroo', 'sch_shibaura', 'sch_shibushibu']
  },
  'A-B-A': {
    key: 'A-B-A', icon: '🎨', title: 'アイデア表現クリエイター', color: '#16A34A', lightBg: '#F0FDF4',
    desc: 'ものづくりや表現がだいすきで、みんなと楽しく形にできるタイプ！文化祭や音楽・アート、パソコンの授業がさかんな学校にぴったりだよ！',
    recommendedIds: ['sch_shibushibu', 'sch_mita', 'sch_jg', 'sch_azabu']
  },
  'A-B-B': {
    key: 'A-B-B', icon: '📚', title: 'コツコツ知識マスター', color: '#16A34A', lightBg: '#F0FDF4',
    desc: 'おちついた場所で、先生や仲間といっしょにしっかり学ぶのが安心できるタイプ！ていねいな授業ときれいな図書室がある学校がぴったりだよ！',
    recommendedIds: ['sch_oin', 'sch_hiroo', 'sch_shibaura', 'sch_mita']
  },
  'B-A-A': {
    key: 'B-A-A', icon: '⚡', title: '全力アクション冒険家', color: '#EA580C', lightBg: '#FFF7ED',
    desc: '体を動かすことも行事もだいすき！じぶんの気持ちにまっすぐ進む元気なタイプ！グラウンドが広くて、行事や部活がもりあがる自由な学校がぴったりだよ！',
    recommendedIds: ['sch_azabu', 'sch_kaisei', 'sch_shibushibu', 'sch_jg']
  },
  'B-A-B': {
    key: 'B-A-B', icon: '🏕️', title: 'マイペース自然派チャレンジャー', color: '#EA580C', lightBg: '#FFF7ED',
    desc: '体を動かすことや体験がすきで、じぶんのペースでじっくり挑戦できるタイプ！自然や体験学習、ものづくりが充実した学校で楽しくすごせるよ！',
    recommendedIds: ['sch_kaisei', 'sch_shibaura', 'sch_mita', 'sch_azabu']
  },
  'B-B-A': {
    key: 'B-B-A', icon: '🏅', title: 'チーム盛り上げキャプテン', color: '#D97706', lightBg: '#FFFBEB',
    desc: 'みんなで力を合わせてイベントや部活を成功させるのが大好きなタイプ！チームワークがあたたかくて、学校行事がもりあがる学校がぴったりだよ！',
    recommendedIds: ['sch_kaisei', 'sch_jg', 'sch_mita', 'sch_hiroo']
  },
  'B-B-B': {
    key: 'B-B-B', icon: '🤝', title: 'やさしさ思いやりサポーター', color: '#D97706', lightBg: '#FFFBEB',
    desc: '友だちや先生の気持ちを大切にできて、安心できる環境でチカラをのばせるタイプ！やさしい仲間としっかりしたサポートがある学校がぴったりだよ！',
    recommendedIds: ['sch_jg', 'sch_oin', 'sch_shibaura', 'sch_mita']
  }
};

const WAKUWAKU_LEVELS = {
  1: { stars: '★', label: 'まあまあ', bg: '#F1F5F9', color: '#475569' },
  2: { stars: '★★', label: 'いいかも！', bg: '#FEF3C7', color: '#B45309' },
  3: { stars: '★★★', label: '絶対ここがいい！', bg: '#FCE7F3', color: '#BE185D' }
};

const PARENT_REACTIONS = [
  '👍 いいね！',
  '✨ 楽しそうだね！',
  '🏫 また見に行こう！'
];

// ========================================================
// 3. アプリ状態管理（localStorage永続化）
// ========================================================
function createDefaultState() {
  return {
    styleAnswers: [],
    styleTypeKey: null,
    savedSchoolIds: [],   // ふりかえりリストに保存した学校ID
    reviews: [],          // { id, schoolId, wakuwakuLevel, goodTags[], memo, createdAt, reactions[] }
    parentConditions: {
      commuteMax: 0,      // 0 = こだわらない
      genderType: 'any',  // 'any' | 'coed' | 'boys' | 'girls'
      tuitionMax: 0       // 0 = こだわらない
    }
  };
}

let appState = createDefaultState();
let currentMainMode = 'child';       // 'child' | 'parent'
let currentChildTab = 'discover';    // 'discover' | 'reviews'
let currentQuizIdx = 0;
let isQuizTransitioning = false;
let editingReviewSchoolId = null;
let selectedWakuwakuLevel = 3;
let selectedGoodTags = [];

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn('saveState failed', e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      appState = createDefaultState();
      return;
    }
    const parsed = JSON.parse(raw);
    appState = Object.assign(createDefaultState(), parsed);
    if (!Array.isArray(appState.savedSchoolIds)) appState.savedSchoolIds = [];
    if (!Array.isArray(appState.reviews)) appState.reviews = [];
    if (!appState.parentConditions) {
      appState.parentConditions = { commuteMax: 0, genderType: 'any', tuitionMax: 0 };
    }
  } catch (e) {
    appState = createDefaultState();
  }
}

// ========================================================
// 4. ヘルパー（HTMLエスケープ・日付・トースト・イラストSVG・紙吹雪）
// ========================================================
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDateTime(iso) {
  if (!iso) return 'たった今';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const h = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${m}/${day} ${h}:${min}`;
}

function showToast(msg) {
  const el = document.getElementById('kokoToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (el._timer) clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2300);
}

function launchFlatConfetti(containerId) {
  const layer = document.getElementById(containerId);
  if (!layer) return;
  layer.innerHTML = '';
  const colors = ['#EC4899', '#F59E0B', '#2563EB', '#16A34A', '#EA580C', '#8B5CF6'];
  for (let i = 0; i < 26; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${(i * 3.8 + (i % 3) * 2) % 96}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDelay = `${(i % 6) * 0.08}s`;
    piece.style.animationDuration = `${1.3 + (i % 4) * 0.22}s`;
    if (i % 3 === 0) piece.style.borderRadius = '50%';
    layer.appendChild(piece);
  }
}

// 4種の雰囲気別フラットイラストSVG（完全単色・グラデーションゼロ）
function renderSchoolIllustrationSvg(scene) {
  if (scene === 'lab') {
    return `
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="school-illust-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="160" fill="#DBEAFE" />
        <rect x="24" y="16" width="112" height="66" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="4" />
        <line x1="80" y1="16" x2="80" y2="82" stroke="#93C5FD" stroke-width="3" />
        <rect x="160" y="16" width="212" height="66" rx="8" fill="#1E3A8A" stroke="#F59E0B" stroke-width="4" />
        <circle cx="206" cy="48" r="13" fill="none" stroke="#93C5FD" stroke-width="3" />
        <circle cx="206" cy="48" r="4" fill="#FDE047" />
        <line x1="238" y1="38" x2="346" y2="38" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
        <line x1="238" y1="54" x2="322" y2="54" stroke="#93C5FD" stroke-width="4" stroke-linecap="round" />
        <rect x="0" y="114" width="400" height="46" fill="#FFFFFF" />
        <rect x="0" y="110" width="400" height="8" fill="#2563EB" />
        <polygon points="88,76 108,76 122,110 74,110" fill="#FFFFFF" stroke="#1E293B" stroke-width="3" />
        <polygon points="81,95 115,95 120,109 76,109" fill="#16A34A" />
        <rect x="156" y="80" width="12" height="30" rx="6" fill="#EC4899" stroke="#1E293B" stroke-width="2.5" />
        <rect x="176" y="76" width="12" height="34" rx="6" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5" />
        <rect x="196" y="82" width="12" height="28" rx="6" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5" />
        <rect x="148" y="102" width="68" height="8" rx="3" fill="#92400E" />
        <rect x="266" y="74" width="66" height="36" rx="6" fill="#1E293B" />
        <rect x="272" y="80" width="54" height="24" rx="3" fill="#38BDF8" />
        <rect x="256" y="108" width="86" height="6" rx="3" fill="#64748B" />
      </svg>
    `;
  }
  if (scene === 'library') {
    return `
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="school-illust-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="160" fill="#FEF3C7" />
        <rect x="22" y="14" width="110" height="104" rx="8" fill="#B45309" />
        <rect x="30" y="24" width="94" height="38" fill="#FEF9C3" />
        <rect x="30" y="70" width="94" height="40" fill="#FEF9C3" />
        <rect x="36" y="28" width="14" height="34" rx="2" fill="#EF4444" />
        <rect x="52" y="32" width="14" height="30" rx="2" fill="#2563EB" />
        <rect x="68" y="28" width="16" height="34" rx="2" fill="#16A34A" />
        <rect x="86" y="32" width="14" height="30" rx="2" fill="#F59E0B" />
        <rect x="102" y="28" width="16" height="34" rx="2" fill="#8B5CF6" />
        <rect x="36" y="76" width="16" height="34" rx="2" fill="#16A34A" />
        <rect x="54" y="80" width="14" height="30" rx="2" fill="#EC4899" />
        <rect x="70" y="76" width="14" height="34" rx="2" fill="#0EA5E9" />
        <rect x="86" y="78" width="16" height="32" rx="2" fill="#EA580C" />
        <rect x="104" y="76" width="14" height="34" rx="2" fill="#2563EB" />
        <rect x="152" y="18" width="96" height="76" rx="10" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="5" />
        <circle cx="180" cy="42" r="10" fill="#FDE047" />
        <ellipse cx="216" cy="56" rx="18" ry="8" fill="#FFFFFF" />
        <rect x="268" y="14" width="110" height="104" rx="8" fill="#B45309" />
        <rect x="276" y="24" width="94" height="38" fill="#FEF9C3" />
        <rect x="276" y="70" width="94" height="40" fill="#FEF9C3" />
        <rect x="282" y="28" width="14" height="34" rx="2" fill="#0EA5E9" />
        <rect x="298" y="32" width="16" height="30" rx="2" fill="#EC4899" />
        <rect x="316" y="28" width="14" height="34" rx="2" fill="#F59E0B" />
        <rect x="332" y="32" width="16" height="30" rx="2" fill="#16A34A" />
        <rect x="350" y="28" width="14" height="34" rx="2" fill="#6366F1" />
        <rect x="282" y="76" width="18" height="34" rx="2" fill="#EF4444" />
        <rect x="302" y="76" width="14" height="34" rx="2" fill="#2563EB" />
        <rect x="318" y="80" width="16" height="30" rx="2" fill="#16A34A" />
        <rect x="336" y="76" width="26" height="34" rx="2" fill="#EA580C" />
        <rect x="0" y="118" width="400" height="42" fill="#D97706" />
        <rect x="148" y="102" width="104" height="20" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5" />
        <line x1="200" y1="102" x2="200" y2="122" stroke="#94A3B8" stroke-width="2.5" />
      </svg>
    `;
  }
  if (scene === 'ground') {
    return `
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="school-illust-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="160" fill="#7DD3FC" />
        <circle cx="348" cy="30" r="16" fill="#FDE047" />
        <ellipse cx="90" cy="30" rx="28" ry="10" fill="#FFFFFF" />
        <path d="M 10 18 Q 200 54 390 18" fill="none" stroke="#FFFFFF" stroke-width="2.5" />
        <polygon points="74,31 88,33 80,45" fill="#EF4444" />
        <polygon points="134,37 148,38 140,51" fill="#F59E0B" />
        <polygon points="194,39 208,39 201,52" fill="#16A34A" />
        <polygon points="254,36 268,35 261,48" fill="#2563EB" />
        <polygon points="310,30 324,28 318,41" fill="#EC4899" />
        <rect x="115" y="54" width="170" height="40" rx="4" fill="#FFFFFF" />
        <rect x="110" y="48" width="180" height="9" rx="3" fill="#EA580C" />
        <rect x="132" y="64" width="22" height="14" rx="2" fill="#38BDF8" />
        <rect x="166" y="64" width="22" height="14" rx="2" fill="#38BDF8" />
        <rect x="212" y="64" width="22" height="14" rx="2" fill="#38BDF8" />
        <rect x="246" y="64" width="22" height="14" rx="2" fill="#38BDF8" />
        <rect x="0" y="94" width="400" height="66" fill="#16A34A" />
        <ellipse cx="200" cy="138" rx="164" ry="30" fill="#EA580C" stroke="#FFFFFF" stroke-width="3" />
        <ellipse cx="200" cy="138" rx="122" ry="18" fill="#16A34A" stroke="#FFFFFF" stroke-width="2.5" />
        <circle cx="198" cy="134" r="9" fill="#FFFFFF" stroke="#1E293B" stroke-width="2" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" class="school-illust-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="160" fill="#BAE6FD" />
      <ellipse cx="75" cy="30" rx="26" ry="9" fill="#FFFFFF" />
      <ellipse cx="322" cy="26" rx="22" ry="8" fill="#FFFFFF" />
      <rect x="82" y="56" width="236" height="80" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
      <polygon points="72,58 200,24 328,58" fill="#2563EB" />
      <circle cx="200" cy="46" r="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5" />
      <line x1="200" y1="46" x2="200" y2="39" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <line x1="200" y1="46" x2="206" y2="48" stroke="#EC4899" stroke-width="2.5" stroke-linecap="round" />
      <rect x="104" y="72" width="32" height="22" rx="4" fill="#38BDF8" />
      <rect x="148" y="72" width="32" height="22" rx="4" fill="#38BDF8" />
      <rect x="220" y="72" width="32" height="22" rx="4" fill="#38BDF8" />
      <rect x="264" y="72" width="32" height="22" rx="4" fill="#38BDF8" />
      <rect x="104" y="102" width="32" height="22" rx="4" fill="#38BDF8" />
      <rect x="264" y="102" width="32" height="22" rx="4" fill="#38BDF8" />
      <rect x="180" y="102" width="40" height="34" rx="6" fill="#F59E0B" />
      <rect x="0" y="134" width="400" height="26" fill="#86EFAC" />
      <circle cx="34" cy="124" r="24" fill="#22C55E" />
      <circle cx="364" cy="122" r="26" fill="#16A34A" />
    </svg>
  `;
}

// ========================================================
// 5. 画面切り替え（🧒 子ども画面 ⇄ 👩 保護者画面）
// ========================================================
function switchMainMode(mode) {
  currentMainMode = mode === 'parent' ? 'parent' : 'child';

  const tabChild = document.getElementById('tabModeChild');
  const tabParent = document.getElementById('tabModeParent');
  const childScr = document.getElementById('childScreen');
  const parentScr = document.getElementById('parentScreen');

  if (tabChild) {
    tabChild.classList.toggle('active', currentMainMode === 'child');
    tabChild.setAttribute('aria-selected', String(currentMainMode === 'child'));
  }
  if (tabParent) {
    tabParent.classList.toggle('active', currentMainMode === 'parent');
    tabParent.setAttribute('aria-selected', String(currentMainMode === 'parent'));
  }
  if (childScr) childScr.style.display = currentMainMode === 'child' ? 'block' : 'none';
  if (parentScr) parentScr.style.display = currentMainMode === 'parent' ? 'block' : 'none';

  if (currentMainMode === 'child') {
    renderChildScreen();
  } else {
    renderParentScreen();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function switchChildTab(tab) {
  currentChildTab = tab === 'reviews' ? 'reviews' : 'discover';

  const tDisc = document.getElementById('childTabDiscover');
  const tRev = document.getElementById('childTabReviews');
  const pDisc = document.getElementById('childDiscoverPane');
  const pRev = document.getElementById('childReviewsPane');

  if (tDisc) tDisc.classList.toggle('active', currentChildTab === 'discover');
  if (tRev) tRev.classList.toggle('active', currentChildTab === 'reviews');
  if (pDisc) pDisc.style.display = currentChildTab === 'discover' ? 'block' : 'none';
  if (pRev) pRev.style.display = currentChildTab === 'reviews' ? 'block' : 'none';

  if (currentChildTab === 'reviews') {
    closeChildReviewForm();
    renderChildReviewList();
  } else {
    renderChildDiscoverPane();
  }
}

function updateGlobalBadges() {
  const listPill = document.getElementById('childListCountPill');
  if (listPill) listPill.textContent = String(appState.savedSchoolIds.length);

  const parentBadge = document.getElementById('parentReviewCountBadge');
  if (parentBadge) {
    const revCount = appState.reviews.length;
    parentBadge.textContent = String(revCount);
    parentBadge.style.display = revCount > 0 ? 'inline-flex' : 'none';
  }
}

// ========================================================
// 6. 子ども画面：機能A（2択×10問の学校タイプ診断 ＆ おすすめ学校）
// ========================================================
function evaluateStyleType(answers) {
  const ans = Array.isArray(answers) ? answers : [];
  // 軸1（Q1, Q4, Q6, Q8：2対2の同点時はQ1を優先）
  const ax1 = [ans[0], ans[3], ans[5], ans[7]];
  const a1 = ax1.filter(v => v === 'A').length;
  const b1 = ax1.filter(v => v === 'B').length;
  const axis1 = a1 === b1 ? (ans[0] === 'B' ? 'B' : 'A') : (a1 > b1 ? 'A' : 'B');

  // 軸2（Q2, Q5, Q9）
  const ax2 = [ans[1], ans[4], ans[8]];
  const axis2 = ax2.filter(v => v === 'A').length >= ax2.filter(v => v === 'B').length ? 'A' : 'B';

  // 軸3（Q3, Q7, Q10）
  const ax3 = [ans[2], ans[6], ans[9]];
  const axis3 = ax3.filter(v => v === 'A').length >= ax3.filter(v => v === 'B').length ? 'A' : 'B';

  const key = `${axis1}-${axis2}-${axis3}`;
  return STYLE_TYPES[key] || STYLE_TYPES['A-A-A'];
}

function getFilteredSchoolsByParentConditions(list = SCHOOLS) {
  const cond = appState.parentConditions || {};
  return list.filter(sch => {
    if (cond.commuteMax > 0 && sch.commuteTime > cond.commuteMax) return false;
    if (cond.genderType && cond.genderType !== 'any' && sch.genderType !== cond.genderType) return false;
    if (cond.tuitionMax > 0 && sch.tuition > cond.tuitionMax) return false;
    return true;
  });
}

function hasActiveParentConditions() {
  const c = appState.parentConditions || {};
  return c.commuteMax > 0 || (c.genderType && c.genderType !== 'any') || c.tuitionMax > 0;
}

function startStyleQuiz() {
  isQuizTransitioning = false;
  currentQuizIdx = 0;
  appState.styleAnswers = new Array(10).fill(null);

  const introBox = document.getElementById('childQuizIntroBox');
  const stageBox = document.getElementById('childQuizStageBox');
  const resBox = document.getElementById('childResultAndSchoolsBox');
  const browseBox = document.getElementById('childBrowseAllBox');

  if (introBox) introBox.style.display = 'none';
  if (resBox) resBox.style.display = 'none';
  if (browseBox) browseBox.style.display = 'none';
  if (stageBox) stageBox.style.display = 'block';

  renderStyleQuestion(0, 'next');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderStyleQuestion(idx, dir = 'next') {
  currentQuizIdx = Math.max(0, Math.min(9, idx));
  const q = STYLE_QUESTIONS[currentQuizIdx];
  if (!q) return;

  const remain = 10 - currentQuizIdx;
  const qNum = currentQuizIdx + 1;

  const badgeEl = document.getElementById('quizRemainBadge');
  const stepEl = document.getElementById('quizStepLabel');
  const fillEl = document.getElementById('quizProgressFill');
  const numPillEl = document.getElementById('quizQNumPill');
  const titleEl = document.getElementById('quizQuestionTitle');
  const stackEl = document.getElementById('quizBinaryStack');
  const footerRow = document.getElementById('quizFooterRow');
  const cardEl = document.getElementById('quizQuestionCard');

  if (badgeEl) badgeEl.textContent = `あと ${remain} もん！`;
  if (stepEl) stepEl.textContent = `全10もん中 ${qNum}もんめ`;
  if (fillEl) fillEl.style.width = `${Math.round((qNum / 10) * 100)}%`;
  if (numPillEl) {
    numPillEl.textContent = qNum === 10 ? 'さいごの 1 もん！' : `だい ${qNum} もん`;
    numPillEl.classList.toggle('final', qNum === 10);
  }
  if (titleEl) titleEl.textContent = q.question;

  const chosen = appState.styleAnswers[currentQuizIdx];
  if (stackEl) {
    stackEl.innerHTML = `
      <button type="button" class="quiz-binary-btn choice-a ${chosen === 'A' ? 'active' : ''}"
        onclick="answerStyleQuestion('A', this)">
        <div class="qb-top">
          <span class="qb-letter letter-a">A</span>
          <span class="qb-emoji" style="background-color:${q.optionA.bg};">${q.optionA.emoji}</span>
        </div>
        <div class="qb-text">${esc(q.optionA.text)}</div>
      </button>

      <div class="qb-or">どっち？</div>

      <button type="button" class="quiz-binary-btn choice-b ${chosen === 'B' ? 'active' : ''}"
        onclick="answerStyleQuestion('B', this)">
        <div class="qb-top">
          <span class="qb-letter letter-b">B</span>
          <span class="qb-emoji" style="background-color:${q.optionB.bg};">${q.optionB.emoji}</span>
        </div>
        <div class="qb-text">${esc(q.optionB.text)}</div>
      </button>
    `;
  }

  // 1問目では「まえにもどる」を表示しない
  if (footerRow) footerRow.style.display = currentQuizIdx > 0 ? 'flex' : 'none';

  if (cardEl) {
    cardEl.classList.remove('slide-in-next', 'slide-in-prev');
    void cardEl.offsetWidth;
    cardEl.classList.add(dir === 'prev' ? 'slide-in-prev' : 'slide-in-next');
  }
}

function answerStyleQuestion(choice, btnEl) {
  if (isQuizTransitioning) return;
  isQuizTransitioning = true;

  appState.styleAnswers[currentQuizIdx] = choice;
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.quiz-binary-btn').forEach(b => b.classList.remove('active', 'tap-pop'));
    btnEl.classList.add('active', 'tap-pop');
  }

  setTimeout(() => {
    isQuizTransitioning = false;
    if (currentQuizIdx < STYLE_QUESTIONS.length - 1) {
      renderStyleQuestion(currentQuizIdx + 1, 'next');
    } else {
      finishStyleQuiz();
    }
  }, 260);
}

function prevStyleQuestion() {
  if (isQuizTransitioning || currentQuizIdx <= 0) return;
  renderStyleQuestion(currentQuizIdx - 1, 'prev');
}

function finishStyleQuiz() {
  const result = evaluateStyleType(appState.styleAnswers);
  appState.styleTypeKey = result.key;
  saveState();

  renderChildDiscoverPane(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderChildSchoolCardHtml(school) {
  const isSaved = appState.savedSchoolIds.includes(school.id);
  const review = appState.reviews.find(r => r.schoolId === school.id);
  const genderLabel = school.genderType === 'girls' ? '女子校' : school.genderType === 'boys' ? '男子校' : '共学';

  return `
    <article class="card-flat child-school-card">
      <div class="school-card-illust-wrap">
        ${renderSchoolIllustrationSvg(school.scene)}
        <span class="school-gender-pill">${genderLabel}</span>
      </div>
      <div class="school-card-body">
        <div class="school-ruby">${esc(school.ruby)}</div>
        <h3 class="school-name">${esc(school.name)}</h3>

        <div class="daily-points-box">
          <div class="daily-points-title">✦ こんな毎日がすごせるよ！</div>
          <div class="daily-points-list">
            ${school.dailyPoints.map(pt => `
              <div class="daily-point-row">
                <span class="daily-point-emoji" style="background-color:${pt.bg};">${pt.emoji}</span>
                <span class="daily-point-text">${esc(pt.text)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="school-card-actions">
          <button type="button" class="btn-save-list ${isSaved ? 'saved' : ''}"
            onclick="toggleSaveSchoolForReview('${school.id}')">
            ${isSaved ? '✓ ふりかえりリスト入り！' : '♥ 気になる！（リストに入れる）'}
          </button>
          ${isSaved ? `
            <button type="button" class="btn-open-review-direct"
              onclick="openChildReviewForm('${school.id}')">
              ${review ? '✎ ふりかえりを見る・なおす' : '📝 ふりかえりを書く ▶'}
            </button>
          ` : ''}
        </div>
      </div>
    </article>
  `;
}

function renderChildDiscoverPane(justCompleted = false) {
  const introBox = document.getElementById('childQuizIntroBox');
  const stageBox = document.getElementById('childQuizStageBox');
  const resBox = document.getElementById('childResultAndSchoolsBox');
  const browseBox = document.getElementById('childBrowseAllBox');

  if (stageBox) stageBox.style.display = 'none';

  const filteredAll = getFilteredSchoolsByParentConditions(SCHOOLS);
  const effectivePool = filteredAll.length > 0 ? filteredAll : SCHOOLS;

  if (appState.styleTypeKey && STYLE_TYPES[appState.styleTypeKey]) {
    const typeObj = STYLE_TYPES[appState.styleTypeKey];
    if (introBox) introBox.style.display = 'none';
    if (browseBox) browseBox.style.display = 'none';
    if (resBox) resBox.style.display = 'block';

    const shell = document.getElementById('childStyleResultShell');
    const body = document.getElementById('childStyleResultBody');
    const clearBanner = document.getElementById('quizClearBanner');

    if (shell) {
      shell.style.backgroundColor = typeObj.lightBg;
      shell.style.borderColor = typeObj.color;
    }
    if (clearBanner) {
      clearBanner.style.display = justCompleted ? 'flex' : 'none';
    }
    if (body) {
      body.innerHTML = `
        <div class="style-eyebrow-pill" style="background-color:${typeObj.color};">キミの学校タイプ</div>
        <div class="style-icon-badge" style="border-color:${typeObj.color};">${typeObj.icon}</div>
        <h2 class="style-result-heading" style="color:${typeObj.color};">「${esc(typeObj.title)}」タイプ！</h2>
        <p class="style-result-desc">${esc(typeObj.desc)}</p>
      `;
    }
    if (justCompleted) {
      launchFlatConfetti('quizConfettiLayer');
    }

    // タイプに合ったおすすめ学校を並べ替え（保護者条件フィルター反映）
    const ordered = [];
    typeObj.recommendedIds.forEach(id => {
      const found = effectivePool.find(s => s.id === id);
      if (found) ordered.push(found);
    });
    effectivePool.forEach(s => {
      if (!ordered.some(item => item.id === s.id)) ordered.push(s);
    });

    const filterNote = document.getElementById('childFilterNote');
    if (filterNote) filterNote.style.display = hasActiveParentConditions() ? 'inline-block' : 'none';

    const recList = document.getElementById('childRecommendedSchoolsList');
    if (recList) {
      recList.innerHTML = ordered.map(sch => renderChildSchoolCardHtml(sch)).join('');
    }
  } else {
    if (introBox) introBox.style.display = 'block';
    if (resBox) resBox.style.display = 'none';
    if (browseBox) browseBox.style.display = 'block';

    const allList = document.getElementById('childAllSchoolsList');
    if (allList) {
      allList.innerHTML = effectivePool.map(sch => renderChildSchoolCardHtml(sch)).join('');
    }
  }
}

function toggleSaveSchoolForReview(schoolId) {
  const school = SCHOOLS.find(s => s.id === schoolId);
  if (!school) return;

  const idx = appState.savedSchoolIds.indexOf(schoolId);
  if (idx >= 0) {
    appState.savedSchoolIds.splice(idx, 1);
    showToast('ふりかえりリストから はずしたよ');
  } else {
    appState.savedSchoolIds.unshift(schoolId);
    showToast(`📝 「${school.name}」を ふりかえりリストにいれたよ！`);
  }
  saveState();
  updateGlobalBadges();
  renderChildDiscoverPane(false);
}

// ========================================================
// 7. 子ども画面：機能B（学校見学のふりかえり【メイン機能】）
// ========================================================
function renderChildReviewList() {
  const container = document.getElementById('childSavedSchoolsList');
  if (!container) return;

  if (appState.savedSchoolIds.length === 0) {
    container.innerHTML = `
      <div class="card-flat empty-state-card">
        <div class="empty-emoji">📝</div>
        <h3 class="empty-title">まだ「ふりかえりリスト」に学校がないよ</h3>
        <p class="empty-desc">「診断でさがす」で気になる学校の <strong>♥ 気になる！</strong> を押すと、ここにたまっていくよ！</p>
        <button type="button" class="btn-child-primary" onclick="switchChildTab('discover')">
          🔍 学校をさがしにいく
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = appState.savedSchoolIds.map(id => {
    const sch = SCHOOLS.find(s => s.id === id);
    if (!sch) return '';
    const rev = appState.reviews.find(r => r.schoolId === id);
    const levelInfo = rev ? (WAKUWAKU_LEVELS[rev.wakuwakuLevel] || WAKUWAKU_LEVELS[3]) : null;
    const reactions = (rev && Array.isArray(rev.reactions)) ? rev.reactions : [];

    return `
      <button type="button" class="card-flat child-review-item-card ${rev ? 'reviewed' : ''}"
        onclick="openChildReviewForm('${sch.id}')">
        <div class="cri-top-row">
          <div class="cri-mini-illust">${renderSchoolIllustrationSvg(sch.scene)}</div>
          <div class="cri-meta">
            <span class="cri-status-pill ${rev ? 'done' : 'todo'}">
              ${rev ? '✓ ふりかえりずみ！' : '✏️ まだ書いてないよ'}
            </span>
            <h3 class="cri-school-name">${esc(sch.name)}</h3>
          </div>
          <span class="cri-chevron">▶</span>
        </div>

        ${rev ? `
          <div class="cri-saved-preview">
            <div class="cri-wakuwaku-row">
              <span class="wakuwaku-badge" style="background-color:${levelInfo.bg}; color:${levelInfo.color};">
                ${levelInfo.stars} ${levelInfo.label}
              </span>
              <span class="cri-date">${formatDateTime(rev.createdAt)}</span>
            </div>
            ${rev.goodTags && rev.goodTags.length > 0 ? `
              <div class="tag-pills-row">
                ${rev.goodTags.map(t => `<span class="good-tag-pill">${esc(t)}</span>`).join('')}
              </div>
            ` : ''}
            ${rev.memo ? `<p class="cri-memo-preview">「${esc(rev.memo)}」</p>` : ''}

            ${reactions.length > 0 ? `
              <div class="parent-stamp-received-box">
                <span class="psr-label">👩 おうちの人からのスタンプ：</span>
                <div class="psr-badges">
                  ${reactions.map(st => `<span class="received-stamp-pill">${esc(st)}</span>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="cri-todo-cta">タップして 1分でふりかえりを書こう！</div>
        `}
      </button>
    `;
  }).join('');
}

function openChildReviewForm(schoolId) {
  const school = SCHOOLS.find(s => s.id === schoolId);
  if (!school) return;

  // 子ども画面のふりかえりタブへ切り替え
  if (currentMainMode !== 'child') switchMainMode('child');
  currentChildTab = 'reviews';
  document.getElementById('childTabDiscover')?.classList.remove('active');
  document.getElementById('childTabReviews')?.classList.add('active');
  const pDisc = document.getElementById('childDiscoverPane');
  const pRev = document.getElementById('childReviewsPane');
  if (pDisc) pDisc.style.display = 'none';
  if (pRev) pRev.style.display = 'block';

  editingReviewSchoolId = schoolId;
  const existing = appState.reviews.find(r => r.schoolId === schoolId);

  selectedWakuwakuLevel = existing ? existing.wakuwakuLevel : 3;
  selectedGoodTags = existing && Array.isArray(existing.goodTags) ? [...existing.goodTags] : [];

  const headEl = document.getElementById('reviewFormSchoolHead');
  if (headEl) {
    headEl.innerHTML = `
      <div class="rfh-illust">${renderSchoolIllustrationSvg(school.scene)}</div>
      <div class="rfh-info">
        <span class="rfh-badge">📝 見学のふりかえり</span>
        <h2 class="rfh-school-name">${esc(school.name)}</h2>
      </div>
    `;
  }

  // ワクワク度ボタン同期
  document.querySelectorAll('#wakuwakuChoiceGrid .wakuwaku-btn').forEach(btn => {
    const lv = Number(btn.getAttribute('data-level'));
    btn.classList.toggle('active', lv === selectedWakuwakuLevel);
  });

  // 「ここがいい！」複数選択ボタン同期
  document.querySelectorAll('#goodPointsChoiceGrid .good-point-btn').forEach(btn => {
    const tag = btn.getAttribute('data-tag');
    btn.classList.toggle('active', selectedGoodTags.includes(tag));
  });

  const memoEl = document.getElementById('reviewMemoInput');
  if (memoEl) memoEl.value = existing ? (existing.memo || '') : '';

  const listView = document.getElementById('childReviewListView');
  const formView = document.getElementById('childReviewFormView');
  if (listView) listView.style.display = 'none';
  if (formView) formView.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeChildReviewForm() {
  editingReviewSchoolId = null;
  const listView = document.getElementById('childReviewListView');
  const formView = document.getElementById('childReviewFormView');
  if (formView) formView.style.display = 'none';
  if (listView) listView.style.display = 'block';
}

function selectWakuwakuLevel(level, btnEl) {
  selectedWakuwakuLevel = level;
  document.querySelectorAll('#wakuwakuChoiceGrid .wakuwaku-btn').forEach(b => b.classList.remove('active', 'tap-pop'));
  if (btnEl) btnEl.classList.add('active', 'tap-pop');
}

function toggleGoodPointTag(btnEl) {
  if (!btnEl) return;
  const tag = btnEl.getAttribute('data-tag');
  if (!tag) return;
  const idx = selectedGoodTags.indexOf(tag);
  if (idx >= 0) {
    selectedGoodTags.splice(idx, 1);
    btnEl.classList.remove('active');
  } else {
    selectedGoodTags.push(tag);
    btnEl.classList.add('active', 'tap-pop');
  }
}

function submitChildReview() {
  if (!editingReviewSchoolId) return;
  const schoolId = editingReviewSchoolId;

  if (!appState.savedSchoolIds.includes(schoolId)) {
    appState.savedSchoolIds.unshift(schoolId);
  }

  const memoEl = document.getElementById('reviewMemoInput');
  const memo = memoEl ? memoEl.value.trim() : '';

  const existingIdx = appState.reviews.findIndex(r => r.schoolId === schoolId);
  const existingReactions = existingIdx >= 0 && Array.isArray(appState.reviews[existingIdx].reactions)
    ? appState.reviews[existingIdx].reactions
    : [];

  const newRecord = {
    id: existingIdx >= 0 ? appState.reviews[existingIdx].id : ('rev_' + Date.now()),
    schoolId,
    wakuwakuLevel: selectedWakuwakuLevel,
    goodTags: [...selectedGoodTags],
    memo,
    createdAt: new Date().toISOString(),
    reactions: existingReactions
  };

  if (existingIdx >= 0) {
    appState.reviews.splice(existingIdx, 1);
  }
  // 新しい順に先頭へ追加
  appState.reviews.unshift(newRecord);
  saveState();
  updateGlobalBadges();

  closeChildReviewForm();
  renderChildReviewList();

  // 完了アニメーションモーダルを表示
  const overlay = document.getElementById('reviewCompleteOverlay');
  if (overlay) {
    overlay.style.display = 'flex';
    launchFlatConfetti('reviewConfettiLayer');
  }
}

function closeReviewCompleteModal() {
  const overlay = document.getElementById('reviewCompleteOverlay');
  if (overlay) overlay.style.display = 'none';
}

function renderChildScreen() {
  updateGlobalBadges();
  if (currentChildTab === 'reviews') {
    renderChildReviewList();
  } else {
    renderChildDiscoverPane(false);
  }
}

// ========================================================
// 8. 保護者画面：①見学振り返りタイムライン ＋ ②希望条件フィルター
// ========================================================
function buildParentTalkHint(review, school) {
  const tags = Array.isArray(review.goodTags) ? review.goodTags : [];
  const firstTag = tags[0] || '';
  const level = review.wakuwakuLevel || 2;

  if (firstTag.includes('じっけん')) {
    return `「じっけん・授業が楽しそう」を選んでいます。<strong>「どんな実験をしてみたいと思った？」</strong>と聞いてみましょう。`;
  }
  if (firstTag.includes('校舎') || firstTag.includes('図書室')) {
    return `「校舎・図書室がすごい」を選んでいます。<strong>「一番気に入った場所や部屋はどこだった？」</strong>と聞いてみましょう。`;
  }
  if (firstTag.includes('せんぱい') || firstTag.includes('先生')) {
    return `「せんぱい・先生のふんいきが良い」を選んでいます。<strong>「先輩や先生たちのどんなところがいいなと思った？」</strong>と聞いてみましょう。`;
  }
  if (firstTag.includes('部活') || firstTag.includes('行事')) {
    return `「部活や行事がもりあがりそう」を選んでいます。<strong>「もし入ったら、どの部活や行事をやってみたい？」</strong>と聞いてみましょう。`;
  }
  if (level === 3) {
    return `${esc(school.name)}に「★★★ 絶対ここがいい！」をつけています。<strong>「一番ワクワクした瞬間はいつだった？」</strong>と嬉しそうに聞いてみましょう。`;
  }
  return `見学の感想が届きました。<strong>「実際に行ってみて、イメージとちがったところはあった？」</strong>と気軽に聞いてみましょう。`;
}

function renderParentScreen() {
  updateGlobalBadges();
  syncParentFilterUI();

  // 子どもの診断タイプサマリー
  const typeSummaryEl = document.getElementById('parentChildTypeSummary');
  if (typeSummaryEl) {
    if (appState.styleTypeKey && STYLE_TYPES[appState.styleTypeKey]) {
      const t = STYLE_TYPES[appState.styleTypeKey];
      typeSummaryEl.style.display = 'flex';
      typeSummaryEl.style.backgroundColor = t.lightBg;
      typeSummaryEl.style.borderColor = t.color;
      typeSummaryEl.innerHTML = `
        <span class="pts-icon">${t.icon}</span>
        <div>
          <div class="pts-label">お子さまの学校タイプ診断結果</div>
          <div class="pts-title" style="color:${t.color};">「${esc(t.title)}」タイプ</div>
        </div>
      `;
    } else {
      typeSummaryEl.style.display = 'none';
    }
  }

  // ① 見学振り返りタイムライン（新しい順）
  const timeline = document.getElementById('parentReviewTimeline');
  if (!timeline) return;

  if (appState.reviews.length === 0) {
    timeline.innerHTML = `
      <div class="card-flat empty-state-card">
        <div class="empty-emoji">💌</div>
        <h3 class="empty-title">まだ見学のふりかえりが届いていません</h3>
        <p class="empty-desc">「🧒 子ども画面」で気になる学校を選び、見学のふりかえりを記録すると、ここに「ここがいい！」と声掛けヒントが届きます。</p>
        <div class="empty-actions-row">
          <button type="button" class="btn-parent-primary" onclick="switchMainMode('child')">
            🧒 子ども画面を見てみる
          </button>
          <button type="button" class="btn-outline-flat" onclick="loadSampleDemoData()">
            💡 デモデータで体験する
          </button>
        </div>
      </div>
    `;
    return;
  }

  timeline.innerHTML = appState.reviews.map(rev => {
    const sch = SCHOOLS.find(s => s.id === rev.schoolId);
    if (!sch) return '';
    const lv = WAKUWAKU_LEVELS[rev.wakuwakuLevel] || WAKUWAKU_LEVELS[3];
    const tags = Array.isArray(rev.goodTags) ? rev.goodTags : [];
    const reactions = Array.isArray(rev.reactions) ? rev.reactions : [];
    const genderLabel = sch.genderType === 'girls' ? '女子校' : sch.genderType === 'boys' ? '男子校' : '共学';
    const talkHintHtml = buildParentTalkHint(rev, sch);

    return `
      <article class="card-flat parent-review-card">
        <div class="prc-header">
          <div class="prc-illust">${renderSchoolIllustrationSvg(sch.scene)}</div>
          <div class="prc-head-info">
            <div class="prc-meta-line">
              <span class="prc-school-sub">${genderLabel}・${esc(sch.station)}（目安${sch.commuteTime}分）</span>
              <span class="prc-time">${formatDateTime(rev.createdAt)}</span>
            </div>
            <h2 class="prc-school-name">${esc(sch.name)}</h2>
            <span class="wakuwaku-badge large" style="background-color:${lv.bg}; color:${lv.color};">
              ${lv.stars} ${lv.label}
            </span>
          </div>
        </div>

        ${tags.length > 0 ? `
          <div class="prc-section">
            <div class="prc-sub-label">お子さまが選んだ「ここがいい！」</div>
            <div class="tag-pills-row">
              ${tags.map(t => `<span class="good-tag-pill">${esc(t)}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${rev.memo ? `
          <div class="prc-memo-bubble">
            <div class="prc-memo-label">✏️ ひとことメモ</div>
            <p class="prc-memo-text">${esc(rev.memo)}</p>
          </div>
        ` : ''}

        <!-- 💡 今日の声掛けヒント（1つシンプル表示） -->
        <div class="prc-talk-hint-box">
          <div class="prc-hint-badge">💡 今日の声掛けヒント</div>
          <p class="prc-hint-text">${talkHintHtml}</p>
        </div>

        <!-- 保護者のリアクションボタン（押すと子ども側にも即スタンプ反映） -->
        <div class="prc-reactions-block">
          <div class="prc-sub-label">スタンプでお子さまに反応を返す</div>
          <div class="prc-reactions-row">
            ${PARENT_REACTIONS.map(st => {
              const isOn = reactions.includes(st);
              return `
                <button type="button" class="btn-parent-reaction ${isOn ? 'active' : ''}"
                  onclick="toggleParentReaction('${rev.id}', '${st.replace(/'/g, "\\'")}')">
                  ${esc(st)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function toggleParentReaction(reviewId, stampLabel) {
  const rev = appState.reviews.find(r => r.id === reviewId);
  if (!rev) return;
  if (!Array.isArray(rev.reactions)) rev.reactions = [];

  const idx = rev.reactions.indexOf(stampLabel);
  if (idx >= 0) {
    rev.reactions.splice(idx, 1);
  } else {
    rev.reactions.push(stampLabel);
    showToast(`${stampLabel} を子ども画面へ送りました！`);
  }
  saveState();
  renderParentScreen();
}

// ② 希望条件フィルター（折りたたみ開閉 ＆ 設定）
function toggleParentFilterPanel() {
  const body = document.getElementById('parentFilterBody');
  const arrow = document.getElementById('parentFilterArrow');
  const btn = document.getElementById('btnToggleParentFilter');
  if (!body) return;
  const isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'block';
  if (arrow) arrow.textContent = isOpen ? '▼' : '▲';
  if (btn) btn.setAttribute('aria-expanded', String(!isOpen));
}

function setParentCondition(key, value) {
  if (!appState.parentConditions) {
    appState.parentConditions = { commuteMax: 0, genderType: 'any', tuitionMax: 0 };
  }
  appState.parentConditions[key] = value;
  saveState();
  syncParentFilterUI();
  showToast('希望条件を更新しました（子ども画面に反映）');
}

function syncParentFilterUI() {
  const cond = appState.parentConditions || { commuteMax: 0, genderType: 'any', tuitionMax: 0 };

  document.querySelectorAll('#pfCommuteRow .pf-chip').forEach(b => {
    b.classList.toggle('active', Number(b.getAttribute('data-val')) === Number(cond.commuteMax));
  });
  document.querySelectorAll('#pfGenderRow .pf-chip').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-val') === (cond.genderType || 'any'));
  });
  document.querySelectorAll('#pfTuitionRow .pf-chip').forEach(b => {
    b.classList.toggle('active', Number(b.getAttribute('data-val')) === Number(cond.tuitionMax));
  });

  const matchedCount = getFilteredSchoolsByParentConditions(SCHOOLS).length;
  const parts = [];
  if (cond.commuteMax > 0) parts.push(`${cond.commuteMax}分以内`);
  if (cond.genderType === 'coed') parts.push('共学');
  if (cond.genderType === 'boys') parts.push('男子校');
  if (cond.genderType === 'girls') parts.push('女子校');
  if (cond.tuitionMax > 0) parts.push(`${Math.round(cond.tuitionMax / 10000)}万円以内`);

  const summaryEl = document.getElementById('parentFilterSummaryText');
  if (summaryEl) {
    summaryEl.textContent = parts.length > 0
      ? `${parts.join('・')}（対象 ${matchedCount}校）`
      : `条件なし（全${SCHOOLS.length}校を表示中）`;
  }
}

// ========================================================
// 9. デモデータ読込 ＆ リセット（検証用）
// ========================================================
function loadSampleDemoData() {
  const now = Date.now();
  appState = {
    styleAnswers: ['A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A'],
    styleTypeKey: 'A-A-A',
    savedSchoolIds: ['sch_shibaura', 'sch_hiroo', 'sch_shibushibu'],
    reviews: [
      {
        id: 'rev_demo_1',
        schoolId: 'sch_shibaura',
        wakuwakuLevel: 3,
        goodTags: ['🔬 じっけん・授業が楽しそう', '🎨 部活や行事がもりあがりそう'],
        memo: '理科室の3Dプリンターがすごかった！ロボット部の先輩もやさしく教えてくれたよ！',
        createdAt: new Date(now - 1000 * 60 * 25).toISOString(),
        reactions: ['👍 いいね！']
      },
      {
        id: 'rev_demo_2',
        schoolId: 'sch_hiroo',
        wakuwakuLevel: 2,
        goodTags: ['🏫 校舎・図書室がすごい', '✨ せんぱい・先生のふんいきが良い'],
        memo: '校舎がとても明るくてきれいだった。パソコンをみんなで使っていたよ。',
        createdAt: new Date(now - 1000 * 60 * 180).toISOString(),
        reactions: ['✨ 楽しそうだね！', '🏫 また見に行こう！']
      }
    ],
    parentConditions: {
      commuteMax: 0,
      genderType: 'any',
      tuitionMax: 0
    }
  };
  saveState();
  updateGlobalBadges();
  if (currentMainMode === 'parent') {
    renderParentScreen();
  } else {
    renderChildScreen();
  }
  showToast('💡 デモデータを読み込みました！');
}

function resetAllKokoData() {
  if (!confirm('入力した診断結果やふりかえり記録をリセットしますか？')) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  appState = createDefaultState();
  updateGlobalBadges();
  if (currentMainMode === 'parent') {
    renderParentScreen();
  } else {
    renderChildScreen();
  }
  showToast('🗑️ データをリセットしました');
}

// ========================================================
// 10. 初期化
// ========================================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateGlobalBadges();

  const params = new URLSearchParams(window.location.search);
  const modeParam = params.get('mode');
  if (modeParam === 'parent') {
    switchMainMode('parent');
  } else {
    switchMainMode('child');
  }
});
