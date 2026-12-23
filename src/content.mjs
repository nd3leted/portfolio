// Every fact on the site lives here once. Run `node src/build.mjs` after editing.
// [English, Japanese, Traditional Chinese]. A plain string is the same in all three.
// Dates are ISO so past events drop off by themselves.
const PM = 'https://pacific-meta.co.jp';

export const site = 'https://nd3leted.github.io/portfolio/';

export const links = {
  linkedin: 'https://linkedin.com/in/andymhhung',
  x: 'https://x.com/ndigitalasset',
  instagram: 'https://instagram.com/andyisnotando',
};

export const intro = {
  title: ['Andy Hung, Head of Alliance at Pacific Meta', 'Andy Hung | Pacific Meta アライアンス責任者', 'Andy Hung | Pacific Meta 聯盟合作主管'],
  lead: [
    'I connect overseas blockchain companies with Japanese banks and enterprises.',
    '海外のブロックチェーン企業と、日本の金融機関・事業会社をつないでいます。',
    '我為海外區塊鏈公司與日本的銀行和企業牽線搭橋。',
  ],
  body: [
    'Head of Alliance at Pacific Meta in Tokyo. I’m from Hong Kong, and I work in English, Japanese, Mandarin and Cantonese.',
    '東京のPacific Metaでアライアンス責任者を務めています。香港出身で、英語・日本語・中国語（北京語・広東語）で仕事をしています。',
    '現於東京 Pacific Meta 擔任聯盟合作主管。我來自香港，工作語言為英語、日語、普通話和廣東話。',
  ],
};

// Both are shown with a plus sign.
export const totals = { contracts: 40, organizations: 40, since: 2024 };

// from: who I brought. to: where they landed. how: what I did in between.
export const work = [
  {
    when: ['Now', '現在', '現在'],
    from: 'Hashgraph',
    to: ['Japanese financial institutions', '日本の金融機関', '日本金融機構'],
    how: ['Lead business development', '事業開発を主導', '主導業務拓展'],
    note: [
      'Pacific Meta’s support for Hashgraph in Japan, announced in December 2026.',
      'Pacific MetaによるHashgraphの日本展開支援。2026年12月に発表。',
      'Pacific Meta 支援 Hashgraph 拓展日本市場，於2026年12月公布。',
    ],
    url: PM + '/news/press-release/hashgraph-japan-financial-institutions/',
  },
  {
    when: ['2026', '2026年', '2026年'],
    from: ['Anseta, Four Pillars, DSRV', 'Anseta、Four Pillars、DSRV', 'Anseta、Four Pillars、DSRV'],
    to: ['DEP Protocol', 'DEPプロトコル', 'DEP Protocol'],
    how: ['Recruited the validators', 'バリデータを招致', '招攬驗證者'],
    note: [
      'Led Pacific Meta’s search for overseas genesis validators. All three joined.',
      '海外のジェネシスバリデータ候補の開拓を主導し、3社が参画。',
      '主導 Pacific Meta 物色海外創世驗證者的工作，三家公司均已加入。',
    ],
    url: 'https://www.zaikei.co.jp/releases/3711254/',
  },
  {
    when: ['Oct 2026', '2026年10月', '2026年10月'],
    from: ['Solana Foundation, OP Labs, Aptos Labs', 'Solana Foundation、OP Labs、Aptos Labs', 'Solana Foundation、OP Labs、Aptos Labs'],
    to: 'Blockchain Summit 2026 Autumn',
    how: ['Signed the sponsors', 'スポンサーを獲得', '簽下贊助商'],
    note: ['Tokyo. 361 attendees.', '東京で開催。来場361名。', '於東京舉行，361人出席。'],
    url: PM + '/event/bcs-2026-autumn/',
  },
  {
    when: ['Jul 2026', '2026年7月', '2026年7月'],
    from: ['Fireblocks, Anchorage Digital, Blockaid, Monad', 'Fireblocks、Anchorage Digital、Blockaid、Monad', 'Fireblocks、Anchorage Digital、Blockaid、Monad'],
    to: 'Onchain Finance Summit',
    how: ['Signed the sponsors', 'スポンサーを獲得', '簽下贊助商'],
    note: ['Tokyo. 238 attendees.', '東京で開催。来場238名。', '於東京舉行，238人出席。'],
    url: PM + '/event/ofs-2026/',
  },
  {
    when: ['2025', '2025年', '2025年'],
    from: 'STEPN',
    to: 'KDDI',
    how: ['Brokered the deal', '契約と橋渡しを担当', '促成合作'],
    note: [
      'STEPN sneakers modeled on KDDI’s INFOBAR phone. 200 pieces, sold out. I managed the contract with STEPN’s operator FSL and worked between both teams until launch.',
      'KDDIの「INFOBAR」をモチーフにしたSTEPNのNFTスニーカー。全200点が完売。STEPN運営元FSLとの契約を担当し、発売まで両社の橋渡しをしました。',
      '以 KDDI 手機「INFOBAR」為設計靈感的 STEPN NFT 運動鞋，共200件，全部售罄。我負責與 STEPN 營運商 FSL 的合約，並居中協調雙方團隊直至推出。',
    ],
    url: PM + '/usecase/usecase-kddi/',
  },
  {
    when: ['Aug 2025', '2025年8月', '2025年8月'],
    from: ['BitGo, Figment, Kiln, Stacks', 'BitGo、Figment、Kiln、Stacks', 'BitGo、Figment、Kiln、Stacks'],
    to: 'Bitcoin Summit Japan',
    how: ['Signed the sponsors', 'スポンサーを獲得', '簽下贊助商'],
    note: [
      'Tokyo. I also moderated a panel on how companies can hold and use BTC.',
      '東京で開催。企業によるBTCの保有・活用をテーマにしたパネルでは、モデレーターも担当。',
      '於東京舉行。我亦主持了一場關於企業如何持有和運用 BTC 的座談。',
    ],
    url: PM + '/event/bitcoin-summit-japan-2025/',
  },
];

