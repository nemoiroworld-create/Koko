/**
 * 中学受験支援サービス「ここがいいノート」制御スクリプト (app.js)
 * 1画面1問・回答時シュッとスライド切り替え対応
 */

// ==========================================
// 1. マスターデータ（学校プール）
// 47都道府県データベース（nationwide_schools.js）と自動連携
// ==========================================
const SCHOOL_DATABASE = (typeof NATIONWIDE_SCHOOL_LIST !== 'undefined' && Array.isArray(NATIONWIDE_SCHOOL_LIST) && NATIONWIDE_SCHOOL_LIST.length > 0)
  ? NATIONWIDE_SCHOOL_LIST
  : [
    {
      school_id: "sch_shibushibu",
      name: "渋谷教育学園渋谷中学校",
      name_ruby: "しぶやきょういくがくえんしぶやちゅうがっこう",
      official_url: "https://www.shibushibu.jp/",
      catchphrase: "自調自考の精神で、世界に羽ばたく個性を育てる共学校",
      recommend_phrase: "★ 自分で調べ・自分で考える「自調自考」で自由に探究したい人におすすめ！",
      photo_url: "assets/images/real_shibushibu.jpg",
      prefecture: "東京都",
      district: "渋谷区",
      can_walk: true,
      can_bicycle: true,
      course_name: "普通科",
      station_name: "渋谷駅",
      commute_time: 25,
      tuition: 980000,
      gender_type: "coed",
      category: "private",
      religion: "none",
      university_path: "prep",
      atmospheres: ["free", "global"],
      vibe_label: "自由・国際的",
      club_label: "活発",
      record_label: "◎",
      deviation_score: 67,
      match_rate_child: 98,
      recent_passed_records: "東大・京大・ハーバード・スタンフォード等国内外難関大多数",
      events: [
        { id: "ev_shibushibu_bunkasai", title: "飛翔祭（文化祭）", date: "9月20日(土)・21日(日)", type: "文化祭", desc: "生徒が企画運営する自由でエネルギッシュな展示・英語劇・模擬店が満載！" },
        { id: "ev_shibushibu_setsumei", title: "学校説明会＆施設見学", date: "10月25日(土)", type: "学校説明会", desc: "教育方針「自調自考」の紹介や生徒の学校生活の様子を詳しく解説します。" }
      ],
      special_classes: [
        { title: "自調自考論文・探究活動", desc: "自ら問いを立て、1万字以上の本格論文を書き上げる深い思考の授業！" },
        { title: "英語で学ぶプロジェクト学習", desc: "ネイティブ教員による少人数指導で、世界で通じる発信力を磨く！" }
      ],
      school_strengths: [
        "渋谷駅から徒歩7分！アクセス抜群で先進的な都市型キャンパス！",
        "帰国生も多く、日常的に多様な文化や価値観と触れ合える！",
        "「シラバス（年間の学習設計図）」で目標を見通しながら主体的に学べる！"
      ],
      life_simulation: "朝は渋谷駅から賑やかな街並みを歩いて登校。午前中はディベートや探究型の授業で意見を交わし、放課後は部活動や自習室での論文執筆に仲間と熱中します。",
      parent_summary: "【進学・教育】国内外のトップ大学へ高い進学実績を誇る完全中高一贯共学校。シラバス教育と『自調自考論文』により、自ら課題を発見し解決する高い問題解決力を育成します。【環境・費用】渋谷駅徒歩7分。少人数英語指導や海外研修などグローバル教育が充実しており、個性を尊重する自由な校風が強みです。",
      child_summary: "「自分で調べ、自分で考える」がモットーのワクワクする学校！英語を楽しく話せる授業や、好きなテーマをとことん研究できる自由な時間がいっぱいあるよ！",
      tags: ["interest_digital_tech", "interest_reading_history", "interest_social_events"],
      interest_category_label: "国際・社会・探究",
      is_favorite: false
    },
    {
      school_id: "sch_hiroo",
      name: "広尾学園中学校",
      name_ruby: "ひろおがくえんちゅうがっこう",
      official_url: "https://www.hiroogakuen.ed.jp/",
      catchphrase: "最先端サイエンスと国際教育で未来をひらく共学校",
      recommend_phrase: "★ 本格的な実験設備で、科学や先端テクノロジーを学びたい人におすすめ！",
      photo_url: "assets/images/real_hiroo.jpg",
      prefecture: "東京都",
      district: "港区",
      can_walk: false,
      can_bicycle: true,
      course_name: "医進・サイエンス / インターナショナル / 本科",
      station_name: "広尾駅",
      commute_time: 30,
      tuition: 1050000,
      gender_type: "coed",
      category: "private",
      religion: "none",
      university_path: "prep",
      atmospheres: ["stem", "global"],
      vibe_label: "先進・先端科学",
      club_label: "充実",
      record_label: "◎",
      deviation_score: 64,
      match_rate_child: 95,
      recent_passed_records: "東大・難関国立医学部・海外名門大・早慶上理など多数合格",
      events: [
        { id: "ev_hiroo_science", title: "けやき祭（文化祭）＆サイエンスフェア", date: "10月4日(土)・5日(日)", type: "文化祭", desc: "生徒がサイエンスラボで行った最新の研究発表やプレゼンを間近で体感！" },
        { id: "ev_hiroo_setsumei", title: "学校説明会＆ラボ見学会", date: "11月8日(土)", type: "学校説明会", desc: "本格的な理科研究施設やMacBookを使ったICT教育の現場を見学できます。" }
      ],
      special_classes: [
        { title: "先端サイエンス研究ゼミ", desc: "大学研究室レベルの専門ラボで、自らテーマを決めて本物の実験・論文執筆！" },
        { title: "ICT×国際英語プレゼンテーション", desc: "一人一台端末を活用し、英語でリサーチ結果をスライド発表する実践授業！" }
      ],
      school_strengths: [
        "大学研究室に匹敵する3つの本格サイエンスラボを校内に完備！",
        "医療現場の現役医師や大学教授による特別講義・キャリア講座が豊富！",
        "広尾駅すぐそばで通学しやすく、明るく開放的な校舎環境！"
      ],
      life_simulation: "広尾駅から緑豊かな通りを通って登校。放課後は最新ラボで実験機器に触れながら仲間と研究。ICT端末を使って世界中の研究データを調べる探究の日々が待っています。",
      parent_summary: "【進学・教育】医学部・難関理系・海外大学への合格実績が急伸。「医進・サイエンスコース」「インターナショナルコース」など明確な進路志向に対応した専門プログラムが魅力。【環境・費用】広尾駅徒歩1分。1人1台PCを駆使したICT教育と、大学や企業との産学連携による本格的な課題研究環境が整っています。",
      child_summary: "本物の研究者みたいな実験室が3つもある未来的な学校！プログラミングや科学実験が大好きなキミなら、毎日夢中になれること間違いなしだよ！",
      tags: ["interest_science_space", "interest_digital_tech", "interest_crafting_making"],
      interest_category_label: "科学・実験・先端IT",
      is_favorite: false
    },
    {
      school_id: "sch_shibaura",
      name: "芝浦工業大学附属中学校",
      name_ruby: "しばうらこうぎょうだいがくふぞくちゅうがっこう",
      official_url: "https://www.fzk.shibaura-it.ac.jp/",
      catchphrase: "ものづくりと工学の力で、世界を変える理工系人材を育てる",
      recommend_phrase: "★ 3Dプリンタやロボット、工作など「ものづくり」が大好きな人におすすめ！",
      photo_url: "assets/images/real_shibaura.jpg",
      prefecture: "東京都",
      district: "江東区",
      can_walk: false,
      can_bicycle: false,
      course_name: "普通科",
      station_name: "豊洲駅",
      commute_time: 35,
      tuition: 880000,
      gender_type: "coed",
      category: "private",
      religion: "none",
      university_path: "attached",
      atmospheres: ["stem", "both"],
      vibe_label: "理系・ものづくり",
      club_label: "盛ん",
      record_label: "◎",
      deviation_score: 56,
      match_rate_child: 92,
      recent_passed_records: "芝浦工大への推薦進学枠多数 ＆ 国公立大・東京理科大等",
      events: [
        { id: "ev_shibaura_shibasai", title: "芝生祭（文化祭）", date: "9月27日(土)・28日(日)", type: "文化祭", desc: "ロボット大会、電子工作体験、プログラミング展示など理系企画が大集合！" },
        { id: "ev_shibaura_tech", title: "ものづくり体験＆学校説明会", date: "10月11日(土)", type: "学校説明会", desc: "豊洲キャンパスのファブラボで工作や3DCADの体験ができます。" }
      ],
      special_classes: [
        { title: "SHIBAURA探究（IT＆ものづくり）", desc: "中1からプログラミング・3DCAD・ドローン制御を体験し、作品を作り上げる！" },
        { title: "ショートテックアワー", desc: "すべての教科学習と身の回りの科学技術を結びつけて学ぶ独自カリキュラム！" }
      ],
      school_strengths: [
        "豊洲の広大で綺麗なキャンパス！最新のファブラボ（工作工房）を完備！",
        "芝浦工業大学への強固な内部推薦枠があり、安心して探究に没頭できる！",
        "鉄道研究部や電子工作部など、趣味を本気で極められる部活が充実！"
      ],
      life_simulation: "運河沿いの爽やかな豊洲エリアを通って登校。放課後は工房でロボットや工作の設計に没頭。仲間と一緒にアイデアを形にする楽しさに溢れた学校生活です。",
      parent_summary: "【進学・教育】芝浦工業大学への推薦進学を担保しつつ、国公立・早慶上理への外部受験も手厚く支援。大学と直結した高度なSTEAM教育が大きな魅力。【環境・費用】豊洲駅徒歩7分の近代的な免震校舎。週2時間の自立学習時間（SD）により自ら計画を立てて学ぶ自律性が身につきます。",
      child_summary: "かっこいいロボットや3Dプリンターで自由にものづくりができる理工系パラダイス！工作やパソコンが好きなキミの「作りたい！」が全部叶うよ！",
      tags: ["interest_crafting_making", "interest_digital_tech", "interest_science_space"],
      interest_category_label: "ものづくり・ロボット",
      is_favorite: false
    },
    {
      school_id: "sch_kaisei",
      name: "開成中学校",
      name_ruby: "かいせいちゅうがっこう",
      official_url: "https://kaiseigakuen.jp/",
      catchphrase: "質実剛健と自由の気風。仲間とともに高みを目指す伝統男子校",
      recommend_phrase: "★ 最高の仲間と熱い行事に燃え、勉強も部活動もトコトン極めたい人におすすめ！",
      photo_url: "assets/images/real_kaisei.jpg",
      prefecture: "東京都",
      district: "荒川区",
      can_walk: false,
      can_bicycle: false,
      course_name: "普通科",
      station_name: "西日暮里駅",
      commute_time: 25,
      tuition: 820000,
      gender_type: "boys",
      category: "private",
      religion: "none",
      university_path: "prep",
      atmospheres: ["both", "free"],
      vibe_label: "質実剛健・自主自律",
      club_label: "非常に盛ん",
      record_label: "◎",
      deviation_score: 71,
      match_rate_child: 96,
      recent_passed_records: "東大合格者数40年以上連続全国第1位・国公立医学部多数",
      events: [
        { id: "ev_kaisei_undokai", title: "開成大運動会", date: "5月10日(日)", type: "見学イベント", desc: "高3生が後輩を指導する伝統の棒倒し！全校生徒の熱気がスタジアムを包む！" },
        { id: "ev_kaisei_bunkasai", title: "開成祭（文化祭）", date: "9月20日(土)・21日(日)", type: "文化祭", desc: "各部活動のハイレベルな研究発表やクイズ研究会の名物対決など見所満載！" }
      ],
      special_classes: [
        { title: "本格的な理科実験・観察ゼミ", desc: "中1から毎週本格的な実験レポートを書き上げ、科学的思考の基礎を徹底鍛錬！" },
        { title: "大学教養レベルの特別講義", desc: "文学・歴史・数学の深淵に触れる、教員オリジナル教材による知的好奇心の授業！" }
      ],
      school_strengths: [
        "西日暮里駅徒歩2分の好立地！新校舎には広大な理科実験棟や温水プールも！",
        "先輩が後輩を全力で育てる「縦の絆」が非常に強く、一生の仲間ができる！",
        "運動部・文化部ともに全国トップレベルの活発な部活動環境！"
      ],
      life_simulation: "西日暮里駅からすぐの校舎へ。放課後は部活動で思いきり汗を流し、行事前には夜遅くまで仲間と作戦会議。高い学力とたくましいリーダーシップを同時に磨きます。",
      parent_summary: "【進学・教育】国内最高峰の東大合格実績を誇る完全中高一貫男子校。生徒主体の行事運営を通じた高い自治力とリーダーシップの育成、実技・体験を重んじる多面的な教育カリキュラムが魅力です。【環境・費用】西日暮里駅すぐ。質実剛健で互いを高め合う濃密な男子校文化が息づいています。",
      child_summary: "全校生徒が本気で熱中する伝統の大運動会が最高にかっこいい！お互いを認め合える最高の仲間と一緒に、勉強も部活動も思いきり全力で打ち込めるよ！",
      tags: ["interest_sports_athletics", "interest_puzzle_math", "interest_reading_history"],
      interest_category_label: "伝統・文武両道・仲間",
      is_favorite: false
    },
    {
      school_id: "sch_azabu",
      name: "麻布中学校",
      name_ruby: "あざぶちゅうがっこう",
      official_url: "https://www.azabu-jh.ed.jp/",
      catchphrase: "校則のない自由な校風。自分で考え行動する自立の男子校",
      recommend_phrase: "★ 枠にとらわれず、自分の興味をトコトン突き詰めて考え抜きたい人におすすめ！",
      photo_url: "assets/images/real_azabu.jpg",
      prefecture: "東京都",
      district: "港区",
      can_walk: false,
      can_bicycle: true,
      course_name: "普通科",
      station_name: "広尾駅",
      commute_time: 35,
      tuition: 860000,
      gender_type: "boys",
      category: "private",
      religion: "none",
      university_path: "prep",
      atmospheres: ["free"],
      vibe_label: "自由闊達・個性的",
      club_label: "極めて自由",
      record_label: "◎",
      deviation_score: 68,
      match_rate_child: 94,
      recent_passed_records: "東大・京大・難関医学部・海外名門大など多彩な分野へ進学",
      events: [
        { id: "ev_azabu_bunkasai", title: "麻布祭（文化祭）", date: "5月2日〜4日", type: "文化祭", desc: "自由な熱気が爆発！生徒手作りの本格的な研究展示や個性豊かな企画が圧巻！" },
        { id: "ev_azabu_setsumei", title: "麻布中学校 学校説明会", date: "10月18日(土)", type: "学校説明会", desc: "校則がない麻布ならではの教育理念や独自の思考型授業について語られます。" }
      ],
      special_classes: [
        { title: "先生オリジナルの思考深耕プリント", desc: "教科書を使わず、先生手作りの深遠な教材で「なぜ？」をとことん問い続ける授業！" },
        { title: "社会科特別巡検・フィールドワーク", desc: "歴史や地理の現場へ自ら足を運び、自分の目で社会の構造を確かめる探究学習！" }
      ],
      school_strengths: [
        "明文化された細かい校則がなく、自分の頭で行動を判断する自由な環境！",
        "多彩で個性的な生徒たちが互いをリスペクトし合う温かいコミュニティ！",
        "緑あふれる広大なグラウンドと豊かな蔵書を誇る居心地の良い図書室！"
      ],
      life_simulation: "広尾の閑静な丘の上にある校舎へ。放課後は自由なサークル活動や図書室での読書、仲間との熱い議論に花を咲かせます。自分らしさをどこまでも大切にできる毎日です。",
      parent_summary: "【進学・教育】創立125年を超える伝統男子校。教科書に頼らず教員手作りの教材で行う『本質を問う授業』により、生涯にわたる深い思考力と知的好奇心を涵養します。【環境・費用】港区南麻布の閑静な文教地区。校則で縛らず生徒自身の責任と判断に委ねる自由闊達な教育方針が唯一無二の魅力です。",
      child_summary: "なんと細かい校則が一切ない、めちゃくちゃ自由な学校！先生が作った面白いプリントで自分の頭でじっくり考える授業が最高にワクワクするよ！",
      tags: ["interest_reading_history", "interest_puzzle_math", "interest_social_events"],
      interest_category_label: "自由・個性・深い探究",
      is_favorite: false
    },
    {
      school_id: "sch_oin",
      name: "桜蔭中学校",
      name_ruby: "おういんちゅうがっこう",
      official_url: "https://www.oin.ed.jp/",
      catchphrase: "礼と学びの心。自立した女性の知性と品性を育む伝統女子校",
      recommend_phrase: "★ 確かな学力と礼儀作法を身につけ、知的好奇心を深めたい人におすすめ！",
      photo_url: "assets/images/real_oin.jpg",
      prefecture: "東京都",
      district: "文京区",
      can_walk: false,
      can_bicycle: false,
      course_name: "普通科",
      station_name: "水道橋駅",
      commute_time: 30,
      tuition: 850000,
      gender_type: "girls",
      category: "private",
      religion: "none",
      university_path: "prep",
      atmospheres: ["stem", "both"],
      vibe_label: "知性・気品・理系",
      club_label: "盛ん",
      record_label: "◎",
      deviation_score: 70,
      match_rate_child: 97,
      recent_passed_records: "東大理科三類をはじめ東大・難関国公立大医学部合格者数日本一",
      events: [
        { id: "ev_oin_bunkasai", title: "桜蔭祭（文化祭）", date: "9月27日(土)・28日(日)", type: "文化祭", desc: "学術的でハイレベルなクラブ研究発表、美しい合唱、温かいおもてなしを体験！" },
        { id: "ev_oin_setsumei", title: "学校説明会＆施設見学", date: "10月25日(土)", type: "学校説明会", desc: "「礼と学び」の建学精神、中1の礼法授業や理科教育の実践について紹介。" }
      ],
      special_classes: [
        { title: "中1必修の礼法特別授業", desc: "美しい立ち居振る舞いや心遣い、礼儀作法を身につける一生モノの授業！" },
        { title: "高度な理科実験と考察レポート", desc: "充実した実験室で本格的な科学実験を行い、論理的思考力を極限まで高める！" }
      ],
      school_strengths: [
        "水道橋駅から徒歩5分！都心にありながら落ち着いた学習環境！",
        "東大・医学部進学実績で全国屈指！高い学力を持つ仲間と切磋琢磨できる！",
        "茶道・華道・書道や天文部・数学部など、文化的な部活動が非常に充実！"
      ],
      life_simulation: "水道橋駅から坂を上がり落ち着いた校舎へ登校。朝の読書で心を整え、集中して高度な授業に取り組みます。放課後は大好きな部活や仲間との勉強会で充実した時間を過ごします。",
      parent_summary: "【進学・教育】東京女子高等師範学校（現お茶の水女子大）同窓会により設立。東大・国公立医学部合格実績で日本トップを誇り、理数教育と高い論理的思考力を養成。【環境・費用】文京区の落ち着いた文教地区。中学1年次の礼法授業に象徴される、高い知性と品性を兼ね備えた自立した女性を育みます。",
      child_summary: "女子最難関校！算数や理科の実験がすごく面白くて、勉強が大好きな仲間が集まるよ。優しくて頼りになるかっこいい先輩たちがいっぱいいる憧れの学校！",
      tags: ["interest_puzzle_math", "interest_science_space", "interest_reading_history"],
      interest_category_label: "知性・理数・礼儀作法",
      is_favorite: false
    },
    {
      school_id: "sch_jg",
      name: "女子学院中学校",
      name_ruby: "じょしがくいんちゅうがっこう",
      official_url: "https://www.joshigakuin.ed.jp/",
      catchphrase: "キリスト教精神に基づく自由と自立。個性を輝かせる女子校",
      recommend_phrase: "★ 私服通学で自分らしく、意見を交わしながらのびのび学びたい人におすすめ！",
      photo_url: "assets/images/real_jg.jpg",
      prefecture: "東京都",
      district: "千代田区",
      can_walk: false,
      can_bicycle: false,
      course_name: "普通科",
      station_name: "市ケ谷駅",
      commute_time: 25,
      tuition: 860000,
      gender_type: "girls",
      category: "private",
      religion: "christian",
      university_path: "prep",
      atmospheres: ["free"],
      vibe_label: "自由・自立・リベラル",
      club_label: "充実",
      record_label: "◎",
      deviation_score: 68,
      match_rate_child: 93,
      recent_passed_records: "東大・難関国公立・早慶上智・医学部など多彩な名門大へ多数合格",
      events: [
        { id: "ev_jg_magnolia", title: "マグノリア祭（文化祭）", date: "10月11日(土)・13日(祝)", type: "文化祭", desc: "自由な私服の生徒たちが創り出す活気あふれるステージ発表と展示の数々！" },
        { id: "ev_jg_setsumei", title: "学校説明会＆礼拝堂見学", date: "11月1日(土)", type: "学校説明会", desc: "毎朝の礼拝、自由と責任を重んじる教育方針をじっくり聞くことができます。" }
      ],
      special_classes: [
        { title: "朝の礼拝と聖書の学び", desc: "毎朝パイプオルガンの音色とともに、自分と他者を大切にする心を養う時間！" },
        { title: "全教科で行う徹底ディベート・討議", desc: "先生の一方的な講義ではなく、自分の意見を論理的に語り合う白熱の授業！" }
      ],
      school_strengths: [
        "制服がなく私服通学！自分で考えて自分らしく過ごせる自由な校風！",
        "週5日制を採用し、土曜日は自分の好きな探究や活動に時間を使える！",
        "市ケ谷駅から徒歩8分・麹町駅から徒歩3分の好アクセス！"
      ],
      life_simulation: "お気に入りの私服で市ケ谷の校舎へ。朝は礼拝堂で静かに心を落ち着け、授業では仲間と活発にディスカッション。放課後はクラブ活動やおしゃべりを満喫します。",
      parent_summary: "【進学・教育】プロテスタント系完全中高一貫女子校。週5日制を堅持しながら効率的で密度の濃い授業を展開し、難関大学への高い進学実績を維持しています。【環境・費用】千代田区一番町の落ち着いた環境。制服なし・細かい校則なしの環境下で、自ら判断し行動できる自立心豊かな女性を育成します。",
      child_summary: "制服がなくて私服で通える、とってもおしゃれで自由な学校！みんなで楽しく話し合いながら自分の意見を堂々と伝えられる明るい雰囲気が大人気だよ！",
      tags: ["interest_reading_history", "interest_social_events", "interest_arts_music"],
      interest_category_label: "自由・私服・ディベート",
      is_favorite: false
    },
    {
      school_id: "sch_mita",
      name: "三田国際学園中学校",
      name_ruby: "みたこくさいがくえんちゅうがっこう",
      official_url: "https://www.mita-is.ed.jp/",
      catchphrase: "世界標準の教育。相互通行型授業とトリリンガルで未来を拓く共学校",
      recommend_phrase: "★ 英語での授業やアクティブラーニングで、世界とつながりたい人におすすめ！",
      photo_url: "assets/images/real_mita.jpg",
      prefecture: "東京都",
      district: "世田谷区",
      can_walk: false,
      can_bicycle: true,
      course_name: "インターナショナル / メディカルサイエンス / 本科",
      station_name: "用賀駅",
      commute_time: 30,
      tuition: 960000,
      gender_type: "coed",
      category: "private",
      religion: "none",
      university_path: "prep",
      atmospheres: ["global", "stem"],
      vibe_label: "グローバル・探究",
      club_label: "活発",
      record_label: "◎",
      deviation_score: 58,
      match_rate_child: 91,
      recent_passed_records: "海外名門大学・早慶上智・国公立大・理系学部など多数合格",
      events: [
        { id: "ev_mita_bunkasai", title: "三田学園祭（文化祭）", date: "10月4日(土)・5日(日)", type: "文化祭", desc: "英語でのプレゼンやサイエンス研究発表、インターナショナルな模擬店を体験！" },
        { id: "ev_mita_setsumei", title: "オープンキャンパス＆体験授業", date: "11月15日(土)", type: "学校説明会", desc: "相互通行型アクティブラーニングやネイティブ教員による英語授業を体験！" }
      ],
      special_classes: [
        { title: "相互通行型（アクティブラーニング）授業", desc: "先生の問いかけに対し、iPadで意見を共有しながらクラス全員で議論する協働授業！" },
        { title: "イマージョン英語＆グローバル探究", desc: "理科や社会を英語で学び、世界の同世代とオンラインで意見交換する最先端の学び！" }
      ],
      school_strengths: [
        "ネイティブ教員が多数常駐し、日常的に英語が飛び交う国際的な環境！",
        "世田谷の緑豊かな広大なキャンパスに充実したICT設備とラボ！",
        "「考える力（THINK & ACT）」を伸ばすプロジェクト学習が充実！"
      ],
      life_simulation: "用賀駅からイチョウ並木を通って登校。授業ではiPadを使って自分のアイデアを即座にクラスにシェア。放課後は英語サークルや実験室で仲間とプロジェクトを進めます。",
      parent_summary: "【進学・教育】先進的なトリリンガル教育と相互通行型授業（アクティブラーニング）を実践。海外大進学から国内難関大・医学系まで、時代を先取るハイブリッド進路支援が特色。【環境・費用】用賀駅徒歩5分の緑豊かなキャンパス。一人一台端末と多彩なサイエンス・国際クラスが魅力です。",
      child_summary: "先生の話を聞くだけじゃなく、みんなでクイズみたいに話し合って解決する授業が超楽しい！英語も自然にペラペラになれちゃうグローバルな共学校だよ！",
      tags: ["interest_digital_tech", "interest_science_space", "interest_social_events"],
      interest_category_label: "グローバル・英語・協働探究",
      is_favorite: false
    }
  ];

const CHILD_INTEREST_OPTIONS = [
  { id: "interest_nature_biology", title: "生き物・自然", desc: "いきもの・しぜんの観察や飼育", icon: "leaf" },
  { id: "interest_crafting_making", title: "ものづくり・工作", desc: "こうさく、ロボット、デザイン", icon: "palette" },
  { id: "interest_arts_music", title: "絵・音楽・アート", desc: "イラスト、吹奏楽、合唱", icon: "music" },
  { id: "interest_sports_athletics", title: "体を動かすこと・スポーツ", desc: "球技、走ること、外遊び", icon: "trophy" },
  { id: "interest_digital_tech", title: "パソコン・ゲーム・プログラミング", desc: "ICT、ゲーム制作、コード", icon: "code" },
  { id: "interest_reading_history", title: "本・ものがたり・歴史", desc: "読書、むかしの話、社会の仕組み", icon: "book" },
  { id: "interest_science_space", title: "実験・科学・宇宙", desc: "じっけん、星や天気の不思議", icon: "flask" },
  { id: "interest_cooking_food", title: "料理・おかし作り", desc: "ごはんやお菓子を作ること", icon: "utensils" },
  { id: "interest_social_events", title: "友だちとおしゃべり・イベント", desc: "みんなでお祭りや企画をすること", icon: "map" },
  { id: "interest_puzzle_math", title: "なぞ解き・パズル・計算", desc: "推理、ひらめき、クイズ研究", icon: "calculator" }
];

// 興味関心タグの日本語マッピング
const CHILD_INTEREST_LABEL_MAP = {
  "interest_nature_biology": "生き物・自然",
  "interest_crafting_making": "ものづくり・工作",
  "interest_arts_music": "絵・音楽・アート",
  "interest_sports_athletics": "体を動かすこと・スポーツ",
  "interest_digital_tech": "パソコン・ゲーム・プログラミング",
  "interest_reading_history": "本・ものがたり・歴史",
  "interest_science_space": "実験・科学・宇宙",
  "interest_cooking_food": "料理・おかし作り",
  "interest_social_events": "友だちとおしゃべり・イベント",
  "interest_puzzle_math": "なぞ解き・パズル・計算"
};

// 質問選択肢タグの日本語マッピング
const CHILD_CHOICE_LABEL_MAP = {
  // 夢中になる瞬間
  "moment_invention": "新しいアイデアを思いついて形にしたとき",
  "moment_discovery": "仕組みや理由がわかって「なるほど！」と思ったとき",
  "moment_collaboration": "友だちやチームのみんなで力を合わせてできたとき",
  "moment_mastery": "練習や工夫を重ねてできるようになったとき",
  "craft": "自分でモノや作品をつくる時間",
  "reading": "物語や本をじっくり読む時間",
  "experiment": "ふしぎを実験して確かめる時間",
  "nature": "自然や生き物とふれあう時間",

  // 理想の放課後
  "lifestyle_club_active": "部活に思いっきり打ちこんで毎日汗を流したい",
  "lifestyle_relax_social": "友だちとおしゃべりしたり中庭でのんびり過ごしたい",
  "lifestyle_individual_focus": "図書館や好きな教室で趣味や勉強に没頭したい",
  "lifestyle_event_driven": "季節のお祭りや行事の準備をみんなでワイワイやりたい",
  "club_active": "部活や運動で思いっきり汗を流す",
  "lab_diy": "工房やパソコン室で工作・プログラミング",
  "library_reading": "静かな図書室で好きな本に没頭",
  "chill_friends": "カフェテリアや広場で友達とおしゃべり",

  // 好きな授業スタイル
  "study_lecture_expert": "先生の話が面白くてグングン学べる授業",
  "study_inquiry_ict": "パソコンを使って自分で調べ発表する授業",
  "study_hands_on": "実験や見学など実際に手や体を動かす授業",
  "study_discussion_group": "みんなで意見を出し合って探究する授業",
  "hands_on": "体験や実験が多いアクティブな授業",
  "discussion": "みんなで意見を出し合う探究・ゼミ形式",
  "deep_lecture": "専門的な知識を深く掘り下げる講義",
  "global_english": "ネイティブの先生と英語で話す実践授業",

  // 居心地のよい場所
  "facility_rich_library": "本がたくさん並んで落ち着ける広くてきれいな図書館",
  "facility_maker_lab": "本格的な実験器具や工作道具、PCがそろう教室",
  "facility_sports_arena": "広いグラウンドやきれいな体育館など運動できる設備",
  "facility_open_lounge": "ベンチや芝生があって友だちと語り合える中庭やラウンジ",
  "high_tech_lab": "最新の3Dプリンタや実験設備があるラボ",
  "grand_library": "天井が高く吹き抜けの開放的な図書室",
  "natural_grounds": "緑豊かで広大なグラウンドや芝生テラス",
  "cozy_cafe": "居心地のよいカフェテリアや交流ラウンジ",

  // 先生・先輩との関係
  "relation_supportive_care": "困ったときにすぐ相談に乗ってていねいに教えてくれる先生",
  "relation_autonomous_trust": "生徒の自主性を信じてのびのび見守ってくれる先生",
  "relation_friendly_seniors": "部活や行事で優しく声をかけてリードしてくれる先輩",
  "relation_passionate_teachers": "自分の教科への情熱や大好きなことを語ってくれる先生"
};

// 設定完了判定ヘルパー（保護者・子供ともに全設定を完了したか厳格にチェック）
function isParentConfigured() {
  const p = AppSchema.parent_profile;
  if (!p) return false;
  return !!p.is_completed;
}

function isChildConfigured() {
  const c = AppSchema.child_profile;
  if (!c) return false;
  return !!c.is_completed;
}

// ==========================================
// 2. アプリ共通ステート（一人一人の個別アカウント設定に対応した初期状態）
// ==========================================
const DEFAULT_EMPTY_SCHEMA = {
  household_id: "",
  parent_name: "",
  parent_avatar: "👤",
  child_name: "",
  child_avatar: "👦",
  parent_profile: {
    is_completed: false, // 条件設定がすべて完了したか
    address: "",
    station: "",
    conditions: {
      commute_time_max: 60,
      tuition_max: 0,
      transportation: [],
      school_gender_type: "",
      school_category: [],
      religion_policy: "",
      university_path: "",
      desired_atmospheres: []
    },
    strict_filters: []
  },
  child_profile: {
    is_completed: false, // 質問に回答完了したかどうかのフラグ
    gender: "", // 初期は未選択 ("" | "boy" | "girl")
    interests: [],
    moment: "",
    lifestyle: "",
    study: "",
    facility: "",
    relation: "",
    free_comments: {
      step1: "",
      q1: "",
      q2: "",
      q3: "",
      q4: "",
      q5: ""
    }
  },
  recommended_schools: [],
  // 行く前（予定）と行った後（振り返り）を管理する見学予定・記録リスト
  visit_plans: [],
  visit_reviews: [],
  // 親子のつぶやき・足跡データ
  family_posts: [],
  family_footprints: [],
  // 子どもが足跡として残すものを自分で決める制限設定（カテゴリー別）
  child_footprint_settings: {
    is_configured: false,
    allowed_actions: {
      like_post: true,
      reply_post: true,
      favorite_school: true,
      view_school: true,
      review_event: true
    }
  }
};

let AppSchema = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA));

let currentRole = "parent";
let parentCurrentStep = 1;     // 1..10, 11: Phase2, 12: UrlCard
let childCurrentStep = 1;      // 1..7, 'result'
let currentReviewPlanId = null; // 振り返り対象のプランID

let isAnimating = false;

// ==========================================
// 3. シュッと切り替わるスライド制御コア
// ==========================================
function performSlideTransition(currentSlideEl, nextSlideEl, direction = 'next', onComplete = null) {
  if (isAnimating || !currentSlideEl || !nextSlideEl || currentSlideEl === nextSlideEl) {
    if (onComplete) onComplete();
    return;
  }
  isAnimating = true;

  const outClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
  const inClass = direction === 'next' ? 'slide-in-right' : 'slide-in-left';

  // 次のスライドを表示準備
  nextSlideEl.style.display = 'block';
  nextSlideEl.classList.remove('slide-in-right', 'slide-in-left', 'slide-out-left', 'slide-out-right', 'active');
  currentSlideEl.classList.remove('slide-in-right', 'slide-in-left', 'slide-out-left', 'slide-out-right', 'active');

  // アニメーションクラス付与
  currentSlideEl.classList.add(outClass);
  nextSlideEl.classList.add(inClass);

  setTimeout(() => {
    currentSlideEl.style.display = 'none';
    currentSlideEl.classList.remove(outClass);

    nextSlideEl.classList.remove(inClass);
    nextSlideEl.classList.add('active');

    isAnimating = false;
    if (onComplete) onComplete();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 280);
}

// 互換性ヘルパー：IDまたは要素を受け取ってスライド切り替えを実行
function slideQuestionStep(currentSlideId, nextSlideId, direction = 'next', onComplete = null) {
  const currentEl = typeof currentSlideId === 'string' ? document.getElementById(currentSlideId) : currentSlideId;
  const nextEl = typeof nextSlideId === 'string' ? document.getElementById(nextSlideId) : nextSlideId;
  if (!currentEl || !nextEl) {
    if (onComplete) onComplete();
    return;
  }
  performSlideTransition(currentEl, nextEl, direction, onComplete);
}

// ==========================================
// 4. ユーザーモード（保護者画面 ⇄ 子ども画面 ⇄ 親子画面）の切り替え
// 各画面（parent / child / family）が完全に独立した画面状態を持つ設計
// ==========================================
let currentUserMode = 'parent'; // デフォルトは保護者画面
let familyActiveActor = 'parent'; // 親子画面で現在操作中のロール ('parent' | 'child')

// 各モードごとの独立した画面状態（子どもの「学校を詳しくみる」が保護者や親子に連動しないように分離）
const modeScreenState = {
  parent: { role: 'home', detailSchoolId: null, prevRoleBeforeDetail: 'home', scroll: 0 },
  child: { role: 'home', detailSchoolId: null, prevRoleBeforeDetail: 'home', scroll: 0 },
  family: { role: 'home', detailSchoolId: null, prevRoleBeforeDetail: 'home', scroll: 0 }
};

function syncChildModeBodyClass(mode) {
  if (document && document.body && document.body.classList) {
    document.body.classList.toggle('child-mode-active', mode === 'child');
  }
}

function getCurrentActorRole() {
  if (currentUserMode === 'child') return 'child';
  if (currentUserMode === 'parent') return 'parent';
  return familyActiveActor || 'parent';
}

function switchUserMode(mode) {
  const prevMode = currentUserMode;

  // 切り替え前のモードの現在画面状態を保存（他のモードと混ざらないように独立保存）
  if (prevMode && modeScreenState[prevMode] && currentRole && currentRole !== 'welcome') {
    const savedRole = (currentRole === 'parent' || currentRole === 'child') ? 'home' : currentRole;
    modeScreenState[prevMode] = {
      role: savedRole,
      detailSchoolId: currentDetailSchoolId,
      prevRoleBeforeDetail: previousRoleBeforeDetail || 'home',
      scroll: window.scrollY || (document.documentElement ? document.documentElement.scrollTop : 0) || 0
    };
  }

  // すでに同じモードボタンを押した場合は、そのモードのホーム画面へ戻す
  if (prevMode === mode && modeScreenState[mode]) {
    modeScreenState[mode].role = 'home';
    modeScreenState[mode].detailSchoolId = null;
  }

  if (mode === 'parent' || mode === 'child') {
    familyActiveActor = mode;
  }
  currentUserMode = mode;
  syncChildModeBodyClass(mode);

  // ピルボタンのactive状態更新
  updateHeaderModePills(mode);
  exitOnboardingMode();

  // 親子画面は常に独立した親子ホーム画面を表示
  if (mode === 'family') {
    currentDetailSchoolId = null;
    previousRoleBeforeDetail = 'home';
    switchAppView('home');
    return;
  }

  // 切り替え先モード（保護者 または 子ども）自身の保存済み画面状態を復元
  const targetState = modeScreenState[mode] || { role: 'home', detailSchoolId: null, prevRoleBeforeDetail: 'home', scroll: 0 };
  previousRoleBeforeDetail = targetState.prevRoleBeforeDetail || 'home';
  currentDetailSchoolId = targetState.detailSchoolId || null;

  if (targetState.role === 'school-detail' && targetState.detailSchoolId) {
    openSchoolDetailScreen(targetState.detailSchoolId, { skipFootprint: true });
  } else {
    switchAppView(targetState.role || 'home');
  }
}

// ==========================================
// 4-2. ナビゲーション切り替え (スマホ固定ボトムナビ連動)
// ==========================================
function showWelcomeView() {
  document.body.classList.add('welcome-active');
  document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.role-view').forEach(view => view.classList.remove('active'));
  const view = document.getElementById('roleWelcomeView');
  if (view) view.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function startAppFromWelcome(selectedRole = 'parent') {
  document.body.classList.remove('welcome-active');
  const welcomeView = document.getElementById('roleWelcomeView');
  if (welcomeView) {
    welcomeView.classList.remove('active');
  }
  if (selectedRole === 'child') {
    startChildOnboarding();
  } else {
    startParentOnboarding();
  }
}
window.startAppFromWelcome = startAppFromWelcome;

function switchAppView(viewName) {
  if (viewName === 'welcome') {
    showWelcomeView();
    return;
  }

  // 通常ビューへの遷移時はウェルカムモードを解除
  document.body.classList.remove('welcome-active');
  syncChildModeBodyClass(currentUserMode);
  currentRole = viewName;

  // 現在のモードの画面状態を更新（他モードには影響しない）
  if (currentUserMode && modeScreenState[currentUserMode]) {
    if (viewName !== 'parent' && viewName !== 'child') {
      modeScreenState[currentUserMode].role = viewName;
      if (viewName !== 'school-detail') {
        modeScreenState[currentUserMode].detailSchoolId = null;
      }
    }
  }

  // すべてのアクティブ状態を一旦リセット
  document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.role-view').forEach(view => view.classList.remove('active'));

  if (viewName === 'home') {
    const bNav = document.getElementById('bNavHome');
    if (bNav) bNav.classList.add('active');
    const view = document.getElementById('roleHomeView');
    if (view) view.classList.add('active');

    const homeParent = document.getElementById('homeParentViewBlock');
    const homeChild = document.getElementById('homeChildViewBlock');
    const homeFamily = document.getElementById('homeFamilyViewBlock');

    // 現在のユーザーモードに応じて描画
    if (currentUserMode === 'parent') {
      if (homeParent) homeParent.style.display = 'block';
      if (homeChild) homeChild.style.display = 'none';
      if (homeFamily) homeFamily.style.display = 'none';
      renderParentHomeDashboard();
    } else if (currentUserMode === 'child') {
      if (homeParent) homeParent.style.display = 'none';
      if (homeChild) homeChild.style.display = 'block';
      if (homeFamily) homeFamily.style.display = 'none';
      renderChildSchoolZukan();
      renderHomeRecommendedSchools();
      renderHomeInterestAlternativeSchools();
    } else if (currentUserMode === 'family') {
      if (homeParent) homeParent.style.display = 'none';
      if (homeChild) homeChild.style.display = 'none';
      if (homeFamily) homeFamily.style.display = 'block';
      renderFamilyScreen();
    }
  } else if (viewName === 'search') {
    const bNav = document.getElementById('bNavSearch');
    if (bNav) bNav.classList.add('active');
    const view = document.getElementById('roleSchoolSearchView');
    if (view) view.classList.add('active');
    renderSchoolSearchList(currentQuickTag || 'all');
  } else if (viewName === 'review') {
    const bNav = document.getElementById('bNavReview');
    if (bNav) bNav.classList.add('active');
    const view = document.getElementById('roleReviewView');
    if (view) view.classList.add('active');
    initReviewWizard();
  } else if (viewName === 'mypage') {
    const bNav = document.getElementById('bNavMypage');
    if (bNav) bNav.classList.add('active');
    const view = document.getElementById('roleMypageView');
    if (view) view.classList.add('active');
    initMypageProfile();
    renderMypageFavorites();
  } else if (viewName === 'parent') {
    const view = document.getElementById('roleParentView');
    if (view) view.classList.add('active');
  } else if (viewName === 'child') {
    const view = document.getElementById('roleChildView');
    if (view) view.classList.add('active');

    // すでに診断が完了している場合は結果画面を表示、未完了なら第1問を表示
    if (AppSchema.child_profile && AppSchema.child_profile.is_completed && AppSchema.child_profile.style_type_key) {
      const quizSlide = document.getElementById('childStyleQuizSlide');
      if (quizSlide) {
        quizSlide.style.display = 'none';
        quizSlide.classList.remove('active');
      }
      const resEl = document.getElementById('cSlideResult');
      if (resEl) {
        resEl.style.display = 'block';
        resEl.classList.add('active');
      }
      const styleObj = SCHOOL_STYLE_TYPES[AppSchema.child_profile.style_type_key] || SCHOOL_STYLE_TYPES['A-A-A'];
      updateChildStyleProgress(9, true);
      renderChildStyleResultCard(styleObj);
      const recContainer = document.getElementById('childRecommendedList');
      if (recContainer) {
        const recSchools = getRecommendedSchoolsForStyleType(styleObj);
        recContainer.innerHTML = recSchools.map((sch, idx) => renderStandardSchoolCardHtml(sch, {
          rankInfo: { label: `おすすめ ${idx + 1}` },
          matchScore: 98 - idx * 3
        })).join('');
      }
    } else {
      renderChildStyleQuestion(0, 'next');
    }
  } else if (viewName === 'compare') {
    const bNav = document.getElementById('bNavSearch');
    if (bNav) bNav.classList.add('active');
    const view = document.getElementById('roleCompareView');
    if (view) view.classList.add('active');
    renderCompareTable("sch_shibushibu", "sch_hiroo");
  } else if (viewName === 'school-detail') {
    const prevNavId = (previousRoleBeforeDetail === 'search') ? 'bNavSearch' : (previousRoleBeforeDetail === 'mypage' ? 'bNavMypage' : (previousRoleBeforeDetail === 'review' ? 'bNavReview' : 'bNavHome'));
    const bNav = document.getElementById(prevNavId);
    if (bNav) bNav.classList.add('active');

    const view = document.getElementById('roleSchoolDetailView');
    if (view) view.classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let previousRoleBeforeDetail = 'home';
let currentDetailSchoolId = null;

function switchMainRole(role) {
  switchAppView(role);
}

function getHeartSvg(isFilled = false) {
  if (isFilled) {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="var(--koko-pink)" stroke="var(--koko-pink)" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  }
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

// ==========================================
// 学校写真プレースホルダー（大体のあたり）描画ヘルパー
// ==========================================
// ==========================================
// 子ども向けビジュアルアイコンSVG（大きくわかりやすいイラストアイコン）
// ==========================================
function getChildVisualIconSvg(type, size = 38) {
  switch (type) {
    case 'flask':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 8H30M21 8V18L11 35C9.8 37 11.2 39.5 13.6 39.5H34.4C36.8 39.5 38.2 37 37 35L27 18V8" stroke="#F59E0B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14.5 29.5H33.5L36.5 34.8C37.3 36.2 36.3 38 34.6 38H13.4C11.7 38 10.7 36.2 11.5 34.8L14.5 29.5Z" fill="#FDE68A"/>
        <circle cx="22" cy="33" r="2" fill="#F59E0B"/>
        <circle cx="28" cy="25" r="2.2" fill="#FBBF24"/>
      </svg>`;
    case 'flask_pink':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 8H30M21 8V18L11 35C9.8 37 11.2 39.5 13.6 39.5H34.4C36.8 39.5 38.2 37 37 35L27 18V8" stroke="#EC4899" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14.5 29.5H33.5L36.5 34.8C37.3 36.2 36.3 38 34.6 38H13.4C11.7 38 10.7 36.2 11.5 34.8L14.5 29.5Z" fill="#F472B6"/>
        <circle cx="22" cy="33" r="2" fill="#FFFFFF"/>
        <circle cx="27" cy="25" r="2" fill="#F472B6"/>
      </svg>`;
    case 'globe':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="16" fill="#DBEAFE" stroke="#3B82F6" stroke-width="3"/>
        <ellipse cx="24" cy="24" rx="7.5" ry="16" stroke="#3B82F6" stroke-width="2.6"/>
        <line x1="9" y1="19" x2="39" y2="19" stroke="#3B82F6" stroke-width="2.5"/>
        <line x1="9" y1="29" x2="39" y2="29" stroke="#3B82F6" stroke-width="2.5"/>
      </svg>`;
    case 'friends':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="17" r="6" fill="#FBBF24"/>
        <circle cx="31" cy="18" r="5" fill="#FDE68A"/>
        <path d="M8 36C8 30.5 12.5 26 18 26C23.5 26 28 30.5 28 36H8Z" fill="#FBBF24"/>
        <path d="M24 36C24 31.5 27.2 28 31.5 28C35.8 28 39 31.5 39 36H24Z" fill="#FCD34D"/>
      </svg>`;
    case 'friends_blue':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="16" r="5.5" fill="#38BDF8"/>
        <circle cx="13.5" cy="19" r="4.2" fill="#7DD3FC"/>
        <circle cx="34.5" cy="19" r="4.2" fill="#7DD3FC"/>
        <path d="M14 36C14 30.5 18.5 26.5 24 26.5C29.5 26.5 34 30.5 34 36H14Z" fill="#0284C7"/>
        <path d="M6 36C6 32 9 29 13 29C15.5 29 17.5 30.2 18.5 32" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        <path d="M42 36C42 32 39 29 35 29C32.5 29 30.5 30.2 29.5 32" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'laptop':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="28" height="19" rx="3" fill="#DDD6FE" stroke="#8B5CF6" stroke-width="3"/>
        <path d="M6 34H42L39 38H9L6 34Z" fill="#8B5CF6"/>
      </svg>`;
    case 'book':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 13C14 11 20 12 24 15C28 12 34 11 40 13V35C34 33 28 34 24 37C20 34 14 33 8 35V13Z" fill="#FEF3C7" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>
        <line x1="24" y1="15" x2="24" y2="37" stroke="#D97706" stroke-width="3"/>
      </svg>`;
    case 'sports':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="15" fill="#DCFCE7" stroke="#10B981" stroke-width="3"/>
        <path d="M14 14C19 19 19 29 14 34M34 14C29 19 29 29 34 34M9 24H39" stroke="#10B981" stroke-width="2.6"/>
      </svg>`;
    case 'nature':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 10C15 10 11 18 11 25C11 32 17 36 24 36C31 36 37 32 37 25C37 18 33 10 24 10Z" fill="#BBF7D0" stroke="#16A34A" stroke-width="3"/>
        <path d="M24 20V40M24 27L18 22M24 30L30 24" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    default:
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 8L28 19L39 23L28 27L24 38L20 27L9 23L20 19L24 8Z" fill="#FDE68A" stroke="#F59E0B" stroke-width="3" stroke-linejoin="round"/>
      </svg>`;
  }
}

// ==========================================
// 学校ごとの「この学校のすごいところ」3大ビジュアルポイント生成
// ==========================================
function getChildThreeVisualStrengths(school) {
  if (!school) {
    return [
      { emoji: '🔬', bg: '#E0F2FE', label: '毎日じっけんができる' },
      { emoji: '📚', bg: '#FEF3C7', label: '本がいっぱいの図書館' },
      { emoji: '⚽', bg: '#DCFCE7', label: 'グラウンドが広い' }
    ];
  }
  const name = school.name || '';
  const text = `${name} ${school.vibe_label || ''} ${school.catchphrase || ''} ${(school.tags || []).join(' ')} ${(school.school_strengths || []).join(' ')}`;

  if (name.includes('広尾')) {
    return [
      { emoji: '🔬', bg: '#E0F2FE', label: '毎日じっけんができる' },
      { emoji: '🌍', bg: '#FEF3C7', label: '世界のことばを話せる' },
      { emoji: '💻', bg: '#EDE9FE', label: '1人1台パソコン学習' }
    ];
  }
  if (name.includes('渋谷教育')) {
    return [
      { emoji: '📚', bg: '#FEF3C7', label: 'じぶんで調べて発表' },
      { emoji: '🌍', bg: '#E0F2FE', label: '世界とつながる毎日' },
      { emoji: '🤝', bg: '#DCFCE7', label: 'じゆうに楽しむ仲間' }
    ];
  }
  if (name.includes('芝浦')) {
    return [
      { emoji: '🤖', bg: '#EDE9FE', label: 'ロボットやものづくり' },
      { emoji: '🔬', bg: '#E0F2FE', label: 'じっけんがもりだくさん' },
      { emoji: '😄', bg: '#FEF3C7', label: 'やさしい先輩と先生' }
    ];
  }
  if (name.includes('開成')) {
    return [
      { emoji: '⚽', bg: '#DCFCE7', label: 'あつい運動会で大かつやく' },
      { emoji: '📚', bg: '#FEF3C7', label: 'ふかく学べるじゅぎょう' },
      { emoji: '🤝', bg: '#E0F2FE', label: '一生の友だちができる' }
    ];
  }
  if (name.includes('麻布')) {
    return [
      { emoji: '✨', bg: '#FEF3C7', label: 'じゆうな校風でのびのび' },
      { emoji: '🔬', bg: '#E0F2FE', label: 'すきなことをとことん研究' },
      { emoji: '🎉', bg: '#FCE7F3', label: '文化祭がめちゃくちゃ熱い' }
    ];
  }
  if (name.includes('桜蔭')) {
    return [
      { emoji: '🔬', bg: '#E0F2FE', label: '本格的なじっけんができる' },
      { emoji: '📚', bg: '#FEF3C7', label: '本が3万さつ以上の図書館' },
      { emoji: '🤝', bg: '#FCE7F3', label: 'みんなで助け合う仲間' }
    ];
  }
  if (name.includes('女子学院')) {
    return [
      { emoji: '✨', bg: '#FEF3C7', label: 'じぶんで考える自由な毎日' },
      { emoji: '🎵', bg: '#FCE7F3', label: '音楽や部活がたのしい' },
      { emoji: '🤝', bg: '#E0F2FE', label: '個性をみとめ合う仲間' }
    ];
  }
  if (name.includes('雙葉')) {
    return [
      { emoji: '🌍', bg: '#E0F2FE', label: '英語やフランス語が学べる' },
      { emoji: '📚', bg: '#FEF3C7', label: 'きれいな図書館で読書' },
      { emoji: '😊', bg: '#FCE7F3', label: 'あたたかい先生と仲間' }
    ];
  }

  const list = [];
  if (/理科|実験|科学|サイエンス|宇宙|医|理数|ものづくり/.test(text)) {
    list.push({ emoji: '🔬', bg: '#E0F2FE', label: '毎日じっけんができる' });
  }
  if (/図書|読書|探究|自調|論文/.test(text) && list.length < 3) {
    list.push({ emoji: '📚', bg: '#FEF3C7', label: '本がいっぱいの図書館' });
  }
  if (/部活|スポーツ|文武|グラウンド|運動/.test(text) && list.length < 3) {
    list.push({ emoji: '⚽', bg: '#DCFCE7', label: 'グラウンドが広い' });
  }
  if (/英語|国際|グローバル|留学|世界/.test(text) && list.length < 3) {
    list.push({ emoji: '🌍', bg: '#E0F2FE', label: '世界のことばが学べる' });
  }
  if (/ICT|パソコン|デジタル|プログラミング|ロボ|3D/.test(text) && list.length < 3) {
    list.push({ emoji: '💻', bg: '#EDE9FE', label: 'パソコンで楽しく学ぶ' });
  }
  if (/自然|緑|フィールド|環境|キャンパス/.test(text) && list.length < 3) {
    list.push({ emoji: '🌳', bg: '#DCFCE7', label: '緑がいっぱいの校庭' });
  }

  const defaults = [
    { emoji: '🔬', bg: '#E0F2FE', label: 'ワクワク実験・たいけん' },
    { emoji: '📚', bg: '#FEF3C7', label: '本がたくさんある図書館' },
    { emoji: '⚽', bg: '#DCFCE7', label: '部活や行事がたのしい' }
  ];
  for (const d of defaults) {
    if (list.length >= 3) break;
    if (!list.some(item => item.emoji === d.emoji)) {
      list.push(d);
    }
  }
  return list.slice(0, 3);
}

function renderChildThreeStrengthsBoxHtml(school) {
  const items = getChildThreeVisualStrengths(school);
  return `
    <div class="child-three-strengths-box">
      <div class="child-three-strengths-header">
        <span class="child-sparkle-pink">✦</span>
        <span>こんな毎日がすごせるよ！</span>
      </div>
      <div class="child-daily-life-list">
        ${items.map(it => `
          <div class="child-daily-life-row">
            <span class="child-daily-life-emoji" style="background-color:${it.bg || '#E0F2FE'};">${it.emoji}</span>
            <span class="child-daily-life-text">${it.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ==========================================
// 学校の雰囲気別フラットイラストSVG（理科室・図書室・グラウンド・校舎／完全単色・グラデーションなし）
// ==========================================
function getSchoolIllustrationScene(school) {
  const name = (school && school.name) || '';
  if (name.includes('広尾') || name.includes('芝浦')) return 'lab';
  if (name.includes('桜蔭') || name.includes('雙葉') || name.includes('渋谷教育')) return 'library';
  if (name.includes('開成') || name.includes('麻布')) return 'ground';
  return 'campus';
}

function renderSchoolThemeIllustrationSvg(school) {
  const scene = getSchoolIllustrationScene(school);

  // ① 理科室・実験ラボ
  if (scene === 'lab') {
    return `
      <svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="180" fill="#DBEAFE" />
        <!-- 大きな窓 -->
        <rect x="28" y="18" width="120" height="72" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="4" />
        <line x1="88" y1="18" x2="88" y2="90" stroke="#93C5FD" stroke-width="3" />
        <!-- 黒板 -->
        <rect x="172" y="18" width="196" height="74" rx="8" fill="#1E3A8A" stroke="#F59E0B" stroke-width="5" />
        <circle cx="220" cy="52" r="14" fill="none" stroke="#93C5FD" stroke-width="3" />
        <circle cx="220" cy="52" r="4" fill="#FDE047" />
        <line x1="252" y1="42" x2="342" y2="42" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
        <line x1="252" y1="58" x2="322" y2="58" stroke="#93C5FD" stroke-width="4" stroke-linecap="round" />
        <line x1="252" y1="74" x2="300" y2="74" stroke="#FDE047" stroke-width="4" stroke-linecap="round" />
        <!-- 実験テーブル -->
        <rect x="0" y="128" width="400" height="52" fill="#FFFFFF" />
        <rect x="0" y="124" width="400" height="10" fill="#2563EB" />
        <!-- 三角フラスコ（緑の液体） -->
        <polygon points="96,86 116,86 132,124 80,124" fill="#FFFFFF" stroke="#1E293B" stroke-width="3" />
        <polygon points="88,108 124,108 130,123 82,123" fill="#22C55E" />
        <circle cx="102" cy="115" r="3" fill="#FFFFFF" />
        <circle cx="111" cy="112" r="2.5" fill="#FFFFFF" />
        <!-- 試験管スタンド（ピンク・黄・水色） -->
        <rect x="164" y="92" width="12" height="32" rx="6" fill="#EC4899" stroke="#1E293B" stroke-width="2.5" />
        <rect x="184" y="88" width="12" height="36" rx="6" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5" />
        <rect x="204" y="94" width="12" height="30" rx="6" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5" />
        <rect x="154" y="116" width="72" height="8" rx="3" fill="#92400E" />
        <!-- 顕微鏡・パソコン -->
        <rect x="268" y="86" width="64" height="38" rx="6" fill="#1E293B" />
        <rect x="274" y="92" width="52" height="26" rx="3" fill="#38BDF8" />
        <rect x="258" y="122" width="84" height="6" rx="3" fill="#64748B" />
      </svg>
    `;
  }

  // ② 図書室・本棚
  if (scene === 'library') {
    return `
      <svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="180" fill="#FEF3C7" />
        <!-- 左の本棚 -->
        <rect x="22" y="18" width="112" height="114" rx="8" fill="#B45309" />
        <rect x="30" y="28" width="96" height="42" fill="#FEF9C3" />
        <rect x="30" y="78" width="96" height="44" fill="#FEF9C3" />
        <!-- 本たち（上段） -->
        <rect x="36" y="34" width="14" height="36" rx="2" fill="#EF4444" />
        <rect x="52" y="38" width="12" height="32" rx="2" fill="#3B82F6" />
        <rect x="66" y="32" width="16" height="38" rx="2" fill="#10B981" />
        <rect x="84" y="36" width="14" height="34" rx="2" fill="#F59E0B" />
        <rect x="100" y="34" width="18" height="36" rx="2" fill="#8B5CF6" />
        <!-- 本たち（下段） -->
        <rect x="36" y="84" width="16" height="38" rx="2" fill="#16A34A" />
        <rect x="54" y="88" width="14" height="34" rx="2" fill="#EC4899" />
        <rect x="70" y="84" width="14" height="38" rx="2" fill="#0EA5E9" />
        <rect x="86" y="88" width="16" height="34" rx="2" fill="#F97316" />
        <rect x="104" y="84" width="14" height="38" rx="2" fill="#2563EB" />
        <!-- 大きな明るい窓 -->
        <rect x="154" y="22" width="94" height="84" rx="10" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="5" />
        <circle cx="182" cy="48" r="11" fill="#FDE047" />
        <ellipse cx="218" cy="64" rx="18" ry="8" fill="#FFFFFF" />
        <!-- 右の本棚 -->
        <rect x="268" y="18" width="110" height="114" rx="8" fill="#B45309" />
        <rect x="276" y="28" width="94" height="42" fill="#FEF9C3" />
        <rect x="276" y="78" width="94" height="44" fill="#FEF9C3" />
        <rect x="282" y="34" width="14" height="36" rx="2" fill="#0EA5E9" />
        <rect x="298" y="36" width="16" height="34" rx="2" fill="#EC4899" />
        <rect x="316" y="32" width="14" height="38" rx="2" fill="#F59E0B" />
        <rect x="332" y="36" width="16" height="34" rx="2" fill="#10B981" />
        <rect x="350" y="34" width="14" height="36" rx="2" fill="#6366F1" />
        <rect x="282" y="86" width="18" height="36" rx="2" fill="#EF4444" />
        <rect x="302" y="84" width="14" height="38" rx="2" fill="#2563EB" />
        <rect x="318" y="88" width="16" height="34" rx="2" fill="#16A34A" />
        <rect x="336" y="84" width="24" height="38" rx="2" fill="#F97316" />
        <!-- 読書テーブル -->
        <rect x="0" y="132" width="400" height="48" fill="#D97706" />
        <rect x="148" y="114" width="104" height="22" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5" />
        <line x1="200" y1="114" x2="200" y2="136" stroke="#94A3B8" stroke-width="2.5" />
      </svg>
    `;
  }

  // ③ 広いグラウンド・体育祭・芝生
  if (scene === 'ground') {
    return `
      <svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="180" fill="#7DD3FC" />
        <!-- 太陽と雲 -->
        <circle cx="348" cy="34" r="18" fill="#FDE047" />
        <ellipse cx="90" cy="34" rx="30" ry="11" fill="#FFFFFF" />
        <ellipse cx="110" cy="30" rx="18" ry="9" fill="#FFFFFF" />
        <!-- 万国旗（元気な行事） -->
        <path d="M 10 22 Q 200 60 390 22" fill="none" stroke="#FFFFFF" stroke-width="2.5" />
        <polygon points="70,35 84,37 76,50" fill="#EF4444" />
        <polygon points="120,41 134,42 126,56" fill="#F59E0B" />
        <polygon points="170,44 184,44 177,58" fill="#22C55E" />
        <polygon points="220,44 234,43 227,57" fill="#3B82F6" />
        <polygon points="270,40 284,38 278,52" fill="#EC4899" />
        <!-- 奥の校舎シルエット -->
        <rect x="115" y="64" width="170" height="44" rx="4" fill="#FFFFFF" />
        <rect x="110" y="58" width="180" height="10" rx="3" fill="#EA580C" />
        <rect x="132" y="76" width="22" height="16" rx="2" fill="#38BDF8" />
        <rect x="166" y="76" width="22" height="16" rx="2" fill="#38BDF8" />
        <rect x="212" y="76" width="22" height="16" rx="2" fill="#38BDF8" />
        <rect x="246" y="76" width="22" height="16" rx="2" fill="#38BDF8" />
        <!-- 広い緑のグラウンド -->
        <rect x="0" y="106" width="400" height="74" fill="#22C55E" />
        <!-- 陸上トラック -->
        <ellipse cx="200" cy="154" rx="168" ry="34" fill="#F97316" stroke="#FFFFFF" stroke-width="3" />
        <ellipse cx="200" cy="154" rx="126" ry="20" fill="#22C55E" stroke="#FFFFFF" stroke-width="2.5" />
        <!-- サッカーゴールとボール -->
        <rect x="28" y="92" width="44" height="24" fill="none" stroke="#FFFFFF" stroke-width="3.5" />
        <circle cx="196" cy="150" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="2" />
        <circle cx="196" cy="150" r="4" fill="#1E293B" />
      </svg>
    `;
  }

  // ④ 明るい校舎・中庭
  return `
    <svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" style="width:100%; height:100%; display:block;" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="180" fill="#BAE6FD" />
      <g fill="#FFFFFF">
        <ellipse cx="75" cy="34" rx="28" ry="10" />
        <ellipse cx="320" cy="28" rx="24" ry="9" />
      </g>
      <!-- 校舎メイン -->
      <rect x="82" y="64" width="236" height="90" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
      <polygon points="72,66 200,30 328,66" fill="#3B82F6" />
      <!-- 時計台 -->
      <circle cx="200" cy="52" r="13" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5" />
      <line x1="200" y1="52" x2="200" y2="45" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <line x1="200" y1="52" x2="206" y2="54" stroke="#EC4899" stroke-width="2.5" stroke-linecap="round" />
      <!-- 窓 -->
      <rect x="104" y="82" width="32" height="24" rx="4" fill="#38BDF8" />
      <rect x="148" y="82" width="32" height="24" rx="4" fill="#38BDF8" />
      <rect x="220" y="82" width="32" height="24" rx="4" fill="#38BDF8" />
      <rect x="264" y="82" width="32" height="24" rx="4" fill="#38BDF8" />
      <rect x="104" y="116" width="32" height="24" rx="4" fill="#38BDF8" />
      <rect x="264" y="116" width="32" height="24" rx="4" fill="#38BDF8" />
      <!-- 入口 -->
      <rect x="180" y="116" width="40" height="38" rx="6" fill="#F59E0B" />
      <!-- 緑の中庭と木々 -->
      <rect x="0" y="150" width="400" height="30" fill="#86EFAC" />
      <circle cx="34" cy="138" r="28" fill="#22C55E" />
      <circle cx="364" cy="136" r="30" fill="#16A34A" />
    </svg>
  `;
}

// ==========================================
// 子ども画面専用：学校ビジュアルバナー（雰囲気別イラスト＋図鑑にいれる！ボタン）
// ==========================================
function renderChildCampusVisualBanner(school, height = '148px', options = {}) {
  if (!school) return '';
  const heartActive = school.is_favorite ? 'active' : '';
  const showFloatingHeart = !!options.showFloatingHeart;

  return `
    <div class="school-campus-visual-banner" style="height:${height}; position:relative; border-radius:18px; overflow:hidden; background-color:#BAE6FD; border: 1px solid #E2E8F0;">
      ${renderSchoolThemeIllustrationSvg(school)}
      ${showFloatingHeart ? `
        <button type="button" class="btn-floating-card-heart child-zukan-fav-pill ${heartActive}" data-school-zukan-btn="${school.school_id}" onclick="event.stopPropagation(); openZukanTagSelectModal('${school.school_id}');" title="マイ学校図鑑にいれる" aria-label="図鑑にいれる！">
          <span class="fav-pill-txt">${school.is_favorite ? '✓ 図鑑いり！' : '📖 図鑑にいれる！'}</span>
        </button>
      ` : ''}
    </div>
  `;
}

// ==========================================
// 保護者画面用：学校写真プレースホルダー（元のデザインを維持）
// ==========================================
function renderSchoolPhotoPlaceholder(school, height = '140px') {
  if (!school) return '';
  const schoolName = school.name || '学校';

  return `
    <div class="school-card-photo-wrap placeholder-only" style="height:${height}; background:#F8FAFC; border:2px dashed #CBD5E1; border-radius:12px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:#64748B; margin:8px 0 12px; box-sizing:border-box;">
      <div class="photo-placeholder-fallback" style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; text-align:center; padding:10px;">
        <span class="photo-placeholder-icon" style="font-size:26px; line-height:1;">📷</span>
        <span class="photo-placeholder-text" style="font-size:12px; font-weight:700; color:#334155;">【${schoolName}】写真枠</span>
        <span class="photo-placeholder-sub" style="font-size:10px; color:#64748B;">※学校の公式ホームページで実際の校舎・キャンパス写真をご確認いただけます</span>
      </div>
    </div>
  `;
}

// ==========================================
// 通学時間バッジ生成ヘルパー（※Googleマップのリアルタイム所要時間と差異が出るため削除）
// ==========================================
function getCommuteBadgeHtml(school) {
  return '';
}

// ==========================================
// 学校特徴ハッシュタグ生成ヘルパー（例: ＃自主性 ＃部活が盛ん）
// ==========================================
function getSchoolHashtags(school) {
  if (!school) return ['#自主性', '#部活が盛ん'];
  const tags = [];

  // 1. 自主性・校風タグ
  const vibe = school.vibe_label || '';
  if (vibe.includes('自由') || vibe.includes('自立') || vibe.includes('自主')) {
    tags.push('#自主性');
  } else if (vibe.includes('探究') || vibe.includes('理系') || vibe.includes('先端')) {
    tags.push('#探究学習');
  } else if (vibe.includes('文武両道') || vibe.includes('剛健')) {
    tags.push('#文武両道');
  } else if (vibe.includes('知性') || vibe.includes('気品')) {
    tags.push('#自主自律');
  } else {
    tags.push('#自主性');
  }

  // 2. 部活動タグ
  const club = school.club_label || '';
  if (club.includes('盛ん') || club.includes('活発') || club.includes('両道')) {
    tags.push('#部活が盛ん');
  } else if (school.school_strengths && school.school_strengths.some(st => st.includes('部活') || st.includes('クラブ'))) {
    tags.push('#部活が盛ん');
  } else {
    tags.push('#部活が盛ん');
  }

  // 3. 特色タグ（もしあれば）
  if (vibe.includes('国際') || (school.special_classes && school.special_classes.some(c => c.title && (c.title.includes('英語') || c.title.includes('国際'))))) {
    tags.push('#国際教育');
  }

  return [...new Set(tags)];
}

// ==========================================
// 標準学校カードHTML生成（子ども画面のみ新ビジュアルUI、保護者画面は従来のUIを維持）
// ==========================================
function renderStandardSchoolCardHtml(school, options = {}) {
  if (!school) return '';
  const isChild = currentUserMode === 'child';
  const isParent = !isChild;
  const genderText = school.gender_type === 'girls' ? '女子校' : school.gender_type === 'boys' ? '男子校' : '共学';
  const categoryText = school.category === 'private' ? '私立' : school.category === 'public' ? '公立一貫' : '国立附属';
  const childCategoryText = school.category === 'private' ? '私立' : school.category === 'public' ? '公立' : '国立';
  const hashtags = getSchoolHashtags(school);
  const heartActive = school.is_favorite ? 'active' : '';

  // ★ 子ども画面（currentUserMode === 'child'）のみ：大きく見やすいビジュアルカード
  if (isChild) {
    return `
      <div class="child-visual-school-card" onclick="openSchoolDetailScreen('${school.school_id}')">
        ${options.rankInfo ? `
          <div class="child-card-rank-bar">
            <span class="child-rank-pill">${options.rankInfo.label}</span>
            <span class="child-match-pill">★ ぴったり度 ${options.matchScore || 95}%</span>
          </div>
        ` : ''}

        <!-- 校舎ビジュアルバナー（右上に丸いハートボタン） -->
        ${renderChildCampusVisualBanner(school, '148px', { showFloatingHeart: true })}

        <!-- ふりがな ＆ 大きな学校名 -->
        <div class="child-card-body">
          <span class="child-card-ruby">${school.name_ruby || ''}</span>
          <h3 class="child-card-school-name">${school.name}</h3>

          <!-- 私立 / 共学 のパステルピルバッジ -->
          <div class="child-card-pastel-pills">
            <span class="pastel-pill-category">${childCategoryText}</span>
            <span class="pastel-pill-gender">${genderText}</span>
          </div>

          <!-- ✦ この学校のすごいところ（3つの大きなアイコンタイル） -->
          ${renderChildThreeStrengthsBoxHtml(school)}

          <!-- 学校をくわしくみる ボタン -->
          <button type="button" class="btn-child-navy-detail" onclick="event.stopPropagation(); openSchoolDetailScreen('${school.school_id}')">
            <span>学校をくわしくみる</span>
            <span class="arrow-ne">↗</span>
          </button>
        </div>
      </div>
    `;
  }

  // ★ 保護者画面：従来のUIデザインをそのまま維持
  return `
    <div class="school-card-compact-item card-surface" style="padding: 16px; border-radius: var(--radius-card); border: 2px solid var(--koko-blue-main); box-shadow: 4px 4px 0px var(--koko-blue-main); background: #FFFFFF; margin-bottom: 16px;">
      ${options.rankInfo ? `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; padding-bottom:10px; border-bottom:1px dashed #E2E8F0;">
          <span style="background:${options.rankInfo.bg}; box-shadow:${options.rankInfo.glow}; font-size:12px; padding:4px 10px; border-radius:12px; color:#fff; font-weight:800;">
            ${options.rankInfo.label}
          </span>
          <span style="font-size:12px; font-weight:800; color:var(--koko-blue-main); background:#EFF6FF; padding:4px 10px; border-radius:12px; border:1px solid #BFDBFE;">
            ★ ぴったり度: ${options.matchScore || 95}%
          </span>
        </div>
      ` : ''}

      <!-- 学校写真（枠） -->
      <div style="margin-bottom: 12px;">
        ${renderSchoolPhotoPlaceholder(school, '150px')}
      </div>

      <!-- 学校名 ＆ ❤️（いいねボタン） -->
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom: 8px;">
        <div style="flex:1;">
          <span style="font-size:11px; color:#64748B; font-weight:700; display:block;">${school.name_ruby || ''}</span>
          <h3 style="margin:2px 0 0; font-size:20px; font-weight:800; color:var(--text-main); line-height:1.3;">${school.name}</h3>
        </div>
        <button type="button" class="btn-heart-favorite ${heartActive}" onclick="toggleSchoolFavorite('${school.school_id}', this); this.classList.toggle('active');" title="お気に入り" style="flex-shrink:0;">
          ${getHeartSvg(school.is_favorite)}
        </button>
      </div>

      <!-- 私立/男子校/女子校/共学 ＆ 偏差値（保護者画面のみ） -->
      <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom: 10px;">
        <span style="font-size:11px; font-weight:800; background:#E0F2FE; color:#0369A1; padding:3px 8px; border-radius:6px;">
          ${categoryText}
        </span>
        <span style="font-size:11px; font-weight:800; background:#F1F5F9; color:#334155; padding:3px 8px; border-radius:6px;">
          ${genderText}
        </span>
        ${isParent ? `
          <span style="font-size:11px; font-weight:800; background:#FEF3C7; color:#92400E; padding:3px 8px; border-radius:6px; border:1px solid #FDE68A;">
            偏差値 ${school.deviation_score}
          </span>
        ` : ''}
      </div>

      <!-- ＃ハッシュタグ表記（例: ＃自主性 ＃部活が盛ん） -->
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom: 14px;">
        ${hashtags.map(tag => `
          <span style="font-size:12px; font-weight:700; color:var(--koko-blue-main); background:#EFF6FF; border:1px solid #BFDBFE; padding:3px 10px; border-radius:14px;">
            ${tag}
          </span>
        `).join('')}
      </div>

      <!-- 学校を詳しくみるボタン -->
      <div style="margin-top: 8px;">
        <button type="button" class="btn-solid-parent full-width" onclick="openSchoolDetailScreen('${school.school_id}')" style="display:flex; align-items:center; justify-content:center; gap:6px; padding:12px; font-size:14px; font-weight:800; border-radius:10px;">
          ✦ 学校を詳しくみる
        </button>
      </div>
    </div>
  `;
}

// ==========================================
// 子ども向け語りかけキャッチコピー取得ヘルパー
// （子どものワクワクや興味関心に合わせて、崩した言い方で分かりやすく説明）
// ==========================================
function getChildCatchphrase(school) {
  if (!school) return 'ワクワクがいっぱいの素敵な学校だよ！';
  const name = school.name || '';

  // 主要校・よく提案される学校ごとの個別最適化フレーズ
  if (name.includes("茗溪学園")) {
    return "広大なグラウンドと豊かな自然！ラグビーやサイエンス、すきなことに全力で夢中になれる自由な学校だよ！";
  }
  if (name.includes("土浦日本大学中等")) {
    return "最新の実験室やパソコン設備がすごい！先生や仲間と一緒に新しい挑戦がどんどんできる学校だよ！";
  }
  if (name.includes("江戸川学園取手")) {
    return "勉強も部活も両方おもいっきり楽しめる！みんなの『やってみたい！』を応援してくれるあったかい学校だよ！";
  }
  if (name.includes("渋谷教育学園渋谷")) {
    return "自分だけの『問い』を見つけてとことん探究！世界中に目を向けたワクワクする学びがたくさんできるよ！";
  }
  if (name.includes("広尾学園")) {
    return "英語やプログラミング、プレゼンに挑戦！未来のワクワクを先取りできる最先端の学校だよ！";
  }
  if (name.includes("芝浦工業大学附属")) {
    return "最新の3Dプリンタや本格的なものづくり！ロボットや工作がだいすきな子にぴったりの理系パラダイスだよ！";
  }
  if (name.includes("開成")) {
    return "日本一熱い運動会と楽しい文化祭！一生モノの仲間たちと夢中になって語り合える男子校だよ！";
  }
  if (name.includes("麻布")) {
    return "校則なし！自分の『好き』をとことん追求できる、自由で個性あふれる大人気校だよ！";
  }
  if (name.includes("桜蔭")) {
    return "実験や読書がだいすきな子集まれ！お互いを高め合えるステキな仲間と楽しく学べるよ！";
  }
  if (name.includes("女子学院")) {
    return "自由な校風で自分の意見を大切にしてくれる！毎日が発見とワクワクでいっぱいの女子校だよ！";
  }
  if (name.includes("三田国際")) {
    return "一人一台PCで国際ディベートや科学研究！英語とテクノロジーで世界とつながれるよ！";
  }
  if (name.includes("市川")) {
    return "広大なキャンパスと活気ある部活動！仲間と助け合ってどんどん成長できる学校だよ！";
  }
  if (name.includes("東邦大学付属東邦")) {
    return "自然あふれる環境で本物の科学実験にチャレンジ！生き物や理科が大好きな子にぴったりだよ！";
  }
  if (name.includes("早稲田佐賀") || name.includes("早稲田")) {
    return "広々とした環境で仲間と楽しく夢に向かって走れる！憧れの早稲田大学へつながる学校だよ！";
  }
  if (name.includes("北嶺")) {
    return "雄大な大自然のなかで仲間と絆を深める！スキーや勉強に全力で打ち込める男子校だよ！";
  }

  // 汎用判定（学校の特徴・部活・校風タグから子ども向けに魅力的に生成）
  const vibe = school.vibe_label || '';
  const club = school.club_label || '';
  const atmospheres = school.atmospheres || [];
  const tags = school.tags || [];

  if (tags.includes("interest_digital_tech") || tags.includes("interest_nature_biology") || vibe.includes("理数")) {
    return "本格的な実験室や設備が充実！不思議を見つけてとことん探究できるワクワクの学校だよ！";
  }
  if (tags.includes("interest_sports_athletics") || club.includes("活発") || vibe.includes("活発")) {
    return "広いグラウンドと熱い部活動！勉強もスポーツも仲間と一緒に思いっきり楽しめる学校だよ！";
  }
  if (atmospheres.includes("free") || vibe.includes("自由")) {
    return "自分の『やってみたい！』を先生や先輩が全力応援！個性を伸ばしてのびのび学べる学校だよ！";
  }
  if (tags.includes("interest_social_events") || vibe.includes("国際")) {
    return "外国の先生や英語の授業がたくさん！世界中の文化に触れて新しい自分に出会える学校だよ！";
  }

  // デフォルト
  return "先生や先輩たちが優しく迎えてくれる！毎日新しい発見や楽しい仲間に出会える学校だよ！";
}


// ==========================================
// 保護者画面ホーム：ダッシュボード総合レンダリング
// （AI要約・会話提案・興味まとめ・気になる学校・オーキャンまとめ）
// ==========================================
function renderParentHomeDashboard() {
  // 0. おうちの方の条件設定サマリー ＆ マイ学校図鑑連動「今夜の食卓での会話ヒント」の描画
  renderParentConditionsSummary();
  if (typeof renderParentZukanConversationHint === 'function') {
    renderParentZukanConversationHint();
  }

  const parentReady = isParentConfigured();
  const childReady = isChildConfigured();

  const childProf = AppSchema.child_profile || {};
  const parentProf = AppSchema.parent_profile || {};
  const cond = parentProf.conditions || {};
  const childName = (AppSchema.child_name && AppSchema.child_name !== "お子さま") ? AppSchema.child_name : "お子さま";

  // 1. AI要約サマリーの描画 ＆ 2. 食卓での会話提案
  const aiSummaryEl = document.getElementById('aiParentSummaryContent');
  const aiPromptsEl = document.getElementById('aiConversationPromptsList');

  if (!parentReady || !childReady) {
    // どちらか（あるいは両方）が未完了の場合
    if (aiSummaryEl) {
      if (!parentReady && !childReady) {
        aiSummaryEl.innerHTML = `
          <div class="ai-unconfigured-box" style="padding:22px 16px; background:#F8FAFC; text-align:center;">
            <span style="font-size:34px; display:block; margin-bottom:8px;">🤖💭</span>
            <h3 style="font-size:16px; font-weight:800; color:var(--koko-blue-main); margin-bottom:6px;">
              設定が完了すると、AIによる分析・会話のヒントが届きます
            </h3>
            <p style="font-size:13px; color:var(--text-secondary); line-height:1.6; margin-bottom:16px; max-width:480px; margin-left:auto; margin-right:auto;">
              保護者の希望条件（最寄駅・通学時間・学費など）とお子さまの「すきなことを見つけるワーク」が完了すると、おふたりの希望を掛け合わせたAI要約レポートと、今夜の食卓で使える対話フレーズがここに届きます。
            </p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="btn-solid-parent btn-sm" onclick="startParentConditionEdit()" style="display:inline-flex; align-items:center; gap:6px;">
                📋 保護者の条件を設定する
              </button>
              <button type="button" class="btn-solid-child btn-sm" onclick="startChildQuestionEdit()" style="display:inline-flex; align-items:center; gap:6px;">
                🎒 お子さまの質問に答える
              </button>
              <button type="button" class="btn-outline btn-sm" onclick="loadDemoData()" style="color:var(--koko-blue-main); border:2px solid var(--koko-blue-main); box-shadow:2px 2px 0px var(--koko-blue-main); background:#EEF2FF; font-weight:700;">
                💡 デモデータで体験する
              </button>
            </div>
          </div>
        `;
      } else if (parentReady && !childReady) {
        const stationText = parentProf.station ? `ご自宅（${parentProf.station}駅）` : "保護者さまの希望条件";
        aiSummaryEl.innerHTML = `
          <div class="ai-unconfigured-box" style="padding:22px 16px; background:#F0FDF4; text-align:center;">
            <span style="font-size:34px; display:block; margin-bottom:8px;">🎒⏳</span>
            <div style="display:inline-block; background:#DCFCE7; color:#166534; font-size:11px; font-weight:800; padding:3px 10px; border-radius:12px; margin-bottom:6px; border:1.5px solid var(--koko-blue-main); box-shadow:1.5px 1.5px 0px var(--koko-blue-main);">
              保護者の条件設定 完了（ステップ 1/2）
            </div>
            <h3 style="font-size:16px; font-weight:800; color:#14532D; margin-bottom:6px;">
              お子さまのワーク回答をお待ちしています
            </h3>
            <p style="font-size:13px; color:#374151; line-height:1.6; margin-bottom:16px; max-width:480px; margin-left:auto; margin-right:auto;">
              ${stationText}の条件設定が完了しました！<br>
              お子さまが「すきなことを見つけるワーク（全7問）」に答えると、AIがふたりの希望をマッチングして要約と食卓での会話提案をお届けします。
            </p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="btn-solid-child btn-sm" onclick="startChildQuestionEdit()" style="display:inline-flex; align-items:center; gap:6px;">
                ✦ お子さまの質問に答えてみる
              </button>
              <button type="button" class="btn-outline btn-sm" onclick="loadDemoData()" style="color:var(--koko-blue-main); border:2px solid var(--koko-blue-main); box-shadow:2px 2px 0px var(--koko-blue-main); background:#EEF2FF; font-weight:700;">
                💡 デモデータで体験する
              </button>
            </div>
          </div>
        `;
      } else {
        // childReady && !parentReady
        const interestsList = (childProf.interests || []).map(id => CHILD_INTEREST_LABEL_MAP[id] || id);
        const intSummary = interestsList.length > 0 ? `「${interestsList.slice(0, 2).join('」「')}」など` : '興味関心データ';
        aiSummaryEl.innerHTML = `
          <div class="ai-unconfigured-box" style="padding:22px 16px; background:#EFF6FF; text-align:center;">
            <span style="font-size:34px; display:block; margin-bottom:8px;">📋⏳</span>
            <div style="display:inline-block; background:#DBEAFE; color:#1E40AF; font-size:11px; font-weight:800; padding:3px 10px; border-radius:12px; margin-bottom:6px; border:1.5px solid var(--koko-blue-main); box-shadow:1.5px 1.5px 0px var(--koko-blue-main);">
              お子さまのワーク回答 完了（ステップ 1/2）
            </div>
            <h3 style="font-size:16px; font-weight:800; color:var(--koko-blue-main); margin-bottom:6px;">
              保護者さまの条件設定をお待ちしています
            </h3>
            <p style="font-size:13px; color:#374151; line-height:1.6; margin-bottom:16px; max-width:480px; margin-left:auto; margin-right:auto;">
              ${childName}さんの興味関心（${intSummary}）が届いています！<br>
              保護者さまの希望条件（最寄駅・通学時間・学費など）を設定すると、通学圏や進路をふまえた総合AI要約レポートが完成します。
            </p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="btn-solid-parent btn-sm" onclick="startParentConditionEdit()" style="display:inline-flex; align-items:center; gap:6px;">
                ✦ 保護者の条件を設定する
              </button>
              <button type="button" class="btn-outline btn-sm" onclick="loadDemoData()" style="color:var(--koko-blue-main); border:2px solid var(--koko-blue-main); box-shadow:2px 2px 0px var(--koko-blue-main); background:#EEF2FF; font-weight:700;">
                💡 デモデータで体験する
              </button>
            </div>
          </div>
        `;
      }
    }

    const convoBox = document.querySelector('.ai-conversation-box');
    if (convoBox) convoBox.style.display = 'none';
  } else {
    // 保護者もお子さまも設定完了している場合：実際の回答データを元に動的生成！
    const convoBox = document.querySelector('.ai-conversation-box');
    if (convoBox) convoBox.style.display = 'block';

    const interestNames = (childProf.interests || []).map(id => CHILD_INTEREST_LABEL_MAP[id] || id);
    const leadInterests = interestNames.length > 0
      ? `<strong>「${interestNames.slice(0, 2).join('」</strong>や<strong>「')}」</strong>`
      : '<strong>「好きなこと」</strong>';

    let styleDesc = "自分の興味を探究できる環境";
    if (childProf.moment === "moment_discovery" || childProf.study === "study_hands_on") {
      styleDesc = "教科書だけでなく実際に手を動かして実感できる探究的な授業環境";
    } else if (childProf.moment === "moment_collaboration" || childProf.study === "study_discussion_group") {
      styleDesc = "仲間と意見を交わしながらアイデアを形にする協働的な学習環境";
    } else if (childProf.moment === "moment_invention" || childProf.study === "study_inquiry_ict") {
      styleDesc = "パソコンや最新の道具を活用して自ら新しいものを創造する環境";
    } else if (childProf.study === "study_lecture_expert") {
      styleDesc = "先生の熱意ある専門的な講義を聞いて知的好奇心を深められる環境";
    }

    const condParts = [];
    if (parentProf.station) condParts.push(`${parentProf.station}駅起点`);
    if (cond.commute_time_max) condParts.push(`片道${cond.commute_time_max}分以内`);
    if (cond.tuition_max !== undefined) {
      condParts.push(cond.tuition_max === 0 ? "学費上限なし" : `年間学費${cond.tuition_max / 10000}万円未満`);
    }
    if (cond.school_gender_type && cond.school_gender_type !== 'any') {
      condParts.push(cond.school_gender_type === 'coed' ? '共学校' : cond.school_gender_type === 'boys' ? '男子校' : '女子校');
    }
    const condSummaryText = condParts.join('・') || "ご家庭の希望条件";

    let focusPointText = "学校見学では「生徒たちの日常の笑顔や雰囲気」を一緒に確認すると納得感が高まります。";
    if (childProf.facility === "facility_maker_lab" || childProf.interests?.includes("interest_science_space") || childProf.interests?.includes("interest_crafting_making")) {
      focusPointText = "オープンキャンパスでは「実験室やPC・工作設備の充実度」と「放課後の活動の自由度」を一緒に確認するとワクワクが高まります。";
    } else if (childProf.facility === "facility_rich_library" || childProf.interests?.includes("interest_reading_history")) {
      focusPointText = "学校見学では「図書館の広さや蔵書の豊富さ、静かに自習できる居場所」を一緒に確かめると進学後の生活が想像しやすくなります。";
    } else if (childProf.facility === "facility_sports_arena" || childProf.interests?.includes("interest_sports_athletics")) {
      focusPointText = "オープンキャンパスでは「グラウンドや体育館の広さ、放課後の部活動の活気」を直接体感してみるのがおすすめです。";
    } else if (childProf.lifestyle === "lifestyle_club_active") {
      focusPointText = "下校時刻や部活動の練習頻度、通学時間の体力的なバランスを一緒に確認しておくと安心です。";
    } else if (childProf.lifestyle === "lifestyle_relax_social") {
      focusPointText = "中庭やカフェテリアなど生徒がリラックスして語り合えるスペースがあるかをチェックするのがおすすめです。";
    }

    if (aiSummaryEl) {
      aiSummaryEl.innerHTML = `
        <div class="ai-summary-badge-row">
          <span class="ai-pill-tag">AI総合分析レポート</span>
          <span class="ai-date-tag">本日更新</span>
        </div>
        <p class="ai-summary-lead">
          ${childName}さんは${leadInterests}に強い知的好奇心を示しており、${styleDesc}で最もモチベーションが高まる傾向にあります。
        </p>
        <div class="ai-condition-match-points">
          <div class="match-point-item">
            <strong class="point-badge">保護者の希望条件との一致</strong>
            <span>「${condSummaryText}」というご家庭の方針と、${childName}さんの希望が調和する学校群を抽出しています。</span>
          </div>
          <div class="match-point-item">
            <strong class="point-badge">おすすめの着眼点</strong>
            <span>${focusPointText}</span>
          </div>
        </div>
      `;
    }

    if (aiPromptsEl) {
      const primaryInterest = (childProf.interests && childProf.interests.length > 0) ? childProf.interests[0] : "";
      let p1Phrase = "「中学校に入ったら、一番楽しみにしてみたいことはどんなこと？」";
      let p1Guide = "本人のやってみたいことを具体化し、学校生活への前向きな意欲を引き出す問いかけです。";

      switch (primaryInterest) {
        case "interest_science_space":
          p1Phrase = "「中学校の本格的な理科室に入ったら、どんな実験や星の観察をやってみたい？」";
          p1Guide = "理科・科学への興味を掘り下げ、知的好奇心を刺激する問いかけです。";
          break;
        case "interest_crafting_making":
          p1Phrase = "「中学校の工作室やパソコン室で、どんなロボットやモノづくりに挑戦してみたい？」";
          p1Guide = "ものづくりへの情熱を言葉にし、創る楽しさを共有できる問いかけです。";
          break;
        case "interest_digital_tech":
          p1Phrase = "「学校のパソコンやタブレットを使って、どんなゲームやプログラミングをやってみたい？」";
          p1Guide = "ICTや情報分野への関心を引き出し、将来の学びへの期待を膨らませる問いかけです。";
          break;
        case "interest_arts_music":
          p1Phrase = "「中学校の部活や行事で、どんな絵や音楽、作品作りにチャレンジしてみたい？」";
          p1Guide = "芸術・表現へのワクワクを肯定し、のびのびと個性を発揮できる環境について話せます。";
          break;
        case "interest_sports_athletics":
          p1Phrase = "「中学校の広いグラウンドや体育館で、どんなスポーツを思いっきりやってみたい？」";
          p1Guide = "運動や外遊びへの意欲を聞き、体力づくりや部活動への憧れを共有できます。";
          break;
        case "interest_nature_biology":
          p1Phrase = "「学校にビオトープや生き物の観察スペースがあったら、どんな自然を探検してみたい？」";
          p1Guide = "自然観察や生き物への探究心を応援し、緑豊かなキャンパスへの興味を高めます。";
          break;
        case "interest_reading_history":
          p1Phrase = "「何万冊も本がある大きな図書館で、どんな本や歴史の世界をじっくり調べてみたい？」";
          p1Guide = "読書や歴史への関心を深め、落ち着いた学習環境への適性を確認できます。";
          break;
        case "interest_cooking_food":
          p1Phrase = "「調理実習や文化祭で、どんな料理やお菓子をみんなと一緒に作ってみたい？」";
          p1Guide = "生活体験や協働への関心を引き出し、家庭科設備や学校行事への期待を広げます。";
          break;
        case "interest_social_events":
          p1Phrase = "「文化祭や体育祭のイベントで、みんなとどんな企画や出し物をやってみたい？」";
          p1Guide = "行事や友達との関わりへの期待を聞き、活発な校風との相性を確かめられます。";
          break;
        case "interest_puzzle_math":
          p1Phrase = "「なぞ解きや算数のパズルで、どんな難しいひらめき問題に挑戦してみたい？」";
          p1Guide = "思考力や論理パズルへの興味を肯定し、ハイレベルな探究授業への意欲を引き出します。";
          break;
      }

      let p2Phrase = "「部活は運動系と文化系、どっちの雰囲気が楽しそうに見える？」";
      let p2Guide = "放課後の過ごし方の希望を聞き、本人の自立心と通学の体力バランスを話し合えます。";

      if (childProf.lifestyle === "lifestyle_club_active" || childProf.lifestyle === "club_active") {
        p2Phrase = "「中学校の部活動では、どんな仲間と一緒に熱中してみたい？」";
        p2Guide = "放課後のスポーツや部活動への情熱を聞き、通学時間との体力バランスを一緒に考えられます。";
      } else if (childProf.lifestyle === "lifestyle_individual_focus" || childProf.lifestyle === "library_reading") {
        p2Phrase = "「放課後に自分の好きなテーマをとことん調べられる場所があったら、どんな時間を過ごしたい？」";
        p2Guide = "一人でじっくり集中できる環境への希望を確認し、落ち着いた校風との相性を探れます。";
      } else if (childProf.lifestyle === "lifestyle_relax_social" || childProf.lifestyle === "chill_friends") {
        p2Phrase = "「中庭やカフェテリアで、友達とどんな話をしながらお昼や放課後を過ごせたら最高かな？」";
        p2Guide = "学校生活の居心地や友達関係のイメージをリラックスして共有できます。";
      } else if (childProf.lifestyle === "lifestyle_event_driven") {
        p2Phrase = "「学校のお祭りやイベントの準備で、どんな係やリーダーをやってみたい？」";
        p2Guide = "行事への参加意欲やチームワークへの関心を引き出せます。";
      }

      let p3Phrase = "「見学に行った学校で、教室やグラウンドのどこが一番ワクワクした？」";
      let p3Guide = "学校説明会やオープンスクール直後の生の記憶を言語化し、居心地の良さを確認できます。";

      const latestReview = (AppSchema.visit_reviews && AppSchema.visit_reviews.length > 0) ? AppSchema.visit_reviews[AppSchema.visit_reviews.length - 1] : null;
      if (latestReview) {
        const revSchool = SCHOOL_DATABASE.find(s => s.school_id === latestReview.school_id);
        const revSchoolName = revSchool ? revSchool.name : "見学した学校";
        p3Phrase = `「この前見学に行った【${revSchoolName}】で、一番印象に残った教室や先輩の姿はどこだった？」`;
        p3Guide = "見学直後の生の印象を言葉にし、お子さまの心に響いたポイントを再確認できます。";
      } else if (childProf.study === "study_hands_on" || childProf.study === "hands_on") {
        p3Phrase = "「教科書を読むだけじゃなくて、実際に触ったり実験したりする授業が多い学校ってどう思う？」";
        p3Guide = "体験型学習への意欲を確かめ、理科実験やフィールドワークに強い学校選びに繋げられます。";
      } else if (childProf.study === "study_discussion_group" || childProf.study === "discussion") {
        p3Phrase = "「みんなで意見を出し合ってアイデアを形にする授業と、先生が面白い講義をしてくれる授業、どっちがワクワクする？」";
        p3Guide = "自発的な発言や対話型のアクティブラーニングへの適性を話し合えます。";
      } else if (childProf.study === "study_inquiry_ict") {
        p3Phrase = "「1人1台のパソコンを使って、自分で調べたことをスライドで発表する授業って楽しそう？」";
        p3Guide = "ICT活用やプレゼンテーション教育への興味を確認し、先進的な教育環境との適合を見極められます。";
      }

      aiPromptsEl.innerHTML = `
        <li class="conversation-prompt-item">
          <div class="prompt-num-badge">1</div>
          <div class="prompt-text-group">
            <strong class="prompt-phrase">${p1Phrase}</strong>
            <p class="prompt-guide">${p1Guide}</p>
          </div>
        </li>
        <li class="conversation-prompt-item">
          <div class="prompt-num-badge">2</div>
          <div class="prompt-text-group">
            <strong class="prompt-phrase">${p2Phrase}</strong>
            <p class="prompt-guide">${p2Guide}</p>
          </div>
        </li>
        <li class="conversation-prompt-item">
          <div class="prompt-num-badge">3</div>
          <div class="prompt-text-group">
            <strong class="prompt-phrase">${p3Phrase}</strong>
            <p class="prompt-guide">${p3Guide}</p>
          </div>
        </li>
      `;
    }
  }

  // 3. 子どもの興味関心のまとめ
  const interestsBox = document.getElementById('parentSummaryChildInterests');
  if (interestsBox) {
    if (!childReady || !childProf.interests || childProf.interests.length === 0) {
      interestsBox.innerHTML = `
        <div style="padding:18px 16px; background:#F8FAFC; border:2px dashed #CBD5E1; border-radius:12px; text-align:center;">
          <p style="font-weight:700; color:#334155; margin-bottom:4px;">まだ質問に答えていません</p>
          <p style="font-size:13px; color:#64748B; margin:0;">お子さまが「すきなことを見つけるワーク」に答えると、ワクワクする分野がここに並びます。</p>
        </div>
      `;
    } else {
      const colors = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899", "#06B6D4"];
      const dynamicItems = childProf.interests.map((intId, idx) => {
        const name = CHILD_INTEREST_LABEL_MAP[intId] || intId;
        const level = idx === 0 ? "関心度：とても高い" : "関心度：高い";
        const color = colors[idx % colors.length];
        return { name, level, color, icon: "✦" };
      });

      interestsBox.innerHTML = `
        <div class="parent-interest-tags-grid">
          ${dynamicItems.map(item => `
            <div class="parent-interest-chip-card">
              <span class="chip-star" style="color: ${item.color}">${item.icon}</span>
              <div class="chip-info">
                <strong class="chip-name">${item.name}</strong>
                <span class="chip-level">${item.level}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // 4. お子さまが気になっている学校（お気に入り ＆ 適合推薦校）
  const favSchoolsBox = document.getElementById('parentSummaryFavoriteSchools');
  if (favSchoolsBox) {
    favSchoolsBox.innerHTML = '';

    // 保護者の通学条件・日常通学可能圏に合致する学校から抽出
    const commutableSchools = getFilteredSchoolsByParentStrictRules(SCHOOL_DATABASE);
    let targetSchools = commutableSchools.filter(s => s.is_favorite);
    if (targetSchools.length === 0) {
      if (AppSchema.recommended_schools && AppSchema.recommended_schools.length > 0) {
        targetSchools = AppSchema.recommended_schools.map(item => item.school_data);
      } else {
        executeSchoolMatching();
        targetSchools = AppSchema.recommended_schools.map(item => item.school_data);
      }
    }
    if (targetSchools.length === 0) {
      targetSchools = commutableSchools.slice(0, 3);
    }
    targetSchools = targetSchools.slice(0, 3);
    favSchoolsBox.innerHTML = targetSchools.map(school => renderStandardSchoolCardHtml(school)).join('');
  }
}

// ==========================================
// 記録画面：オーキャン・説明会の振り返りまとめ（保護者用）
// ==========================================
function renderParentSummaryReviews() {
  const reviewsBox = document.getElementById('parentSummaryReviews');
  if (!reviewsBox) return;

  // 1. visit_reviews と visit_plans 内の参加後レビューを収集
  const list = [];
  if (Array.isArray(AppSchema.visit_reviews)) {
    list.push(...AppSchema.visit_reviews);
  }
  if (Array.isArray(AppSchema.visit_plans)) {
    AppSchema.visit_plans.forEach(p => {
      if (p.review_data) {
        list.push({
          school_name: p.school_name,
          school_id: p.school_id,
          event_type: p.event_type || '学校見学',
          visit_date: p.event_date || '参加済み',
          rating_atmosphere: p.rating || 4,
          rating_facility: p.rating || 4,
          child_comment: p.review_data.emotion ? `「${p.review_data.emotion}」（印象的：${p.review_data.place || '施設・設備'}）` : p.review_data.memo
        });
      }
    });
  }

  if (list.length === 0) {
    reviewsBox.innerHTML = `
      <div style="padding:24px 16px; background:#F8FAFC; border:2px dashed #CBD5E1; border-radius:12px; text-align:center;">
        <span style="font-size:32px; display:block; margin-bottom:6px;">🏫📝</span>
        <p style="font-weight:700; color:#334155; margin-bottom:4px; font-size:14px;">まだ見学・説明会の振り返りメモがありません</p>
        <p style="font-size:12px; color:#64748B; margin:0; line-height:1.5;">
          学校説明会やオープンキャンパスに行った後、お子さまの生の感想を記録すると、ここに比較まとめが表示されます。
        </p>
      </div>
    `;
    return;
  }

  reviewsBox.innerHTML = `
    <div class="review-summary-cards-list">
      ${list.map(rev => {
    const revSchool = SCHOOL_DATABASE.find(s => s.school_id === rev.school_id);
    const schoolName = revSchool ? revSchool.name : (rev.school_name || "見学校");
    return `
          <div class="review-summary-card">
            <div class="review-card-top">
              <span class="review-school-tag">${schoolName}</span>
              <span class="review-type-badge">${rev.event_type || '学校見学'}</span>
              <span class="review-date-badge">${rev.visit_date || '最近訪問'}</span>
            </div>
            <div class="review-ratings-row">
              <span class="rating-item">生徒の雰囲気: <strong>${'★'.repeat(rev.rating_atmosphere || 4)}${'☆'.repeat(5 - (rev.rating_atmosphere || 4))}</strong></span>
              <span class="rating-item">設備・環境: <strong>${'★'.repeat(rev.rating_facility || 4)}${'☆'.repeat(5 - (rev.rating_facility || 4))}</strong></span>
            </div>
            ${rev.child_comment ? `
              <p class="review-child-quote">
                <strong>お子さまの感想メモ：</strong><br>
                「${rev.child_comment}」
              </p>
            ` : ''}
          </div>
        `;
  }).join('')}
    </div>
  `;
}

// ==========================================
// 子ども向け「AI ADVISOR おすすめのポイント」カード生成（画像4枚目準拠）
// ==========================================
function getChildAiAdvisorPointsHtml() {
  const prof = AppSchema.child_profile || {};
  const interests = prof.interests || [];

  let point1 = { icon: 'flask_pink', text: '実験やものづくりができる' };
  let point2 = { icon: 'friends_blue', text: 'いろんな友だちと学べる' };
  let point3 = { icon: 'laptop', text: '探究活動がさかん' };

  if (interests.includes('interest_sports_athletics')) {
    point1 = { icon: 'sports', text: '広い校庭で部活や運動ができる' };
  } else if (interests.includes('interest_reading_history')) {
    point1 = { icon: 'book', text: '大きな図書館でじっくり学べる' };
  } else if (interests.includes('interest_global_english')) {
    point1 = { icon: 'globe', text: '英語や世界の文化にふれられる' };
  } else if (interests.includes('interest_nature_biology')) {
    point1 = { icon: 'nature', text: '自然や生きものを観察できる' };
  }

  if (prof.lifestyle === 'lifestyle_club_active') {
    point2 = { icon: 'friends_blue', text: '仲間と部活に打ちこめる' };
  } else if (prof.relation === 'relation_supportive_care') {
    point2 = { icon: 'friends_blue', text: '先生がやさしく教えてくれる' };
  }

  if (prof.study === 'study_hands_on' || prof.study === 'study_experiment') {
    point3 = { icon: 'flask_pink', text: '体験や実験の授業がいっぱい' };
  } else if (interests.includes('interest_digital_tech')) {
    point3 = { icon: 'laptop', text: 'パソコンやプログラミングができる' };
  }

  return `
    <div class="child-ai-advisor-card">
      <div class="child-ai-robot-header">
        <div class="child-ai-robot-illust" aria-hidden="true">
          <svg width="88" height="72" viewBox="0 0 88 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- キラキラ線 -->
            <path d="M62 10L68 4M70 17L78 14M68 24L75 25" stroke="#FBBF24" stroke-width="3" stroke-linecap="round"/>
            <!-- アンテナ -->
            <path d="M36 18V10" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>
            <circle cx="36" cy="8" r="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
            <!-- 耳 -->
            <ellipse cx="11" cy="40" rx="4" ry="8" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.5"/>
            <ellipse cx="63" cy="40" rx="4" ry="8" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.5"/>
            <!-- ロボット顔ボディ -->
            <rect x="14" y="18" width="46" height="38" rx="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>
            <!-- フェイススクリーン -->
            <rect x="20" y="26" width="34" height="22" rx="11" fill="#1E2440"/>
            <!-- 目 -->
            <circle cx="30" cy="37" r="4" fill="#FFFFFF"/>
            <circle cx="31" cy="36" r="1.5" fill="#1E2440"/>
            <circle cx="44" cy="37" r="4" fill="#FFFFFF"/>
            <circle cx="45" cy="36" r="1.5" fill="#1E2440"/>
            <!-- ほっぺ -->
            <ellipse cx="24" cy="41" rx="2.5" ry="1.4" fill="#F472B6" opacity="0.8"/>
            <ellipse cx="50" cy="41" rx="2.5" ry="1.4" fill="#F472B6" opacity="0.8"/>
          </svg>
        </div>
        <div class="child-ai-robot-speech">
          こんな学校が<br>おすすめです！
        </div>
      </div>

      <div class="child-ai-points-stack">
        <div class="child-ai-point-row-card">
          <div class="child-ai-point-icon">${getChildVisualIconSvg(point1.icon, 36)}</div>
          <div class="child-ai-point-text">${point1.text}</div>
        </div>
        <div class="child-ai-point-row-card">
          <div class="child-ai-point-icon">${getChildVisualIconSvg(point2.icon, 36)}</div>
          <div class="child-ai-point-text">${point2.text}</div>
        </div>
        <div class="child-ai-point-row-card">
          <div class="child-ai-point-icon">${getChildVisualIconSvg(point3.icon, 36)}</div>
          <div class="child-ai-point-text">${point3.text}</div>
        </div>
      </div>
    </div>
  `;
}

function renderChildHomeAiAdvisorPoints() {
  const aiBox = document.getElementById('childHomeAiPointsContainer');
  if (aiBox) {
    aiBox.innerHTML = getChildAiAdvisorPointsHtml();
  }
}

// ==========================================
// 子ども画面ホーム：あなたへのおすすめの学校（写真・特色付き）
// ==========================================
function renderHomeRecommendedSchools() {
  renderChildHomeAiAdvisorPoints();
  const container = document.getElementById('homeRecommendedSchoolsContainer');
  if (!container) return;
  container.innerHTML = '';

  const parentReady = isParentConfigured();
  const childReady = isChildConfigured();

  // 保護者または子どもの質問回答が完了していない場合はわかりやすい大きなボタンで案内
  if (!parentReady || !childReady) {
    container.innerHTML = `
      <div class="child-empty-friendly-card">
        <div style="font-size: 42px; margin-bottom: 10px;">🎒✨</div>
        <h4 class="child-empty-friendly-title">
          ${!childReady ? "じぶんの「すき」を教えてね！" : "おうちの人の設定を待っているよ"}
        </h4>
        <p class="child-empty-friendly-desc">
          ${!childReady ? "かんたんな質問に答えると、キミにぴったりの学校が見つかるよ！" : "すぐにお試ししたいときは「デモデータで体験する」を押してね。"}
        </p>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top: 14px;">
          ${!childReady ? `
            <button type="button" class="btn-child-find-like-pill" onclick="startChildQuestionEdit()" style="background:#EC4899; color:#fff; border:none;">
              <span>★ じぶんの「すき」を見つける</span>
            </button>
          ` : `
            <button type="button" class="btn-child-navy-detail" onclick="switchUserMode('parent'); startParentConditionEdit();" style="width:auto; padding:12px 22px;">
              <span>おうちの人の条件を設定する</span>
            </button>
          `}
          <button type="button" class="btn-outline" onclick="loadDemoData()" style="color:#4F46E5; border:2px solid #818CF8; background:#EEF2FF; font-weight:800; padding:12px 20px; border-radius:999px; font-size:15px;">
            💡 デモデータで体験する
          </button>
        </div>
      </div>
    `;
    return;
  }

  // 両方完了している場合のみマッチングを実行して上位3校を描画
  if (AppSchema.recommended_schools.length === 0) {
    executeSchoolMatching();
  }

  const recommendedList = AppSchema.recommended_schools.map(item => item.school_data);
  container.innerHTML = recommendedList.map(school => renderStandardSchoolCardHtml(school)).join('');
}

// ==========================================
// 子ども画面ホーム：他にもこんな学校がありますよ！（子供興味カテゴリ提案）
// ==========================================
function renderHomeInterestAlternativeSchools() {
  const container = document.getElementById('homeInterestAlternativeContainer');
  if (!container) return;
  container.innerHTML = '';

  const parentReady = isParentConfigured();
  const childReady = isChildConfigured();

  // 保護者または子どもの質問回答が完了していない場合は提案しない
  if (!parentReady || !childReady) {
    container.innerHTML = `
      <div style="padding: 20px 16px; background: #F8FAFC; border: 2px dashed #CBD5E1; border-radius: 16px; text-align: center; width: 100%;">
        <p style="font-size: 13px; color: #64748B; margin: 0; line-height: 1.5;">
          質問に回答すると、あなたの興味関心に合わせた別の学校がここに提案されます。
        </p>
      </div>
    `;
    return;
  }

  // 上部のおすすめ校リストに含まれる学校IDを収集（重複を100%防止）
  let recommendedIds = [];
  if (AppSchema.recommended_schools && AppSchema.recommended_schools.length > 0) {
    recommendedIds = AppSchema.recommended_schools.map(item => item.school_data ? item.school_data.school_id : item.school_id);
  }

  // 通学条件を満たす学校群を取得
  const commutableSchools = getFilteredSchoolsByParentStrictRules(SCHOOL_DATABASE);
  const childInterests = (AppSchema.child_profile && AppSchema.child_profile.interests) || [];

  // 上のおすすめ校に含まれない学校のみを対象にする
  const remainingSchools = commutableSchools.filter(s => !recommendedIds.includes(s.school_id));

  // 子どもの興味関心タグに合致する別の学校を抽出
  let alternativeList = remainingSchools.filter(s => {
    return s.tags && s.tags.some(t => childInterests.includes(t));
  });

  // 候補が少ない場合は、上のおすすめ校以外の学校群の中から補充
  if (alternativeList.length < 3) {
    remainingSchools.forEach(s => {
      if (!alternativeList.some(item => item.school_id === s.school_id)) {
        alternativeList.push(s);
      }
    });
  }

  // 万が一、上のおすすめ校以外に1校もない特殊ケースのみ通学可能校全体から表示
  if (alternativeList.length === 0) {
    alternativeList = commutableSchools;
  }

  container.innerHTML = alternativeList.slice(0, 3).map(school => renderStandardSchoolCardHtml(school)).join('');
}

// ==========================================
// 探す画面：単語検索 ＆ 一言レコメンド付き一覧 ＆ いいねフィルター
// ==========================================
let currentKeywordSearch = '';
let currentQuickTag = 'all';
let isFavoriteFilterActive = false;

function handleKeywordSearch(keyword) {
  currentKeywordSearch = (keyword || '').trim().toLowerCase();
  const clearBtn = document.getElementById('btnClearKeyword');
  if (clearBtn) {
    clearBtn.style.display = currentKeywordSearch.length > 0 ? 'inline-block' : 'none';
  }
  renderSchoolSearchList();
}

function clearKeywordSearch() {
  const input = document.getElementById('schoolSearchKeywordInput');
  if (input) input.value = '';
  handleKeywordSearch('');
}

function filterByQuickTag(tag, btnEl) {
  isFavoriteFilterActive = false;
  currentQuickTag = tag;
  document.querySelectorAll('.quick-tag-chip').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderSchoolSearchList();
}

function filterByFavorite(btnEl) {
  isFavoriteFilterActive = true;
  currentQuickTag = 'favorite';
  document.querySelectorAll('.quick-tag-chip').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderSchoolSearchList();
}

function renderSchoolSearchList(filterType = 'all') {
  const container = document.getElementById('schoolSearchListCards');
  if (!container) return;
  container.innerHTML = '';

  const isChild = currentUserMode === 'child';
  // ★重要：日常通学圏外（北海道・青森等の遠隔地）および保護者の「絶対に譲れない条件（通学時間上限等）」を満たさない学校を完全除外
  let list = getFilteredSchoolsByParentStrictRules(SCHOOL_DATABASE);

  // いいねフィルター
  if (isFavoriteFilterActive || currentQuickTag === 'favorite') {
    list = list.filter(s => s.is_favorite);
  }

  // 単語検索フィルター
  if (currentKeywordSearch) {
    list = list.filter(s => {
      const targetStr = `${s.name} ${s.name_ruby} ${s.catchphrase} ${s.recommend_phrase} ${s.prefecture} ${s.station_name} ${s.vibe_label} ${s.child_summary} ${s.tags.join(' ')}`.toLowerCase();
      return targetStr.includes(currentKeywordSearch);
    });
  }

  // クイックタグフィルター（いいね以外）
  if (currentQuickTag && currentQuickTag !== 'all' && currentQuickTag !== 'favorite') {
    list = list.filter(s => {
      const targetStr = `${s.vibe_label} ${s.catchphrase} ${s.recommend_phrase} ${s.interest_category_label} ${s.child_summary}`.toLowerCase();
      return targetStr.includes(currentQuickTag.toLowerCase());
    });
  }

  // 通学条件ガイド情報の取得
  const pCond = AppSchema.parent_profile.conditions || {};
  const isCommuteAny = (pCond.commute_time_max === 0 || AppSchema.parent_profile.commute_time === 0);
  const commuteLimit = isCommuteAny ? 0 : (pCond.commute_time_max !== undefined ? pCond.commute_time_max : (AppSchema.parent_profile.commute_time !== undefined ? AppSchema.parent_profile.commute_time : 60));
  const userAddr = (AppSchema.parent_profile.address || "ご自宅").trim();
  const rawStation = (AppSchema.parent_profile.station || "").trim();
  const cleanStation = rawStation.replace(/駅+$/, '');
  const userStn = cleanStation ? `（${cleanStation}駅）` : '';

  // 件数表示の更新
  const countTextEl = document.getElementById('searchResultCountText');
  if (countTextEl) {
    countTextEl.textContent = `表示中: ${list.length}校（通学圏内）`;
  }

  // 条件による絞り込みを知らせる安心バナーの挿入
  const filterNotice = document.createElement('div');
  filterNotice.className = 'search-commute-filter-notice';
  filterNotice.style.cssText = "margin-bottom: 16px; padding: 10px 14px; background: #F0FDF4; border: 2px solid #86EFAC; border-radius: 10px; font-size: 13px; color: #166534; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;";
  filterNotice.innerHTML = `
    <div>
      <strong style="color: #15803D;">🛡 保護者の通学条件を適用中：</strong>
      <span>${userAddr}${userStn} から${isCommuteAny ? '【通学時間の上限なし（全通学圏内）】' : `片道【${commuteLimit}分以内】`}に通学可能な学校を表示しています。</span>
    </div>
    <span style="font-size: 11px; background: #DCFCE7; padding: 2px 8px; border-radius: 12px; font-weight: 700;">${isCommuteAny ? '上限時間なし' : '日常通学可能校のみ厳選'}</span>
  `;
  container.appendChild(filterNotice);

  if (list.length === 0) {
    const emptyBox = document.createElement('div');
    if (isFavoriteFilterActive || currentQuickTag === 'favorite') {
      emptyBox.innerHTML = `
        <div class="search-empty-box">
          <p class="empty-title">まだ「いいね」した学校がありません</p>
          <p class="empty-desc">気になった学校のハートボタン（♥）を押すと、ここにお気に入りの学校がまとまります！</p>
          <button type="button" class="btn-solid-child btn-sm" onclick="filterByQuickTag('all', document.querySelector('.quick-tag-chip'))">
            通学可能な学校を見る
          </button>
        </div>
      `;
    } else {
      const isChildSearchView = currentUserMode === 'child';
      emptyBox.innerHTML = `
        <div class="search-empty-box">
          <p class="empty-title">${isChildSearchView ? '条件に合う学校が見つかりませんでした' : '条件に合う通学可能な学校が見つかりませんでした'}</p>
          <p class="empty-desc">${isCommuteAny ? (isChildSearchView ? 'ほかのことばでさがしてみてね。' : '検索キーワードを変更するか、絞り込み条件をリセットしてみてください。') : (isChildSearchView ? `おうちの人が設定した通学時間（${commuteLimit}分）を広げるか、ほかのことばでさがしてみてね。` : `おうちの方が設定した通学時間上限（現在：${commuteLimit}分）を少し広げるか、検索キーワードを変更してみてください。`)}</p>
          <button type="button" class="btn-outline btn-sm" onclick="clearKeywordSearch(); filterByQuickTag('all', document.querySelector('.quick-tag-chip'))">
            検索条件をリセット
          </button>
        </div>
      `;
    }
    container.appendChild(emptyBox);
    return;
  }

  list.forEach(school => {
    const temp = document.createElement('div');
    temp.innerHTML = renderStandardSchoolCardHtml(school);
    if (temp.firstElementChild) {
      container.appendChild(temp.firstElementChild);
    }
  });
}

function filterSchoolList(filterType, btnEl) {
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderSchoolSearchList(filterType);
}

function showChildRewardToast(message) {
  const toast = document.getElementById('childRewardToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toast._hideTimer) clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// ==========================================
// 共有「マイ学校図鑑」：気になるタグ・親スタンプ・称号・2×3グリッド・保護者会話ヒント
// ==========================================
const ZUKAN_REASON_TAGS = [
  '🔬 じっけんが楽しそう',
  '📚 図書室がすごい',
  '⚽ グラウンドが広い',
  '🎨 ものづくりができる',
  '✨ 行事がもりあがる',
  '🏫 校舎がきれい'
];

const ZUKAN_PARENT_STAMPS = [
  '👍 いいね！',
  '🏫 文化祭いってみる？',
  '✨ たのしそうだね！'
];

let pendingZukanSchoolId = null;

function getSchoolZukanTheme(school) {
  const name = (school && school.name) || '';
  if (name.includes('広尾')) {
    return {
      theme: 'blue',
      emoji: '🔬',
      shortName: '広尾学園',
      catchCopy: '毎日じっけん＆世界とつながる学校',
      defaultTag: '🔬 じっけんが楽しそう'
    };
  }
  if (name.includes('渋谷教育')) {
    return {
      theme: 'blue',
      emoji: '🌍',
      shortName: '渋谷教育学園渋谷',
      catchCopy: 'じぶんで調べて世界へひろがる学校',
      defaultTag: '🌍 世界とつながれそう'
    };
  }
  if (name.includes('芝浦')) {
    return {
      theme: 'blue',
      emoji: '🤖',
      shortName: '芝浦工大附属',
      catchCopy: 'ロボットやものづくりが楽しい学校',
      defaultTag: '💻 パソコン・ロボがすごそう'
    };
  }
  if (name.includes('開成')) {
    return {
      theme: 'orange',
      emoji: '⚽',
      shortName: '開成中学校',
      catchCopy: 'あつい運動会と一生の仲間ができる学校',
      defaultTag: '⚽ 部活が楽しそう'
    };
  }
  if (name.includes('麻布')) {
    return {
      theme: 'orange',
      emoji: '🎉',
      shortName: '麻布中学校',
      catchCopy: 'じゆうな校風と文化祭が熱い学校',
      defaultTag: '🎉 行事がもりあがる'
    };
  }
  if (name.includes('桜蔭')) {
    return {
      theme: 'green',
      emoji: '📚',
      shortName: '桜蔭中学校',
      catchCopy: '本がいっぱいの図書館と本格じっけん',
      defaultTag: '📚 図書室がすごい'
    };
  }
  if (name.includes('女子学院')) {
    return {
      theme: 'green',
      emoji: '🎵',
      shortName: '女子学院中学校',
      catchCopy: 'じぶんで考える自由な毎日と音楽',
      defaultTag: '😄 先輩や先生がやさしそう'
    };
  }
  if (name.includes('雙葉')) {
    return {
      theme: 'green',
      emoji: '🌸',
      shortName: '雙葉中学校',
      catchCopy: 'きれいな図書館とあたたかい仲間',
      defaultTag: '🏫 校舎がきれい'
    };
  }
  const shortName = name.replace(/中学校$|中等教育学校$/g, '').slice(0, 8) || '学校';
  return {
    theme: 'blue',
    emoji: '🏫',
    shortName,
    catchCopy: 'すきなことをのびのび学べる学校',
    defaultTag: '🏫 校舎がきれい'
  };
}

function getSchoolZukanBadgeMeta(school) {
  const t = getSchoolZukanTheme(school);
  return { emoji: t.emoji, bg: t.theme === 'blue' ? '#DBEAFE' : t.theme === 'green' ? '#D1FAE5' : '#FFEDD5', shortName: t.shortName };
}

function ensureZukanEntries() {
  if (!Array.isArray(AppSchema.school_zukan)) {
    AppSchema.school_zukan = [];
  }
  // 既存の is_favorite と同期（お気に入りなのに図鑑未登録の学校を補完）
  const favSchools = SCHOOL_DATABASE.filter(s => s.is_favorite);
  favSchools.forEach(sch => {
    if (!AppSchema.school_zukan.some(e => e.school_id === sch.school_id) && AppSchema.school_zukan.length < 6) {
      const t = getSchoolZukanTheme(sch);
      AppSchema.school_zukan.push({
        school_id: sch.school_id,
        tag: t.defaultTag,
        stamps: [],
        added_at: new Date().toISOString()
      });
    }
  });
  // 図鑑にある学校は is_favorite = true に揃える
  const zukanIds = new Set(AppSchema.school_zukan.map(e => e.school_id));
  SCHOOL_DATABASE.forEach(s => {
    if (zukanIds.has(s.school_id)) s.is_favorite = true;
  });
  // 存在しない学校IDを除外し最大6枠に収める
  AppSchema.school_zukan = AppSchema.school_zukan
    .filter(e => SCHOOL_DATABASE.some(s => s.school_id === e.school_id))
    .slice(0, 6);
  return AppSchema.school_zukan;
}

function computeZukanTypeBadge(entries) {
  // ★ 子どもの「2択×10問・全8タイプ学校スタイル診断」の結果を最優先で連動表示
  const styleKey = AppSchema.child_profile && AppSchema.child_profile.style_type_key;
  if (styleKey && typeof SCHOOL_STYLE_TYPES !== 'undefined' && SCHOOL_STYLE_TYPES[styleKey]) {
    const t = SCHOOL_STYLE_TYPES[styleKey];
    return {
      icon: t.icon,
      text: `あなたは「${t.title}」タイプ！`,
      color: t.color,
      lightBg: t.lightBg
    };
  }

  if (!entries || entries.length === 0) {
    return {
      icon: '🧭',
      text: '「学校スタイルしんだん」をすると、ここにキミのタイプが出るよ！',
      color: '#D97706',
      lightBg: '#FEF3C7'
    };
  }
  const scores = { blue: 0, green: 0, orange: 0, global: 0 };
  entries.forEach(entry => {
    const sch = SCHOOL_DATABASE.find(s => s.school_id === entry.school_id);
    const t = getSchoolZukanTheme(sch);
    scores[t.theme] = (scores[t.theme] || 0) + 1;
    const tag = entry.tag || '';
    if (tag.includes('じっけん') || tag.includes('パソコン')) scores.blue += 1;
    if (tag.includes('図書室') || tag.includes('校舎')) scores.green += 1;
    if (tag.includes('行事') || tag.includes('部活')) scores.orange += 1;
    if (tag.includes('世界')) scores.global += 2;
  });

  if (scores.blue >= scores.green && scores.blue >= scores.orange) {
    return { icon: '🚀', text: 'あなたは「ワクワク発明リーダー」タイプ！', color: '#2563EB', lightBg: '#EFF6FF' };
  }
  if (scores.green >= scores.blue && scores.green >= scores.orange) {
    return { icon: '🎨', text: 'あなたは「アイデア表現クリエイター」タイプ！', color: '#16A34A', lightBg: '#F0FDF4' };
  }
  return { icon: '⚡', text: 'あなたは「全力アクション冒険家」タイプ！', color: '#EA580C', lightBg: '#FFF7ED' };
}

function openZukanTagSelectModal(schoolId) {
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (!school) return;
  const entries = ensureZukanEntries();
  const existing = entries.find(e => e.school_id === schoolId);

  if (!existing && entries.length >= 6) {
    showChildRewardToast('📖 マイ図鑑はいっぱい（6/6校）だよ！親子画面で見てみてね');
    return;
  }

  pendingZukanSchoolId = schoolId;
  const overlay = document.getElementById('zukanTagSelectOverlay');
  const titleEl = document.getElementById('zukanTagModalTitle');
  const gridEl = document.getElementById('zukanReasonTagsGrid');
  const removeWrap = document.getElementById('zukanTagModalRemoveWrap');

  if (titleEl) {
    titleEl.textContent = existing
      ? `「${school.name}」の気になるタグをかえる`
      : `「${school.name}」を図鑑にいれる！`;
  }

  if (gridEl) {
    gridEl.innerHTML = ZUKAN_REASON_TAGS.map(tag => {
      const isActive = existing && existing.tag === tag;
      return `
        <button type="button" class="zukan-reason-tag-btn ${isActive ? 'active' : ''}"
          onclick="selectZukanReasonTagAndSave('${tag.replace(/'/g, "\\'")}')">
          ${tag}
        </button>
      `;
    }).join('');
  }

  if (removeWrap) {
    removeWrap.style.display = existing ? 'block' : 'none';
  }
  if (overlay) {
    overlay.style.display = 'flex';
  }
}

function closeZukanTagSelectModal() {
  const overlay = document.getElementById('zukanTagSelectOverlay');
  if (overlay) overlay.style.display = 'none';
  pendingZukanSchoolId = null;
}

function selectZukanReasonTagAndSave(tagLabel) {
  if (!pendingZukanSchoolId) return;
  const schoolId = pendingZukanSchoolId;
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (!school) return;

  const entries = ensureZukanEntries();
  const existing = entries.find(e => e.school_id === schoolId);

  if (existing) {
    existing.tag = tagLabel;
  } else {
    entries.push({
      school_id: schoolId,
      tag: tagLabel,
      stamps: [],
      added_at: new Date().toISOString()
    });
  }
  school.is_favorite = true;

  closeZukanTagSelectModal();
  saveAppStateToLocalStorage();
  syncAllZukanUIs();

  const count = entries.length;
  const remain = Math.max(0, 6 - count);
  showChildRewardToast(remain === 0 ? '🎉 マイ学校図鑑 6校コンプリート！' : `📖 「${getSchoolZukanTheme(school).shortName}」を図鑑にいれたよ！（${count}/6校）`);
}

function removeCurrentModalSchoolFromZukan() {
  if (!pendingZukanSchoolId) return;
  const schoolId = pendingZukanSchoolId;
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (school) school.is_favorite = false;
  AppSchema.school_zukan = (AppSchema.school_zukan || []).filter(e => e.school_id !== schoolId);
  closeZukanTagSelectModal();
  saveAppStateToLocalStorage();
  syncAllZukanUIs();
  showChildRewardToast('図鑑からはずしたよ');
}

let activeZukanDetailSchoolId = null;

function openZukanDetailModal(schoolId) {
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (!school) return;
  const entries = ensureZukanEntries();
  const entry = entries.find(e => e.school_id === schoolId);
  if (!entry) return;

  activeZukanDetailSchoolId = schoolId;
  renderZukanDetailModalBody(school, entry);

  const overlay = document.getElementById('zukanDetailModalOverlay');
  if (overlay) overlay.style.display = 'flex';
}

function closeZukanDetailModal() {
  const overlay = document.getElementById('zukanDetailModalOverlay');
  if (overlay) overlay.style.display = 'none';
  activeZukanDetailSchoolId = null;
}

function renderZukanDetailModalBody(school, entry) {
  const body = document.getElementById('zukanDetailModalBody');
  if (!body || !school || !entry) return;

  const theme = getSchoolZukanTheme(school);
  const points = getChildThreeVisualStrengths(school);
  const stamps = Array.isArray(entry.stamps) ? entry.stamps : [];

  body.innerHTML = `
    <div class="zdm-hero-illust">
      ${renderSchoolThemeIllustrationSvg(school)}
    </div>

    <div class="zdm-header-block">
      <h3 class="zdm-school-name" id="zukanDetailModalTitle">${escapeFamilyHtml(school.name)}</h3>
      <div class="zdm-child-tag-row">
        <span class="zdm-child-tag-label">気になった理由：</span>
        <span class="zdm-child-tag-badge">${escapeFamilyHtml(entry.tag || theme.defaultTag)}</span>
      </div>
    </div>

    <!-- 3つの推しポイント（アイコン＋短いフレーズ） -->
    <div class="zdm-points-section">
      <div class="zdm-section-label">✦ この学校の3つの推しポイント</div>
      <div class="child-daily-life-list">
        ${points.map(pt => `
          <div class="child-daily-life-row">
            <span class="child-daily-life-emoji" style="background-color:${pt.bg || '#E0F2FE'};">${pt.emoji}</span>
            <span class="child-daily-life-text">${pt.label}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- おうちの方からのワンタップスタンプ -->
    <div class="zdm-stamps-section">
      <div class="zdm-section-label">💬 おうちの人からのワンタップスタンプ</div>
      <div class="zdm-stamps-grid">
        ${ZUKAN_PARENT_STAMPS.map(st => {
          const isActive = stamps.includes(st);
          return `
            <button type="button" class="zdm-stamp-btn ${isActive ? 'active' : ''}"
              onclick="toggleFamilyZukanStamp('${school.school_id}', '${st.replace(/'/g, "\\'")}', event)">
              <span>${escapeFamilyHtml(st)}</span>
              ${isActive ? '<span class="zdm-stamp-check">✓</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <div class="zdm-footer-actions">
      <button type="button" class="btn-zdm-more" onclick="closeZukanDetailModal(); openSchoolDetailScreen('${school.school_id}');">
        🏫 もっとくわしくみる
      </button>
      <button type="button" class="btn-zdm-close" onclick="closeZukanDetailModal()">
        とじる
      </button>
    </div>
  `;
}

function toggleFamilyZukanStamp(schoolId, stampLabel, ev) {
  if (ev) ev.stopPropagation();
  const entries = ensureZukanEntries();
  const entry = entries.find(e => e.school_id === schoolId);
  if (!entry) return;
  if (!Array.isArray(entry.stamps)) entry.stamps = [];

  const idx = entry.stamps.indexOf(stampLabel);
  if (idx >= 0) {
    entry.stamps.splice(idx, 1);
  } else {
    entry.stamps.push(stampLabel);
    showChildRewardToast(`${stampLabel} スタンプをおしたよ！`);
  }
  saveAppStateToLocalStorage();
  renderFamilyZukan();

  if (activeZukanDetailSchoolId === schoolId) {
    const sch = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
    if (sch) renderZukanDetailModalBody(sch, entry);
  }
}

function openSearchFromFamilyZukan() {
  currentUserMode = 'child';
  syncChildModeBodyClass('child');
  updateHeaderModePills('child');
  switchAppView('search');
}

function renderFamilyZukan() {
  const grid = document.getElementById('familyZukanGrid');
  if (!grid) return;

  const entries = ensureZukanEntries();
  const TOTAL_SLOTS = 6;
  const count = entries.length;

  const countBadge = document.getElementById('familyZukanCountBadge');
  if (countBadge) countBadge.textContent = `${count} / ${TOTAL_SLOTS} 校はっけん！`;

  const fillEl = document.getElementById('familyZukanProgressFill');
  if (fillEl) fillEl.style.width = `${Math.round((Math.min(count, TOTAL_SLOTS) / TOTAL_SLOTS) * 100)}%`;

  const typeInfo = computeZukanTypeBadge(entries);
  const typeBannerEl = document.getElementById('familyZukanTitleBanner');
  const typeIconEl = document.getElementById('familyZukanTypeIcon');
  const typeTextEl = document.getElementById('familyZukanTypeText');
  if (typeIconEl) typeIconEl.textContent = typeInfo.icon;
  if (typeTextEl) {
    typeTextEl.textContent = typeInfo.text;
    if (typeInfo.color) typeTextEl.style.color = typeInfo.color;
  }
  if (typeBannerEl && typeInfo.color && typeInfo.lightBg) {
    typeBannerEl.style.backgroundColor = typeInfo.lightBg;
    typeBannerEl.style.borderColor = typeInfo.color;
  }

  let html = '';
  for (let i = 0; i < TOTAL_SLOTS; i++) {
    const numStr = `No.0${i + 1}`;
    const entry = entries[i];
    if (entry) {
      const sch = SCHOOL_DATABASE.find(s => s.school_id === entry.school_id);
      if (!sch) continue;
      const theme = getSchoolZukanTheme(sch);
      const stamps = Array.isArray(entry.stamps) ? entry.stamps : [];

      const stampedBadgesHtml = stamps.length > 0 ? `
        <div class="fz-stamped-badges-row">
          ${stamps.map(st => `<span class="fz-stamped-badge">${escapeFamilyHtml(st)}</span>`).join('')}
        </div>
      ` : '';

      // 登録済みカード表面（超シンプル4要素：①イメージイラスト ②学校名 ③気になるタグ1個 ④親スタンプバッジ）
      html += `
        <button type="button" class="fz-card filled simple-surface theme-${theme.theme}"
          onclick="openZukanDetailModal('${sch.school_id}')">
          <div class="fz-surface-illust-wrap">
            ${renderSchoolThemeIllustrationSvg(sch)}
            <span class="fz-num-pill fz-num-overlay">${numStr}</span>
          </div>
          <div class="fz-surface-body">
            <h3 class="fz-school-name">${escapeFamilyHtml(theme.shortName)}</h3>
            <div class="fz-child-tag-pill">${escapeFamilyHtml(entry.tag || theme.defaultTag)}</div>
            ${stampedBadgesHtml}
          </div>
        </button>
      `;
    } else {
      html += `
        <button type="button" class="fz-card empty" onclick="openSearchFromFamilyZukan()">
          <span class="fz-num-pill empty-num">${numStr}</span>
          <span class="fz-empty-question">？</span>
          <span class="fz-empty-cta">学校をさがしにいこう</span>
        </button>
      `;
    }
  }
  grid.innerHTML = html;
}

function renderParentZukanConversationHint() {
  const box = document.getElementById('parentZukanConvoHintBox');
  if (!box) return;

  const entries = ensureZukanEntries();
  if (entries.length === 0) {
    box.innerHTML = `
      <div class="parent-zukan-hint-empty">
        <p class="pzh-empty-text">まだ「マイ学校図鑑」に学校がありません。<br>お子さまが気になる学校を図鑑に入れると、今夜の食卓での会話ヒントが1つここに届きます。</p>
      </div>
    `;
    return;
  }

  // 最新の登録校＆子どもが選んだ気になるタグをもとにシンプルな会話ヒントを1つ生成
  const latest = entries[entries.length - 1];
  const school = SCHOOL_DATABASE.find(s => s.school_id === latest.school_id);
  const schoolName = school ? school.name : '気になる学校';
  const tag = latest.tag || '気になるポイント';

  let askText = `「${schoolName}のどんなところが楽しそうに見えた？」`;
  if (tag.includes('じっけん')) {
    askText = '「どんな実験をしてみたい？」';
  } else if (tag.includes('図書室')) {
    askText = '「大きな図書室で、どんな本を読んでみたい？」';
  } else if (tag.includes('グラウンド') || tag.includes('部活')) {
    askText = '「広いグラウンドで、どんなスポーツや部活をやってみたい？」';
  } else if (tag.includes('ものづくり') || tag.includes('パソコン')) {
    askText = '「ものづくりやパソコンで、どんな作品を作ってみたい？」';
  } else if (tag.includes('行事')) {
    askText = '「文化祭や行事で、どんな出し物を見てみたい？」';
  } else if (tag.includes('校舎')) {
    askText = '「きれいな校舎、今度いっしょに見に行ってみようか？」';
  }

  box.innerHTML = `
    <div class="parent-zukan-hint-active">
      <div class="pzh-school-meta">
        <span class="pzh-school-pill">📖 ${escapeFamilyHtml(schoolName)}</span>
        <span class="pzh-tag-pill">${escapeFamilyHtml(tag)}</span>
      </div>
      <p class="pzh-question-bubble">
        「${escapeFamilyHtml(tag)}」というタグがついています。<br>
        <strong>${escapeFamilyHtml(askText)}</strong>と聞いてみましょう。
      </p>
    </div>
  `;
}

function renderChildSchoolZukan() {
  const entries = ensureZukanEntries();
  const TOTAL_SLOTS = 6;
  const count = entries.length;
  const remaining = Math.max(0, TOTAL_SLOTS - count);

  const countEl = document.getElementById('childZukanCountText');
  const remainEl = document.getElementById('childZukanRemainingText');

  if (countEl) countEl.textContent = `${count} / ${TOTAL_SLOTS} 校`;
  if (remainEl) {
    remainEl.textContent = remaining === 0
      ? '🎉 6校コンプリート！親子で見てみよう'
      : `あと ${remaining}校 あつめよう！`;
  }

  renderFamilyZukan();
  renderParentZukanConversationHint();
}

function syncAllZukanUIs() {
  const entries = ensureZukanEntries();
  const zukanIds = new Set(entries.map(e => e.school_id));

  // カード上の「図鑑にいれる！ / 図鑑いり！」ボタンを全同期
  document.querySelectorAll('[data-school-zukan-btn]').forEach(btn => {
    const sid = btn.getAttribute('data-school-zukan-btn');
    const isIn = zukanIds.has(sid);
    btn.classList.toggle('active', isIn);
    btn.innerHTML = `<span class="fav-pill-txt">${isIn ? '✓ 図鑑いり！' : '📖 図鑑にいれる！'}</span>`;
  });

  // 詳細画面上部のボタンも同期
  if (currentDetailSchoolId) {
    const isIn = zukanIds.has(currentDetailSchoolId);
    const btnTopFav = document.getElementById('btnDetailFavTop');
    const btnTopFavLabel = document.getElementById('btnDetailFavTopLabel');
    if (btnTopFav) btnTopFav.classList.toggle('active', isIn);
    if (btnTopFavLabel) btnTopFavLabel.textContent = isIn ? '図鑑いり！' : '図鑑にいれる！';
  }

  if (isFavoriteFilterActive) {
    renderSchoolSearchList();
  }
  renderChildSchoolZukan();
  renderMypageFavorites();
}

function toggleSchoolFavorite(schoolId, btnEl) {
  if (currentUserMode === 'child') {
    openZukanTagSelectModal(schoolId);
    return;
  }
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (school) {
    school.is_favorite = !school.is_favorite;
    if (school.is_favorite) {
      const entries = ensureZukanEntries();
      if (!entries.some(e => e.school_id === schoolId) && entries.length < 6) {
        entries.push({
          school_id: schoolId,
          tag: getSchoolZukanTheme(school).defaultTag,
          stamps: [],
          added_at: new Date().toISOString()
        });
      }
    } else {
      AppSchema.school_zukan = (AppSchema.school_zukan || []).filter(e => e.school_id !== schoolId);
    }
    if (btnEl) {
      btnEl.innerHTML = getHeartSvg(school.is_favorite);
      btnEl.classList.toggle('active', school.is_favorite);
    }
    saveAppStateToLocalStorage();
    syncAllZukanUIs();
  }
}

// ==========================================
// マイページ：いいねした学校一覧の描画
// ==========================================
function renderMypageFavorites() {
  const container = document.getElementById('mypageFavoriteSchoolsList');
  if (!container) return;
  container.innerHTML = '';

  const isChild = currentUserMode === 'child';
  const favList = SCHOOL_DATABASE.filter(s => s.is_favorite);

  if (favList.length === 0) {
    container.innerHTML = `
      <div class="mypage-fav-empty-box">
        <p class="fav-empty-title">まだ「いいね」した学校がありません</p>
        <p class="fav-empty-desc">気になる学校のハートボタン（<span style="color: var(--koko-pink); font-size: 15px;">♥</span>）を押すと、ここに保存されます。</p>
        <button type="button" class="btn-outline btn-sm" onclick="switchAppView('search')">
          学校を探しにいく
        </button>
      </div>
    `;
    return;
  }

  favList.forEach(school => {
    const item = document.createElement('div');
    item.className = 'mypage-fav-item-card';
    const genderText = school.gender_type === 'girls' ? '女子校' : school.gender_type === 'boys' ? '男子校' : '共学';

    item.innerHTML = `
      <!-- 上段：学校アイコン ＆ 学校名 ＆ 基本情報（横幅いっぱい使えるレイアウト） -->
      <div class="mypage-fav-item-top" style="display:flex; align-items:flex-start; gap:12px; width:100%;">
        <div class="mypage-fav-item-badge" style="width:48px; height:48px; border-radius:12px; background:#EFF6FF; border:2px solid #BFDBFE; display:flex; align-items:center; justify-content:center; font-size:24px; flex-shrink:0;">
          🏫
        </div>
        <div class="mypage-fav-item-main" style="flex:1; min-width:0;">
          <h4 class="mypage-fav-item-name" style="font-size:17px; font-weight:800; color:var(--text-main); margin:0 0 4px; line-height:1.35; word-break:break-word;">${school.name}</h4>
          <p class="mypage-fav-item-meta" style="font-size:12px; color:var(--text-muted); margin:0 0 6px;">📍 ${school.prefecture}（${school.station_name}） ・ ${genderText}</p>
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            ${isChild
        ? `<span class="child-match-pill-mini" style="font-size:11px; font-weight:800; background:var(--koko-yellow); color:var(--koko-blue-main); padding:2px 8px; border-radius:6px;">★ マッチ度 ${school.match_rate_child || 95}%</span>`
        : `<span class="parent-meta-pill-mini" style="font-size:11px; font-weight:800; background:#FEF3C7; color:#92400E; padding:2px 8px; border-radius:6px; border:1px solid #FDE68A;">偏差値 ${school.deviation_score}</span>`
      }
          </div>
        </div>
      </div>

      <!-- 下段：操作ボタングループ（押しやすい横並び・折り返し対応） -->
      <div class="mypage-fav-item-actions" style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:flex-end; padding-top:10px; border-top:1px dashed #E2E8F0; width:100%;">
        <button type="button" class="${isChild ? 'btn-solid-child' : 'btn-solid-parent'} btn-sm" onclick="openSchoolDetailScreen('${school.school_id}')" style="white-space:nowrap;">
          学校を詳しく見る
        </button>
        ${school.official_url ? `
          <a href="${school.official_url}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm btn-official-card-link" style="display:inline-flex; align-items:center; gap:4px; text-decoration:none; font-weight:700; white-space:nowrap;">
            🌐 公式HP ↗
          </a>
        ` : ''}
        ${!isChild ? `
          <button type="button" class="btn-compare-mypage btn-sm" onclick="goToCompareFromMypage('${school.school_id}')" style="white-space:nowrap;">
            ⚖️ 他校と比較する
          </button>
        ` : ''}
      </div>
    `;
    container.appendChild(item);
  });
}

// ==========================================
// Googleマップ通学経路URL生成ヘルパー（無料Maps URLs形式・公共交通機関）
// ==========================================
function getGoogleMapsTransitUrl(school) {
  if (!school) return '';
  const destination = `${school.name} ${school.prefecture || ''} ${school.district || ''}`.trim();
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=transit`;
}

function handleMapLinkClick(event, url) {
  // アプリ環境（Tauri等）の外部ブラウザ起動APIに対応
  if (window.__TAURI__?.shell?.open) {
    if (event) event.preventDefault();
    window.__TAURI__.shell.open(url);
    return;
  }
  if (window.__TAURI__?.core?.invoke) {
    if (event) event.preventDefault();
    try {
      window.__TAURI__.core.invoke('open_browser', { url });
      return;
    } catch (e) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
  }
  // 通常のWebブラウザ環境では target="_blank" rel="noopener noreferrer" により別タブで遷移
}

// ESCキーによる詳細画面から一覧に戻るイベント管理
function handleDetailModalKeyDown(e) {
  if (e.key === 'Escape' || e.key === 'Esc') {
    if (currentRole === 'school-detail') {
      goBackFromSchoolDetail();
    }
  }
}

let previousScrollBeforeDetail = 0;

// ==========================================
// 保護者向け：公式情報・パンフレットに基づく教育環境＆学校生活の詳細動的分析HTML生成
// ==========================================
function generateParentSchoolAnalysisHtml(school) {
  const isPrep = school.university_path !== 'attached';
  const isPublic = school.category === 'public';
  const isBoys = school.gender_type === 'boys';
  const isGirls = school.gender_type === 'girls';

  // 1. 特色授業・プログラム
  const specialClassesHtml = (school.special_classes && school.special_classes.length > 0)
    ? school.special_classes.map(c => `
        <div style="margin-top: 8px; padding: 10px 12px; background: #EFF6FF; border-radius: 8px; border: 1px solid #BFDBFE;">
          <strong style="color: #1D4ED8; font-size: 13px; display: block; margin-bottom: 2px;">✦ 公式特色プログラム：${c.title}</strong>
          <p style="margin: 0; font-size: 12px; color: #1E3A8A; line-height: 1.5;">${c.desc}</p>
        </div>
      `).join('')
    : '';

  // 2. 学校の強み・公式アピールポイント
  const strengthsHtml = (school.school_strengths && school.school_strengths.length > 0)
    ? `
      <div style="margin-top: 8px; display: flex; flex-direction: column; gap: 6px;">
        ${school.school_strengths.map(st => `
          <div style="display: flex; align-items: flex-start; gap: 6px; font-size: 13px; color: #334155; line-height: 1.5;">
            <span style="color: #D97706; font-weight: 800; flex-shrink: 0;">✓</span>
            <span>${st}</span>
          </div>
        `).join('')}
      </div>
    `
    : '';

  // 3. 進路指導解説
  let pathCommentary = '';
  if (!isPrep) {
    pathCommentary = `系列大学への内部進学推薦制度を強みとしつつ、国公立大学や他大学への一般受験・併願にも対応。早期からの学部連携講座や研究室体験など、受験テクニックに偏らない本質的な大学進学・キャリア教育が展開されています。`;
  } else if (isPublic) {
    pathCommentary = `地域公立のトップリーダー校として、高い探究力と論理的思考力を養成。難関国公立大学への高い現役進学実績を誇り、適性検査で鍛えた表現力を活かして学校推薦型・総合型選抜入試でも抜群の成果を上げています。`;
  } else {
    pathCommentary = `中高6カ年の一貫カリキュラムにより高校範囲を早期に修了し、高3では志望校別の実践演習に集中。東大・京大・難関国公立・医学部や早慶上理への高い現役合格実績を誇り、個別添削や小論文・面接指導まで手厚くフォローします。`;
  }

  // 4. 通学・安全面
  let accessDetail = '';
  let busNotice = '';
  if (school.access_info) {
    if (typeof school.access_info === 'object') {
      if (school.access_info.school_bus_note) {
        accessDetail = `（${school.access_info.school_bus_note}）`;
      } else {
        const parts = [];
        if (school.access_info.walk_minutes > 0) parts.push(`徒歩約${school.access_info.walk_minutes}分`);
        if (school.access_info.bus_minutes > 0) parts.push(`バス約${school.access_info.bus_minutes}分`);
        if (parts.length > 0) accessDetail = `（${parts.join('・')}）`;
      }
      if (school.access_info.school_bus) {
        busNotice = '専用スクールバス運行による快適・安全な登下校ルートが確保されています。';
      }
    } else if (typeof school.access_info === 'string') {
      accessDetail = `（${school.access_info}）`;
      if (school.access_info.indexOf('バス') !== -1) {
        busNotice = '専用スクールバス運行による快適・安全な登下校ルートが確保されています。';
      }
    }
  }
  if (!busNotice && school.parent_summary && school.parent_summary.indexOf('バス') !== -1) {
    busNotice = '専用スクールバス運行による快適・安全な登下校ルートが確保されています。';
  }
  const stationText = school.station_name ? `最寄り駅：${school.station_name}駅${accessDetail}` : '';
  const bikeText = school.can_bicycle ? '自転車通学も認可されており柔軟な通学に対応。' : '';

  // 5. 学校見学・説明会での着眼点（学校属性に応じた動的ヒント）
  let visitTip1 = { title: "1. 生徒の活気と校風", desc: "生徒同士の言葉遣いや表情、のびのびと自分らしく学園生活を送れているか" };
  if (isBoys) {
    visitTip1 = { title: "1. 男子校ならではの絆と自立", desc: "飾らない素の自分を出せる雰囲気か、縦の学年連携や部活動・行事でリーダーシップが発揮されているか" };
  } else if (isGirls) {
    visitTip1 = { title: "1. 女子校ならではの品性と主体性", desc: "生徒全員が役割を担いリーダーシップを発揮しているか、落ち着いた品性と温かい友人関係が築けているか" };
  }

  let visitTip2 = { title: "2. 先生と生徒の信頼関係", desc: "質問しやすい職員室前のラウンジや、教員が生徒一人ひとりの個性と進路に寄り添う面倒見の良さ" };

  let visitTip3 = { title: "3. 施設・自習環境の充実度", desc: "図書室の蔵書やWi-Fi・ICT設備、放課後に集中して自習できるスペースの座席数と利用状況" };
  if (!isPrep) {
    visitTip3 = { title: "3. 附属連携・探究学習設備", desc: "大学との連携施設や専門的な実験室、将来の興味関心を深められる探究型スペースの充実度" };
  }

  let visitTip4 = { title: "4. 通学路の安全性と昼食環境", desc: `最寄り駅（${school.station_name || '駅'}）からの歩道の見通し、カフェテリア・学食やパン販売の利用状況` };

  return `
    <!-- ★保護者専用2：保護者目線の学校分析・教育環境レポート（4大分析） -->
    <section class="modal-section-card parent-detail-analysis-section" style="border: 2px solid #CBD5E1; margin-top: 16px;">
      <div class="modal-section-title-wrap">
        <span class="section-star" style="color: #2563EB;">✦</span>
        <h3 class="modal-section-title" style="color: #1E3A8A;">保護者目線の教育環境・学校生活分析</h3>
      </div>
      <p class="section-sub-tip">公式ホームページや学校パンフレットの公開情報に基づく教育環境・生活実態の分析です。</p>

      <div style="display: flex; flex-direction: column; gap: 14px; margin-top: 14px;">
        
        <!-- 1. 学習指導・教育方針 -->
        <div style="background: #F8FAFC; border-left: 4px solid #3B82F6; padding: 14px 16px; border-radius: 0 8px 8px 0; box-shadow: 2px 2px 0px var(--koko-blue-main); border: 1.5px solid #E2E8F0; border-left: 4px solid #3B82F6;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
            <strong style="color: #1E40AF; font-size: 14px;">📚 学習指導体制 ＆ 公式特色カリキュラム</strong>
            ${school.course_name ? `<span style="font-size: 11px; background: #DBEAFE; color: #1E40AF; padding: 2px 8px; border-radius: 10px; font-weight: 700;">設置コース：${school.course_name}</span>` : ''}
          </div>
          <p style="font-size: 13px; color: #334155; margin: 0 0 6px 0; line-height: 1.6;">
            <strong>【教育スローガン・理念】</strong>${school.catchphrase || '個性を伸ばし高い学力を育む中高一貫教育'}
          </p>
          <p style="font-size: 13px; color: #475569; margin: 0; line-height: 1.6;">
            日々の基礎力定着に向けた小テストや指名補習、放課後の質問サポートが体系化されています。先取り授業と反復演習を組み合わせ、塾通いに過度に依存せず校内で学習サイクルを完結できる体制が整備されています。
          </p>
          ${specialClassesHtml}
        </div>

        <!-- 2. 合格実績・進路支援 -->
        <div style="background: #F8FAFC; border-left: 4px solid #10B981; padding: 14px 16px; border-radius: 0 8px 8px 0; box-shadow: 2px 2px 0px var(--koko-blue-main); border: 1.5px solid #E2E8F0; border-left: 4px solid #10B981;">
          <strong style="color: #065F46; font-size: 14px; display: block; margin-bottom: 6px;">🎯 大学合格実績 ＆ キャリア・進学指導</strong>
          <div style="font-size: 13px; font-weight: 700; color: #047857; background: #ECFDF5; padding: 8px 12px; border-radius: 6px; border: 1px solid #A7F3D0; margin-bottom: 8px; line-height: 1.5;">
            【主な合格・進学実績】${school.recent_passed_records || '公式サイトにて詳細公開中'}
          </div>
          <p style="font-size: 13px; color: #334155; margin: 0; line-height: 1.6;">
            ${pathCommentary}
          </p>
        </div>

        <!-- 3. 学校の強み・生活安全 -->
        <div style="background: #F8FAFC; border-left: 4px solid #F59E0B; padding: 14px 16px; border-radius: 0 8px 8px 0; box-shadow: 2px 2px 0px var(--koko-blue-main); border: 1.5px solid #E2E8F0; border-left: 4px solid #F59E0B;">
          <strong style="color: #92400E; font-size: 14px; display: block; margin-bottom: 6px;">🛡 学校独自の強み（公式アピール） ＆ 通学・安全管理</strong>
          ${strengthsHtml}
          <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #CBD5E1; font-size: 13px; color: #475569; line-height: 1.6;">
            <strong>【通学・安全環境】</strong>${stationText}。${busNotice} ${bikeText}
            校門でのICカードによる登下校通過通知メールや防犯カメラ、警備員の常駐体制に加え、スクールカウンセラーによる心のケアなど思春期のお子さまを多面から見守る環境が整っています。
          </div>
        </div>



        <!-- 5. 公式ホームページ直結カード -->
        ${school.official_url ? `
        <div style="background: #EFF6FF; border: 2px solid var(--koko-blue-main); border-radius: 10px; padding: 14px; text-align: center; margin-top: 4px; box-shadow: 2px 2px 0px var(--koko-blue-main);">
          <div style="font-size: 13px; color: var(--koko-blue-main); font-weight: 700; margin-bottom: 8px;">
            🌐 公式ホームページで最新情報・入試要項を詳しく確認
          </div>
          <a href="${school.official_url}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: var(--koko-blue-main); color: #fff; padding: 10px 20px; border-radius: var(--radius-pill); font-size: 14px; font-weight: 800; text-decoration: none; box-shadow: 3px 3px 0px var(--koko-blue-main); border: 2px solid var(--koko-blue-main);">
            <span>${school.name} 公式HPを開く ↗</span>
          </a>
          <p style="font-size: 11px; color: #64748B; margin: 8px 0 0 0;">
            ※ 学校説明会・公開行事の最新予約状況や募集要項、シラバス（年間指導計画）等の公式一次情報を直接ご確認いただけます。
          </p>
        </div>
        ` : ''}

      </div>
    </section>

    <!-- ★保護者専用3：見学会・説明会でのチェックポイント -->
    <section class="modal-section-card parent-visit-tips-section" style="border: 2px dashed #94A3B8; background: #FFFBEB; margin-top: 16px;">
      <div class="modal-section-title-wrap">
        <span class="section-star" style="color: #D97706;">✦</span>
        <h3 class="modal-section-title" style="color: #92400E;">学校見学会・説明会で確認したいおうちの方用ポイント</h3>
      </div>
      <p class="section-sub-tip" style="color: #78350F;">実際に足を運ばれる際、ぜひお子さまと一緒に以下の点に注目してみてください。</p>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; margin-top: 10px;">
        <div style="background: #fff; border: 1px solid #FDE68A; border-radius: 8px; padding: 10px 12px;">
          <strong style="font-size: 13px; color: #B45309; display: block; margin-bottom: 4px;">${visitTip1.title}</strong>
          <p style="font-size: 12px; color: #475569; margin: 0; line-height: 1.5;">${visitTip1.desc}</p>
        </div>
        <div style="background: #fff; border: 1px solid #FDE68A; border-radius: 8px; padding: 10px 12px;">
          <strong style="font-size: 13px; color: #B45309; display: block; margin-bottom: 4px;">${visitTip2.title}</strong>
          <p style="font-size: 12px; color: #475569; margin: 0; line-height: 1.5;">${visitTip2.desc}</p>
        </div>
        <div style="background: #fff; border: 1px solid #FDE68A; border-radius: 8px; padding: 10px 12px;">
          <strong style="font-size: 13px; color: #B45309; display: block; margin-bottom: 4px;">${visitTip3.title}</strong>
          <p style="font-size: 12px; color: #475569; margin: 0; line-height: 1.5;">${visitTip3.desc}</p>
        </div>
        <div style="background: #fff; border: 1px solid #FDE68A; border-radius: 8px; padding: 10px 12px;">
          <strong style="font-size: 13px; color: #B45309; display: block; margin-bottom: 4px;">${visitTip4.title}</strong>
          <p style="font-size: 12px; color: #475569; margin: 0; line-height: 1.5;">${visitTip4.desc}</p>
        </div>
      </div>
    </section>
  `;
}

// ========================================================
// 子ども向け学校詳細：交通手段完全除外 ＆ 具体的深掘りエンジン
// ========================================================

/**
 * 子ども向け表示から交通手段（駅名、徒歩、バス、電車、通学時間等）を完全に除外するクリーナー
 */
function cleanChildTextWithoutCommute(str) {
  if (!str) return '';
  let s = String(str);
  // 文単位で分割して交通情報を含む文を除去
  const sentences = s.split(/(?<=[。！？\n])/);
  const filtered = sentences.filter(sent => {
    const trimmed = sent.trim();
    if (!trimmed) return false;
    // 交通・アクセスに関する単語が含まれている文を除去
    if (/(?:徒歩|分で登校|通学|スクールバス|直通バス|最寄駅|駅前|駅から|駅より|路線|電車|地下鉄|JR|ターミナル|アクセス|片道|通うのに)/.test(trimmed)) {
      return false;
    }
    return true;
  });
  let result = filtered.join('').trim();
  if (!result) {
    result = '緑豊かで落ち着いた環境の中で、仲間と笑顔で学校生活をスタートできるよ！';
  }
  return result;
}

/**
 * 主要校の特色授業・体験リッチデータベース
 * （具体的でワクワクする活動内容・面白さPoint・身につく力を定義）
 */
const CHILD_SPECIAL_CLASSES_DATABASE = {
  sch_shibushibu: [
    {
      badge: "📚 探究論文・自調自考",
      title: "自調自考論文（じちょうじこう ろんぶん）",
      activity: "キミの大好きな疑問や興味（『なぜアニメの曲は耳に残るのか？』『深海生物の光る仕組み』など）を自由に1つ決めて、本を読んだりアンケートや実験を行って、大学の研究者のような本格論文（1万字以上）を1年かけて書き上げる名物授業だよ！",
      points: [
        "教科書の枠を超えて、自分の『知りたい！』をとことん探究できる面白さ！",
        "最後はポスターやスライドを使って学年みんなの前で堂々と研究発表！"
      ],
      power: "自分で問いを見つけて深く考え抜く探究力 ＆ 論文作成力"
    },
    {
      badge: "🌍 英語ディベート・模擬国連",
      title: "少人数インターナショナル英語プロジェクト",
      activity: "ネイティブの先生と一緒に、世界各国の代表になりきって地球温暖化や貧困問題について英語で熱く議論！帰国生の仲間とも英語で自然に語り合い、英語がどんどん口から飛び出すようになるよ。",
      points: [
        "勉強としてではなく『自分の意見を世界に伝える道具』として英語を使える！",
        "模擬国連大会やスピーチコンテストなど、ワクワクする挑戦の場がたくさん！"
      ],
      power: "世界中の人と堂々と英語で議論できる国際コミュニケーション力"
    }
  ],
  sch_shibaura: [
    {
      badge: "💻 つくる学び・3Dファブラボ",
      title: "ものづくり探究 ＆ 3Dファブラボ工房",
      activity: "プロ仕様の3Dプリンタやレーザー加工機がずらりと並ぶ工房で、パソコンで立体CAD設計したオリジナルロボットや仕掛け工作を自分の手で作り出す超本格的な授業だよ！芝浦工業大学の研究室とも連携！",
      points: [
        "頭の中でひらめいたアイデアが、目の前で本物の形になる感動！",
        "失敗しても何回でも設計を工夫して、より強い・速いマシンへと進化させる楽しさ！"
      ],
      power: "アイデアをゼロから形にするエンジニアリング力 ＆ 創造力"
    },
    {
      badge: "🔬 ロボット工学・プログラミング",
      title: "自律走行ロボット制作 ＆ プログラミング演習",
      activity: "センサーやマイコンを自分で配線して組み立て、光や音・障害物を感知して自律して動くロボットカーをプログラミング！最後は自作ロボットで迷路脱出やタイムアタック競技会を開催！",
      points: [
        "自分の書いたプログラム通りにマシンがキュッと動いた瞬間の爽快感！",
        "仲間とチームを組んで『もっと滑らかに曲がるには？』を作戦会議！"
      ],
      power: "仕組みを解き明かす論理的思考力 ＆ プログラミング力"
    }
  ],
  sch_hiroo: [
    {
      badge: "🔬 医進・先端サイエンス",
      title: "医進・サイエンス研究プロジェクト",
      activity: "一人1台の本物の高倍率顕微鏡やPCR遺伝子増幅装置を使い、最先端の生物・化学の謎に挑む研究活動！大学の医学部や研究機関の先生から直接アドバイスを受けながら実験を進めるよ。",
      points: [
        "学校にいながら大学レベルの本格的な実験室で研究者気分を味わえる！",
        "生徒が国内外の学会や科学オリンピックで堂々と研究を発表！"
      ],
      power: "仮説を立てて実験で確かめる本物の科学的探究力"
    },
    {
      badge: "🌍 国際学級・イマージョン",
      title: "アカデミック・イングリッシュ ＆ プレゼンテーション",
      activity: "理科や社会を英語で学ぶイマージョン授業！全編英語でスライドを作成し、自分の研究テーマやアイデアを世界に向けて発信するプレゼンテーション大会を定期的に開催するよ。",
      points: [
        "英語を『勉強する』のではなく、ワクワクする知識を英語で吸収できる！",
        "海外の生徒とオンラインでつながり、リアルタイムに共同プロジェクトを実施！"
      ],
      power: "国際舞台で堂々と自分を表現できるグローバル発信力"
    }
  ],
  sch_kaisei: [
    {
      badge: "🔬 実験重視の理科教育",
      title: "物理・化学・生物・地学の4専門理科実験",
      activity: "教科書を読むだけでは終わらせない！物理・化学・生物・地学それぞれに独立した実験室があり、先生手作りの実験プリントを使って毎週のように手を真っ黒にして本格実験に打ち込むよ。",
      points: [
        "『教科書にこう書いてあるけど、本当かな？』を自分の手と目で直接確かめられる！",
        "実験が終わった後、仲間と結果を見せ合って『なぜ差が出たのか？』を白熱議論！"
      ],
      power: "現象の本質を鋭く見抜く科学的観察力 ＆ 論理的思考力"
    },
    {
      badge: "📚 対話型・教養深化",
      title: "知の扉を開く教養対話ゼミ（国語・社会）",
      activity: "古典文学や近現代の哲学、歴史的な大事件を題材に、『もし自分がその立場ならどう判断したか？』を深く掘り下げる対話型授業。先生の深い問いかけに教室全体が熱気で包まれるよ。",
      points: [
        "仲間の意表を突く鋭い意見に『なるほど！』と刺激を受ける毎日！",
        "答えがひとつじゃない問いについて、とことん考える面白さ！"
      ],
      power: "多角的な視野で物事を捉える深い教養 ＆ 批判的思考力"
    }
  ],
  sch_azabu: [
    {
      badge: "🎨 教養総合・学問の自由",
      title: "教養総合講義・学問の自由探究ゼミ",
      activity: "教科書の範囲を大きく飛び越え、先生それぞれの専門研究（天文学・近代文学・社会哲学など）を深く学ぶ、大学のゼミのような授業！自分が最も惹かれたテーマを選んで受講できるよ。",
      points: [
        "決まったカリキュラムを押し付けられるのではなく、自分の知的好奇心をトコトン追求！",
        "先生と生徒が対等に知的なディスカッションを繰り広げる自由な空気！"
      ],
      power: "常識にとらわれず、自分の頭でゼロから考える独創力"
    },
    {
      badge: "🔬 自由研究・自作実験",
      title: "生徒自身がテーマを決める自由実験・観察",
      activity: "生徒が『これを調べてみたい！』と提案した実験を、理科の先生が全力でバックアップ。身の回りの不思議から先端科学まで、自分たちの手で実験手順を組んで検証するよ。",
      points: [
        "教科書の手順通りにやるだけの退屈な実験はゼロ！",
        "失敗しても『なぜ失敗したか』を突き止めるプロセスが最高に楽しい！"
      ],
      power: "未知の課題に立ち向かう旺盛なチャレンジ精神 ＆ 探究力"
    }
  ],
  sch_oin: [
    {
      badge: "🔬 4専門実験室・精密科学",
      title: "4つの専用実験室で行うハイレベル理科実験",
      activity: "物理室・化学室・生物室・地学室の充実した専門設備をフル活用！顕微鏡での細胞観察や薬品を使った沈殿実験、天体観測など、少人数で一人ひとりが確実に実験器具に触れて学ぶよ。",
      points: [
        "実験器具の扱い方を一から丁寧に学び、実験のプロ並みの正確な手技が身につく！",
        "自然界の精緻な法則や美しい反応に直接触れて、知の感動が味わえる！"
      ],
      power: "細やかな観察力 ＆ 緻密にデータを分析する科学的思考力"
    },
    {
      badge: "📖 豊かな情操・自立心",
      title: "自由研究・読書教育 ＆ 伝統の礼法",
      activity: "膨大な蔵書を誇る図書室での調べ学習や、相手を敬う美しい立ち振る舞いを学ぶ礼法の時間。学力だけでなく、凛とした品格と自立した女性としての芯の強さを育むよ。",
      points: [
        "読みたい本が必ず見つかる知の宝庫で、好きな作家や学問に没頭できる！",
        "美しい所作や思いやりの心を、一生モノの財産として体得！"
      ],
      power: "豊かな感性と自分を律する強い意志 ＆ 教養"
    }
  ],
  sch_jg: [
    {
      badge: "📚 自主自律・課題研究",
      title: "一人ひとりの『問い』を深める自由研究ゼミ",
      activity: "制服も細かい校則もない自由な校風の中で、自分の関心あるテーマを1年間じっくり調査・研究！レポートにまとめ、仲間とお互いの研究成果をリスペクトし合いながら発表するよ。",
      points: [
        "誰かに決められたことではなく、自分の『好き』を胸を張って追究できる！",
        "友達のユニークな視点や深い研究に刺激を受け、自分の世界がどんどん広がる！"
      ],
      power: "自分の軸を持って主体的に行動する自立心 ＆ 探究力"
    },
    {
      badge: "🌍 対話型・円卓ディスカッション",
      title: "自分の言葉で語り合う対話型授業",
      activity: "先生の話を静かに聞くだけでなく、教室全体が輪になって現代社会のテーマや文学について自分の言葉で意見を述べ合う授業。どんな意見も大切に受け止められる温かい環境だよ。",
      points: [
        "違う意見を持つ友達とも、笑顔で本音を交わし合える心地よさ！",
        "話すことで自分の頭の中がクリアに整理されていく爽快感！"
      ],
      power: "多様な個性を認め合い、合意を形づくる対話力"
    }
  ],
  sch_mita: [
    {
      badge: "💻 MSTサイエンス・先端IT",
      title: "MST（数学・科学・テクノロジー）探究プロジェクト",
      activity: "一人1台のハイスペックPCを活用し、ビッグデータ解析やシミュレーションを行って実社会の課題を解決する参加型授業！未来の社会を豊かにするイノベーションアイデアを創り出すよ。",
      points: [
        "最新のITツールやAI技術を使いこなし、社会のリアルな問題に挑める！",
        "クラスメイトとチームを組んで、新しいアプリや仕組みを企画発表！"
      ],
      power: "テクノロジーを武器に新しい価値を生み出す創造力"
    },
    {
      badge: "🌍 国際理解・英語ディベート",
      title: "オールイングリッシュ・インターナショナル対話",
      activity: "ネイティブ教員が担任や副担任を務め、日常会話から授業まで英語が自然に飛び交う環境！世界のニュースや文化の違いについて、英語で堂々と自分の考えをディベートするよ。",
      points: [
        "間違えても大丈夫！先生たちがフレンドリーに発言を応援してくれる！",
        "いつの間にか英語で夢を見るくらい、自然な英語感覚が身につく！"
      ],
      power: "世界中どこへ行っても物怖じしない国際度胸 ＆ 英語力"
    }
  ],
  sch_sakaehigashi: [
    {
      badge: "🔬 ALアクティブラーニング",
      title: "全員参加型のアクティブ・ラーニング探究授業",
      activity: "正解がひとつではない問題に、グループで知恵を寄せ合って仮説を立て、調べて発表する参加型授業！教室中が活気と笑顔であふれ、仲間と協力して難問をクリアしていくよ。",
      points: [
        "一方的に聞くだけの授業はなし！みんなでワイワイ意見を出し合える！",
        "先生が個別にしっかりヒントをくれて、疑問がスカッと解消する！"
      ],
      power: "チームで協力して最高の結果を導き出す協働力"
    },
    {
      badge: "🌿 フィールドワーク・自然観察",
      title: "体験重視の理科フィールドワーク ＆ 実験ゼミ",
      activity: "校外の自然豊かなフィールドへ出かけて動植物や地層を調べたり、最新設備を使って科学実験をたっぷり体験！教科書で見た現象を、五感を使って直接体感する大人気プログラム！",
      points: [
        "教室を飛び出して、本物の自然や生き物と触れ合えるワクワク！",
        "自分の手で採取したサンプルを実験室でじっくり分析する面白さ！"
      ],
      power: "現場に足を運んで事実を確かめる行動力 ＆ 科学的センス"
    }
  ],
  sch_shibumaku: [
    {
      badge: "📚 自調自考論文・探究ゼミ",
      title: "学際的な問いに挑む自調自考論文プロジェクト",
      activity: "広大なキャンパスで、宇宙工学から医療、現代アートまで、キミが最も熱中できるテーマを自由に選んで本格論文を執筆。国内外の学会や科学コンテストで入賞する生徒も多数！",
      points: [
        "自分の好奇心を極限まで突き詰められる最高の探究環境！",
        "先生や友達から鋭いフィードバックをもらい、研究がどんどん深まる！"
      ],
      power: "一生モノの知的な探究心 ＆ 独自の着眼点を見つける力"
    },
    {
      badge: "🌍 国際理解・模擬国連",
      title: "グローバル・ディスカッション ＆ 模擬国連体験",
      activity: "帰国生も多く集まる環境で、世界中の社会問題について英語と日本語を駆使してディベート！海外の提携校との交換留学やオンライン国際会議も盛んに開催されているよ。",
      points: [
        "世界各国の文化や考え方が教室にいながらリアルに体験できる！",
        "世界基準のディベートスキルが自然と身につく！"
      ],
      power: "多様なバックグラウンドを持つ人々と協働する国際力"
    }
  ]
};

/**
 * 主要校の強み・自慢ポイント（交通情報100%除外）データベース
 */
const CHILD_SCHOOL_STRENGTHS_DATABASE = {
  sch_shibushibu: [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "自分の『好き』をとことん論文にする自調自考教育",
      desc: "誰かに言われて勉強するのではなく、自分で調べ・自分で考える力がぐんぐん育つカリキュラム。大学の研究室並みの本格論文を書き上げられるよ！",
      highlight: "★ 全校生徒が熱中する自分だけの本格研究！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "最新のICT環境と開放的な都市型メディアセンター",
      desc: "膨大な蔵書と電子書籍が揃うメディアセンターや、明るく開放的な自習スペース、快適なアリーナなど、生徒の知的好奇心を刺激する設備が充実！",
      highlight: "★ 快適な自習ブースと充実の図書館！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "生徒がゼロから企画・運営する熱い文化祭『飛翔祭』",
      desc: "企画から広報、当日の運営まで生徒自身の手で創り上げる大人気行事！多彩な学術展示や英語劇、模擬店が所狭しと並び、学校中がお祭り騒ぎ！",
      highlight: "★ 生徒一人ひとりが主役で輝く感動の2日間！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "多様なバックグラウンドを持つ仲間と認め合える自由な校風",
      desc: "帰国生をはじめ様々な個性や夢を持つ生徒が集まるため、『人と違って当たり前』という温かいリスペクトの空気が根付いているよ！",
      highlight: "★ ありのままの自分でいられる安心の居場所！"
    }
  ],
  sch_shibaura: [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "芝浦工業大学と直結！大学レベルの先端理系教育",
      desc: "理科大好きな生徒にとってまさにパラダイス！大学の研究室を訪れて最先端の実験を体験したり、教授から直接アドバイスを受けられる特別な連携講座が満載！",
      highlight: "★ 大学の先端ラボで本物の科学を体験！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "3Dプリンタや工作機械が揃う本格ファブラボ工房",
      desc: "プロの設計現場で使われる3Dプリンタやレーザーカッターを自由に使えるものづくり工房を完備！いつでも自分のアイデアを形にできるよ！",
      highlight: "★ ものづくり好きにはたまらない夢の工房！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "ロボット技術や電子工作で全国を沸かせる活発な部活動",
      desc: "ロボット部や電子工作部、鉄道研究部など、好きな技術をとことん極められるクラブが大活躍！大会での優勝や文化祭展示を目指して仲間と熱中！",
      highlight: "★ 同じ『好き』を持つ一生モノの仲間と出会える！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "探究心と好奇心をみんなが全力で応援してくれる空気",
      desc: "機械やプログラミング、理科の実験に夢中になることを先生も先輩も全力で応援！どんなマニアックな疑問でも笑顔で受け止めてくれるよ！",
      highlight: "★ 好奇心がどんどん認められて伸びる環境！"
    }
  ],
  sch_hiroo: [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "コース制で自分の興味・進路をとことん深められる教育",
      desc: "医進・サイエンスやインターナショナル、本科など、一人ひとりの得意分野を徹底的に伸ばすコース設定。国内外の大学へ進む道が大きく開けているよ！",
      highlight: "★ 自分の『やってみたい！』に直結した学び！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "大学研究室に匹敵する本格実験室＆最先端ICT環境",
      desc: "PCR装置やドラフトチャンバーなどの専門設備を備えたサイエンスラボや、プレゼンテーション専用ホールなど、未来の学びを支える最先端空間！",
      highlight: "★ 最先端の設備で未来の科学者体験！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "英語スピーチや学術発表が飛び交う熱狂の『けやき祭』",
      desc: "文化祭では各コースの研究発表や英語劇、ダンス、音楽ライブなどが大盛況！生徒がタブレットを駆使して洗練された演出を披露するよ！",
      highlight: "★ クリエイティブでかっこいい発表が目白押し！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "常に新しい挑戦を楽しむポジティブで前向きな仲間たち",
      desc: "失敗を恐れずに『まずやってみよう！』と前を向く仲間がたくさん！先生もフレンドリーで、生徒の挑戦を全力で背中を押してくれるよ！",
      highlight: "★ 刺激し合ってどこまでも成長できる仲間！"
    }
  ],
  sch_kaisei: [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "圧倒的な授業レベルと先生オリジナルの深い教材",
      desc: "市販の参考書をはるかに超える奥深い授業とオリジナル教材で、学問の本質を徹底探究！疑問に思ったことは先生と放課後にとことん語り合える！",
      highlight: "★ 学問の本当の面白さに目覚める最高峰の学び！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "新校舎の充実した大図書館・専用理科実験棟・温水プール",
      desc: "美しく機能的な新校舎には、蔵書数万冊の静かな図書室、広々としたカフェテリア、充実した理科実験室が完備され、快適な学校生活をサポート！",
      highlight: "★ 知性と体力を同時に磨ける抜群の環境！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "日本一熱い！先輩から後輩へ受け継がれる伝統の運動会",
      desc: "生徒自らが全運営を行う名物運動会！縦割りの組（チーム）で半年以上かけて作戦を練り、全身全霊で挑む棒倒しや騎馬戦は一生の宝物になるよ！",
      highlight: "★ 涙と歓喜に包まれる固い男の絆！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "互いの卓越した個性を認め合い、一生涯続く熱い友情",
      desc: "数学の天才、歴史の博士、スポーツのエースなど多彩な才能が集まる中で、お互いを心から尊敬し合えるかけがえのない友に出会える！",
      highlight: "★ 人生の宝物になる最高の親友ができる！"
    }
  ],
  sch_azabu: [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "校則なし！自分の『知りたい』をとことん突き詰める自由",
      desc: "細かいルールで縛るのではなく、生徒の良識と自由を最大限に尊重。興味を持った学問やテーマに時間を忘れて没頭できる究極の知の空間！",
      highlight: "★ 自由な環境でこそ開花する本物の知性！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "専門書がぎっしり詰まった図書室＆緑豊かな中庭テラス",
      desc: "大学の図書館のような専門書が並ぶ図書室や、生徒たちが思い思いに議論や読書を楽しむ中庭など、知的な刺激にあふれた居場所がたくさん！",
      highlight: "★ 読みたい本と語り合える空間がいつでもそこに！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "生徒だけで予算管理から企画まで行う伝説の『麻布文化祭』",
      desc: "大人の介入ゼロ！髪をカラフルに染めた生徒たちが情熱を燃やし、圧巻の学術展示やコント、音楽演奏を繰り広げる日本屈指のエネルギッシュな行事！",
      highlight: "★ ゼロから自分たちで創り上げる圧倒的熱量！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "どんなにユニークな個性も『最高におもしろい！』と認められる",
      desc: "どんな変わった趣味やこだわりを持っていても、みんなが温かく面白がって仲間に入れてくれる、包容力と多様性に満ちた最高の校風！",
      highlight: "★ 自分らしく伸び伸びと笑って過ごせる！"
    }
  ],
  sch_oin: [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "理数系にもめっぽう強い！確かな基礎と高度な応用力",
      desc: "医学部や難関大理系にも多数の合格者を輩出するハイレベルな理数教育。小テストや丁寧な添削で、確実な実力を着実に積み上げられる！",
      highlight: "★ 丁寧な指導で確かな自信と学力が身につく！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "天体望遠鏡ドーム・4専門実験室・静謐な学びの空間",
      desc: "屋上には星空を観察できる天体観測ドーム、4つの充実した理科実験室、集中して学問に向き合える清潔で静かな教室環境が整っているよ！",
      highlight: "★ 星空観察から高度な実験まで自由自在！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "緻密でハイレベルな展示が光る『桜蔭文化祭』",
      desc: "各クラブや学年が1年かけて準備した研究発表や作品展示は圧巻の完成度！茶道や箏曲などの日本伝統文化からサイエンスまで魅力たっぷり！",
      highlight: "★ 知的好奇心をくすぐる完成度の高い展示！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "真面目に努力することを誰も笑わず、互いに高め合える親友",
      desc: "勉強にも部活にも真剣に打ち込む仲間同士、お互いを心から尊敬し助け合う温かい絆。思いやりと品格にあふれた一生の友と出会える！",
      highlight: "★ 一緒に高め合える真の友との出会い！"
    }
  ]
};

/**
 * 学校データから特色授業リッチ情報を取得（主要校個別データ＋全国自動展開）
 */
function getChildSpecialClassesDetailed(school) {
  if (!school) return [];
  const id = school.school_id || '';
  if (CHILD_SPECIAL_CLASSES_DATABASE[id]) {
    return CHILD_SPECIAL_CLASSES_DATABASE[id];
  }

  // 個別データがない場合のインテリジェント展開
  const baseClasses = school.special_classes || [];
  const vibe = school.vibe_label || '';
  const atmospheres = school.atmospheres || [];
  const tags = school.tags || [];

  if (baseClasses.length > 0) {
    return baseClasses.map((cls, idx) => {
      let badge = "🔬 探究・体験学習";
      let power = "自ら考えて答えを見つける課題解決力";
      const t = cls.title || '';
      const d = cls.desc || '';

      if (/理科|実験|科学|サイエンス|宇宙|医学/.test(t + d)) {
        badge = "🔬 本格科学実験・サイエンス探究";
        power = "仮説を立てて検証する科学的探究力";
      } else if (/英語|国際|グローバル|外国|ディベート/.test(t + d)) {
        badge = "🌍 生きた英語・国際プロジェクト";
        power = "世界中の人と堂々と意思を通わせる国際コミュニケーション力";
      } else if (/プログラミング|PC|情報|ロボット|ICT|ものづくり/.test(t + d)) {
        badge = "💻 最先端IT・ものづくり演習";
        power = "アイデアをデジタルで形にする創造力 ＆ 論理的思考力";
      } else if (/論文|読書|国語|研究|探究|自調/.test(t + d)) {
        badge = "📚 自分だけの問いを深める探究ゼミ";
        power = "深く調べ抜いて自分の言葉でまとめる思考・表現力";
      } else if (/自然|スキー|フィールド|野外|キャンプ/.test(t + d)) {
        badge = "🌿 大自然フィールドワーク＆体験学習";
        power = "五感を使って本物を観察し、困難を乗り越えるたくましさ";
      }

      // クリーニングした解説文
      const cleanedDesc = cleanChildTextWithoutCommute(d);

      return {
        badge: badge,
        title: t,
        activity: `${cleanedDesc}。教科書を読むだけでなく、実際に仲間と調べたり手を動かしたりして、発見と驚きがいっぱいの体験ができるよ！`,
        points: [
          "✦ 自分で疑問を見つけて、自分の手で確かめるワクワク感！",
          "✦ 仲間と一緒に知恵を出し合い、新しい発見にたどり着く達成感！"
        ],
        power: power
      };
    });
  }

  // special_classes すら空の場合のデフォルト生成
  return [
    {
      badge: "🔬 探究・体験型プロジェクト学習",
      title: "知的好奇心を刺激する探究ゼミ",
      activity: "興味のあるテーマについて、仲間と仮説を立てて調べたり、実験・観察を通して新しい発見をする体験型授業！教科書の枠を超えた本物の学びに挑戦できるよ。",
      points: [
        "✦ 答えを教わるのではなく、自分の頭で『なぜ？』を解き明かす面白さ！",
        "✦ 最後にスライドやポスターを使って仲間と成果を共有！"
      ],
      power: "物事の本質を自ら見つけ出す探究力 ＆ 発表力"
    },
    {
      badge: "🌍 表現力・コミュニケーション演習",
      title: "対話と発表で磨くプレゼンテーション",
      activity: "自分の考えを分かりやすくまとめ、クラスの前で堂々と発表する授業。先生や仲間からの温かいフィードバックで、伝える自信がどんどん湧いてくるよ。",
      points: [
        "✦ 友達のユニークな発表を聞いて、新しい考え方に出会える！",
        "✦ 自分の意見にみんなが拍手してくれた瞬間の大きな達成感！"
      ],
      power: "自信を持って堂々と自分の想いを伝える表現力"
    }
  ];
}

/**
 * 学校データから強み・自慢ポイント4大カードを取得（交通情報100%除外）
 */
function getChildStrengthsDetailed(school) {
  if (!school) return [];
  const id = school.school_id || '';
  if (CHILD_SCHOOL_STRENGTHS_DATABASE[id]) {
    return CHILD_SCHOOL_STRENGTHS_DATABASE[id];
  }

  // 交通情報を除外した既存強みの抽出
  const rawStrengths = (school.school_strengths || []).map(s => cleanChildTextWithoutCommute(s)).filter(Boolean);
  const learnStrength = rawStrengths[0] || '知的好奇心をとことん伸ばす充実した授業ときめ細かな指導！';
  const facilityStrength = rawStrengths[1] || '放課後も仲間と集中できる自習室や充実した実験室・図書室を完備！';
  const eventStrength = rawStrengths[2] || '生徒が主体となって盛り上げる文化祭や体育祭、多彩なクラブ活動！';

  return [
    {
      icon: "🧪",
      cat: "学び・探究の自慢",
      badgeColor: "#DBEAFE",
      textColor: "#1E40AF",
      title: "トコトン好きなことを深められる探究型カリキュラム",
      desc: `${learnStrength} 教科書の知識を覚えるだけでなく、実験や探究を通して『自分で考える楽しさ』を毎日実感できるよ！`,
      highlight: "★ 疑問をどこまでも追求できる深い学び！"
    },
    {
      icon: "🏛",
      cat: "施設・設備の自慢",
      badgeColor: "#DCFCE7",
      textColor: "#166534",
      title: "毎日ワクワク！好奇心を刺激する特別な空間と設備",
      desc: `${facilityStrength} 専門の理科室や豊富な蔵書を誇る図書室、広々とした運動設備など、学校中がワクワクの宝庫！`,
      highlight: "★ 放課後もずっと居たくなる快適な空間！"
    },
    {
      icon: "🔥",
      cat: "行事・部活の熱気",
      badgeColor: "#FEE2E2",
      textColor: "#991B1B",
      title: "生徒が主役！一生の思い出になる熱狂のイベント＆クラブ",
      desc: `${eventStrength} 文化祭や行事は生徒自身が企画運営！初心者から全国大会を目指す部活まで、思いきり打ち込めるよ！`,
      highlight: "★ 仲間と本気で感動を分かち合える！"
    },
    {
      icon: "🤝",
      cat: "仲間・校風の魅力",
      badgeColor: "#FEF3C7",
      textColor: "#92400E",
      title: "お互いの『好き』を認め合える温かく自由な校風",
      desc: "先生が生徒一人ひとりの挑戦を親身に応援し、友達同士もお互いの個性をリスペクト。ありのままの自分で楽しく過ごせる居場所だよ！",
      highlight: "★ 安心して自分らしくいられる温かい仲間！"
    }
  ];
}

/**
 * 子ども向け学校概要（どんな学校？）情報生成
 */
function getChildSchoolOverview(school) {
  if (!school) return {};
  const name = school.name || '';
  const catchphrase = school.catchphrase || '個性を伸ばし、未来へ羽ばたく中高一貫校';
  const vibe = school.vibe_label || '自由・活発';

  // モットーの抽出
  let motto = "自分の『やってみたい！』を大切にする";
  if (name.includes("渋谷教育")) motto = "自調自考（自分で調べ、自分で考える）";
  else if (name.includes("芝浦")) motto = "ものづくり探究 ＆ 創造性の育成";
  else if (name.includes("広尾")) motto = "未来のサイエンス ＆ グローバル共生";
  else if (name.includes("開成")) motto = "質実剛健 ＆ 開拓精神";
  else if (name.includes("麻布")) motto = "自由闊達 ＆ 自主自律";
  else if (name.includes("桜蔭")) motto = "勤勉と礼節 ＆ 豊かな教養";
  else if (name.includes("女子学院")) motto = "自由と責任 ＆ 自己の確立";
  else if (name.includes("三田国際")) motto = "知的好奇心の開拓 ＆ 相互通行型授業";
  else if (name.includes("栄東")) motto = "今日学べ（アクティブな学びと挑戦）";
  else if (name.includes("灘")) motto = "力を尽くして自らを鍛える";
  else if (name.includes("北嶺")) motto = "めざすなら高い嶺（大自然と知性の調和）";
  else if (catchphrase) motto = catchphrase.slice(0, 36);

  // 学校での生き生きとした生活風景（交通の話は完全除外）
  let overviewDesc = "";
  if (school.life_simulation) {
    overviewDesc = cleanChildTextWithoutCommute(school.life_simulation);
  }
  if (!overviewDesc || overviewDesc.length < 20) {
    overviewDesc = "午前中は疑問をとことん深める探究授業や仲間とのグループワークに熱中。午後は本格的な実験や創作に取り組み、放課後は部活動や広い自習室で仲間と笑顔いっぱいの時間を過ごします。";
  }

  // 3つのスタイルバッジ
  let vibeStyle = "のびのび自由な探究スタイル";
  if (vibe.includes("理数")) vibeStyle = "理数・実験に夢中になれるスタイル";
  else if (vibe.includes("国際")) vibeStyle = "世界とつながるグローバルスタイル";
  else if (vibe.includes("文武")) vibeStyle = "勉強もスポーツも全力の文武両道スタイル";
  else if (vibe.includes("伝統")) vibeStyle = "歴史と落ち着きのあるアカデミックスタイル";

  const peersStyle = "自分の『好き』を持った個性豊かな仲間たち";
  const teacherStyle = "質問に優しくとことん付き合ってくれる先生たち";

  // こんなキミにぴったり
  let fitReason = school.recommend_phrase ? cleanChildTextWithoutCommute(school.recommend_phrase).replace(/^★\s*/, '') : '';
  if (!fitReason) {
    fitReason = "知的好奇心が旺盛で、新しい発見や友達とのワクワクする挑戦が大好きなキミにぴったりだよ！";
  }

  return {
    motto,
    overviewDesc,
    vibeStyle,
    peersStyle,
    teacherStyle,
    fitReason
  };
}

/**
 * 子ども画面専用の学校詳細HTML生成関数
 * （画像2枚目＆4枚目準拠：文字が大きく、ひとめで強みがわかるやさしいビジュアルUI）
 */
function generateChildSchoolDetailHtml(school) {
  const overview = getChildSchoolOverview(school);
  const specialClasses = getChildSpecialClassesDetailed(school);
  const strengths = getChildStrengthsDetailed(school);
  const events = school.events || [];
  const genderText = school.gender_type === 'girls' ? '女子校' : school.gender_type === 'boys' ? '男子校' : '共学';
  const categoryText = school.category === 'private' ? '私立' : school.category === 'public' ? '公立' : '国立';

  // 子ども向けに短くわかりやすい3つの特徴行を生成
  const easyPoints = [
    {
      icon: 'flask_pink',
      title: specialClasses[0] ? specialClasses[0].title : 'ワクワクする実験や体験の授業',
      sub: strengths[0] ? strengths[0].highlight.replace(/^★\s*/, '') : '自分の手で確かめながら楽しく学べるよ！'
    },
    {
      icon: 'friends_blue',
      title: overview.vibeStyle || 'いろんな友だちと楽しく学べる',
      sub: strengths[3] ? strengths[3].highlight.replace(/^★\s*/, '') : '先生や先輩がやさしく応援してくれるよ！'
    },
    {
      icon: 'laptop',
      title: strengths[1] ? strengths[1].title : 'きれいな図書室や実験室がいっぱい',
      sub: strengths[2] ? strengths[2].highlight.replace(/^★\s*/, '') : '部活や行事もみんなで盛り上がれるよ！'
    }
  ];

  return `
    <!-- 画像2枚目準拠：メイン詳細ヒーローカード -->
    <div class="child-detail-hero-sheet">
      <!-- 大きな校舎ビジュアルバナー -->
      ${renderChildCampusVisualBanner(school, '195px', { showFloatingHeart: false })}

      <!-- ふりがな ＆ 大きな学校名 ＆ 私立/共学バッジ -->
      <div class="child-detail-title-area">
        <span class="child-detail-ruby">${school.name_ruby || ''}</span>
        <h1 class="child-detail-school-name" id="schoolDetailModalTitle">${school.name}</h1>
        <div class="child-card-pastel-pills">
          <span class="pastel-pill-category">${categoryText}</span>
          <span class="pastel-pill-gender">${genderText}</span>
        </div>
      </div>

      <!-- ✦ この学校のすごいところ（3列の大きなイラストタイル） -->
      ${renderChildThreeStrengthsBoxHtml(school)}

      <!-- 学校をくわしくみる（公式HPまたは詳細セクションへ） -->
      ${school.official_url ? `
        <a href="${school.official_url}" target="_blank" rel="noopener noreferrer" class="btn-child-navy-detail detail-main-cta" style="text-decoration:none; margin-top: 18px;">
          <span>学校をくわしくみる</span>
          <span class="arrow-ne">↗</span>
        </a>
      ` : `
        <button type="button" class="btn-child-navy-detail detail-main-cta" style="margin-top: 18px;" onclick="document.getElementById('childEasyPointsSection')?.scrollIntoView({behavior:'smooth'})">
          <span>学校をくわしくみる</span>
          <span class="arrow-ne">↓</span>
        </button>
      `}
    </div>

    <!-- 子ども向けに文字を大きく・短く整理したおすすめポイント -->
    <section class="child-detail-easy-section" id="childEasyPointsSection">
      <div class="child-ai-section-head" style="margin-bottom: 12px;">
        <span class="child-ai-advisor-pill">POINT</span>
        <h3 class="child-clean-section-title" style="margin: 6px 0 0;">どんなことができる学校？</h3>
      </div>

      <div class="child-ai-advisor-card">
        <div class="child-ai-points-stack">
          ${easyPoints.map(pt => `
            <div class="child-ai-point-row-card">
              <div class="child-ai-point-icon">${getChildVisualIconSvg(pt.icon, 40)}</div>
              <div style="flex:1;">
                <div class="child-ai-point-text">${pt.title}</div>
                <div class="child-ai-point-sub">${pt.sub}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 見学・イベント情報（大きなボタンで予約メモ） -->
    <section class="child-detail-easy-section">
      <h3 class="child-clean-section-title" style="margin-bottom: 12px;">📅 学校を見にいってみよう！</h3>
      <div class="child-friendly-events-list">
        ${events.length > 0 ? events.map(ev => `
          <div class="child-friendly-event-card">
            <div class="child-friendly-event-meta">
              <span class="pastel-pill-category">${ev.type}</span>
              <strong class="child-friendly-event-date">${ev.date}</strong>
            </div>
            <h4 class="child-friendly-event-title">${ev.title}</h4>
            <button type="button" class="btn-child-find-like-pill" style="width:100%; justify-content:center; margin-top:10px; background:#FEF3C7;" onclick="addEventToVisitSchedule('${school.school_id}', '${ev.id}', this)">
              <span class="star-icon-gold">★</span>
              <span>行ってみる（メモする）</span>
            </button>
          </div>
        `).join('') : `
          <div class="child-friendly-message-card">
            <p class="child-friendly-msg-text" style="margin:0;">イベントの予定は学校のホームページを見てみてね！</p>
          </div>
        `}
      </div>
    </section>
  `;
}

/**
 * 保護者画面専用の学校詳細ボディHTML生成関数
 */
function generateParentSchoolDetailBodyHtml(school, commuteMinutes, isCommuteAny, commuteLimit, userAddr, userStn, tuitionMan, firstYearEst, genderText, categoryLabel, univPathLabel, religionLabel, events) {
  return `
    <!-- ★保護者専用1：ご家庭の希望条件との適合診断（マッチング分析） -->
    <section class="modal-section-card parent-condition-match-section" style="border: 2px solid #93C5FD; background: #F8FAFC;">
      <div class="modal-section-title-wrap">
        <span class="section-star" style="color: #2563EB;">✦</span>
        <h3 class="modal-section-title" style="color: #1E3A8A;">おうちの方の希望条件との適合診断</h3>
      </div>
      <p class="section-sub-tip" style="color: #475569;">保護者アンケートで設定された条件と、この学校の条件適合度です。</p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; margin-top: 10px;">
        <div style="background: #fff; border: 1px solid #CBD5E1; border-radius: 8px; padding: 10px 12px;">
          <div style="font-size: 11px; color: #64748B; font-weight: 700;">⏱ 通学所要時間（片道目安）</div>
          <div style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 2px 0;">片道 約${commuteMinutes}分</div>
          <div style="font-size: 11px; color: #15803D; font-weight: 600;">
            ${isCommuteAny ? '✓ 通学時間の上限なし（全圏内校）' : (commuteMinutes <= commuteLimit ? `✓ 上限（${commuteLimit}分）以内` : `⚠️ 上限（${commuteLimit}分）を超過`)}
          </div>
          <div style="font-size: 11px; color: #64748B; margin-top: 2px;">自宅・最寄駅：${userAddr}${userStn}</div>
        </div>

        <div style="background: #fff; border: 1px solid #CBD5E1; border-radius: 8px; padding: 10px 12px;">
          <div style="font-size: 11px; color: #64748B; font-weight: 700;">💰 年間学費 ＆ 初年度目安</div>
          <div style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 2px 0;">年間 約${tuitionMan}万円</div>
          <div style="font-size: 11px; color: #15803D; font-weight: 600;">初年度総額目安：約${firstYearEst}万円前後</div>
          <div style="font-size: 11px; color: #64748B; margin-top: 2px;">（授業料・施設設備費・入学金等概算）</div>
        </div>

        <div style="background: #fff; border: 1px solid #CBD5E1; border-radius: 8px; padding: 10px 12px;">
          <div style="font-size: 11px; color: #64748B; font-weight: 700;">🏫 学校形態 ＆ 種別</div>
          <div style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 2px 0;">${genderText} ・ ${categoryLabel}</div>
          <div style="font-size: 11px; color: #2563EB; font-weight: 600;">偏差値目安：${school.deviation_score || '情報収集中'}</div>
        </div>

        <div style="background: #fff; border: 1px solid #CBD5E1; border-radius: 8px; padding: 10px 12px;">
          <div style="font-size: 11px; color: #64748B; font-weight: 700;">🎓 進路傾向 ＆ 宗教教育</div>
          <div style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 2px 0;">${univPathLabel}</div>
          <div style="font-size: 11px; color: #475569;">宗教方針：${religionLabel}</div>
        </div>
      </div>
    </section>

    <!-- 1. 見学・イベント情報（オープンキャンパス・説明会・文化祭） -->
    <section class="modal-section-card events-section">
      <div class="modal-section-title-wrap">
        <span class="section-star">✦</span>
        <h3 class="modal-section-title">開催予定のイベント・見学情報</h3>
      </div>
      <p class="section-sub-tip">説明会や公開行事への参加計画にお役立てください。</p>
      <div class="modal-events-list">
        ${events.map(ev => `
          <div class="modal-event-item-card">
            <div class="m-event-top-row">
              <span class="m-event-type-badge">${ev.type}</span>
              <strong class="m-event-date">${ev.date}</strong>
            </div>
            <h4 class="m-event-title">${ev.title}</h4>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- 2. 特色カリキュラム -->
    <section class="modal-section-card special-class-section">
      <div class="modal-section-title-wrap">
        <span class="section-star">✦</span>
        <h3 class="modal-section-title">特色授業・公式カリキュラム</h3>
      </div>
      <div class="special-classes-grid">
        ${(school.special_classes || []).map((cls, idx) => `
          <div class="special-class-card">
            <div class="class-num-badge">特色授業 ${idx + 1}</div>
            <h4 class="class-title">${cls.title}</h4>
            <p class="class-desc">${cls.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- 3. 学校の強み・自慢ポイント -->
    <section class="modal-section-card strengths-section">
      <div class="modal-section-title-wrap">
        <span class="section-star">✦</span>
        <h3 class="modal-section-title">学校公式の強み・アピールポイント</h3>
      </div>
      <ul class="school-strengths-list">
        ${(school.school_strengths || []).map(st => `
          <li class="strength-item">
            <span class="strength-check-icon">✦</span>
            <span class="strength-text">${st}</span>
          </li>
        `).join('')}
      </ul>
    </section>

    <!-- 4. 保護者向け総合レポート -->
    <section class="modal-section-card summary-commentary-section">
      <div class="modal-section-title-wrap">
        <span class="section-star">✦</span>
        <h3 class="modal-section-title">保護者向け総合レポート（教育・進路・費用）</h3>
      </div>
      <div class="modal-summary-box parent-theme">
        <p class="modal-summary-p">${school.parent_summary}</p>
        <div class="parent-extra-data-row" style="margin-top: 12px; padding-top: 10px; border-top: 1px dashed #CBD5E1; display:flex; gap:16px; font-size:13px; flex-wrap:wrap;">
          <span>偏差値: <strong>${school.deviation_score}</strong></span>
          <span>年間学費: <strong>約${Math.round(school.tuition / 10000)}万円</strong></span>
          <span>合格実績: <strong>${school.recent_passed_records}</strong></span>
        </div>
      </div>
    </section>

    ${generateParentSchoolAnalysisHtml(school)}
  `;
}

// ==========================================
// 学校詳細画面（背景に他画面を表示しない独立した専用画面への切り替え）
// ==========================================
function openSchoolDetailScreen(schoolId, options = {}) {
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (!school) return;

  // 足跡を記録：「学校の詳細画面を確認した」（モード復元時は重複記録しない）
  if (!options.skipFootprint) {
    recordFamilyFootprint('view_school', school.name, { school_id: school.school_id });
  }

  // 直前の画面とスクロール位置を記憶（戻るボタンで使用）
  if (currentRole !== 'school-detail') {
    previousRoleBeforeDetail = currentRole || (currentUserMode === 'child' ? 'child' : 'home');
    previousScrollBeforeDetail = window.scrollY || (document.documentElement ? document.documentElement.scrollTop : 0) || 0;
  }
  currentDetailSchoolId = schoolId;
  currentRole = 'school-detail';

  // 現在のモード自身の画面状態のみ更新（他のモードには連動させない）
  if (currentUserMode && modeScreenState[currentUserMode]) {
    modeScreenState[currentUserMode].role = 'school-detail';
    modeScreenState[currentUserMode].detailSchoolId = schoolId;
    modeScreenState[currentUserMode].prevRoleBeforeDetail = previousRoleBeforeDetail;
  }

  const isChild = currentUserMode === 'child';
  const heartActive = school.is_favorite ? 'active' : '';
  const genderText = school.gender_type === 'girls' ? '女子校' : school.gender_type === 'boys' ? '男子校' : '共学';
  const events = school.events || [];
  const mapRouteUrl = getGoogleMapsTransitUrl(school);

  // 保護者の条件データとの照合用情報
  const pCond = AppSchema.parent_profile.conditions || {};
  const isCommuteAny = (pCond.commute_time_max === 0 || AppSchema.parent_profile.commute_time === 0);
  const commuteLimit = isCommuteAny ? 0 : (pCond.commute_time_max !== undefined ? pCond.commute_time_max : (AppSchema.parent_profile.commute_time !== undefined ? AppSchema.parent_profile.commute_time : 60));
  const userAddr = (AppSchema.parent_profile.address || "ご自宅").trim();
  const rawStation = (AppSchema.parent_profile.station || "").trim();
  const cleanStation = rawStation.replace(/駅+$/, '');
  const userStn = cleanStation ? `（${cleanStation}駅）` : '';
  const categoryLabel = school.category === 'private' ? '私立中高一貫校' : (school.category === 'public' ? '公立中高一貫校' : '国立大学附属中');
  const religionLabel = school.religion === 'none' ? '無宗教' : (school.religion === 'christian' ? 'キリスト教系' : '仏教系');
  const univPathLabel = school.university_path === 'attached' ? '大学附属系（のびのび探究）' : '進学校系（難関大進学指導）';
  const tuitionMan = Math.round(school.tuition / 10000);
  const firstYearEst = tuitionMan + 28; // 入学金等の初年度概算
  const commuteMinutes = school.calculated_commute_time || school.commute_time || 30;

  // 上部固定ヘッダーのお気に入りボタン状態を同期
  const btnTopFav = document.getElementById('btnDetailFavTop');
  const btnTopFavLabel = document.getElementById('btnDetailFavTopLabel');
  if (btnTopFav) {
    btnTopFav.classList.toggle('active', !!school.is_favorite);
  }
  if (btnTopFavLabel) {
    btnTopFavLabel.textContent = school.is_favorite ? 'いいね中' : 'いいね';
  }

  let detailHtml = '';
  if (isChild) {
    detailHtml = `
      ${generateChildSchoolDetailHtml(school)}
      <div style="margin-top: 24px; text-align: center;">
        <button type="button" class="btn-child-navy-detail" onclick="goBackFromSchoolDetail()">
          <span>← もどる</span>
        </button>
      </div>
    `;
  } else {
    detailHtml = `
      <!-- 学校写真プレースホルダー（枠のみ表示） -->
      ${renderSchoolPhotoPlaceholder(school, '200px')}

      <!-- 学校ヘッダー情報カード -->
      <div class="card-surface" style="margin-top: 14px; padding: 18px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
          <div style="flex:1;">
            <span style="font-size:12px; color:#64748B; font-weight:700; display:block;">${school.name_ruby || ''}</span>
            <h1 id="schoolDetailModalTitle" style="margin: 4px 0 10px; font-size:24px; font-weight:800; color:var(--text-main); line-height:1.3;">${school.name}</h1>
            
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin: 8px 0 12px;">
              <span style="font-size:12px; background:#F8FAFC; color:#334155; border:1px solid #CBD5E1; padding:4px 10px; border-radius:8px; font-weight:700;">
                📍 所在地：${school.prefecture} ${school.district || ''}（最寄：${school.station_name}駅）
              </span>
              <span style="font-size:12px; background:#FEF3C7; color:#B45309; border:1px solid #FDE68A; padding:4px 10px; border-radius:8px; font-weight:700;">
                ${genderText}
              </span>
              <span style="font-size:12px; background:#F1F5F9; color:#475569; border:1px solid #E2E8F0; padding:4px 10px; border-radius:8px; font-weight:700;">
                ${school.category === 'private' ? '私立' : school.category === 'public' ? '公立一貫' : '国立附属'}
              </span>
              ${school.vibe_label ? `
                <span style="font-size:12px; background:#EFF6FF; color:#1D4ED8; border:1px solid #BFDBFE; padding:4px 10px; border-radius:8px; font-weight:700;">
                  ✦ ${school.vibe_label}
                </span>
              ` : ''}
            </div>
          </div>

          <button type="button" class="btn-modal-favorite ${heartActive}" onclick="toggleDetailFavFromTop(this)" style="flex-shrink:0;">
            ${getHeartSvg(school.is_favorite)}
            <span class="btn-fav-txt">${school.is_favorite ? 'いいね中' : 'いいね'}</span>
          </button>
        </div>

        <!-- アクションボタン群（公式HP ＆ Googleマップ通学経路表示） -->
        <div style="margin-top: 10px; padding-top: 12px; border-top: 1px dashed #E2E8F0; display:flex; flex-wrap:wrap; gap:10px;">
          ${school.official_url ? `
            <a href="${school.official_url}" target="_blank" rel="noopener noreferrer" class="btn-official-detail-link" style="display:inline-flex; align-items:center; gap:6px; background:#EEF4FF; color:var(--koko-blue-main); border:2px solid var(--koko-blue-main); border-radius:20px; padding:8px 16px; font-size:13px; font-weight:800; text-decoration:none; box-shadow:2px 2px 0px var(--koko-blue-main);">
              🌐 公式ホームページを見る（外部サイト） ↗
            </a>
          ` : ''}
          <a href="${mapRouteUrl}" target="_blank" rel="noopener noreferrer" onclick="handleMapLinkClick(event, '${mapRouteUrl}')" class="btn-map-transit-link" style="display:inline-flex; align-items:center; gap:6px; background:#F0FDF4; color:#15803D; border:2px solid #86EFAC; border-radius:20px; padding:8px 16px; font-size:13px; font-weight:800; text-decoration:none; box-shadow:2px 2px 0px var(--koko-blue-main);">
            🗺️ Googleマップで通学ルートを見る（公共交通機関） ↗
          </a>
        </div>
      </div>

      <!-- 保護者向け詳細ボディ -->
      <div class="modal-school-sections-container" style="margin-top: 16px;">
        ${generateParentSchoolDetailBodyHtml(school, commuteMinutes, isCommuteAny, commuteLimit, userAddr, userStn, tuitionMan, firstYearEst, genderText, categoryLabel, univPathLabel, religionLabel, events)}
      </div>

      <!-- 画面下部の一覧に戻るボタン -->
      <div style="margin-top: 28px; text-align: center;">
        <button type="button" class="btn-solid-parent full-width" onclick="goBackFromSchoolDetail()" style="display:flex; align-items:center; justify-content:center; gap:8px; font-size:15px; padding:14px;">
          <span>← 一覧にもどる</span>
        </button>
      </div>
    `;
  }

  // モーダルオーバーレイは非表示
  const modalOverlay = document.getElementById('schoolDetailModalOverlay');
  if (modalOverlay) {
    modalOverlay.style.display = 'none';
  }
  document.body.style.overflow = '';

  // 専用画面コンテナ（#schoolDetailScreenContent）にコンテンツを設定
  const screenContentContainer = document.getElementById('schoolDetailScreenContent');
  if (screenContentContainer) {
    screenContentContainer.innerHTML = detailHtml;
  }

  // 画面全体を「学校詳細専用画面（roleSchoolDetailView）」に切り替え
  switchAppView('school-detail');
}

// 互換エイリアス
const openSchoolDetailModal = openSchoolDetailScreen;

function goBackFromSchoolDetail() {
  const targetRole = (currentUserMode && modeScreenState[currentUserMode] && modeScreenState[currentUserMode].prevRoleBeforeDetail)
    ? modeScreenState[currentUserMode].prevRoleBeforeDetail
    : (previousRoleBeforeDetail || 'home');
  currentDetailSchoolId = null;
  if (currentUserMode && modeScreenState[currentUserMode]) {
    modeScreenState[currentUserMode].role = targetRole;
    modeScreenState[currentUserMode].detailSchoolId = null;
  }
  switchAppView(targetRole);
  // スクロール位置の復帰
  setTimeout(() => {
    window.scrollTo({ top: previousScrollBeforeDetail, behavior: 'auto' });
  }, 10);
}

function closeSchoolDetailModal() {
  const overlay = document.getElementById('schoolDetailModalOverlay');
  if (overlay && overlay.style.display !== 'none') {
    overlay.style.display = 'none';
  }
  goBackFromSchoolDetail();
}

function closeSchoolDetailModalOnBackdrop(e) {
  if (e && e.target && e.target.id === 'schoolDetailModalOverlay') {
    closeSchoolDetailModal();
  }
}

function toggleDetailFavFromTop(btnEl) {
  if (!currentDetailSchoolId) return;
  if (currentUserMode === 'child') {
    openZukanTagSelectModal(currentDetailSchoolId);
    return;
  }
  const school = SCHOOL_DATABASE.find(s => s.school_id === currentDetailSchoolId);
  if (!school) return;

  school.is_favorite = !school.is_favorite;
  if (school.is_favorite) {
    const entries = ensureZukanEntries();
    if (!entries.some(e => e.school_id === school.school_id) && entries.length < 6) {
      entries.push({
        school_id: school.school_id,
        tag: getSchoolZukanTheme(school).defaultTag,
        stamps: [],
        added_at: new Date().toISOString()
      });
    }
  } else {
    AppSchema.school_zukan = (AppSchema.school_zukan || []).filter(e => e.school_id !== school.school_id);
  }
  renderChildSchoolZukan();
  saveAppStateToLocalStorage();

  // 上部ボタンの表示更新
  const btnTopFav = document.getElementById('btnDetailFavTop');
  const btnTopFavModal = document.getElementById('btnDetailFavTopModal');
  const btnTopFavLabel = document.getElementById('btnDetailFavTopLabel');
  [btnTopFav, btnTopFavModal].forEach(b => {
    if (b) {
      if (school.is_favorite) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    }
  });
  if (btnTopFavLabel) {
    btnTopFavLabel.textContent = school.is_favorite ? 'いいね中' : 'いいね';
  }

  // 画面内のいいねボタンも更新
  document.querySelectorAll('.btn-modal-favorite').forEach(b => {
    b.innerHTML = `${getHeartSvg(school.is_favorite)} <span class="btn-fav-txt">${school.is_favorite ? 'いいね中' : 'いいね'}</span>`;
    if (school.is_favorite) b.classList.add('active');
    else b.classList.remove('active');
  });

  // 他画面のリストも同期更新
  renderSchoolSearchList();
  renderMypageFavorites();
  if (currentUserMode === 'parent') renderParentHomeDashboard();
  else renderHomeRecommendedSchools();
}

function toggleModalFavorite(schoolId, btnEl) {
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (school) {
    school.is_favorite = !school.is_favorite;
    btnEl.innerHTML = `${getHeartSvg(school.is_favorite)} <span class="btn-fav-txt">${school.is_favorite ? 'いいね中' : 'いいね'}</span>`;
    if (school.is_favorite) {
      btnEl.classList.add('active');
      recordFamilyFootprint('favorite_school', school.name, { school_id: school.school_id });
    } else {
      btnEl.classList.remove('active');
    }
    saveAppStateToLocalStorage();
    // 背景画面の各リストも同期
    renderSchoolSearchList();
    renderMypageFavorites();
    if (currentUserMode === 'parent') renderParentHomeDashboard();
    else renderHomeRecommendedSchools();
  }
}

// マイページからの比較画面遷移
let lastViewBeforeCompare = 'mypage';

function goToCompareFromMypage(schoolId) {
  if (currentUserMode === 'child') return;
  lastViewBeforeCompare = 'mypage';
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (!school) return;

  // いいね一覧から比較相手を探す（自身以外でいいねされているもの、なければデフォルト他校）
  const otherFav = SCHOOL_DATABASE.find(s => s.is_favorite && s.school_id !== schoolId);
  let otherId = otherFav ? otherFav.school_id : (schoolId === 'sch_shibushibu' ? 'sch_hiroo' : 'sch_shibushibu');

  renderCompareTable(schoolId, otherId);
  switchAppView('compare');
}

function returnFromCompareView() {
  switchAppView(lastViewBeforeCompare || 'mypage');
}

// 比較テーブル描画
function renderCompareTable(id1 = "sch_shibushibu", id2 = "sch_hiroo") {
  const s1 = SCHOOL_DATABASE.find(s => s.school_id === id1) || SCHOOL_DATABASE[1];
  const s2 = SCHOOL_DATABASE.find(s => s.school_id === id2) || SCHOOL_DATABASE[0];

  const name1El = document.getElementById('cmpSchoolName1');
  const name2El = document.getElementById('cmpSchoolName2');
  if (name1El) name1El.textContent = s1.name;
  if (name2El) name2El.textContent = s2.name;

  const isChild = currentUserMode === 'child';
  const devRowHeader = document.querySelector('.koko-compare-table tr:nth-child(1) th');
  const tuiRowHeader = document.querySelector('.koko-compare-table tr:nth-child(2) th');

  const dev1 = document.getElementById('cmpDev1');
  const dev2 = document.getElementById('cmpDev2');
  if (dev1) dev1.textContent = isChild ? `★ ${s1.match_rate_child || 95}%` : s1.deviation_score;
  if (dev2) dev2.textContent = isChild ? `★ ${s2.match_rate_child || 98}%` : s2.deviation_score;
  if (devRowHeader) devRowHeader.textContent = isChild ? "ぴったり度" : "偏差値";

  const tui1 = document.getElementById('cmpTuition1');
  const tui2 = document.getElementById('cmpTuition2');
  if (tui1) tui1.textContent = isChild ? "自然豊か・施設充実" : `約${Math.round(s1.tuition / 10000)}万円`;
  if (tui2) tui2.textContent = isChild ? "自然豊か・施設充実" : `約${Math.round(s2.tuition / 10000)}万円`;
  if (tuiRowHeader) tuiRowHeader.textContent = isChild ? "施設・特色" : "年間学費";

  const time1 = document.getElementById('cmpTime1');
  const time2 = document.getElementById('cmpTime2');
  if (time1) time1.textContent = `約${s1.commute_time}分`;
  if (time2) time2.textContent = `約${s2.commute_time}分`;

  const vibe1 = document.getElementById('cmpVibe1');
  const vibe2 = document.getElementById('cmpVibe2');
  if (vibe1) vibe1.textContent = s1.vibe_label || "のびのび";
  if (vibe2) vibe2.textContent = s2.vibe_label || "しっかり";

  const club1 = document.getElementById('cmpClub1');
  const club2 = document.getElementById('cmpClub2');
  if (club1) club1.textContent = s1.club_label || "充実";
  if (club2) club2.textContent = s2.club_label || "盛ん";

  const rec1 = document.getElementById('cmpRecord1');
  const rec2 = document.getElementById('cmpRecord2');
  if (rec1) rec1.textContent = s1.record_label || "◎";
  if (rec2) rec2.textContent = s2.record_label || "◎";
}

function openCompareDetailModal() {
  switchAppView('parent');
  switchParentSubTab('dashboard');
}

function syncChildQuestionChoices() {
  const profile = AppSchema.child_profile || {};
  const curGender = profile.gender || "";
  if (curGender) {
    selectChildGender(curGender);
  } else {
    const btnBoy = document.getElementById('btnChildGenderBoy');
    const btnGirl = document.getElementById('btnChildGenderGirl');
    const labelBoy = document.getElementById('labelChildGenderBoy');
    const labelGirl = document.getElementById('labelChildGenderGirl');
    if (btnBoy && btnGirl) {
      btnBoy.classList.remove('selected');
      btnBoy.style.border = '2px solid #CBD5E1';
      btnBoy.style.background = '#FFFFFF';
      if (labelBoy) labelBoy.style.color = '#475569';
      btnGirl.classList.remove('selected');
      btnGirl.style.border = '2px solid #CBD5E1';
      btnGirl.style.background = '#FFFFFF';
      if (labelGirl) labelGirl.style.color = '#475569';
    }
  }

  const map = {
    '#cSlide2': profile.moment,
    '#cSlide3': profile.lifestyle,
    '#cSlide4': profile.study,
    '#cSlide5': profile.facility,
    '#cSlide6': profile.relation
  };
  Object.entries(map).forEach(([slideSelector, tag]) => {
    const slide = document.querySelector(slideSelector);
    if (!slide) return;
    slide.querySelectorAll('.moment-choice-btn').forEach(btn => {
      if (btn.getAttribute('data-tag') === tag) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  });

  if (profile.free_comments) {
    const el1 = document.getElementById('childFreeComment_step1');
    const eq1 = document.getElementById('childFreeComment_q1');
    const eq2 = document.getElementById('childFreeComment_q2');
    const eq3 = document.getElementById('childFreeComment_q3');
    const eq4 = document.getElementById('childFreeComment_q4');
    const eq5 = document.getElementById('childFreeComment_q5');
    if (el1 && !el1.value) el1.value = profile.free_comments.step1 || '';
    if (eq1 && !eq1.value) eq1.value = profile.free_comments.q1 || '';
    if (eq2 && !eq2.value) eq2.value = profile.free_comments.q2 || '';
    if (eq3 && !eq3.value) eq3.value = profile.free_comments.q3 || '';
    if (eq4 && !eq4.value) eq4.value = profile.free_comments.q4 || '';
    if (eq5 && !eq5.value) eq5.value = profile.free_comments.q5 || '';
  }
}

function switchParentSubTab(tab) {
  document.querySelectorAll('.p-sub-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.p-sub-view').forEach(view => view.classList.remove('active'));

  if (tab === 'input') {
    const btn = document.getElementById('btnParentTabInput');
    if (btn) btn.classList.add('active');
    const view = document.getElementById('parentSubInputView');
    if (view) view.classList.add('active');
  } else if (tab === 'dashboard') {
    const btn = document.getElementById('btnParentTabDashboard');
    if (btn) btn.classList.add('active');
    const view = document.getElementById('parentSubDashboardView');
    if (view) view.classList.add('active');
    renderParentDashboard();
  }
}

// ==========================================
// 5. 【保護者モード】1問1画面 シュッとスライド進行（全10問）
// ==========================================
const PARENT_SLIDE_TITLES = [
  "保護者様のお名前・アイコン設定",
  "ご自宅の住所と最寄り駅",
  "通学時間の上限",
  "許容する通学手段",
  "年間学費の上限",
  "希望する学校形態",
  "希望する学校種別",
  "宗教教育のご希望",
  "希望する進学傾向",
  "求める校風・教育方針",
  "絶対に譲れない条件の選定",
  "子ども用URL発行完了"
];

function updateParentProgressIndicator(step) {
  parentCurrentStep = step;
  const indicatorText = document.getElementById('parentProgressStepText');
  const subTitleText = document.getElementById('parentProgressSubTitle');
  const fillBar = document.getElementById('parentProgressBarFill');

  if (step === 1) {
    if (indicatorText) indicatorText.textContent = "アカウント登録";
    if (subTitleText) subTitleText.textContent = PARENT_SLIDE_TITLES[0];
    if (fillBar) fillBar.style.width = "8%";
  } else if (step >= 2 && step <= 10) {
    if (indicatorText) indicatorText.textContent = `条件設定 ${step - 1} / 9`;
    if (subTitleText) subTitleText.textContent = PARENT_SLIDE_TITLES[step - 1];
    if (fillBar) fillBar.style.width = `${(step / 11) * 100}%`;
  } else if (step === 11) {
    if (indicatorText) indicatorText.textContent = "フェーズ 2";
    if (subTitleText) subTitleText.textContent = "絶対に譲れない条件の確定";
    if (fillBar) fillBar.style.width = "95%";
  } else {
    if (indicatorText) indicatorText.textContent = "完了";
    if (subTitleText) subTitleText.textContent = "子ども用URL発行完了";
    if (fillBar) fillBar.style.width = "100%";
  }
}

function handleAddressStationInput() {
  const addrInput = document.getElementById('pInputAddress');
  const stnInput = document.getElementById('pInputStation');
  if (addrInput && addrInput.value !== undefined) {
    AppSchema.parent_profile.address = addrInput.value.trim();
  }
  if (stnInput && stnInput.value !== undefined) {
    AppSchema.parent_profile.station = stnInput.value.trim();
  }
  saveAppStateToLocalStorage();
}

function nextParentSlide(targetStep) {
  // 質問1：保護者のお名前・アイコン保存
  if (parentCurrentStep === 1) {
    const nameInput = document.getElementById('pInputParentName');
    const rawVal = nameInput ? nameInput.value.trim() : "";
    if (rawVal) {
      AppSchema.parent_name = rawVal.endsWith("さん") ? rawVal : `${rawVal}さん`;
    } else {
      AppSchema.parent_name = "保護者さま";
    }
    AppSchema.parent_avatar = selectedParentRegAvatar || AppSchema.parent_avatar || "👤";
    renderMypageProfileHeader();
    saveAppStateToLocalStorage();
  }

  // 質問2：住所（市区町村）＆ 最寄り駅保存
  if (parentCurrentStep === 2) {
    const addrInput = document.getElementById('pInputAddress');
    const stnInput = document.getElementById('pInputStation');
    if (addrInput && addrInput.value.trim()) {
      AppSchema.parent_profile.address = addrInput.value.trim();
    }
    if (stnInput && stnInput.value.trim()) {
      AppSchema.parent_profile.station = stnInput.value.trim();
    }
    saveAppStateToLocalStorage();
  }

  const currentEl = getParentSlideEl(parentCurrentStep);
  const nextEl = getParentSlideEl(targetStep);

  performSlideTransition(currentEl, nextEl, 'next', () => {
    updateParentProgressIndicator(targetStep);
  });
}

function prevParentSlide(targetStep) {
  const currentEl = getParentSlideEl(parentCurrentStep);
  const prevEl = getParentSlideEl(targetStep);

  performSlideTransition(currentEl, prevEl, 'prev', () => {
    updateParentProgressIndicator(targetStep);
  });
}

function getParentSlideEl(step) {
  if (step >= 1 && step <= 10) return document.getElementById(`pSlide${step}`);
  if (step === 11) return document.getElementById('pSlidePhase2');
  if (step === 12) return document.getElementById('pSlideUrlToken');
  return null;
}

// ==========================================
// 設問で「こだわらない」に設定された項目を絶対に譲れない条件（足切り）から自動除外する同期関数
// ==========================================
function cleanIncompatibleStrictFilters() {
  const prof = AppSchema.parent_profile;
  if (!prof || !Array.isArray(prof.strict_filters)) return;
  const cond = prof.conditions || {};

  // 1. 通学時間：0 または未設定なら除外
  if (!cond.commute_time_max || cond.commute_time_max === 0 || prof.commute_time === 0) {
    prof.strict_filters = prof.strict_filters.filter(k => k !== 'commute_time_max' && k !== 'commute_time');
  }

  // 2. 学費：0（上限なし）または未設定なら除外
  if (!cond.tuition_max || cond.tuition_max === 0 || prof.tuition_cap === 0) {
    prof.strict_filters = prof.strict_filters.filter(k => k !== 'tuition_max' && k !== 'tuition');
  }

  // 3. 学校形態：any または未設定なら除外
  if (!cond.school_gender_type || cond.school_gender_type === 'any' || prof.gender_type === 'any') {
    prof.strict_filters = prof.strict_filters.filter(k => k !== 'school_gender_type' && k !== 'gender_type');
  }

  // 4. 学校種別：any 含む、または空なら除外
  const cat = cond.school_category || prof.school_categories || [];
  if (!cat || cat.length === 0 || cat.includes('any')) {
    prof.strict_filters = prof.strict_filters.filter(k => k !== 'school_category');
  }

  // 5. 宗教教育：any または未設定なら除外
  if (!cond.religion_policy || cond.religion_policy === 'any' || prof.religious_pref === 'any') {
    prof.strict_filters = prof.strict_filters.filter(k => k !== 'religion_policy' && k !== 'religion');
  }

  // 6. 進学傾向：any または未設定なら除外
  if (!cond.university_path || cond.university_path === 'any' || prof.university_path === 'any') {
    prof.strict_filters = prof.strict_filters.filter(k => k !== 'university_path' && k !== 'univ_path');
  }
}

// 通学時間スライダー更新
function updateCommuteSlider(val) {
  const intVal = parseInt(val, 10);
  AppSchema.parent_profile.conditions.commute_time_max = intVal;
  AppSchema.parent_profile.commute_time = intVal;

  const displayEl = document.getElementById('valCommuteDisplay');
  if (displayEl) displayEl.textContent = `${val}分`;
  const noteEl = document.getElementById('commuteDisplayNote');
  if (noteEl) noteEl.textContent = "片道の上限時間";

  const btnAny = document.getElementById('btnCommuteAny');
  if (btnAny) btnAny.classList.remove('active');

  const slider = document.getElementById('pInputCommute');
  if (slider) slider.disabled = false;

  cleanIncompatibleStrictFilters();
  saveAppStateToLocalStorage();
}

// 通学時間に「こだわらない（上限なし）」トグル
function toggleCommuteAny() {
  const btn = document.getElementById('btnCommuteAny');
  const slider = document.getElementById('pInputCommute');
  const display = document.getElementById('valCommuteDisplay');
  const note = document.getElementById('commuteDisplayNote');

  const isCurrentlyAny = (AppSchema.parent_profile.conditions.commute_time_max === 0 || AppSchema.parent_profile.commute_time === 0);

  if (isCurrentlyAny) {
    // 解除してスライダーの値（デフォルト60）に戻す
    const fallbackVal = (slider && slider.value) ? parseInt(slider.value, 10) : 60;
    AppSchema.parent_profile.conditions.commute_time_max = fallbackVal;
    AppSchema.parent_profile.commute_time = fallbackVal;
    if (btn) btn.classList.remove('active');
    if (slider) slider.disabled = false;
    if (display) display.textContent = `${fallbackVal}分`;
    if (note) note.textContent = "片道の上限時間";
  } else {
    // こだわらない（上限なし）に設定
    AppSchema.parent_profile.conditions.commute_time_max = 0;
    AppSchema.parent_profile.commute_time = 0;
    if (btn) btn.classList.add('active');
    if (slider) slider.disabled = true;
    if (display) display.textContent = "こだわらない";
    if (note) note.textContent = "上限時間なし（全校対象）";

    cleanIncompatibleStrictFilters();
  }

  saveAppStateToLocalStorage();
}

// 通学手段チェックボックスの連動
function handleTransportCheckboxChange(checkboxEl) {
  const labelEl = checkboxEl.closest('.big-tile-checkbox');
  if (checkboxEl.checked) {
    if (labelEl) labelEl.classList.add('active');
  } else {
    if (labelEl) labelEl.classList.remove('active');
  }
  const transChecks = document.querySelectorAll('input[name="transport"]:checked');
  AppSchema.parent_profile.conditions.transportation = Array.from(transChecks).map(c => c.value);
  cleanIncompatibleStrictFilters();
  saveAppStateToLocalStorage();
}

// 学校種別チェックボックスの連動（「こだわらない」対応）
function handleCategoryCheckboxChange(checkboxEl) {
  const isAny = checkboxEl.value === 'any';
  const group = document.getElementById('groupCategory');

  if (isAny && checkboxEl.checked) {
    // 「こだわらない」がチェックされたら他のチェックを全解除
    if (group) {
      group.querySelectorAll('input[type="checkbox"]').forEach(chk => {
        if (chk.value !== 'any') {
          chk.checked = false;
          const p = chk.closest('.big-tile-checkbox');
          if (p) p.classList.remove('active');
        }
      });
    }
    const parentLabel = checkboxEl.closest('.big-tile-checkbox');
    if (parentLabel) parentLabel.classList.add('active');
  } else if (!isAny && checkboxEl.checked) {
    // 私立/公立/国立のいずれかがチェックされたら「こだわらない」を解除
    if (group) {
      const anyChk = group.querySelector('input[value="any"]');
      if (anyChk) {
        anyChk.checked = false;
        const p = anyChk.closest('.big-tile-checkbox');
        if (p) p.classList.remove('active');
      }
    }
    const parentLabel = checkboxEl.closest('.big-tile-checkbox');
    if (parentLabel) parentLabel.classList.add('active');
  } else {
    const parentLabel = checkboxEl.closest('.big-tile-checkbox');
    if (parentLabel) parentLabel.classList.remove('active');
  }

  const catChecks = document.querySelectorAll('input[name="category"]:checked');
  let selected = Array.from(catChecks).map(c => c.value);
  if (selected.length === 0) {
    const anyChk = group ? group.querySelector('input[value="any"]') : null;
    if (anyChk) {
      anyChk.checked = true;
      const p = anyChk.closest('.big-tile-checkbox');
      if (p) p.classList.add('active');
    }
    selected = ['any'];
  }
  AppSchema.parent_profile.conditions.school_category = selected;
  AppSchema.parent_profile.school_categories = selected;

  cleanIncompatibleStrictFilters();
  saveAppStateToLocalStorage();
}

// 単一選択チェックボックス共通ハンドラー（学費、学校形態、宗教、進学傾向）
function handleSingleCheckboxSelect(type, value, inputEl) {
  const container = inputEl.closest('.big-tiles-group');
  if (container) {
    container.querySelectorAll('.big-tile-checkbox').forEach(lbl => {
      lbl.classList.remove('active');
      const inp = lbl.querySelector('input');
      if (inp) inp.checked = false;
    });
  }
  inputEl.checked = true;
  const parentLabel = inputEl.closest('.big-tile-checkbox');
  if (parentLabel) parentLabel.classList.add('active');

  const cond = AppSchema.parent_profile.conditions;
  if (type === 'tuition') {
    cond.tuition_max = Number(value) * 10000;
    AppSchema.parent_profile.tuition_cap = Number(value);
  } else if (type === 'gender') {
    cond.school_gender_type = value;
    AppSchema.parent_profile.gender_type = value;
  } else if (type === 'religion') {
    cond.religion_policy = value;
    AppSchema.parent_profile.religious_pref = value;
  } else if (type === 'univpath') {
    cond.university_path = value;
    AppSchema.parent_profile.university_path = value;
  }

  cleanIncompatibleStrictFilters();
  saveAppStateToLocalStorage();
}

// 互換性ラッパー
function selectTuitionWithoutAdvance(amount, btnEl) {
  handleSingleCheckboxSelect('tuition', amount, btnEl.querySelector('input') || btnEl);
}
function selectGenderWithoutAdvance(gender, btnEl) {
  handleSingleCheckboxSelect('gender', gender, btnEl.querySelector('input') || btnEl);
}
function selectReligionWithoutAdvance(religion, btnEl) {
  handleSingleCheckboxSelect('religion', religion, btnEl.querySelector('input') || btnEl);
}
function selectUnivPathWithoutAdvance(path, btnEl) {
  handleSingleCheckboxSelect('univpath', path, btnEl.querySelector('input') || btnEl);
}

// 質問10：校風選択チェックボタンの連動（最大3つまで選択可能）
function toggleVibeCheckbox(checkboxEl, vibeKey) {
  const currentVibes = AppSchema.parent_profile.conditions.desired_atmospheres;
  const labelEl = checkboxEl.closest('.big-tile-checkbox');

  if (checkboxEl.checked) {
    if (currentVibes.length >= 3) {
      alert("校風は最大3つまで選択可能です。");
      checkboxEl.checked = false;
      if (labelEl) labelEl.classList.remove('active');
      return;
    }
    if (!currentVibes.includes(vibeKey)) currentVibes.push(vibeKey);
    if (labelEl) labelEl.classList.add('active');
  } else {
    const index = currentVibes.indexOf(vibeKey);
    if (index >= 0) currentVibes.splice(index, 1);
    if (labelEl) labelEl.classList.remove('active');
  }

  const noticeEl = document.getElementById('vibeCountNotice');
  if (noticeEl) {
    noticeEl.textContent = `選択中: ${currentVibes.length} / 3`;
  }
}

// 全質問（設問1〜10）の現在の入力・選択状態をAppSchemaに完全に同期する関数
function syncAllParentWizardInputsToState() {
  const prof = AppSchema.parent_profile;
  if (!prof) return;
  if (!prof.conditions) prof.conditions = {};
  const cond = prof.conditions;

  // 1. お名前
  const nameInput = document.getElementById('pInputParentName');
  if (nameInput && nameInput.value.trim()) {
    const raw = nameInput.value.trim();
    AppSchema.parent_name = raw.endsWith("さん") ? raw : `${raw}さん`;
  }

  // 2. 住所・最寄り駅
  const addrInput = document.getElementById('pInputAddress');
  const stnInput = document.getElementById('pInputStation');
  if (addrInput && addrInput.value !== undefined) prof.address = addrInput.value.trim();
  if (stnInput && stnInput.value !== undefined) prof.station = stnInput.value.trim();

  // 3. 通学時間
  const btnAny = document.getElementById('btnCommuteAny');
  const commuteSlider = document.getElementById('pInputCommute');
  if (btnAny && btnAny.classList.contains('active')) {
    prof.commute_time = 0;
    cond.commute_time_max = 0;
  } else if (commuteSlider && commuteSlider.value) {
    const val = parseInt(commuteSlider.value, 10);
    prof.commute_time = val;
    cond.commute_time_max = val;
  }

  // 4. 通学手段
  const transChecks = document.querySelectorAll('input[name="transport"]:checked');
  if (transChecks.length > 0) {
    const transports = Array.from(transChecks).map(c => c.value);
    prof.transport_methods = transports;
    cond.transportation = transports;
  }

  // 5. 学費上限
  const tuitionCheck = document.querySelector('input[name="tuition_radio"]:checked');
  if (tuitionCheck) {
    const tVal = Number(tuitionCheck.value);
    prof.tuition_cap = tVal;
    cond.tuition_max = tVal * 10000;
  }

  // 6. 学校形態
  const genderCheck = document.querySelector('input[name="gender_radio"]:checked');
  if (genderCheck) {
    prof.gender_type = genderCheck.value;
    cond.school_gender_type = genderCheck.value;
  }

  // 7. 学校種別
  const catChecks = document.querySelectorAll('input[name="category"]:checked');
  if (catChecks.length > 0) {
    const cats = Array.from(catChecks).map(c => c.value);
    prof.school_categories = cats;
    cond.school_category = cats;
  }

  // 8. 宗教教育
  const religionCheck = document.querySelector('input[name="religion_radio"]:checked');
  if (religionCheck) {
    prof.religious_pref = religionCheck.value;
    cond.religion_policy = religionCheck.value;
  }

  // 9. 進学傾向
  const univCheck = document.querySelector('input[name="univpath_radio"]:checked');
  if (univCheck) {
    prof.university_path = univCheck.value;
    cond.university_path = univCheck.value;
  }

  // 10. 求める校風
  if (typeof currentVibes !== 'undefined' && Array.isArray(currentVibes) && currentVibes.length > 0) {
    prof.atmosphere_keywords = [...currentVibes];
    cond.desired_atmospheres = [...currentVibes];
  } else {
    const vibeChecks = document.querySelectorAll('input[name="vibe"]:checked');
    if (vibeChecks.length > 0) {
      const vibes = Array.from(vibeChecks).map(c => c.value);
      prof.atmosphere_keywords = vibes;
      cond.desired_atmospheres = vibes;
    }
  }

  saveAppStateToLocalStorage();
}

// 全質問（質問2〜10の全9問）に対する「絶対に譲れない条件」カード候補を生成する関数
function generateAllStrictFilterCandidates() {
  syncAllParentWizardInputsToState();

  const prof = AppSchema.parent_profile || {};
  const cond = prof.conditions || {};

  const userAddr = prof.address || "東京都";
  const userStation = prof.station || "";
  const locationLabel = userStation ? `${userAddr}（最寄り: ${userStation}駅）` : (userAddr || "ご自宅周辺");

  const commuteTimeVal = cond.commute_time_max !== undefined ? cond.commute_time_max : (prof.commute_time !== undefined ? prof.commute_time : 60);
  const transports = cond.transportation || prof.transport_methods || ['train', 'bicycle', 'walk'];
  const tuitionVal = prof.tuition_cap !== undefined ? prof.tuition_cap : (cond.tuition_max !== undefined ? cond.tuition_max / 10000 : 100);
  const genderVal = prof.gender_type || cond.school_gender_type || 'any';
  const categories = cond.school_category || prof.school_categories || ['private'];
  const religionVal = prof.religious_pref || cond.religion_policy || 'any';
  const univPathVal = prof.university_path || cond.university_path || 'any';
  const vibes = cond.desired_atmospheres || prof.atmosphere_keywords || [];

  const transportMap = { "train": "電車", "bus": "路線バス", "school_bus": "スクールバス", "bicycle": "自転車", "walk": "徒歩" };
  const tuitionMap = { 80: "80万円未満", 100: "100万円未満", 120: "120万円未満", 150: "150万円未満", 0: "上限なし（こだわらない）" };
  const genderMap = { "coed": "共学校のみ", "boys": "男子校のみ", "girls": "女子校のみ", "any": "こだわらない" };
  const categoryMap = { "private": "私立", "public": "公立一貫", "national": "国立附属", "any": "こだわらない" };
  const religionMap = { "none": "無宗教", "christian": "キリスト教系OK", "buddhist": "仏教系OK", "any": "こだわらない" };
  const univPathMap = { "attached": "大学附属系", "prep": "進学校系", "any": "こだわらない" };
  const vibeMap = { "free": "自由・自主性", "stem": "理数探究", "support": "手厚い補習", "global": "グローバル英語", "manners": "情操礼儀", "both": "文武両道" };

  const transText = transports.length > 0 ? transports.map(t => transportMap[t] || t).join('・') : '電車・徒歩等';
  const tuitionText = tuitionMap[tuitionVal] || (tuitionVal === 0 ? '上限なし（こだわらない）' : `${tuitionVal}万円未満`);
  const genderText = genderMap[genderVal] || (genderVal === 'any' ? 'こだわらない（共学・別学問わず）' : genderVal);
  const categoryText = (categories.includes('any') || categories.length === 0)
    ? '全種別対象（こだわらない）'
    : categories.map(c => categoryMap[c] || c).join('・');
  const religionText = religionMap[religionVal] || (religionVal === 'any' ? 'こだわらない（宗教問わず）' : religionVal);
  const univPathText = univPathMap[univPathVal] || (univPathVal === 'any' ? 'こだわらない（進学傾向問わず）' : univPathVal);
  const vibeText = vibes.length > 0 ? vibes.map(v => vibeMap[v] || v).join('・') : '特に指定なし';

  return [
    {
      step: 2,
      key: "location_strict",
      title: "🏠 ご自宅からの通学圏内",
      detail: `自宅・最寄り駅【${locationLabel}】から日常的に通学可能な学校のみを抽出（日常通学困難校を除外）`
    },
    {
      step: 3,
      key: "commute_time_max",
      title: "⏱ 通学時間の上限（厳守）",
      detail: commuteTimeVal === 0
        ? `片道【こだわらない（上限なし）】（全通学圏内校を対象）`
        : `ドア・トゥ・ドアで片道【${commuteTimeVal}分以内】であること（超過校を完全除外）`
    },
    {
      step: 4,
      key: "transportation",
      title: "🚲 許容する通学手段・範囲",
      detail: `自宅からの希望通学手段【${transText}】に合致すること（徒歩・自転車限定等）`
    },
    {
      step: 5,
      key: "tuition_max",
      title: "💰 年間学費の上限",
      detail: tuitionVal === 0
        ? `年間学費【上限なし（こだわらない）】`
        : `年間学費が【${tuitionText}】であること（超過校を除外）`
    },
    {
      step: 6,
      key: "school_gender_type",
      title: "🏫 希望する学校形態",
      detail: `【${genderText}】であること（不一致校を除外）`
    },
    {
      step: 7,
      key: "school_category",
      title: "🏛 希望する学校種別",
      detail: `【${categoryText}】であること（対象外の種別を除外）`
    },
    {
      step: 8,
      key: "religion_policy",
      title: "⛪ 宗教教育のご希望",
      detail: `宗教方針が【${religionText}】であること（方針不一致校を除外）`
    },
    {
      step: 9,
      key: "university_path",
      title: "🎓 希望する進学傾向",
      detail: `進学傾向が【${univPathText}】であること（傾向不一致校を除外）`
    },
    {
      step: 10,
      key: "atmosphere_policy",
      title: "🌿 求める校風・教育方針",
      detail: `求める校風【${vibeText}】の特色を持つ学校であること`
    }
  ];
}

// 質問10からフェーズ2（ハードフィルター選定）へシュッと進む
function goToParentPhase2Slide() {
  syncAllParentWizardInputsToState();
  renderStrictFilterSelectionCards();

  const currentEl = getParentSlideEl(10);
  const nextEl = getParentSlideEl(11);
  performSlideTransition(currentEl, nextEl, 'next', () => {
    updateParentProgressIndicator(11);
  });
}

// マイページからの条件編集時：いつでも途中保存してマイページに戻る共通関数
function saveParentAnswersAndReturnMypage() {
  syncAllParentWizardInputsToState();
  AppSchema.parent_profile.is_completed = true;
  saveAppStateToLocalStorage();
  executeSchoolMatching();

  switchAppView('mypage');
  renderParentConditionsSummary();
  renderMypageProfileHeader();
}

function renderStrictFilterSelectionCards() {
  const container = document.getElementById('strictFilterCardsList');
  if (!container) return;
  container.innerHTML = '';

  const filterCandidates = generateAllStrictFilterCandidates();
  const currentStrict = AppSchema.parent_profile.strict_filters || [];

  filterCandidates.forEach(cand => {
    const isSelected = currentStrict.includes(cand.key) ||
      (cand.key === "commute_time_max" && currentStrict.includes("commute_time")) ||
      (cand.key === "tuition_max" && currentStrict.includes("tuition")) ||
      (cand.key === "school_gender_type" && currentStrict.includes("gender_type")) ||
      (cand.key === "religion_policy" && currentStrict.includes("religion")) ||
      (cand.key === "university_path" && currentStrict.includes("univ_path")) ||
      (cand.key === "atmosphere_policy" && currentStrict.includes("desired_atmospheres"));

    const card = document.createElement('label');
    card.className = `strict-card-item ${isSelected ? 'selected' : ''}`;
    card.style.cursor = 'pointer';

    card.innerHTML = `
      <input type="checkbox" value="${cand.key}" ${isSelected ? 'checked' : ''} onchange="toggleStrictFilter('${cand.key}', this)">
      <div class="strict-card-content">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">
          <span class="badge-phase" style="font-size: 10px; padding: 1px 6px;">質問${cand.step}</span>
          <h4 style="margin: 0;">${cand.title}</h4>
        </div>
        <p>${cand.detail}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleStrictFilter(key, checkboxEl) {
  let list = AppSchema.parent_profile.strict_filters;
  if (!Array.isArray(list)) {
    AppSchema.parent_profile.strict_filters = [];
    list = AppSchema.parent_profile.strict_filters;
  }

  if (checkboxEl.checked) {
    if (!list.includes(key)) list.push(key);
    checkboxEl.closest('.strict-card-item').classList.add('selected');
  } else {
    AppSchema.parent_profile.strict_filters = list.filter(k => k !== key && k !== key.replace('_max', ''));
    checkboxEl.closest('.strict-card-item').classList.remove('selected');
  }
  saveAppStateToLocalStorage();
}

function getChildShareUrl() {
  const base = window.location.href.split('?')[0].split('#')[0];
  return `${base}?mode=child`;
}

function saveAndGenerateChildUrl() {
  AppSchema.parent_profile.is_completed = true;
  saveAppStateToLocalStorage();
  executeSchoolMatching();
  renderQrCode();

  const shareUrl = getChildShareUrl();
  const urlInput = document.getElementById('inputGeneratedUrl');
  if (urlInput) {
    urlInput.value = shareUrl;
  }

  const currentEl = getParentSlideEl(11);
  const nextEl = getParentSlideEl(12);
  performSlideTransition(currentEl, nextEl, 'next', () => {
    updateParentProgressIndicator(12);
  });
}

function openChildUrlInNewTab() {
  const shareUrl = getChildShareUrl();
  window.open(shareUrl, '_blank');
}

function finishParentRegistrationAndGoHome() {
  exitOnboardingMode();
  switchUserMode('parent');
  switchAppView('home');
}

function saveChildPostResultProfile(showFeedback = false) {
  const nickInput = document.getElementById('cInputNickname');
  const nickVal = nickInput ? nickInput.value.trim() : "";
  if (nickVal) {
    AppSchema.child_name = nickVal;
  } else if (!AppSchema.child_name) {
    AppSchema.child_name = "お子さま";
  }
  if (selectedChildRegAvatar) {
    AppSchema.child_avatar = selectedChildRegAvatar;
  }
  saveAppStateToLocalStorage();
  renderMypageProfileHeader();
  if (showFeedback) {
    const btn = document.querySelector('#childPostProfileCard button.btn-outline-child');
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = "✓ 保存したよ！";
      setTimeout(() => { btn.textContent = orig; }, 1600);
    }
  }
}

function finishChildRegistrationAndGoHome() {
  saveChildPostResultProfile(false);
  exitOnboardingMode();
  switchUserMode('child');
  switchAppView('home');
}

// ==========================================
// マイページから直接「絶対に譲れない条件」を編集・解除・即時更新するモーダル制御
// ==========================================
function openStrictFilterEditModal() {
  const modal = document.getElementById('strictFilterEditModal');
  if (!modal) return;

  const container = document.getElementById('strictModalCardsContainer');
  if (container) {
    container.innerHTML = '';
    const candidates = generateAllStrictFilterCandidates();
    const currentStrict = AppSchema.parent_profile.strict_filters || [];

    candidates.forEach(cand => {
      const isChecked = currentStrict.includes(cand.key) ||
        (cand.key === "commute_time_max" && currentStrict.includes("commute_time")) ||
        (cand.key === "tuition_max" && currentStrict.includes("tuition")) ||
        (cand.key === "school_gender_type" && currentStrict.includes("gender_type")) ||
        (cand.key === "religion_policy" && currentStrict.includes("religion")) ||
        (cand.key === "university_path" && currentStrict.includes("univ_path")) ||
        (cand.key === "atmosphere_policy" && currentStrict.includes("desired_atmospheres"));

      const card = document.createElement('label');
      card.className = `strict-card-item ${isChecked ? 'selected' : ''}`;
      card.style.cursor = 'pointer';
      card.innerHTML = `
        <input type="checkbox" value="${cand.key}" ${isChecked ? 'checked' : ''} onchange="this.closest('.strict-card-item').classList.toggle('selected', this.checked)">
        <div class="strict-card-content">
          <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">
            <span class="badge-phase" style="font-size: 10px; padding: 1px 6px;">質問${cand.step}</span>
            <h4 style="margin: 0;">${cand.title}</h4>
          </div>
          <p>${cand.detail}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeStrictFilterEditModal() {
  const modal = document.getElementById('strictFilterEditModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function clearAllStrictFiltersModal() {
  const container = document.getElementById('strictModalCardsContainer');
  if (container) {
    container.querySelectorAll('input[type="checkbox"]').forEach(c => {
      c.checked = false;
      const card = c.closest('.strict-card-item');
      if (card) card.classList.remove('selected');
    });
  }
}

function saveStrictFiltersFromModal() {
  const container = document.getElementById('strictModalCardsContainer');
  const newStrict = [];
  if (container) {
    container.querySelectorAll('input[type="checkbox"]:checked').forEach(c => {
      newStrict.push(c.value);
    });
  }

  AppSchema.parent_profile.strict_filters = newStrict;
  cleanIncompatibleStrictFilters();
  saveAppStateToLocalStorage();
  executeSchoolMatching();

  closeStrictFilterEditModal();
  renderParentConditionsSummary();
}

function renderMypageCompletedAnswers() {
  renderParentConditionsSummary();
}

function renderQrCode() {
  const qrBox = document.getElementById('qrCodeContainer');
  if (!qrBox) return;
  qrBox.innerHTML = `
    <svg width="124" height="124" viewBox="0 0 124 124" fill="#0F172A">
      <rect x="0" y="0" width="36" height="36" fill="none" stroke="#0F172A" stroke-width="6"/>
      <rect x="10" y="10" width="16" height="16" fill="#0F172A"/>
      <rect x="88" y="0" width="36" height="36" fill="none" stroke="#0F172A" stroke-width="6"/>
      <rect x="98" y="10" width="16" height="16" fill="#0F172A"/>
      <rect x="0" y="88" width="36" height="36" fill="none" stroke="#0F172A" stroke-width="6"/>
      <rect x="10" y="98" width="16" height="16" fill="#0F172A"/>
      <rect x="44" y="8" width="10" height="10"/>
      <rect x="64" y="8" width="14" height="10"/>
      <rect x="44" y="26" width="12" height="12"/>
      <rect x="68" y="26" width="10" height="12"/>
      <rect x="8" y="44" width="12" height="12"/>
      <rect x="28" y="44" width="10" height="10"/>
      <rect x="48" y="48" width="28" height="28" fill="#1E3A8A"/>
      <rect x="86" y="46" width="12" height="10"/>
      <rect x="106" y="46" width="10" height="12"/>
      <rect x="8" y="66" width="14" height="12"/>
      <rect x="86" y="66" width="12" height="14"/>
      <rect x="106" y="66" width="10" height="12"/>
      <rect x="44" y="88" width="12" height="12"/>
      <rect x="66" y="88" width="10" height="10"/>
      <rect x="86" y="88" width="28" height="28" fill="#0F172A"/>
    </svg>
  `;
}

function copyChildUrl() {
  const urlInput = document.getElementById('inputGeneratedUrl');
  if (urlInput) {
    if (!urlInput.value) {
      urlInput.value = getChildShareUrl();
    }
    urlInput.select();
    navigator.clipboard.writeText(urlInput.value).then(() => {
      const msg = document.getElementById('copyNoticeMsg');
      if (msg) msg.textContent = "専用URLをクリップボードにコピーしました！";
      setTimeout(() => {
        if (msg) msg.textContent = "";
      }, 3000);
    });
  }
}

function simulateChildLogin() {
  switchUserMode('child');
  startChildOnboarding();
}

// ==========================================
// 6. 【子供モード】1問1タップ・全5問 ゲーム感覚スライド進行
// ==========================================
const CHILD_SLIDE_TITLES = [
  "ニックネームとアイコン",
  "すきなことを見つけよう",
  "一番たのしいとき",
  "休み時間や放課後",
  "ワクワクする授業",
  "学校にあったらうれしい場所",
  "先生や先輩とのこと",
  "はっけんかんりょう！"
];

function updateChildProgressIndicator(step) {
  childCurrentStep = step;
  const stepText = document.getElementById('childProgressStepText');
  const subTitle = document.getElementById('childProgressSubTitle');
  const fillBar = document.getElementById('childProgressBarFill');

  if (!stepText || !subTitle || !fillBar) return;

  if (step >= 3 && step <= 7) {
    const qNum = step - 2; // 1〜5
    const remaining = 6 - qNum; // 5〜1
    stepText.textContent = `あと ${remaining} もん！`;
    subTitle.textContent = `全5もん中 ${qNum}もんめ`;
    fillBar.style.width = `${Math.round((qNum / 5) * 100)}%`;
  } else {
    stepText.textContent = "🎉 はっけんかんりょう！";
    subTitle.textContent = "ぜんぶ クリアしたよ！";
    fillBar.style.width = "100%";
  }
}

function returnFromChildFirstQuestion() {
  if (document.body.classList.contains('onboarding-active') && !isChildConfigured()) {
    exitOnboardingMode();
    showWelcomeView();
  } else {
    exitOnboardingMode();
    switchUserMode('child');
    switchAppView('home');
  }
}

function getChildSlideEl(step) {
  if (step === 0) return document.getElementById('cSlide0');
  if (step >= 1 && step <= 7) return document.getElementById(`cSlide${step}`);
  if (step === 8 || step === 'result') return document.getElementById('cSlideResult');
  return null;
}

function selectChildGender(gender) {
  const chosen = (gender === 'girl') ? 'girl' : 'boy';
  if (!AppSchema.child_profile) {
    AppSchema.child_profile = {};
  }
  AppSchema.child_profile.gender = chosen;

  // アイコンがデフォルトのままなら性別と連動
  if (!AppSchema.child_avatar || AppSchema.child_avatar === "👦" || AppSchema.child_avatar === "👧") {
    selectedChildRegAvatar = (chosen === 'girl') ? '👧' : '👦';
    AppSchema.child_avatar = selectedChildRegAvatar;
    const preview = document.getElementById('childRegAvatarEmoji');
    if (preview) preview.textContent = selectedChildRegAvatar;
    if (typeof renderChildRegAvatarPicker === 'function') {
      renderChildRegAvatarPicker();
    }
  }

  const btnBoy = document.getElementById('btnChildGenderBoy');
  const btnGirl = document.getElementById('btnChildGenderGirl');
  const labelBoy = document.getElementById('labelChildGenderBoy');
  const labelGirl = document.getElementById('labelChildGenderGirl');

  if (btnBoy && btnGirl) {
    if (chosen === 'boy') {
      btnBoy.classList.add('selected');
      btnBoy.style.border = '2px solid var(--koko-blue-main)';
      btnBoy.style.background = '#EFF6FF';
      if (labelBoy) labelBoy.style.color = 'var(--koko-blue-main)';

      btnGirl.classList.remove('selected');
      btnGirl.style.border = '2px solid #CBD5E1';
      btnGirl.style.background = '#FFFFFF';
      if (labelGirl) labelGirl.style.color = '#475569';
    } else {
      btnGirl.classList.add('selected');
      btnGirl.style.border = '2px solid var(--koko-pink)';
      btnGirl.style.background = '#FFF1F2';
      if (labelGirl) labelGirl.style.color = 'var(--koko-pink)';

      btnBoy.classList.remove('selected');
      btnBoy.style.border = '2px solid #CBD5E1';
      btnBoy.style.background = '#FFFFFF';
      if (labelBoy) labelBoy.style.color = '#475569';
    }
  }

  // すでに回答済みの場合は、性別変更に伴いマッチング＆おすすめ校と探す一覧を再計算
  if (AppSchema.child_profile.is_completed) {
    executeSchoolMatching();
    renderChildRecommendedSchools();
    renderHomeInterestAlternativeSchools();
    if (typeof renderSchoolSearchList === 'function') {
      renderSchoolSearchList(currentQuickTag || 'all');
    }
  }

  saveAppStateToLocalStorage();
}

function resetChildQuestionFormIfUncompleted() {
  if (!AppSchema.child_profile || !AppSchema.child_profile.is_completed) {
    AppSchema.child_profile = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA.child_profile));
    AppSchema.child_name = "";

    const nickInput = document.getElementById('cInputNickname');
    if (nickInput) nickInput.value = "";

    const btnBoy = document.getElementById('btnChildGenderBoy');
    const btnGirl = document.getElementById('btnChildGenderGirl');
    const labelBoy = document.getElementById('labelChildGenderBoy');
    const labelGirl = document.getElementById('labelChildGenderGirl');
    if (btnBoy && btnGirl) {
      btnBoy.classList.remove('selected');
      btnBoy.style.border = '2px solid #CBD5E1';
      btnBoy.style.background = '#FFFFFF';
      if (labelBoy) labelBoy.style.color = '#475569';
      btnGirl.classList.remove('selected');
      btnGirl.style.border = '2px solid #CBD5E1';
      btnGirl.style.background = '#FFFFFF';
      if (labelGirl) labelGirl.style.color = '#475569';
    }

    document.querySelectorAll('#momentOptionsGrid .moment-choice-btn, #lifestyleOptionsGrid .moment-choice-btn, #studyOptionsGrid .moment-choice-btn, #facilityOptionsGrid .moment-choice-btn, #relationOptionsGrid .moment-choice-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    ['childFreeComment_step1', 'childFreeComment_q1', 'childFreeComment_q2', 'childFreeComment_q3', 'childFreeComment_q4', 'childFreeComment_q5'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });

    renderInterestSelectionGrid();
  }
}

function nextChildSlide(targetStep) {
  // スライド0（開始画面）から質問1（cSlide2）へ進むとき、未完了なら初期化
  if (childCurrentStep === 0 && targetStep === 2) {
    resetChildQuestionFormIfUncompleted();
  }

  // 質問1（cSlide2）：すきなこと選択チェック
  if (childCurrentStep === 2) {
    if (AppSchema.child_profile.interests.length === 0) {
      alert("すきなことを 1つ以上 えらんでね！");
      return;
    }
  }

  // 自由記述の一時保存
  saveChildFreeComments();

  const currentEl = getChildSlideEl(childCurrentStep);
  const nextEl = getChildSlideEl(targetStep);

  performSlideTransition(currentEl, nextEl, 'next', () => {
    updateChildProgressIndicator(targetStep);
  });
}

function prevChildSlide(targetStep) {
  saveChildFreeComments();

  const currentEl = getChildSlideEl(childCurrentStep);
  const prevEl = getChildSlideEl(targetStep);

  performSlideTransition(currentEl, prevEl, 'prev', () => {
    updateChildProgressIndicator(targetStep);
  });
}

function renderInterestSelectionGrid() {
  const container = document.getElementById('childInterestsGrid');
  if (!container) return;
  container.innerHTML = '';

  const selectedList = AppSchema.child_profile.interests;

  CHILD_INTEREST_OPTIONS.forEach(opt => {
    const isSelected = selectedList.includes(opt.id);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `interest-item-card ${isSelected ? 'selected' : ''}`;
    card.onclick = () => toggleChildInterest(opt.id);

    card.innerHTML = `
      <div class="interest-icon-box">
        ${getSolidIconSvg(opt.icon)}
      </div>
      <div class="interest-label-box">
        <strong>${opt.title}</strong>
        <span>${opt.desc}</span>
      </div>
    `;
    container.appendChild(card);
  });

  const counterEl = document.getElementById('interestSelectCounter');
  if (counterEl) {
    counterEl.textContent = `えらんだ数: ${selectedList.length} / 3`;
  }
}

function toggleChildInterest(id) {
  const list = AppSchema.child_profile.interests;
  const index = list.indexOf(id);

  if (index >= 0) {
    list.splice(index, 1);
  } else {
    if (list.length >= 3) {
      alert("すきなことは最大3つまで選べます。");
      return;
    }
    list.push(id);
  }
  renderInterestSelectionGrid();
}

// 質問選択肢（Q1〜Q5）タップで内部タグを保存（※自動で進まず「次へ進む」ボタンで進む）
function selectQuestionChoice(category, tag, btnEl) {
  AppSchema.child_profile[category] = tag;

  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.moment-choice-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }

  saveChildFreeComments();
  saveAppStateToLocalStorage();
}

let childQuizAdvancing = false;

// 5問の回答から自動的に興味ジャンル（最大3つ）を導出（既存マッチング・AI提案と完全連動）
function deriveInterestsFromFiveAnswers() {
  const prof = AppSchema.child_profile || {};
  const picks = [];
  const add = (id) => {
    if (id && !picks.includes(id) && picks.length < 3) picks.push(id);
  };

  if (prof.study === 'study_hands_on' || prof.facility === 'facility_maker_lab') add('interest_science_space');
  if (prof.study === 'study_inquiry_ict') add('interest_digital_tech');
  if (prof.lifestyle === 'lifestyle_club_active' || prof.facility === 'facility_sports_arena') add('interest_sports_athletics');
  if (prof.facility === 'facility_rich_library' || prof.study === 'study_lecture_expert') add('interest_reading_history');
  if (prof.moment === 'moment_creation') add('interest_crafting_making');
  if (prof.moment === 'moment_discovery') add('interest_puzzle_math');
  if (prof.lifestyle === 'lifestyle_event_driven' || prof.lifestyle === 'lifestyle_relax_social' || prof.facility === 'facility_open_lounge') add('interest_social_events');
  if (prof.moment === 'moment_collaboration') add('interest_social_events');

  const fallback = ['interest_science_space', 'interest_crafting_making', 'interest_social_events'];
  fallback.forEach(add);
  AppSchema.child_profile.interests = picks;
}

// 1問1タップ自動進行（心地よいタップ弾みアニメーション → 0.3秒後に自動で次の質問へ）
function selectChildQuickChoice(category, tag, nextStep, btnEl) {
  if (childQuizAdvancing) return;
  childQuizAdvancing = true;

  if (!AppSchema.child_profile) AppSchema.child_profile = {};
  AppSchema.child_profile[category] = tag;

  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.moment-choice-btn').forEach(b => {
      b.classList.remove('active', 'tap-bounce');
    });
    btnEl.classList.add('active', 'tap-bounce');
  }

  deriveInterestsFromFiveAnswers();
  saveAppStateToLocalStorage();

  setTimeout(() => {
    childQuizAdvancing = false;
    if (nextStep === 'result') {
      finishChildQuestionsAndSlideToResult();
    } else {
      const currentEl = getChildSlideEl(childCurrentStep);
      const nextEl = getChildSlideEl(nextStep);
      performSlideTransition(currentEl, nextEl, 'next', () => {
        updateChildProgressIndicator(nextStep);
      });
    }
  }, 310);
}

// 単色フラット紙吹雪のごほうび演出
function triggerChildConfettiBurst() {
  const layer = document.getElementById('childConfettiLayer');
  if (!layer) return;
  layer.innerHTML = '';
  const colors = ['#EC4899', '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444'];
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${(i * 3.6 + Math.random() * 4) % 98}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDelay = `${(i % 7) * 0.08}s`;
    piece.style.animationDuration = `${1.4 + (i % 4) * 0.25}s`;
    if (i % 3 === 0) piece.style.borderRadius = '50%';
    layer.appendChild(piece);
  }
  const stamp = document.getElementById('childClearStampBanner');
  if (stamp) {
    stamp.classList.remove('stamp-pop-in');
    void stamp.offsetWidth;
    stamp.classList.add('stamp-pop-in');
  }
}

// 互換性のため残す
function selectQuestionChoiceAndAdvance(category, tag, nextTarget, btnEl) {
  selectChildQuickChoice(category, tag, nextTarget, btnEl);
}

function saveChildFreeComments() {
  const s1 = document.getElementById('childFreeComment_step1')?.value.trim() || '';
  const q1 = document.getElementById('childFreeComment_q1')?.value.trim() || '';
  const q2 = document.getElementById('childFreeComment_q2')?.value.trim() || '';
  const q3 = document.getElementById('childFreeComment_q3')?.value.trim() || '';
  const q4 = document.getElementById('childFreeComment_q4')?.value.trim() || '';
  const q5 = document.getElementById('childFreeComment_q5')?.value.trim() || '';

  AppSchema.child_profile.free_comments = {
    step1: s1,
    q1: q1,
    q2: q2,
    q3: q3,
    q4: q4,
    q5: q5
  };
}

// ==========================================
// 完全オリジナル「2択×10問・全8タイプ学校スタイル診断」
// ==========================================
const SCHOOL_STYLE_QUESTIONS = [
  {
    num: 1,
    axis: 1,
    question: '休み時間にやりたいのはどっち？',
    optionA: { emoji: '🔬', bg: '#DBEAFE', text: '実験や工作、読書にむちゅうになる' },
    optionB: { emoji: '⚽', bg: '#FFEDD5', text: 'グラウンドや体育館で思いっきり動く' }
  },
  {
    num: 2,
    axis: 2,
    question: '自由研究をするならどっちがワクワクする？',
    optionA: { emoji: '🧭', bg: '#DBEAFE', text: 'テーマもやり方も、全部じぶんで決める！' },
    optionB: { emoji: '🤝', bg: '#DCFCE7', text: '先生や友だちと相談しながら進める！' }
  },
  {
    num: 3,
    axis: 3,
    question: '毎日すごすなら、どんな学校がいい？',
    optionA: { emoji: '✨', bg: '#FEF3C7', text: '文化祭や体育祭がもりあがる元気な学校' },
    optionB: { emoji: '📚', bg: '#DBEAFE', text: 'きれいな図書室や教室で、おちついてすごせる学校' }
  },
  {
    num: 4,
    axis: 1,
    question: '学校の施設で一番うれしいのはどっち？',
    optionA: { emoji: '💻', bg: '#DBEAFE', text: 'パソコンや実験道具がそろっている理科室' },
    optionB: { emoji: '🏟️', bg: '#FFEDD5', text: '広いグラウンドやプール、体育館' }
  },
  {
    num: 5,
    axis: 2,
    question: '授業のスタイルはどっちが好き？',
    optionA: { emoji: '💡', bg: '#FEF3C7', text: '「なんでだろう？」とじぶんで調べて発表する授業' },
    optionB: { emoji: '📝', bg: '#DCFCE7', text: '先生がわかりやすく教えてくれて、しっかり身につく授業' }
  },
  {
    num: 6,
    axis: 1,
    question: '放課後にやってみたいのはどっち？',
    optionA: { emoji: '🎨', bg: '#DCFCE7', text: '絵や音楽、プログラミングなどのものづくり' },
    optionB: { emoji: '🏅', bg: '#FFEDD5', text: 'スポーツやチームで協力するクラブ活動' }
  },
  {
    num: 7,
    axis: 3,
    question: '学校のルール（校則）はどうがいい？',
    optionA: { emoji: '👕', bg: '#FFEDD5', text: '服装やもちものも、じぶんで考えられる自由な学校' },
    optionB: { emoji: '🏫', bg: '#DBEAFE', text: 'しっかりしたルールがあって、安心してすごせる学校' }
  },
  {
    num: 8,
    axis: 1,
    question: '修学旅行や校外学習で行きたいのはどっち？',
    optionA: { emoji: '🏛️', bg: '#DBEAFE', text: '科学館や博物館、海外の文化にふれる旅' },
    optionB: { emoji: '🏕️', bg: '#FFEDD5', text: 'キャンプやスポーツ体験など、体を動かす旅' }
  },
  {
    num: 9,
    axis: 2,
    question: '友だちと何かをするとき、どっちが多い？',
    optionA: { emoji: '🚀', bg: '#DBEAFE', text: '「これやろう！」とアイデアを出して引っ張る' },
    optionB: { emoji: '🌟', bg: '#FEF3C7', text: 'みんなの意見を聞いて、協力してまとめる' }
  },
  {
    num: 10,
    axis: 3,
    question: '中学校で一番楽しみにしたいことはどっち？',
    optionA: { emoji: '🎉', bg: '#FEF3C7', text: 'たくさんの仲間とイベントや行事を成功させること！' },
    optionB: { emoji: '🔍', bg: '#DCFCE7', text: 'じぶんの好きなこと・得意なことをとことん極めること！' }
  }
];

const SCHOOL_STYLE_TYPES = {
  'A-A-A': {
    key: 'A-A-A',
    icon: '🚀',
    title: 'ワクワク発明リーダー',
    color: '#2563EB',
    lightBg: '#EFF6FF',
    desc: 'じぶんでアイデアを出して、新しいことにどんどんちょうせんできるタイプ！実験やパソコン、自由なイベントがある学校だと毎日がワクワクするよ！',
    recommendedIds: ['sch_hiroo', 'sch_shibushibu', 'sch_shibaura'],
    interests: ['interest_science_space', 'interest_digital_tech', 'interest_crafting_making']
  },
  'A-A-B': {
    key: 'A-A-B',
    icon: '🔬',
    title: 'じっくり研究博士',
    color: '#2563EB',
    lightBg: '#EFF6FF',
    desc: 'すきなテーマを見つけて、とことん調べるのがとくいなタイプ！本格的な理科室や大きな図書館がある学校で、じぶんの「すき」をどんどん深めよう！',
    recommendedIds: ['sch_oin', 'sch_hiroo', 'sch_shibaura'],
    interests: ['interest_science_space', 'interest_reading_history', 'interest_puzzle_math']
  },
  'A-B-A': {
    key: 'A-B-A',
    icon: '🎨',
    title: 'アイデア表現クリエイター',
    color: '#16A34A',
    lightBg: '#F0FDF4',
    desc: 'ものづくりや表現がだいすきで、みんなと楽しく形にできるタイプ！文化祭や音楽・アート、パソコンの授業がさかんな学校にぴったりだよ！',
    recommendedIds: ['sch_shibushibu', 'sch_azabu', 'sch_jg'],
    interests: ['interest_arts_music', 'interest_crafting_making', 'interest_social_events']
  },
  'A-B-B': {
    key: 'A-B-B',
    icon: '📚',
    title: 'コツコツ知識マスター',
    color: '#16A34A',
    lightBg: '#F0FDF4',
    desc: 'おちついた場所で、先生や仲間といっしょにしっかり学ぶのが安心できるタイプ！ていねいな授業ときれいな図書室がある学校がぴったりだよ！',
    recommendedIds: ['sch_oin', 'sch_futaba', 'sch_hiroo'],
    interests: ['interest_reading_history', 'interest_puzzle_math', 'interest_science_space']
  },
  'B-A-A': {
    key: 'B-A-A',
    icon: '⚡',
    title: '全力アクション冒険家',
    color: '#EA580C',
    lightBg: '#FFF7ED',
    desc: '体を動かすことも行事もだいすき！じぶんの気持ちにまっすぐ進む元気なタイプ！グラウンドが広くて、行事や部活がもりあがる自由な学校がぴったりだよ！',
    recommendedIds: ['sch_azabu', 'sch_kaisei', 'sch_shibushibu'],
    interests: ['interest_sports_athletics', 'interest_social_events', 'interest_nature_biology']
  },
  'B-A-B': {
    key: 'B-A-B',
    icon: '🏕️',
    title: 'マイペース自然派チャレンジャー',
    color: '#EA580C',
    lightBg: '#FFF7ED',
    desc: '体を動かすことや体験がすきで、じぶんのペースでじっくり挑戦できるタイプ！自然や体験学習、ものづくりが充実した学校で楽しくすごせるよ！',
    recommendedIds: ['sch_kaisei', 'sch_shibaura', 'sch_azabu'],
    interests: ['interest_nature_biology', 'interest_sports_athletics', 'interest_crafting_making']
  },
  'B-B-A': {
    key: 'B-B-A',
    icon: '🏅',
    title: 'チーム盛り上げキャプテン',
    color: '#D97706',
    lightBg: '#FFFBEB',
    desc: 'みんなで力を合わせてイベントや部活を成功させるのが大好きなタイプ！チームワークがあたたかくて、学校行事がもりあがる学校がぴったりだよ！',
    recommendedIds: ['sch_kaisei', 'sch_jg', 'sch_hiroo'],
    interests: ['interest_sports_athletics', 'interest_social_events', 'interest_arts_music']
  },
  'B-B-B': {
    key: 'B-B-B',
    icon: '🤝',
    title: 'やさしさ思いやりサポーター',
    color: '#D97706',
    lightBg: '#FFFBEB',
    desc: '友だちや先生の気持ちを大切にできて、安心できる環境でチカラをのばせるタイプ！やさしい仲間としっかりしたサポートがある学校がぴったりだよ！',
    recommendedIds: ['sch_futaba', 'sch_jg', 'sch_shibaura'],
    interests: ['interest_social_events', 'interest_reading_history', 'interest_cooking_food']
  }
};

let currentStyleQuestionIdx = 0; // 0〜9
let styleQuizAnswers = new Array(10).fill(null);

// 3軸判定ロジック（軸1: Q1,Q4,Q6,Q8で2対2同点時はQ1優先 / 軸2: Q2,Q5,Q9 / 軸3: Q3,Q7,Q10）
function evaluateSchoolStyleType(answers) {
  const ans = Array.isArray(answers) ? answers : [];
  // 軸1（idx: 0, 3, 5, 7）
  const ax1List = [ans[0], ans[3], ans[5], ans[7]];
  const ax1A = ax1List.filter(v => v === 'A').length;
  const ax1B = ax1List.filter(v => v === 'B').length;
  const axis1 = ax1A === ax1B ? (ans[0] === 'B' ? 'B' : 'A') : (ax1A > ax1B ? 'A' : 'B');

  // 軸2（idx: 1, 4, 8）
  const ax2List = [ans[1], ans[4], ans[8]];
  const ax2A = ax2List.filter(v => v === 'A').length;
  const ax2B = ax2List.filter(v => v === 'B').length;
  const axis2 = ax2A >= ax2B ? 'A' : 'B';

  // 軸3（idx: 2, 6, 9）
  const ax3List = [ans[2], ans[6], ans[9]];
  const ax3A = ax3List.filter(v => v === 'A').length;
  const ax3B = ax3List.filter(v => v === 'B').length;
  const axis3 = ax3A >= ax3B ? 'A' : 'B';

  const key = `${axis1}-${axis2}-${axis3}`;
  return SCHOOL_STYLE_TYPES[key] || SCHOOL_STYLE_TYPES['A-A-A'];
}

function updateChildStyleProgress(idx, isDone = false) {
  const stepText = document.getElementById('childProgressStepText');
  const subTitle = document.getElementById('childProgressSubTitle');
  const fillBar = document.getElementById('childProgressBarFill');
  if (!stepText || !subTitle || !fillBar) return;

  if (isDone) {
    stepText.textContent = '🎉 はっけんかんりょう！';
    subTitle.textContent = '全10もん クリア！';
    fillBar.style.width = '100%';
  } else {
    const qNum = idx + 1;
    const remaining = 10 - idx;
    stepText.textContent = `あと ${remaining} もん！`;
    subTitle.textContent = `全10もん中 ${qNum}もんめ`;
    fillBar.style.width = `${Math.round((qNum / 10) * 100)}%`;
  }
}

function renderChildStyleQuestion(idx, animDir = 'next') {
  currentStyleQuestionIdx = Math.max(0, Math.min(9, idx));
  const q = SCHOOL_STYLE_QUESTIONS[currentStyleQuestionIdx];
  if (!q) return;

  const quizSlide = document.getElementById('childStyleQuizSlide');
  const resultSlide = document.getElementById('cSlideResult');
  if (quizSlide) {
    quizSlide.style.display = 'block';
    quizSlide.classList.add('active');
  }
  if (resultSlide) {
    resultSlide.style.display = 'none';
    resultSlide.classList.remove('active');
  }

  const cardEl = document.getElementById('childStyleQuizCard');
  const badgeEl = document.getElementById('childStyleQBadge');
  const titleEl = document.getElementById('childStyleQTitle');
  const choicesEl = document.getElementById('childStyleBinaryChoices');

  if (badgeEl) {
    badgeEl.textContent = q.num === 10 ? 'さいごの 1 もん！' : `だい ${q.num} もん`;
    badgeEl.classList.toggle('final-q', q.num === 10);
  }
  if (titleEl) {
    titleEl.textContent = q.question;
  }

  const prevAns = styleQuizAnswers[currentStyleQuestionIdx];
  if (choicesEl) {
    choicesEl.innerHTML = `
      <button type="button" class="child-binary-card choice-a ${prevAns === 'A' ? 'active' : ''}"
        onclick="selectChildStyleAnswer('A', this)">
        <div class="binary-card-top">
          <span class="binary-letter-pill letter-a">A</span>
          <span class="binary-emoji-circle" style="background-color:${q.optionA.bg};">${q.optionA.emoji}</span>
        </div>
        <div class="binary-choice-text">${q.optionA.text}</div>
      </button>

      <div class="binary-or-divider">どっち？</div>

      <button type="button" class="child-binary-card choice-b ${prevAns === 'B' ? 'active' : ''}"
        onclick="selectChildStyleAnswer('B', this)">
        <div class="binary-card-top">
          <span class="binary-letter-pill letter-b">B</span>
          <span class="binary-emoji-circle" style="background-color:${q.optionB.bg};">${q.optionB.emoji}</span>
        </div>
        <div class="binary-choice-text">${q.optionB.text}</div>
      </button>
    `;
  }

  const footerNavEl = document.getElementById('childStyleFooterNav');
  const btnBackEl = document.getElementById('btnChildStyleBack');
  const showBack = currentStyleQuestionIdx > 0;
  if (footerNavEl) footerNavEl.style.display = showBack ? 'flex' : 'none';
  if (btnBackEl) btnBackEl.style.display = showBack ? 'inline-flex' : 'none';

  if (cardEl) {
    cardEl.classList.remove('quiz-slide-enter-next', 'quiz-slide-enter-prev');
    void cardEl.offsetWidth;
    cardEl.classList.add(animDir === 'prev' ? 'quiz-slide-enter-prev' : 'quiz-slide-enter-next');
  }

  updateChildStyleProgress(currentStyleQuestionIdx, false);
}

function selectChildStyleAnswer(choice, btnEl) {
  if (childQuizAdvancing) return;
  childQuizAdvancing = true;

  styleQuizAnswers[currentStyleQuestionIdx] = choice;
  if (!AppSchema.child_profile) AppSchema.child_profile = {};
  AppSchema.child_profile.style_answers = [...styleQuizAnswers];

  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.child-binary-card').forEach(b => {
      b.classList.remove('active', 'tap-bounce');
    });
    btnEl.classList.add('active', 'tap-bounce');
  }

  setTimeout(() => {
    childQuizAdvancing = false;
    if (currentStyleQuestionIdx < SCHOOL_STYLE_QUESTIONS.length - 1) {
      renderChildStyleQuestion(currentStyleQuestionIdx + 1, 'next');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finishChildQuestionsAndSlideToResult();
    }
  }, 280);
}

function prevChildStyleQuestion() {
  if (childQuizAdvancing) return;
  if (currentStyleQuestionIdx === 0) {
    returnFromChildFirstQuestion();
  } else {
    renderChildStyleQuestion(currentStyleQuestionIdx - 1, 'prev');
  }
}

function getRecommendedSchoolsForStyleType(styleObj) {
  const ids = (styleObj && styleObj.recommendedIds) || ['sch_hiroo', 'sch_shibushibu', 'sch_shibaura'];
  const list = [];
  ids.forEach(id => {
    const found = SCHOOL_DATABASE.find(s => s.school_id === id);
    if (found) list.push(found);
  });
  SCHOOL_DATABASE.forEach(s => {
    if (list.length < 3 && !list.some(item => item.school_id === s.school_id)) {
      list.push(s);
    }
  });
  return list.slice(0, 3);
}

function renderChildStyleResultCard(styleObj) {
  const cardEl = document.getElementById('childStyleResultTypeCard');
  if (!cardEl || !styleObj) return;

  cardEl.style.backgroundColor = styleObj.lightBg;
  cardEl.style.borderColor = styleObj.color;
  cardEl.innerHTML = `
    <div class="style-result-eyebrow" style="background-color:${styleObj.color};">キミの学校スタイル</div>
    <div class="style-result-icon-wrap" style="border-color:${styleObj.color};">
      <span class="style-result-big-emoji">${styleObj.icon}</span>
    </div>
    <h2 class="style-result-title" style="color:${styleObj.color};">「${styleObj.title}」タイプ！</h2>
    <p class="style-result-desc">${styleObj.desc}</p>
  `;
}

function finishChildQuestionsAndSlideToResult() {
  const resultType = evaluateSchoolStyleType(styleQuizAnswers);

  if (!AppSchema.child_profile) AppSchema.child_profile = {};
  AppSchema.child_profile.style_answers = [...styleQuizAnswers];
  AppSchema.child_profile.style_type_key = resultType.key;
  AppSchema.child_profile.interests = [...resultType.interests];
  AppSchema.child_profile.moment = resultType.key.startsWith('A-A') ? 'moment_discovery' : (resultType.key.startsWith('A-B') ? 'moment_creation' : 'moment_collaboration');
  AppSchema.child_profile.lifestyle = resultType.key.endsWith('-A') ? 'lifestyle_event_driven' : 'lifestyle_individual_focus';
  AppSchema.child_profile.study = resultType.key.includes('-A-') ? 'study_hands_on' : 'study_lecture_expert';
  AppSchema.child_profile.facility = resultType.key.startsWith('A') ? 'facility_maker_lab' : 'facility_sports_arena';
  AppSchema.child_profile.relation = resultType.key.includes('-A-') ? 'relation_autonomous_trust' : 'relation_supportive_care';
  AppSchema.child_profile.is_completed = true;
  if (!AppSchema.child_avatar) {
    AppSchema.child_avatar = selectedChildRegAvatar || "👦";
  }
  saveAppStateToLocalStorage();

  executeSchoolMatching();
  renderChildStyleResultCard(resultType);

  // このタイプに合ったおすすめ学校カードを「図鑑にいれる！」付きで表示
  const recContainer = document.getElementById('childRecommendedList');
  if (recContainer) {
    const recSchools = getRecommendedSchoolsForStyleType(resultType);
    const prevMode = currentUserMode;
    currentUserMode = 'child';
    recContainer.innerHTML = recSchools.map((sch, idx) => renderStandardSchoolCardHtml(sch, {
      rankInfo: { label: `おすすめ ${idx + 1}` },
      matchScore: 98 - idx * 3
    })).join('');
    currentUserMode = prevMode;
  }

  renderMypageChildProfile();
  renderChildRegAvatarPicker();
  renderChildSchoolZukan();

  const quizSlide = document.getElementById('childStyleQuizSlide');
  const resultSlide = document.getElementById('cSlideResult');
  if (quizSlide) {
    quizSlide.style.display = 'none';
    quizSlide.classList.remove('active');
  }
  if (resultSlide) {
    resultSlide.style.display = 'block';
    resultSlide.classList.add('active');
  }

  updateChildStyleProgress(9, true);
  triggerChildConfettiBurst();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ホームやマイページから「2択×全10問」学校スタイル診断を開始
function startChildQuestionEdit() {
  childQuizAdvancing = false;
  if (currentUserMode !== 'child') {
    switchUserMode('child');
  }
  switchAppView('child');

  if (AppSchema.child_profile && Array.isArray(AppSchema.child_profile.style_answers) && AppSchema.child_profile.style_answers.length === 10) {
    styleQuizAnswers = [...AppSchema.child_profile.style_answers];
  } else {
    styleQuizAnswers = new Array(10).fill(null);
  }

  if (document.getElementById('cInputNickname')) {
    document.getElementById('cInputNickname').value = (AppSchema.child_name && AppSchema.child_name !== "お子さま") ? AppSchema.child_name : "";
  }

  renderChildStyleQuestion(0, 'next');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 保護者マイページから条件設定（全10問）を最初から編集する
function startParentConditionEdit() {
  switchAppView('parent');

  // サブビュー切り替え（入力ウィザードを表示）
  switchParentSubTab('input');

  // 全スライドを非表示・リセット
  for (let i = 1; i <= 10; i++) {
    const el = document.getElementById(`pSlide${i}`);
    if (el) {
      el.style.display = 'none';
      el.classList.remove('active', 'slide-out-left', 'slide-out-right', 'slide-in-left', 'slide-in-right');
    }
  }
  const p2 = document.getElementById('pSlidePhase2');
  if (p2) { p2.style.display = 'none'; p2.classList.remove('active'); }
  const urlCard = document.getElementById('pSlideUrlToken');
  if (urlCard) { urlCard.style.display = 'none'; urlCard.classList.remove('active'); }

  // 質問1を表示
  const slide1 = document.getElementById('pSlide1');
  if (slide1) {
    slide1.style.display = 'block';
    slide1.classList.add('active');
  }
  parentCurrentStep = 1;
  updateParentProgressIndicator(1);

  restoreParentFormValues();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 既存の入力値・選択状態を全問復元するヘルパー
function restoreParentFormValues() {
  const prof = AppSchema.parent_profile || {};

  // 設問1: 保護者お名前
  if (document.getElementById('pInputParentName')) {
    document.getElementById('pInputParentName').value = (AppSchema.parent_name && AppSchema.parent_name !== "保護者さま") ? AppSchema.parent_name : "";
  }

  // 設問2: 住所・最寄り駅
  if (document.getElementById('pInputAddress')) {
    document.getElementById('pInputAddress').value = prof.address || "";
  }
  if (document.getElementById('pInputStation')) {
    document.getElementById('pInputStation').value = prof.station || "";
  }

  // 設問3: 通学時間上限
  const commuteTime = prof.commute_time !== undefined ? prof.commute_time : 60;
  const commuteSlider = document.getElementById('pInputCommute');
  const commuteDisplay = document.getElementById('valCommuteDisplay');
  const btnCommuteAny = document.getElementById('btnCommuteAny');
  if (commuteTime === 0) {
    if (btnCommuteAny) btnCommuteAny.classList.add('active');
    if (commuteSlider) {
      commuteSlider.disabled = true;
      commuteSlider.style.opacity = '0.5';
    }
    if (commuteDisplay) commuteDisplay.textContent = 'こだわらない（上限なし）';
  } else {
    if (btnCommuteAny) btnCommuteAny.classList.remove('active');
    if (commuteSlider) {
      commuteSlider.disabled = false;
      commuteSlider.style.opacity = '1';
      commuteSlider.value = commuteTime;
    }
    if (commuteDisplay) commuteDisplay.textContent = `${commuteTime}分`;
  }

  // 設問4: 許容通学手段（未設定時はすべて未選択）
  const transports = prof.transport_methods || (prof.conditions && prof.conditions.transportation) || [];
  document.querySelectorAll('#groupTransport input[type="checkbox"]').forEach(chk => {
    const isChecked = transports.includes(chk.value);
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });

  // 設問5: 学費上限（未設定時は未選択）
  const tuitionCap = prof.tuition_cap !== undefined
    ? prof.tuition_cap
    : (prof.conditions && prof.conditions.tuition_max ? prof.conditions.tuition_max / 10000 : null);
  document.querySelectorAll('#groupTuition input[type="checkbox"]').forEach(chk => {
    const isChecked = tuitionCap !== null && Number(chk.value) === Number(tuitionCap);
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });

  // 設問6: 学校形態（未設定時は未選択）
  const genderType = prof.gender_type || (prof.conditions && prof.conditions.school_gender_type) || '';
  document.querySelectorAll('#groupGender input[type="checkbox"]').forEach(chk => {
    const isChecked = genderType !== '' && chk.value === genderType;
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });

  // 設問7: 学校種別（未設定または'any'の場合は「こだわらない」を選択）
  const categories = prof.school_categories || (prof.conditions && prof.conditions.school_category) || [];
  const isCategoryAny = categories.includes('any') || categories.length === 0;
  document.querySelectorAll('#groupCategory input[type="checkbox"]').forEach(chk => {
    let isChecked = false;
    if (chk.value === 'any') {
      isChecked = isCategoryAny;
    } else {
      isChecked = !isCategoryAny && categories.includes(chk.value);
    }
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });

  // 設問8: 宗教教育（未設定時は未選択）
  const religion = prof.religious_pref || (prof.conditions && prof.conditions.religion_policy) || '';
  document.querySelectorAll('#groupReligion input[type="checkbox"]').forEach(chk => {
    const isChecked = religion !== '' && chk.value === religion;
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });

  // 設問9: 進学傾向（未設定時は未選択）
  const univPath = prof.university_path || (prof.conditions && prof.conditions.university_path) || '';
  document.querySelectorAll('#groupUnivPath input[type="checkbox"]').forEach(chk => {
    const isChecked = univPath !== '' && chk.value === univPath;
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });

  // 設問10: 求める校風（未設定時は未選択）
  const vibes = prof.atmosphere_keywords || (prof.conditions && prof.conditions.desired_atmospheres) || [];
  document.querySelectorAll('#groupAtmosphere input[type="checkbox"]').forEach(chk => {
    const isChecked = vibes.includes(chk.value);
    chk.checked = isChecked;
    const parentLabel = chk.closest('.big-tile-checkbox');
    if (parentLabel) {
      if (isChecked) parentLabel.classList.add('active');
      else parentLabel.classList.remove('active');
    }
  });
  const vibeNotice = document.getElementById('vibeCountNotice');
  if (vibeNotice) {
    vibeNotice.textContent = `選択中: ${vibes.length} / 3`;
  }

  // フェーズ2（絶対に譲れない条件）のカード群を再構築
  if (typeof renderStrictFilterSelectionCards === 'function') {
    renderStrictFilterSelectionCards();
  }
}

// ==========================================
// 保護者の譲れない条件・通学圏による厳格フィルター共通関数
// 日常通学不可能な遠隔地（別地方の新幹線・寮校）や上限超過校を100%除外
// ==========================================
function getFilteredSchoolsByParentStrictRules(baseSchoolList = SCHOOL_DATABASE) {
  const parentCond = AppSchema.parent_profile.conditions || {};
  const strictKeys = AppSchema.parent_profile.strict_filters || [];

  // 子供の性別フィルター（明示的に設定されている場合のみ適用）
  const childGender = (AppSchema.child_profile && AppSchema.child_profile.gender) || "";
  let targetSchoolList = baseSchoolList;
  if (childGender === "boy") {
    targetSchoolList = targetSchoolList.filter(school => school.gender_type !== "girls");
  } else if (childGender === "girl") {
    targetSchoolList = targetSchoolList.filter(school => school.gender_type !== "boys");
  }

  const addrInputEl = document.getElementById('pInputAddress');
  const stnInputEl = document.getElementById('pInputStation');
  if (addrInputEl && addrInputEl.value && addrInputEl.value.trim()) {
    AppSchema.parent_profile.address = addrInputEl.value.trim();
  }
  if (stnInputEl && stnInputEl.value && stnInputEl.value.trim()) {
    AppSchema.parent_profile.station = stnInputEl.value.trim();
  }

  const userAddr = (AppSchema.parent_profile.address || "").trim();
  const userStation = (AppSchema.parent_profile.station || "").trim();
  const allowedTransports = parentCond.transportation || ['train', 'bicycle', 'walk', 'school_bus', 'bus'];

  // 全学校に対して最新の通学時間・ルート・通学圏可否を動的算出
  targetSchoolList.forEach(school => {
    if (typeof calculateDetailedCommuteRoute === 'function') {
      const routeInfo = calculateDetailedCommuteRoute(userAddr, userStation, school, allowedTransports);
      school.calculated_commute_time = routeInfo.total_minutes;
      school.calculated_route_summary = routeInfo.route_summary;
      school.is_commutable = routeInfo.is_commutable;
    } else {
      school.calculated_commute_time = school.commute_time || 30;
      school.calculated_route_summary = `${school.prefecture} ${school.station_name}駅 最寄り`;
      school.is_commutable = true;
    }
  });

  const commuteLimit = parentCond.commute_time_max || 60;
  const isStrictCommute = strictKeys.includes("commute_time_max") || strictKeys.includes("commute_time");
  const isStrictTuition = strictKeys.includes("tuition_max") || strictKeys.includes("tuition");
  const isStrictGender = strictKeys.includes("school_gender_type") || strictKeys.includes("gender_type");
  const isStrictTrans = strictKeys.includes("transportation");
  const isStrictCategory = strictKeys.includes("school_category");
  const isStrictReligion = strictKeys.includes("religion_policy") || strictKeys.includes("religion");
  const isStrictUniv = strictKeys.includes("university_path") || strictKeys.includes("univ_path");

  return targetSchoolList.filter(school => {
    // 1. 日常通学不可能（北海道・青森・九州・関西などの遠隔地）は100%完全に除外
    if (school.is_commutable === false) {
      return false;
    }

    // 2. 通学時間判定（「通学時間にこだわらない」設定時は上限除外を行わない）
    const isCommuteAny = (!parentCond.commute_time_max || parentCond.commute_time_max === 0 || AppSchema.parent_profile.commute_time === 0);
    if (!isCommuteAny) {
      // 譲れない条件に通学時間上限がある場合、上限を1分でも超える学校は完全除外
      if (isStrictCommute && school.calculated_commute_time > commuteLimit) {
        return false;
      }
      // 通常時でも最大120分を大幅に超える学校は除外
      if (school.calculated_commute_time > Math.max(commuteLimit, 120)) {
        return false;
      }
    }

    // 3. 通学手段（徒歩・自転車限定）
    if (isStrictTrans) {
      const hasTrain = allowedTransports.includes("train");
      const hasWalk = allowedTransports.includes("walk");
      const hasBicycle = allowedTransports.includes("bicycle");
      if (hasWalk && !hasTrain && !hasBicycle) {
        if (!school.can_walk || school.calculated_commute_time > 20) return false;
      } else if (!hasTrain && (hasBicycle || hasWalk)) {
        if (!school.can_bicycle && !school.can_walk) return false;
        if (school.calculated_commute_time > 30) return false;
      }
    }

    // 4. 学費上限
    if (isStrictTuition && parentCond.tuition_max > 0) {
      if (school.tuition > parentCond.tuition_max) return false;
    }

    // 5. 学校形態
    if (isStrictGender && parentCond.school_gender_type && parentCond.school_gender_type !== "any") {
      if (school.gender_type !== parentCond.school_gender_type) return false;
    }

    // 6. 学校種別（「こだわらない」設定時は全種別対象）
    if (isStrictCategory && parentCond.school_category && parentCond.school_category.length > 0) {
      if (!parentCond.school_category.includes("any") && !parentCond.school_category.includes(school.category)) {
        return false;
      }
    }

    // 7. 宗教方針
    if (isStrictReligion && parentCond.religion_policy && parentCond.religion_policy !== "any") {
      if (school.religion !== parentCond.religion_policy) return false;
    }

    // 8. 進学傾向
    if (isStrictUniv && parentCond.university_path && parentCond.university_path !== "any") {
      if (school.university_path !== parentCond.university_path) return false;
    }

    // 9. 求める校風・教育方針
    const isStrictAtmosphere = strictKeys.includes("atmosphere_policy") || strictKeys.includes("desired_atmospheres");
    if (isStrictAtmosphere && parentCond.desired_atmospheres && parentCond.desired_atmospheres.length > 0) {
      const schoolVibes = school.atmosphere_keywords || [];
      const hasMatchingVibe = parentCond.desired_atmospheres.some(v => schoolVibes.includes(v));
      if (!hasMatchingVibe) return false;
    }

    return true;
  });
}

// ==========================================
// 7. 機能3：学校マッチング＆上位3校表示（全国47都道府県・通学時間厳格除外・詳細ルート計算）
// ==========================================
function executeSchoolMatching() {
  const parentCond = AppSchema.parent_profile.conditions || {};
  const strictKeys = AppSchema.parent_profile.strict_filters || [];
  const childProfile = AppSchema.child_profile || {};

  const userAddr = (AppSchema.parent_profile.address || "東京都").trim();
  const userStation = (AppSchema.parent_profile.station || "").trim();

  // 1. 足切り処理：保護者の絶対に譲れない条件＆通学可能圏に合致する学校のみを抽出
  let survivedSchools = getFilteredSchoolsByParentStrictRules(SCHOOL_DATABASE);

  // もし条件が厳格すぎて0校になった場合でも、絶対に遠隔地（北海道や青森等）や性別不一致（男の子に対する女子校等）は復活させない
  if (survivedSchools.length === 0) {
    const childGender = (childProfile && childProfile.gender) || "";
    survivedSchools = SCHOOL_DATABASE.filter(school => {
      // 日常の通学可能圏内（is_commutable === true）であること
      if (school.is_commutable === false) return false;
      // 子供の性別による除外（男の子なら女子校は100%除外、女の子なら男子校は100%除外）
      if (childGender === "boy" && school.gender_type === "girls") return false;
      if (childGender === "girl" && school.gender_type === "boys") return false;
      // 性別形態の不一致は除外
      if (parentCond.school_gender_type && parentCond.school_gender_type !== "any" && school.gender_type !== parentCond.school_gender_type) {
        return false;
      }
      return true;
    });

    // 通学時間の短い順にソートして最も近い学校を優先
    survivedSchools.sort((a, b) => (a.calculated_commute_time || 99) - (b.calculated_commute_time || 99));
  }

  // 2. スコアリング（基礎適合率65点＋同一都道府県地元優先＋通学時間快適度＋興味ジャンル＋生活環境＋自由記述）
  const scored = survivedSchools.map(school => {
    let score = 65; // 基礎点

    // ⓪ 同一都道府県ボーナス（ご家庭の地元校を最優先：+10点）
    const isSamePref = userAddr.includes(school.prefecture) || (school.prefecture && userAddr.startsWith(school.prefecture.slice(0, 2)));
    if (isSamePref) {
      score += 10;
    }

    // ① 通学時間の快適度ボーナス（近いほど高得点：最大8点）
    if (school.calculated_commute_time <= 25) {
      score += 8;
    } else if (school.calculated_commute_time <= 40) {
      score += 5;
    } else if (school.calculated_commute_time <= 55) {
      score += 2;
    }

    // ② 子どもの興味ジャンルの合致（最大15点：1ジャンル5点×最大3）
    const childInterests = childProfile.interests || [];
    const schoolTags = school.tags || [];
    const matchedInterests = childInterests.filter(int => schoolTags.includes(int));
    score += Math.min(matchedInterests.length * 5, 15);

    // ③ 学校生活・環境の合致（各2点 × 5問 ＝ 最大10点）
    if (school.moment_tags && school.moment_tags.includes(childProfile.moment)) score += 2;
    if (school.lifestyle_tags && school.lifestyle_tags.includes(childProfile.lifestyle)) score += 2;
    if (school.study_tags && school.study_tags.includes(childProfile.study)) score += 2;
    if (school.facility_tags && school.facility_tags.includes(childProfile.facility)) score += 2;
    if (school.relation_tags && school.relation_tags.includes(childProfile.relation)) score += 2;

    // ④ 保護者の希望校風（最大5点）
    const desiredVibes = parentCond.desired_atmospheres || [];
    const schoolAtmospheres = school.atmospheres || [];
    const vibeMatches = desiredVibes.filter(v => schoolAtmospheres.includes(v));
    score += Math.min(vibeMatches.length * 3, 5);

    // ⑤ 自由記述キーワードブースト（最大5点）
    const allFreeComments = Object.values(childProfile.free_comments || {}).join(" ");
    if (allFreeComments) {
      const keywords = ["実験", "ロボット", "本", "英語", "自由", "サイエンス", "宇宙", "工作", "図書", "パソコン", "先生", "発表", "グラウンド", "運動会"];
      keywords.forEach(kw => {
        if (allFreeComments.includes(kw) && ((school.child_summary && school.child_summary.includes(kw)) || (school.catchphrase && school.catchphrase.includes(kw)))) {
          score += 2;
        }
      });
    }

    const finalScore = Math.min(Math.max(score, 75), 98);

    return {
      school_id: school.school_id,
      match_score: finalScore,
      school_data: school,
      child_summary: school.child_summary
    };
  });

  // スコア順、同点の場合は通学時間が短い順にソート
  scored.sort((a, b) => {
    if (b.match_score !== a.match_score) {
      return b.match_score - a.match_score;
    }
    return (a.school_data.calculated_commute_time || 99) - (b.school_data.calculated_commute_time || 99);
  });

  // 上位3校のぴったり度をホーム画面と完全に揃うよう98%, 95%, 92%基準で調整
  if (scored.length > 0) scored[0].match_score = Math.max(scored[0].match_score, 98);
  if (scored.length > 1) scored[1].match_score = Math.min(scored[0].match_score - 3, Math.max(scored[1].match_score, 95));
  if (scored.length > 2) scored[2].match_score = Math.min(scored[1].match_score - 3, Math.max(scored[2].match_score, 92));

  // ★重要：算出した「ぴったり度」を各学校の「マッチ度（match_rate_child）」に完全同期
  scored.forEach(item => {
    item.school_data.match_rate_child = item.match_score;
  });

  AppSchema.recommended_schools = scored.slice(0, 3);
}

// その子に合っているポイントをどどんと表示するバナー（AI ADVISOR おすすめのポイント）
function renderChildMatchingFitBanner() {
  const container = document.getElementById('childMatchingFitBanner');
  if (!container) return;

  container.innerHTML = `
    <div class="child-ai-section-head" style="margin-bottom: 12px;">
      <span class="child-ai-advisor-pill">AI ADVISOR</span>
      <h3 class="child-clean-section-title" style="margin: 6px 0 0;">おすすめのポイント</h3>
    </div>
    ${getChildAiAdvisorPointsHtml()}
  `;
}

function renderChildRecommendedSchools() {
  renderChildMatchingFitBanner();

  const container = document.getElementById('childRecommendedList');
  if (!container) return;
  container.innerHTML = '';

  if (!isChildConfigured() || AppSchema.recommended_schools.length === 0) {
    container.innerHTML = `
      <div style="padding:36px; text-align:center; background:#fff; border:2px dashed #E2E8F0; border-radius:24px;">
        <div style="margin-bottom:12px;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <p style="font-size:18px; font-weight:800; color:var(--text-main);">
          ${!isChildConfigured() ? "質問に回答すると、あなたにぴったりの学校が提案されます！" : "おうちの人の条件に合う学校が見つかりませんでした。"}
        </p>
        <p style="font-size:14px; color:var(--text-muted); margin-top:8px;">
          ${!isChildConfigured() ? "「すきなことを見つけるワーク」を最後まで答えてみてね。" : "保護者の方に通学時間や学費の上限を少し広げてもらってください。"}
        </p>
      </div>
    `;
    return;
  }

  const rankBadges = [
    { label: "おすすめ第 1 位", bg: "var(--koko-blue-main)", glow: "2px 2px 0px var(--koko-blue-main)" },
    { label: "おすすめ第 2 位", bg: "var(--koko-green)", glow: "2px 2px 0px var(--koko-blue-main)" },
    { label: "おすすめ第 3 位", bg: "var(--koko-pink)", glow: "2px 2px 0px var(--koko-blue-main)" }
  ];

  const currentStation = AppSchema.parent_profile.station || "ご自宅最寄り";

  AppSchema.recommended_schools.forEach((item, index) => {
    const s = item.school_data;
    const rankInfo = rankBadges[index] || rankBadges[2];
    const temp = document.createElement('div');
    temp.innerHTML = renderStandardSchoolCardHtml(s, { rankInfo, matchScore: item.match_score });
    if (temp.firstElementChild) {
      container.appendChild(temp.firstElementChild);
    }
  });
}

function goToVisitReviewForSchool(schoolId) {
  switchMainRole('review');
  if (schoolId) {
    const select = document.getElementById('selectReviewSchool');
    if (select) select.value = schoolId;
  }
}

// ==========================================
// 8. 機能4：学校見学の振り返りシート（3ステップ）
// ==========================================
const EMOTION_SIX_OPTIONS = [
  { code: 1, text: "すごく楽しそう！ここに通ってみたい！", badge: "強志望" },
  { code: 2, text: "面白かった！また来てみたい！", badge: "前向き" },
  { code: 3, text: "思っていたよりも自分に合いそう！", badge: "高マッチ" },
  { code: 4, text: "思っていた雰囲気と少し違ったかも", badge: "違和感" },
  { code: 5, text: "自分には合わない・疲れちゃったかも", badge: "ストレス" },
  { code: 6, text: "まだよく分からない・他の学校も見てみたい", badge: "保留" }
];

let selectedEmotionCode = 1;
let selectedHighlightCategories = [];

function renderReviewSchoolSelect() {
  const select = document.getElementById('selectReviewSchool');
  if (!select) return;
  select.innerHTML = '';

  SCHOOL_DATABASE.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.school_id;
    opt.textContent = `${s.name} (${s.station_name})`;
    select.appendChild(opt);
  });
}

function renderEmotionSixGrid() {
  const container = document.getElementById('emotionSixGrid');
  if (!container) return;
  container.innerHTML = '';

  EMOTION_SIX_OPTIONS.forEach(opt => {
    const isActive = selectedEmotionCode === opt.code;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `emotion-card-btn ${isActive ? 'active' : ''}`;
    btn.onclick = () => {
      selectedEmotionCode = opt.code;
      renderEmotionSixGrid();
    };

    btn.innerHTML = `
      <span class="emotion-index">${opt.code}</span>
      <span class="emotion-label">${opt.text}</span>
    `;
    container.appendChild(btn);
  });
}

function renderAccordionHighlights() {
  const container = document.getElementById('accordionHighlightsList');
  if (!container) return;
  container.innerHTML = '';

  const highlightDefs = [
    { key: "facilities", title: "建物や教室・グラウンドなどの設備", prompt: "どの教室や道具がすごかった？" },
    { key: "students", title: "生徒（先輩たち）の様子や笑顔", prompt: "どんな姿がかっこよかった？" },
    { key: "teachers", title: "先生の話し方や優しさ", prompt: "どんな先生がいた？" },
    { key: "clubs", title: "部活動の体験や見学", prompt: "何の部活を見た？" },
    { key: "events", title: "文化祭や授業などのイベント・展示", prompt: "何が一番面白かった？" },
    { key: "cafeteria_facilities", title: "カフェテリア（学食）や交流ラウンジ", prompt: "何を食べた？どんな場所だった？" }
  ];

  highlightDefs.forEach(item => {
    const isChecked = selectedHighlightCategories.includes(item.key);
    const card = document.createElement('div');
    card.className = 'acc-hl-card';

    card.innerHTML = `
      <label class="acc-hl-header">
        <input type="checkbox" value="${item.key}" ${isChecked ? 'checked' : ''} onchange="toggleHighlightCategory('${item.key}', this)">
        <span>${item.title}</span>
      </label>
      <div class="acc-hl-accordion-body ${isChecked ? 'open' : ''}" id="acc_body_${item.key}">
        <input type="text" id="acc_input_${item.key}" class="input-field child-select" style="font-size:14px; min-height:42px;" placeholder="記述例：「${item.prompt}」">
      </div>
    `;
    container.appendChild(card);
  });

  const counterNotice = document.getElementById('highlightCounterNotice');
  if (counterNotice) {
    counterNotice.textContent = `選択中: ${selectedHighlightCategories.length} / 3`;
  }
}

function toggleHighlightCategory(key, chkEl) {
  const idx = selectedHighlightCategories.indexOf(key);
  if (chkEl.checked) {
    if (selectedHighlightCategories.length >= 3) {
      alert("「おっ！」と思ったポイントは最大3つまで選択できます。");
      chkEl.checked = false;
      return;
    }
    selectedHighlightCategories.push(key);
  } else {
    if (idx >= 0) selectedHighlightCategories.splice(idx, 1);
  }
  renderAccordionHighlights();
}

// ==========================================
// 8. 機能4：学校見学・イベントの記録（行く前 ⇄ 行った後 連動＆比較）
// ==========================================
let currentReviewStep = 1;
const TOTAL_REVIEW_STEPS = 4;
let currentReviewRating = 5;
let currentReviewSubTab = 'before'; // 'before' | 'after'
let currentReviewWizardMode = 'before'; // 'before' (期待を記録) | 'after' (振り返りを記録)

// 学校紹介等で「行ってみる」ボタンを押したときの処理
function addEventToVisitSchedule(schoolId, eventId, btnEl) {
  const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId);
  if (!school) return;
  const event = (school.events || []).find(e => e.id === eventId) || {
    id: eventId || 'ev_' + Date.now(),
    title: `${school.name} 見学・説明会`,
    type: '学校見学',
    date: '近日開催',
    desc: '学校の雰囲気を実際に体験できます。'
  };

  if (!AppSchema.visit_plans) AppSchema.visit_plans = [];

  // すでに登録済みかチェック
  const exists = AppSchema.visit_plans.some(p => p.school_id === schoolId && p.event_id === event.id);
  if (exists) {
    alert(`「${event.title}」はすでに「見学の記録（行く前）」に入っています！\n下の「記録」タブから確認できます。`);
    return;
  }

  const newPlan = {
    plan_id: "plan_" + Date.now(),
    school_id: school.school_id,
    school_name: school.name,
    event_id: event.id,
    event_title: event.title,
    event_type: event.type,
    event_date: event.date,
    event_desc: event.desc,
    status: "before", // 'before' (行く前) or 'after' (行った後)
    before_record: null, // 行く前の期待記録
    reviewed_at: null,
    rating: null,
    review_data: null
  };

  AppSchema.visit_plans.unshift(newPlan);
  saveAppStateToLocalStorage();

  if (btnEl) {
    btnEl.innerHTML = '✓ 記録に追加済み';
    btnEl.classList.add('added');
  }

  alert(`「${event.title}」を見学の記録に追加しました！\n下の「記録」タブから「✦ 期待を記録」できます。`);
  renderReviewView();
}

// 記録画面のサブタブ切り替え（1画面統合に伴い互換維持）
function switchReviewSubTab(tab) {
  currentReviewSubTab = tab;
  renderReviewView();
}

// 記録画面の全体描画
function renderReviewView() {
  const isChild = currentUserMode === 'child';
  const childDashboard = document.getElementById('reviewDashboardView');
  const parentDashboard = document.getElementById('parentReviewDashboardView');
  const childWizard = document.getElementById('reviewWizardCard');
  const parentEditor = document.getElementById('parentReviewEditorCard');

  if (isChild) {
    if (parentDashboard) parentDashboard.style.display = 'none';
    if (parentEditor) parentEditor.style.display = 'none';
    if (childDashboard) childDashboard.style.display = 'block';
    renderPlannedEventsList();
    renderSavedReviewCards();
    updateReviewBadges();
  } else {
    if (childDashboard) childDashboard.style.display = 'none';
    if (childWizard) childWizard.style.display = 'none';
    if (parentDashboard) parentDashboard.style.display = 'block';
    if (parentEditor) parentEditor.style.display = 'none';
    renderParentVisitPlansList();
    renderParentSummaryReviews();
  }
}

// 保護者用：子供が追加した学校イベント一覧の描画（自動同期）
function renderParentVisitPlansList() {
  const container = document.getElementById('parentVisitPlansListContainer');
  if (!container) return;
  container.innerHTML = '';

  const plans = AppSchema.visit_plans || [];

  if (plans.length === 0) {
    container.innerHTML = `
      <div class="empty-planned-box" style="background: var(--koko-card-bg); border: 2px dashed var(--koko-dark);">
        <p class="empty-title" style="color: var(--koko-dark);">まだお子さまの見学予定がありません</p>
        <p class="empty-desc" style="color: var(--koko-text-muted);">
          お子さまが気になる学校の<strong>「✦ 行ってみる」</strong>を押すと、<br>
          ここに予定が自動的に共有され、保護者の方の記録をつけることができます。
        </p>
      </div>
    `;
    return;
  }

  plans.forEach(plan => {
    const card = document.createElement('div');
    card.className = 'planned-event-item-card parent-plan-item-card';

    // 子供の記録状況
    let childStatusHtml = '';
    if (plan.before_record) {
      childStatusHtml += `
        <div class="child-status-badge-row" style="background:#FFF9E6; border:1.5px solid #FFE600; padding:6px 10px; border-radius:8px; font-size:12px; margin-bottom:8px; color:#1B2028;">
          <strong style="color: #D97706;">👦 お子さまの期待：</strong>
          「${plan.before_record.emotion}」
          <span style="color:#666; font-size:11px; margin-left:6px;">（気になる：${plan.before_record.place || '施設・設備'}）</span>
        </div>
      `;
    }
    if (plan.review_data) {
      childStatusHtml += `
        <div class="child-status-badge-row" style="background:#EDFDF8; border:1.5px solid #3DD9A5; padding:6px 10px; border-radius:8px; font-size:12px; margin-bottom:8px; color:#1B2028;">
          <strong style="color: #0E7C5A;">👦 お子さまの参加後感想：</strong>
          「${plan.review_data.emotion}」
          <span style="color:#666; font-size:11px; margin-left:6px;">（印象的：${plan.review_data.place || '施設・設備'}）</span>
        </div>
      `;
    }

    // 保護者の記録状況
    const hasParentReview = !!plan.parent_review;
    const parentRecordBoxHtml = hasParentReview
      ? `
        <div class="parent-review-recorded-box" style="background: #F4F0FF; border: 1.5px solid #7B61FF; border-radius: 8px; padding: 10px 12px; margin-top: 10px;">
          <div style="font-size: 11px; font-weight: bold; color: #7B61FF; margin-bottom: 4px;">✦ 保護者の記録済み</div>
          <div style="font-size: 13px; font-weight: bold; color: var(--koko-dark); margin-bottom: 4px;">
            一番気になった点：<span style="color: #4C2FB7;">${plan.parent_review.place}</span>
          </div>
          ${plan.parent_review.memo ? `
            <div style="font-size: 12px; color: var(--koko-dark); background: #FFF; padding: 8px; border-radius: 6px; border: 1px solid #D6BBFB; white-space: pre-wrap;">
              ${plan.parent_review.memo}
            </div>
          ` : ''}
        </div>
      `
      : `
        <div style="font-size: 12px; color: var(--koko-text-muted); background: #F8F9FA; padding: 8px 12px; border-radius: 6px; border: 1px dashed #D0D5DD; margin-top: 8px;">
          保護者の感想・メモはまだありません
        </div>
      `;

    card.innerHTML = `
      <div class="planned-item-header">
        <div class="planned-school-row">
          <span class="planned-school-badge">${plan.school_name}</span>
          <span class="planned-type-badge">${plan.event_type}</span>
          <span class="planned-date-badge">${plan.event_date}</span>
        </div>
      </div>
      <h4 class="planned-item-title" style="margin: 6px 0 4px 0;">${plan.event_title}</h4>
      <p class="planned-item-desc" style="font-size: 12px; color: var(--koko-text-muted); margin-bottom: 8px;">${plan.event_desc || '見学イベントに参加予定'}</p>

      ${childStatusHtml}
      ${parentRecordBoxHtml}

      <div class="planned-item-actions" style="margin-top: 12px;">
        <button type="button" class="btn-solid-parent btn-sm" onclick="openParentReviewEditor('${plan.plan_id}')">
          ${hasParentReview ? '✎ 保護者の記録を編集' : '✎ 保護者のメモを書く'}
        </button>
        <button type="button" class="btn-delete-plan-text" onclick="removePlannedEvent('${plan.plan_id}')">
          ✕ 予定から外す
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

// 保護者用エディタを開く
let currentParentEditPlanId = null;

function openParentReviewEditor(planId) {
  const plan = (AppSchema.visit_plans || []).find(p => p.plan_id === planId);
  if (!plan) return;
  currentParentEditPlanId = planId;

  // 質問の時は一覧を非表示にして、質問画面だけを表示する
  const parentDash = document.getElementById('parentReviewDashboardView');
  if (parentDash) parentDash.style.display = 'none';

  const editorCard = document.getElementById('parentReviewEditorCard');
  if (editorCard) editorCard.style.display = 'block';

  const titleEl = document.getElementById('parentEditorTitle');
  if (titleEl) {
    titleEl.textContent = `【保護者の記録】${plan.school_name}（${plan.event_title}）`;
  }

  // 既存データがあれば反映、なければ初期状態
  const existing = plan.parent_review;
  const memoEl = document.getElementById('parentEditorFreeMemo');
  if (memoEl) {
    memoEl.value = existing?.memo || '';
  }

  const placeRadios = document.querySelectorAll('input[name="parentReviewPlace"]');
  if (placeRadios.length > 0) {
    let matched = false;
    placeRadios.forEach(r => {
      if (existing && r.value === existing.place) {
        r.checked = true;
        matched = true;
      }
    });
    if (!matched) {
      placeRadios[0].checked = true;
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 保護者用エディタを閉じる
function closeParentReviewEditor() {
  currentParentEditPlanId = null;
  const editorCard = document.getElementById('parentReviewEditorCard');
  if (editorCard) editorCard.style.display = 'none';

  const parentDash = document.getElementById('parentReviewDashboardView');
  if (parentDash) parentDash.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 保護者の記録を保存
function saveParentReviewRecord() {
  if (!currentParentEditPlanId) return;
  const plan = (AppSchema.visit_plans || []).find(p => p.plan_id === currentParentEditPlanId);
  if (!plan) return;

  const placeRadio = document.querySelector('input[name="parentReviewPlace"]:checked');
  const selectedPlace = placeRadio ? placeRadio.value : '図書室や自習室などのべんきょうスペース';
  const memo = (document.getElementById('parentEditorFreeMemo')?.value || '').trim();

  plan.parent_review = {
    place: selectedPlace,
    memo: memo,
    updated_at: new Date().toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric', weekday: 'short' })
  };

  // 足跡を記録：「イベントの振り返りを入力した」
  recordFamilyFootprint('review_event', `${plan.school_name}（${plan.event_title || plan.event_type || '見学'}）`, {
    school_id: plan.school_id,
    actor_override: 'parent',
    detail: memo || selectedPlace
  });
  saveAppStateToLocalStorage();

  showToast(`保護者の記録を保存しました！`);
  closeParentReviewEditor();
  renderReviewView();
}

// サブタブのバッジ件数更新
function updateReviewBadges() {
  const plans = AppSchema.visit_plans || [];
  const beforeCount = plans.filter(p => p.status === 'before').length;
  const afterCount = plans.filter(p => p.status === 'after').length + (AppSchema.user_reviews || []).length;

  const b1 = document.getElementById('badgePlannedEventsCount');
  const b2 = document.getElementById('badgeReviewedEventsCount');
  if (b1) b1.textContent = beforeCount;
  if (b2) b2.textContent = afterCount;
}

// 「行く前（これから行く予定）」リストの描画
function renderPlannedEventsList() {
  const container = document.getElementById('plannedEventsListContainer');
  if (!container) return;
  container.innerHTML = '';

  const plans = (AppSchema.visit_plans || []).filter(p => p.status === 'before');

  if (plans.length === 0) {
    container.innerHTML = `
      <div class="empty-planned-box">
        <p class="empty-title">まだ行く予定のイベントがありません</p>
        <p class="empty-desc">
          学校の紹介や「探す」画面にある<strong>「✦ 行ってみる」</strong>ボタンを押すと、<br>
          ここに予定が自動的にメモされます！
        </p>
        <button type="button" class="btn-solid-child btn-sm" onclick="switchAppView('search')">
          学校を探してイベントを見つける
        </button>
      </div>
    `;
    return;
  }

  plans.forEach(plan => {
    const card = document.createElement('div');
    card.className = 'planned-event-item-card';

    const hasBeforeRecord = !!plan.before_record;
    const beforeBadgeHtml = hasBeforeRecord
      ? `<div style="background:#FFF9E6; border:1px solid #FFE600; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700; margin-bottom:8px; color:#1B2028;">
           ✦ 期待を記録済み：<span style="color:#D97706;">「${plan.before_record.emotion}」</span>
         </div>`
      : '';

    const actionButtonHtml = hasBeforeRecord
      ? `<button type="button" class="btn-solid-child btn-sm" onclick="startReviewForPlannedEvent('${plan.plan_id}', 'after')">
           ✦ 行ってきた！振り返りを記録
         </button>
         <button type="button" class="btn-outline-child btn-sm" onclick="startReviewForPlannedEvent('${plan.plan_id}', 'before')" style="font-size:11px; padding:4px 8px;">
           ✎ 期待を再編集
         </button>`
      : `<button type="button" class="btn-solid-child btn-sm" onclick="startReviewForPlannedEvent('${plan.plan_id}', 'before')">
           ✦ 期待を記録
         </button>`;

    card.innerHTML = `
      <div class="planned-item-header">
        <div class="planned-school-row">
          <span class="planned-school-badge">${plan.school_name}</span>
          <span class="planned-type-badge">${plan.event_type}</span>
          <span class="planned-date-badge">${plan.event_date}</span>
        </div>
      </div>
      <h4 class="planned-item-title">${plan.event_title}</h4>
      <p class="planned-item-desc">${plan.event_desc || '学校説明会・見学会に参加予定'}</p>
      
      ${beforeBadgeHtml}

      <div class="planned-item-actions">
        ${actionButtonHtml}
        <button type="button" class="btn-delete-plan-text" onclick="removePlannedEvent('${plan.plan_id}')">
          ✕ 予定から外す
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

// 予定から振り返りウィザードを起動（'before'：期待を記録 | 'after'：振り返りを記録）
function startReviewForPlannedEvent(planId, mode = 'before') {
  const plan = (AppSchema.visit_plans || []).find(p => p.plan_id === planId);
  if (!plan) return;

  currentReviewPlanId = planId;
  currentReviewWizardMode = mode;

  // 質問の時は一覧を非表示にして、質問だけを表示する
  const dashboard = document.getElementById('reviewDashboardView');
  if (dashboard) dashboard.style.display = 'none';

  const wizardCard = document.getElementById('reviewWizardCard');
  if (wizardCard) {
    wizardCard.style.display = 'block';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });

  setupReviewWizardUI(mode, plan);
}

// 直接新しい見学を記録するウィザード起動（'after' モード）
function startDirectReviewWizard() {
  currentReviewPlanId = null;
  currentReviewWizardMode = 'after';

  // 質問の時は一覧を非表示にして、質問だけを表示する
  const dashboard = document.getElementById('reviewDashboardView');
  if (dashboard) dashboard.style.display = 'none';

  const wizardCard = document.getElementById('reviewWizardCard');
  if (wizardCard) {
    wizardCard.style.display = 'block';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });

  setupReviewWizardUI('after', null);
}

// ウィザードを閉じる（質問画面を隠して一覧画面を再表示）
function closeReviewWizard() {
  const wizardCard = document.getElementById('reviewWizardCard');
  if (wizardCard) {
    wizardCard.style.display = 'none';
  }
  const dashboard = document.getElementById('reviewDashboardView');
  if (dashboard) {
    dashboard.style.display = 'block';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 予定を削除
function removePlannedEvent(planId) {
  if (!confirm("このイベントの予定を見学記録から外しますか？")) return;
  AppSchema.visit_plans = (AppSchema.visit_plans || []).filter(p => p.plan_id !== planId);
  saveAppStateToLocalStorage();
  renderReviewView();
}

let currentQuickReviewEvent = '文化祭・学園祭';
let currentQuickReviewMoodLabel = 'さいこう！';
let currentQuickReviewMoodEmoji = '🤩';

function selectQuickReviewEvent(evType, btnEl) {
  currentQuickReviewEvent = evType || '学校見学・説明会';
  document.querySelectorAll('.quick-review-chip').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function selectQuickReviewMood(rating, label, emoji, btnEl) {
  currentReviewRating = rating;
  currentQuickReviewMoodLabel = label || 'さいこう！';
  currentQuickReviewMoodEmoji = emoji || '🤩';
  document.querySelectorAll('#quickReviewMoodGrid .quick-mood-btn').forEach(b => b.classList.remove('active', 'tap-bounce'));
  if (btnEl) {
    btnEl.classList.add('active', 'tap-bounce');
  }
}

// 3秒ふりかえりUIのセットアップ（行く前・行った後で自動切り替え）
function setupReviewWizardUI(mode, targetPlan = null) {
  currentReviewStep = 1;
  currentReviewRating = 5;
  currentQuickReviewMoodLabel = 'さいこう！';
  currentQuickReviewMoodEmoji = '🤩';
  currentQuickReviewEvent = (targetPlan && targetPlan.event_type) ? targetPlan.event_type : '文化祭・学園祭';

  const titleEl = document.getElementById('reviewWizardTargetTitle');
  if (titleEl) {
    if (mode === 'before') {
      titleEl.textContent = targetPlan
        ? `【行く前】${targetPlan.school_name} のワクワク度`
        : "【行く前】ワクワク度を 1タップできろく！";
    } else {
      titleEl.textContent = targetPlan
        ? `【行った後】${targetPlan.school_name} は どうだった？`
        : "【行った後】ワクワク度を 1タップできろく！";
    }
  }

  const select = document.getElementById('reviewInputSchool');
  if (select) {
    select.innerHTML = '';
    SCHOOL_DATABASE.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.school_id;
      opt.textContent = s.name;
      if (targetPlan && targetPlan.school_id === s.school_id) {
        opt.selected = true;
      }
      select.appendChild(opt);
    });
  }

  // イベントチップの選択同期
  document.querySelectorAll('.quick-review-chip').forEach((b, idx) => {
    const ev = b.getAttribute('data-event') || '';
    const isMatch = targetPlan && targetPlan.event_type
      ? ev.includes(targetPlan.event_type.slice(0, 2))
      : idx === 0;
    b.classList.toggle('active', isMatch);
    if (isMatch) currentQuickReviewEvent = ev;
  });

  // 表情ボタンをデフォルト（さいこう！）にリセット
  document.querySelectorAll('#quickReviewMoodGrid .quick-mood-btn').forEach((b, idx) => {
    b.classList.toggle('active', idx === 0);
    b.classList.remove('tap-bounce');
  });

  const ratingLabel = document.getElementById('reviewRatingFieldLabel');
  if (ratingLabel) {
    ratingLabel.textContent = mode === 'before' ? "行く前のワクワク度は どれ？" : "行ってみて どうだった？";
  }

  const memoInput = document.getElementById('reviewFreeMemoInput');
  if (memoInput) {
    memoInput.value = '';
    memoInput.placeholder = mode === 'before'
      ? "れい：理科室を見てみたい！、文化祭がたのしみ！"
      : "れい：実験がたのしかった！、先輩がやさしかった！";
  }
}

        function toggleCustomEmotionInput(isCustom) {}

        // 記録画面の初期化（一覧画面を表示）
        function initReviewWizard() {
          closeReviewWizard();
          renderReviewView();
        }

        function updateReviewProgressIndicator(step) {}
        function nextReviewSlide(nextStep) {}
        function prevReviewSlide(prevStep) {}

        function setReviewRating(rating) {
          currentReviewRating = rating;
        }

        // 3秒ふりかえりの保存処理（行く前・行った後で分岐保存）
        function saveReviewWizardRecord() {
          const schoolSel = document.getElementById('reviewInputSchool');
          const schoolId = schoolSel ? schoolSel.value : '';
          const school = SCHOOL_DATABASE.find(s => s.school_id === schoolId) || SCHOOL_DATABASE[0];

          const eventType = currentQuickReviewEvent || "学校見学";
          const emotionVal = `${currentQuickReviewMoodEmoji} ${currentQuickReviewMoodLabel}`;
          const placeVal = eventType;
          const memoInput = document.getElementById('reviewFreeMemoInput');
          const memo = memoInput ? memoInput.value.trim() : "";
          const currentDateStr = new Date().toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric', weekday: 'short' });

          // A. 行く前（期待の記録）の場合
          if (currentReviewWizardMode === 'before') {
            const beforeData = {
              date: currentDateStr,
              emotion: emotionVal,
              place: placeVal,
              rating: currentReviewRating,
              memo: memo || `${emotionVal}（${eventType}）`
            };

            if (currentReviewPlanId) {
              const target = (AppSchema.visit_plans || []).find(p => p.plan_id === currentReviewPlanId);
              if (target) target.before_record = beforeData;
            } else {
              if (!AppSchema.visit_plans) AppSchema.visit_plans = [];
              AppSchema.visit_plans.unshift({
                plan_id: "plan_" + Date.now(),
                school_id: school.school_id,
                school_name: school.name,
                event_id: "ev_" + Date.now(),
                event_title: `${school.name} ${eventType}`,
                event_type: eventType,
                event_date: "近日開催",
                event_desc: memo,
                status: "before",
                before_record: beforeData,
                reviewed_at: null,
                rating: currentReviewRating,
                review_data: null
              });
            }

            recordFamilyFootprint('review_event', `${school.name}（${eventType}）`, {
              school_id: school.school_id,
              actor_override: 'child',
              detail: `${emotionVal}${memo ? '・' + memo : ''}`
            });
            if (typeof addFamilyClearNotice === 'function') {
              addFamilyClearNotice({
                noticeType: 'review_clear',
                actionType: 'review_event',
                badgeIcon: currentQuickReviewMoodEmoji,
                title: '3秒ふりかえり きろく！',
                schoolId: school.school_id,
                schoolName: school.name,
                moodText: emotionVal,
                memoText: memo
              });
            }
            saveAppStateToLocalStorage();
            showChildRewardToast(`✨ 「${school.name}」を きろくしたよ！`);

            closeReviewWizard();
            renderReviewView();
            return;
          }

          // B. 行った後（3秒ふりかえり記録）の場合
          let beforeRecord = null;
          if (currentReviewPlanId) {
            const target = (AppSchema.visit_plans || []).find(p => p.plan_id === currentReviewPlanId);
            if (target) {
              beforeRecord = target.before_record || null;
              target.status = 'after';
              target.reviewed_at = new Date().toISOString();
              target.rating = currentReviewRating;
              target.review_data = {
                id: "rev_" + Date.now(),
                school_name: school.name,
                school_id: school.school_id,
                date: currentDateStr,
                event_type: eventType,
                emotion: emotionVal,
                place: placeVal,
                rating: currentReviewRating,
                memo: memo || `${emotionVal}（${eventType}）`,
                before_record: beforeRecord
              };
            }
          } else {
            if (!AppSchema.visit_plans) AppSchema.visit_plans = [];
            const newRev = {
              id: "rev_" + Date.now(),
              school_name: school.name,
              school_id: school.school_id,
              date: currentDateStr,
              event_type: eventType,
              emotion: emotionVal,
              place: placeVal,
              rating: currentReviewRating,
              memo: memo || `${emotionVal}（${eventType}）`,
              before_record: null
            };
            AppSchema.visit_plans.unshift({
              plan_id: "plan_" + Date.now(),
              school_id: school.school_id,
              school_name: school.name,
              event_id: "ev_" + Date.now(),
              event_title: `${school.name} ${eventType}`,
              event_type: eventType,
              event_date: currentDateStr,
              event_desc: memo,
              status: "after",
              before_record: null,
              reviewed_at: new Date().toISOString(),
              rating: currentReviewRating,
              review_data: newRev
            });
          }

          recordFamilyFootprint('review_event', `${school.name}（${eventType}）`, {
            school_id: school.school_id,
            actor_override: 'child',
            detail: `${emotionVal}${memo ? '・' + memo : ''}`
          });
          if (typeof addFamilyClearNotice === 'function') {
            addFamilyClearNotice({
              noticeType: 'review_clear',
              actionType: 'review_event',
              badgeIcon: currentQuickReviewMoodEmoji,
              title: '3秒ふりかえり きろく！',
              schoolId: school.school_id,
              schoolName: school.name,
              moodText: emotionVal,
              memoText: memo
            });
          }

          saveAppStateToLocalStorage();
          showChildRewardToast(`🎉 「${school.name}」のふりかえりを きろくしたよ！`);

          if (memoInput) memoInput.value = '';
          closeReviewWizard();
          renderReviewView();
        }

        // 行った後の振り返りカード描画（行く前との比較ビフォーアフター表示）
        function renderSavedReviewCards() {
          const container = document.getElementById('savedReviewCardsList');
          if (!container) return;
          container.innerHTML = '';

          // 振り返り済みのプランを抽出
          const afterPlans = (AppSchema.visit_plans || []).filter(p => p.status === 'after');

          if (afterPlans.length === 0) {
            container.innerHTML = `
      <div class="empty-reviewed-box">
        <p class="empty-title">まだ見学の振り返り記録がありません</p>
        <p class="empty-desc">
          「行く前」のイベントから「期待を記録」しておくと、<br>
          見学後に気持ちの変化を比較して振り返ることができます。
        </p>
      </div>
    `;
            return;
          }

          afterPlans.forEach(p => {
            const rev = p.review_data || {
              id: p.plan_id,
              school_name: p.school_name,
              date: p.event_date,
              event_type: p.event_type,
              emotion: "とても良かった",
              place: "教室・設備",
              rating: p.rating || 5,
              memo: p.event_desc || "楽しく見学できました。",
              before_record: p.before_record || null
            };

            const card = document.createElement('div');
            card.className = 'saved-review-item-card';
            const stars = "★".repeat(rev.rating || 5) + "☆".repeat(5 - (rev.rating || 5));

            // 行く前と行った後の比較バッジ
            let comparisonHtml = '';
            if (rev.before_record && rev.before_record.emotion) {
              comparisonHtml = `
        <div class="review-comparison-card">
          <div class="review-comparison-title">✦ 気持ちの変化（行く前 ➡️ 行った後）</div>
          <div class="review-comparison-grid">
            <div class="comp-col comp-col-before">
              <span class="comp-label">行く前：期待</span>
              <span class="comp-val">「${rev.before_record.emotion}」</span>
            </div>
            <div class="comp-arrow-divider">➡️</div>
            <div class="comp-col comp-col-after">
              <span class="comp-label">行った後：実感</span>
              <span class="comp-val">「${rev.emotion || '良かった'}」</span>
            </div>
          </div>
        </div>
      `;
            }

            card.innerHTML = `
      <div class="saved-review-header-row">
        <div class="review-school-name-block">
          <span class="review-date-badge">${rev.date}</span>
          <h4 class="review-school-name">${rev.school_name}</h4>
        </div>
        <div class="review-rating-stars">${stars}</div>
      </div>
      <div class="saved-review-pills-row">
        <span class="r-pill-tag">${rev.event_type}</span>
        ${rev.emotion ? `<span class="r-pill-tag" style="background:#FFF0F3; border-color:#FF8FAB; color:#D63384;">${rev.emotion}</span>` : ''}
        ${rev.place ? `<span class="r-pill-tag">${rev.place}</span>` : ''}
      </div>
      ${comparisonHtml}
      <p class="saved-review-memo-text">${rev.memo}</p>
    `;
            container.appendChild(card);
          });
        }

        // ==========================================
        // 8-2. おうちの方の条件設定サマリー描画（ホーム ＆ マイページ）
        // 保護者の設定条件（全10問＋フェーズ2）を子供の質問解答データと同じUIで詳細表示
        // ==========================================
        function renderParentConditionsSummary() {
          const homeEl = document.getElementById('parentHomeConditionsSummary');
          const mypageEl = document.getElementById('mypageParentConditionsSummary');
          if (homeEl) {
            homeEl.innerHTML = '';
          }
          if (!mypageEl) return;

          const prof = AppSchema.parent_profile || {};
          const cond = prof.conditions || {};

          // まだ条件設定がすべて完了していない場合
          if (!prof.is_completed) {
            mypageEl.innerHTML = `
      <div style="padding: 20px; background: #F8FAFC; border: 2px dashed #94A3B8; border-radius: 12px; text-align: center;">
        <span style="font-size: 28px; display: block; margin-bottom: 6px;">📋</span>
        <p style="font-weight: 700; margin-bottom: 12px; color: #1E293B; font-size: 15px;">希望条件が未設定です</p>
        <button type="button" class="btn-solid" onclick="startParentConditionEdit()" style="display: inline-block; padding: 10px 20px; font-weight: 800;">
          ✦ 希望条件を設定する
        </button>
      </div>
    `;
            return;
          }

          // 設問で「こだわらない」に変更された条件が足切りに残っていないか自動同期・整理
          cleanIncompatibleStrictFilters();

          // 各設定値の日本語変換マップ
          const transportMap = {
            "train": "電車利用",
            "bus": "路線バス利用",
            "school_bus": "スクールバス利用",
            "bicycle": "自転車通学",
            "walk": "徒歩通学のみ"
          };

          const tuitionMap = {
            80: "80万円未満（公立中高一貫校など）",
            100: "100万円未満（私立標準）",
            120: "120万円未満（施設充実校）",
            150: "150万円未満（大学附属・先進校）",
            0: "こだわらない（学費の上限なし）"
          };

          const genderMap = {
            "coed": "共学校のみ",
            "boys": "男子校のみ",
            "girls": "女子校のみ",
            "any": "こだわらない（共学・別学問わず）"
          };

          const categoryMap = {
            "private": "私立中高一貫校",
            "public": "公立中高一貫校",
            "national": "国立大学附属中"
          };

          const religionMap = {
            "none": "無宗教が良い",
            "christian": "キリスト教系OK",
            "buddhist": "仏教系OK",
            "any": "こだわらない（宗教教育の有無問わず）"
          };

          const univPathMap = {
            "attached": "大学附属系（のびのび没頭）",
            "prep": "進学校系（難関大受験指導）",
            "any": "こだわらない（大学附属・進学校問わず）"
          };

          const vibeMap = {
            "free": "自由・自主性",
            "stem": "理数探究",
            "support": "手厚い補習",
            "global": "グローバル英語",
            "manners": "情操礼儀",
            "both": "文武両道"
          };

          // 各条件の値の確実な取得（conditions または プロファイル直下）
          const commuteTimeVal = cond.commute_time_max !== undefined ? cond.commute_time_max : (prof.commute_time !== undefined ? prof.commute_time : 60);
          const tuitionVal = prof.tuition_cap !== undefined ? prof.tuition_cap : (cond.tuition_max !== undefined ? cond.tuition_max / 10000 : 100);
          const genderVal = prof.gender_type || cond.school_gender_type || 'any';
          const religionVal = prof.religious_pref || cond.religion_policy || 'any';
          const univPathVal = prof.university_path || cond.university_path || 'any';
          const transports = cond.transportation || prof.transport_methods || ['train', 'bicycle', 'walk'];
          const categories = cond.school_category || prof.school_categories || ['any'];
          const vibes = cond.desired_atmospheres || prof.atmosphere_keywords || ['free', 'stem'];

          const addressText = (prof.address || prof.station)
            ? `${prof.address || '東京都'}（最寄り: ${prof.station || '未設定'}）`
            : '未設定';

          const commuteText = commuteTimeVal === 0
            ? 'こだわらない（通学時間の上限なし）'
            : (commuteTimeVal ? `片道 ${commuteTimeVal} 分以内` : 'こだわらない（通学時間の上限なし）');

          const tuitionText = tuitionMap[tuitionVal] || (tuitionVal === 0 ? 'こだわらない（学費の上限なし）' : `${tuitionVal}万円未満`);
          const genderText = genderMap[genderVal] || (genderVal === 'any' ? 'こだわらない（共学・別学問わず）' : genderVal);
          const religionText = religionMap[religionVal] || (religionVal === 'any' ? 'こだわらない（宗教教育の有無問わず）' : religionVal);
          const univPathText = univPathMap[univPathVal] || (univPathVal === 'any' ? 'こだわらない（大学附属・進学校問わず）' : univPathVal);

          const strictKeyMap = {
            "location_strict": `通学圏内（最寄り: ${prof.station || '未設定'}）`,
            "commute_time_max": commuteTimeVal === 0 ? "通学時間（上限なし）" : `通学時間上限（${commuteTimeVal}分以内）`,
            "commute_time": commuteTimeVal === 0 ? "通学時間（上限なし）" : `通学時間上限（${commuteTimeVal}分以内）`,
            "tuition_max": `年間学費（${tuitionText}）`,
            "tuition": `年間学費（${tuitionText}）`,
            "school_gender_type": `学校形態（${genderText}）`,
            "gender_type": `学校形態（${genderText}）`,
            "transportation": "通学手段・範囲（自転車・徒歩含む）",
            "school_category": "学校種別",
            "religion_policy": `宗教教育（${religionText}）`,
            "religion": `宗教教育（${religionText}）`,
            "university_path": `希望進学傾向（${univPathText}）`,
            "univ_path": `希望進学傾向（${univPathText}）`,
            "atmosphere_policy": "求める校風・教育方針",
            "desired_atmospheres": "求める校風・教育方針"
          };

          // チップ生成
          const transportBadges = (transports && transports.length > 0)
            ? transports.map(t => `<span class="ans-chip-tag ans-chip-parent"># ${transportMap[t] || t}</span>`).join(' ')
            : '<span style="color:#888;">未選択</span>';

          const isCategoryAny = categories.includes('any') || categories.length === 0;
          const categoryBadges = isCategoryAny
            ? '<span class="ans-chip-tag ans-chip-parent"># こだわらない（全種別）</span>'
            : categories.map(c => `<span class="ans-chip-tag ans-chip-parent"># ${categoryMap[c] || c}</span>`).join(' ');

          const vibeBadges = (vibes && vibes.length > 0)
            ? vibes.map(v => `<span class="ans-chip-tag ans-chip-parent"># ${vibeMap[v] || v}</span>`).join(' ')
            : '<span style="color:#888;">未選択</span>';

          const strictFilters = prof.strict_filters || [];
          const strictBadges = (strictFilters && strictFilters.length > 0)
            ? strictFilters.map(k => `<span class="ans-chip-tag ans-chip-strict">🛡 ${strictKeyMap[k] || k}</span>`).join(' ')
            : '<span style="font-size:12px; color:#64748B;">（設定なし：全条件を参考値としてマッチング）</span>';

          mypageEl.innerHTML = `
    <div class="mypage-ans-status-badge">
      <span class="badge-phase" style="background:#E0E7FF; border-color:#000; color:#1E3A8A;">条件設定済み（全10問）</span>
      <span style="font-size:12px; color:#555;">右上の「✎ 条件を編集する」からいつでも再設定できます</span>
    </div>
    <div class="mypage-ans-grid">
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">🏠 ご自宅住所・最寄り駅</span>
        <div class="mypage-ans-value">${addressText}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">⏱ 通学時間の上限</span>
        <div class="mypage-ans-value">${commuteText}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">🚲 許容する通学手段</span>
        <div class="mypage-ans-value">${transportBadges}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">💰 年間学費の上限</span>
        <div class="mypage-ans-value">${tuitionText}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">🏫 希望する学校形態</span>
        <div class="mypage-ans-value">${genderText}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">🏛 希望する学校種別</span>
        <div class="mypage-ans-value">${categoryBadges}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">⛪ 宗教教育のご希望</span>
        <div class="mypage-ans-value">${religionText}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">🎓 希望する進学傾向</span>
        <div class="mypage-ans-value">${univPathText}</div>
      </div>
      <div class="mypage-ans-item">
        <span class="mypage-ans-label">🌿 求める校風・教育方針</span>
        <div class="mypage-ans-value">${vibeBadges}</div>
      </div>
      <div class="mypage-ans-item" style="border: 2px solid #FCA5A5; background: #FFF5F5;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 8px;">
          <span class="mypage-ans-label" style="color: #B91C1C; font-weight: 800; margin: 0;">🛡 【絶対に譲れない条件（足切り条件）】</span>
          <button type="button" class="btn-outline" onclick="openStrictFilterEditModal()" style="font-size: 11px; padding: 4px 10px; border-color: #DC2626; color: #DC2626; font-weight: 700; background: #fff; border-radius: 6px; cursor: pointer;">
            ✎ 譲れない条件を変更・解除する
          </button>
        </div>
        <div class="mypage-ans-value">${strictBadges}</div>
        <p style="font-size: 11px; color: #DC2626; margin: 4px 0 0 0; font-weight: 600;">
          ※ ここで指定された条件を満たさない学校は、提案候補から除外されます。
        </p>
      </div>
    </div>
  `;
        }

        // ==========================================
        // 9. マイページ：プロフィールヘッダー ＆ アイコン編集 ＆ アカウント
        // ==========================================
        function updateHouseholdIdDisplays() {
          const inputUrlEl = document.getElementById('inputGeneratedUrl');
          if (inputUrlEl) {
            inputUrlEl.value = `https://kokogaii.app/?child_access=koko_child_direct`;
          }
        }

        function renderMypageProfileHeader() {
          const isParent = currentUserMode === 'parent';
          const avatarEl = document.getElementById('mypageAvatarIcon');
          const nameEl = document.getElementById('mypageUserNameDisplay');
          const roleBadgeEl = document.getElementById('mypageUserRoleBadge');

          const avatar = isParent ? (AppSchema.parent_avatar || "👤") : (AppSchema.child_avatar || "👦");
          const name = isParent ? (AppSchema.parent_name || "未設定") : (AppSchema.child_name || "未設定");
          const roleText = isParent ? "保護者アカウント" : "お子さまアカウント";

          if (avatarEl) avatarEl.textContent = avatar;
          if (nameEl) nameEl.textContent = name;
          if (roleBadgeEl) {
            roleBadgeEl.textContent = roleText;
            roleBadgeEl.className = isParent ? "badge-role-pill parent-badge" : "badge-role-pill child-badge";
          }
        }

        // ==========================================
        // 8-3. オンボーディング＆初期アカウント登録用アバター制御
        // ==========================================
        const PARENT_AVATARS = [
          "👤", "👩", "👨", "☕", "🦉", "🌸", "🍀", "🎨", "⭐", "📚", "👓", "🌿"
        ];
        let selectedParentRegAvatar = "👤";

        const CHILD_AVATARS = [
          "👦", "👧", "🧒", "🎒", "🎓", "⭐", "🌸", "🦁", "🐱", "🎨", "⚽", "🚀", "🦉", "🍀", "🧁", "🎸"
        ];
        let selectedChildRegAvatar = "👦";

        function renderParentRegAvatarPicker() {
          const grid = document.getElementById('parentRegAvatarPickerGrid');
          const preview = document.getElementById('parentRegAvatarEmoji');
          if (!grid) return;

          if (AppSchema.parent_avatar) {
            selectedParentRegAvatar = AppSchema.parent_avatar;
          }
          if (preview) {
            preview.textContent = selectedParentRegAvatar;
          }

          const pInput = document.getElementById('pInputParentName');
          if (pInput && AppSchema.parent_name && AppSchema.parent_name !== "保護者さま") {
            pInput.value = AppSchema.parent_name.replace(/さん$/, '');
          }

          grid.innerHTML = '';
          PARENT_AVATARS.forEach(emoji => {
            const isSelected = emoji === selectedParentRegAvatar;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `avatar-choice-btn ${isSelected ? 'selected' : ''}`;
            btn.textContent = emoji;
            btn.onclick = () => {
              selectedParentRegAvatar = emoji;
              AppSchema.parent_avatar = emoji;
              if (preview) preview.textContent = emoji;
              renderParentRegAvatarPicker();
            };
            grid.appendChild(btn);
          });
        }

        function renderChildRegAvatarPicker() {
          const grid = document.getElementById('childRegAvatarPickerGrid');
          const preview = document.getElementById('childRegAvatarEmoji');
          if (!grid) return;

          if (AppSchema.child_avatar) {
            selectedChildRegAvatar = AppSchema.child_avatar;
          }
          if (preview) {
            preview.textContent = selectedChildRegAvatar;
          }

          const cInput = document.getElementById('cInputNickname');
          if (cInput && AppSchema.child_name && AppSchema.child_name !== "お子さま") {
            cInput.value = AppSchema.child_name;
          }

          grid.innerHTML = '';
          CHILD_AVATARS.forEach(emoji => {
            const isSelected = emoji === selectedChildRegAvatar;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `avatar-choice-btn ${isSelected ? 'selected' : ''}`;
            btn.textContent = emoji;
            btn.onclick = () => {
              selectedChildRegAvatar = emoji;
              AppSchema.child_avatar = emoji;
              if (preview) preview.textContent = emoji;
              renderChildRegAvatarPicker();
            };
            grid.appendChild(btn);
          });
        }

        // ==========================================
        // 8-4. 登録・質問画面の完全分離（オンボーディングモード制御）
        // （登録中・ワーク中は学校情報やAI提案予定画面などを一切写さない）
        // ==========================================
        function startParentOnboarding() {
          document.body.classList.add('onboarding-active');
          currentUserMode = 'parent';
          currentRole = 'parent';
          updateHeaderModePills('parent');

          // 他の全ビューを非表示にし、保護者画面のみ表示
          document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
          document.querySelectorAll('.role-view').forEach(view => view.classList.remove('active'));

          const view = document.getElementById('roleParentView');
          if (view) view.classList.add('active');

          const pSub = document.getElementById('parentSubInputView');
          if (pSub) pSub.classList.add('active');
          const pDash = document.getElementById('parentSubDashboardView');
          if (pDash) pDash.classList.remove('active');

          for (let i = 2; i <= 10; i++) {
            const el = document.getElementById(`pSlide${i}`);
            if (el) {
              el.style.display = 'none';
              el.classList.remove('active');
            }
          }
          const pSlidePhase2 = document.getElementById('pSlidePhase2');
          if (pSlidePhase2) { pSlidePhase2.style.display = 'none'; pSlidePhase2.classList.remove('active'); }
          const pSlideUrlToken = document.getElementById('pSlideUrlToken');
          if (pSlideUrlToken) { pSlideUrlToken.style.display = 'none'; pSlideUrlToken.classList.remove('active'); }

          const slide1 = document.getElementById('pSlide1');
          if (slide1) {
            slide1.style.display = 'block';
            slide1.classList.add('active');
          }

          parentCurrentStep = 1;
          updateParentProgressIndicator(1);
          renderParentRegAvatarPicker();

          window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function startChildOnboarding() {
          childQuizAdvancing = false;
          document.body.classList.add('onboarding-active');
          currentUserMode = 'child';
          currentRole = 'child';
          syncChildModeBodyClass('child');
          updateHeaderModePills('child');

          // 他の全ビューを非表示にし、子ども画面のみ表示
          document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
          document.querySelectorAll('.role-view').forEach(view => view.classList.remove('active'));

          const view = document.getElementById('roleChildView');
          if (view) view.classList.add('active');

          // アカウント登録をスキップし、すぐに「2択×全10問」学校スタイル診断の第1問から開始
          styleQuizAnswers = new Array(10).fill(null);
          resetChildQuestionFormIfUncompleted();
          renderChildRegAvatarPicker();
          renderChildStyleQuestion(0, 'next');

          window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function exitOnboardingMode() {
          document.body.classList.remove('onboarding-active');
        }

        function onHeaderBrandClick() {
          if (document.body.classList.contains('onboarding-active')) {
            // 登録中・ワーク中はホーム画面に遷移させない
            return;
          }
          switchAppView('home');
        }

        function updateHeaderModePills(mode) {
          const btnParent = document.getElementById('btnModeParent');
          const btnChild = document.getElementById('btnModeChild');
          const btnFamily = document.getElementById('btnModeFamily');
          if (btnParent) btnParent.classList.toggle('active', mode === 'parent');
          if (btnChild) btnChild.classList.toggle('active', mode === 'child');
          if (btnFamily) btnFamily.classList.toggle('active', mode === 'family');
        }

        const AVATAR_OPTIONS = [
          "👦", "👧", "🧒", "🎒", "🎓", "⭐", "🌸", "🦁", "🐱", "👤", "👩", "👨", "🍀", "☕", "🦉", "🎨"
        ];

        let selectedModalAvatar = "👦";

        function openProfileEditModal() {
          const modal = document.getElementById('profileEditModalOverlay');
          if (!modal) return;

          const isParent = currentUserMode === 'parent';
          selectedModalAvatar = isParent ? (AppSchema.parent_avatar || "👤") : (AppSchema.child_avatar || "👦");

          const titleEl = document.getElementById('profileEditModalTitle');
          if (titleEl) {
            titleEl.textContent = isParent ? "プロフィールを編集" : "✨ ニックネームとアイコンを決めよう！";
          }

          const nameInput = document.getElementById('editProfileNameInput');
          if (nameInput) {
            const currentName = isParent ? AppSchema.parent_name : AppSchema.child_name;
            nameInput.value = (currentName && currentName !== "保護者さま" && currentName !== "お子さま") ? currentName : "";
            nameInput.placeholder = isParent ? "例：お母さん、お父さん" : "れい：そうた、ゆい";
          }

          renderAvatarPicker();
          modal.style.display = 'flex';
        }

        function renderAvatarPicker() {
          const grid = document.getElementById('avatarPickerGrid');
          if (!grid) return;
          grid.innerHTML = '';

          AVATAR_OPTIONS.forEach(emoji => {
            const isSelected = emoji === selectedModalAvatar;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `avatar-picker-btn ${isSelected ? 'selected' : ''}`;
            btn.textContent = emoji;
            btn.onclick = () => {
              selectedModalAvatar = emoji;
              renderAvatarPicker();
            };
            grid.appendChild(btn);
          });
        }

        function closeProfileEditModal() {
          const modal = document.getElementById('profileEditModalOverlay');
          if (modal) modal.style.display = 'none';
        }

        function closeProfileEditModalOnBackdrop(e) {
          if (e.target && e.target.id === 'profileEditModalOverlay') {
            closeProfileEditModal();
          }
        }

        function saveProfileFromModal() {
          const isParent = currentUserMode === 'parent';
          const nameInput = document.getElementById('editProfileNameInput');

          const newName = nameInput ? nameInput.value.trim() : "";

          if (isParent) {
            if (newName) {
              AppSchema.parent_name = newName.endsWith("さん") ? newName : `${newName}さん`;
            } else {
              AppSchema.parent_name = "保護者さま";
            }
            AppSchema.parent_avatar = selectedModalAvatar;
          } else {
            AppSchema.child_name = newName || "お子さま";
            AppSchema.child_avatar = selectedModalAvatar;
          }

          renderMypageProfileHeader();
          closeProfileEditModal();
          saveAppStateToLocalStorage();
          alert("プロフィール設定を保存しました！");
        }

        function initMypageProfile() {
          const isParent = currentUserMode === 'parent';

          // おうちの方の条件設定：親画面のみ表示（子ども画面では非表示）
          const parentCondSection = document.getElementById('mypageParentConditionsSection');
          if (parentCondSection) {
            parentCondSection.style.display = isParent ? 'block' : 'none';
          }

          // いいねした学校、診断データ、アカウントは常時表示（子ども画面ではこの3つのみ表示）
          const favCard = document.getElementById('mypageFavoritesCard');
          if (favCard) favCard.style.display = 'block';

          // 質問回答データ：保護者画面マイページからは削除（非表示）
          const childAnswersCard = document.getElementById('mypageChildAnswersCard');
          if (childAnswersCard) {
            childAnswersCard.style.display = isParent ? 'none' : 'block';
          }

          const accountSection = document.getElementById('mypageAccountSection');
          if (accountSection) accountSection.style.display = 'block';

          renderMypageProfileHeader();
          updateHouseholdIdDisplays();
          renderParentConditionsSummary();
          renderMypageChildProfile();
        }

        function handleChildProfileUpdate(event) {
          if (event) event.preventDefault();
          const nameEl = document.getElementById('childEditName');
          const gradeEl = document.getElementById('childEditGrade');
          const name = nameEl ? nameEl.value.trim() : (AppSchema.child_name || '');
          const grade = gradeEl ? gradeEl.value : (AppSchema.child_grade || '5');

          const selectedInterests = [];
          document.querySelectorAll('input[name="mypageInterest"]:checked').forEach(chk => {
            selectedInterests.push(chk.value);
          });

          AppSchema.child_name = name;
          AppSchema.child_grade = grade;
          AppSchema.child_profile.interests = selectedInterests;

          saveAppStateToLocalStorage();
          renderMypageChildProfile();

          alert(`お子さまの情報（${name}さん・小${grade}）を更新しました！\nホーム画面の提案が再計算されます。`);

          renderHomeInterestAlternativeSchools();
        }

        // 全フォーム入力・選択状態の完全初期化（未回答のゼロ状態にする）
        function resetAllFormInputs() {
          // 保護者スライド入力欄
          const pName = document.getElementById('pInputParentName');
          if (pName) pName.value = "";
          const pAddr = document.getElementById('pInputAddress');
          if (pAddr) pAddr.value = "";
          const pStn = document.getElementById('pInputStation');
          if (pStn) pStn.value = "";
          const pCommute = document.getElementById('pInputCommute');
          if (pCommute) pCommute.value = "60";
          const pCommuteDisp = document.getElementById('valCommuteDisplay');
          if (pCommuteDisp) pCommuteDisp.textContent = "60分";

          // 保護者チェックボックス・ラジオの選択全解除
          document.querySelectorAll('#groupTransport input, #groupTuition input, #groupGender input, #groupCategory input, #groupReligion input, #groupUnivPath input, #groupAtmosphere input').forEach(input => {
            input.checked = false;
            const parentLabel = input.closest('.big-tile-checkbox');
            if (parentLabel) parentLabel.classList.remove('active');
          });

          const vibeNotice = document.getElementById('vibeCountNotice');
          if (vibeNotice) vibeNotice.textContent = "選択中: 0 / 3";

          // 子供ニックネーム・性別
          const cNick = document.getElementById('cInputNickname');
          if (cNick) cNick.value = "";

          const btnBoy = document.getElementById('btnChildGenderBoy');
          const btnGirl = document.getElementById('btnChildGenderGirl');
          const labelBoy = document.getElementById('labelChildGenderBoy');
          const labelGirl = document.getElementById('labelChildGenderGirl');
          if (btnBoy && btnGirl) {
            btnBoy.classList.remove('selected');
            btnBoy.style.border = '2px solid #CBD5E1';
            btnBoy.style.background = '#FFFFFF';
            if (labelBoy) labelBoy.style.color = '#475569';
            btnGirl.classList.remove('selected');
            btnGirl.style.border = '2px solid #CBD5E1';
            btnGirl.style.background = '#FFFFFF';
            if (labelGirl) labelGirl.style.color = '#475569';
          }

          // 子供選択ボタン・自由記述
          document.querySelectorAll('#momentOptionsGrid .moment-choice-btn, #lifestyleOptionsGrid .moment-choice-btn, #studyOptionsGrid .moment-choice-btn, #facilityOptionsGrid .moment-choice-btn, #relationOptionsGrid .moment-choice-btn').forEach(btn => {
            btn.classList.remove('active');
          });

          ['childFreeComment_step1', 'childFreeComment_q1', 'childFreeComment_q2', 'childFreeComment_q3', 'childFreeComment_q4', 'childFreeComment_q5'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = "";
          });

          const urlInput = document.getElementById('inputGeneratedUrl');
          if (urlInput) urlInput.value = "";

          renderInterestSelectionGrid();
        }

        // 動作確認・ポートフォリオ閲覧用のデモデータ（ユーザーがボタンを押したときのみロード）
        const DEMO_SAMPLE_DATA = {
          household_id: "demo_household_101",
          parent_name: "保護者（デモ）",
          parent_avatar: "👤",
          child_name: "そうた",
          child_avatar: "👦",
          child_grade: "5",
          parent_profile: {
            is_completed: true,
            custom_entered: true,
            address: "東京都世田谷区",
            station: "用賀駅",
            commute_time: 60,
            tuition_cap: 100,
            gender_type: "coed",
            school_categories: ["private"],
            religious_pref: "none",
            university_path: "prep",
            atmosphere_keywords: ["free", "stem"],
            conditions: {
              commute_time_max: 60,
              tuition_max: 1000000,
              transportation: ["train", "walk"],
              school_gender_type: "coed",
              school_category: ["private"],
              religion_policy: "none",
              university_path: "prep",
              desired_atmospheres: ["free", "stem"]
            },
            strict_filters: ["commute_time", "tuition_cap", "school_category"]
          },
          child_profile: {
            is_completed: true,
            gender: "boy",
            interests: ["interest_science_space", "interest_puzzle_math", "interest_digital_tech"],
            moment: "moment_discovery",
            lifestyle: "afterschool_lab",
            study: "study_experiment",
            facility: "place_lab",
            relation: "relation_specialist",
            free_comments: {
              step1: "宇宙やロボットのことをもっと知りたい",
              q1: "実験で新しい発見ができたとき",
              q2: "パソコン室でプログラミングしたい",
              q3: "理科の実験がたくさんある授業",
              q4: "実験設備がすごいところ",
              q5: "なんでも質問に答えてくれる面白い先生"
            }
          },
          favorites: ["sch_shibaura", "sch_sakura"],
          visit_planned_events: [],
          visit_reviews: [
            {
              school_id: "sch_shibaura",
              school_name: "芝浦工業大学附属中学校",
              event_type: "オープンキャンパス",
              visit_date: "9月20日(日)",
              rating_atmosphere: 5,
              rating_facility: 5,
              child_comment: "ものづくりラボの3Dプリンタと大きな実験室がすごかった！先輩たちも優しくプログラミングを教えてくれたよ。"
            }
          ]
        };

        // デモデータの明示的読み込み関数
        function loadDemoData() {
          if (confirm("💡 動作確認用のデモデータを読み込みますか？\n（保護者とお子さま双方のサンプル回答が入り、学校提案やAI会話提案、比較機能などをすぐにお試しいただけます）")) {
            AppSchema = JSON.parse(JSON.stringify(DEMO_SAMPLE_DATA));
            AppSchema.child_profile.style_type_key = 'A-A-A';
            AppSchema.child_profile.style_answers = ['A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A'];
            // 共有「マイ学校図鑑」のサンプル2校をセット
            AppSchema.school_zukan = [
              {
                school_id: 'sch_hiroo',
                tag: '🔬 じっけんが楽しそう',
                stamps: ['👍 いいね！'],
                added_at: new Date().toISOString()
              },
              {
                school_id: 'sch_azabu',
                tag: '🎉 行事がもりあがる',
                stamps: ['🏫 文化祭いってみる？'],
                added_at: new Date().toISOString()
              }
            ];
            SCHOOL_DATABASE.forEach(s => {
              s.is_favorite = (s.school_id === 'sch_hiroo' || s.school_id === 'sch_azabu');
            });
            ensureInitialFamilyData();
            saveAppStateToLocalStorage();
            executeSchoolMatching();
            renderMypageProfileHeader();
            renderMypageFavorites();
            renderChildSchoolZukan();
            renderParentConditionsSummary();
            renderMypageChildProfile();
            renderHomeRecommendedSchools();
            renderHomeInterestAlternativeSchools();
            renderParentDashboard();
            renderParentSummaryReviews();
            exitOnboardingMode();
            alert("💡 デモデータを読み込みました！\nホーム画面の学校提案やマイページ、AI会話提案などをぜひご覧ください。");
            switchAppView('home');
          }
        }

        // ユーザー入力データのリセット（初期化してゼロから再設定）
        function resetAppData() {
          if (confirm("入力したデータ（お名前、住所、条件、質問回答、お気に入りなど）をすべて削除して、初期状態に戻しますか？\n（ゼロから新しく設定を始める場合にご利用ください）")) {
            try {
              localStorage.removeItem(APP_STORAGE_KEY);
              localStorage.removeItem("koko_school_user_data_v4");
              localStorage.removeItem("koko_user_data_v3");
              localStorage.removeItem("koko_app_data_v1");
              localStorage.removeItem("koko_app_data_v2");
              sessionStorage.clear();
            } catch (e) { }
            AppSchema = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA));
            resetAllFormInputs();
            alert("すべてのデータを初期化しました。最初から新しく設定できます。");
            location.reload();
          }
        }

        // ==========================================
        // 9. 機能5：親向けダッシュボード ＆ AIギャップ分析
        // ==========================================
        function renderParentDashboard() {
          const container = document.getElementById('schoolDashboardContainer');
          if (!container) return;
          container.innerHTML = '';

          if (AppSchema.recommended_schools.length === 0) {
            executeSchoolMatching();
          }

          AppSchema.recommended_schools.forEach(recItem => {
            const s = recItem.school_data;
            const review = AppSchema.visit_reviews.find(r => r.school_id === s.school_id);
            const aiReport = generateAiGapAnalysisJson(s, AppSchema.parent_profile, AppSchema.child_profile, review);

            const card = document.createElement('article');
            card.className = 'dashboard-school-card';

            card.innerHTML = `
      <div class="dash-school-header">
        <div>
          <span class="badge-pass">保護者の絶対条件に合致</span>
          <h3 style="font-size:20px; font-weight:800; color:var(--color-parent-main); margin-top:4px;">${s.name}</h3>
        </div>
        <div style="text-align:right;">
          <span style="font-size:12px; color:var(--color-parent-muted); display:block;">総合マッチ度</span>
          <span style="font-size:22px; font-weight:800; color:var(--color-parent-main);">${recItem.match_score}点</span>
        </div>
      </div>

      <!-- ブロックA：学校基本スペック（客観情報） -->
      <div class="block-a-specs">
        <div class="spec-stat-item">
          <span class="spec-stat-label">ドアtoドア通学時間</span>
          <span class="spec-stat-val">約${s.calculated_commute_time || s.commute_time}分</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-label">初年度納付金</span>
          <span class="spec-stat-val">${s.tuition / 10000}万円</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-label">主要偏差値帯</span>
          <span class="spec-stat-val">${s.deviation_score}</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-label">直近合格実績</span>
          <span style="font-size:13px; font-weight:700; color:var(--color-parent-main); display:block; margin-top:4px;">${s.recent_passed_records}</span>
        </div>
      </div>

      <!-- 具体的な通学アクセス・所要時間案内 -->
      ${s.calculated_route_summary ? `
        <div class="dash-commute-route-detail" style="margin: 10px 0 16px; padding: 10px 14px; background: #EFF6FF; border: 2px solid #93C5FD; border-radius: 8px;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
            <strong style="color: #1E40AF; font-size: 13px;">🚉 ご自宅からの具体的な通学ルート・交通手段（${AppSchema.parent_profile.station || '最寄駅'}より）</strong>
            <span style="font-weight: 800; font-size: 12px; color: #1D4ED8; background: #DBEAFE; padding: 2px 8px; border-radius: 4px;">片道 約${s.calculated_commute_time || s.commute_time}分</span>
          </div>
          <p style="margin: 0; font-size: 12px; color: #1E3A8A; line-height: 1.5;">${s.calculated_route_summary}</p>
        </div>
      ` : ''}

      <!-- ブロックB：子供の振り返りシート結果 -->
      <div class="block-b-child-review">
        <div class="block-b-title">お子さまの振り返りシート結果</div>
        ${review ? `
          <div style="font-size:14px; font-weight:700; color:var(--color-child-text); margin-bottom:6px;">
            直感感情: 【${EMOTION_SIX_OPTIONS.find(e => e.code === review.first_impression_code)?.text || ""}】
          </div>
          <div style="font-size:13px; color:var(--color-child-muted); margin-bottom:6px;">
            おっ！と思った点: ${review.impressed_points.map(p => `「${p.comment}」`).join("、 ")}
          </div>
          ${review.free_memo ? `
            <div style="font-size:13px; background:#fff; padding:6px 10px; border-radius:4px; border:1px solid #BFDBFE;">
              本人の自由メモ: 「${review.free_memo}」
            </div>
          ` : ''}
        ` : `
          <div style="font-size:13px; color:var(--color-child-muted);">まだこの学校の見学振り返りシートは入力されていません。</div>
        `}
      </div>

      <!-- ブロックC：AIギャップ分析レポート（LLM生成仕様） -->
      <div class="block-c-ai-report">
        <span class="ai-report-tag">AIギャップ分析レポート（中学受験専門アドバイザー）</span>

        <div class="ai-report-item">
          <strong>見学直後の温度感の総括</strong>
          <p>${aiReport.emotion_summary}</p>
        </div>

        <div class="ai-report-item">
          <strong>見学前後の興味関心の変化や新しい発見</strong>
          <p>${aiReport.interest_gap_analysis}</p>
        </div>

        <div class="ai-report-item">
          <strong>親の希望条件と子供の実感との合致点・乖離点</strong>
          <p>${aiReport.parent_child_alignment}</p>
        </div>

        <div class="conversation-prompts-box">
          <div class="prompts-title">今夜の食卓で聞いてみよう！（ポジティブな実感を自然に引き出す対話例）</div>
          <ul class="prompt-list">
            ${aiReport.conversation_prompts.map(p => `<li>「${p}」</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

            container.appendChild(card);
          });
        }

        function generateAiGapAnalysisJson(school, parentProfile, childProfile, review) {
          const interestNames = (childProfile.interests || []).map(id => {
            const found = CHILD_INTEREST_OPTIONS.find(opt => opt.id === id);
            return found ? found.title : id;
          });
          const interestStr = interestNames.length > 0 ? interestNames.join("・") : "理科や工作";

          // 子供の自由記述からの抜粋
          const freeCommentsObj = childProfile.free_comments || {};
          const firstChildQuote = freeCommentsObj.q1 || freeCommentsObj.q2 || freeCommentsObj.step1 || "じぶんで作ったものを友だちに見てもらいたい";

          if (!review) {
            return {
              emotion_summary: "まだ見学前の段階ですが、事前の興味関心および生活希望とのマッチ度は非常に高い状態です。",
              interest_gap_analysis: `お子さまが事前に関心を示した「${interestStr}」について、学校の本格的な設備や探究型の授業スタイルが合致しています。お子さまの言葉「${firstChildQuote}」を実現できる環境が見つかっています。`,
              parent_child_alignment: `通学時間（${school.commute_time}分）や学費など保護者の絶対条件をクリアしており、安全に通学できる安心の環境です。`,
              conversation_prompts: [
                `${school.name}のパンフレットを見て、一番入ってみたい教室ややってみたいことは何かな？`,
                `「${firstChildQuote}」って話してくれたけど、あの学校ならできそうか一緒に調べてみようか？`
              ]
            };
          }

          const isPositive = review.first_impression_code <= 3;
          return {
            emotion_summary: isPositive
              ? "見学直後から非常に前向きな手応えを感じており、通学イメージが具体化しつつあります。"
              : "思っていた雰囲気とのギャップや疲労感を感じており、慎重な違和感の言語化が必要です。",
            interest_gap_analysis: isPositive
              ? `事前の興味であった「${interestStr}」に対し、実際の見学で「${review.impressed_points.map(p => p.comment).join("、 ")}」を自分の目で確かめたことで、机上のイメージがリアルな憧れへと進化しています。`
              : `事前の期待と実際の環境との間に若干のズレがあった模様です。何が自分に合わないと感じたのかを掘り下げることで、本当に大切にしたい環境軸が明確になります。`,
            parent_child_alignment: `保護者が設定した通学上限（${parentProfile.conditions.commute_time_max}分以内）を完全に満たしており、お子さまの実感とも高いレベルで合致します。学力や偏差値の議論よりも、本人の「安心感」を最優先に対話を進めるのが効果的です。`,
            conversation_prompts: [
              `今日一番「おっ！」と目が止まった${review.impressed_points[0] ? `『${review.impressed_points[0].comment}』` : "教室"}って、どんな風に見えたの？`,
              `もしあの学校の生徒になったら、毎朝どんな気持ちで登校できそうか想像できた？`
            ]
          };
        }

        function getSolidIconSvg(iconType) {
          const stroke = "currentColor";
          switch (iconType) {
            case "code":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
            case "book":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
            case "palette":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.7 1.7-1.7h2c3 0 5.5-2.5 5.5-5.5C22 6.5 17.5 2 12 2z"/></svg>`;
            case "trophy":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`;
            case "leaf":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 21 2c0 4-1.5 5.5-2.1 11.2A7 7 0 0 1 11 20z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>`;
            case "flask":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5l-5.1-10.1A2 2 0 0 1 14 9.5V2"/><line x1="8.5" y1="2" x2="15.5" y2="2"/></svg>`;
            case "map":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="8" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`;
            case "calculator":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/></svg>`;
            case "music":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
            case "utensils":
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M15 11v11"/><path d="M5 2v8a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V2"/><path d="M7 12v10"/></svg>`;
            default:
              return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>`;
          }
        }

        // ==========================================
        // 10. マイページ：質問回答データ描画 ＆ ローカルストレージ連携
        // ==========================================
        const APP_STORAGE_KEY = "koko_school_user_data_v4";

        function saveAppStateToLocalStorage() {
          try {
            const dataToSave = {
              household_id: AppSchema.household_id,
              parent_name: AppSchema.parent_name,
              parent_avatar: AppSchema.parent_avatar,
              child_name: AppSchema.child_name,
              child_avatar: AppSchema.child_avatar,
              child_grade: AppSchema.child_grade,
              child_profile: AppSchema.child_profile,
              parent_profile: AppSchema.parent_profile,
              favorites: AppSchema.favorites,
              visit_planned_events: AppSchema.visit_planned_events,
              visit_reviews: AppSchema.visit_reviews,
              family_posts: AppSchema.family_posts,
              family_footprints: AppSchema.family_footprints,
              school_zukan: AppSchema.school_zukan || []
            };
            localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(dataToSave));
          } catch (e) {
            console.warn("localStorage save failed", e);
          }
        }

        function loadAppStateFromLocalStorage() {
          try {
            // 過去の開発時テストデータ（「いろは」「荒川沖駅」「茨城県土浦市」など）の古いキーを自動クリア
            try {
              localStorage.removeItem("koko_app_data_v1");
              localStorage.removeItem("koko_app_data_v2");
              localStorage.removeItem("koko_user_data_v3");
            } catch (e) { }

            const saved = localStorage.getItem(APP_STORAGE_KEY);
            if (!saved) {
              // 初回アクセス時：一切サンプルの事前入力をロードせず、完全に未回答の状態で開始
              AppSchema = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA));
              resetAllFormInputs();
              return;
            }

            const parsed = JSON.parse(saved);
            if (parsed.household_id) AppSchema.household_id = parsed.household_id;
            if (parsed.parent_name) AppSchema.parent_name = parsed.parent_name;
            if (parsed.parent_avatar) AppSchema.parent_avatar = parsed.parent_avatar;
            if (parsed.child_name) AppSchema.child_name = parsed.child_name;
            if (parsed.child_avatar) AppSchema.child_avatar = parsed.child_avatar;
            if (parsed.child_grade) AppSchema.child_grade = parsed.child_grade;

            if (parsed.child_profile && parsed.child_profile.is_completed) {
              AppSchema.child_profile = Object.assign(AppSchema.child_profile, parsed.child_profile);
              AppSchema.child_profile.is_completed = true;
            } else {
              AppSchema.child_profile = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA.child_profile));
              AppSchema.child_name = "";
            }

            if (parsed.parent_profile && parsed.parent_profile.is_completed) {
              AppSchema.parent_profile = Object.assign(AppSchema.parent_profile, parsed.parent_profile);
              AppSchema.parent_profile.is_completed = true;
            } else {
              AppSchema.parent_profile = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA.parent_profile));
              AppSchema.parent_name = "";
            }

            if (Array.isArray(parsed.favorites)) AppSchema.favorites = parsed.favorites;
            if (Array.isArray(parsed.visit_planned_events)) AppSchema.visit_planned_events = parsed.visit_planned_events;
            if (Array.isArray(parsed.visit_reviews)) AppSchema.visit_reviews = parsed.visit_reviews;
            if (Array.isArray(parsed.family_posts)) AppSchema.family_posts = parsed.family_posts;
            if (Array.isArray(parsed.family_footprints)) AppSchema.family_footprints = parsed.family_footprints;
            if (Array.isArray(parsed.school_zukan)) {
              AppSchema.school_zukan = parsed.school_zukan;
              const zIds = new Set(parsed.school_zukan.map(e => e.school_id));
              SCHOOL_DATABASE.forEach(s => { s.is_favorite = zIds.has(s.school_id); });
            }
            if (parsed.child_footprint_settings && typeof parsed.child_footprint_settings === 'object') {
              AppSchema.child_footprint_settings = {
                is_configured: !!parsed.child_footprint_settings.is_configured,
                allowed_actions: Object.assign(
                  {},
                  DEFAULT_EMPTY_SCHEMA.child_footprint_settings.allowed_actions,
                  parsed.child_footprint_settings.allowed_actions || {}
                )
              };
            }
          } catch (e) {
            console.warn("localStorage load failed", e);
            AppSchema = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA));
            resetAllFormInputs();
          }
        }

        function renderMypageChildProfile() {
          // 子どものマイページ「質問解答データ」は「✎ 回答を編集する」ボタンの表示のみとする
          const editBtnEl = document.getElementById('btnEditChildAnswersMypage');
          if (editBtnEl) {
            editBtnEl.style.display = 'inline-block';
          }
          const container = document.getElementById('mypageChildAnswersSummary');
          if (container) {
            container.innerHTML = '';
            container.style.display = 'none';
          }
        }

        // ==========================================
        // 11. 初期化 & テーマ設定（レトロポップ固定）
        // ==========================================
        function initDesignTheme() {
          document.body.className = '';
          document.body.classList.add('theme-retro');
        }

        function switchDesignTheme(themeName) {
          initDesignTheme();
        }

        document.addEventListener('DOMContentLoaded', () => {
          loadAppStateFromLocalStorage();
          initDesignTheme();

          const welcomeBtn = document.getElementById('btnWelcomeStart');
          if (welcomeBtn) {
            welcomeBtn.onclick = startAppFromWelcome;
          }

          renderParentRegAvatarPicker();
          renderChildRegAvatarPicker();

          const urlParams = new URLSearchParams(window.location.search);
          const isChildParam = urlParams.get('mode') === 'child' || urlParams.get('role') === 'child' || urlParams.get('child_access') || window.location.hash === '#child';

          if (isChildParam) {
            // 子ども専用URLでアクセスされた場合
            currentUserMode = 'child';
            updateHeaderModePills('child');

            if (!isChildConfigured()) {
              // 子どものアカウント登録・ワーク画面のみを表示（学校情報やAI提案は一切写さない）
              startChildOnboarding();
            } else {
              exitOnboardingMode();
              switchAppView('home');
            }
          } else {
            // 保護者画面としてアクセスされた場合（リンクを開いた時）
            currentUserMode = 'parent';
            updateHeaderModePills('parent');

            const viewParam = urlParams.get('view');
            if (viewParam) {
              exitOnboardingMode();
              switchAppView(viewParam);
            } else {
              // リンクを開いた時は、まずはKokoのロゴとサブタイトル「ここでいい」から、「ここがいい」へ。のみを表示
              showWelcomeView();
            }
          }

          if (isParentConfigured() && isChildConfigured()) {
            executeSchoolMatching();
          } else {
            AppSchema.recommended_schools = [];
          }

          renderMypageProfileHeader();
          renderParentConditionsSummary();
          renderMypageChildProfile();
          renderChildSchoolZukan();
          ensureInitialFamilyData();
        });

        // ==========================================
        // 12. 親子画面（① 親子のつぶやき機能 ＆ ② 足跡機能 ＆ 子どもの足跡公開カテゴリー制限）
        // ==========================================
        let currentFamilySubTab = 'murmur'; // 'murmur' | 'footprint'
        let currentFootprintFilter = 'all'; // 'all' | 'parent' | 'child'
        let openReplyPostIds = {};          // 返信入力欄を開いている投稿IDマップ
        let familyViewerSelectedInSession = false; // 親子画面を最初に開いた際のユーザー確認フラグ
        let familyCurrentViewerRole = null;        // 'child' | 'parent'

        // 子どもが足跡として残すか選べるカテゴリー定義（3カテゴリー・全5行動）
        const CHILD_FOOTPRINT_CATEGORY_GROUPS = [
          {
            categoryId: 'cat_murmur',
            categoryTitle: '💬 つぶやきのリアクション',
            categoryIcon: '💬',
            items: [
              { actionType: 'like_post', icon: '♥', label: 'つぶやきにいいねをした' },
              { actionType: 'reply_post', icon: '💬', label: 'つぶやきに返信した' }
            ]
          },
          {
            categoryId: 'cat_school',
            categoryTitle: '🏫 学校チェック・お気に入り',
            categoryIcon: '🏫',
            items: [
              { actionType: 'favorite_school', icon: '★', label: '学校をお気に入り登録した' },
              { actionType: 'view_school', icon: '🏫', label: '学校の詳細画面を確認した' }
            ]
          },
          {
            categoryId: 'cat_event',
            categoryTitle: '📝 イベント・見学の記録',
            categoryIcon: '📝',
            items: [
              { actionType: 'review_event', icon: '📝', label: 'イベントの振り返りを入力した' }
            ]
          }
        ];

        function ensureChildFootprintSettings() {
          if (!AppSchema.child_footprint_settings || typeof AppSchema.child_footprint_settings !== 'object') {
            AppSchema.child_footprint_settings = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA.child_footprint_settings));
          }
          if (!AppSchema.child_footprint_settings.allowed_actions) {
            AppSchema.child_footprint_settings.allowed_actions = JSON.parse(JSON.stringify(DEFAULT_EMPTY_SCHEMA.child_footprint_settings.allowed_actions));
          }
          return AppSchema.child_footprint_settings;
        }

        function isChildFootprintActionAllowed(actionType) {
          const settings = ensureChildFootprintSettings();
          if (settings.allowed_actions[actionType] === undefined) return true;
          return !!settings.allowed_actions[actionType];
        }

        // 親子画面を最初に開いた時のユーザー選択（「子ども」か「保護者」か）
        function selectFamilyViewerRole(role) {
          familyCurrentViewerRole = role === 'child' ? 'child' : 'parent';
          familyActiveActor = familyCurrentViewerRole;

          const whoStep = document.getElementById('familyWhoStep');
          const childSetupStep = document.getElementById('familyChildFootprintSetupStep');

          if (familyCurrentViewerRole === 'child') {
            // 子どもだった場合は、足跡として残すものをカテゴリー別に選択する画面へ進む
            if (whoStep) whoStep.style.display = 'none';
            if (childSetupStep) childSetupStep.style.display = 'block';
            renderChildFootprintCategorySelectionUI();
          } else {
            // 保護者だった場合はそのまま親子画面メインへ入る
            familyViewerSelectedInSession = true;
            enterFamilyMainContent();
          }
        }

        function backToFamilyWhoStep() {
          const whoStep = document.getElementById('familyWhoStep');
          const childSetupStep = document.getElementById('familyChildFootprintSetupStep');
          if (whoStep) whoStep.style.display = 'block';
          if (childSetupStep) childSetupStep.style.display = 'none';
        }

        function openFamilyUserSelectGate() {
          const gateEl = document.getElementById('familyEntryGateContainer');
          const mainEl = document.getElementById('familyMainContentContainer');
          const whoStep = document.getElementById('familyWhoStep');
          const childSetupStep = document.getElementById('familyChildFootprintSetupStep');

          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');
          const gateChildAvatar = document.getElementById('gateChildAvatar');
          const gateParentAvatar = document.getElementById('gateParentAvatar');
          if (gateChildAvatar) gateChildAvatar.textContent = cInfo.avatar;
          if (gateParentAvatar) gateParentAvatar.textContent = pInfo.avatar;

          if (gateEl) gateEl.style.display = 'block';
          if (mainEl) mainEl.style.display = 'none';
          if (whoStep) whoStep.style.display = 'block';
          if (childSetupStep) childSetupStep.style.display = 'none';
        }

        function openChildFootprintCategoryModal() {
          // 子ども自身がいつでも足跡の制限設定を変更できるように設定画面を開く
          familyCurrentViewerRole = 'child';
          familyActiveActor = 'child';
          const gateEl = document.getElementById('familyEntryGateContainer');
          const mainEl = document.getElementById('familyMainContentContainer');
          const whoStep = document.getElementById('familyWhoStep');
          const childSetupStep = document.getElementById('familyChildFootprintSetupStep');

          if (gateEl) gateEl.style.display = 'block';
          if (mainEl) mainEl.style.display = 'none';
          if (whoStep) whoStep.style.display = 'none';
          if (childSetupStep) childSetupStep.style.display = 'block';
          renderChildFootprintCategorySelectionUI();
        }

        function toggleChildFootprintActionItem(actionType) {
          const settings = ensureChildFootprintSettings();
          settings.allowed_actions[actionType] = !settings.allowed_actions[actionType];
          saveAppStateToLocalStorage();
          renderChildFootprintCategorySelectionUI();
        }

        function toggleChildFootprintCategoryGroup(categoryId) {
          const settings = ensureChildFootprintSettings();
          const group = CHILD_FOOTPRINT_CATEGORY_GROUPS.find(g => g.categoryId === categoryId);
          if (!group) return;
          const allEnabled = group.items.every(it => !!settings.allowed_actions[it.actionType]);
          const nextState = !allEnabled;
          group.items.forEach(it => {
            settings.allowed_actions[it.actionType] = nextState;
          });
          saveAppStateToLocalStorage();
          renderChildFootprintCategorySelectionUI();
        }

        function setAllChildFootprintCategories(enableAll) {
          const settings = ensureChildFootprintSettings();
          CHILD_FOOTPRINT_CATEGORY_GROUPS.forEach(group => {
            group.items.forEach(it => {
              settings.allowed_actions[it.actionType] = !!enableAll;
            });
          });
          saveAppStateToLocalStorage();
          renderChildFootprintCategorySelectionUI();
        }

        function renderChildFootprintCategorySelectionUI() {
          const box = document.getElementById('familyChildFootprintCategoriesBox');
          if (!box) return;
          const settings = ensureChildFootprintSettings();

          box.innerHTML = CHILD_FOOTPRINT_CATEGORY_GROUPS.map(group => {
            const allChecked = group.items.every(it => !!settings.allowed_actions[it.actionType]);
            const someChecked = group.items.some(it => !!settings.allowed_actions[it.actionType]);

            return `
              <div class="fp-category-group-card ${someChecked ? 'has-active' : ''}">
                <div class="fp-category-group-header" onclick="toggleChildFootprintCategoryGroup('${group.categoryId}')">
                  <div class="fp-category-group-title-wrap">
                    <span class="fp-category-title">${group.categoryTitle}</span>
                  </div>
                  <button type="button" class="fp-category-toggle-pill ${allChecked ? 'on' : 'off'}" onclick="event.stopPropagation(); toggleChildFootprintCategoryGroup('${group.categoryId}')">
                    ${allChecked ? '✓ まとめてON' : 'まとめて選択'}
                  </button>
                </div>

                <div class="fp-category-items-list">
                  ${group.items.map(it => {
                    const isAllowed = !!settings.allowed_actions[it.actionType];
                    return `
                      <label class="fp-action-choice-row ${isAllowed ? 'checked' : ''}" onclick="event.preventDefault(); toggleChildFootprintActionItem('${it.actionType}')">
                        <span class="fp-action-check-circle ${isAllowed ? 'on' : ''}">${isAllowed ? '✓' : ''}</span>
                        <span class="fp-action-item-icon">${it.icon}</span>
                        <span class="fp-action-item-label">${it.label}</span>
                        <span class="fp-action-state-badge ${isAllowed ? 'on' : 'off'}">${isAllowed ? '残す' : '残さない'}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('');
        }

        function confirmChildFootprintSettingsAndEnter() {
          const settings = ensureChildFootprintSettings();
          settings.is_configured = true;
          familyViewerSelectedInSession = true;
          saveAppStateToLocalStorage();
          enterFamilyMainContent();
        }

        function enterFamilyMainContent() {
          const gateEl = document.getElementById('familyEntryGateContainer');
          const mainEl = document.getElementById('familyMainContentContainer');
          if (gateEl) gateEl.style.display = 'none';
          if (mainEl) mainEl.style.display = 'block';

          updateFamilyViewerStatusBar();
          renderFamilyActorBar();
          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
          renderFamilyCumulativeStats();
        }

        function updateFamilyViewerStatusBar() {
          const role = familyCurrentViewerRole || familyActiveActor || 'parent';
          const info = getActorDisplayInfo(role);
          const emojiEl = document.getElementById('familyViewerBadgeEmoji');
          const textEl = document.getElementById('familyViewerBadgeText');
          const btnFpSettings = document.getElementById('btnOpenChildFpSettings');

          if (emojiEl) emojiEl.textContent = info.avatar;
          if (textEl) textEl.textContent = `${info.name}`;
          // 足跡の制限設定ボタンは子ども自身のみ操作可能
          if (btnFpSettings) {
            btnFpSettings.style.display = role === 'child' ? 'inline-flex' : 'none';
          }
        }

        function escapeFamilyHtml(str) {
          if (!str) return '';
          return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
        }

        function getActorDisplayInfo(role) {
          const isParent = role === 'parent';
          if (isParent) {
            const rawName = (AppSchema.parent_name || '').trim().replace(/さん$/, '');
            const displayName = (rawName && rawName !== '未設定' && rawName !== '保護者さま' && rawName !== '保護者（デモ）')
              ? rawName
              : 'おうちの人';
            return {
              role: 'parent',
              name: displayName,
              handle: '@parent',
              avatar: AppSchema.parent_avatar || '👩',
              roleLabel: '保護者'
            };
          } else {
            const rawName = (AppSchema.child_name || '').trim();
            const displayName = (rawName && rawName !== '未設定' && rawName !== 'お子さま')
              ? rawName
              : 'こども';
            return {
              role: 'child',
              name: displayName,
              handle: '@child',
              avatar: AppSchema.child_avatar || '👦',
              roleLabel: '子ども'
            };
          }
        }

        // ibaraki-frogs-8th.vercel.app 準拠の行動定義・リアクション定義・フィルター状態
        const FAMILY_ACTION_TYPES = {
          murmur: { type: 'murmur', label: 'つぶやき・ひとこと', icon: '💬', defaultUnit: '件' },
          view_school: { type: 'view_school', label: '学校の詳細画面を確認', icon: '🏫', defaultUnit: '校' },
          favorite_school: { type: 'favorite_school', label: '学校をお気に入り登録', icon: '★', defaultUnit: '校' },
          review_event: { type: 'review_event', label: 'イベントの振り返りを入力', icon: '📝', defaultUnit: '回' },
          like_post: { type: 'like_post', label: 'つぶやきにいいね', icon: '♥', defaultUnit: '回' },
          reply_post: { type: 'reply_post', label: 'つぶやきに返信', icon: '💬', defaultUnit: '件' },
          other: { type: 'other', label: 'その他', icon: '✨', defaultUnit: '回' }
        };

        const FAMILY_REACTION_EMOJIS = ['👍', '👏', '🚀', '🔥', '👀'];

        let familyTimelineScope = 'all';   // 'all' (すべての活動) | 'my' (自分の報告)
        let familyFilterMember = 'all';    // 'all' | 'child' | 'parent'
        let familyFilterAction = 'all';    // 'all' | actionType
        let familyFilterDate = null;       // null | 'YYYY-MM-DD'
        let familySearchKeyword = '';      // キーワード検索
        let detailDrawerPostId = null;     // 詳細＆フィードバックモーダル中の投稿ID
        let pendingDeletePostId = null;    // 削除確認モーダル中の投稿ID

        function getTodayIsoDateStr(offsetDays = 0) {
          const d = new Date();
          if (offsetDays) d.setDate(d.getDate() + offsetDays);
          const y = d.getFullYear();
          const m = String(d.getMonth() + 1).padStart(2, '0');
          const day = String(d.getDate()).padStart(2, '0');
          return `${y}-${m}-${day}`;
        }

        function formatJapaneseDateWithWeekday(dateStr, shortMode = false) {
          if (!dateStr) return '';
          const parts = String(dateStr).split('-').map(Number);
          if (parts.length !== 3 || !parts[0]) return dateStr;
          const [y, m, d] = parts;
          const dt = new Date(y, m - 1, d);
          const w = ['日', '月', '火', '水', '木', '金', '土'][dt.getDay()] || '';
          if (shortMode) return `${m}/${d}(${w})`;
          return `${y}年${m}月${d}日 (${w})`;
        }

        function formatFamilyTimestamp(isoStr) {
          if (!isoStr) return 'たった今';
          const d = new Date(isoStr);
          if (isNaN(d.getTime())) return isoStr;
          const now = new Date();
          const diffSec = Math.floor((now - d) / 1000);
          const month = d.getMonth() + 1;
          const day = d.getDate();
          const hours = String(d.getHours()).padStart(2, '0');
          const mins = String(d.getMinutes()).padStart(2, '0');

          if (diffSec < 60) return 'たった今';
          if (diffSec < 3600) return `${Math.floor(diffSec / 60)}分前`;
          if (diffSec < 86400 && d.getDate() === now.getDate()) return `${hours}:${mins}`;
          return `${month}/${day} ${hours}:${mins}`;
        }

        function getPostActionLabel(post) {
          if (!post) return 'つぶやき';
          if (post.actionType === 'other' && post.customActionName) {
            return `✨ ${post.customActionName}`;
          }
          const def = FAMILY_ACTION_TYPES[post.actionType] || FAMILY_ACTION_TYPES.murmur;
          return `${def.icon} ${def.label}`;
        }

        // 通算〇回目の自動計算（同じメンバー・同じ行動種別で時系列何回目か）
        function getPostCumulativeOrder(targetPost, allPosts) {
          const list = (allPosts || AppSchema.family_posts || []).filter(p => {
            if (p.authorRole !== targetPost.authorRole) return false;
            const pType = p.actionType || 'murmur';
            const tType = targetPost.actionType || 'murmur';
            if (tType === 'other') {
              return pType === 'other' && (p.customActionName || '') === (targetPost.customActionName || '');
            }
            return pType === tType;
          }).sort((a, b) => {
            const da = a.date || (a.createdAt ? a.createdAt.slice(0, 10) : '');
            const db = b.date || (b.createdAt ? b.createdAt.slice(0, 10) : '');
            if (da !== db) return da.localeCompare(db);
            return (a.createdAt || '').localeCompare(b.createdAt || '');
          });
          const idx = list.findIndex(p => p.id === targetPost.id);
          const dateStr = targetPost.date || (targetPost.createdAt ? targetPost.createdAt.slice(0, 10) : getTodayIsoDateStr(0));
          return {
            order: idx >= 0 ? idx + 1 : 1,
            total: list.length,
            dateStr: dateStr,
            formattedDate: formatJapaneseDateWithWeekday(dateStr, true)
          };
        }

        // プロトタイプとしてすぐ体験できるよう、初期サンプルデータを用意
        function ensureInitialFamilyData() {
          const now = Date.now();
          const todayStr = getTodayIsoDateStr(0);
          const yesterdayStr = getTodayIsoDateStr(-1);
          if (!Array.isArray(AppSchema.family_posts) || AppSchema.family_posts.length === 0) {
            const pInfo = getActorDisplayInfo('parent');
            const cInfo = getActorDisplayInfo('child');
            AppSchema.family_posts = [
              {
                id: 'post_notice_sample_1',
                isClearNotice: true,
                noticeType: 'zukan_add',
                noticeBadgeIcon: '📖',
                noticeTitle: 'マイ図鑑についか！',
                authorRole: 'child',
                authorName: cInfo.name,
                authorAvatar: cInfo.avatar,
                date: todayStr,
                actionType: 'favorite_school',
                value: 1,
                unit: '校',
                schoolId: 'sch_hiroo',
                targetName: '広尾学園中学校',
                content: `${cInfo.name}さんが新しい学校「広尾学園中学校」を『マイ図鑑』についかしました！`,
                createdAt: new Date(now - 1000 * 60 * 35).toISOString(),
                likes: [],
                reactions: {},
                replies: []
              },
              {
                id: 'post_sample_1',
                authorRole: 'child',
                authorName: cInfo.name,
                authorAvatar: cInfo.avatar,
                date: todayStr,
                actionType: 'view_school',
                value: 1,
                unit: '校',
                schoolId: 'sch_shibaura',
                targetName: '芝浦工業大学附属中学校',
                content: '芝浦工業大学附属中学校のページを見てみたら、3Dプリンターやロボットを作れる部屋があってすごくおもしろそうだったよ！一度見にいってみたいな。',
                createdAt: new Date(now - 1000 * 60 * 95).toISOString(),
                likes: ['parent'],
                reactions: { '👍': ['parent'], '🚀': ['child'] },
                replies: [
                  {
                    id: 'reply_sample_1',
                    authorRole: 'parent',
                    authorName: pInfo.name,
                    authorAvatar: pInfo.avatar,
                    content: 'いいね！来月のものづくり体験＆説明会、一緒に予約して行ってみようか😊',
                    createdAt: new Date(now - 1000 * 60 * 60).toISOString()
                  }
                ]
              },
              {
                id: 'post_sample_2',
                authorRole: 'parent',
                authorName: pInfo.name,
                authorAvatar: pInfo.avatar,
                date: yesterdayStr,
                actionType: 'murmur',
                value: 1,
                unit: '件',
                content: 'いつも塾や学校の宿題がんばってるね！気になる学校があったら、いつでもここに記録・つぶやいて教えてね。',
                createdAt: new Date(now - 1000 * 60 * 240).toISOString(),
                likes: ['child'],
                reactions: { '👏': ['child'], '🔥': ['parent'] },
                replies: []
              }
            ];
          } else {
            // 既存データに date / actionType / reactions 等がない場合は補完
            AppSchema.family_posts.forEach(p => {
              if (!p.date) p.date = p.createdAt ? p.createdAt.slice(0, 10) : todayStr;
              if (!p.actionType) p.actionType = 'murmur';
              if (p.value === undefined) p.value = 1;
              if (!p.unit) p.unit = (FAMILY_ACTION_TYPES[p.actionType] || FAMILY_ACTION_TYPES.murmur).defaultUnit;
              if (!p.reactions || typeof p.reactions !== 'object') p.reactions = {};
            });
          }

          if (!Array.isArray(AppSchema.family_footprints) || AppSchema.family_footprints.length === 0) {
            const pInfo = getActorDisplayInfo('parent');
            const cInfo = getActorDisplayInfo('child');
            AppSchema.family_footprints = [
              {
                id: 'fp_sample_1',
                actorRole: 'child',
                actorName: cInfo.name,
                actorAvatar: cInfo.avatar,
                date: todayStr,
                actionType: 'review_event',
                value: 1,
                unit: '回',
                targetName: '芝浦工業大学附属中学校（オープンキャンパス）',
                detail: '感想：「ものづくりラボの3Dプリンタと大きな実験室がすごかった！」',
                schoolId: 'sch_shibaura',
                createdAt: new Date(now - 1000 * 60 * 30).toISOString()
              },
              {
                id: 'fp_sample_2',
                actorRole: 'parent',
                actorName: pInfo.name,
                actorAvatar: pInfo.avatar,
                date: todayStr,
                actionType: 'reply_post',
                value: 1,
                unit: '件',
                targetName: '「芝浦工業大学附属中学校のページを見てみたら…」のつぶやき',
                detail: '返信：「いいね！来月のものづくり体験＆説明会、一緒に予約して行ってみようか😊」',
                schoolId: null,
                createdAt: new Date(now - 1000 * 60 * 60).toISOString()
              },
              {
                id: 'fp_sample_3',
                actorRole: 'parent',
                actorName: pInfo.name,
                actorAvatar: pInfo.avatar,
                date: todayStr,
                actionType: 'like_post',
                value: 1,
                unit: '回',
                targetName: '「芝浦工業大学附属中学校のページを見てみたら…」のつぶやき',
                detail: '',
                schoolId: null,
                createdAt: new Date(now - 1000 * 60 * 65).toISOString()
              },
              {
                id: 'fp_sample_4',
                actorRole: 'child',
                actorName: cInfo.name,
                actorAvatar: cInfo.avatar,
                date: todayStr,
                actionType: 'favorite_school',
                value: 1,
                unit: '校',
                targetName: '芝浦工業大学附属中学校',
                detail: '',
                schoolId: 'sch_shibaura',
                createdAt: new Date(now - 1000 * 60 * 100).toISOString()
              },
              {
                id: 'fp_sample_5',
                actorRole: 'child',
                actorName: cInfo.name,
                actorAvatar: cInfo.avatar,
                date: yesterdayStr,
                actionType: 'view_school',
                value: 1,
                unit: '校',
                targetName: '広尾学園中学校',
                detail: '',
                schoolId: 'sch_hiroo',
                createdAt: new Date(now - 1000 * 60 * 130).toISOString()
              }
            ];
          } else {
            AppSchema.family_footprints.forEach(fp => {
              if (!fp.date) fp.date = fp.createdAt ? fp.createdAt.slice(0, 10) : todayStr;
              if (fp.value === undefined) fp.value = 1;
              if (!fp.unit) fp.unit = (FAMILY_ACTION_TYPES[fp.actionType] || FAMILY_ACTION_TYPES.murmur).defaultUnit;
            });
          }
        }

        // 5つの行動を記録する足跡関数
        // actionType: 'like_post' | 'reply_post' | 'favorite_school' | 'view_school' | 'review_event'
        function recordFamilyFootprint(actionType, targetName, extra = {}) {
          ensureInitialFamilyData();
          const role = extra.actor_override || getCurrentActorRole();
          const actor = getActorDisplayInfo(role);

          // 子どもの行動の場合、子ども自身が選択していないカテゴリーの足跡は記録しない
          if (actor.role === 'child' && !isChildFootprintActionAllowed(actionType)) {
            return;
          }

          const def = FAMILY_ACTION_TYPES[actionType] || FAMILY_ACTION_TYPES.murmur;
          const dateStr = extra.date || getTodayIsoDateStr(0);

          const newFp = {
            id: 'fp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            actorRole: actor.role,
            actorName: actor.name,
            actorAvatar: actor.avatar,
            date: dateStr,
            actionType: actionType,
            customActionName: extra.custom_action_name || null,
            value: extra.value !== undefined ? Number(extra.value) : 1,
            unit: extra.unit || def.defaultUnit,
            targetName: targetName || '',
            detail: extra.detail || '',
            schoolId: extra.school_id || null,
            createdAt: new Date().toISOString()
          };

          if (!Array.isArray(AppSchema.family_footprints)) {
            AppSchema.family_footprints = [];
          }
          AppSchema.family_footprints.unshift(newFp);

          // 最大100件まで保持
          if (AppSchema.family_footprints.length > 100) {
            AppSchema.family_footprints = AppSchema.family_footprints.slice(0, 100);
          }

          saveAppStateToLocalStorage();
          updateFamilyTabBadges();
          if (currentUserMode === 'family') {
            renderFamilyFootprints();
            renderFamilyCumulativeStats();
          }
        }

        let lastPoppedPostId = null;
        let lastPoppedLikePostId = null;

        function setFamilyActiveActor(role) {
          familyActiveActor = role === 'child' ? 'child' : 'parent';
          familyCurrentViewerRole = familyActiveActor;
          updateFamilyViewerStatusBar();
          renderFamilyActorBar();
          renderFamilyTimeline();
          renderFamilyFootprints();
          renderFamilyCumulativeStats();
        }

        function renderFamilyActorBar() {
          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');

          const btnP = document.getElementById('btnFamilyActorParent');
          const btnC = document.getElementById('btnFamilyActorChild');
          if (btnP) btnP.classList.toggle('active', familyActiveActor === 'parent');
          if (btnC) btnC.classList.toggle('active', familyActiveActor === 'child');

          const pAvatarEl = document.getElementById('familyActorParentAvatar');
          const pNameEl = document.getElementById('familyActorParentName');
          const cAvatarEl = document.getElementById('familyActorChildAvatar');
          const cNameEl = document.getElementById('familyActorChildName');

          if (pAvatarEl) pAvatarEl.textContent = pInfo.avatar;
          if (pNameEl) pNameEl.textContent = pInfo.name;
          if (cAvatarEl) cAvatarEl.textContent = cInfo.avatar;
          if (cNameEl) cNameEl.textContent = cInfo.name;
        }

        function switchFamilySubTab(tabName) {
          currentFamilySubTab = tabName === 'footprint' ? 'footprint' : 'murmur';
          const tabMurmur = document.getElementById('tabFamilyMurmur');
          const tabFootprint = document.getElementById('tabFamilyFootprint');
          const panelMurmur = document.getElementById('familyMurmurPanel');
          const panelFootprint = document.getElementById('familyFootprintPanel');

          if (tabMurmur) tabMurmur.classList.toggle('active', currentFamilySubTab === 'murmur');
          if (tabFootprint) tabFootprint.classList.toggle('active', currentFamilySubTab === 'footprint');

          if (panelMurmur) panelMurmur.style.display = currentFamilySubTab === 'murmur' ? 'block' : 'none';
          if (panelFootprint) panelFootprint.style.display = currentFamilySubTab === 'footprint' ? 'block' : 'none';

          if (currentFamilySubTab === 'murmur') {
            renderFamilyTimeline();
          } else {
            renderFamilyFootprints();
          }
        }

        // ==========================================
        // 絞り込みフィルター（すべての活動 / 自分の報告 / キーワード / メンバー / 行動種別 / 実施日）
        // ==========================================
        function setFamilyTimelineScope(scope) {
          familyTimelineScope = scope === 'my' ? 'my' : 'all';
          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
        }

        function handleFamilySearchInput(val) {
          familySearchKeyword = (val || '').trim();
          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
        }

        function handleFamilyMemberFilterChange(val) {
          familyFilterMember = val || 'all';
          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
        }

        function handleFamilyActionFilterChange(val) {
          familyFilterAction = val || 'all';
          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
        }

        function toggleFamilyDateFilter(dateStr, ev) {
          if (ev) ev.stopPropagation();
          familyFilterDate = (familyFilterDate === dateStr) ? null : dateStr;
          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
        }

        function resetAllFamilyFilters() {
          familyTimelineScope = 'all';
          familyFilterMember = 'all';
          familyFilterAction = 'all';
          familyFilterDate = null;
          familySearchKeyword = '';
          currentFootprintFilter = 'all';

          const searchInp = document.getElementById('familySearchKeywordInput');
          if (searchInp) searchInp.value = '';
          const memSel = document.getElementById('familyFilterMemberSelect');
          if (memSel) memSel.value = 'all';
          const actSel = document.getElementById('familyFilterActionSelect');
          if (actSel) actSel.value = 'all';

          syncFamilyFilterUI();
          renderFamilyTimeline();
          renderFamilyFootprints();
        }

        function syncFamilyFilterUI() {
          const btnAll = document.getElementById('btnFamilyScopeAll');
          const btnMy = document.getElementById('btnFamilyScopeMy');
          if (btnAll) btnAll.classList.toggle('active', familyTimelineScope === 'all');
          if (btnMy) btnMy.classList.toggle('active', familyTimelineScope === 'my');

          const hasFilter = familyTimelineScope !== 'all' || familyFilterMember !== 'all' || familyFilterAction !== 'all' || !!familyFilterDate || !!familySearchKeyword;
          const resetBtn = document.getElementById('btnResetFamilyFilters');
          if (resetBtn) resetBtn.style.display = hasFilter ? 'inline-flex' : 'none';

          const dateBanner = document.getElementById('familyActiveDateFilterBanner');
          if (dateBanner) {
            if (familyFilterDate) {
              dateBanner.style.display = 'flex';
              dateBanner.innerHTML = `
                <span>📅 <strong>${escapeFamilyHtml(formatJapaneseDateWithWeekday(familyFilterDate))}</strong> に実施された活動を表示中</span>
                <button type="button" class="btn-clear-date-filter" onclick="toggleFamilyDateFilter(null, event)">全件表示に戻す ×</button>
              `;
            } else {
              dateBanner.style.display = 'none';
              dateBanner.innerHTML = '';
            }
          }
        }

        function getFilteredFamilyPosts() {
          ensureInitialFamilyData();
          const myRole = familyCurrentViewerRole || familyActiveActor || 'parent';
          const kw = familySearchKeyword.toLowerCase();

          return (AppSchema.family_posts || []).filter(post => {
            // 子どもの足跡制限の対象アクションでOFFの場合は非表示
            if (post.authorRole === 'child' && post.actionType && post.actionType !== 'murmur' && post.actionType !== 'other') {
              if (!isChildFootprintActionAllowed(post.actionType)) return false;
            }
            if (familyTimelineScope === 'my' && post.authorRole !== myRole) return false;
            if (familyFilterMember !== 'all' && post.authorRole !== familyFilterMember) return false;
            if (familyFilterAction !== 'all' && (post.actionType || 'murmur') !== familyFilterAction) return false;
            const postDate = post.date || (post.createdAt ? post.createdAt.slice(0, 10) : '');
            if (familyFilterDate && postDate !== familyFilterDate) return false;

            if (kw) {
              const info = getActorDisplayInfo(post.authorRole);
              const label = getPostActionLabel(post).toLowerCase();
              const text = `${post.content || ''} ${post.targetName || ''} ${post.authorName || info.name} ${label}`.toLowerCase();
              if (!text.includes(kw)) return false;
            }
            return true;
          });
        }

        function updateFamilyTabBadges() {
          const countEl = document.getElementById('familyTotalCountBadge');
          if (countEl) {
            const list = getFilteredFamilyPosts();
            countEl.textContent = `${list.length} 件の投稿`;
          }
        }

        function insertFamilyPrompt(text) {
          const input = document.getElementById('familyPostInput');
          if (!input) return;
          input.value = text;
          input.focus();
        }

        function submitFamilyPost() {
          const input = document.getElementById('familyPostInput');
          if (!input) return;
          const content = input.value.trim();
          if (!content) {
            input.focus();
            return;
          }

          ensureInitialFamilyData();
          const actor = getActorDisplayInfo(familyActiveActor);

          const newPost = {
            id: 'post_' + Date.now(),
            authorRole: actor.role,
            authorName: actor.name,
            authorAvatar: actor.avatar,
            date: getTodayIsoDateStr(0),
            actionType: 'murmur',
            value: 1,
            unit: '件',
            content: content,
            createdAt: new Date().toISOString(),
            likes: [],
            reactions: {},
            replies: []
          };

          AppSchema.family_posts.unshift(newPost);
          lastPoppedPostId = newPost.id;
          input.value = '';

          saveAppStateToLocalStorage();
          renderFamilyTimeline();
          renderFamilyCumulativeStats();
        }

        function toggleFamilyPostLike(postId) {
          ensureInitialFamilyData();
          const post = (AppSchema.family_posts || []).find(p => p.id === postId);
          if (!post) return;
          if (!Array.isArray(post.likes)) post.likes = [];

          const actorRole = familyActiveActor || 'parent';
          const idx = post.likes.indexOf(actorRole);

          if (idx === -1) {
            post.likes.push(actorRole);
            lastPoppedLikePostId = postId;
            const snippet = post.content.length > 18 ? post.content.slice(0, 18) + '…' : post.content;
            recordFamilyFootprint('like_post', `「${snippet}」`, {
              actor_override: actorRole
            });
          } else {
            post.likes.splice(idx, 1);
            lastPoppedLikePostId = null;
            saveAppStateToLocalStorage();
          }

          renderFamilyTimeline();
          if (detailDrawerPostId === postId) renderFamilyDetailDrawerContent();
          renderFamilyCumulativeStats();
        }

        // 5種絵文字リアクション（👍 👏 🚀 🔥 👀）のトグル
        function toggleFamilyEmojiReaction(postId, emoji, ev) {
          if (ev) ev.stopPropagation();
          ensureInitialFamilyData();
          const post = (AppSchema.family_posts || []).find(p => p.id === postId);
          if (!post) return;
          if (!post.reactions || typeof post.reactions !== 'object') post.reactions = {};
          if (!Array.isArray(post.reactions[emoji])) post.reactions[emoji] = [];

          const actorRole = familyActiveActor || 'parent';
          const arr = post.reactions[emoji];
          const idx = arr.indexOf(actorRole);

          if (idx === -1) {
            arr.push(actorRole);
            const snippet = post.content.length > 18 ? post.content.slice(0, 18) + '…' : post.content;
            recordFamilyFootprint('like_post', `「${snippet}」(${emoji})`, {
              actor_override: actorRole
            });
          } else {
            arr.splice(idx, 1);
          }

          saveAppStateToLocalStorage();
          renderFamilyTimeline();
          if (detailDrawerPostId === postId) renderFamilyDetailDrawerContent();
          renderFamilyCumulativeStats();
        }

        function toggleFamilyReplyBox(postId) {
          openReplyPostIds[postId] = !openReplyPostIds[postId];
          renderFamilyTimeline();
          if (openReplyPostIds[postId]) {
            setTimeout(() => {
              const inp = document.getElementById(`replyInput_${postId}`);
              if (inp) inp.focus();
            }, 30);
          }
        }

        function submitFamilyReply(postId, customText = null) {
          const inp = document.getElementById(`replyInput_${postId}`);
          const text = customText !== null ? customText.trim() : (inp ? inp.value.trim() : '');
          if (!text) {
            if (inp) inp.focus();
            return;
          }

          ensureInitialFamilyData();
          const post = (AppSchema.family_posts || []).find(p => p.id === postId);
          if (!post) return;
          if (!Array.isArray(post.replies)) post.replies = [];

          const actor = getActorDisplayInfo(familyActiveActor);
          const newReply = {
            id: 'reply_' + Date.now(),
            authorRole: actor.role,
            authorName: actor.name,
            authorAvatar: actor.avatar,
            content: text,
            createdAt: new Date().toISOString()
          };

          post.replies.push(newReply);
          openReplyPostIds[postId] = false;
          lastPoppedPostId = newReply.id;

          const snippet = post.content.length > 18 ? post.content.slice(0, 18) + '…' : post.content;
          recordFamilyFootprint('reply_post', `「${snippet}」`, {
            actor_override: actor.role,
            detail: text
          });

          saveAppStateToLocalStorage();
          renderFamilyTimeline();
          if (detailDrawerPostId === postId) renderFamilyDetailDrawerContent();
          renderFamilyCumulativeStats();
        }

        // 子どもが達成したアクションを、親子画面タイムラインへポジティブな「クリア通知カード」として自動共有
        function addFamilyClearNotice(opts = {}) {
          ensureInitialFamilyData();
          const actType = opts.actionType || 'murmur';
          // 子どもの足跡制限でOFFにしている行動は尊重して通知しない（ワーククリアは除く）
          if (actType !== 'work_clear' && actType !== 'murmur' && !isChildFootprintActionAllowed(actType)) {
            return;
          }

          const cInfo = getActorDisplayInfo('child');
          const childName = cInfo.name || 'こども';
          let bodyText = '';
          if (opts.noticeType === 'zukan_add') {
            bodyText = `${childName}さんが新しい学校「${opts.schoolName || ''}」を『マイ図鑑』についかしました！`;
          } else if (opts.noticeType === 'work_clear') {
            bodyText = `${childName}さんが「すきを見つけるワーク（全5もん）」をクリアしました！`;
          } else if (opts.noticeType === 'review_clear') {
            bodyText = `${childName}さんが「${opts.schoolName || ''}」の3秒ふりかえりをきろくしました！（${opts.moodText || ''}）${opts.memoText ? '「' + opts.memoText + '」' : ''}`;
          } else {
            bodyText = opts.bodyText || `${childName}さんが新しい発見をしました！`;
          }

          const noticePost = {
            id: 'notice_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            isClearNotice: true,
            noticeType: opts.noticeType || 'clear',
            noticeBadgeIcon: opts.badgeIcon || '🎉',
            noticeTitle: opts.title || 'クリア通知',
            authorRole: 'child',
            authorName: childName,
            authorAvatar: cInfo.avatar,
            date: getTodayIsoDateStr(0),
            actionType: actType,
            value: 1,
            unit: '件',
            schoolId: opts.schoolId || null,
            targetName: opts.schoolName || '',
            content: bodyText,
            createdAt: new Date().toISOString(),
            likes: [],
            reactions: {},
            replies: []
          };

          if (!Array.isArray(AppSchema.family_posts)) AppSchema.family_posts = [];
          AppSchema.family_posts.unshift(noticePost);
          lastPoppedPostId = noticePost.id;
          saveAppStateToLocalStorage();
          if (currentUserMode === 'family') {
            renderFamilyTimeline();
          }
        }

        // 保護者がクリア通知カードに対してワンタップでつぶやき・返信を送る
        function sendQuickNoticeReply(postId, text, ev) {
          if (ev) ev.stopPropagation();
          submitFamilyReply(postId, text);
          showChildRewardToast(`💬 「${text}」を送りました！`);
        }

        function renderFamilyTimeline() {
          ensureInitialFamilyData();
          const container = document.getElementById('familyTimelineContainer');
          if (!container) return;

          const posts = AppSchema.family_posts || [];
          updateFamilyTabBadges();

          if (posts.length === 0) {
            container.innerHTML = `
      <div class="family-empty-card">
        <p class="family-empty-title">まだつぶやきがありません</p>
      </div>
    `;
            return;
          }

          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');

          container.innerHTML = posts.map(post => {
            const isChildAuthor = post.authorRole === 'child';
            const isMine = post.authorRole === familyActiveActor;
            const authorInfo = isChildAuthor ? cInfo : pInfo;
            const displayAuthorName = post.authorName || authorInfo.name;
            const displayAvatar = post.authorAvatar || authorInfo.avatar;
            const roleClass = isChildAuthor ? 'role-child' : 'role-parent';
            const popClass = post.id === lastPoppedPostId ? 'chat-bubble-pop-in' : '';

            const likes = Array.isArray(post.likes) ? post.likes : [];
            const isLikedByMe = likes.includes(familyActiveActor);
            const likeCount = likes.length;
            const likePopClass = post.id === lastPoppedLikePostId ? 'heart-pop-anim' : '';

            const replies = Array.isArray(post.replies) ? post.replies : [];
            const isReplyOpen = !!openReplyPostIds[post.id];

            // ハートイラストのみ
            const heartIconSvg = isLikedByMe
              ? `<svg class="chat-action-svg heart-svg filled ${likePopClass}" viewBox="0 0 24 24" width="21" height="21" fill="#FF2D55" stroke="#FF2D55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`
              : `<svg class="chat-action-svg heart-svg" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;

            // 吹き出しイラストのみ
            const replyIconSvg = `<svg class="chat-action-svg reply-svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;

            const repliesHtml = replies.length > 0 ? `
      <div class="chat-replies-thread">
        ${replies.map(rep => {
              const repIsChild = rep.authorRole === 'child';
              const repInfo = repIsChild ? cInfo : pInfo;
              const repName = rep.authorName || repInfo.name;
              const repAvatar = rep.authorAvatar || repInfo.avatar;
              const repPopClass = rep.id === lastPoppedPostId ? 'chat-bubble-pop-in' : '';
              return `
            <div class="chat-reply-bubble-row ${repIsChild ? 'reply-child' : 'reply-parent'} ${repPopClass}">
              <span class="chat-reply-avatar">${escapeFamilyHtml(repAvatar)}</span>
              <div class="chat-reply-bubble">
                <div class="chat-reply-meta">
                  <strong class="chat-reply-author">${escapeFamilyHtml(repName)}</strong>
                  <span class="chat-reply-time">${formatFamilyTimestamp(rep.createdAt)}</span>
                </div>
                <div class="chat-reply-text">${escapeFamilyHtml(rep.content)}</div>
              </div>
            </div>
          `;
            }).join('')}
      </div>
    ` : '';

            const replyBoxHtml = isReplyOpen ? `
      <div class="chat-inline-reply-box chat-bubble-pop-in">
        <div class="chat-reply-input-bar">
          <input type="text" id="replyInput_${post.id}" class="chat-reply-input"
            placeholder="返信を入力…"
            onkeydown="if(event.key==='Enter' && !event.isComposing){event.preventDefault();submitFamilyReply('${post.id}');}">
          <button type="button" class="btn-chat-reply-send-icon" onclick="submitFamilyReply('${post.id}')" aria-label="送信">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    ` : '';

            // ★ ポジティブな「クリア通知カード」（ワーク完了・マイ図鑑追加・3秒ふりかえり）
            if (post.isClearNotice) {
              const badgeIcon = post.noticeBadgeIcon || '🎉';
              const noticeTitle = post.noticeTitle || 'クリア通知';
              return `
      <div class="family-clear-notice-card ${popClass}">
        <div class="clear-notice-top-row">
          <span class="clear-notice-badge">${escapeFamilyHtml(badgeIcon)} ${escapeFamilyHtml(noticeTitle)}</span>
          <span class="clear-notice-time">${formatFamilyTimestamp(post.createdAt)}</span>
        </div>

        <div class="clear-notice-body-row">
          <div class="clear-notice-avatar">${escapeFamilyHtml(displayAvatar)}</div>
          <div class="clear-notice-message">${escapeFamilyHtml(post.content)}</div>
        </div>

        ${post.schoolId && post.targetName ? `
          <button type="button" class="clear-notice-school-link" onclick="openSchoolDetailScreen('${post.schoolId}')">
            🏫 ${escapeFamilyHtml(post.targetName)} をみる ↗
          </button>
        ` : ''}

        <!-- ワンタップでリアクション・つぶやきを返せるボタン -->
        <div class="clear-notice-quick-actions">
          <button type="button" class="btn-notice-quick-react ${isLikedByMe ? 'liked' : ''}" onclick="toggleFamilyPostLike('${post.id}')">
            <span>${isLikedByMe ? '♥' : '♡'}</span>
            <span>いいね！${likeCount > 0 ? ` (${likeCount})` : ''}</span>
          </button>
          <button type="button" class="btn-notice-quick-reply" onclick="sendQuickNoticeReply('${post.id}', 'どんなところが気になったの？', event)">
            💬 どんなところが気になったの？
          </button>
          <button type="button" class="btn-notice-quick-reply" onclick="sendQuickNoticeReply('${post.id}', 'すごいね！今度いっしょに見てみよう😊', event)">
            ✨ すごいね！
          </button>
          <button type="button" class="btn-notice-quick-custom ${isReplyOpen ? 'active' : ''}" onclick="toggleFamilyReplyBox('${post.id}')">
            ✎ 返信を書く
          </button>
        </div>

        ${repliesHtml}
        ${replyBoxHtml}
      </div>
    `;
            }

            return `
      <div class="family-chat-row ${isMine ? 'chat-row-mine' : 'chat-row-partner'} ${popClass}">
        <div class="chat-avatar-col">
          <div class="chat-avatar-circle ${roleClass}">${escapeFamilyHtml(displayAvatar)}</div>
        </div>

        <div class="chat-main-col">
          <div class="chat-sender-meta">
            <span class="chat-sender-name">${escapeFamilyHtml(displayAuthorName)}</span>
            <span class="chat-send-time">${formatFamilyTimestamp(post.createdAt)}</span>
            ${isMine ? `<button type="button" class="btn-post-delete-icon" onclick="openFamilyDeleteConfirm('${post.id}', event)" title="削除">🗑</button>` : ''}
          </div>

          <div class="chat-bubble-and-actions">
            <div class="chat-talk-bubble ${isChildAuthor ? 'bubble-child' : 'bubble-parent'}"
              ondblclick="toggleFamilyPostLike('${post.id}')">
              <div class="chat-bubble-text">${escapeFamilyHtml(post.content)}</div>
            </div>

            <div class="chat-icon-actions">
              <button type="button" class="btn-chat-icon-only ${isLikedByMe ? 'liked' : ''}" onclick="toggleFamilyPostLike('${post.id}')" aria-label="いいね">
                ${heartIconSvg}
                ${likeCount > 0 ? `<span class="chat-icon-count">${likeCount}</span>` : ''}
              </button>

              <button type="button" class="btn-chat-icon-only ${isReplyOpen ? 'active' : ''}" onclick="toggleFamilyReplyBox('${post.id}')" aria-label="返信">
                ${replyIconSvg}
                ${replies.length > 0 ? `<span class="chat-icon-count">${replies.length}</span>` : ''}
              </button>
            </div>
          </div>

          ${repliesHtml}
          ${replyBoxHtml}
        </div>
      </div>
    `;
          }).join('');
        }

        function filterFamilyFootprints(filterRole, btnEl) {
          currentFootprintFilter = filterRole || 'all';
          document.querySelectorAll('.family-fp-filter-btn').forEach(b => b.classList.remove('active'));
          if (btnEl) btnEl.classList.add('active');
          renderFamilyFootprints();
        }

        function getFootprintActionMeta(actionType, customName = '') {
          switch (actionType) {
            case 'like_post':
              return {
                icon: '♥',
                bgColor: '#FFE4E6',
                textColor: '#E11D48',
                label: 'いいね',
                actionVerb: 'がつぶやきにいいね'
              };
            case 'reply_post':
              return {
                icon: '💬',
                bgColor: '#E0F2FE',
                textColor: '#0284C7',
                label: '返信',
                actionVerb: 'がつぶやきに返信'
              };
            case 'favorite_school':
              return {
                icon: '★',
                bgColor: '#FEF3C7',
                textColor: '#D97706',
                label: 'お気に入り',
                actionVerb: 'が学校をお気に入り'
              };
            case 'view_school':
              return {
                icon: '🏫',
                bgColor: '#DCFCE7',
                textColor: '#15803D',
                label: '学校チェック',
                actionVerb: 'が学校をチェック'
              };
            case 'review_event':
              return {
                icon: '📝',
                bgColor: '#F3E8FF',
                textColor: '#7C3AED',
                label: '見学メモ',
                actionVerb: 'が見学メモを記録'
              };
            default:
              return {
                icon: '✨',
                bgColor: '#F1F5F9',
                textColor: '#475569',
                label: customName || '活動',
                actionVerb: `が${customName || '活動'}を記録`
              };
          }
        }

        function renderFamilyFootprints() {
          ensureInitialFamilyData();
          const container = document.getElementById('familyFootprintsContainer');
          if (!container) return;

          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');

          // 子どもの足跡は、子ども自身が許可したカテゴリー（actionType）のみ表示＋「すべて / 保護者 / 子ども」で絞り込み
          const allFootprints = Array.isArray(AppSchema.family_footprints) ? AppSchema.family_footprints : [];
          const list = allFootprints.filter(item => {
            if (item.actorRole === 'child' && item.actionType !== 'other' && item.actionType !== 'murmur' && !isChildFootprintActionAllowed(item.actionType)) {
              return false;
            }
            if (currentFootprintFilter === 'parent' && item.actorRole !== 'parent') return false;
            if (currentFootprintFilter === 'child' && item.actorRole !== 'child') return false;
            return true;
          });

          if (list.length === 0) {
            container.innerHTML = `
      <div class="family-empty-card">
        <p class="family-empty-title">足跡はまだありません</p>
      </div>
    `;
            return;
          }

          container.innerHTML = list.map(fp => {
            const isChild = fp.actorRole === 'child';
            const actorInfo = isChild ? cInfo : pInfo;
            const actorName = fp.actorName || actorInfo.name;
            const meta = getFootprintActionMeta(fp.actionType, fp.customActionName);

            const targetAttrs = fp.schoolId
              ? `class="family-fp-target clickable" onclick="openSchoolDetailScreen('${fp.schoolId}')"`
              : `class="family-fp-target"`;

            return `
      <div class="family-footprint-item ${isChild ? 'family-fp-child' : 'family-fp-parent'}">
        <div class="family-fp-icon-circle" style="background-color:${meta.bgColor}; color:${meta.textColor};">
          ${meta.icon}
        </div>
        <div class="family-fp-content">
          <div class="family-fp-meta-row">
            <span class="family-fp-who">${escapeFamilyHtml(actorName)}${meta.actionVerb}</span>
            <span class="family-fp-time">${formatFamilyTimestamp(fp.createdAt)}</span>
          </div>
          ${fp.targetName ? `
            <div ${targetAttrs}>
              <span>${escapeFamilyHtml(fp.targetName)}</span>
              ${fp.detail ? `<span class="family-fp-detail-inline">${escapeFamilyHtml(fp.detail)}</span>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;
          }).join('');
        }

        // ==========================================
        // ③ 親子の活動累計（リアルタイム集計）
        // ==========================================
        function renderFamilyCumulativeStats() {
          ensureInitialFamilyData();
          const container = document.getElementById('familyCumulativeStatsContainer');
          if (!container) return;

          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');

          const stats = {
            schoolCheck: { total: 0, child: 0, parent: 0, unit: '校' },
            eventReview: { total: 0, child: 0, parent: 0, unit: '回' },
            murmurTalk: { total: 0, child: 0, parent: 0, unit: '件' }
          };

          // タイムライン投稿の集計
          (AppSchema.family_posts || []).forEach(p => {
            if (p.authorRole === 'child' && p.actionType && p.actionType !== 'murmur' && p.actionType !== 'other' && !isChildFootprintActionAllowed(p.actionType)) {
              return;
            }
            const val = Number(p.value) || 1;
            const roleKey = p.authorRole === 'child' ? 'child' : 'parent';
            if (p.actionType === 'view_school' || p.actionType === 'favorite_school') {
              stats.schoolCheck.total += val;
              stats.schoolCheck[roleKey] += val;
            } else if (p.actionType === 'review_event') {
              stats.eventReview.total += val;
              stats.eventReview[roleKey] += val;
            } else {
              stats.murmurTalk.total += val;
              stats.murmurTalk[roleKey] += val;
            }
          });

          // 足跡ログの集計
          (AppSchema.family_footprints || []).forEach(fp => {
            if (fp.actorRole === 'child' && fp.actionType !== 'other' && fp.actionType !== 'murmur' && !isChildFootprintActionAllowed(fp.actionType)) {
              return;
            }
            const val = Number(fp.value) || 1;
            const roleKey = fp.actorRole === 'child' ? 'child' : 'parent';
            if (fp.actionType === 'view_school' || fp.actionType === 'favorite_school') {
              stats.schoolCheck.total += val;
              stats.schoolCheck[roleKey] += val;
            } else if (fp.actionType === 'review_event') {
              stats.eventReview.total += val;
              stats.eventReview[roleKey] += val;
            } else if (fp.actionType === 'like_post' || fp.actionType === 'reply_post') {
              stats.murmurTalk.total += val;
              stats.murmurTalk[roleKey] += val;
            }
          });

          container.innerHTML = `
            <div class="family-stats-card">
              <div class="family-stats-header">
                <strong>📊 親子の活動累計</strong>
                <span class="stats-live-pill">リアルタイム集計</span>
              </div>

              <div class="family-stats-rows">
                <div class="family-stat-item-box">
                  <div>
                    <div class="family-stat-label">🏫 学校チェック数 <span style="font-size:11px; color:#64748B;">（詳細確認・お気に入り含）</span></div>
                    <div class="family-stat-breakdown">
                      <span>${escapeFamilyHtml(cInfo.avatar)} ${escapeFamilyHtml(cInfo.name)}: <strong>${stats.schoolCheck.child}</strong>校</span>
                      <span>・</span>
                      <span>${escapeFamilyHtml(pInfo.avatar)} ${escapeFamilyHtml(pInfo.name)}: <strong>${stats.schoolCheck.parent}</strong>校</span>
                    </div>
                  </div>
                  <div class="family-stat-total-num">${stats.schoolCheck.total} <span class="stat-unit">校</span></div>
                </div>

                <div class="family-stat-item-box">
                  <div>
                    <div class="family-stat-label">📝 イベント・見学の振り返り数</div>
                    <div class="family-stat-breakdown">
                      <span>${escapeFamilyHtml(cInfo.avatar)} ${escapeFamilyHtml(cInfo.name)}: <strong>${stats.eventReview.child}</strong>回</span>
                      <span>・</span>
                      <span>${escapeFamilyHtml(pInfo.avatar)} ${escapeFamilyHtml(pInfo.name)}: <strong>${stats.eventReview.parent}</strong>回</span>
                    </div>
                  </div>
                  <div class="family-stat-total-num">${stats.eventReview.total} <span class="stat-unit">回</span></div>
                </div>

                <div class="family-stat-item-box">
                  <div>
                    <div class="family-stat-label">💬 つぶやき・リアクション・返信数</div>
                    <div class="family-stat-breakdown">
                      <span>${escapeFamilyHtml(cInfo.avatar)} ${escapeFamilyHtml(cInfo.name)}: <strong>${stats.murmurTalk.child}</strong>件</span>
                      <span>・</span>
                      <span>${escapeFamilyHtml(pInfo.avatar)} ${escapeFamilyHtml(pInfo.name)}: <strong>${stats.murmurTalk.parent}</strong>件</span>
                    </div>
                  </div>
                  <div class="family-stat-total-num">${stats.murmurTalk.total} <span class="stat-unit">件</span></div>
                </div>
              </div>
            </div>
          `;
        }

        // ==========================================
        // A. 「活動を記録する」モーダル ＆ 日付カレンダーモーダル制御
        // ==========================================
        let familyRecordModalActor = 'parent';
        let familyRecordSelectedDate = getTodayIsoDateStr(0);

        function openFamilyRecordModal() {
          familyRecordModalActor = familyCurrentViewerRole || familyActiveActor || 'parent';
          familyRecordSelectedDate = getTodayIsoDateStr(0);

          const errBox = document.getElementById('familyRecordErrorBox');
          if (errBox) { errBox.style.display = 'none'; errBox.textContent = ''; }

          const typeSel = document.getElementById('familyRecordActionTypeSelect');
          if (typeSel) typeSel.value = 'murmur';
          handleFamilyRecordActionTypeChange('murmur');

          const valInp = document.getElementById('familyRecordValueInput');
          if (valInp) valInp.value = '1';
          const memoInp = document.getElementById('familyRecordMemoInput');
          if (memoInp) memoInp.value = '';
          const customNameInp = document.getElementById('familyRecordCustomNameInput');
          if (customNameInp) customNameInp.value = '';

          syncFamilyRecordModalUI();
          const modal = document.getElementById('familyRecordModalOverlay');
          if (modal) modal.style.display = 'flex';
        }

        function closeFamilyRecordModal() {
          const modal = document.getElementById('familyRecordModalOverlay');
          if (modal) modal.style.display = 'none';
        }

        function setFamilyModalActor(role) {
          familyRecordModalActor = role === 'child' ? 'child' : 'parent';
          syncFamilyRecordModalUI();
        }

        function shiftFamilyRecordDate(deltaDays) {
          const parts = (familyRecordSelectedDate || getTodayIsoDateStr(0)).split('-').map(Number);
          const dt = new Date(parts[0], parts[1] - 1, parts[2] + deltaDays);
          const y = dt.getFullYear();
          const m = String(dt.getMonth() + 1).padStart(2, '0');
          const d = String(dt.getDate()).padStart(2, '0');
          familyRecordSelectedDate = `${y}-${m}-${d}`;
          syncFamilyRecordModalUI();
        }

        function setFamilyRecordQuickDate(offsetDays) {
          familyRecordSelectedDate = getTodayIsoDateStr(offsetDays);
          syncFamilyRecordModalUI();
        }

        function handleFamilyRecordActionTypeChange(actionType) {
          const customBox = document.getElementById('familyRecordCustomActionBox');
          const unitAddon = document.getElementById('familyRecordUnitAddon');
          const customUnitInp = document.getElementById('familyRecordCustomUnitInput');

          if (actionType === 'other') {
            if (customBox) customBox.style.display = 'block';
            if (unitAddon) unitAddon.textContent = (customUnitInp && customUnitInp.value.trim()) ? customUnitInp.value.trim() : '回';
          } else {
            if (customBox) customBox.style.display = 'none';
            const def = FAMILY_ACTION_TYPES[actionType] || FAMILY_ACTION_TYPES.murmur;
            if (unitAddon) unitAddon.textContent = def.defaultUnit;
          }
        }

        function updateFamilyRecordUnitBadge(unitStr) {
          const unitAddon = document.getElementById('familyRecordUnitAddon');
          if (unitAddon) unitAddon.textContent = (unitStr || '').trim() || '回';
        }

        function syncFamilyRecordModalUI() {
          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');
          const btnP = document.getElementById('btnModalActorParent');
          const btnC = document.getElementById('btnModalActorChild');
          if (btnP) {
            btnP.textContent = `${pInfo.avatar} ${pInfo.name}`;
            btnP.classList.toggle('active', familyRecordModalActor === 'parent');
          }
          if (btnC) {
            btnC.textContent = `${cInfo.avatar} ${cInfo.name}`;
            btnC.classList.toggle('active', familyRecordModalActor === 'child');
          }

          const dateTextEl = document.getElementById('familyRecordDateDisplayText');
          if (dateTextEl) {
            dateTextEl.textContent = formatJapaneseDateWithWeekday(familyRecordSelectedDate, false);
          }

          const today = getTodayIsoDateStr(0);
          const yesterday = getTodayIsoDateStr(-1);
          const twoDaysAgo = getTodayIsoDateStr(-2);
          const b0 = document.getElementById('btnQuickDateToday');
          const b1 = document.getElementById('btnQuickDateYesterday');
          const b2 = document.getElementById('btnQuickDateTwoDaysAgo');
          if (b0) b0.classList.toggle('active', familyRecordSelectedDate === today);
          if (b1) b1.classList.toggle('active', familyRecordSelectedDate === yesterday);
          if (b2) b2.classList.toggle('active', familyRecordSelectedDate === twoDaysAgo);
        }

        function submitFamilyRecordModal() {
          const errBox = document.getElementById('familyRecordErrorBox');
          const showError = (msg) => {
            if (errBox) {
              errBox.textContent = msg;
              errBox.style.display = 'block';
            } else {
              alert(msg);
            }
          };

          const typeSel = document.getElementById('familyRecordActionTypeSelect');
          const actionType = typeSel ? typeSel.value : 'murmur';
          const customNameInp = document.getElementById('familyRecordCustomNameInput');
          const customName = customNameInp ? customNameInp.value.trim() : '';
          const customUnitInp = document.getElementById('familyRecordCustomUnitInput');
          const valInp = document.getElementById('familyRecordValueInput');
          const rawVal = valInp ? parseFloat(valInp.value) : 1;
          const memoInp = document.getElementById('familyRecordMemoInput');
          const memo = memoInp ? memoInp.value.trim() : '';

          if (isNaN(rawVal) || rawVal <= 0) {
            showError('実績数・回数には正の数値を入力してください。');
            return;
          }
          if (actionType === 'other' && !customName) {
            showError('「その他」を選択した場合は行動名を入力してください。');
            return;
          }
          if (!memo) {
            showError('活動メモ・つぶやきを入力してください。');
            return;
          }

          const actor = getActorDisplayInfo(familyRecordModalActor);
          const def = FAMILY_ACTION_TYPES[actionType] || FAMILY_ACTION_TYPES.murmur;
          const unit = actionType === 'other' ? ((customUnitInp && customUnitInp.value.trim()) || '回') : def.defaultUnit;
          const roundedVal = Math.round(rawVal * 10) / 10;

          const newPost = {
            id: 'post_' + Date.now(),
            authorRole: actor.role,
            authorName: actor.name,
            authorAvatar: actor.avatar,
            date: familyRecordSelectedDate,
            actionType: actionType,
            customActionName: actionType === 'other' ? customName : null,
            value: roundedVal,
            unit: unit,
            content: memo,
            createdAt: new Date().toISOString(),
            likes: [],
            reactions: {},
            replies: []
          };

          ensureInitialFamilyData();
          AppSchema.family_posts.unshift(newPost);
          lastPoppedPostId = newPost.id;

          // 足跡にも連動記録（子どもの制限設定を自動適用）
          if (actionType !== 'murmur') {
            recordFamilyFootprint(actionType, actionType === 'other' ? customName : def.label, {
              actor_override: actor.role,
              date: familyRecordSelectedDate,
              custom_action_name: actionType === 'other' ? customName : null,
              value: roundedVal,
              unit: unit,
              detail: memo
            });
          }

          saveAppStateToLocalStorage();
          closeFamilyRecordModal();
          renderFamilyTimeline();
          renderFamilyFootprints();
          renderFamilyCumulativeStats();
        }

        // B. 日付カレンダーモーダル
        function openFamilyCalendarModal() {
          const parts = (familyRecordSelectedDate || getTodayIsoDateStr(0)).split('-').map(Number);
          const ySel = document.getElementById('familyCalYearSelect');
          const mSel = document.getElementById('familyCalMonthSelect');
          if (ySel) ySel.value = String(parts[0] || 2026);
          if (mSel) mSel.value = String(parts[1] || 11);
          renderFamilyCalendarGrid();
          const modal = document.getElementById('familyCalendarModalOverlay');
          if (modal) modal.style.display = 'flex';
        }

        function closeFamilyCalendarModal() {
          const modal = document.getElementById('familyCalendarModalOverlay');
          if (modal) modal.style.display = 'none';
        }

        function shiftFamilyCalendarMonth(delta) {
          const ySel = document.getElementById('familyCalYearSelect');
          const mSel = document.getElementById('familyCalMonthSelect');
          if (!ySel || !mSel) return;
          let y = Number(ySel.value) || 2026;
          let m = Number(mSel.value) || 11;
          m += delta;
          if (m < 1) { m = 12; y -= 1; }
          if (m > 12) { m = 1; y += 1; }
          ySel.value = String(y);
          mSel.value = String(m);
          renderFamilyCalendarGrid();
        }

        function selectTodayInFamilyCalendar() {
          familyRecordSelectedDate = getTodayIsoDateStr(0);
          syncFamilyRecordModalUI();
          closeFamilyCalendarModal();
        }

        function selectDateFromFamilyCalendar(dateStr) {
          familyRecordSelectedDate = dateStr;
          syncFamilyRecordModalUI();
          closeFamilyCalendarModal();
        }

        function renderFamilyCalendarGrid() {
          const grid = document.getElementById('familyCalendarDaysGrid');
          const ySel = document.getElementById('familyCalYearSelect');
          const mSel = document.getElementById('familyCalMonthSelect');
          if (!grid || !ySel || !mSel) return;

          const year = Number(ySel.value) || 2026;
          const month = Number(mSel.value) || 11;
          const firstDay = new Date(year, month - 1, 1).getDay();
          const daysInMonth = new Date(year, month, 0).getDate();
          const todayStr = getTodayIsoDateStr(0);

          let html = '';
          for (let i = 0; i < firstDay; i++) {
            html += `<div class="family-cal-empty"></div>`;
          }
          for (let d = 1; d <= daysInMonth; d++) {
            const mStr = String(month).padStart(2, '0');
            const dStr = String(d).padStart(2, '0');
            const dateStr = `${year}-${mStr}-${dStr}`;
            const isSelected = dateStr === familyRecordSelectedDate;
            const isToday = dateStr === todayStr;
            html += `
              <button type="button" class="family-cal-day-btn ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}"
                onclick="selectDateFromFamilyCalendar('${dateStr}')">
                <span>${d}</span>
              </button>
            `;
          }
          grid.innerHTML = html;
        }

        // C. 活動詳細 ＆ フィードバック（コメント）モーダル
        function openFamilyDetailDrawer(postId) {
          detailDrawerPostId = postId;
          renderFamilyDetailDrawerContent();
          const modal = document.getElementById('familyDetailDrawerOverlay');
          if (modal) modal.style.display = 'flex';
        }

        function closeFamilyDetailDrawer() {
          detailDrawerPostId = null;
          const modal = document.getElementById('familyDetailDrawerOverlay');
          if (modal) modal.style.display = 'none';
        }

        function renderFamilyDetailDrawerContent() {
          const body = document.getElementById('familyDetailDrawerBody');
          if (!body || !detailDrawerPostId) return;
          const post = (AppSchema.family_posts || []).find(p => p.id === detailDrawerPostId);
          if (!post) {
            closeFamilyDetailDrawer();
            return;
          }

          const pInfo = getActorDisplayInfo('parent');
          const cInfo = getActorDisplayInfo('child');
          const authorInfo = post.authorRole === 'child' ? cInfo : pInfo;
          const currentActor = getActorDisplayInfo(familyActiveActor);
          const cumInfo = getPostCumulativeOrder(post, AppSchema.family_posts);
          const actionLabel = getPostActionLabel(post);
          const valNum = post.value !== undefined ? post.value : 1;
          const valUnit = post.unit || '件';
          const replies = Array.isArray(post.replies) ? post.replies : [];

          const emojiReactionsHtml = FAMILY_REACTION_EMOJIS.map(emoji => {
            const rList = (post.reactions && Array.isArray(post.reactions[emoji])) ? post.reactions[emoji] : [];
            const reactedByMe = rList.includes(familyActiveActor);
            return `
              <button type="button" class="btn-family-emoji-react ${reactedByMe ? 'reacted' : ''}"
                onclick="toggleFamilyEmojiReaction('${post.id}', '${emoji}', event)">
                <span>${emoji}</span>
                ${rList.length > 0 ? `<span class="emoji-react-count">${rList.length}</span>` : ''}
              </button>
            `;
          }).join('');

          body.innerHTML = `
            <div class="family-detail-author-row">
              <div class="chat-avatar-circle ${post.authorRole === 'child' ? 'role-child' : 'role-parent'}">${escapeFamilyHtml(post.authorAvatar || authorInfo.avatar)}</div>
              <div style="flex:1;">
                <div style="font-weight:800; font-size:15px; color:#1E2440;">${escapeFamilyHtml(post.authorName || authorInfo.name)}</div>
                <div style="font-size:12px; color:#64748B;">${authorInfo.handle} ・ ${formatFamilyTimestamp(post.createdAt)}</div>
              </div>
              <button type="button" class="btn-outline btn-sm" style="color:#DC2626; border-color:#FCA5A5;"
                onclick="openFamilyDeleteConfirm('${post.id}', event)">🗑 削除</button>
            </div>

            <div class="family-detail-metrics-box">
              ${post.targetName ? `<div class="family-post-target-school">🏫 ${escapeFamilyHtml(post.targetName)}</div>` : ''}
              <p class="family-detail-memo-text">${escapeFamilyHtml(post.content)}</p>
              <div class="family-emoji-reactions-bar" style="margin-top:10px;">
                ${emojiReactionsHtml}
              </div>
            </div>

            <div class="family-detail-comments-section">
              <h4 style="font-size:14px; font-weight:800; color:#1E2440; margin:14px 0 10px;">フィードバック・返信 (${replies.length})</h4>
              <div class="family-detail-comments-list">
                ${replies.length > 0 ? replies.map(rep => {
                  const repInfo = rep.authorRole === 'child' ? cInfo : pInfo;
                  return `
                    <div class="chat-reply-bubble-row ${rep.authorRole === 'child' ? 'reply-child' : 'reply-parent'}" style="margin-bottom:8px;">
                      <span class="chat-reply-avatar">${escapeFamilyHtml(rep.authorAvatar || repInfo.avatar)}</span>
                      <div class="chat-reply-bubble" style="flex:1;">
                        <div class="chat-reply-meta">
                          <strong class="chat-reply-author">${escapeFamilyHtml(rep.authorName || repInfo.name)}</strong>
                          <span class="chat-reply-time">${formatFamilyTimestamp(rep.createdAt)}</span>
                        </div>
                        <div class="chat-reply-text">${escapeFamilyHtml(rep.content)}</div>
                      </div>
                    </div>
                  `;
                }).join('') : `<p style="font-size:13px; color:#64748B;">まだフィードバック・返信はありません。</p>`}
              </div>
            </div>

            <div class="family-detail-comment-form">
              <label style="display:block; font-size:12.5px; font-weight:800; color:#334155; margin-bottom:6px;">
                フィードバックを投稿する（投稿者: ${escapeFamilyHtml(currentActor.avatar)} ${escapeFamilyHtml(currentActor.name)}）
              </label>
              <textarea id="familyDetailCommentInput" class="family-chat-textarea" rows="2"
                style="width:100%; border-radius:10px; padding:8px 10px; margin-bottom:8px;"
                placeholder="コメント、感想、励ましなどを入力..."></textarea>
              <div style="text-align:right;">
                <button type="button" class="btn-family-gate-start" style="width:auto; padding:8px 18px; font-size:13.5px;"
                  onclick="submitFamilyDetailComment()">送信する</button>
              </div>
            </div>
          `;
        }

        function submitFamilyDetailComment() {
          if (!detailDrawerPostId) return;
          const inp = document.getElementById('familyDetailCommentInput');
          if (!inp || !inp.value.trim()) {
            if (inp) inp.focus();
            return;
          }
          submitFamilyReply(detailDrawerPostId, inp.value.trim());
        }

        // D. 活動記録の削除確認モーダル
        function openFamilyDeleteConfirm(postId, ev) {
          if (ev) ev.stopPropagation();
          const post = (AppSchema.family_posts || []).find(p => p.id === postId);
          if (!post) return;
          pendingDeletePostId = postId;
          const prevEl = document.getElementById('familyDeletePreviewText');
          if (prevEl) prevEl.textContent = post.content || '';
          const modal = document.getElementById('familyDeleteConfirmOverlay');
          if (modal) modal.style.display = 'flex';
        }

        function closeFamilyDeleteConfirm() {
          pendingDeletePostId = null;
          const modal = document.getElementById('familyDeleteConfirmOverlay');
          if (modal) modal.style.display = 'none';
        }

        function executeFamilyDeleteConfirmed() {
          if (!pendingDeletePostId) return;
          AppSchema.family_posts = (AppSchema.family_posts || []).filter(p => p.id !== pendingDeletePostId);
          if (detailDrawerPostId === pendingDeletePostId) {
            closeFamilyDetailDrawer();
          }
          closeFamilyDeleteConfirm();
          saveAppStateToLocalStorage();
          renderFamilyTimeline();
          renderFamilyCumulativeStats();
        }

        function renderFamilyScreen() {
          // 親子画面のメイン機能：共有「マイ学校図鑑」をそのまま表示
          renderFamilyZukan();
        }

