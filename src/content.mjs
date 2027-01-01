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

// In large type, "|" marks where a Japanese or Chinese line may break. It is never shown.
export const intro = {
  title: ['Andy Hung, Head of Alliance at Pacific Meta', 'Andy Hung | Pacific Meta アライアンス責任者', 'Andy Hung | Pacific Meta 聯盟合作主管'],
  lead: [
    'Bringing the next era of technology to Japan.',
    '次世代の|技術を、|日本へ。',
    '引領|新世代科技，|走進日本。',
  ],
  sub: [
    'I help great, secure technology from around the world take root here.',
    '安全で優れた|世界の|技術が、|この国に|根づくよう|橋渡しを|しています。',
    '讓世界各地|安全而出色的|科技，|在這裡|落地生根。',
  ],
  body: [
    'I’m Head of Alliance at Pacific Meta in Tokyo. Today the work is mostly blockchain; before that it was cross-border M&A and renewable energy. I’m from Hong Kong, and I work in English, Japanese, Mandarin and Cantonese.',
    '東京のPacific Metaでアライアンス責任者を務めています。現在はブロックチェーンが中心ですが、以前はクロスボーダーM&Aや再生可能エネルギーの投資案件に携わっていました。香港出身で、英語・日本語・中国語（北京語・広東語）で仕事をしています。',
    '現於東京 Pacific Meta 擔任聯盟合作主管。目前以區塊鏈項目為主，此前從事跨境併購和可再生能源投資。我來自香港，工作語言為英語、日語、普通話和廣東話。',
  ],
  whyTitle: ['Why I do this', 'この仕事をする理由', '我為何做這份工作'],
  why: [
    'Technology only matters if people can trust it. I’ve felt the pain of a hack first-hand, so I put safety and trust first. Japan’s established institutions have spent decades earning the public’s trust, and they need technology that is just as dependable. Bringing it to the public within the rules is hard, and that’s what makes it worth doing.',
    'どんなに優れた技術も、信頼されなければ社会に広まりません。ハッキングの痛みを身をもって知っているので、安全と信頼を最優先に考えています。日本を支える企業や金融機関は、長い年月をかけて信頼を築いてきました。だからこそ、その信頼に応えられる技術が必要です。規制を守りながら社会に届けるのは簡単ではありませんが、取り組む価値があると考えています。',
    '再出色的技術，得不到信任也無法普及。我親身嘗過黑客攻擊之痛，所以凡事以安全和信任為先。日本的老牌企業和金融機構花了數十年才贏得大眾信任，它們需要同樣值得信賴的技術。要在合規的前提下把這些技術帶給大眾並不容易，但正因如此，才值得去做。',
  ],
};

// Both are shown with a plus sign.
export const totals = { contracts: 40, organizations: 40, since: 2024 };