export const started = [
  {
    name: 'Japan Stablecoin Summit',
    role: ['Co-organizer', '共同運営', '聯合主辦'],
    text: [
      'Two editions so far: 300 people in September 2025 and 280 in February 2026, from banks, regulators, law firms and global protocols.',
      'これまでに2回開催。2025年9月は300名、2026年2月は280名が来場し、銀行、規制当局、法律事務所、海外プロトコルの関係者が集まりました。',
      '至今舉辦兩屆，2025年9月有300人、2026年2月有280人出席，來自銀行、監管機構、律師事務所和國際區塊鏈項目。',
    ],
    url: PM + '/magazine/activity/145380/',
  },
  {
    name: 'Tokyo Crypto Legal & Compliance Community',
    role: ['Co-founder', '共同設立者', '聯合創辦人'],
    text: [
      'An invite-only network for regulators, lawyers and compliance officers. 48 people came to the first dinner in July 2026.',
      '規制当局、弁護士、コンプライアンス担当者のための招待制ネットワーク。2026年7月の初回ディナーには48名が参加しました。',
      '為監管人員、律師和合規人員而設的邀請制社群。2026年7月的首次晚宴有48人參加。',
    ],
  },
];

export const talks = [
  ['2026-11', 'Merkle Science Meet Hong Kong', 'Navigating Compliance Across APAC', 'm', ['Hong Kong', '香港', '香港'], 'https://luma.com/f092bwll'],
  ['2026-10', 'Blockchain Summit 2026 Autumn', 'The Global AI Economy Where Japan Fits In', 'm', ['Tokyo', '東京', '東京'], PM + '/bcs-2026-autumn/program/'],
  ['2026-03', 'WalletCon Cannes 2026', 'Designing for Regulation: Payments That Can Scale', 'p', ['Cannes', 'カンヌ', '康城'], PM + '/news/info/6554/'],
  ['2026-02', 'Japan Stablecoin Summit #2', 'What Has Stablecoin Changed in the World?', 'm', ['Tokyo', '東京', '東京'], PM + '/magazine/activity/145380/'],
  ['2025-11', 'Sovereign Day Buenos Aires', null, 's', ['Buenos Aires', 'ブエノスアイレス', '布宜諾斯艾利斯'], PM + '/news/info/5980/'],
  ['2025-09', 'EDCON 2025', 'Consumer Crypto Apps: The Killer Apps Finally Arrive?', 'm', null, PM + '/news/info/5774/'],
  ['2025-09', 'AI x DePIN Connect 2025', ['Co-hosted with Ocean Protocol', 'Ocean Protocolと共催', '與 Ocean Protocol 合辦'], 'm', null, PM + '/event/ai-depin-connect-2025/'],
  ['2025-08', 'Bitcoin Summit Japan', ['How companies can hold and use BTC', '企業がBTCを保有・活用するには', '企業如何持有和運用 BTC'], 'm', ['Tokyo', '東京', '東京'], PM + '/event/bitcoin-summit-japan-2025/'],
  ['2025-08', 'Hack Seasons Opportunity Mixer', 'DeFi vs Reality', 'm', ['Hanoi', 'ハノイ', '河內'], PM + '/news/press-release/5585/'],
  ['2024-08', 'Asia Blockchain Summit 2024', null, 'm', ['Taipei', '台北', '台北'], 'https://2024.abs.io/abs024/speakers/andy-hung/'],
];
export const talkRoles = { m: ['Moderator', 'モデレーター', '主持人'], p: ['Panelist', 'パネリスト', '座談嘉賓'], s: ['Speaker', 'スピーカー', '講者'] };

export const career = [
  [
    ['2025 to now', '2025年〜現在', '2025年至今'],
    ['Head of Alliance, Pacific Meta', 'Pacific Meta アライアンス責任者', 'Pacific Meta 聯盟合作主管'],
    ['Joined in May 2024 as Global Marketing Director.', '2024年5月にGlobal Marketing Directorとして入社。', '2024年5月加入，時任環球市場推廣總監。'],
  ],
  [
    ['2025 to now', '2025年〜現在', '2025年至今'],
    ['Community Manager, Tokyo Innovation Base', 'Tokyo Innovation Base コミュニティマネージャー', 'Tokyo Innovation Base 社群經理'],
    ['The Tokyo Metropolitan Government’s startup hub. I do this alongside Pacific Meta.', '東京都のスタートアップ支援拠点。Pacific Metaと兼務。', '東京都政府設立的初創企業支援基地，與 Pacific Meta 的職務並行。'],
  ],
  [
    ['2025', '2025年', '2025年'],
    ['Growth & Marketing Committee, Intersect', 'Intersect Growth & Marketing Committee 委員', 'Intersect 增長及市場委員會委員'],
    ['The member organization for the Cardano ecosystem.', 'Cardanoエコシステムの会員制組織。', 'Cardano 生態系統的會員制組織。'],
  ],
  [
    ['2023 to 2024', '2023〜2024年', '2023至2024年'],
    ['Manager, Alamport', 'Alamport マネージャー', 'Alamport 經理'],
    ['Took a hydropower investment in Indonesia from origination to closing for Japanese investors.', '日本の投資家によるインドネシアの水力発電事業への投資を、案件の発掘からクロージングまで担当。', '為日本投資者處理印尼水力發電投資項目，由發掘項目到完成交易全程跟進。'],
  ],
  [
    ['2022 to 2023', '2022〜2023年', '2022至2023年'],
    ['Associate, Yamada Consulting Group', '山田コンサルティンググループ アソシエイト', 'Yamada Consulting Group（山田諮詢集團）Associate'],
    ['Cross-border M&A, including a Japanese energy company’s purchase of a carbon credit business.', 'クロスボーダーM&Aを担当。日本のエネルギー企業によるカーボンクレジット事業の買収など。', '負責跨境併購，包括一家日本能源公司收購碳信用業務。'],
  ],
  [
    ['2019 to 2022', '2019〜2022年', '2019至2022年'],
    ['Business Development, Oji Management Office', '王子マネジメントオフィス 事業開発', 'Oji Management Office（王子集團）業務拓展'],
    ['Southeast Asia market entry for the Oji paper group.', '王子グループの東南アジア市場への参入を担当。', '負責王子製紙集團進軍東南亞市場的工作。'],
  ],
  [
    ['2015 to 2019', '2015〜2019年', '2015至2019年'],
    ['BEng Mechanical Engineering, University of Hong Kong', '香港大学 工学士（機械工学）', '香港大學 工學學士（機械工程）'],
    ['Exchange at University College Dublin. Later: JLPT N1, CFA Level I.', 'ユニバーシティ・カレッジ・ダブリンに交換留学。その後、日本語能力試験N1、CFAレベル1に合格。', '曾於都柏林大學學院交流。其後考獲日本語能力試驗 N1，並通過 CFA 一級考試。'],
  ],
];