// from: who I brought. to: where they landed in Japan. how: what I did in between.
export const work = [
  {
    when: ['Now', '現在', '現在'],
    from: 'Hashgraph',
    to: ['Japanese financial institutions', '日本の金融機関', '日本金融機構'],
    how: ['Leading business development', '事業開発を主導', '主導業務拓展'],
    note: [
      'Hashgraph builds blockchain software for financial services. I lead the work introducing it to banks and payment companies in Japan, which began in November 2026.',
      '金融サービス向けのブロックチェーン基盤を開発する会社です。国内の銀行や決済事業者に紹介し、実証につなげる支援を、2026年11月から主導しています。',
      'Hashgraph 為金融服務業開發區塊鏈軟件。自2026年11月起，我主導將它介紹給日本的銀行和支付公司。',
    ],
    url: PM + '/news/press-release/hashgraph-japan-financial-institutions/',
  },
  {
    when: ['Jul 2026', '2026年7月', '2026年7月'],
    from: ['Fireblocks, Anchorage Digital, Blockaid, Monad', 'Fireblocks、Anchorage Digital、Blockaid、Monad', 'Fireblocks、Anchorage Digital、Blockaid、Monad'],
    to: ['A summit co-hosted with SMBC Nikko at KDDI’s headquarters', 'SMBC日興証券らと|共同主催し、|KDDI高輪本社で|開いたサミット', '與 SMBC |日興證券合辦、|在 KDDI 總部|舉行的峰會'],
    how: ['Signed the sponsors', 'スポンサーを獲得', '簽下贊助商'],
    note: [
      'Fireblocks and Anchorage Digital safeguard digital assets for institutions, and Blockaid detects fraud and attacks. Onchain Finance Summit, Tokyo. 238 attendees. Mitsui & Co., SMBC Group and Visa were among the speakers.',
      'FireblocksとAnchorage Digitalは機関投資家や企業のデジタル資産を安全に管理し、Blockaidは詐欺や攻撃を検知する会社です。Onchain Finance Summit（東京）、来場238名。三井物産、三井住友フィナンシャルグループ、Visaなどが登壇しました。',
      'Fireblocks 和 Anchorage Digital 為機構保管數碼資產，Blockaid 則偵測詐騙和攻擊。Onchain Finance Summit（東京），238人出席。講者包括三井物產、三井住友金融集團和 Visa 的代表。',
    ],
    url: PM + '/event/ofs-2026/',
  },
  {
    when: ['2025', '2025年', '2025年'],
    from: 'STEPN',
    to: 'KDDI',
    how: ['Brokered the deal', '契約と橋渡しを担当', '促成合作'],
    note: [
      'Digital sneakers for the fitness app STEPN, modeled on KDDI’s INFOBAR phone. All 200 sold out. I managed the contract with STEPN’s operator, FSL, and worked between both teams until launch.',
      'フィットネスアプリ「STEPN」とKDDI「INFOBAR」のコラボレーション。INFOBARをモチーフにしたデジタルスニーカー（NFT）全200点が完売しました。STEPN運営元FSLとの契約を担当し、発売まで両社の橋渡しをしました。',
      '健身應用程式 STEPN 的數碼運動鞋，設計靈感來自 KDDI 手機「INFOBAR」，200件全部售罄。我負責與 STEPN 營運商 FSL 的合約，並居中協調雙方團隊直至推出。',
    ],
    url: PM + '/usecase/usecase-kddi/',
  },
  {
    when: ['Oct 2026', '2026年10月', '2026年10月'],
    from: ['Solana Foundation, OP Labs, Aptos Labs', 'Solana Foundation、OP Labs、Aptos Labs', 'Solana Foundation、OP Labs、Aptos Labs'],
    to: ['A summit supported by SMBC Group, Mizuho, Mitsui & Co. and KDDI', '三井住友FG、|みずほ銀行、|三井物産、|KDDIが|特別協力した|サミット', '三井住友金融集團、|瑞穗銀行、|三井物產|和 KDDI |支持的峰會'],
    how: ['Signed the sponsors', 'スポンサーを獲得', '簽下贊助商'],
    note: [
      'Blockchain Summit 2026 Autumn, Tokyo. 361 attendees. OP Labs shared a panel with Sony, Mitsui & Co. and Toyota Blockchain Lab.',
      'Blockchain Summit 2026 Autumn（東京）、来場361名。OP Labsは、ソニーグループ、三井物産、Toyota Blockchain Labと同じパネルに登壇しました。',
      'Blockchain Summit 2026 Autumn（東京），361人出席。OP Labs 與 Sony 集團、三井物產和 Toyota Blockchain Lab 同台座談。',
    ],
    url: PM + '/event/bcs-2026-autumn/',
  },
  {
    when: ['2022 to 2023', '2022〜2023年', '2022至2023年'],
    from: ['A carbon credit company', 'カーボンクレジット|企業', '碳信用公司'],
    to: ['A Japanese energy company', '日本のエネルギー企業', '日本能源公司'],
    how: ['Advised on the acquisition', '買収を支援', '協助完成收購'],
    note: [
      'Cross-border M&A at Yamada Consulting Group. I worked between sellers in Singapore, the client’s board and the due diligence advisors.',
      '山田コンサルティンググループ在籍時に担当したクロスボーダーM&A。シンガポールの売り手、顧客企業の取締役会、デューデリジェンスの専門家の間で調整にあたりました。',
      '任職 Yamada Consulting Group 期間參與的跨境併購，負責協調新加坡賣方、客戶董事會和盡職審查顧問。',
    ],
  },
  {
    when: ['2026', '2026年', '2026年'],
    from: ['Anseta, Four Pillars, DSRV', 'Anseta、Four Pillars、DSRV', 'Anseta、Four Pillars、DSRV'],
    to: ['DEP Protocol', 'DEPプロトコル', 'DEP Protocol'],
    how: ['Recruited the operators', '運営に加わる企業を開拓', '招攬營運夥伴'],
    note: [
      'A Tokyo company’s network for checking that an app user is a real person. I led the search for overseas companies to help run it, and all three joined.',
      'アプリの利用者が本物の人間かどうかを確かめる、日本発のネットワークです。運営に加わる海外企業の開拓を主導し、3社が参画しました。',
      '源自日本的網絡，用以核實應用程式用戶是否真人。我主導物色參與營運的海外公司，三家均已加入。',
    ],
    url: 'https://www.zaikei.co.jp/releases/3711254/',
  },
];