export const chorus = {
  text: [
    'I sing baritone in The Lockers Tokyo, a barbershop chorus. In 2025 it became the first chorus from Japan to sing at the Barbershop Harmony Society’s International Convention, and in 2026 it won the Japan Barbershop Convention chorus contest.',
    'バーバーショップコーラス「The Lockers Tokyo」でバリトンを歌っています。2025年には日本のコーラスとして初めてBarbershop Harmony Societyの世界大会に出場し、2026年にはJapan Barbershop Conventionのコーラスコンテストで優勝しました。',
    '我是理髮店和聲（barbershop）合唱團 The Lockers Tokyo 的中音（Baritone）團員。2025年，合唱團成為首支在 Barbershop Harmony Society 國際大會演出的日本合唱團，並於2026年贏得 Japan Barbershop Convention 合唱比賽冠軍。',
  ],
  url: ['https://tokyo.lockerschorus.org/english', 'https://tokyo.lockerschorus.org/', 'https://tokyo.lockerschorus.org/english'],
  youtube: 'https://www.youtube.com/channel/UCpRMyNYE756biA00lmMhauA',
  instagram: 'https://www.instagram.com/the_lockers_chorus/',
  // just-intonation ratios of a barbershop seventh, high to low
  parts: [
    [['Tenor', 'テナー', '高音 Tenor'], 10],
    [['Lead', 'リード', '主音 Lead'], 8],
    [['Baritone', 'バリトン', '中音 Baritone'], 7],
    [['Bass', 'ベース', '低音 Bass'], 6],
  ],
  shows: [
    ['2027-04-24', ['Spring Show, Tower Hall Funabori, Tokyo', 'Spring Show（タワーホール船堀 小ホール）', '春季音樂會（東京 Tower Hall 船堀）']],
    ['2027-07-09', ['International chorus contest semifinal, Minneapolis', '世界大会コーラスコンテスト準決勝（ミネアポリス）', '國際合唱比賽準決賽（明尼阿波利斯）']],
  ],
};