// Shown under the list. {0} and {1} become links.
export const also = {
  text: [
    'I’ve also supported alliance work for {0} and for {1}.',
    'このほか、{0}や、{1}でも、アライアンスを支援しました。',
    '此外，我亦曾為 {0}，以及{1}提供聯盟合作支援。',
  ],
  links: [
    [['JTB’s travel platform, anyBOUND,', 'JTBの旅行プラットフォーム「anyBOUND」', 'JTB 的旅遊平台 anyBOUND'], PM + '/usecase/jtb_leaps/'],
    [['a Japanese bank entering digital assets', '国内銀行のデジタルアセット領域への参入', '一家日本的銀行進軍數碼資產領域'], PM + '/usecase/digital-asset-alliance/'],
  ],
};

export const started = [
  {
    name: 'Japan Stablecoin Summit',
    role: ['Co-organizer', '共同運営', '聯合主辦'],
    text: [
      'Two editions so far, with 300 people in September 2025 and 280 in February 2026. Japan’s Financial Services Agency and SMBC spoke at both.',
      'これまでに2回開催し、2025年9月は300名、2026年2月は280名が来場しました。金融庁と三井住友銀行は、2回とも登壇しています。',
      '至今舉辦兩屆，2025年9月有300人、2026年2月有280人出席。日本金融廳和三井住友銀行兩屆均有代表發言。',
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

// A full date (YYYY-MM-DD) is an upcoming event, and it drops off the page after that day. Past talks use YYYY-MM.
export const talks = [
  ['2027-03-04', 'Blockchain Summit 2027 Spring', ['Coming up, co-hosted by Pacific Meta and Credit Saison. I’m curating the event and signing the sponsors.', 'Pacific Metaとクレディセゾンの共催で開催予定。企画とスポンサー獲得を担当しています。', '即將舉行，由 Pacific Meta 與 Credit Saison 合辦。我負責策劃活動和招攬贊助商。'], 'm', ['Tokyo', '東京', '東京'], PM + '/news/press-release/bcs-2027-spring/'],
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
  video: '7jPZ7KXzmJ8',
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
    `Since ${totals.since} I’ve signed ${totals.contracts}+ contracts with ${totals.organizations}+ organizations at Pacific Meta. Here is some of that work, plus one deal from before.`,
    `${totals.since}年以降、Pacific Metaで${totals.organizations}社以上と、${totals.contracts}件以上の契約を結びました。公開できるものの一部と、それ以前に携わった1件をご紹介します。`,
    `自${totals.since}年起，我在 Pacific Meta 與${totals.organizations}多家機構簽訂了${totals.contracts}多份合約。以下是部分可以公開的項目，以及一宗較早前參與的交易。`,
  ],
  abroad: ['From abroad', '海外から', '來自海外'],
  japan: ['Into Japan', '日本へ', '進入日本'],
  source: ['Source', '出典', '來源'],
  startedTitle: ['What I’ve helped start', '立ち上げに関わった場', '我參與創辦的活動與社群'],
  talksTitle: ['Speaking', '登壇', '演講'],
  talksIntro: [
    'Mostly as a moderator, on regulation, payments, AI and what institutions need.',
    '規制、決済、AI、金融機関のニーズをテーマに、主にモデレーターとして登壇しています。',
    '多數擔任主持人，主題圍繞監管、支付、人工智能和金融機構的實際需要。',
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
  contactTitle: ['Working on something between Japan and the rest of the world?', '日本と海外を|つなぐ案件を|お持ちですか？', '正在籌劃|日本與海外的|合作？'],
  contactText: ['Message me on LinkedIn.', 'LinkedInでお気軽にご連絡ください。', '歡迎在 LinkedIn 與我聯絡。'],
  summitAlt: ['Andy Hung and three panelists on stage at Blockchain Summit 2026 Autumn', 'Blockchain Summit 2026 Autumnのステージに立つAndy Hungと3名の登壇者', 'Andy Hung 與三位座談嘉賓在 Blockchain Summit 2026 Autumn 台上合照'],
  summitCaption: [
    'Blockchain Summit 2026 Autumn, with Robbie Petersen (a16z crypto), Avery Ching (Aptos Labs) and Logan Allin (Fin Capital).',
    'Blockchain Summit 2026 Autumn。Robbie Petersen氏（a16z crypto）、Avery Ching氏（Aptos Labs）、Logan Allin氏（Fin Capital）と。',
    'Blockchain Summit 2026 Autumn，與 Robbie Petersen（a16z crypto）、Avery Ching（Aptos Labs）和 Logan Allin（Fin Capital）合照。',
  ],
  stablecoinAlt: ['Andy Hung moderating a panel in front of a full room at Japan Stablecoin Summit #2', '満席の会場でパネルのモデレーターを務めるAndy Hung（Japan Stablecoin Summit #2）', 'Andy Hung 在 Japan Stablecoin Summit #2 座無虛席的會場主持座談'],
  stablecoinCaption: ['Moderating at Japan Stablecoin Summit #2, February 2026.', 'Japan Stablecoin Summit #2でモデレーターを担当。2026年2月。', '主持 Japan Stablecoin Summit #2 座談，2026年2月。'],
  videoTitle: ['The Lockers Tokyo singing “I Want You To Want Me” at the 2025 Chorus Contest', 'The Lockers Tokyo「I Want You To Want Me」2025年 世界大会コーラスコンテスト', 'The Lockers Tokyo 於2025年國際合唱比賽演唱〈I Want You To Want Me〉'],
  videoCaption: ['“I Want You To Want Me”, Barbershop Harmony Society International Convention, 2025', '「I Want You To Want Me」Barbershop Harmony Society 世界大会（2025年）', '〈I Want You To Want Me〉，Barbershop Harmony Society 國際大會（2025年）'],
  portraitAlt: ['Andy Hung speaking on stage at Blockchain Summit 2026 Autumn', 'Blockchain Summit 2026 Autumnのステージで話すAndy Hung', 'Andy Hung 在 Blockchain Summit 2026 Autumn 台上發言'],
  talkAlt: ['Andy Hung moderating at Merkle Science Meet Hong Kong', 'Merkle Science Meet Hong Kongでモデレーターを務めるAndy Hung', 'Andy Hung 在 Merkle Science Meet Hong Kong 擔任主持人'],
};