export const ui = {
  sections: ['Sections', 'ページ内', '頁內導覽'],
  languages: ['Language', '言語', '語言'],
  nav: {
    work: ['Work', '実績', '項目'],
    speaking: ['Speaking', '登壇', '演講'],
    career: ['Career', '経歴', '經歷'],
    singing: ['Singing', '合唱', '合唱'],
    contact: ['Contact', '連絡先', '聯絡'],
  },
  workTitle: ['Who I’ve connected', 'つないできた企業', '我促成的合作'],
  workIntro: [
    `Since ${totals.since} I’ve signed ${totals.contracts}+ contracts with ${totals.organizations}+ organizations at Pacific Meta. These are some of the ones I can talk about.`,
    `${totals.since}年以降、Pacific Metaで${totals.organizations}社以上と、${totals.contracts}件以上の契約を結びました。以下は、公開できるものの一部です。`,
    `自${totals.since}年起，我在 Pacific Meta 與${totals.organizations}多家機構簽訂了${totals.contracts}多份合約。以下是部分可以公開的項目。`,
  ],
  source: ['Source', '出典', '來源'],
  startedTitle: ['What I’ve helped start', '立ち上げに関わった場', '我參與創辦的活動與社群'],
  talksTitle: ['Speaking', '登壇', '演講'],
  talksIntro: [
    'Mostly as a moderator, on stablecoins, regulation and what institutions need.',
    'ステーブルコイン、規制、金融機関のニーズをテーマに、主にモデレーターとして登壇しています。',
    '多數擔任主持人，主題圍繞穩定幣、監管和金融機構的實際需要。',
  ],
  careerTitle: ['Career', '経歴', '經歷'],
  careerIntro: [
    'Paper, then M&A, then hydropower, then blockchain. The common thread is deals between Japan and somewhere else.',
    '製紙、M&A、水力発電、そしてブロックチェーン。一貫して、日本と海外をつなぐ仕事をしてきました。',
    '從造紙、併購、水力發電到區塊鏈，我一直從事連繫日本與海外的工作。',
  ],
  chorusTitle: ['Singing', '合唱', '合唱'],
  play: ['Hear the chord', '和音を聴く', '播放和弦'],
  stop: ['Stop', '止める', '停止'],
  chordNote: [
    'A synthesized barbershop seventh, with the baritone on the seventh. Press a part to mute it or bring it back.',
    '合成音によるバーバーショップ・セブンス。第7音を歌うのがバリトンです。パートを押すと、音を消したり戻したりできます。',
    '以合成音模擬的理髮店七和弦，第七音由中音（Baritone）唱出。按下聲部可將其靜音或恢復。',
  ],
  chorusLink: ['About the chorus', '合唱団について', '認識合唱團'],
  youtube: ['Watch them sing', '演奏動画を見る', '觀看演出'],
  instagram: ['More photos and videos on Instagram', 'Instagramで写真と動画を見る', '在 Instagram 觀看更多相片和影片'],
  next: ['Next on stage', '今後の出演', '即將演出'],
  contactTitle: ['Working on something between Japan and the rest of the world?', '日本と海外をつなぐ案件をお持ちですか？', '正在籌劃日本與海外的合作？'],
  contactText: ['Message me on LinkedIn.', 'LinkedInでお気軽にご連絡ください。', '歡迎在 LinkedIn 與我聯絡。'],
  summitAlt: ['Andy Hung and three panelists on stage at Blockchain Summit 2026 Autumn', 'Blockchain Summit 2026 Autumnのステージに立つAndy Hungと3名の登壇者', 'Andy Hung 與三位座談嘉賓在 Blockchain Summit 2026 Autumn 台上合照'],
  summitCaption: [
    'Blockchain Summit 2026 Autumn, with Robbie Petersen (a16z crypto), Avery Ching (Aptos Labs) and Logan Allin (Fin Capital).',
    'Blockchain Summit 2026 Autumn。Robbie Petersen氏（a16z crypto）、Avery Ching氏（Aptos Labs）、Logan Allin氏（Fin Capital）と。',
    'Blockchain Summit 2026 Autumn，與 Robbie Petersen（a16z crypto）、Avery Ching（Aptos Labs）和 Logan Allin（Fin Capital）合照。',
  ],
  stablecoinAlt: ['Andy Hung moderating a panel in front of a full room at Japan Stablecoin Summit #2', '満席の会場でパネルのモデレーターを務めるAndy Hung（Japan Stablecoin Summit #2）', 'Andy Hung 在 Japan Stablecoin Summit #2 座無虛席的會場主持座談'],
  stablecoinCaption: ['Moderating at Japan Stablecoin Summit #2, February 2026.', 'Japan Stablecoin Summit #2でモデレーターを担当。2026年2月。', '主持 Japan Stablecoin Summit #2 座談，2026年2月。'],
  stageAlt: ['The Lockers Tokyo singing on stage in black with yellow ties', '黒い衣装に黄色のタイで歌うThe Lockers Tokyo', 'The Lockers Tokyo 身穿黑衣、結上黃色領帶在台上演唱'],
  stageCaption: ['Japan Barbershop Chorus Festival, Tokyo, October 2025', '日本バーバーショップ・コーラス・フェスティバル（2025年10月、東京）', 'Japan Barbershop Chorus Festival（2025年10月，東京）'],
  portraitAlt: ['Andy Hung speaking on stage at Blockchain Summit 2026 Autumn', 'Blockchain Summit 2026 Autumnのステージで話すAndy Hung', 'Andy Hung 在 Blockchain Summit 2026 Autumn 台上發言'],
  talkAlt: ['Andy Hung moderating at Merkle Science Meet Hong Kong', 'Merkle Science Meet Hong Kongでモデレーターを務めるAndy Hung', 'Andy Hung 在 Merkle Science Meet Hong Kong 擔任主持人'],
};
