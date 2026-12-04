import type {
  ImporterProfile,
  ProducerInfo,
  RegionInfo,
  ShipmentRecord,
  VenueProfile,
  WineCard,
} from '../types/storycellar';

export const IMPORTER_CANNONAU: ImporterProfile = {
  id: 'cannonau',
  nameKo: '칸노나우 (CANNONAU)',
  nameEn: 'CANNONAU',
  taglineKo: '장인 와이너리의 살아있는 이탈리아 · 슬로베니아 · 샹파뉴 포트폴리오',
  taglineEn: 'Emotional wines from artisanal wineries — Italia, Slovenija & Champagne',
  philosophyKo:
    '생산자의 손과 한국 주방의 손이 만날 수 있도록 식사 시간 내내 조화로움을 창조합니다. 모든 와인은 중간 브로커 없이 직접 포도밭을 밟고 생산자의 눈을 바라보며 이해한 독립 와이너리의 와인만을 냉장 수입합니다.',
  website: 'www.cannonauwine.com',
  email: 'Cannonau.korea@gmail.com',
};

export const INITIAL_REGIONS: RegionInfo[] = [
  {
    "id": "champagne",
    "nameKo": "샹파뉴",
    "nameEn": "Champagne",
    "countryKo": "프랑스",
    "countryEn": "France",
    "countryCode": "FR",
    "photo": "/media/regions/region_champagne.webp",
    "descriptionKo": "코트 데 블랑(Côte des Blancs) 중심부의 그랑 크뤼 마을 아비즈(Avize). 백악질 석회 토양이 샤르도네에 날카로운 산도와 깊은 미네랄을 부여합니다.",
    "descriptionEn": "Avize is one of the most prestigious Grand Cru villages in Champagne's Côte des Blancs, where pure chalk soils give Chardonnay razor-sharp tension and mineral depth.",
    "mapX": 148,
    "mapY": 96
  },
  {
    "id": "piemonte",
    "nameKo": "피에몬테",
    "nameEn": "Piemonte",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_piemonte.webp",
    "descriptionKo": "'산의 발치'라는 뜻처럼 알프스 자락 아래 펼쳐진 이탈리아 북서부의 명산지. 랑게와 콜리 토르토네시 언덕에서 티모라쏘와 네비올로, 장인 그라빠가 태어납니다.",
    "descriptionEn": "Literally meaning 'at the foot of the mountains', Piemonte stretches beneath the Alps across Langhe and Colli Tortonesi—home to Timorasso, Nebbiolo, and artisanal grappa.",
    "mapX": 176,
    "mapY": 168
  },
  {
    "id": "lombardia",
    "nameKo": "롬바르디아",
    "nameEn": "Lombardia",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_lombardia.webp",
    "descriptionKo": "알프스 급경사 테라스 포도밭 발텔리나(Valtellina)부터 올트레포 파베세(Oltrepò Pavese) 언덕까지, 다채로운 미세기후가 스푸만테와 고산 네비올로를 빚어냅니다.",
    "descriptionEn": "From the steep Alpine terraces of Valtellina to the rolling hills of Oltrepò Pavese, Lombardia unites heroic mountain Nebbiolo with long-aged artisanal sparkling wines.",
    "mapX": 224,
    "mapY": 138
  },
  {
    "id": "veneto",
    "nameKo": "베네토",
    "nameEn": "Veneto",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_veneto.webp",
    "descriptionKo": "베네토 평원 한가운데 솟아오른 화산성 언덕 콜리 에우가네이(Colli Euganei). 화산토가 깔끔하고 생동감 넘치는 미네랄 화이트를 만들어 냅니다.",
    "descriptionEn": "Colli Euganei stands out in Veneto as a rare volcanic hill cluster, yielding vibrant, fresh, mineral-driven wines with striking clarity.",
    "mapX": 286,
    "mapY": 146
  },
  {
    "id": "friuli",
    "nameKo": "프리울리",
    "nameEn": "Friuli",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_friuli_slovenia.webp",
    "descriptionKo": "이탈리아와 슬로베니아 국경의 콜리오·콜리 오리엔탈리·이손쪼. '폰카(Ponka)' 이회암 토양과 껍질째 발효하는 스킨 컨택 전통이 세계 최고 수준의 오렌지·화이트 와인을 빚습니다.",
    "descriptionEn": "Along the border hills of Collio, Colli Orientali, and Isonzo, distinctive 'Ponka' marl soils and long skin-contact traditions produce some of the world's most expressive white and orange wines.",
    "mapX": 334,
    "mapY": 124
  },
  {
    "id": "slovenia",
    "nameKo": "슬로베니아 브르다",
    "nameEn": "Slovenia Brda",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "photo": "/media/regions/region_friuli_slovenia.webp",
    "descriptionKo": "이탈리아 콜리오와 하나의 언덕으로 이어진 슬로베니아 브르다(Collio Sloveno). 알프스 냉기와 아드리아해 해풍이 만나는 메다나 마을에서 깊은 침용 오렌지 와인이 완성됩니다.",
    "descriptionEn": "Sharing the exact same hills and marl soils as Italian Collio, Slovenia's Brda (Medana) crafts deeply textured, long-macerated artisanal wines.",
    "mapX": 366,
    "mapY": 106
  },
  {
    "id": "emilia",
    "nameKo": "에밀리아",
    "nameEn": "Emilia-Romagna",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_emilia.webp",
    "descriptionKo": "파르미지아노 레지아노와 발사믹의 고장, 이탈리아 미식의 심장부. 풍성한 지역 요리의 기름기를 산뜻하게 감싸는 스파클링과 아로마틱 말바지아가 돋보입니다.",
    "descriptionEn": "Widely regarded as Italy's gastronomic heartland, Emilia-Romagna produces lively sparkling wines and aromatic Malvasia built to elevate rich regional cuisine.",
    "mapX": 248,
    "mapY": 176
  },
  {
    "id": "toscana",
    "nameKo": "토스카나",
    "nameEn": "Toscana",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_toscana.webp",
    "descriptionKo": "루카의 온화한 해풍, 코르토나의 맑은 언덕, 몬탈치노의 유서 깊은 산지오베제까지. 단일한 이미지에 갇히지 않는 토스카나의 다채로운 장인 와이너리들이 모여 있습니다.",
    "descriptionEn": "Beyond monolithic clichés, Tuscany's distinct pockets—Lucca, Cortona, and Montalcino—reveal artisanal expressions from coastal blends to classic Brunello.",
    "mapX": 266,
    "mapY": 236
  },
  {
    "id": "marche",
    "nameKo": "마르케",
    "nameEn": "Marche",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_marche_abruzzo.webp",
    "descriptionKo": "아드리아해와 아펜니노 산맥 사이 카스텔리 디 예지(Castelli di Jesi). 이탈리아에서 손꼽히는 화이트 전문 산지로, 장기 숙성력을 지닌 베르디키오의 본고장입니다.",
    "descriptionEn": "Castelli di Jesi in Marche is one of Italy's rare white-wine bastions, where Verdicchio delivers striking salinity and remarkable cellar aging potential.",
    "mapX": 330,
    "mapY": 236
  },
  {
    "id": "abruzzo",
    "nameKo": "아브루쪼",
    "nameEn": "Abruzzo",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_marche_abruzzo.webp",
    "descriptionKo": "마이엘라(Maiella) 산맥의 험준한 고지대. 일교차가 크고 자연 그대로 보존된 산악 지형에서 극소량의 순수한 장인 와인이 탄생합니다.",
    "descriptionEn": "Nestled against the rugged Maiella mountains, Abruzzo's high-altitude vineyards yield tiny-production wines of purity and quiet alpine energy.",
    "mapX": 356,
    "mapY": 286
  },
  {
    "id": "sardegna",
    "nameKo": "사르데냐",
    "nameEn": "Sardegna",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "photo": "/media/regions/region_sardegna.webp",
    "descriptionKo": "바람과 태양, 화강암 산악 지대가 빚어낸 지중해의 섬. 마모이아다 고지대의 올드 바인 칸노나우와 오리스타노의 전설적인 산화 숙성 베르나차가 공존합니다.",
    "descriptionEn": "Shaped by Mediterranean wind, sun, and granite mountains, Sardinia pairs high-altitude old-vine Cannonau in Mamoiada with historic flor-aged Vernaccia di Oristano.",
    "mapX": 200,
    "mapY": 362
  }
];

export const INITIAL_PRODUCERS: ProducerInfo[] = [
  {
    "id": "ricci",
    "nameEn": "Ricci",
    "nameKo": "리치",
    "regionId": "piemonte",
    "subregion": "Colli Tortonesi",
    "village": "Costa Vescovato (AL)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 45,000병",
    "winemakerKo": "다니엘레 리치",
    "winemakerEn": "Daniele Ricci",
    "taglineKo": "티모라쏘의 예술가. 수십 년의 숙성과 침용으로 비교할 수 없는 깊이를 전한다.",
    "taglineEn": "Master of Timorasso—crafting extraordinary depth through extended maceration and patient aging.",
    "storyKo": "티모라쏘품종의예술가로비교할수없는깊이와완벽함을전달합니다. 수십년동안빚어낸숙성과침용, 티모라쏘와떼루아에담긴특별한이야기 다니엘레는말이많지않은와인메이커입니다. 그의침묵속에서, 그의와인들이그를 대신해이야기합니다. 화려한문장만으로는결코위대한와인이탄생할수없기 리치와이너리는피에몬테의토르토나인근의아름다운언덕에자리하고있습니다. 이 생산으로잘알려진세라룽가달바와동일한토양을갖추고있으며, 포도나무뿌리가이 토양깊숙이내려가놀라운산도와미네랄을품게되고, 이것이바로이지역와인에잊을 다니엘레는이탈리아에서최고의티모라쏘와인메이커중한명으로인정받고있습니다.",
    "storyEn": "Artisanal estate in Colli Tortonesi, Costa Vescovato (AL) (약 45,000병/yr). Master of Timorasso—crafting extraordinary depth through extended maceration and patient aging.",
    "highlightsKo": [
      "피에몬테 토르토나 지역 토착 품종 티모라쏘(Timorasso)의 선구자",
      "암포라와 장기 침용으로 화이트의 구조감을 극대화",
      "해외 미슐랭 레스토랑이 주목하는 장기 숙성형 데르토나"
    ],
    "highlightsEn": [
      "Master of Timorasso—crafting extraordinary depth through extended maceration and patient aging.",
      "Region: Colli Tortonesi, Costa Vescovato (AL)",
      "Annual production: 약 45,000병"
    ],
    "photos": [
      "/media/producers/ricci_1.webp",
      "/media/producers/ricci_2.webp",
      "/media/producers/ricci_3.webp",
      "/media/producers/ricci_4.webp"
    ]
  },
  {
    "id": "levi_romano",
    "nameEn": "Levi Romano",
    "nameKo": "레비 로마노",
    "regionId": "piemonte",
    "subregion": "Langhe",
    "village": "Neive (CN)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 20,000병",
    "winemakerKo": "마스터 증류사 파브리치오",
    "winemakerEn": "Master Distiller Fabrizio",
    "taglineKo": "천사의 증류사. 100년 전 방식 그대로 그라빠를 증류하는 살아있는 박물관.",
    "taglineEn": "The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago.",
    "storyKo": "천사의증류사로알려진레비로마노. 세계에서가장상징적인그라빠로 Levi Romano (레비로마노)는랑게지역의신선한포도찌꺼기를직화로증류하는, 유럽에서몇안남은장인증류소중하나입니다. 품질, 전통, 그리고완벽함을향한진정한 이탈리아식집념이그를전세계애호가들사이에서가장유명한그라빠제조자로 증류소는1925년에설립되었고, 로마노레비는1945년아버지세라피노가사망한후겨우 17세의나이에증류소를물려받았습니다. 생산과정은지속가능한방식을따랐습니다. 이전빈티지에서남은포도찌꺼기는증류시연료로사용되었고, 남은재는포도밭에 증류소를떠나는모든병에는로마노가직접그린손그림라벨이붙어있었습니다. 그의",
    "storyEn": "Artisanal estate in Langhe, Neive (CN) (약 20,000병/yr). The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago.",
    "highlightsKo": [
      "유럽에 몇 남지 않은 직화식 구리 증류기 장인 증류소",
      "전설적인 창업자 로마노 레비의 손그림 '야생의 여인' 라벨 전통",
      "유명 바롤로·바르바레스코 생산자의 신선한 포도 껍질로만 증류",
      "서빙 온도 14°C, 브랜디·그라빠 전용 글라스 권장"
    ],
    "highlightsEn": [
      "The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago.",
      "Region: Langhe, Neive (CN)",
      "Annual production: 약 20,000병"
    ],
    "photos": [
      "/media/producers/levi_romano_1.webp",
      "/media/producers/levi_romano_2.webp",
      "/media/producers/levi_romano_3.webp",
      "/media/producers/levi_romano_4.webp"
    ]
  },
  {
    "id": "le_due_terre",
    "nameEn": "Le Due Terre",
    "nameKo": "레 두에 테레",
    "regionId": "friuli",
    "subregion": "Colli Orientali",
    "village": "Prepotto (UD)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 17,000병",
    "winemakerKo": "플라비오 & 실바나",
    "winemakerEn": "Flavio & Silvana",
    "taglineKo": "1984년 젊은 부부의 꿈에서 시작해, 프리울리에서 가장 많은 미슐랭 다이닝이 찾는 생산자.",
    "taglineEn": "Born from a young couple's dream in 1984, now one of Friuli's most coveted wineries on Michelin wine lists.",
    "storyKo": "1984년젊은커플의꿈으로시작하여, 오늘날프리울리지역에서생산되는 레두에테레(Le Due Terre)는진정한정성과철학이뚜렷하게깃든컬트 와이너리입니다. 작고독립적인규모지만, 1984년플라비오와실바나가 자신들만의와인을빚기시작한이래로, 세계곳곳의존경받는셰프들이그들의 와인과만들어내는양조방식의철학에매료되어찬사를보냈습니다. 그들의와인은이탈리아의가장상징적인레스토랑들과수많은미슐랭스타 레스토랑의와인리스트에자리하고있습니다. 오늘날우리가여러뛰어난 프리울리와인을음미할수있게된것은, 당시양조방식이나흐름, 그리고대중의",
    "storyEn": "Artisanal estate in Colli Orientali, Prepotto (UD) (약 17,000병/yr). Born from a young couple's dream in 1984, now one of Friuli's most coveted wineries on Michelin wine lists.",
    "highlightsKo": [
      "프리울리 동부 '폰카(Ponka)' 이회암과 적점토 두 토양의 이름을 딴 와이너리",
      "콘크리트 발효와 프렌치·아카시아 배럴 숙성으로 정교한 밸런스 구현",
      "사크리사씨 비앙코·로쏘·메를로 단 소수 퀴베에 집중"
    ],
    "highlightsEn": [
      "Born from a young couple's dream in 1984, now one of Friuli's most coveted wineries on Michelin wine lists.",
      "Region: Colli Orientali, Prepotto (UD)",
      "Annual production: 약 17,000병"
    ],
    "photos": [
      "/media/producers/le_due_terre_1.webp",
      "/media/producers/le_due_terre_2.webp",
      "/media/producers/le_due_terre_3.webp",
      "/media/producers/le_due_terre_4.webp"
    ]
  },
  {
    "id": "bressan",
    "nameEn": "Bressan",
    "nameKo": "브레싼",
    "regionId": "friuli",
    "subregion": "Isonzo",
    "village": "Farra d'Isonzo (GO)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 40,000병",
    "winemakerKo": "풀비오 브레싼",
    "winemakerEn": "Fulvio Bressan",
    "taglineKo": "찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
    "taglineEn": "If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli.",
    "storyKo": "Unconvetional pairing: 방어crudo Charles Bukowski가와인을만들었다면, 그는Fulvio Bressan이었을것입니다. 패션, 순응주의, 시간을뛰어넘는와인해석으로와인이무엇인지다시 생각하게만드는와인입니다. 9대째이어온와인메이커가문의후계자인 와이너리는Collio DOC (콜리오) 끝자락의이손조(Isonzo) DOC에위치해 있으며, 이곳에서이손조강은산을지나아드리아해를향해흐릅니다. 토착품종과국제품종을프리울리만의방식으로해석하여매우낮은 수확량으로20헥타르의땅을정성스럽게가꾸고있습니다. 각각의토지는",
    "storyEn": "Artisanal estate in Isonzo, Farra d'Isonzo (GO) (약 40,000병/yr). If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli.",
    "highlightsKo": [
      "1726년부터 이어온 가족 와이너리, 철분이 풍부한 이손쪼 강 자갈 토양",
      "대형 목통(2,000L)에서 4~5년 이상 장기 숙성 후 출시",
      "스키오페티노·피노 네로·베르두쪼 등 토착 품종의 극한 표현",
      "에고(Ego)는 좋은 해에만 단 700병 생산, 모든 병에 친필 사인"
    ],
    "highlightsEn": [
      "If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli.",
      "Region: Isonzo, Farra d'Isonzo (GO)",
      "Annual production: 약 40,000병"
    ],
    "photos": [
      "/media/producers/bressan_1.webp",
      "/media/producers/bressan_2.webp",
      "/media/producers/bressan_3.webp",
      "/media/producers/bressan_4.webp"
    ]
  },
  {
    "id": "terpin",
    "nameEn": "Terpin",
    "nameKo": "떼르핀",
    "regionId": "friuli",
    "subregion": "Collio",
    "village": "San Floriano (GO)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 25,000병",
    "winemakerKo": "프랑코 떼르핀",
    "winemakerEn": "Franco Terpin",
    "taglineKo": "90년대부터 요스코 그라브너·라디콘과 함께 스킨 컨택 오렌지 와인의 혁명을 이끈 거장.",
    "taglineEn": "A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon.",
    "storyKo": "떼루아의표현을웅장하게펼쳐내는Collio (Friuli) 지역의레전더리생산자 떼르핀와이너리는그이름부터창시자프랑코의존재감을담고있습니다. 이탈리아어로\"프랑코네(Francone)\"라불리며\"빅프랑코(Big Franco)\"라는 별명이그에게따라다니는것은우연이아닙니다. 그의당당한체구와강인한 남성미는첫만남부터깊은인상을남깁니다. 프랑코를만나게된다면, 그의 강인한인상과개성이와인에고스란히담겨있음을깨닫게될것입니다. 그가빚어내는와인은마치그의존재처럼강렬하고선명합니다. 복합적인 풍미와깊은힘이와인속에녹아들어있지만, 프랑코의따뜻한인간미처럼",
    "storyEn": "Artisanal estate in Collio, San Floriano (GO) (약 25,000병/yr). A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon.",
    "highlightsKo": [
      "콜리오 산 플로리아노 언덕의 이회암·사암 토양에서 유기농 재배",
      "화이트 품종을 껍질째 발효해 호박빛 컬러와 깊은 구조감 완성",
      "히샤 프랑코(Hiša Franko) 등 세계 최정상 레스토랑 리스팅"
    ],
    "highlightsEn": [
      "A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon.",
      "Region: Collio, San Floriano (GO)",
      "Annual production: 약 25,000병"
    ],
    "photos": [
      "/media/producers/terpin_1.webp",
      "/media/producers/terpin_2.webp",
      "/media/producers/terpin_3.webp"
    ]
  },
  {
    "id": "klinec",
    "nameEn": "Klinec",
    "nameKo": "클리넥",
    "regionId": "slovenia",
    "subregion": "Brda (Collio Sloveno)",
    "village": "Medana",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "annualProduction": "약 24,000병",
    "winemakerKo": "알렉스 클리넥",
    "winemakerEn": "Aleks Klinec",
    "taglineKo": "슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
    "taglineEn": "From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels.",
    "storyKo": "이탈리아의조각들이스며들어있는슬로베니아국경Collio 지역의 전설적인와인생산자. 첫모금부터감각을사로잡고, 마시는내내복합적인 클리넥(Klinec) 와이너리는이탈리아의콜리오고리지아노(Collio Goriziano) 지역에위치해 있으며, 슬로베니아에서는브르다(Brda)라고알려져있습니다. 북쪽으로는알프스산맥, 남쪽으로는아드리아지중해가있는이지리적위치는지역의기후에영향을미칩니다. 풍부한햇살과, 바람, 낮과밤의큰온도차이는포도에깊고복합적인향을불어넣습니다. 토양은유명한＇폰카(Ponka)＇토양이죠. 이토양은미네랄이풍부한알칼리성 퇴적층으로, 와인에매혹적인짭조름함을선사합니다.",
    "storyEn": "Artisanal estate in Brda (Collio Sloveno), Medana (약 24,000병/yr). From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels.",
    "highlightsKo": [
      "이탈리아 콜리오와 국경을 맞댄 슬로베니아 브르다(Brda)의 대표 장인",
      "아카시아·체리·뽕나무 등 지역 고유 나무 배럴 숙성",
      "무여과·최소 개입으로 말바지아·야콧·레불라의 순수한 에너지 보존"
    ],
    "highlightsEn": [
      "From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels.",
      "Region: Brda (Collio Sloveno), Medana",
      "Annual production: 약 24,000병"
    ],
    "photos": [
      "/media/producers/klinec_1.webp",
      "/media/producers/klinec_2.webp",
      "/media/producers/klinec_3.webp",
      "/media/producers/klinec_4.webp"
    ]
  },
  {
    "id": "la_staffa",
    "nameEn": "La Staffa",
    "nameKo": "라 스타파",
    "regionId": "marche",
    "subregion": "Castelli di Jesi",
    "village": "Staffolo (AN)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 45,000병",
    "winemakerKo": "리카르도 발디",
    "winemakerEn": "Riccardo Baldi",
    "taglineKo": "베르디키오의 새로운 슈퍼스타. 샤블리의 날카로움과 뫼르소의 질감을 한 잔에 담다.",
    "taglineEn": "The rising superstar of Verdicchio—combining Chablis-like tension with Meursault-like silkiness.",
    "storyKo": "라스타파와이너리는약2,000명의주민이살고20개정도의 와이너리가자리한스타폴로(Staffolo) 마을에위치해있습니다. 와이너리는베르디키오데이카스텔리디예지클라시코(Verdicchio dei Castelli di Jesi Classico) 지역에위치해있으며, 와인에풍부한미네랄 특성을제공하는이지역특유의토양위에자리하고있습니다. 50년이넘는세월동안, 이곳의젊고오래된포도나무들은모두전통적인 방식과소량생산을통해뛰어난품질을생산해냅니다. 라스타파 와이너리의와인을한모금마시는순간, 베르디키오품종을향한",
    "storyEn": "Artisanal estate in Castelli di Jesi, Staffolo (AN) (약 45,000병/yr). The rising superstar of Verdicchio—combining Chablis-like tension with Meursault-like silkiness.",
    "highlightsKo": [
      "1972년 식재된 싱글 올드 빈야드 '린크로카(Rincrocca)'로 미슐랭 3스타 다수 입점",
      "콘크리트 탱크 발효와 충분한 병 숙성으로 베르디키오의 격을 높임",
      "이탈리아 알바 피아짜 두오모·레 칼란드레·레알레 등 정상급 레스토랑 리스팅"
    ],
    "highlightsEn": [
      "The rising superstar of Verdicchio—combining Chablis-like tension with Meursault-like silkiness.",
      "Region: Castelli di Jesi, Staffolo (AN)",
      "Annual production: 약 45,000병"
    ],
    "photos": [
      "/media/producers/la_staffa_1.webp",
      "/media/producers/la_staffa_2.webp",
      "/media/producers/la_staffa_3.webp"
    ]
  },
  {
    "id": "feudo_dugni",
    "nameEn": "Feudo D'Ugni",
    "nameKo": "페우도 두니",
    "regionId": "abruzzo",
    "subregion": "Maiella",
    "village": "San Valentino (PE)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 4,000병",
    "winemakerKo": "크리스티아노",
    "winemakerEn": "Cristiano",
    "taglineKo": "마이엘라 산맥 자락에서 연간 단 4,000병만 빚어내는 극소량 고산 장인 와이너리.",
    "taglineEn": "A tiny mountain estate in the Maiella foothills producing just 4,000 bottles of pure artisanal wine a year.",
    "storyKo": "아브루쪼지역의와일드한산맥에서독보적인걸작을만들어내는생산자 저희는잊지못할순간을경험했습니다. 크리스티아나생산자의와인을한모금해보면바로 이유를알수있습니다. 길도닿지않는곳, 오직발걸음만이닿을수있는비밀스러운장소에서 크리스티아나의세계에들어서는순간, 시간은멈춘듯합니다. 눈앞에펼쳐진그녀의셀러앞 풍경은그자체로한폭의그림입니다. 야생의자연에둘러싸인포도밭, 웅장한마젤라산맥을 배경으로자리잡은소박한나무집. 마치동화속세계로발을들인듯한느낌이었습니다. 도착하자마자, 저희를반겨준것은크리스티아나의닭들이었습니다. 마트로나, 네리노, 레미... 각각이름을가진이닭들의환영인사가이곳의특별함을더욱빛나게했습니다. 고양이와",
    "storyEn": "Artisanal estate in Maiella, San Valentino (PE) (약 4,000병/yr). A tiny mountain estate in the Maiella foothills producing just 4,000 bottles of pure artisanal wine a year.",
    "highlightsKo": [
      "아브루쪼 마이엘라 산악 지대의 극소량(연 4,000병) 생산",
      "수확부터 병입까지 모든 과정을 손으로 돌보는 순수 자연주의",
      "국내 파인 다이닝 피오또(Fiotto) 등에서 사랑받는 희소 퀴베"
    ],
    "highlightsEn": [
      "A tiny mountain estate in the Maiella foothills producing just 4,000 bottles of pure artisanal wine a year.",
      "Region: Maiella, San Valentino (PE)",
      "Annual production: 약 4,000병"
    ],
    "photos": [
      "/media/producers/feudo_dugni_1.webp",
      "/media/producers/feudo_dugni_2.webp",
      "/media/producers/feudo_dugni_3.webp",
      "/media/producers/feudo_dugni_4.webp"
    ]
  },
  {
    "id": "stefanago",
    "nameEn": "Stefanago",
    "nameKo": "스테파나고",
    "regionId": "lombardia",
    "subregion": "Oltrepò Pavese",
    "village": "Fortunago (PV)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 50,000병",
    "winemakerKo": "바라초니 가문",
    "winemakerEn": "Barazzoni Family",
    "taglineKo": "6세대에 걸친 안체스트랄레 레전드. 48개월에서 120개월까지 리 위에서 기다린 스푸만테.",
    "taglineEn": "Six generations of ancestral sparkling mastery—aged 48 to 120 months on the lees with zero dosage.",
    "storyKo": "카스텔로디스테파나고와이너리는올트레포파베제(Oltrepò Pavese) 지역의역사적인 와인생산자입니다. 이와이너리는자연의개입을최소화하면서지역특성을담은와인을 생산하는데큰역할을하고있습니다. 특히독특하고혁신적인스파클링와인제조로 명성이높으며, 이들은펫낫과유사한＂안체스트랄(Ancestrale)\" 방식으로스파클링 와인을생산합니다. 이방식은전통적인클래식방식과병내재발효의중간형태로, 자연 효모와잔류당분이병안에서자연스러운2차발효를일으킵니다. 카스텔로디 스테파나고와이너리는깊은풍미와뛰어난품질로와인애호가들사이에서높은평가를 이와이너리는가족경영와이너리로, 안토니에타(Antonietta)가상업및행정업무를",
    "storyEn": "Artisanal estate in Oltrepò Pavese, Fortunago (PV) (약 50,000병/yr). Six generations of ancestral sparkling mastery—aged 48 to 120 months on the lees with zero dosage.",
    "highlightsKo": [
      "올트레포 파베세 포르투나고 언덕의 6세대 가족 경영 와이너리",
      "48개월·60개월·120개월 초장기 효모 앙금(Lees) 숙성",
      "버블이 아닌 '와인 본연의 깊이'를 먼저 느끼게 하는 제로 도사주 스타일"
    ],
    "highlightsEn": [
      "Six generations of ancestral sparkling mastery—aged 48 to 120 months on the lees with zero dosage.",
      "Region: Oltrepò Pavese, Fortunago (PV)",
      "Annual production: 약 50,000병"
    ],
    "photos": [
      "/media/producers/stefanago_1.webp",
      "/media/producers/stefanago_2.webp",
      "/media/producers/stefanago_3.webp",
      "/media/producers/stefanago_4.webp"
    ]
  },
  {
    "id": "perego",
    "nameEn": "Perego",
    "nameKo": "페레고",
    "regionId": "lombardia",
    "subregion": "Oltrepò Pavese",
    "village": "Rovescala (PV)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 50,000병",
    "winemakerKo": "조르지오 페레고",
    "winemakerEn": "Giorgio Perego",
    "taglineKo": "할아버지처럼 와인메이커가 되고 싶다던 7살 소년이 지켜낸 로베스칼라 마을의 오래된 밭.",
    "taglineEn": "A promise kept since age seven—preserving historic hillside vineyards in the wine village of Rovescala.",
    "storyKo": "할아버지처럼와인메이커가되고싶다고했던7살의조르지오는, 시간이 지나서밀라노도시생활을접고그의뿌리를따라고향으로돌아가 와인을만들기시작하며감정적이고따뜻한와인을생산합니다. 조르지오는열정과유쾌함이넘치는와인메이커입니다. 그가애정하는 롬바르디아주의올트레포파베제(Oltrepo' Pavese) 지역토착포도만을 고집하며, 이지역의영혼을담아낸독특한와인을탄생시킵니다. 그의7헥타르와이너리밭은밀라노에서약100km 떨어진롬바르디아와 에밀리아경계의아름다운올트레포파베세언덕에자리잡고있습니다.",
    "storyEn": "Artisanal estate in Oltrepò Pavese, Rovescala (PV) (약 50,000병/yr). A promise kept since age seven—preserving historic hillside vineyards in the wine village of Rovescala.",
    "highlightsKo": [
      "밀라노 남쪽 100km, 중세 로마 시대부터 포도를 키워온 로베스칼라 마을",
      "올드 바인 싱글 빈야드 '레 몰레(Le Mole)' 등 지역성 짙은 와인 양조",
      "오랜 시간 기다림을 통해 부드럽고 복합적인 향미를 완성"
    ],
    "highlightsEn": [
      "A promise kept since age seven—preserving historic hillside vineyards in the wine village of Rovescala.",
      "Region: Oltrepò Pavese, Rovescala (PV)",
      "Annual production: 약 50,000병"
    ],
    "photos": [
      "/media/producers/perego_1.webp",
      "/media/producers/perego_2.webp"
    ]
  },
  {
    "id": "le_strie",
    "nameEn": "Le Strie",
    "nameKo": "레 스트리에",
    "regionId": "lombardia",
    "subregion": "Valtellina",
    "village": "Teglio (SO)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 10,000병",
    "winemakerKo": "레 스트리에 가문",
    "winemakerEn": "Le Strie Family",
    "taglineKo": "알프스 급경사 석축 밭에서 연 1만 병만 빚는 발텔리나 고산 네비올로와 1,066병의 스포르자토.",
    "taglineEn": "Heroic Alpine viticulture in Valtellina—just 10,000 bottles a year, including rare 1,066-bottle Sforzato.",
    "storyKo": "영웅적인와인메이킹, 특별한떼루아를담은매력적인와인들을쏟아내는 Le Strie 와이너리는발텔리나에위치하며, 스위스국경에접한롬바르디아 최북단의알프스계곡입니다. 수세기동안이곳주민들은가파른산비탈에 돌담을쌓아산에서작은경작지를일궈냈습니다. 이가파른테라스에서의 와인생산은유네스코인류유산으로등재되어, 오늘날에도기계화가 불가능해모든작업은수십년전방식그대로이루어집니다. 테라스의토양은주민들이직접계곡아래에서운반해온모래질의매우 산성이강한자갈이풍부한토양입니다. 이곳에서주로재배되는포도는",
    "storyEn": "Artisanal estate in Valtellina, Teglio (SO) (약 10,000병/yr). Heroic Alpine viticulture in Valtellina—just 10,000 bottles a year, including rare 1,066-bottle Sforzato.",
    "highlightsKo": [
      "발텔리나 테글리오 급경사 계단식 포도밭의 수작업 영웅적 포도재배",
      "레오나르도 다빈치가 극찬한 건조 네비올로 '스포르자토' 단 1,066병 생산",
      "올드 빈티지(2011) 발텔리나 수페리오레의 섬세한 고산 우아함"
    ],
    "highlightsEn": [
      "Heroic Alpine viticulture in Valtellina—just 10,000 bottles a year, including rare 1,066-bottle Sforzato.",
      "Region: Valtellina, Teglio (SO)",
      "Annual production: 약 10,000병"
    ],
    "photos": [
      "/media/producers/le_strie_1.webp",
      "/media/producers/le_strie_2.webp",
      "/media/producers/le_strie_3.webp"
    ]
  },
  {
    "id": "sannas",
    "nameEn": "Sannas",
    "nameKo": "산나스",
    "regionId": "sardegna",
    "subregion": "Barbagia",
    "village": "Mamoiada (NU)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 8,000병",
    "winemakerKo": "산나스",
    "winemakerEn": "Sannas",
    "taglineKo": "파리 아르페주와 스위스 슐로스 샤우엔슈타인이 선택한 사르데냐 마모이아다의 극소량 칸노나우.",
    "taglineEn": "Selected by Paris's Arpège and Schloss Schauenstein—high-altitude old-vine Cannonau from Mamoiada.",
    "storyKo": "칸노나우가지배하는마모이아다마을의도깨비와인메이커. 칸노나우를그 누구보다정성스럽게표현하여심오하고깊이있게표현해내는생산자 사르데냐는제(Antonio Sulis)가태어난고향이며, 저는오랜세월칸노나우 와인과함께인생의순간들을채워왔습니다. SANNAS 와이너리의 칸노나우를한국에들여온것은단순히잘만들어진와인이라기보다, 그의 와인한잔속에는그땅의기운이고스란히담겨있어, 한모금마실 때마다저를고향의품으로데려가는마법같은힘이있기때문입니다. 마모이아다라는시간이멈춘듯한작은마을에있습니다. 이곳에발을",
    "storyEn": "Artisanal estate in Barbagia, Mamoiada (NU) (약 8,000병/yr). Selected by Paris's Arpège and Schloss Schauenstein—high-altitude old-vine Cannonau from Mamoiada.",
    "highlightsKo": [
      "사르데냐 마모이아다 화강암 고지대에서 연간 약 8,000병 극소량 생산",
      "파리 미슐랭 3스타 아르페주(Arpège)·이탈리아 레알레(Reale) 리스팅",
      "거친 야생미 대신 맑고 섬세한 붉은 과실과 미네랄이 돋보이는 칸노나우"
    ],
    "highlightsEn": [
      "Selected by Paris's Arpège and Schloss Schauenstein—high-altitude old-vine Cannonau from Mamoiada.",
      "Region: Barbagia, Mamoiada (NU)",
      "Annual production: 약 8,000병"
    ],
    "photos": [
      "/media/producers/sannas_1.webp",
      "/media/producers/sannas_2.webp",
      "/media/producers/sannas_3.webp"
    ]
  },
  {
    "id": "serra",
    "nameEn": "Serra",
    "nameKo": "세라",
    "regionId": "sardegna",
    "subregion": "Oristano",
    "village": "Zeddiani (OR)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 60,000병",
    "winemakerKo": "세라 가문",
    "winemakerEn": "Serra Family",
    "taglineKo": "사르데냐 오리스타노의 시간과 효모 막(Flor)이 빚어내는 독보적인 숙성 화이트, 베르나차.",
    "taglineEn": "Guardians of Vernaccia di Oristano—capturing time, sea salt, and flor complexity in Sardinia.",
    "storyKo": "사르데냐의귀하고귀한금과같은와이너리. 플로르숙성아래세대를걸친 Serra 와이너리에서는오직베르나챠디오리스타노만생산합니다. 완벽함을추구합니다. 그들은 가장최근릴리즈한와인이10년이넘은와인입니다. 작은강들이많은바다근처의서쪽 사르데냐에위치한와이너리로토양은자갈과점토가섞인모래이며, 과거에해저였습니다. Serra 와이너리의베르나챠디오리스타노는60-75년된오래된포도나무에서수확한포도로양조되며, 이포도나무들은관목형태로재배되고수확량이적어각나무마다소량의포도만생산합니다. 포도는줄기를제거하고부드럽게압착된후스킨컨택은발효가시작되도록몇시간만진행합니다. 발효는콘크리트탱크에서이루어진다음플로르(Flor, 효모막) 아래에서작은밤나무통에서",
    "storyEn": "Artisanal estate in Oristano, Zeddiani (OR) (약 60,000병/yr). Guardians of Vernaccia di Oristano—capturing time, sea salt, and flor complexity in Sardinia.",
    "highlightsKo": [
      "사르데냐 서부 오리스타노의 유서 깊은 토착 품종 베르나차 전문 생산자",
      "장기 산화 숙성으로 견과류·말린 과일·짭조름한 미네랄의 깊은 여운 구현",
      "식전주부터 숙성 치즈·어란 파스타까지 폭넓은 미식 페어링"
    ],
    "highlightsEn": [
      "Guardians of Vernaccia di Oristano—capturing time, sea salt, and flor complexity in Sardinia.",
      "Region: Oristano, Zeddiani (OR)",
      "Annual production: 약 60,000병"
    ],
    "photos": [
      "/media/producers/serra_1.webp",
      "/media/producers/serra_2.webp",
      "/media/producers/serra_3.webp",
      "/media/producers/serra_4.webp"
    ]
  },
  {
    "id": "tenuta_lenzini",
    "nameEn": "Tenuta Lenzini",
    "nameKo": "테누타 렌치니",
    "regionId": "toscana",
    "subregion": "Colline Lucchesi",
    "village": "Lucca (LU)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 50,000병",
    "winemakerKo": "베네데타 & 미켈레",
    "winemakerEn": "Benedetta & Michele",
    "taglineKo": "토스카나 루카 언덕의 바이오다이내믹 선구자. 보르도 품종에 토스카나의 햇살을 담다.",
    "taglineEn": "Biodynamic pioneers in the hills of Lucca, crafting vibrant coastal expressions of Bordeaux varieties.",
    "storyKo": "태양, 땅, 그리고포도로토스카나멜로디를쓰는밸런스에뛰어난 토스카나의보석, 루카언덕의그라냐노에자리한테누타렌지니는자연의아름다운풍경속에 조화롭게자리하고있습니다. 24핵타르의넓은대지위에13핵타르의포도밭과4핵타르의 올리브숲이조화롭게어우러져있습니다. 이곳에서자라는포도품종들은주로프랑스 있습니다. 그시대이후로이지역에는프랑스포도품종의전통이견고하게유지되어오면서, 그가만들어내는와인들은풍부한메를로, 우아한까베르네쇼비뇽, 섬세한까베르네프랑, 매우부드러운시라, 개성넘치는알리칸테부셰, 그리고프레쉬함이가득들어있는쇼비뇽 블랑과베르멘티노가토스카나의햇살아래정성스럽게재배됩니다.",
    "storyEn": "Artisanal estate in Colline Lucchesi, Lucca (LU) (약 50,000병/yr). Biodynamic pioneers in the hills of Lucca, crafting vibrant coastal expressions of Bordeaux varieties.",
    "highlightsKo": [
      "토스카나 루카(Lucca) 해안 인접 언덕의 바이오다이내믹 와이너리",
      "루카·포르테 데이 마르미 지역 미슐랭 레스토랑 다수 입점",
      "신선한 과실미와 깔끔한 구조감이 조화로운 컨템포러리 토스카나"
    ],
    "highlightsEn": [
      "Biodynamic pioneers in the hills of Lucca, crafting vibrant coastal expressions of Bordeaux varieties.",
      "Region: Colline Lucchesi, Lucca (LU)",
      "Annual production: 약 50,000병"
    ],
    "photos": [
      "/media/producers/tenuta_lenzini_1.webp",
      "/media/producers/tenuta_lenzini_2.webp",
      "/media/producers/tenuta_lenzini_3.webp",
      "/media/producers/tenuta_lenzini_4.webp"
    ]
  },
  {
    "id": "tanganelli",
    "nameEn": "Tanganelli",
    "nameKo": "탕가넬리",
    "regionId": "toscana",
    "subregion": "Cortona",
    "village": "Castiglion Fiorentino (AR)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 10,000병",
    "winemakerKo": "마르코 탕가넬리",
    "winemakerEn": "Marco Tanganelli",
    "taglineKo": "코르토나 언덕에서 연 1만 병만 빚는 순수한 토스카나 스킨 컨택과 로우 인터벤션 와인.",
    "taglineEn": "Tiny 10,000-bottle Cortona estate crafting lively, unmanipulated Tuscan whites and skin-contact gems.",
    "storyKo": "소박하고감정적인와인들을만드는토스카나의오래된장인 토스카나동쪽에자리한까를로탕가넬리는소규모와이너리로약50년전, 마르코의 아버지까를로가설립한와이너리입니다. 오랫동안가족과지역주민들만을위한특별한 장소였으며, 90년대까지상업적으로판매되지않았습니다. 현재생산자마르코는마을고지대에위치한5헥타르의포도밭에서트레비아노, 말바지아, 산제오베제품종을정성껏재배합니다. 그의와인은전통적인토스카나농부들의방식을 따르며, 이는진정한예술과장인정신의표현입니다. 자연그대로의순수한와인을생산해 해발600m 고지대에위치한포도밭에는110년된고목들이자라고있으며, 살충제나",
    "storyEn": "Artisanal estate in Cortona, Castiglion Fiorentino (AR) (약 10,000병/yr). Tiny 10,000-bottle Cortona estate crafting lively, unmanipulated Tuscan whites and skin-contact gems.",
    "highlightsKo": [
      "토스카나 동부 코르토나(Cortona) 카스틸리온 피오렌티노의 가족 와이너리",
      "화학적 개입을 배제한 자연 발효와 편안한 음용성",
      "아나트리노·피피리 등 개성 넘치는 소량 퀴베 생산"
    ],
    "highlightsEn": [
      "Tiny 10,000-bottle Cortona estate crafting lively, unmanipulated Tuscan whites and skin-contact gems.",
      "Region: Cortona, Castiglion Fiorentino (AR)",
      "Annual production: 약 10,000병"
    ],
    "photos": [
      "/media/producers/tanganelli_1.webp",
      "/media/producers/tanganelli_2.webp",
      "/media/producers/tanganelli_3.webp",
      "/media/producers/tanganelli_4.webp"
    ]
  },
  {
    "id": "paradiso_di_cacuci",
    "nameEn": "Paradiso di Cacuci",
    "nameKo": "파라디소 디 카쿠치",
    "regionId": "toscana",
    "subregion": "Montalcino",
    "village": "Montalcino (SI)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 25,000병",
    "winemakerKo": "파라디소 디 카쿠치",
    "winemakerEn": "Paradiso di Cacuci",
    "taglineKo": "몬탈치노 북서쪽 '천국'이라 불리는 언덕에서 빚는 클래식하고 우아한 브루넬로 디 몬탈치노.",
    "taglineEn": "Classic, graceful Brunello di Montalcino from the revered northwest slopes of Montalcino.",
    "storyKo": "1964년에설립된6헥타르규모의작은와이너리로, 몬탈치노마을의북쪽사면에서오직 산지오베제만을재배합니다. 더정확히말하자면, 몬탈치노에서온브루넬로디 Paradiso라는이름처럼, 이곳은숲으로둘러싸인천국의한조각입니다. 해발약370미터 높이에서, 명성높은Montosoli (몬토솔리) 언덕인근의Canalicchi alti (카날리키알티) 브루넬로와인은힘과구조감보다는섬세함과우아함으로표현합니다. 포도나무는점토, 해저모래, 화산암이복합적으로이루어진토양에뿌리를내리고있습니다. 클래식하고전통적인와인이지만결코지루하지않고, 과도한오크사용으로본질을잃지 않으며, 잠깐의트렌드에타협하지않습니다. 전통적인브루넬로그자체를맛볼수있는",
    "storyEn": "Artisanal estate in Montalcino, Montalcino (SI) (약 25,000병/yr). Classic, graceful Brunello di Montalcino from the revered northwest slopes of Montalcino.",
    "highlightsKo": [
      "몬탈치노 북서부 최고급 구획에서 연 약 25,000병 정통 양조",
      "산지오베제 그로쏘 100%의 투명한 산미와 실키한 타닌",
      "2017·2018·2020 다수 빈티지 버티컬 테이스팅 가능"
    ],
    "highlightsEn": [
      "Classic, graceful Brunello di Montalcino from the revered northwest slopes of Montalcino.",
      "Region: Montalcino, Montalcino (SI)",
      "Annual production: 약 25,000병"
    ],
    "photos": [
      "/media/producers/paradiso_di_cacuci_1.webp",
      "/media/producers/paradiso_di_cacuci_2.webp",
      "/media/producers/paradiso_di_cacuci_3.webp",
      "/media/producers/paradiso_di_cacuci_4.webp"
    ]
  },
  {
    "id": "quarticello",
    "nameEn": "Quarticello",
    "nameKo": "콰르티첼로",
    "regionId": "emilia",
    "subregion": "Emilia",
    "village": "Montecchio Emilia (RE)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 40,000병",
    "winemakerKo": "로베르토 마에스트리",
    "winemakerEn": "Roberto Maestri",
    "taglineKo": "로컬 농부의 전통 스파클링을 샴페인 수준의 정교함으로 끌어올린 에밀리아의 개척자.",
    "taglineEn": "Elevating traditional Emilian farmer sparkling wines to Champagne-level finesse with native Spergola.",
    "storyKo": "투박하지만진정성있는에밀리아의떼루아를완벽하게표현 Tuscan-Emilian 아페니니끝자락, Reggio Emilia 와Parma의지역과나뉘는강둑에 위치한Val d’Enza Reggio Emilia에와이너리는위치하고있습니다. 로컬포도인 람부르스코마에스트리, 람부르스코살라미노, 람부르스코그라스파로사, 말보장띠, 그리고말바지아디칸디아와같은토착품종에집중하며와인을생산하고있습니다. 콰르티첼로와이너리는진정한자연의철학을와인에담아냅니다. 그어떤인공적인 첨가물없이, 오직유기농원칙만을고수하며와인을생산해내며, 진실되고생동감 가족의포도밭에서, 생산자로베르토는지역에서가장소울이담긴스파클링와인을",
    "storyEn": "Artisanal estate in Emilia, Montecchio Emilia (RE) (약 40,000병/yr). Elevating traditional Emilian farmer sparkling wines to Champagne-level finesse with native Spergola.",
    "highlightsKo": [
      "에밀리아 몬테키오의 토착 품종 스페르골라(Spergola)로 빚은 제로 도사주 스파클링",
      "24개월 리 숙성이 선사하는 마누카꿀·브리오슈의 복합미",
      "슬로베니아 히샤 프랑코(Hiša Franko) 리스팅 생산자"
    ],
    "highlightsEn": [
      "Elevating traditional Emilian farmer sparkling wines to Champagne-level finesse with native Spergola.",
      "Region: Emilia, Montecchio Emilia (RE)",
      "Annual production: 약 40,000병"
    ],
    "photos": [
      "/media/producers/quarticello_1.webp",
      "/media/producers/quarticello_2.webp",
      "/media/producers/quarticello_3.webp",
      "/media/producers/quarticello_4.webp"
    ]
  },
  {
    "id": "la_tosa",
    "nameEn": "La Tosa",
    "nameKo": "라 토사",
    "regionId": "emilia",
    "subregion": "Colli Piacentini",
    "village": "Vigolzone (PC)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 100,000병",
    "winemakerKo": "스테파노 & 페루치오 피초니",
    "winemakerEn": "Stefano & Ferruccio Pizzamiglio",
    "taglineKo": "오스테리아 프란체스카나가 선택한 에밀리아 아로마틱 화이트의 교과서.",
    "taglineEn": "Chosen by Osteria Francescana—the benchmark for aromatic Emilia-Romagna Malvasia.",
    "storyKo": "Risotto with asparagus and lemon. 민어with fennel 마시모보뚜라셰프는소리쏘디치엘로(Sorriso di Cielo)와인에아무것도 곁들이지않은파르미지아노레지아노를곁들이기를권합니다. 라토사와이너리를한마디로정의하면정밀함, 균형, 그리고구획별떼루아의해석입니다. 와인생산자스테파노는프랑스곳곳을여행하며배우고일했습니다. 고향피아첸차언덕의언어를 더또렷하게들려주는법을배우는과정이었습니다. 그의목표는자신의땅이지닌다채로움과아직 드러나지않은잠재력을발견하여와인에고스란히표현하는것입니다. 피아첸차남쪽, 에밀리아의구릉에자리하여, 모자이크처럼펼쳐진토양의축복을받았습니다.",
    "storyEn": "Artisanal estate in Colli Piacentini, Vigolzone (PC) (약 100,000병/yr). Chosen by Osteria Francescana—the benchmark for aromatic Emilia-Romagna Malvasia.",
    "highlightsKo": [
      "세계 최고 레스토랑 오스테리아 프란체스카나(Osteria Francescana) 리스팅",
      "말바지아 디 칸디아 아로마티카의 화사한 꽃향과 드라이한 피니시",
      "와인 박물관을 함께 운영하며 지역 포도 문화를 보존하는 장인 와이너리"
    ],
    "highlightsEn": [
      "Chosen by Osteria Francescana—the benchmark for aromatic Emilia-Romagna Malvasia.",
      "Region: Colli Piacentini, Vigolzone (PC)",
      "Annual production: 약 100,000병"
    ],
    "photos": [
      "/media/producers/la_tosa_1.webp",
      "/media/producers/la_tosa_2.webp",
      "/media/producers/la_tosa_3.webp",
      "/media/producers/la_tosa_4.webp"
    ]
  },
  {
    "id": "alla_costiera",
    "nameEn": "Alla Costiera",
    "nameKo": "알라 코스티에라",
    "regionId": "veneto",
    "subregion": "Colli Euganei",
    "village": "Vo' (PD)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "annualProduction": "약 50,000병",
    "winemakerKo": "필리포 간딘",
    "winemakerEn": "Filippo Gamba",
    "taglineKo": "베네토 화산토 언덕의 순수함을 맑고 경쾌하게 담아내는 '베네토의 작은 헐크'.",
    "taglineEn": "Clean, crisp, volcanic energy from Veneto's Colli Euganei hills.",
    "storyKo": "이탈리아우디네에서의저녁, 한와인바에서바의주인과와인을마시며이야기를나누고있었습니다. 다음날파도바를지나밀라노로돌아갈예정이었는데, 주인이친구필리포의와이너리‘알라코스티에라’의 와인을추천해주었고, 와인은너무나도인상적이어서생산자필리포에게연락했습니다. 그는갑작스러운 연락에도기꺼이와이너리를보여주겠다고했습니다. 도착하자두마리의개가먼저반갑게맞이해주며, 예전에소와말이있던공간을리모델링한테이스팅룸이있었습니다. 생산자필리포의아내엘리사와두 아이들이환영해주었습니다. 잠시후, 밭일을하던작업복차림그대로필리포가도착해강한악수를 건넸습니다. 그는베네토지방의사투리를구사하는듬직한모습이인상적이었습니다. 필리포는1998년부터바이오다이나믹농법으로자연주의와인을생산하기시작했습니다. 그는자연에대한",
    "storyEn": "Artisanal estate in Colli Euganei, Vo' (PD) (약 50,000병/yr). Clean, crisp, volcanic energy from Veneto's Colli Euganei hills.",
    "highlightsKo": [
      "베네토 콜리 에우가네이(Colli Euganei) 화산토 언덕의 유기농 와이너리",
      "인위적인 무거움을 걷어낸 청량하고 깔끔한 미네랄 화이트",
      "아그네제(Agnese) 등 식탁을 밝히는 직관적 매력"
    ],
    "highlightsEn": [
      "Clean, crisp, volcanic energy from Veneto's Colli Euganei hills.",
      "Region: Colli Euganei, Vo' (PD)",
      "Annual production: 약 50,000병"
    ],
    "photos": [
      "/media/producers/alla_costiera_1.webp",
      "/media/producers/alla_costiera_2.webp"
    ]
  },
  {
    "id": "bouquin_dupont",
    "nameEn": "Bouquin Dupont",
    "nameKo": "부캥 뒤퐁",
    "regionId": "champagne",
    "subregion": "Côte des Blancs · Avize",
    "village": "Avize",
    "countryKo": "프랑스",
    "countryEn": "France",
    "countryCode": "FR",
    "annualProduction": "약 15,000병",
    "winemakerKo": "부캥 뒤퐁 가문",
    "winemakerEn": "Bouquin Dupont Family",
    "taglineKo": "1934년 식재 올드 바인과 솔레라 블렌딩으로 아비즈 그랑 크뤼 백악질 떼루아를 비추다.",
    "taglineEn": "Illuminating Avize Grand Cru chalk terroir through 1934 old vines and perpetual solera reserves.",
    "storyKo": "Bouquin Dupont은소규모의RM(Recoltant Manipulant) 아티잔생산자로, 직접와이너리를소유하고, 수확하며, 자신의셀러에서직접와인을생산하는장인와인메이커입니다. 1929년부터특별한그랑 크뤼인아비즈에서샴페인을양조해왔습니다. 아비즈는17개그랑크뤼마을중하나로, 석회질과 미네랄이풍부한샤르도네로유명한코트드블랑지역에위치해있습니다. 현소유주인도미니크뒤퐁은아비즈그랑크뤼에대한자신만의해석을가지고있어, 그의샴페인은 우아하면서도독특한개성을지니며, 동시에아비즈스타일의특징인날카로운산미와석회질의 미네랄리티를유지합니다. Bouquin Dupont 와인은전통적인농업방식으로관리된오래된 포도나무에서생산되며, 인공적인개입이나화학성분없이장인적인양조방식을통해만들어집니다.",
    "storyEn": "Artisanal estate in Côte des Blancs · Avize, Avize (약 15,000병/yr). Illuminating Avize Grand Cru chalk terroir through 1934 old vines and perpetual solera reserves.",
    "highlightsKo": [
      "샹파뉴 코트 데 블랑 그랑 크뤼 아비즈(Avize) 마을에서 연 15,000병 극소량 생산",
      "1934년 심어진 올드 바인 샤르도네와 말로락틱 비발효의 날카로운 산도",
      "2008~2019 솔레라 방식 리저브 블렌딩과 5년 이상 리 숙성",
      "피아짜 두오모·콘디비데레 등 이탈리아 미슐랭 스타 레스토랑 다수 입점"
    ],
    "highlightsEn": [
      "Illuminating Avize Grand Cru chalk terroir through 1934 old vines and perpetual solera reserves.",
      "Region: Côte des Blancs · Avize, Avize",
      "Annual production: 약 15,000병"
    ],
    "photos": [
      "/media/producers/bouquin_dupont_1.webp",
      "/media/producers/bouquin_dupont_2.webp",
      "/media/producers/bouquin_dupont_3.webp"
    ]
  }
];

export const INITIAL_WINES: WineCard[] = [
  {
    "id": "cn_p10",
    "importerId": "cannonau",
    "producerId": "bouquin_dupont",
    "regionId": "champagne",
    "category": "sparkling",
    "nameEn": "Vieille Vigne Reserve Grand Cru",
    "nameKo": "비에이유 비뉴 리저브 그랑 크뤼",
    "vintage": "수확의⅓ 2019 and ⅔2020",
    "abv": "12%",
    "grapesKo": "샤르도네",
    "grapesEn": "샤르도네",
    "countryKo": "프랑스",
    "countryEn": "France",
    "countryCode": "FR",
    "subregion": "Avize Grand Cru single vine La Fosse aux Pourceaux 91y",
    "oneLinerKo": "자크셀로스는샴페인애호가와전문가들사이에서아마도가장상징적인아티장샴페인생산자일것입니다.",
    "oneLinerEn": "Bouquin Dupont · Avize Grand Cru single vine La Fosse aux Pourceaux 91y (수확의⅓ 2019 and ⅔2020)",
    "tastingNotesKo": "라임제스트, 귤, 백도, 브리오슈, 젖은돌",
    "tastingNotesEn": "라임제스트, 귤, 백도, 브리오슈, 젖은돌",
    "pairingKo": "Rosted paprikas with anchovies",
    "pairingEn": "Rosted paprikas with anchovies",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "자크셀로스는샴페인애호가와전문가들사이에서아마도가장상징적인아티장샴페인생산자일것입니다. 셀로스의 유명한레스토랑'Les Avisés'에서는이와인이하우스샴페인으로쓰입니다. 이는품질이떨어지거나값싼와인이라는뜻이 아니라, 바로Anselme Selosse의집이기때문입니다. 이와인이하우스샴페인인이유는따로있습니다. 그곳의다른 샴페인들은수백, 수천유로에이르는데비해, 이와인은100유로가채되지않는가격으로셀로스와다른위대한 생산자들의아티장철학과스타일을닮아있습니다. 생동감있고날카로운산도를그대로간직하면서도더숙성되고 실키합니다. Bouquin Dupont의와인들은저마다특징이뚜렷하게다릅니다. 그래서각각을리스트에올릴이유가 충분합니다. 풍부하고미식와인으로, 설탕에절인과일과꿀, 향신료의노트가느껴집니다. 오랜효모숙성은풍부함을 더하며, 긴시간속에서어떻게변해왔는지를보여줍니다. 효모의자가분해덕분에입안을부드럽게감싸고, 미네랄과 초크의구조감이여운으로이어집니다. 여기서숙성은무거움이나산화된느낌이아니라궁극의미덕입니다. 이와인은 신선함과숙성이서로반대되는것이아님을보여주며, 위대한샴페인은그둘을모두지닐수있다는것을확인시켜줍니다. 굴과갑각류에어울릴만큼신선하고, 관자나가벼운소스를곁들인생선에어울릴만큼질감이있으며, 식사전반으로",
    "photo": "/media/wines/wine_p10.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZA D’UOMO",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      },
      {
        "name": "CONDIVIDERE",
        "location": "Italy, Torino, Piemonte"
      },
      {
        "name": "LES AVISES",
        "location": "FRACE, Champagne, Avize"
      },
      {
        "name": "LA DISPENSA DI SAN FELICE",
        "location": "Italy, Garda Lake, Lombardia"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 18,
    "staffTalk30sKo": "샹파뉴 Avize Grand Cru single vine La Fosse aux Pourceaux 91y의 부캥 뒤퐁(Bouquin Dupont)가 샤르도네 품종으로 빚은 와인입니다. 잔에서는 라임제스트, 귤, 백도, 브리오슈, 젖은돌 매력이 느껴지며, Rosted paprikas with anchovies와 훌륭하게 어우러집니다. 해외 PIAZZA D’UOMO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bouquin Dupont in Avize Grand Cru single vine La Fosse aux Pourceaux 91y, Champagne from 샤르도네. Highlights: 자크셀로스는샴페인애호가와전문가들사이에서아마도가장상징적인아티장샴페인생산자일것입니다. Ideal with Rosted paprikas with anchovies.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "라임제스트, 귤, 백도, 브리오슈, 젖은돌",
        "qEn": "What are the key tasting notes?",
        "aEn": "라임제스트, 귤, 백도, 브리오슈, 젖은돌"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Rosted paprikas with anchovies'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Rosted paprikas with anchovies"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "부캥 뒤퐁(Bouquin Dupont) — 1934년 식재 올드 바인과 솔레라 블렌딩으로 아비즈 그랑 크뤼 백악질 떼루아를 비추다.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bouquin Dupont — Illuminating Avize Grand Cru chalk terroir through 1934 old vines and perpetual solera reserves."
      }
    ]
  },
  {
    "id": "cn_p11",
    "importerId": "cannonau",
    "producerId": "bouquin_dupont",
    "regionId": "champagne",
    "category": "sparkling",
    "nameEn": "Cuvée du Dom Grand Cru Vieille Vignes",
    "nameKo": "꾸베 뒤 돔 그랑 크뤼",
    "vintage": "Harvest ⅓ 2018 and ⅔2019",
    "abv": "12.35%",
    "grapesKo": "샤르도네",
    "grapesEn": "샤르도네",
    "countryKo": "프랑스",
    "countryEn": "France",
    "countryCode": "FR",
    "subregion": "Avize Grand Cru, 86년된싱글빈야드",
    "oneLinerKo": "꾸베돔그랑크루Gr and C r u NV 1 8&1 9 이샴페인은기포가잦아든다고끝나지않고, 한잔의스틸와인처럼입안에서여운으로이어집니다.",
    "oneLinerEn": "Bouquin Dupont · Avize Grand Cru, 86년된싱글빈야드 (Harvest ⅓ 2018 and ⅔2019)",
    "tastingNotesKo": "쵸키(Chalky) 하며 솔티함, 시트러스, 노란사과, 백도, 헤이즐넛, 브리오슈",
    "tastingNotesEn": "쵸키(Chalky) 하며 솔티함, 시트러스, 노란사과, 백도, 헤이즐넛, 브리오슈",
    "pairingKo": "Pork Loin with garlic, rosemary and sage",
    "pairingEn": "Pork Loin with garlic, rosemary and sage",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "꾸베돔그랑크루Gr and C r u NV 1 8&1 9 이샴페인은기포가잦아든다고끝나지않고, 한잔의스틸와인처럼입안에서여운으로이어집니다. 아비즈 그랑크뤼의 오래된구획에서자란포도로만들어농축미가뛰어나며, 오크숙성을통해맛의깊이를더하면서도아비즈그랑크뤼 특유의우아함과날카로운산미를해치지않습니다. 첫인상은초키함과시트러스로레몬제스트, 그리고비온뒤젖은 돌의느낌이먼저다가옵니다. 이어서와인이천천히열리며노란사과, 잘익은백도가피어나고, 이어서헤이즐넛과 브리오슈가뒤따릅니다. 오크의터치는결코그자체로하나의풍미가되지않습니다. 와인을감싸면서도, 산미를덮지 않고깊이와강렬함을더해줍니다. 마치파운드케이크위에얹은레몬글레이즈처럼, 대비속의조화를떠올리게합니다. 공기와만나면좀더감성적인표정이드러나며, 레몬버터, 따뜻한빵껍질, 아몬드크림, 그리고말린살구의터치. 이 풍미들은결코달지않습니다. 단지달콤함의기억일뿐입니다. 피니시는길고드라이하며은은한초크느낌이감돌고, 기포가모두사라진한참뒤까지도시트러스오일과구운견과류의여운이풍성한화이트와인처럼이어집니다.",
    "photo": "/media/wines/wine_p11.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZA D’UOMO",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "LA SPERANZINA",
        "location": "Italy, Sirmione, Lombardia"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      },
      {
        "name": "CONDIVIDERE",
        "location": "Italy, Torino, Piemonte"
      },
      {
        "name": "LES AVISES",
        "location": "FRACE, Champagne, Avize"
      },
      {
        "name": "LA DISPENSA DI SAN FELICE",
        "location": "Italy, Garda Lake, Lombardia"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 12,
    "staffTalk30sKo": "샹파뉴 Avize Grand Cru, 86년된싱글빈야드의 부캥 뒤퐁(Bouquin Dupont)가 샤르도네 품종으로 빚은 와인입니다. 잔에서는 쵸키(Chalky) 하며 솔티함, 시트러스, 노란사과, 백도, 헤이즐넛, 브리오슈 매력이 느껴지며, Pork Loin with garlic, rosemary and sage와 훌륭하게 어우러집니다. 해외 PIAZZA D’UOMO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bouquin Dupont in Avize Grand Cru, 86년된싱글빈야드, Champagne from 샤르도네. Highlights: 꾸베돔그랑크루Gr and C r u NV 1 8&1 9 이샴페인은기포가잦아든다고끝나지않고, 한잔의스틸와인처럼입안에서여운으로이어집니다. Ideal with Pork Loin with garlic, rosemary and sage.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "쵸키(Chalky) 하며 솔티함, 시트러스, 노란사과, 백도, 헤이즐넛, 브리오슈",
        "qEn": "What are the key tasting notes?",
        "aEn": "쵸키(Chalky) 하며 솔티함, 시트러스, 노란사과, 백도, 헤이즐넛, 브리오슈"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Pork Loin with garlic, rosemary and sage'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Pork Loin with garlic, rosemary and sage"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "부캥 뒤퐁(Bouquin Dupont) — 1934년 식재 올드 바인과 솔레라 블렌딩으로 아비즈 그랑 크뤼 백악질 떼루아를 비추다.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bouquin Dupont — Illuminating Avize Grand Cru chalk terroir through 1934 old vines and perpetual solera reserves."
      }
    ]
  },
  {
    "id": "cn_p12",
    "importerId": "cannonau",
    "producerId": "bouquin_dupont",
    "regionId": "champagne",
    "category": "sparkling",
    "nameEn": "Vieille Vigne Soléra Grand Cru",
    "nameKo": "솔레라 그랑 크뤼",
    "vintage": "(2008+09+…+2018) 50% + 2019 (50%)",
    "abv": "12%",
    "grapesKo": "샤르도네",
    "grapesEn": "샤르도네",
    "countryKo": "프랑스",
    "countryEn": "France",
    "countryCode": "FR",
    "subregion": "Champagne Avize Grand Cru",
    "oneLinerKo": "솔레라그랑크루 (20 0 8+0 9+…+2019) 아비즈는Côte des Blancs의그랑크뤼마을입니다.",
    "oneLinerEn": "Bouquin Dupont · Champagne Avize Grand Cru ((2008+09+…+2018) 50% + 2019 (50%))",
    "tastingNotesKo": "시트러스, 날카로운산도와크리미함",
    "tastingNotesEn": "시트러스, 날카로운산도와크리미함",
    "pairingKo": "Vegetable tempura, Roma style Baccala’",
    "pairingEn": "Vegetable tempura, Roma style Baccala’",
    "vinificationKo": "여러 빈티지를 블렌딩하는 솔레라(Solera) 방식",
    "agingKo": "5년간리에서숙성후",
    "descriptionKo": "솔레라그랑크루 (20 0 8+0 9+…+2019) 아비즈는Côte des Blancs의그랑크뤼마을입니다. 1934년에심어진오래된포도나무에서이마을의전통대로 샤르도네만을재배하며, 전형적인석회질토양은와인의맛에서도그특성이그대로드러납니다. 이와인은솔레라 방식으로양조되어2008년부터2018년까지의빈티지를블렌딩하고추가적으로2019년을50% 더하였으며, 데고르주망전5년간리에서숙성후, 병에서숙성됩니다. 말로라틱발효를하지않고날카롭고산도가좋은 스타일의샴페인이지만, 오래숙성된빈티지의복합미와우아한산화된뉘앙스, 크리미함이어우러집니다. 밀레짐과 비교했을과실향이더풍부하게느껴지며, 아비즈지역의떼루아가고스란히표현되어날카로운산도와석회질 풍미를온전히드러냅니다. 자몽과오렌지로마리네이드한카르파초처럼산미가있는요리나타임같은아로마틱 허브를사용한섬세한요리와페어링이즐겁게됩니다. 아비즈의특성을그대로나타내는깊고풍부함이가득한",
    "photo": "/media/wines/wine_p12.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZA D’UOMO",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      },
      {
        "name": "CONDIVIDERE",
        "location": "Italy, Torino, Piemonte"
      },
      {
        "name": "LES AVISES",
        "location": "FRACE, Champagne, Avize"
      },
      {
        "name": "LA DISPENSA DI SAN FELICE",
        "location": "Italy, Garda Lake, Lombardia"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 6,
    "staffTalk30sKo": "샹파뉴 Champagne Avize Grand Cru의 부캥 뒤퐁(Bouquin Dupont)가 샤르도네 품종으로 빚은 와인입니다. 잔에서는 시트러스, 날카로운산도와크리미함 매력이 느껴지며, Vegetable tempura, Roma style Baccala’와 훌륭하게 어우러집니다. 해외 PIAZZA D’UOMO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bouquin Dupont in Champagne Avize Grand Cru, Champagne from 샤르도네. Highlights: 솔레라그랑크루 (20 0 8+0 9+…+2019) 아비즈는Côte des Blancs의그랑크뤼마을입니다. Ideal with Vegetable tempura, Roma style Baccala’.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "시트러스, 날카로운산도와크리미함",
        "qEn": "What are the key tasting notes?",
        "aEn": "시트러스, 날카로운산도와크리미함"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Vegetable tempura, Roma style Baccala’'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Vegetable tempura, Roma style Baccala’"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "부캥 뒤퐁(Bouquin Dupont) — 1934년 식재 올드 바인과 솔레라 블렌딩으로 아비즈 그랑 크뤼 백악질 떼루아를 비추다.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bouquin Dupont — Illuminating Avize Grand Cru chalk terroir through 1934 old vines and perpetual solera reserves."
      }
    ]
  },
  {
    "id": "cn_p13",
    "importerId": "cannonau",
    "producerId": "stefanago",
    "regionId": "lombardia",
    "category": "sparkling",
    "nameEn": "48 Mesi",
    "nameKo": "48 메시",
    "vintage": "2017",
    "abv": "12.5%",
    "grapesKo": "피노네로(블랑드누아)",
    "grapesEn": "피노네로(블랑드누아)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Oltrepo’ Pavese",
    "oneLinerKo": "살구를연상케하며숙성과정에서생기는토스트, 견과류등의 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다.",
    "oneLinerEn": "Stefanago · Oltrepo’ Pavese (2017)",
    "tastingNotesKo": "꽃향과함께마른과일, 잔잔한스파클링감. 마른 살구를연상케하며숙성과정에서생기는토스트, 견과류등의 너티한향",
    "tastingNotesEn": "꽃향과함께마른과일, 잔잔한스파클링감. 마른 살구를연상케하며숙성과정에서생기는토스트, 견과류등의 너티한향",
    "pairingKo": "Vongole and Bottarga 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다.",
    "pairingEn": "Vongole and Bottarga 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다.",
    "vinificationKo": "전통 안체스트랄레(Ancestrale) 방식 자연 발효",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "살구를연상케하며숙성과정에서생기는토스트, 견과류등의 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다.",
    "photo": "/media/wines/wine_p13.webp?v=2",
    "restaurants": [
      {
        "name": "SUI GENERIS",
        "location": "Italy, Saronno, Lombardy"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 24,
    "staffTalk30sKo": "롬바르디아 Oltrepo’ Pavese의 스테파나고(Stefanago)가 피노네로(블랑드누아) 품종으로 빚은 와인입니다. 잔에서는 꽃향과함께마른과일, 잔잔한스파클링감. 마른 살구를연상케하며숙성과정에서생기는토스트, 견과류등의 너티한향 매력이 느껴지며, Vongole and Bottarga 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다.와 훌륭하게 어우러집니다. 해외 SUI GENERIS 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Stefanago in Oltrepo’ Pavese, Lombardia from 피노네로(블랑드누아). Highlights: 살구를연상케하며숙성과정에서생기는토스트, 견과류등의 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. Ideal with Vongole and Bottarga 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다..",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "꽃향과함께마른과일, 잔잔한스파클링감. 마른 살구를연상케하며숙성과정에서생기는토스트, 견과류등의 너티한향",
        "qEn": "What are the key tasting notes?",
        "aEn": "꽃향과함께마른과일, 잔잔한스파클링감. 마른 살구를연상케하며숙성과정에서생기는토스트, 견과류등의 너티한향"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Vongole and Bottarga 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다.'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Vongole and Bottarga 48 메시라는이름은이와인이리(효모찌꺼기) 숙성되는개월수가48개월인것에비롯되었습니다. 48 메시는스테파나고의스타일을가장잘대표하는와인중하나입니다. 이지역을가장잘대표하는품종인피노 네로100%로만들어지며, 병내숙성을통해산화적뉘앙스가더해져이미훌륭한와인을한층복합적인표현으로 끌어올립니다. 피노네로는말린살구와노란과실의강렬한풍미를가져다주며, 긴효모숙성은풍부한토스티함과 이스티한향을더해줍니다. 와인메이커자코모와안토니오는50여번가량의와인수확을진행하며, 전통과본인들이 생산해내는철학에대한무조건적인헌신과사랑, 그리고열정이담겨수년간의헌신으로떼루아, 와인의진정성, 만들어진환경을보여주고, 피노네로의파워와클래스를표현해냅니다. 이탈리안샹파뉴/안체스트랄레방식으로 만든최고의스파클링을이해하기에꼭마셔봐야할와인입니다."
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "스테파나고(Stefanago) — 6세대에 걸친 안체스트랄레 레전드. 48개월에서 120개월까지 리 위에서 기다린 스푸만테.",
        "qEn": "Tell me about the producer.",
        "aEn": "Stefanago — Six generations of ancestral sparkling mastery—aged 48 to 120 months on the lees with zero dosage."
      }
    ]
  },
  {
    "id": "cn_p14",
    "importerId": "cannonau",
    "producerId": "stefanago",
    "regionId": "lombardia",
    "category": "sparkling",
    "nameEn": "60 Mesi",
    "nameKo": "60 메시",
    "vintage": "2018",
    "abv": "12.5%",
    "grapesKo": "피노네로",
    "grapesEn": "피노네로",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Oltrepo’ Pavese",
    "oneLinerKo": "60 메시는데고르주망전까지리(효모찌꺼기) 숙성되는60개월을의미합니다.",
    "oneLinerEn": "Stefanago · Oltrepo’ Pavese (2018)",
    "tastingNotesKo": "너트메그, 허브, 효모, 버터향, 잘익은과실, 장미 꽃잎향",
    "tastingNotesEn": "너트메그, 허브, 효모, 버터향, 잘익은과실, 장미 꽃잎향",
    "pairingKo": "Fried Porcini / Catalan Lobster",
    "pairingEn": "Fried Porcini / Catalan Lobster",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "60개월이상 리에서숙성한결과로효모",
    "descriptionKo": "60 메시는데고르주망전까지리(효모찌꺼기) 숙성되는60개월을의미합니다. 스테파나고와이너리에서가장 떼루아를잘표현하는와인입니다. 로제양조를하면서더무게감있고파워풀한와인을만들어, 아페레티보부터 메인까지 식사내내처음부터끝까지한편의연결된페어링처럼디쉬들과의시너지를보여줍니다. 콤플렉스하고 리치하며, 아주잘익은과일향, 장미꽃잎, 야생베리, 너트메그, 허브향이계속해서피어오르며, 60개월이상 리에서숙성한결과로효모, 버터향이잘느껴집니다. 한잔으로이탈리안스푸만테를다시살펴보게하는",
    "photo": "/media/wines/wine_p14.webp?v=2",
    "restaurants": [
      {
        "name": "SUI GENERIS",
        "location": "Italy, Saronno, Lombardy"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 4,
    "staffTalk30sKo": "롬바르디아 Oltrepo’ Pavese의 스테파나고(Stefanago)가 피노네로 품종으로 빚은 와인입니다. 잔에서는 너트메그, 허브, 효모, 버터향, 잘익은과실, 장미 꽃잎향 매력이 느껴지며, Fried Porcini / Catalan Lobster와 훌륭하게 어우러집니다. 해외 SUI GENERIS 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Stefanago in Oltrepo’ Pavese, Lombardia from 피노네로. Highlights: 60 메시는데고르주망전까지리(효모찌꺼기) 숙성되는60개월을의미합니다. Ideal with Fried Porcini / Catalan Lobster.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "너트메그, 허브, 효모, 버터향, 잘익은과실, 장미 꽃잎향",
        "qEn": "What are the key tasting notes?",
        "aEn": "너트메그, 허브, 효모, 버터향, 잘익은과실, 장미 꽃잎향"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Fried Porcini / Catalan Lobster'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Fried Porcini / Catalan Lobster"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "스테파나고(Stefanago) — 6세대에 걸친 안체스트랄레 레전드. 48개월에서 120개월까지 리 위에서 기다린 스푸만테.",
        "qEn": "Tell me about the producer.",
        "aEn": "Stefanago — Six generations of ancestral sparkling mastery—aged 48 to 120 months on the lees with zero dosage."
      }
    ]
  },
  {
    "id": "cn_p15",
    "importerId": "cannonau",
    "producerId": "stefanago",
    "regionId": "lombardia",
    "category": "sparkling",
    "nameEn": "Cuvée",
    "nameKo": "꾸베",
    "vintage": "2016",
    "abv": "12.5%",
    "grapesKo": "피노네로90% 샤르도네 10%",
    "grapesEn": "피노네로90% 샤르도네 10%",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Oltrepo’ pavese",
    "oneLinerKo": "풍부한과실미가가득느껴지는화려하고층층이쌓인깊고진한캐릭터개성을지닌독특하고귀한스푸만테입니다.",
    "oneLinerEn": "Stefanago · Oltrepo’ pavese (2016)",
    "tastingNotesKo": "마른살구, 마지팬, 민트, 캐모마일, 살짝산화된 뉘앙스와과실미가매우조화로움",
    "tastingNotesEn": "마른살구, 마지팬, 민트, 캐모마일, 살짝산화된 뉘앙스와과실미가매우조화로움",
    "pairingKo": "Agnolotti in Brodo, Garmugia",
    "pairingEn": "Agnolotti in Brodo, Garmugia",
    "vinificationKo": "전통 안체스트랄레(Ancestrale) 방식 자연 발효",
    "agingKo": "48개월이라는긴세월동안리에서숙성되면서깊이를더해가고",
    "descriptionKo": "풍부한과실미가가득느껴지는화려하고층층이쌓인깊고진한캐릭터개성을지닌독특하고귀한스푸만테입니다. 이꾸베는다채로운색으로끊임없이펼쳐지며, 전형적인빈티지들과는매우다른리치하고강렬한견과류의풍미가 매우매력적인전통방식인안체스트랄레방식으로만들어진와인입니다. 포도가완전히익은후수확하여 스틸탱크에서부드러운압착과발효를진행합니다. 48개월이라는긴세월동안리에서숙성되면서깊이를더해가고, 데고르주망후에는아카시아배럴에서숙성된샤도네이리저브만을더해제로도사주로완성됩니다. 그후에도몇 년을더병에서인내하여완성미가높은깊이가느껴집니다. 잔잔한기포로시작하여정교하고부드러운텍스쳐가 입안을감싸는뉘앙스가느껴지며, 오크숙성리저르바샤르도네의복합적인풍미를중심으로완성된 스푸만테입니다. 버블에집중된스푸만테가아닌, 와인이먼저이고버블은와인의텍스쳐에자연스럽게녹아들게",
    "photo": "/media/wines/wine_p15.webp?v=2",
    "restaurants": [],
    "stockStatus": "in_stock",
    "stockQty": 15,
    "staffTalk30sKo": "롬바르디아 Oltrepo’ pavese의 스테파나고(Stefanago)가 피노네로90% 샤르도네 10% 품종으로 빚은 와인입니다. 잔에서는 마른살구, 마지팬, 민트, 캐모마일, 살짝산화된 뉘앙스와과실미가매우조화로움 매력이 느껴지며, Agnolotti in Brodo, Garmugia와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Stefanago in Oltrepo’ pavese, Lombardia from 피노네로90% 샤르도네 10%. Highlights: 풍부한과실미가가득느껴지는화려하고층층이쌓인깊고진한캐릭터개성을지닌독특하고귀한스푸만테입니다. Ideal with Agnolotti in Brodo, Garmugia.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "마른살구, 마지팬, 민트, 캐모마일, 살짝산화된 뉘앙스와과실미가매우조화로움",
        "qEn": "What are the key tasting notes?",
        "aEn": "마른살구, 마지팬, 민트, 캐모마일, 살짝산화된 뉘앙스와과실미가매우조화로움"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Agnolotti in Brodo, Garmugia'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Agnolotti in Brodo, Garmugia"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "스테파나고(Stefanago) — 6세대에 걸친 안체스트랄레 레전드. 48개월에서 120개월까지 리 위에서 기다린 스푸만테.",
        "qEn": "Tell me about the producer.",
        "aEn": "Stefanago — Six generations of ancestral sparkling mastery—aged 48 to 120 months on the lees with zero dosage."
      }
    ]
  },
  {
    "id": "cn_p16",
    "importerId": "cannonau",
    "producerId": "quarticello",
    "regionId": "emilia",
    "category": "sparkling",
    "nameEn": "Cascina Ronchi",
    "nameKo": "카시나 론키",
    "vintage": "2023",
    "abv": "11.5%",
    "grapesKo": "스페르콜라",
    "grapesEn": "스페르콜라",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Emilia",
    "oneLinerKo": "아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 Quarticello 라인업중에가장컴플렉스하고흥미로운와인입니다.",
    "oneLinerEn": "Quarticello · Emilia (2023)",
    "tastingNotesKo": "꿀을머금은듯한기분좋은향과함께 아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 풍부한브리오슈향",
    "tastingNotesEn": "꿀을머금은듯한기분좋은향과함께 아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 풍부한브리오슈향",
    "pairingKo": "Ravioli ricotta and spinach with butter and sage",
    "pairingEn": "Ravioli ricotta and spinach with butter and sage",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "2년간숙성은엘레강스함과 브리오슈향을더멋지게표현하였습니다",
    "descriptionKo": "아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 Quarticello 라인업중에가장컴플렉스하고흥미로운와인입니다. 향을맡자마자꿀, 마누카꿀, 브리오슈향이 웅장하게퍼지면서스파클링감은매우훌륭하게파인한버블들의향연입니다. 즐거움과기분을한껏올려주면서도 샴페인을마시는듯한스타일로스페르골라의특성인높은산도와함께리에서의2년간숙성은엘레강스함과 브리오슈향을더멋지게표현하였습니다. 설탕을따로추가하지않고24개월후데르고쥬망을진행합니다. 로컬 농부의전통적인와인방식에서훨씬업그레이드되어정교함을느낄수가있습니다. 그냥단지와인이아닌에밀리아",
    "photo": "/media/wines/wine_p16.webp?v=2",
    "restaurants": [],
    "stockStatus": "sold_out",
    "stockQty": 0,
    "staffTalk30sKo": "에밀리아 Emilia의 콰르티첼로(Quarticello)가 스페르콜라 품종으로 빚은 와인입니다. 잔에서는 꿀을머금은듯한기분좋은향과함께 아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 풍부한브리오슈향 매력이 느껴지며, Ravioli ricotta and spinach with butter and sage와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Quarticello in Emilia, Emilia-Romagna from 스페르콜라. Highlights: 아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 Quarticello 라인업중에가장컴플렉스하고흥미로운와인입니다. Ideal with Ravioli ricotta and spinach with butter and sage.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "꿀을머금은듯한기분좋은향과함께 아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 풍부한브리오슈향",
        "qEn": "What are the key tasting notes?",
        "aEn": "꿀을머금은듯한기분좋은향과함께 아로마틱한마른오렌지, 익은자두와같은과실향, 이스티함과 풍부한브리오슈향"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Ravioli ricotta and spinach with butter and sage'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Ravioli ricotta and spinach with butter and sage"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "콰르티첼로(Quarticello) — 로컬 농부의 전통 스파클링을 샴페인 수준의 정교함으로 끌어올린 에밀리아의 개척자.",
        "qEn": "Tell me about the producer.",
        "aEn": "Quarticello — Elevating traditional Emilian farmer sparkling wines to Champagne-level finesse with native Spergola."
      }
    ]
  },
  {
    "id": "cn_p18",
    "importerId": "cannonau",
    "producerId": "la_tosa",
    "regionId": "emilia",
    "category": "white",
    "nameEn": "Sorriso di Cielo",
    "nameKo": "솔리소 디 치엘로",
    "vintage": "2024",
    "abv": "13%",
    "grapesKo": "말바지아디칸디아아로마티카",
    "grapesEn": "말바지아디칸디아아로마티카",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Colli Piacentini DOC",
    "oneLinerKo": "향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, ‘솔리소디치엘로’는하늘의미소라는뜻입니다.",
    "oneLinerEn": "La Tosa · Colli Piacentini DOC (2024)",
    "tastingNotesKo": "열대과일과푸릇푸릇한향, 스파이스, 그리고부싯돌 향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, 은은하게느껴지는타닌감",
    "tastingNotesEn": "열대과일과푸릇푸릇한향, 스파이스, 그리고부싯돌 향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, 은은하게느껴지는타닌감",
    "pairingKo": "Parmigiano Reggiano. Foie Gras. Sweet and sour dishes",
    "pairingEn": "Parmigiano Reggiano. Foie Gras. Sweet and sour dishes",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, ‘솔리소디치엘로’는하늘의미소라는뜻입니다. 이름그대로, 즐겁고밝은성격의와인을잘담아낸이름입니다. 이와인은 오스테리아프란체스카나의Massimo Bottura 셰프의마음을사로잡았으며, 그는아무것도곁들이지않은생파르미지아노 레지아노와의페어링을추천하며, 지금도그의여러레스토랑에서페어링와인혹은글라스와인으로만나보실수있습니다. 양조 과정은비교점심플합니다. 포도는서로다른두구획의밭에서수확되며, 각각의밭이가진개성을와인에더해줍니다. 포도는 줄기를제거하지않고송이째그대로부드럽게압착한뒤, 스테인리스스틸탱크에서발효와숙성을거칩니다. 이듬해에병입된 와인은이후병속에서숙성됩니다. 이탈리아에서La Tosa의와인메이커스테파노는자연이어머니라는것을강조하면서‘말바지아 디칸디아의아버지＇라는별명을얻었습니다. 말바지아디칸디아는매력적이면서도희귀한포도품종으로, 블렌딩없이이 품종만을단독으로양조하는와이너리는몇곳에불과합니다. 첫빈티지는1989년으로, 그동안저평가되어온이품종의잠재력과 구조감, 복합미, 그리고오랜숙성력을보여주고싶다는의지로부터시작되었습니다. 스테파노는처음으로이품종을드라이 와인으로만든인물이며, ’말바지아디칸디아‘라는이름에는흥미로운역사적유래가있습니다. 칸디아는베네치아의지배를받던 그리스의섬, 크레타를부르던이름이었으며, 또한‘하얀땅＇을뜻하는칸디다(candida)와도연관이있습니다. 중세와르네상스 시대에베네치아는지중해의상당부분과그무역을장악했습니다. 오늘날에도베네치아를찾는사람들은‘마라지아＇라는이름이 붙은광장과거리를볼수있는데, 이는와인무역이이도시의경제에서얼마나중요했는지보여주는흔적입니다. 다만, 말바지아라는이름을가진18가지는서로아무관련이없습니다.",
    "photo": "/media/wines/wine_p18.webp?v=2",
    "restaurants": [
      {
        "name": "OSTERIA FRANCESCANA",
        "location": "Italy, Modena, Emilia"
      },
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      },
      {
        "name": "LA STUA DI MICHIL",
        "location": "Italy, Alto Adige, Corvara in Badia"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 9,
    "staffTalk30sKo": "에밀리아 Colli Piacentini DOC의 라 토사(La Tosa)가 말바지아디칸디아아로마티카 품종으로 빚은 와인입니다. 잔에서는 열대과일과푸릇푸릇한향, 스파이스, 그리고부싯돌 향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, 은은하게느껴지는타닌감 매력이 느껴지며, Parmigiano Reggiano. Foie Gras. Sweet and sour dishes와 훌륭하게 어우러집니다. 해외 OSTERIA FRANCESCANA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by La Tosa in Colli Piacentini DOC, Emilia-Romagna from 말바지아디칸디아아로마티카. Highlights: 향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, ‘솔리소디치엘로’는하늘의미소라는뜻입니다. Ideal with Parmigiano Reggiano. Foie Gras. Sweet and sour dishes.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "열대과일과푸릇푸릇한향, 스파이스, 그리고부싯돌 향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, 은은하게느껴지는타닌감",
        "qEn": "What are the key tasting notes?",
        "aEn": "열대과일과푸릇푸릇한향, 스파이스, 그리고부싯돌 향이잘어우러지며, 입안에서는짭조롬한미네랄감과좋은산미, 은은하게느껴지는타닌감"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Parmigiano Reggiano. Foie Gras. Sweet and sour dishes'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Parmigiano Reggiano. Foie Gras. Sweet and sour dishes"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "라 토사(La Tosa) — 오스테리아 프란체스카나가 선택한 에밀리아 아로마틱 화이트의 교과서.",
        "qEn": "Tell me about the producer.",
        "aEn": "La Tosa — Chosen by Osteria Francescana—the benchmark for aromatic Emilia-Romagna Malvasia."
      }
    ]
  },
  {
    "id": "cn_p19",
    "importerId": "cannonau",
    "producerId": "la_tosa",
    "regionId": "emilia",
    "category": "white",
    "nameEn": "Ombrasenzombra",
    "nameKo": "옴브라센좀브라",
    "vintage": "2025",
    "abv": "13%",
    "grapesKo": "쇼비뇽블랑",
    "grapesEn": "쇼비뇽블랑",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Colli Piacentini DOC",
    "oneLinerKo": "토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐.",
    "oneLinerEn": "La Tosa · Colli Piacentini DOC (2025)",
    "tastingNotesKo": "패션프루트, 파인애플, 자몽, 꿀, 엘더플라워, 토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. 시트러스와풀내음이우아하게어우러지고 미네랄감이깊이느껴짐",
    "tastingNotesEn": "패션프루트, 파인애플, 자몽, 꿀, 엘더플라워, 토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. 시트러스와풀내음이우아하게어우러지고 미네랄감이깊이느껴짐",
    "pairingKo": "Risotto with asparagus and lemon. 민어with fennel",
    "pairingEn": "Risotto with asparagus and lemon. 민어with fennel",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "5개월간숙성하며잦은바토나주를거치는데",
    "descriptionKo": "토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. 시트러스와풀내음이우아하게어우러지고 ‘그림자없는그림자‘라는뜻을지닌이와인의이름은, 포도밭속햇살과그늘이이루는섬세한밸런스를떠올리게 합니다. 북쪽지방의품종인쇼비뇽블랑은지나친더위와직사광선으로부터보호받을때더빛을발합니다. 포도송이를잎으로감싸그늘을만들면, 쇼비뇽블랑특유의선명한아로마와프레쉬함을고스란히지켜낼수 있습니다. 쇼비뇽블랑의품종개성이매우화려하게나타나며, 이지역만의해석과고유한특징이은은하게배어 있습니다. 스테파노가쇼비뇽블랑을재배하는이유는, 이품종이200년이넘는세월동안피아첸차언덕에서함께해 왔기때문입니다. 바라티에리백작가문(Conti Barattieri)이프랑스루아르에서이품종을들여와이곳에심었고, 지금도그옛클론을그대로사용하고있습니다. 포도나무는1980년대심어져, 일시적인실험이아닌피아첸차 언덕에깊이뿌리내린와인임을보여줍니다. 양조는줄기를제거하지않은송이째그대로부드럽게직접압착한뒤, 스테인리스스틸탱크에서발효합니다. 이후스틸탱크에서5개월간숙성하며잦은바토나주를거치는데, 이 과정으로와인에풍부한볼륨감과버터를연상시키는부드러운유질감을더해줍니다. 이듬해에병입되어바로",
    "photo": "/media/wines/wine_p19.webp?v=2",
    "restaurants": [
      {
        "name": "OSTERIA FRANCESCANA",
        "location": "Italy, Modena, Emilia"
      },
      {
        "name": "LA STUA DI MICHIL",
        "location": "Italy, Alto Adige, Corvara in Badia"
      },
      {
        "name": "OCTAVIN",
        "location": "Italy, Arezzo, Toscana"
      }
    ],
    "stockStatus": "arriving_soon",
    "stockQty": 0,
    "staffTalk30sKo": "에밀리아 Colli Piacentini DOC의 라 토사(La Tosa)가 쇼비뇽블랑 품종으로 빚은 와인입니다. 잔에서는 패션프루트, 파인애플, 자몽, 꿀, 엘더플라워, 토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. 시트러스와풀 매력이 느껴지며, Risotto with asparagus and lemon. 민어with fennel와 훌륭하게 어우러집니다. 해외 OSTERIA FRANCESCANA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by La Tosa in Colli Piacentini DOC, Emilia-Romagna from 쇼비뇽블랑. Highlights: 토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. Ideal with Risotto with asparagus and lemon. 민어with fennel.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "패션프루트, 파인애플, 자몽, 꿀, 엘더플라워, 토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. 시트러스와풀내음이우아하게어우러지고 미네랄감이깊이느껴짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "패션프루트, 파인애플, 자몽, 꿀, 엘더플라워, 토마토잎, 복숭아의향이이어지며페트롤향이은은하고 부담스럽지않게퍼짐. 시트러스와풀내음이우아하게어우러지고 미네랄감이깊이느껴짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Risotto with asparagus and lemon. 민어with fennel'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Risotto with asparagus and lemon. 민어with fennel"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "라 토사(La Tosa) — 오스테리아 프란체스카나가 선택한 에밀리아 아로마틱 화이트의 교과서.",
        "qEn": "Tell me about the producer.",
        "aEn": "La Tosa — Chosen by Osteria Francescana—the benchmark for aromatic Emilia-Romagna Malvasia."
      }
    ]
  },
  {
    "id": "cn_p20",
    "importerId": "cannonau",
    "producerId": "le_due_terre",
    "regionId": "friuli",
    "category": "white",
    "nameEn": "Sacrisassi Bianco",
    "nameKo": "사크리사씨 비앙코",
    "vintage": "2023",
    "abv": "13%",
    "grapesKo": "리볼라 30%, 프리울라노(타이/토카이) 70%",
    "grapesEn": "리볼라 30%, 프리울라노(타이/토카이) 70%",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli Colli Orientali DOC",
    "oneLinerKo": "응축된매실, 송진 노트와함께지속적인미네랄과푸릇함.",
    "oneLinerEn": "Le Due Terre · Friuli Colli Orientali DOC (2023)",
    "tastingNotesKo": "황금사과, 오렌지껍질, 복숭아, 구즈베리, 열대과실, 응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. 끝에는 아몬드와헤이즐넛뉘앙스. 중상의좋은산미, 탄탄한바디감과 부드럽고풍성한질감, 긴여운이느껴짐",
    "tastingNotesEn": "황금사과, 오렌지껍질, 복숭아, 구즈베리, 열대과실, 응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. 끝에는 아몬드와헤이즐넛뉘앙스. 중상의좋은산미, 탄탄한바디감과 부드럽고풍성한질감, 긴여운이느껴짐",
    "pairingKo": "Vitello tonnato , White asparagus boiled egg",
    "pairingEn": "Vitello tonnato , White asparagus boiled egg",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "2년동안500L의아카시아배럴에서 숙성하며",
    "descriptionKo": "응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. 끝에는 아몬드와헤이즐넛뉘앙스. 중상의좋은산미, 탄탄한바디감과 사크리사씨라는의미는신성한돌이라는의미로, 힐에위치한오래된교회자리였다가현재는폐허로남아있습니다. Le Due Terre는두개의땅으로한쪽은폰카라고불리는해양성사암은화이트와인을구성하고, Red Soil은점토로구성되어 레드와인을생산해내며한 가운데그들의집이위치하여있습니다. 두땅을의미한와이너리이름입니다. 프리울리Colli Orientali DOC 안의토양이나기후가뛰어난곳인명성높은마을프레포토(Prepotto)에자리하고있으며북쪽으로 알프스의능선이병풍처럼펼쳐지고, 남쪽에서는아드리아해의바람이은은하게밀려옵니다. 낮의열기와밤의서늘함이 교차하는이땅에서, 포도는천천히익어가며또렷한향과생기있는산미를간직하게됩니다. 이지역특유의이회토로 이루어진폰카는포도나무뿌리깊은곳에서부터미네랄과복합미를기르어올립니다. 2년동안500L의아카시아배럴에서 숙성하며, 젖산발효가진행되어부드러우며레두에떼레와인중에사크리사씨비앙코는풍부함이느껴지는화이트 와인으로, 따뜻하면서도지배하는듯한아주이상적입니다. 블렌딩은프리울리를대표하는두가지청포도, 프리울라노와 리볼라지알라로이루어집니다. 리볼라가와인의구조감을높히고농익은과실의풍성함을채운다면, 프리울라노는섬세한 산미와미네랄, 그리고흰꽃의향기로와인에서정적인여운을불어넣습니다.",
    "photo": "/media/wines/wine_p20.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "LE CALANDRE",
        "location": "Italy, Padova, Veneto"
      },
      {
        "name": "LA REI NATURA",
        "location": "Italy, Serralunga D’Alba, Piemonte"
      },
      {
        "name": "REALE",
        "location": "Italy, L’Aquila, Abruzzo"
      },
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "HARRYS",
        "location": "Italy, Trieste, Friuli"
      },
      {
        "name": "VERSO CAPITANEO",
        "location": "Italy, Milano"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 14,
    "staffTalk30sKo": "프리울리 Friuli Colli Orientali DOC의 레 두에 테레(Le Due Terre)가 리볼라 30%, 프리울라노(타이/토카이) 70% 품종으로 빚은 와인입니다. 잔에서는 황금사과, 오렌지껍질, 복숭아, 구즈베리, 열대과실, 응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. 끝에는 아몬드와헤이즐넛 매력이 느껴지며, Vitello tonnato , White asparagus boiled egg와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Le Due Terre in Friuli Colli Orientali DOC, Friuli from 리볼라 30%, 프리울라노(타이/토카이) 70%. Highlights: 응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. Ideal with Vitello tonnato , White asparagus boiled egg.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "황금사과, 오렌지껍질, 복숭아, 구즈베리, 열대과실, 응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. 끝에는 아몬드와헤이즐넛뉘앙스. 중상의좋은산미, 탄탄한바디감과 부드럽고풍성한질감, 긴여운이느껴짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "황금사과, 오렌지껍질, 복숭아, 구즈베리, 열대과실, 응축된매실, 송진 노트와함께지속적인미네랄과푸릇함. 끝에는 아몬드와헤이즐넛뉘앙스. 중상의좋은산미, 탄탄한바디감과 부드럽고풍성한질감, 긴여운이느껴짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Vitello tonnato , White asparagus boiled egg'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Vitello tonnato , White asparagus boiled egg"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레 두에 테레(Le Due Terre) — 1984년 젊은 부부의 꿈에서 시작해, 프리울리에서 가장 많은 미슐랭 다이닝이 찾는 생산자.",
        "qEn": "Tell me about the producer.",
        "aEn": "Le Due Terre — Born from a young couple's dream in 1984, now one of Friuli's most coveted wineries on Michelin wine lists."
      }
    ]
  },
  {
    "id": "cn_p21",
    "importerId": "cannonau",
    "producerId": "ricci",
    "regionId": "piemonte",
    "category": "white",
    "nameEn": "Derthona",
    "nameKo": "데르토나",
    "vintage": "2023",
    "abv": "14.5%",
    "grapesKo": "티모라쏘",
    "grapesEn": "티모라쏘",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Piemonte, Colli Tortonesi DOC",
    "oneLinerKo": "가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐.",
    "oneLinerEn": "Ricci · Piemonte, Colli Tortonesi DOC (2023)",
    "tastingNotesKo": "가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐",
    "tastingNotesEn": "가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐",
    "pairingKo": "Raw red shrimp",
    "pairingEn": "Raw red shrimp",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "1년간 아카시아배럴숙성후병입숙성하였습니다",
    "descriptionKo": "블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐 데르토나는로만시대의도시이름토르토나(Colli Tortonesi – Tortona hills DOC)의이름으로, 이지역의떼루아와 역사가담긴한조각을한국에서마시는듯한느낌을가져다줍니다. Ricci 와이너리의티모라쏘품종으로만든 엔트리레벨의와인이지만결코, 심플하지만은생명력이가득찬와인입니다. 25년수령의산레토와비교하였을 때는비교적젊은나무에서생산되어산레토보다가볍고신선한스타일입니다. 농축미는덜하지만그만큼생동감 있고특정요리에국한되지않고폭넓게페어링이가능하여, 가벼운요리와도자연스럽게어울립니다. 1년간 아카시아배럴숙성후병입숙성하였습니다. 마치놀이동산에서의회전목마처럼다양한색과맛이느껴집니다. 부드러운페트롤, 허브, 모과, 꿀, 바다에서의솔티한산들바람의향과높은산도와미네랄리티가함께알코올감에 비하여전혀알코올감이느껴지지않을만큼부드럽게넘어갑니다.",
    "photo": "/media/wines/wine_p21.webp?v=2",
    "restaurants": [
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      },
      {
        "name": "RE SANTI E LEONI",
        "location": "Italy, Nola, Campania"
      },
      {
        "name": "TRIPPA",
        "location": "Italy, Roma"
      },
      {
        "name": "OSTERIA STALLO DEL POMODORO",
        "location": "Italy, Modena, Emilia"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 18,
    "staffTalk30sKo": "피에몬테 Piemonte, Colli Tortonesi DOC의 리치(Ricci)가 티모라쏘 품종으로 빚은 와인입니다. 잔에서는 가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐 매력이 느껴지며, Raw red shrimp와 훌륭하게 어우러집니다. 해외 I PORTICI 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Ricci in Piemonte, Colli Tortonesi DOC, Piemonte from 티모라쏘. Highlights: 가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐. Ideal with Raw red shrimp.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "가벼운레몬향들로시작하지만페드롤, 모과, 블러드오렌지, 말린살구, 꿀과같은깊이가함께느껴짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Raw red shrimp'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Raw red shrimp"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "리치(Ricci) — 티모라쏘의 예술가. 수십 년의 숙성과 침용으로 비교할 수 없는 깊이를 전한다.",
        "qEn": "Tell me about the producer.",
        "aEn": "Ricci — Master of Timorasso—crafting extraordinary depth through extended maceration and patient aging."
      }
    ]
  },
  {
    "id": "cn_p22",
    "importerId": "cannonau",
    "producerId": "ricci",
    "regionId": "piemonte",
    "category": "white",
    "nameEn": "San Leto",
    "nameKo": "산 레토",
    "vintage": "2021",
    "abv": "15%",
    "grapesKo": "티모라쏘",
    "grapesEn": "티모라쏘",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Colli Tortonesi",
    "oneLinerKo": "Ricci 와이너리의가장첫번째, 그리고가장오래된크루에위치한‘산레토‘ 빈야드의이름을따서지었습니다.",
    "oneLinerEn": "Ricci · Colli Tortonesi (2021)",
    "tastingNotesKo": "깊고바디감이있으면서밀랍, 노란야생꽃향, 말린 살구, 엘레강스한페트롤향을내뿜으며미테랄리티와함께끝에 아몬드견과류, 좋은산미와 탄탄한바디감",
    "tastingNotesEn": "깊고바디감이있으면서밀랍, 노란야생꽃향, 말린 살구, 엘레강스한페트롤향을내뿜으며미테랄리티와함께끝에 아몬드견과류, 좋은산미와 탄탄한바디감",
    "pairingKo": "Fresh egg tagliolini with precious white Alba truffle and butter",
    "pairingEn": "Fresh egg tagliolini with precious white Alba truffle and butter",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "2년간의아카시아배럴숙성후 병입숙성하였습니다",
    "descriptionKo": "Ricci 와이너리의가장첫번째, 그리고가장오래된크루에위치한‘산레토‘ 빈야드의이름을따서지었습니다. 점토와 석회로구성된토양으로가장유명한네비올로의토양Serralunga D'Alba 와동일하며, 이는놀라운복합성적인향과 맛을보여줍니다. 올드바인에서오는깊은미네랄과짭조름한듯한질감이느껴지며, 오랜세월땅속깊이뿌리를 내린나무들은농축된풍미를만들어내며, 풍성함이느껴집니다. 3일마세레이션, 2년간의아카시아배럴숙성후 병입숙성하였습니다. 바롤로와바르바레스코를만들던유명생산자들이눈을돌린땅이바로티모라쏘산지입니다. 랑게에서는만들수없는뛰어난화이트와인을이지역에서생산하기위해, 이탈리아최고의생산자들이하나둘 이곳에투자하게되면서, 티모라쏘는현재이탈리아에서가장주목받는화이트품종입니다. 그중심에Ricci 가족이 있습니다. 약100년의역사를가진리치가문은티모라쏘생산자중에서도독보적입니다. 훌륭한티모라쏘와인은 여럿있지만, 리치의티모라쏘는같은지역, 같은품종임에도다른생산자들과비교할수없는독자적인해석을 보여줍니다. 정교하고, 무한한가능성을보여주는잊기힘든한편의순수한시와같은즐거움을표현합니다. 살구, 엘레강스한페트롤향을내뿜으며미테랄리티와함께끝에",
    "photo": "/media/wines/wine_p22.webp?v=2",
    "restaurants": [
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      },
      {
        "name": "LOCANDA DEL PINOLE SANT’ANNA",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "ZERO COMPLEX",
        "location": "Korea, Seoul"
      },
      {
        "name": "GIGLIO",
        "location": "Italy, Lucca, Toscana"
      },
      {
        "name": "TRIPPA",
        "location": "Italy, Roma"
      },
      {
        "name": "OSTERIA STALLO DEL POMODORO",
        "location": "Italy, Modena, Emilia"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 12,
    "staffTalk30sKo": "피에몬테 Colli Tortonesi의 리치(Ricci)가 티모라쏘 품종으로 빚은 와인입니다. 잔에서는 깊고바디감이있으면서밀랍, 노란야생꽃향, 말린 살구, 엘레강스한페트롤향을내뿜으며미테랄리티와함께끝에 아몬드견과류, 좋은산미와 탄탄 매력이 느껴지며, Fresh egg tagliolini with precious white Alba truffle and butter와 훌륭하게 어우러집니다. 해외 LA PECA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Ricci in Colli Tortonesi, Piemonte from 티모라쏘. Highlights: Ricci 와이너리의가장첫번째, 그리고가장오래된크루에위치한‘산레토‘ 빈야드의이름을따서지었습니다. Ideal with Fresh egg tagliolini with precious white Alba truffle and butter.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "깊고바디감이있으면서밀랍, 노란야생꽃향, 말린 살구, 엘레강스한페트롤향을내뿜으며미테랄리티와함께끝에 아몬드견과류, 좋은산미와 탄탄한바디감",
        "qEn": "What are the key tasting notes?",
        "aEn": "깊고바디감이있으면서밀랍, 노란야생꽃향, 말린 살구, 엘레강스한페트롤향을내뿜으며미테랄리티와함께끝에 아몬드견과류, 좋은산미와 탄탄한바디감"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Fresh egg tagliolini with precious white Alba truffle and butter'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Fresh egg tagliolini with precious white Alba truffle and butter"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "리치(Ricci) — 티모라쏘의 예술가. 수십 년의 숙성과 침용으로 비교할 수 없는 깊이를 전한다.",
        "qEn": "Tell me about the producer.",
        "aEn": "Ricci — Master of Timorasso—crafting extraordinary depth through extended maceration and patient aging."
      }
    ]
  },
  {
    "id": "cn_p23",
    "importerId": "cannonau",
    "producerId": "la_staffa",
    "regionId": "marche",
    "category": "white",
    "nameEn": "La Staffa Verdicchio",
    "nameKo": "라 스타파 베르디키오",
    "vintage": "2025",
    "abv": "12.5%",
    "grapesKo": "베르디키오",
    "grapesEn": "베르디키오",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Castelli di Jesi DOC",
    "oneLinerKo": "중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 이탈리아에서화이트품종만을전문으로생산하는산지는극히드뭅니다.",
    "oneLinerEn": "La Staffa · Castelli di Jesi DOC (2025)",
    "tastingNotesKo": "배, 라임시트러스향을풍기며, 산뜻하고발랄함 중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 껍질의은은한쓴맛",
    "tastingNotesEn": "배, 라임시트러스향을풍기며, 산뜻하고발랄함 중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 껍질의은은한쓴맛",
    "pairingKo": "Chickpea puree with shrimp",
    "pairingEn": "Chickpea puree with shrimp",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 이탈리아에서화이트품종만을전문으로생산하는산지는극히드뭅니다. 카스텔리디예지는그중에서도가장 유명한곳으로, 오직베르디키오(Verdicchio) 품종만을생산해냅니다. 포도가익은후에도초록빛을띠는포도의 색에서이름을딴베르디키오는, 자연적으로높은산미를지닌품종입니다. 카스텔리디예지는이탈리아중부 마르케주의구릉지대에위치하며, 아드리아해를바라보며해발500m의언덕에자리하고, 등뒤로는아펜니니 산맥을두고지중해성기후와온화한대륙성기후가공존합니다. 따뜻한여름과추운겨울, 끊임없이부는바람, 그리고큰일교차가포도의산미와아로마를선명하게유지시키고강렬한미네랄과짭조름한듯한질감, 여기에 아몬드껍질을연상시키는은은한쓴맛이조화를이루며깔끔하고인상적인여운을남깁니다. 특히성게의달콤하고 짭짤한풍미와만났을때처럼 와인의짠맛과쓴맛이그맛을더욱선명하게끌어올립니다. 산뜻하고발랄하게 시작하는한모금으로깔끔하고짠맛의라임한방울이피니쉬로마무리합니다. 이탈리안샤블리스타일로 가성비가매우높은훌륭한퀄리티의와인으로, 미네랄리티와함께좋은산도가이와인을지배합니다.",
    "photo": "/media/wines/wine_p23.webp?v=2",
    "restaurants": [
      {
        "name": "LOCANDA SAN LORENZO",
        "location": "Italy, Alpago, Veneto"
      },
      {
        "name": "TIVOLI",
        "location": "Italy, Cortina, Veneto"
      }
    ],
    "stockStatus": "arriving_soon",
    "stockQty": 0,
    "staffTalk30sKo": "마르케 Castelli di Jesi DOC의 라 스타파(La Staffa)가 베르디키오 품종으로 빚은 와인입니다. 잔에서는 배, 라임시트러스향을풍기며, 산뜻하고발랄함 중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 껍질의은은한쓴맛 매력이 느껴지며, Chickpea puree with shrimp와 훌륭하게 어우러집니다. 해외 LOCANDA SAN LORENZO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by La Staffa in Castelli di Jesi DOC, Marche from 베르디키오. Highlights: 중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 이탈리아에서화이트품종만을전문으로생산하는산지는극히드뭅니다. Ideal with Chickpea puree with shrimp.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "배, 라임시트러스향을풍기며, 산뜻하고발랄함 중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 껍질의은은한쓴맛",
        "qEn": "What are the key tasting notes?",
        "aEn": "배, 라임시트러스향을풍기며, 산뜻하고발랄함 중상의산미와 강렬한미네랄, 거의짭조름한듯한질감, 아몬드 껍질의은은한쓴맛"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Chickpea puree with shrimp'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Chickpea puree with shrimp"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "라 스타파(La Staffa) — 베르디키오의 새로운 슈퍼스타. 샤블리의 날카로움과 뫼르소의 질감을 한 잔에 담다.",
        "qEn": "Tell me about the producer.",
        "aEn": "La Staffa — The rising superstar of Verdicchio—combining Chablis-like tension with Meursault-like silkiness."
      }
    ]
  },
  {
    "id": "cn_p24",
    "importerId": "cannonau",
    "producerId": "la_staffa",
    "regionId": "marche",
    "category": "white",
    "nameEn": "Rincrocca Riserva",
    "nameKo": "린크로카 리저바",
    "vintage": "2023",
    "abv": "13%",
    "grapesKo": "베르디키오",
    "grapesEn": "베르디키오",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Castelli di Jesi DOCG",
    "oneLinerKo": "린크로카는1972년에심어진싱글올드빈야드에서생산됩니다.",
    "oneLinerEn": "La Staffa · Castelli di Jesi DOCG (2023)",
    "tastingNotesKo": "그린애플, 라임, 아몬드껍질, 레몬제스트향이 미네랄과함께강렬하게느껴지며, 실키함과솔티함이풍성하게입 안을감싸는듯한뉘앙스",
    "tastingNotesEn": "그린애플, 라임, 아몬드껍질, 레몬제스트향이 미네랄과함께강렬하게느껴지며, 실키함과솔티함이풍성하게입 안을감싸는듯한뉘앙스",
    "pairingKo": "Sea urchin sashimi, Pasta con i ricci",
    "pairingEn": "Sea urchin sashimi, Pasta con i ricci",
    "vinificationKo": "콘크리트 탱크 자연 발효",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "린크로카는1972년에심어진싱글올드빈야드에서생산됩니다. 오랜세월라스타파최고의와인을만들어온이 포도밭은, 그특별함을온전히담아내기위해단독으로양조됩니다. 콘크리트탱크에서만발효되며, 이후병안에서 충분한숙성과정을거칩니다. 베르디키오는시간이지날수록발전하는품종입니다. 숙성과함께질감이점점더 오일리하게변화하며, 아몬드껍질과펜넬의뉘앙스가서서히모습을드러냅니다. 한마디로린크로카를표현하자면 샤블리와뫼르소가사랑을나누는와인과도같습니다. 샤블리특유의날카로운생동감과뫼르소의크리미하고 풍성한질감이한잔안에서동시에느껴집니다. 생산자리카르도발디는마르케지역에서가장재능있고주목받는 와인메이커중한명입니다. 수많은수상경력과함께, 그의와인은이탈리아전역의미슐랭스타레스토랑에서 찾아볼수있습니다. 아직젊은생산자임에도불구하고이미이루어낸업적들이매우인상적이며, 앞으로의행보가 더욱기대됩니다. 베르디키오를세계최고의화이트와인들과어깨를나란히하는국제적인무대에올려놓을 미네랄과함께강렬하게느껴지며, 실키함과솔티함이풍성하게입",
    "photo": "/media/wines/wine_p24.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZA D’UOMO",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "LE CALANDRE",
        "location": "Italy, Padova, Veneto"
      },
      {
        "name": "LA REI NATURA",
        "location": "Italy, Serralunga D’Alba, Piemonte"
      },
      {
        "name": "REALE",
        "location": "Italy, L’Aquila, Abruzzo"
      },
      {
        "name": "LE CINQ",
        "location": "France, Paris"
      },
      {
        "name": "ULIASSI",
        "location": "Italy, Senigallia, Marche"
      },
      {
        "name": "LOCANDA SANT’UFFIZIO",
        "location": "Italy, Cioccaro, Piemonte"
      },
      {
        "name": "IL PAGLIACCIO",
        "location": "Italy, Roma"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 24,
    "staffTalk30sKo": "마르케 Castelli di Jesi DOCG의 라 스타파(La Staffa)가 베르디키오 품종으로 빚은 와인입니다. 잔에서는 그린애플, 라임, 아몬드껍질, 레몬제스트향이 미네랄과함께강렬하게느껴지며, 실키함과솔티함이풍성하게입 안을감싸는듯한뉘앙스 매력이 느껴지며, Sea urchin sashimi, Pasta con i ricci와 훌륭하게 어우러집니다. 해외 PIAZZA D’UOMO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by La Staffa in Castelli di Jesi DOCG, Marche from 베르디키오. Highlights: 린크로카는1972년에심어진싱글올드빈야드에서생산됩니다. Ideal with Sea urchin sashimi, Pasta con i ricci.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "그린애플, 라임, 아몬드껍질, 레몬제스트향이 미네랄과함께강렬하게느껴지며, 실키함과솔티함이풍성하게입 안을감싸는듯한뉘앙스",
        "qEn": "What are the key tasting notes?",
        "aEn": "그린애플, 라임, 아몬드껍질, 레몬제스트향이 미네랄과함께강렬하게느껴지며, 실키함과솔티함이풍성하게입 안을감싸는듯한뉘앙스"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Sea urchin sashimi, Pasta con i ricci'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Sea urchin sashimi, Pasta con i ricci"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "라 스타파(La Staffa) — 베르디키오의 새로운 슈퍼스타. 샤블리의 날카로움과 뫼르소의 질감을 한 잔에 담다.",
        "qEn": "Tell me about the producer.",
        "aEn": "La Staffa — The rising superstar of Verdicchio—combining Chablis-like tension with Meursault-like silkiness."
      }
    ]
  },
  {
    "id": "cn_p25",
    "importerId": "cannonau",
    "producerId": "alla_costiera",
    "regionId": "veneto",
    "category": "white",
    "nameEn": "Agnese",
    "nameKo": "아그네제",
    "vintage": "2024",
    "abv": "13.5%",
    "grapesKo": "모스카토비앙코",
    "grapesEn": "모스카토비앙코",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Veneto, Colli Euganei",
    "oneLinerKo": "피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 아그네제는와인메이커필리포의어머니이름입니다.",
    "oneLinerEn": "Alla Costiera · Veneto, Colli Euganei (2024)",
    "tastingNotesKo": "응축된듯한느낌의열대과실향, 지속적으로 피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 함께좋은산도와미네랄가득한밸런스가좋음",
    "tastingNotesEn": "응축된듯한느낌의열대과실향, 지속적으로 피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 함께좋은산도와미네랄가득한밸런스가좋음",
    "pairingKo": "risotto with vegetables and salsiccia 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘 되며와인자체만마셔도금방비우기쉽습니다.",
    "pairingEn": "risotto with vegetables and salsiccia 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘 되며와인자체만마셔도금방비우기쉽습니다.",
    "vinificationKo": "콘크리트 탱크 자연 발효",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘",
    "photo": "/media/wines/wine_p25.webp?v=2",
    "restaurants": [],
    "stockStatus": "low_stock",
    "stockQty": 4,
    "staffTalk30sKo": "베네토 Veneto, Colli Euganei의 알라 코스티에라(Alla Costiera)가 모스카토비앙코 품종으로 빚은 와인입니다. 잔에서는 응축된듯한느낌의열대과실향, 지속적으로 피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 함께좋은산도와미네랄가득한밸런 매력이 느껴지며, risotto with vegetables and salsiccia 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘 되며와인자체만마셔도금방비우기쉽습니다.와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Alla Costiera in Veneto, Colli Euganei, Veneto from 모스카토비앙코. Highlights: 피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 아그네제는와인메이커필리포의어머니이름입니다. Ideal with risotto with vegetables and salsiccia 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘 되며와인자체만마셔도금방비우기쉽습니다..",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "응축된듯한느낌의열대과실향, 지속적으로 피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 함께좋은산도와미네랄가득한밸런스가좋음",
        "qEn": "What are the key tasting notes?",
        "aEn": "응축된듯한느낌의열대과실향, 지속적으로 피어오르는아로마틱이인상적이고복숭아, 허브세이지, IPA 향과 함께좋은산도와미네랄가득한밸런스가좋음"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'risotto with vegetables and salsiccia 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘 되며와인자체만마셔도금방비우기쉽습니다.'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "risotto with vegetables and salsiccia 아그네제는와인메이커필리포의어머니이름입니다. 그가와인메이커이자좋은사람이될수있도록중요한역할을 하신분이죠. 3,000여병이생산되는60여년된모스카토비앙코포도나무는Colli Euganei 의화산토에심어져 있습니다. 콘크리트탱크에서진화되어길게숙성된후병입숙성되었습니다. 가격대비매우훌륭한퀄리티의 화이트로첫향을맡는순간부터끝까지아로마틱합니다. 허브, 바질, 세이지, 루꼴라, 파인애플, 딱딱한복숭아향과 함께새벽안개낀듯한매우프레쉬한초록함이느껴집니다. 맛또한아름다운향의기대에저버리지않고밝은 트로피컬과실향과좋은산도, 미네랄리티와함께밸런스가잘어우러집니다. 구운야채, 리조또와도페어링이잘 되며와인자체만마셔도금방비우기쉽습니다."
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "알라 코스티에라(Alla Costiera) — 베네토 화산토 언덕의 순수함을 맑고 경쾌하게 담아내는 '베네토의 작은 헐크'.",
        "qEn": "Tell me about the producer.",
        "aEn": "Alla Costiera — Clean, crisp, volcanic energy from Veneto's Colli Euganei hills."
      }
    ]
  },
  {
    "id": "cn_p27",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "orange",
    "nameEn": "Verduc",
    "nameKo": "베르둑",
    "vintage": "2003",
    "abv": "14.5%",
    "grapesKo": "베르두쪼(Verduzzo)",
    "grapesEn": "베르두쪼(Verduzzo)",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "이와인을만나기전과만난후의인생은달라집니다.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2003)",
    "tastingNotesKo": "캐러멜, 호박, 샌달우드, 부드러운타닌과중간 이상의산도가느껴지며매우긴여운",
    "tastingNotesEn": "캐러멜, 호박, 샌달우드, 부드러운타닌과중간 이상의산도가느껴지며매우긴여운",
    "pairingKo": "Porcini and Mullet Bottarga, Sardinian Fregula with Anguilla, Raw fish with Olive taggiasca",
    "pairingEn": "Porcini and Mullet Bottarga, Sardinian Fregula with Anguilla, Raw fish with Olive taggiasca",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "이와인을만나기전과만난후의인생은달라집니다. Aleks Klinec의작품중의작품입니다. 오직800여병생산되었으며, 만나기만해도그경험이어마어마해지는다시는만나보기쉽지않은와인입니다. 와인 자체만으로도순수한예술이자시가담겨있는와인이라, 감히테이스팅노트를작성하는것은건조한학문이나 지루한테이스팅노트가되기에경험을해보아야합니다. Pablo Neruda는시를설명하는일은지루하기따분한 일이라고했습니다. 한모금에모든설명이필요없는그자체만으로도완벽한와인이며, ‘인생을한번즈음은살아 볼만하다’ 가느껴지니학문적지식이든경험이었든모두옆으로제쳐두고이와인이경험하게하는대로 이끌려보는것도좋은방법입니다. 레전더리생산자Beppe Rinaldi는이와인을마시며, 네비올로와같은포도품종이 아닌다른화이트품종이이렇게나오랜기간동안진화하며잠재력을발전시킬수있는것은전세계에몇안되는",
    "photo": "/media/wines/wine_p27.webp?v=2",
    "restaurants": [
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "EVETT",
        "location": "Korea, Seoul"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 15,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 베르두쪼(Verduzzo) 품종으로 빚은 와인입니다. 잔에서는 캐러멜, 호박, 샌달우드, 부드러운타닌과중간 이상의산도가느껴지며매우긴여운 매력이 느껴지며, Porcini and Mullet Bottarga, Sardinian Fregula with Anguilla, Raw fish with Olive taggiasca와 훌륭하게 어우러집니다. 해외 LA PECA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from 베르두쪼(Verduzzo). Highlights: 이와인을만나기전과만난후의인생은달라집니다. Ideal with Porcini and Mullet Bottarga, Sardinian Fregula with Anguilla, Raw fish with Olive taggiasca.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "캐러멜, 호박, 샌달우드, 부드러운타닌과중간 이상의산도가느껴지며매우긴여운",
        "qEn": "What are the key tasting notes?",
        "aEn": "캐러멜, 호박, 샌달우드, 부드러운타닌과중간 이상의산도가느껴지며매우긴여운"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Porcini and Mullet Bottarga, Sardinian Fregula with Anguilla, Raw fish with Olive taggiasca'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Porcini and Mullet Bottarga, Sardinian Fregula with Anguilla, Raw fish with Olive taggiasca"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p28",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "orange",
    "nameEn": "Ortodox",
    "nameKo": "오르토독스",
    "vintage": "2013",
    "abv": "14%",
    "grapesKo": "베르두쪼60%, 말바지아 15%, 리볼라지알라 15%,",
    "grapesEn": "베르두쪼60%, 말바지아 15%, 리볼라지알라 15%,",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "마치클래식영화를스무번을봐도질리지않는것처럼, 시간여행을할수있는와인입니다.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2013)",
    "tastingNotesKo": "마른무화과, 대추, 살구, 절인배, 타마린드, 스타아니스와같은 다양한향들이연이어져풍김",
    "tastingNotesEn": "마른무화과, 대추, 살구, 절인배, 타마린드, 스타아니스와같은 다양한향들이연이어져풍김",
    "pairingKo": "Pork belly, beetroot cream, leek salad / Sarde a beccafico / Caponata",
    "pairingEn": "Pork belly, beetroot cream, leek salad / Sarde a beccafico / Caponata",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "5년더숙성된후에병입숙성합니다",
    "descriptionKo": "마치클래식영화를스무번을봐도질리지않는것처럼, 시간여행을할수있는와인입니다. 로컬품종의블렌드로만든스페셜리저르바이며, 포도들은양조와숙성을각각따로2년동안진행한후, 함께 섞이고멀버리와아카시아배럴에서5년더숙성된후에병입숙성합니다. 베르두쪼(Verduzzo)는병안에서무대 뒤의갈고닦은연습으로블렌드들중에서왕의역할로완벽한모습을비추며매혹시킵니다. 긴시간의결과, 부케는강렬하고콤플렉스하며, 꽃이피어오르는듯한팔레트에꿀, 마른무화과, 대추, 살구, 절인배, 스타아니스, 카다멈과같은향들이겹겹이쌓여연이어쏟아져내립니다. 전구가후각으로다가와강렬한빛을비추는듯한 파워풀함, 엘레강스함, 특별함이마시는내내느껴집니다. 맛의오케스트라를보는듯, 화려함을끝없이보여주다 토스티하고버터향까지. 강렬한산도의소프라노, 아름다운미네랄리티의테너, 부드럽고섬세한타닌의바리톤까지",
    "photo": "/media/wines/wine_p28.webp?v=2",
    "restaurants": [
      {
        "name": "EVETT",
        "location": "Korea, Seoul"
      },
      {
        "name": "TRATTORIA AL CACCIATORE LA SUBIDA",
        "location": "Italy, Cormons, Friuli"
      }
    ],
    "stockStatus": "sold_out",
    "stockQty": 0,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 베르두쪼60%, 말바지아 15%, 리볼라지알라 15%, 품종으로 빚은 와인입니다. 잔에서는 마른무화과, 대추, 살구, 절인배, 타마린드, 스타아니스와같은 다양한향들이연이어져풍김 매력이 느껴지며, Pork belly, beetroot cream, leek salad / Sarde a beccafico / Caponata와 훌륭하게 어우러집니다. 해외 EVETT 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from 베르두쪼60%, 말바지아 15%, 리볼라지알라 15%,. Highlights: 마치클래식영화를스무번을봐도질리지않는것처럼, 시간여행을할수있는와인입니다. Ideal with Pork belly, beetroot cream, leek salad / Sarde a beccafico / Caponata.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "마른무화과, 대추, 살구, 절인배, 타마린드, 스타아니스와같은 다양한향들이연이어져풍김",
        "qEn": "What are the key tasting notes?",
        "aEn": "마른무화과, 대추, 살구, 절인배, 타마린드, 스타아니스와같은 다양한향들이연이어져풍김"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Pork belly, beetroot cream, leek salad / Sarde a beccafico / Caponata'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Pork belly, beetroot cream, leek salad / Sarde a beccafico / Caponata"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p29",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "orange",
    "nameEn": "Malvazija",
    "nameKo": "클리넥 말바지아",
    "vintage": "2020",
    "abv": "13%",
    "grapesKo": "말바지아(Malvasia Istriana)",
    "grapesEn": "말바지아(Malvasia Istriana)",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "마시는이가원하는마음을미리이해한와인이란이런와인일까요.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2020)",
    "tastingNotesKo": "살구, 유자, 모과, 마른무화과향으로시작하여 세이지와아니스의good acidity",
    "tastingNotesEn": "살구, 유자, 모과, 마른무화과향으로시작하여 세이지와아니스의good acidity",
    "pairingKo": "Onion soup",
    "pairingEn": "Onion soup",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "3년간숙성합니다",
    "descriptionKo": "마시는이가원하는마음을미리이해한와인이란이런와인일까요. 말바지아는지중해나라들에서진정한소울을 표현할수있는품종입니다. 하나의말바지아가아닌서로매우다른색을보여주죠. Malvasia Istriana 는역사적으로 프리울리, 그리고Collio 지역에서역사적으로재배되는품종으로미네랄과아로마틱함에우월함을보여주며, 기후 또한엘레강스함과컴플렉스한아로마부케를한껏끌어올려주는역할을합니다. Collio 지역특성이담긴 폰카(Ponka) 라고불리는해양성사암으로구성된토양으로부터의염분기와높은산도가아주매력적으로느껴지다, 유과, 모과를절인듯한아주살짝의당도가아름답게피어오릅니다. 생산자는마지막에시간이라는가장아름다운 요소를가미합니다. 7일간의스킨컨택후큰아카시아배럴(2,000L)에3년간숙성합니다. 배럴에서긴시간 동안이지만아로마틱함과정체성, 크리스피한미네랄리티는그대로남아있고, 에이징과정을거치면서컴플렉스함이 더해집니다. 말바지아를경험하고싶다면, 이걸작을피해갈수는없습니다.",
    "photo": "/media/wines/wine_p29.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "EVETT",
        "location": "Korea, Seoul"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "SUI GENERIS",
        "location": "Italy, Saronno, Lombardy"
      },
      {
        "name": "GIGLIO",
        "location": "Italy, Lucca, Toscana"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 9,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 말바지아(Malvasia Istriana) 품종으로 빚은 와인입니다. 잔에서는 살구, 유자, 모과, 마른무화과향으로시작하여 세이지와아니스의good acidity 매력이 느껴지며, Onion soup와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from 말바지아(Malvasia Istriana). Highlights: 마시는이가원하는마음을미리이해한와인이란이런와인일까요. Ideal with Onion soup.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "살구, 유자, 모과, 마른무화과향으로시작하여 세이지와아니스의good acidity",
        "qEn": "What are the key tasting notes?",
        "aEn": "살구, 유자, 모과, 마른무화과향으로시작하여 세이지와아니스의good acidity"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Onion soup'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Onion soup"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p30",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "orange",
    "nameEn": "Jakot",
    "nameKo": "클리넥 야콧",
    "vintage": "2020",
    "abv": "13%",
    "grapesKo": "Tocaj (Friulano)",
    "grapesEn": "Tocaj (Friulano)",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "첫눈에반하고, 다시그매력에찾아가는와인입니다.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2020)",
    "tastingNotesKo": "살구, 자몽, 베르가못, 아몬드향들이형형색색다른 매력으로함께빛나는스타일",
    "tastingNotesEn": "살구, 자몽, 베르가못, 아몬드향들이형형색색다른 매력으로함께빛나는스타일",
    "pairingKo": "Polpo e patate boiled with parsley and lemon",
    "pairingEn": "Polpo e patate boiled with parsley and lemon",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "첫눈에반하고, 다시그매력에찾아가는와인입니다. 첫모금에 마치꽃밭에각기다른매력의꽃들이가득펼쳐져 있어어느꽃부터담아가야할지잠시혼란에빠지는듯한느낌에서기분좋은노란과일향들에정신을차리게 됩니다. 클리넥야콧은솔티한자몽, 카라멜라이징된베르가못 향들로기분좋게시작하고, 끊임없이기분좋은 산도와잔잔하고부드러운타닌감이밸런스를이루면서, 연이어서프리울라노의그린, 허브향들이프레쉬함을함께 느낄수있습니다. 오랜수년간의배럴에서의긴진화시간은컴플렉스한아로마를강렬하게보여줍니다. 레이어 마지팬과자, 아몬드, 견과류향까지 새로움부터깊은노트까지 다양함의매력에홀리는시간이죠. Aleks Klinec 은Collio지역에서Josko Gravner, Stanko Radikon, Dario Princic 와 같이레전드와인생산자중한명으로써그의와인을경험해보면역사와변화를함께보여주는고정된Superstar인",
    "photo": "/media/wines/wine_p30.webp?v=2",
    "restaurants": [
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "SEROJA",
        "location": "Singapore"
      },
      {
        "name": "TRATTORIA AL CACCIATORE LA SUBIDA",
        "location": "Italy, Cormons, Friuli"
      },
      {
        "name": "SUI GENERIS",
        "location": "Italy, Saronno, Lombardy"
      },
      {
        "name": "CASA MAZZUCCHELLI",
        "location": "Bologna, Emilia Romagna, Italy"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 20,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 Tocaj (Friulano) 품종으로 빚은 와인입니다. 잔에서는 살구, 자몽, 베르가못, 아몬드향들이형형색색다른 매력으로함께빛나는스타일 매력이 느껴지며, Polpo e patate boiled with parsley and lemon와 훌륭하게 어우러집니다. 해외 GERANIUM 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from Tocaj (Friulano). Highlights: 첫눈에반하고, 다시그매력에찾아가는와인입니다. Ideal with Polpo e patate boiled with parsley and lemon.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "살구, 자몽, 베르가못, 아몬드향들이형형색색다른 매력으로함께빛나는스타일",
        "qEn": "What are the key tasting notes?",
        "aEn": "살구, 자몽, 베르가못, 아몬드향들이형형색색다른 매력으로함께빛나는스타일"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Polpo e patate boiled with parsley and lemon'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Polpo e patate boiled with parsley and lemon"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p31",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "orange",
    "nameEn": "Rebula",
    "nameKo": "클리넥 레불라",
    "vintage": "2020",
    "abv": "12.5%",
    "grapesKo": "리볼라지알라",
    "grapesEn": "리볼라지알라",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "클리넥와인들중가장땅, 토양에대한힘을잘보여주는와인입니다.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2020)",
    "tastingNotesKo": "라임 꽃, 카모마일, 구아바, 시트러스한향이약간의",
    "tastingNotesEn": "라임 꽃, 카모마일, 구아바, 시트러스한향이약간의",
    "pairingKo": "Tagliatelle ai porcini",
    "pairingEn": "Tagliatelle ai porcini",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "클리넥와인들중가장땅, 토양에대한힘을잘보여주는와인입니다. 레불라는슬로베니아방언으로발음하였을때 리볼라지알라를나타냅니다. 리볼라지알라는Collio 와인생산자들이가장사랑하는품종중에하나가아닐까 합니다. 포도가잘익도록해를제일잘받는크루에서생산하여이지역에서몇천년의역사를보여주는품종이기 때문이죠. 라벨을잘살펴보면, Medana 1 Classe로1787년부터(보르도Classification 1855) 보르도보다훨씬더 일찍와인등급을분류한이지역에서의1 Classe로분류가되었죠. 이것은리볼라지알라와인생산에있어서 얼마나축복을받은지를나타냅니다. 클리넥레불라는솔티함과젖은차가운돌, 그린티의노트로강렬한 미네랄감을매우잘표현하며, 동시에프레쉬한산도와두꺼운포도껍질로부터의타닌감을훌륭하게보여줍니다. 레드와인이랑비교했을때, Earthy한화이트와인으로파워풀한두꺼운포도껍질의힘과마세레이션, 에이징이함께",
    "photo": "/media/wines/wine_p31.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "L’ARGINE A VENCO’",
        "location": "Italy, Venco’, Friuli"
      },
      {
        "name": "TRATTORIA AL CACCIATORE LA SUBIDA",
        "location": "Italy, Cormons, Friuli"
      },
      {
        "name": "CASA MAZZUCCHELLI",
        "location": "Bologna, Emilia Romagna, Italy"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 14,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 리볼라지알라 품종으로 빚은 와인입니다. 잔에서는 라임 꽃, 카모마일, 구아바, 시트러스한향이약간의 매력이 느껴지며, Tagliatelle ai porcini와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from 리볼라지알라. Highlights: 클리넥와인들중가장땅, 토양에대한힘을잘보여주는와인입니다. Ideal with Tagliatelle ai porcini.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "라임 꽃, 카모마일, 구아바, 시트러스한향이약간의",
        "qEn": "What are the key tasting notes?",
        "aEn": "라임 꽃, 카모마일, 구아바, 시트러스한향이약간의"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Tagliatelle ai porcini'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Tagliatelle ai porcini"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p32",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "orange",
    "nameEn": "Gardelin",
    "nameKo": "가델린",
    "vintage": "2021",
    "abv": "13%",
    "grapesKo": "시비(Sivi or Pinot Gris)",
    "grapesEn": "시비(Sivi or Pinot Gris)",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "슬로베니아어로시비(Sivi)혹은피노그리로만든가델린은많은화이트품종중에완전히익은어여쁜베리색으로 눈으로먼저마주하는늦가을의물든단풍색과같죠.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2021)",
    "tastingNotesKo": "꿀, 체리, 잘익은딸기, 숲속의베리향들이온가득 느껴지는풍부한부케뉘앙스",
    "tastingNotesEn": "꿀, 체리, 잘익은딸기, 숲속의베리향들이온가득 느껴지는풍부한부케뉘앙스",
    "pairingKo": "Roasted eel",
    "pairingEn": "Roasted eel",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "3년간리에서숙성 후긴시간동안병에서숙성합니다",
    "descriptionKo": "슬로베니아어로시비(Sivi)혹은피노그리로만든가델린은많은화이트품종중에완전히익은어여쁜베리색으로 눈으로먼저마주하는늦가을의물든단풍색과같죠. 스킨컨택을하며나타나는이색을보고슬로베니아어로 가델린이라하는색의이름을따왔습니다. 5일간의스킨컨택과큰2000L의아카시아배럴에서의3년간리에서숙성 후긴시간동안병에서숙성합니다. 약간의느껴지는잔당감에베리베리한뉘앙스는매우풍부한부케를보여주고, 딸기, 체리, 숲속의베리들의노트들이사랑스럽게펼쳐집니다. 약간의민트뉘앙스가더욱구미를자아냅니다. 풍부하고, 가득찬듯한느낌의하모니를자아냅니다. 한모금두모금이지나면서날카로운산도와미네랄리티, 그리고입안가득부드러움과정향, 마른홍시의테이스트는식사내내다채로운색을경험하게합니다. 노을이질 때즈음에마치온하늘을핑크빛으로만들어내는사랑스러움이느껴지는와인입니다.",
    "photo": "/media/wines/wine_p32.webp?v=2",
    "restaurants": [
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "CASA MAZZUCCHELLI",
        "location": "Bologna, Emilia Romagna, Italy"
      },
      {
        "name": "ONJIUM",
        "location": "Korea, Seoul"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 18,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 시비(Sivi or Pinot Gris) 품종으로 빚은 와인입니다. 잔에서는 꿀, 체리, 잘익은딸기, 숲속의베리향들이온가득 느껴지는풍부한부케뉘앙스 매력이 느껴지며, Roasted eel와 훌륭하게 어우러집니다. 해외 LA PECA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from 시비(Sivi or Pinot Gris). Highlights: 슬로베니아어로시비(Sivi)혹은피노그리로만든가델린은많은화이트품종중에완전히익은어여쁜베리색으로 눈으로먼저마주하는늦가을의물든단풍색과같죠. Ideal with Roasted eel.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "꿀, 체리, 잘익은딸기, 숲속의베리향들이온가득 느껴지는풍부한부케뉘앙스",
        "qEn": "What are the key tasting notes?",
        "aEn": "꿀, 체리, 잘익은딸기, 숲속의베리향들이온가득 느껴지는풍부한부케뉘앙스"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Roasted eel'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Roasted eel"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p33",
    "importerId": "cannonau",
    "producerId": "terpin",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "Sauvignon",
    "nameKo": "쇼비뇽",
    "vintage": "2020",
    "abv": "14%",
    "grapesKo": "쇼비뇽블랑",
    "grapesEn": "쇼비뇽블랑",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Collio",
    "oneLinerKo": "순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌.",
    "oneLinerEn": "Terpin · Friuli, Collio (2020)",
    "tastingNotesKo": "망고, 드라이살구, 얼그레이, 꿀, 카라멜의노트가 순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. 긴 여운이느껴짐",
    "tastingNotesEn": "망고, 드라이살구, 얼그레이, 꿀, 카라멜의노트가 순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. 긴 여운이느껴짐",
    "pairingKo": "Tortelloni stuffed with pumpkin and duck breast",
    "pairingEn": "Tortelloni stuffed with pumpkin and duck breast",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "30개월 넘게오크배럴에서실행후몇년간병입숙성합니다",
    "descriptionKo": "순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. 긴 고정관념을깨고와인그대로의잠재력을최대한이끌어만들어진와인이라할수있습니다. Terpin은 Collio지역에서Josko Gravner, Stanko Radikon, Dario Princic, Aleks Klinec 와같이레전드와인생산자중한 명으로써떼루아에대한놀라운해석을해내는빠질수없는와인입니다. 오래된빈야드의셀렉션이자, Franco Terpin의개인적으로가장좋아하는와인은쇼비뇽입니다. 12일간의스킨컨택이되었으며, 엘레바쥬는30개월 넘게오크배럴에서실행후몇년간병입숙성합니다. 쇼비뇽의아로마틱한부케는마른오렌지껍질, 시트러스, 카라멜, 아카시아꿀, 그리고아몬드향이아름답게펼쳐지고, 팔레트는파워풀하며, 좋은구조감과인텐스함, 높은 산도, 그리고아주긴지속력과티정도의즐거운탄닌감이느껴집니다. 바디감, 알코올, 맛, 인텐스함, 산도, 미네랄리티모든것을갖추었지만전반적으로밸런스가좋고마실때의특별함은오랫동안느껴집니다.",
    "photo": "/media/wines/wine_p33.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "HARRYS",
        "location": "Italy, Trieste, Friuli"
      },
      {
        "name": "PIAZZETTA MILU’",
        "location": "Italy, Campania, Castellamare di Stabia"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      },
      {
        "name": "LOCANDA DE BANCHIERI",
        "location": "Italy, Fosdinovo, Toscana"
      },
      {
        "name": "MARCO MARTINI",
        "location": "Italy, Roma, Lazio"
      },
      {
        "name": "RIMESSA ROSCIOLI",
        "location": "Italy, Roma"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 12,
    "staffTalk30sKo": "프리울리 Friuli, Collio의 떼르핀(Terpin)가 쇼비뇽블랑 품종으로 빚은 와인입니다. 잔에서는 망고, 드라이살구, 얼그레이, 꿀, 카라멜의노트가 순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. 긴 여운이느껴짐 매력이 느껴지며, Tortelloni stuffed with pumpkin and duck breast와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Terpin in Friuli, Collio, Friuli from 쇼비뇽블랑. Highlights: 순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. Ideal with Tortelloni stuffed with pumpkin and duck breast.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "망고, 드라이살구, 얼그레이, 꿀, 카라멜의노트가 순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. 긴 여운이느껴짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "망고, 드라이살구, 얼그레이, 꿀, 카라멜의노트가 순차적으로느껴지며, 높은산도, 강한미네랄리티와약한타닌. 긴 여운이느껴짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Tortelloni stuffed with pumpkin and duck breast'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Tortelloni stuffed with pumpkin and duck breast"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "떼르핀(Terpin) — 90년대부터 요스코 그라브너·라디콘과 함께 스킨 컨택 오렌지 와인의 혁명을 이끈 거장.",
        "qEn": "Tell me about the producer.",
        "aEn": "Terpin — A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon."
      }
    ]
  },
  {
    "id": "cn_p34",
    "importerId": "cannonau",
    "producerId": "terpin",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "Chardonnay",
    "nameKo": "샤르도네",
    "vintage": "2019",
    "abv": "13.5%",
    "grapesKo": "샤르도네",
    "grapesEn": "샤르도네",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Collio",
    "oneLinerKo": "떼루아와Terpin Franco 의손이만나심플한샤르도네를레이어가겹겹히표현되는롤러코스터.",
    "oneLinerEn": "Terpin · Friuli, Collio (2019)",
    "tastingNotesKo": "드라이살구, 카라멜라이징된오렌지껍질, 꿀, 자스민꽃향과함께솔티드아몬드버터, 크리미한 텍스쳐",
    "tastingNotesEn": "드라이살구, 카라멜라이징된오렌지껍질, 꿀, 자스민꽃향과함께솔티드아몬드버터, 크리미한 텍스쳐",
    "pairingKo": "Prawn flambe with Orange and Cognac",
    "pairingEn": "Prawn flambe with Orange and Cognac",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "18개월동안의오크배럴숙성후수년간의병입숙성결과",
    "descriptionKo": "떼루아와Terpin Franco 의손이만나심플한샤르도네를레이어가겹겹히표현되는롤러코스터. 샤르도네는전세계적으로잘알려진품종으로자란곳과와인생산자의손을거치며떼루아를깊숙이반영하여 보여주는품종중의하나로, 이샤르도네는Terpin이Terpin했습니다. Collio 떼루아의거울과도같이표현되었죠. Collio 지역특성이담긴폰카라고불리는해양성사암으로구성된 토양으로부터의강렬한미네랄리티, 지역기후로부터의좋은산도, Franco의터치로약10일간의스킨컨택으로 구조감과아로마가잘표현되고, 18개월동안의오크배럴숙성후수년간의병입숙성결과, 뚜렷한테이스트와깊고 컴플렉스한와인이되었습니다. 색은오렌지/앰버색이고, 인텐스한바디감과미네랄리티, 높은산도가서로균형을 잘이룹니다. 노즈로는드라이살구, 카라멜라이징된오렌지껍질, 꿀, 마른자스민꽃향이깊숙하게들어오며, 팔레트는구운아몬드와솔티드버터, 크리미한텍스쳐와함께실키한탄닌감까지Franco 의떼루아표현부터",
    "photo": "/media/wines/wine_p34.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "HARRYS",
        "location": "Italy, Trieste, Friuli"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      },
      {
        "name": "LA STUA DI MICHIL",
        "location": "Italy, Alto Adige, Corvara in Badia"
      },
      {
        "name": "LA STUA DE MICHIL",
        "location": "Italy, Corvara in Badia, Alto Adige"
      },
      {
        "name": "RIMESSA ROSCIOLI",
        "location": "Italy, Roma"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 6,
    "staffTalk30sKo": "프리울리 Friuli, Collio의 떼르핀(Terpin)가 샤르도네 품종으로 빚은 와인입니다. 잔에서는 드라이살구, 카라멜라이징된오렌지껍질, 꿀, 자스민꽃향과함께솔티드아몬드버터, 크리미한 텍스쳐 매력이 느껴지며, Prawn flambe with Orange and Cognac와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Terpin in Friuli, Collio, Friuli from 샤르도네. Highlights: 떼루아와Terpin Franco 의손이만나심플한샤르도네를레이어가겹겹히표현되는롤러코스터. Ideal with Prawn flambe with Orange and Cognac.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "드라이살구, 카라멜라이징된오렌지껍질, 꿀, 자스민꽃향과함께솔티드아몬드버터, 크리미한 텍스쳐",
        "qEn": "What are the key tasting notes?",
        "aEn": "드라이살구, 카라멜라이징된오렌지껍질, 꿀, 자스민꽃향과함께솔티드아몬드버터, 크리미한 텍스쳐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Prawn flambe with Orange and Cognac'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Prawn flambe with Orange and Cognac"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "떼르핀(Terpin) — 90년대부터 요스코 그라브너·라디콘과 함께 스킨 컨택 오렌지 와인의 혁명을 이끈 거장.",
        "qEn": "Tell me about the producer.",
        "aEn": "Terpin — A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon."
      }
    ]
  },
  {
    "id": "cn_p35",
    "importerId": "cannonau",
    "producerId": "terpin",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "J.K.T.",
    "nameKo": "JKT",
    "vintage": "2019",
    "abv": "13.5%",
    "grapesKo": "토카이 (프리울라노)",
    "grapesEn": "토카이 (프리울라노)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Collio",
    "oneLinerKo": "Terpin의야콧은설명이필요없습니다.",
    "oneLinerEn": "Terpin · Friuli, Collio (2019)",
    "tastingNotesKo": "말린과일, 베르가못, 쌉싸름한청귤, 꿀, 대추, 너트메그향들의향연",
    "tastingNotesEn": "말린과일, 베르가못, 쌉싸름한청귤, 꿀, 대추, 너트메그향들의향연",
    "pairingKo": "Risotto with stracciatella and anchovies",
    "pairingEn": "Risotto with stracciatella and anchovies",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "Terpin의야콧은설명이필요없습니다. 콘서트를보러갔을때분명아티스트를보고있지만, 무대전체가한꺼번에 움직이는모습과도같죠. 잊혀지지않는컴플렉스하면서도아로마틱한오렌지와인입니다. 테이스트, 아로마가함께 연주하고테이블위에서댄스를추는것같습니다. 마른과일이지만과일의원래모습이생생하게살아있고, 꿀 향부터시작하여익은서양모과, 그리고조금후에는사프론, 너트메그, 인디안카다멈밀크티, 다시조금후에는 대추, 스윗한파프리카, 샴피뇽버섯.. 팔레트안에서다양한색이지만비슷한결들이계속해서연주를만들어냅니다. 프레쉬한산도, 짭조름한미네랄리티, 중간바디감이매혹적입니다. 페어링으로는지방이많은생선, 감자, 마른 토마토, 로즈마리와함께베이크한 카르토초와즐거운페어링이될것같습니다. JKT는Tocaj 스펠링을거꾸로 해놓은야콧을의미합니다. 유럽연합에의해제약되어Collio 지역의몇몇의와인아티잔들이사용한표현이었죠. EU에서이탈리아, 슬로베니아생산자들에게오래된품종이름인Tocaj를헝가리토카이와인과혼동하지않기위하여 프리울라노로변경하라고강압하며Jakot 또한논쟁이많아지자Terpin은JKT로부르게되었습니다.",
    "photo": "/media/wines/wine_p35.webp?v=2",
    "restaurants": [],
    "stockStatus": "in_stock",
    "stockQty": 24,
    "staffTalk30sKo": "프리울리 Friuli, Collio의 떼르핀(Terpin)가 토카이 (프리울라노) 품종으로 빚은 와인입니다. 잔에서는 말린과일, 베르가못, 쌉싸름한청귤, 꿀, 대추, 너트메그향들의향연 매력이 느껴지며, Risotto with stracciatella and anchovies와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Terpin in Friuli, Collio, Friuli from 토카이 (프리울라노). Highlights: Terpin의야콧은설명이필요없습니다. Ideal with Risotto with stracciatella and anchovies.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "말린과일, 베르가못, 쌉싸름한청귤, 꿀, 대추, 너트메그향들의향연",
        "qEn": "What are the key tasting notes?",
        "aEn": "말린과일, 베르가못, 쌉싸름한청귤, 꿀, 대추, 너트메그향들의향연"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Risotto with stracciatella and anchovies'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Risotto with stracciatella and anchovies"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "떼르핀(Terpin) — 90년대부터 요스코 그라브너·라디콘과 함께 스킨 컨택 오렌지 와인의 혁명을 이끈 거장.",
        "qEn": "Tell me about the producer.",
        "aEn": "Terpin — A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon."
      }
    ]
  },
  {
    "id": "cn_p36",
    "importerId": "cannonau",
    "producerId": "terpin",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "Sialis Sivi",
    "nameKo": "시알리스 시비",
    "vintage": "2018",
    "abv": "13%",
    "grapesKo": "피노그리지오",
    "grapesEn": "피노그리지오",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Collio",
    "oneLinerKo": "라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함.",
    "oneLinerEn": "Terpin · Friuli, Collio (2018)",
    "tastingNotesKo": "라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함",
    "tastingNotesEn": "라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함",
    "pairingKo": "Sarde a beccafico",
    "pairingEn": "Sarde a beccafico",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "30개월가량 오래된배럴에서숙성후",
    "descriptionKo": "“Sialis” 시알리스는Collio 지역특성이담긴폰카(Ponka)라고불리는해양성사암으로구성된마이크로크루로부터 50년이넘는오래된포도나무로부터의Terpin 라인업중에가장최고의와인들중하나입니다. 이피노그리지오는 풍부함과구미를당기는듯한강렬함이함께펼쳐지며화려함을보여줍니다. 2주가량의스킨컨택, 30개월가량 오래된배럴에서숙성후, 수년간병입에서숙성되었습니다. 화려한맛과향과일치하는진한색을띠며, 이는 피노그리지오포도색때문입니다. 베리베리한빨간라즈베리, 말린크랜베리, 민트, 청귤 가득한바구니의향들이 쏟아지며, 팔레트의다양함이여러레이어들을보여줍니다. 피노그리지오(시비)의잠재력을최대한끌어안은 생산자의터치가아름답게표현되어있는와인입니다. 오렌지와인을소개하고싶다면떼르핀의SIVI는반드시",
    "photo": "/media/wines/wine_p36.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "ASSONICA",
        "location": "Italy, Sorisole, Lombardia"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "GOSTILNA",
        "location": "Slovenia, Dvorec Zemono, Vipava"
      },
      {
        "name": "BISTROT",
        "location": "Italy, Forte dei Marmi, Toscana"
      },
      {
        "name": "RIMESSA ROSCIOLI",
        "location": "Italy, Roma"
      },
      {
        "name": "LES AVISES",
        "location": "FRACE, Champagne, Avize"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 4,
    "staffTalk30sKo": "프리울리 Friuli, Collio의 떼르핀(Terpin)가 피노그리지오 품종으로 빚은 와인입니다. 잔에서는 라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함 매력이 느껴지며, Sarde a beccafico와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Terpin in Friuli, Collio, Friuli from 피노그리지오. Highlights: 라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함. Ideal with Sarde a beccafico.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함",
        "qEn": "What are the key tasting notes?",
        "aEn": "라즈베리, 말린 크랜베리, 민트, 말린과일, 베르가못, 청귤 향들이프레쉬하게퍼지며, 강렬함"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Sarde a beccafico'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Sarde a beccafico"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "떼르핀(Terpin) — 90년대부터 요스코 그라브너·라디콘과 함께 스킨 컨택 오렌지 와인의 혁명을 이끈 거장.",
        "qEn": "Tell me about the producer.",
        "aEn": "Terpin — A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon."
      }
    ]
  },
  {
    "id": "cn_p37",
    "importerId": "cannonau",
    "producerId": "ricci",
    "regionId": "piemonte",
    "category": "orange",
    "nameEn": "Io Cammino da Solo",
    "nameKo": "이오 까미노 다 솔로",
    "vintage": "2020",
    "abv": "15%",
    "grapesKo": "티모라쏘",
    "grapesEn": "티모라쏘",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Colli Tortonesi",
    "oneLinerKo": "마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐.",
    "oneLinerEn": "Ricci · Colli Tortonesi (2020)",
    "tastingNotesKo": "마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐",
    "tastingNotesEn": "마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐",
    "pairingKo": "Lamb sweetbreads with orange sauce",
    "pairingEn": "Lamb sweetbreads with orange sauce",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "1년이상 오크배럴에서숙성된뒤",
    "descriptionKo": "\"나는홀로걷는다.\"라는이름안에생산자Daniele Ricci의모든철학이담겨있습니다. 유행도, 마켓의 흐름보다는오직자신이옳다고믿는방식으로만와인을만들며, 사람들이언젠가이해하게될것이라는믿음으로고독속에서 탄생한와인입니다. 다니엘은1990년대Josko Gravner 를만난후이와인을생각해내기시작했습니다. 그라브너가리볼라 지알라를해석하는방식에깊은감명을받은그는, 두꺼운포도껍질안에수많은요소를품고있는티모라쏘 역시그와같은 해석이가능하다고확신하면서, 그는포도밭한가운데조지아산암포라(amphora)를땅속에묻어와인을만들기시작했습니다. 와인은포도밭에서태어나야한다는, 그의조용하지만단단한믿음처럼 와인은암포라안에서100일간발효되고, 이후1년이상 오크배럴에서숙성된뒤, 긴시간동안병에서숙성합니다. 토양은Barolo의Serralunga d'Alba와같은석회질점토(blue marl)이며, 척박하지만와인에강렬한미네랄리티, 향은깊고복합적입니다. 말린살구, 오렌지껍질, 샌달우드, 검은무화과, 그리고블랙티의스파이시함이천천히강렬하게피어오릅니다. 한모금머금으면실크처럼부드러운타닌이감싸고, 미네랄과 은은한산도, 오일리한질감과살짝스파이시한여운이길게이어집니다. 병을열고난후에도와인은계속진화하며, 시간이 지날수록향과맛이더욱깊어지고아름다워집니다. 버건디스타일의넓은볼잔에담아, 천천히, 그변화를온전히느껴보시길 권합니다. 홀로걷는자만이닿을수있는곳이있습니다.",
    "photo": "/media/wines/wine_p37.webp?v=2",
    "restaurants": [
      {
        "name": "DA LUCIO",
        "location": "Italy, Rimini, Emilia Romagna"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 15,
    "staffTalk30sKo": "피에몬테 Colli Tortonesi의 리치(Ricci)가 티모라쏘 품종으로 빚은 와인입니다. 잔에서는 마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐 매력이 느껴지며, Lamb sweetbreads with orange sauce와 훌륭하게 어우러집니다. 해외 DA LUCIO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Ricci in Colli Tortonesi, Piemonte from 티모라쏘. Highlights: 마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐. Ideal with Lamb sweetbreads with orange sauce.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "마른무화과, 샌달우드오렌지껍질, 블랙무화과 향들이깊고우아하게어우러짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Lamb sweetbreads with orange sauce'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Lamb sweetbreads with orange sauce"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "리치(Ricci) — 티모라쏘의 예술가. 수십 년의 숙성과 침용으로 비교할 수 없는 깊이를 전한다.",
        "qEn": "Tell me about the producer.",
        "aEn": "Ricci — Master of Timorasso—crafting extraordinary depth through extended maceration and patient aging."
      }
    ]
  },
  {
    "id": "cn_p38",
    "importerId": "cannonau",
    "producerId": "perego",
    "regionId": "lombardia",
    "category": "orange",
    "nameEn": "Le Mole",
    "nameKo": "레 몰레",
    "vintage": "2023",
    "abv": "12%",
    "grapesKo": "말바지아디칸디아아로마티카",
    "grapesEn": "말바지아디칸디아아로마티카",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Malvasia Emilia IGP",
    "oneLinerKo": "Le Mole 는이포도밭이위치한구릉지대의이름으로, 수령이매우오래된나무들로이루어진싱글빈야드입니다.",
    "oneLinerEn": "Perego · Malvasia Emilia IGP (2023)",
    "tastingNotesKo": "그린애플망고, 감귤, 자몽향과함께향기로운 아로마가쏟아져나오며, 프레쉬함",
    "tastingNotesEn": "그린애플망고, 감귤, 자몽향과함께향기로운 아로마가쏟아져나오며, 프레쉬함",
    "pairingKo": "risotto allo zafferano con pancetta",
    "pairingEn": "risotto allo zafferano con pancetta",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "Le Mole 는이포도밭이위치한구릉지대의이름으로, 수령이매우오래된나무들로이루어진싱글빈야드입니다. 이보다아로마틱할수있을까싶은세상사랑스러운모든향을다모아둔것만같습니다. 그린애플망고향부터자몽, 살구향의화려한아로마틱함과프레쉬함이입맛을돋우고, 행복감으로이어지는오렌지와인입니다. 연이어지는 잔에도계속해서처음첫잔의놀라움이계속됩니다. 첫모금에, 오렌지, 자몽, 살구향이퍼지고두서너잔후에는 비스코티(비스켓) 혹은카모마일향에우려나오는라이트한그린티정도의사랑스러운탄닌감도느껴집니다. 어느 테이블에서든한병은모자랍니다. 한번마셔본와인은넘기기가쉽지만, 레모레만큼은예외입니다. 어디서든, 언제",
    "photo": "/media/wines/wine_p38.webp?v=2",
    "restaurants": [],
    "stockStatus": "sold_out",
    "stockQty": 0,
    "staffTalk30sKo": "롬바르디아 Malvasia Emilia IGP의 페레고(Perego)가 말바지아디칸디아아로마티카 품종으로 빚은 와인입니다. 잔에서는 그린애플망고, 감귤, 자몽향과함께향기로운 아로마가쏟아져나오며, 프레쉬함 매력이 느껴지며, risotto allo zafferano con pancetta와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Perego in Malvasia Emilia IGP, Lombardia from 말바지아디칸디아아로마티카. Highlights: Le Mole 는이포도밭이위치한구릉지대의이름으로, 수령이매우오래된나무들로이루어진싱글빈야드입니다. Ideal with risotto allo zafferano con pancetta.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "그린애플망고, 감귤, 자몽향과함께향기로운 아로마가쏟아져나오며, 프레쉬함",
        "qEn": "What are the key tasting notes?",
        "aEn": "그린애플망고, 감귤, 자몽향과함께향기로운 아로마가쏟아져나오며, 프레쉬함"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'risotto allo zafferano con pancetta'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "risotto allo zafferano con pancetta"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "페레고(Perego) — 할아버지처럼 와인메이커가 되고 싶다던 7살 소년이 지켜낸 로베스칼라 마을의 오래된 밭.",
        "qEn": "Tell me about the producer.",
        "aEn": "Perego — A promise kept since age seven—preserving historic hillside vineyards in the wine village of Rovescala."
      }
    ]
  },
  {
    "id": "cn_p39",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "Verduzzo",
    "nameKo": "베르두쪼",
    "vintage": "2021",
    "abv": "13%",
    "grapesKo": "Verduzzo",
    "grapesEn": "Verduzzo",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Isonzo",
    "oneLinerKo": "복합미, 산미가밸런스있게어울리며실키함이느껴짐 베르두쪼는프리울리지역의토착품종으로매우특별하며 포도를건조시켜양조하는경우는더욱드뭅니다.",
    "oneLinerEn": "Bressan · Friuli, Isonzo (2021)",
    "tastingNotesKo": "오렌지껍질, 살구, 대추야자, 아몬드 향과함께 복합미,  산미가밸런스있게어울리며실키함이느껴짐",
    "tastingNotesEn": "오렌지껍질, 살구, 대추야자, 아몬드 향과함께 복합미,  산미가밸런스있게어울리며실키함이느껴짐",
    "pairingKo": "Risotto Pumpkin and Gorgonzola (also with sausage)",
    "pairingEn": "Risotto Pumpkin and Gorgonzola (also with sausage)",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "4년간숙성을 완성합니다",
    "descriptionKo": "복합미, 산미가밸런스있게어울리며실키함이느껴짐 베르두쪼는프리울리지역의토착품종으로매우특별하며 포도를건조시켜양조하는경우는더욱드뭅니다. 이렇게 양조하는생산자는극소수에불과하며, 그들은모두위대한와인마스터들입니다(클리넥, 데니스 그리고브레싼). 각자가자신만의해석으로이품종을표현하며, 베르두쪼는화이트품종임에도불구하고엄청난타닌을 지니고있어다루기극도로어려운복합적인품종입니다. 베르두쪼라는이름은포도밭에서포도송이의색을나타내는 '베르데(녹색)'라는단어에서유래되었습니다. 이와인은포도에함유된모든타닌이진화할수있도록완숙기에수확되며, 스틸탱크에서1개월간스킨컨택침용을거친후, 껍질을제거한와인을2,000리터대형오크통으로옮겨4년간숙성을 완성합니다. 숙성기간동안바토나쥬를자주진행하며말로라틱발효도진행됩니다. 색상은구리빛(이탈리아어로는 '라마토')이며, 매우우아하고균형잡혀있습니다. 미식적이고부드러우며벨벳과실크같은와인입니다. 오렌지껍질, 익힌 살구, 대추야자, 야생꿀, 아몬드의강렬한부케가특징이며, 드라이하고미디엄바디로, 실키한타닌이손에닿는벨벳처럼 입안을부드럽게감싸는스타일입니다. 산도는프레쉬하며, 마치블랙티를인퓨징한위스키에노랗게익은복숭아와 땅콩버터를침출시킨칵테일같다고설명하고싶습니다. 단순히뛰어난이탈리아와인메이커의손에서탄생한좋은 와인만이아니라, 이탈리아와전세계여러미슐랭레스토랑에서자리를차지하고있는우아하면서도독보적인스타일의 와인입니다. 개인적인취향과는관계없이모든미각이이를감상할수있도록만들어진와인이며, 특히이와인이창의적인 셰프들에게제안할수있는독창적인페어링가능성때문입니다.",
    "photo": "/media/wines/wine_p39.webp?v=2",
    "restaurants": [
      {
        "name": "MUDEC",
        "location": "Italy, Milano"
      },
      {
        "name": "LA REI NATURA",
        "location": "Italy, Serralunga D’Alba, Piemonte"
      },
      {
        "name": "GLAM ENRICO BARTOLINI",
        "location": "Italy, Venezia"
      },
      {
        "name": "TAVERNA ESTIA",
        "location": "Italy, Brusciano, Campania"
      },
      {
        "name": "PIAZZETTA MILU’",
        "location": "Italy, Campania, Castellamare di Stabia"
      },
      {
        "name": "TRATTORIA AL CACCIATORE LA SUBIDA",
        "location": "Italy, Cormons, Friuli"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      },
      {
        "name": "VITANTONIO LOMBARDO",
        "location": "Italy, Basilicata, Matera"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 9,
    "staffTalk30sKo": "프리울리 Friuli, Isonzo의 브레싼(Bressan)가 Verduzzo 품종으로 빚은 와인입니다. 잔에서는 오렌지껍질, 살구, 대추야자, 아몬드 향과함께 복합미,  산미가밸런스있게어울리며실키함이느껴짐 매력이 느껴지며, Risotto Pumpkin and Gorgonzola (also with sausage)와 훌륭하게 어우러집니다. 해외 MUDEC 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Isonzo, Friuli from Verduzzo. Highlights: 복합미, 산미가밸런스있게어울리며실키함이느껴짐 베르두쪼는프리울리지역의토착품종으로매우특별하며 포도를건조시켜양조하는경우는더욱드뭅니다. Ideal with Risotto Pumpkin and Gorgonzola (also with sausage).",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "오렌지껍질, 살구, 대추야자, 아몬드 향과함께 복합미,  산미가밸런스있게어울리며실키함이느껴짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "오렌지껍질, 살구, 대추야자, 아몬드 향과함께 복합미,  산미가밸런스있게어울리며실키함이느껴짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Risotto Pumpkin and Gorgonzola (also with sausage)'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Risotto Pumpkin and Gorgonzola (also with sausage)"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p40",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "Carat",
    "nameKo": "까랏",
    "vintage": "2021",
    "abv": "13%",
    "grapesKo": "토카이(프리울라노), 리볼라지알라, 말바지아",
    "grapesEn": "토카이(프리울라노), 리볼라지알라, 말바지아",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Collio",
    "oneLinerKo": "리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 까랏은짙은황금빛을띱니다.",
    "oneLinerEn": "Bressan · Friuli, Collio (2021)",
    "tastingNotesKo": "얼그레이홍차, 오렌지껍질, 그랑마르니에(오렌지 리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 어우러지며, 미네랄감과침샘을자극하는산미",
    "tastingNotesEn": "얼그레이홍차, 오렌지껍질, 그랑마르니에(오렌지 리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 어우러지며, 미네랄감과침샘을자극하는산미",
    "pairingKo": "Grilled Cabbage with beurre noisette & toasted hazelnuts.",
    "pairingEn": "Grilled Cabbage with beurre noisette & toasted hazelnuts.",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "3년간숙성하며잦은바토나주를거치고",
    "descriptionKo": "리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 까랏은짙은황금빛을띱니다. ‘까랏＇이라는이름은보석과금의무게, 순도를재는단위인캐럿을떠올리게합니다. 프리울리의전통을그대로따르는정통화이트블렌드로, 품종별비율은해마다달라집니다. 중요한것은각품종의 비율보다그안에서이루어지는균형과조화입니다. 토카이(프리울라노)는아몬드를닮은뉘앙스를, 말바지아는깊이있는 아로마틱함을, 리볼라지알라는좋은산도와구조감으로저마다서로를채워주는매력을더합니다. 흔한국제품종 블렌드가아닌, 프리울리토착품종에뿌리를둔이지역만의이해도가높이스며있는와인입니다. 실크처럼부드럽고 지나치게강렬하지도않으면서충분한질감과구조감을갖추고있어폭넓고다양한음식과함께하기좋은와인입니다. 마시는이에게프리울리토착품종이긴침용과오크숙성, 그리고병속에서보낸시간이어떻게반응하는지탐험해볼수 있는기회가될수있습니다. 양조는콜리오(Collio)의1.9헥타르규모폰카(ponka) 토양밭에서늦은시기에손으로 수확하며, 스테인리스스틸탱크에서20-25일간껍질과함께발효한뒤, 껍질과분리한머스트를오크통으로옮깁니다. 숙성은2,000L 대형오크통과22L 소형오크통등여러종류의나무통에서3년간숙성하며잦은바토나주를거치고,",
    "photo": "/media/wines/wine_p40.webp?v=2",
    "restaurants": [
      {
        "name": "TAVERNA ESTIA",
        "location": "Italy, Brusciano, Campania"
      },
      {
        "name": "LA PRIMULA",
        "location": "Italy, San Quirino, Friuli"
      },
      {
        "name": "GELLIVS",
        "location": "Italy, Treviso, Veneto"
      },
      {
        "name": "IRIS",
        "location": "Italy, Verona, Veneto"
      },
      {
        "name": "ZASH",
        "location": "Italy, Sicily, Catania"
      },
      {
        "name": "CROCIFISSO",
        "location": "Italy, Sicily, Noto"
      },
      {
        "name": "LIMU",
        "location": "Italy, Sicily, Terrasini"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 20,
    "staffTalk30sKo": "프리울리 Friuli, Collio의 브레싼(Bressan)가 토카이(프리울라노), 리볼라지알라, 말바지아 품종으로 빚은 와인입니다. 잔에서는 얼그레이홍차, 오렌지껍질, 그랑마르니에(오렌지 리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 어우러지며, 미네랄감과침샘을 매력이 느껴지며, Grilled Cabbage with beurre noisette & toasted hazelnuts.와 훌륭하게 어우러집니다. 해외 TAVERNA ESTIA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Collio, Friuli from 토카이(프리울라노), 리볼라지알라, 말바지아. Highlights: 리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 까랏은짙은황금빛을띱니다. Ideal with Grilled Cabbage with beurre noisette & toasted hazelnuts..",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "얼그레이홍차, 오렌지껍질, 그랑마르니에(오렌지 리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 어우러지며, 미네랄감과침샘을자극하는산미",
        "qEn": "What are the key tasting notes?",
        "aEn": "얼그레이홍차, 오렌지껍질, 그랑마르니에(오렌지 리큐어), 베리베리한마른살구와같은핵과류, 호두의향이 어우러지며, 미네랄감과침샘을자극하는산미"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Grilled Cabbage with beurre noisette & toasted hazelnuts.'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Grilled Cabbage with beurre noisette & toasted hazelnuts."
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p41",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "orange",
    "nameEn": "Rosantico",
    "nameKo": "로잔티코",
    "vintage": "2017",
    "abv": "13%",
    "grapesKo": "모스카토로자",
    "grapesEn": "모스카토로자",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Isonzo",
    "oneLinerKo": "스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 이이름은장미(Rosa), 그리고동시에분홍빛을뜻하는‘로자＇와오랜유산을의미하는‘안티코(Antico)’를연상케합니다.",
    "oneLinerEn": "Bressan · Friuli, Isonzo (2017)",
    "tastingNotesKo": "장미꽃잎, 야생베리, 베르가못, 오렌지꽃, 오리엔탈 스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 향이연달아퍼집니다.",
    "tastingNotesEn": "장미꽃잎, 야생베리, 베르가못, 오렌지꽃, 오리엔탈 스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 향이연달아퍼집니다.",
    "pairingKo": "Roasted duck with Korean Pear and black pepper jus",
    "pairingEn": "Roasted duck with Korean Pear and black pepper jus",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "7년이라는긴시간동안 숙성한뒤",
    "descriptionKo": "스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 이이름은장미(Rosa), 그리고동시에분홍빛을뜻하는‘로자＇와오랜유산을의미하는‘안티코(Antico)’를연상케합니다. 모스카토로자는재배가까다롭기로잘알려진품종으로, 포도가제대로익지않는경우가많고, 수확량도본래적습니다. 어떤해에는아예수확조차하지못할때도있습니다. 이런경제적인이유로이품종은거의자취를감출뻔했습니다. 지금은몇몇생산자만이이품종을스위트와인으로만들고있습니다. 브레싼은이러한관습을깨고이품종을드라이 와인으로만들어, 모스카토로자가지닌깊이와우아함, 그리고음식과어우러지는대단한잠재력을보여줍니다. 포도는 ‘코로나(Corona)’라불리는1헥타르규모의단일구획밭에서자랍니다. 놀라울만큼적은수확량에, 포도나무에서 아로마가충분히응축되도록늦게수확합니다. 이후한달간껍질과함께침용하고, 오크통에서7년이라는긴시간동안 숙성한뒤, 병속에서다시몇년을보내며무르익습니다. 모스카토로사는피노그리지오처럼은은한구릿빛껍질을지닌 포도이기에, 와인의색과맛또한오렌지와인과로제와인그사이어딘가에서머뭅니다. 개인적으로, 저(Antoino)는 와인을이해하기까지서로다른두번의자리에서마셔보아야했습니다. 이와인은마시는이를생각에잠기게하는와인 중하나라고생각합니다. 와인이란무엇이며, 앞으로무엇이될수있는지에대한철학적인탐험을하게하는와인입니다.",
    "photo": "/media/wines/wine_p41.webp?v=2",
    "restaurants": [
      {
        "name": "BELLEVUE",
        "location": "Italy, Cogne, Valle d’Aosta"
      },
      {
        "name": "IL PATIO",
        "location": "Italy, Biella, Piemonte"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 14,
    "staffTalk30sKo": "프리울리 Friuli, Isonzo의 브레싼(Bressan)가 모스카토로자 품종으로 빚은 와인입니다. 잔에서는 장미꽃잎, 야생베리, 베르가못, 오렌지꽃, 오리엔탈 스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 향이연달아퍼집니 매력이 느껴지며, Roasted duck with Korean Pear and black pepper jus와 훌륭하게 어우러집니다. 해외 BELLEVUE 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Isonzo, Friuli from 모스카토로자. Highlights: 스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 이이름은장미(Rosa), 그리고동시에분홍빛을뜻하는‘로자＇와오랜유산을의미하는‘안티코(Antico)’를연상케합니다. Ideal with Roasted duck with Korean Pear and black pepper jus.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "장미꽃잎, 야생베리, 베르가못, 오렌지꽃, 오리엔탈 스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 향이연달아퍼집니다.",
        "qEn": "What are the key tasting notes?",
        "aEn": "장미꽃잎, 야생베리, 베르가못, 오렌지꽃, 오리엔탈 스파이스의향이어우러지고, 흙내음과구운허브, 말린오렌지껍질의 향이연달아퍼집니다."
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Roasted duck with Korean Pear and black pepper jus'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Roasted duck with Korean Pear and black pepper jus"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p43",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "red",
    "nameEn": "Quela",
    "nameKo": "퀠라",
    "vintage": "2018",
    "abv": "13%",
    "grapesKo": "메를로 70%, 까베르네프랑30%",
    "grapesEn": "메를로 70%, 까베르네프랑30%",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Slovenia, Goriska Brda / Collio",
    "oneLinerKo": "‘퀠라’라는이름은이탈리아의전통카드게임‘트레세테(Tresette)’에서따온것으로, 슬로베니아와이탈리아국경지대가 함께나누어온문화유산을떠올리게합니다.",
    "oneLinerEn": "Klinec · Slovenia, Goriska Brda / Collio (2018)",
    "tastingNotesKo": "자두, 체리, 흙내음, 말린허브, 블랙스파이스의 향이어우러짐",
    "tastingNotesEn": "자두, 체리, 흙내음, 말린허브, 블랙스파이스의 향이어우러짐",
    "pairingKo": "Duck stew with prunes cooked with cumin and worchester sauce and tropea onion caramelized with honey",
    "pairingEn": "Duck stew with prunes cooked with cumin and worchester sauce and tropea onion caramelized with honey",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "3년간숙성후스틸탱크로옮겨앙금을가라앉힌",
    "descriptionKo": "‘퀠라’라는이름은이탈리아의전통카드게임‘트레세테(Tresette)’에서따온것으로, 슬로베니아와이탈리아국경지대가 함께나누어온문화유산을떠올리게합니다. 생산자알렉스의손에서이이름은국제품종과메다나(Medana) 언덕의 개성을하나로엮어낸와인이되었습니다. 클래식한보르도블렌드메를로와까베르네프랑이지만, 그안에내재된영혼은 다릅니다. 포도는이지역Flysch(플리쉬) 토양, 즉, 폰카(Ponka)에서자라며, 퇴적층이켜켜이번갈아쌓인이지질은이 지역떼루아개성을만들어내며, 높은미네랄이느껴집니다. 메를로는잘익은과실미와강렬함을, 까베르네프랑은 허브와스파이스의복합미를더해줍니다. 짭조름한풍미에높은산도가잘어우러지고, 2018 빈티지켈라의타닌은이미 벨벳처럼부드럽게다듬어져있고, 시간이흐를수록한층깊어지는와인입니다. 퀠라는‘모라(Mora)’ 상위뀌베와인의동생 같은와인입니다. 모라가오래된포도나무와가장좋은밭의포도만을사용하여특별하게뛰어난빈티지로만 만들어진다면, 퀠라는보다편안하게다가갈수있으면서도모라와무척닮은개성을지니고있습니다. 양조는껍질과함께 오랜시간침용한뒤, 체리나무등전통적인나무로만든오래된통에서3년간숙성후스틸탱크로옮겨앙금을가라앉힌",
    "photo": "/media/wines/wine_p43.webp?v=2",
    "restaurants": [],
    "stockStatus": "in_stock",
    "stockQty": 18,
    "staffTalk30sKo": "슬로베니아 브르다 Slovenia, Goriska Brda / Collio의 클리넥(Klinec)가 메를로 70%, 까베르네프랑30% 품종으로 빚은 와인입니다. 잔에서는 자두, 체리, 흙내음, 말린허브, 블랙스파이스의 향이어우러짐 매력이 느껴지며, Duck stew with prunes cooked with cumin and worchester sauce and tropea onion caramelized with honey와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Klinec in Slovenia, Goriska Brda / Collio, Slovenia Brda from 메를로 70%, 까베르네프랑30%. Highlights: ‘퀠라’라는이름은이탈리아의전통카드게임‘트레세테(Tresette)’에서따온것으로, 슬로베니아와이탈리아국경지대가 함께나누어온문화유산을떠올리게합니다. Ideal with Duck stew with prunes cooked with cumin and worchester sauce and tropea onion caramelized with honey.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "자두, 체리, 흙내음, 말린허브, 블랙스파이스의 향이어우러짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "자두, 체리, 흙내음, 말린허브, 블랙스파이스의 향이어우러짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Duck stew with prunes cooked with cumin and worchester sauce and tropea onion caramelized with honey'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Duck stew with prunes cooked with cumin and worchester sauce and tropea onion caramelized with honey"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p44",
    "importerId": "cannonau",
    "producerId": "terpin",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "Sialis Rosso",
    "nameKo": "시알리스 로쏘",
    "vintage": "2018",
    "abv": "14%",
    "grapesKo": "메를로80%, 까베르네프랑20%",
    "grapesEn": "메를로80%, 까베르네프랑20%",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Collio",
    "oneLinerKo": "레스토랑에서와인리스트로손님들을놀라게해주고싶을때, 특별하고귀한와인을내고싶을때, “Franco Terpin”의 와인한병이라면그들의일상의한잔이특별한날로변할수있습니다.",
    "oneLinerEn": "Terpin · Friuli, Collio (2018)",
    "tastingNotesKo": "블루베리, 프룬, 바이올렛꽃잎향",
    "tastingNotesEn": "블루베리, 프룬, 바이올렛꽃잎향",
    "pairingKo": "Grilled Mushroom, Porcini Risotto, Fresh Tajarin pasta with truffle, Duck Breast",
    "pairingEn": "Grilled Mushroom, Porcini Risotto, Fresh Tajarin pasta with truffle, Duck Breast",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "레스토랑에서와인리스트로손님들을놀라게해주고싶을때, 특별하고귀한와인을내고싶을때, “Franco Terpin”의 와인한병이라면그들의일상의한잔이특별한날로변할수있습니다. Franco Terpin은Collio 지역에서Josko Gravner, Stanko Radikon, Dario Princic들과함께레전더리와인을생산해내는기여를한인물중에한명으로, Collio 콜렉션과지식들을완성하고싶다면반드시마셔봐야합니다. “Sialis” 시알리스는Collio 지역특성이담긴 폰카라고불리는해양성사암으로구성된마이크로크루로부터오래된빈야드의최상위라인입니다. 이메를로와 까베르네쇼비뇽블렌드는너무나도엘레강스하면서, 중간바디감의라이트함, 미네랄, 재 향등이섬세하게잘 표현되어있습니다. 좋은밸런스와롱피니쉬까지매우둥글둥글한탄닌감이느껴집니다. 발사믹, 허브, 블루베리, 바이올렛꽃잎의향들이은은하게느껴지며오픈후아주조금만기다리면저녁이끝나지않기를, 시간이멈추길 바라게되죠. 특히나2018년도빈티지는올드빈티지뉘앙스, 낙엽숙성향이아주우아하게퍼지면서산도가 적절하게잘어우러지고, 레이어가겹겹히쌓인느낌이매우매력적으로느껴집니다.",
    "photo": "/media/wines/wine_p44.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      },
      {
        "name": "ASSONICA",
        "location": "Italy, Sorisole, Lombardia"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "GOSTILNA",
        "location": "Slovenia, Dvorec Zemono, Vipava"
      },
      {
        "name": "BISTROT",
        "location": "Italy, Forte dei Marmi, Toscana"
      },
      {
        "name": "RIMESSA ROSCIOLI",
        "location": "Italy, Roma"
      },
      {
        "name": "LES AVISES",
        "location": "FRACE, Champagne, Avize"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 12,
    "staffTalk30sKo": "프리울리 Friuli, Collio의 떼르핀(Terpin)가 메를로80%, 까베르네프랑20% 품종으로 빚은 와인입니다. 잔에서는 블루베리, 프룬, 바이올렛꽃잎향 매력이 느껴지며, Grilled Mushroom, Porcini Risotto, Fresh Tajarin pasta with truffle, Duck Breast와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Terpin in Friuli, Collio, Friuli from 메를로80%, 까베르네프랑20%. Highlights: 레스토랑에서와인리스트로손님들을놀라게해주고싶을때, 특별하고귀한와인을내고싶을때, “Franco Terpin”의 와인한병이라면그들의일상의한잔이특별한날로변할수있습니다. Ideal with Grilled Mushroom, Porcini Risotto, Fresh Tajarin pasta with truffle, Duck Breast.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "블루베리, 프룬, 바이올렛꽃잎향",
        "qEn": "What are the key tasting notes?",
        "aEn": "블루베리, 프룬, 바이올렛꽃잎향"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Grilled Mushroom, Porcini Risotto, Fresh Tajarin pasta with truffle, Duck Breast'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Grilled Mushroom, Porcini Risotto, Fresh Tajarin pasta with truffle, Duck Breast"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "떼르핀(Terpin) — 90년대부터 요스코 그라브너·라디콘과 함께 스킨 컨택 오렌지 와인의 혁명을 이끈 거장.",
        "qEn": "Tell me about the producer.",
        "aEn": "Terpin — A pioneer of Friuli's skin-contact revolution since the 1990s alongside Gravner and Radikon."
      }
    ]
  },
  {
    "id": "cn_p45",
    "importerId": "cannonau",
    "producerId": "le_due_terre",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "Sacrisassi Rosso",
    "nameKo": "사크리사씨 로쏘",
    "vintage": "2022",
    "abv": "13.5%",
    "grapesKo": "레포스코 50%, 스키오페티노 50%",
    "grapesEn": "레포스코 50%, 스키오페티노 50%",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli Colli Orientali DOC",
    "oneLinerKo": "사크리사씨라는의미는신성한돌이라는의미로, 힐에위치한오래된교회자리였다가현재는 폐허로남아있습니다.",
    "oneLinerEn": "Le Due Terre · Friuli Colli Orientali DOC (2022)",
    "tastingNotesKo": "허브, 블랙페퍼, 가죽, 다크초콜릿향들의향연과 함께실키한텍스쳐, 단단한구조감과지속력",
    "tastingNotesEn": "허브, 블랙페퍼, 가죽, 다크초콜릿향들의향연과 함께실키한텍스쳐, 단단한구조감과지속력",
    "pairingKo": "beef tartare with black truffle, Wild boar white ragu’ tagliatelle",
    "pairingEn": "beef tartare with black truffle, Wild boar white ragu’ tagliatelle",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "사크리사씨라는의미는신성한돌이라는의미로, 힐에위치한오래된교회자리였다가현재는 폐허로남아있습니다. 두개의땅으로한쪽은폰카라고불리는해양성사암은화이트와인을구성하고, Red Soil은점토로구성되어레드와인을생산해내며한 가운데그들의집이위치하여있습니다. 두땅을의미한 와이너리이름입니다. 떼루아의주인이라는인상을강하게남기는사크리사씨로쏘는마치두발레리나가조명아래 무대에서서로를바라보며춤을추는듯, 우아한발끝으로리듬의움직임을그리는듯한인상을주는레드입니다. 이 지역에서는화이트가유명하지만, Le Due Terre는가장중요한특성을지닌2가지의토착품종, 스키오페티노와 레포스코를시그니처레드로내세웁니다. 구조감, 타닌감, 그리고허브향캐릭터는레포스코에서, 여러향과블랙 페퍼힌트는스키오페티노에서온결합으로완벽한하모니를이루며, 스파이시함이가득페퍼향과함께피어 오르면서산도와지속성이단단하고촘촘하게느껴집니다. 향과맛의완벽한결합이죠. 감히레전더리생산자로불릴 수밖에없는위엄과떼루아의열쇠를가지고역사를쓰는레드입니다.",
    "photo": "/media/wines/wine_p45.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "LE CALANDRE",
        "location": "Italy, Padova, Veneto"
      },
      {
        "name": "LA REI NATURA",
        "location": "Italy, Serralunga D’Alba, Piemonte"
      },
      {
        "name": "REALE",
        "location": "Italy, L’Aquila, Abruzzo"
      },
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "HARRYS",
        "location": "Italy, Trieste, Friuli"
      },
      {
        "name": "VERSO CAPITANEO",
        "location": "Italy, Milano"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 6,
    "staffTalk30sKo": "프리울리 Friuli Colli Orientali DOC의 레 두에 테레(Le Due Terre)가 레포스코 50%, 스키오페티노 50% 품종으로 빚은 와인입니다. 잔에서는 허브, 블랙페퍼, 가죽, 다크초콜릿향들의향연과 함께실키한텍스쳐, 단단한구조감과지속력 매력이 느껴지며, beef tartare with black truffle, Wild boar white ragu’ tagliatelle와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Le Due Terre in Friuli Colli Orientali DOC, Friuli from 레포스코 50%, 스키오페티노 50%. Highlights: 사크리사씨라는의미는신성한돌이라는의미로, 힐에위치한오래된교회자리였다가현재는 폐허로남아있습니다. Ideal with beef tartare with black truffle, Wild boar white ragu’ tagliatelle.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "허브, 블랙페퍼, 가죽, 다크초콜릿향들의향연과 함께실키한텍스쳐, 단단한구조감과지속력",
        "qEn": "What are the key tasting notes?",
        "aEn": "허브, 블랙페퍼, 가죽, 다크초콜릿향들의향연과 함께실키한텍스쳐, 단단한구조감과지속력"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'beef tartare with black truffle, Wild boar white ragu’ tagliatelle'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "beef tartare with black truffle, Wild boar white ragu’ tagliatelle"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레 두에 테레(Le Due Terre) — 1984년 젊은 부부의 꿈에서 시작해, 프리울리에서 가장 많은 미슐랭 다이닝이 찾는 생산자.",
        "qEn": "Tell me about the producer.",
        "aEn": "Le Due Terre — Born from a young couple's dream in 1984, now one of Friuli's most coveted wineries on Michelin wine lists."
      }
    ]
  },
  {
    "id": "cn_p46",
    "importerId": "cannonau",
    "producerId": "le_due_terre",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "Merlot",
    "nameKo": "메를로",
    "vintage": "2022",
    "abv": "14%",
    "grapesKo": "메를로",
    "grapesEn": "메를로",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli Colli Orientali DOC",
    "oneLinerKo": "향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 왜보르도지역이아닌이탈리안메를로를마셔야하는이유가무엇일까요?",
    "oneLinerEn": "Le Due Terre · Friuli Colli Orientali DOC (2022)",
    "tastingNotesKo": "프룬, 블루베리, 블랙커런트와같은짙은색의과일 향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 넘김이부드러움",
    "tastingNotesEn": "프룬, 블루베리, 블랙커런트와같은짙은색의과일 향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 넘김이부드러움",
    "pairingKo": "Fillet with black truffle, butte and cognac sauce",
    "pairingEn": "Fillet with black truffle, butte and cognac sauce",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 왜보르도지역이아닌이탈리안메를로를마셔야하는이유가무엇일까요? 기후와토양의특성으로메를로는200여년가량프리울리지역에서자란품종이자, 필록세라때문에죽어가는 빈야드에알맞은후보였습니다. 200년가량지나면서메를로는점점이지역에서발전되고알맞은플랜트가되어, 동일한포도품종이름이지만오늘날이지역에서의메를로는보르도와토스카니메를로와꽤나다른특성을가지고 메를로는이탈리아의상징적인레드와인이되었고, 많은다이닝에서최고로여겨지고 있습니다. 품격이느껴지고, 파워풀하며, 프룬, 블루베리와같은풍부한보라색과일들, 적절한산도, 실키함과 부드러운타닌까지. 말하지않아도한번에아우라가느껴지는 와인입니다.",
    "photo": "/media/wines/wine_p46.webp?v=2",
    "restaurants": [
      {
        "name": "HISA FRANKO",
        "location": "Slovenia"
      },
      {
        "name": "LE CALANDRE",
        "location": "Italy, Padova, Veneto"
      },
      {
        "name": "REALE",
        "location": "Italy, L’Aquila, Abruzzo"
      },
      {
        "name": "GERANIUM",
        "location": "Denmark, Copenhagen"
      },
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "HARRYS",
        "location": "Italy, Trieste, Friuli"
      },
      {
        "name": "MADONNINA DEL PESCATORE",
        "location": "Italy, Marzocca, Marche"
      },
      {
        "name": "FIOTTO",
        "location": "Korea, Busan"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 24,
    "staffTalk30sKo": "프리울리 Friuli Colli Orientali DOC의 레 두에 테레(Le Due Terre)가 메를로 품종으로 빚은 와인입니다. 잔에서는 프룬, 블루베리, 블랙커런트와같은짙은색의과일 향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 넘김이부드러움 매력이 느껴지며, Fillet with black truffle, butte and cognac sauce와 훌륭하게 어우러집니다. 해외 HISA FRANKO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Le Due Terre in Friuli Colli Orientali DOC, Friuli from 메를로. Highlights: 향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 왜보르도지역이아닌이탈리안메를로를마셔야하는이유가무엇일까요? Ideal with Fillet with black truffle, butte and cognac sauce.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "프룬, 블루베리, 블랙커런트와같은짙은색의과일 향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 넘김이부드러움",
        "qEn": "What are the key tasting notes?",
        "aEn": "프룬, 블루베리, 블랙커런트와같은짙은색의과일 향들과스파이시함, 라벤더허브향이자연스럽게어울리며목 넘김이부드러움"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Fillet with black truffle, butte and cognac sauce'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Fillet with black truffle, butte and cognac sauce"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레 두에 테레(Le Due Terre) — 1984년 젊은 부부의 꿈에서 시작해, 프리울리에서 가장 많은 미슐랭 다이닝이 찾는 생산자.",
        "qEn": "Tell me about the producer.",
        "aEn": "Le Due Terre — Born from a young couple's dream in 1984, now one of Friuli's most coveted wineries on Michelin wine lists."
      }
    ]
  },
  {
    "id": "cn_p47",
    "importerId": "cannonau",
    "producerId": "le_strie",
    "regionId": "lombardia",
    "category": "red",
    "nameEn": "Sforzato di Valtellina",
    "nameKo": "스포르자토",
    "vintage": "2018",
    "abv": "15.5%",
    "grapesKo": "네비올로",
    "grapesEn": "네비올로",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Sforzato DOCG",
    "oneLinerKo": "스포르자토(Sforzato)를 들어보셨나요?",
    "oneLinerEn": "Le Strie · Sforzato DOCG (2018)",
    "tastingNotesKo": "자두, 블루베리, 마른무화과, 감초 여러향들과함께 좋은산도와잘잡힌타닌감",
    "tastingNotesEn": "자두, 블루베리, 마른무화과, 감초 여러향들과함께 좋은산도와잘잡힌타닌감",
    "pairingKo": "Pizzoccheri / Tagliatelle with lard, pork and chestnuts",
    "pairingEn": "Pizzoccheri / Tagliatelle with lard, pork and chestnuts",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "2년간정성스레숙성시킵니다",
    "descriptionKo": "스포르자토(Sforzato)를 들어보셨나요? 네비올로포도로양조한아마로네를상상해시면좋을것같습니다. 수확은10월 중순, 4kg 소형상자에최상의완숙포도만을엄선하여수작업으로따서12월말까지약2.5개월간건조시킵니다. 뒷장 발텔리나수페리오레2011와같은지형에서심어졌으며, 여러미세구획을조합하여양조됩니다. 건조된포도는줄기를 제거한후압착하여20일동안스킨컨택됩니다. 모든당이알코올로변환되면오크통에서2년간정성스레숙성시킵니다. Le Strie 와이너리는이와인을단1,066병만생산했습니다. 발텔리나로쏘2병을만들수있는포도량으로스포르자토 1병을얻을수있는강렬한와인입니다. 스포르차토는\"강제된(forced)\"이라는의미로, 과숙과정을강제로진행한다는 뜻입니다. 이고대의생산방식은레오나르도다빈치가이지역을지나며일기에\"발텔리나는높고두려운산들로 둘러싸여있으며, 스포르자토는매우강력하고불타는와인이다\"라고언급되기도할만큼오래되었습니다. 향은강렬하고, 맛은드라이하며, 벨벳같은부드러운레드탄닌과따뜻한감촉이조화롭게어우러집니다. 강인한힘에도불구하고마시기 쉬우며, 산도와미네랄리티의완벽한하모니를경험할수있습니다. 발텔리나의진정한지역적특성을담은이와인은 복합적이고, 깊이있으며, 매혹적이고, 정교하며, 강력하면서도우아합니다. 이탈리아와인양조의아이콘입니다.",
    "photo": "/media/wines/wine_p47.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZETTA MILU’",
        "location": "Italy, Campania, Castellamare di Stabia"
      },
      {
        "name": "LA SPERANZINA",
        "location": "Italy, Sirmione, Lombardy"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 4,
    "staffTalk30sKo": "롬바르디아 Sforzato DOCG의 레 스트리에(Le Strie)가 네비올로 품종으로 빚은 와인입니다. 잔에서는 자두, 블루베리, 마른무화과, 감초 여러향들과함께 좋은산도와잘잡힌타닌감 매력이 느껴지며, Pizzoccheri / Tagliatelle with lard, pork and chestnuts와 훌륭하게 어우러집니다. 해외 PIAZZETTA MILU’ 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Le Strie in Sforzato DOCG, Lombardia from 네비올로. Highlights: 스포르자토(Sforzato)를 들어보셨나요? Ideal with Pizzoccheri / Tagliatelle with lard, pork and chestnuts.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "자두, 블루베리, 마른무화과, 감초 여러향들과함께 좋은산도와잘잡힌타닌감",
        "qEn": "What are the key tasting notes?",
        "aEn": "자두, 블루베리, 마른무화과, 감초 여러향들과함께 좋은산도와잘잡힌타닌감"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Pizzoccheri / Tagliatelle with lard, pork and chestnuts'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Pizzoccheri / Tagliatelle with lard, pork and chestnuts"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레 스트리에(Le Strie) — 알프스 급경사 석축 밭에서 연 1만 병만 빚는 발텔리나 고산 네비올로와 1,066병의 스포르자토.",
        "qEn": "Tell me about the producer.",
        "aEn": "Le Strie — Heroic Alpine viticulture in Valtellina—just 10,000 bottles a year, including rare 1,066-bottle Sforzato."
      }
    ]
  },
  {
    "id": "cn_p48",
    "importerId": "cannonau",
    "producerId": "le_strie",
    "regionId": "lombardia",
    "category": "red",
    "nameEn": "Valtellina Superiore",
    "nameKo": "발텔리나 수페리오레",
    "vintage": "2011",
    "abv": "14%",
    "grapesKo": "네비올로",
    "grapesEn": "네비올로",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Valtellina Superiore DOCG",
    "oneLinerKo": "부드러운벨벳질감, 미묘한탄닌.",
    "oneLinerEn": "Le Strie · Valtellina Superiore DOCG (2011)",
    "tastingNotesKo": "향은강렬하고복합적이며, 신선한산도, 미네랄, 부드러운벨벳질감, 미묘한탄닌. 묵직하지않고매우얇은 스타일로익은과일, 야생베리잼, 잘익은체리, 바이올렛, 건조한 꽃, 감초, 토바코, 화이트페퍼, 블랙티마른잎 향들의향연",
    "tastingNotesEn": "향은강렬하고복합적이며, 신선한산도, 미네랄, 부드러운벨벳질감, 미묘한탄닌. 묵직하지않고매우얇은 스타일로익은과일, 야생베리잼, 잘익은체리, 바이올렛, 건조한 꽃, 감초, 토바코, 화이트페퍼, 블랙티마른잎 향들의향연",
    "pairingKo": "Polenta, Tagliatelle ai funghi, Pizzocheri",
    "pairingEn": "Polenta, Tagliatelle ai funghi, Pizzocheri",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "11년이상숙성된와인으로",
    "descriptionKo": "부드러운벨벳질감, 미묘한탄닌. 묵직하지않고매우얇은 스타일로익은과일, 야생베리잼, 잘익은체리, 바이올렛, 건조한 꽃, 감초, 토바코, 화이트페퍼, 블랙티마른잎 향들의향연 네비올로의진화와오랜숙성잠재력을보여주는와인으로 젊은와인이오랜시간을걸쳐서변신합니다. 스위스국경과맞닿은 이탈리아최북단, 발텔리나는진정한와인애호가들의성지로아르페페같은전설적인와이너리의고향입니다. 와인 역사학자들은네비올로가이곳에서기원했다고믿으며, 발텔리나는레티케알프스의계곡으로, 독특한미기후를가지고 있습니다. 알프스에서유일하게산전체가남향이라완벽한일조량을제공하면서 고도, 미기후, 산성토양, 온도변화가와인에 특유의산도와미네랄리티를와인에담습니다. 해발고도400-700m의사셀라와발겔라지역의건조한산지형테라스에심어진 다양한구획을조합해양조되며, 일부는1940-50년대의피에프랑이고, 나머지는2000년대에심어졌습니다. 산지에서재배된 네비올로로, 랑게바롤로에비교했을때더욱섬세하고향긋한아로마가특징입니다. 반면바디는더가볍고섬세하며산도는더 높습니다. 대형오크통에서3년, 병에서11년이상숙성된와인으로, 숙성된네비올로특유의밝은짙은붉은색, 석류색을띱니다. 진정한이탈리아를보여주는와인으로전통적이고, 수작업으로이루어지는 독특한산악떼루아에서의 수십년헌신과열정이 담겨있습니다. 더명성깊고유명한아르페페와같은와이너리도비슷한스타일을생산해낼수가없습니다. 바로판매를하여야 하며, 15년간셀러링에헌신하기가어렵기때문이죠. Le Strie 와이너리는와인이준비될때까지오랫동안기다립니다. 높은 결과를보여줄때까지아주조금도아끼지않으며기다리는것에가치를둡니다.",
    "photo": "/media/wines/wine_p48.webp?v=2",
    "restaurants": [
      {
        "name": "LA SPERANZINA",
        "location": "Italy, Sirmione, Lombardy"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 15,
    "staffTalk30sKo": "롬바르디아 Valtellina Superiore DOCG의 레 스트리에(Le Strie)가 네비올로 품종으로 빚은 와인입니다. 잔에서는 향은강렬하고복합적이며, 신선한산도, 미네랄, 부드러운벨벳질감, 미묘한탄닌. 묵직하지않고매우얇은 스타일로익은과일, 야생베리잼,  매력이 느껴지며, Polenta, Tagliatelle ai funghi, Pizzocheri와 훌륭하게 어우러집니다. 해외 LA SPERANZINA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Le Strie in Valtellina Superiore DOCG, Lombardia from 네비올로. Highlights: 부드러운벨벳질감, 미묘한탄닌. Ideal with Polenta, Tagliatelle ai funghi, Pizzocheri.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "향은강렬하고복합적이며, 신선한산도, 미네랄, 부드러운벨벳질감, 미묘한탄닌. 묵직하지않고매우얇은 스타일로익은과일, 야생베리잼, 잘익은체리, 바이올렛, 건조한 꽃, 감초, 토바코, 화이트페퍼, 블랙티마른잎 향들의향연",
        "qEn": "What are the key tasting notes?",
        "aEn": "향은강렬하고복합적이며, 신선한산도, 미네랄, 부드러운벨벳질감, 미묘한탄닌. 묵직하지않고매우얇은 스타일로익은과일, 야생베리잼, 잘익은체리, 바이올렛, 건조한 꽃, 감초, 토바코, 화이트페퍼, 블랙티마른잎 향들의향연"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Polenta, Tagliatelle ai funghi, Pizzocheri'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Polenta, Tagliatelle ai funghi, Pizzocheri"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레 스트리에(Le Strie) — 알프스 급경사 석축 밭에서 연 1만 병만 빚는 발텔리나 고산 네비올로와 1,066병의 스포르자토.",
        "qEn": "Tell me about the producer.",
        "aEn": "Le Strie — Heroic Alpine viticulture in Valtellina—just 10,000 bottles a year, including rare 1,066-bottle Sforzato."
      }
    ]
  },
  {
    "id": "cn_p49",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "Pinot Nero",
    "nameKo": "피노 네로",
    "vintage": "2020",
    "abv": "13%",
    "grapesKo": "Pinot Nero",
    "grapesEn": "Pinot Nero",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Isonzo",
    "oneLinerKo": "WSET에서는시라에서블랙페퍼향이라고흔히들가르칩니다.",
    "oneLinerEn": "Bressan · Friuli, Isonzo (2020)",
    "tastingNotesKo": "블랙페퍼, 나무바닥, 머스크, 트러플향과레드체리, 유칼립튜스, 철분이느껴지고대담하게드라이하며타닌이 조화롭게느껴짐",
    "tastingNotesEn": "블랙페퍼, 나무바닥, 머스크, 트러플향과레드체리, 유칼립튜스, 철분이느껴지고대담하게드라이하며타닌이 조화롭게느껴짐",
    "pairingKo": "Fegato alla veneziana/ Unconvetional pairing: 방어 crudo",
    "pairingEn": "Fegato alla veneziana/ Unconvetional pairing: 방어 crudo",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "4년간의배럴숙성과정에서일어나는미세산소화때문일것입니다",
    "descriptionKo": "WSET에서는시라에서블랙페퍼향이라고흔히들가르칩니다. 그런데이것은피노누아입니다. 어떻게이와인에서갓으깬 블랙페퍼향이이렇게나날수있을까요? 이탈리아피노네로는피노누아가아닙니다. 피노네로는이탈리아의매우다양한 기후에서각기다른곳, 프리울리, 올트레포, 트렌토, 토스카나, 에트나등에서찾아볼수있죠. 이탈리아에서는'피노네로'라 부르고, 세계다른지역에서는'피노블랙'이라부르지않는이유중하나입니다. 하지만페퍼같은향의이유는아마도포도 품종의분자특성이라기보다는, 4년간의배럴숙성과정에서일어나는미세산소화때문일것입니다. 브레싼의배럴은현지 목재로현지에서제작되며두께가5cm에달하여, 와인의느리고일정한미세산소화를가능하게하여이러한3차진화향을 발전시킵니다. 그는지름길은없다고거듭강조합니다. 좋은설렁탕을만들려면아주오랜시간동안약한불로천천히끓여야 풍미가득한육수가만들어집니다. 1시간압력솥으로는같은결과를얻을수없습니다. 여기서피라미드모양의병으로와인을 빠르게숙성시켜마치자연이원플러스원프로모션을해주는것처럼과정을가속화하려는일부유명프란치아코르타생산자를 언급하지않을수없습니다. 피노네로포도나무는철분이풍부한구획에심어져있습니다. 더욱강렬한레드와인을위해 완숙기를약간지나수확하며, 스틸탱크에서긴스킨컨택후대형배럴에서숙성합니다. 완벽하게익은와인의모든진화가 느껴집니다. 반고흐의환각적인눈으로본현실처럼, \"광인\"이재해석한피노네로입니다. 유칼립튜스, 철분이느껴지고대담하게드라이하며타닌이",
    "photo": "/media/wines/wine_p49.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZA D’UOMO",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "MUDEC",
        "location": "Italy, Milano"
      },
      {
        "name": "LA REI NATURA",
        "location": "Italy, Serralunga D’Alba, Piemonte"
      },
      {
        "name": "PIAZZETTA MILU’",
        "location": "Italy, Campania, Castellamare di Stabia"
      },
      {
        "name": "VILLA MAIELLA",
        "location": "Italy, Guardiagrele, Abruzzo"
      },
      {
        "name": "SAPORIUM",
        "location": "Italy, Firenze, Toscana"
      },
      {
        "name": "LA PRIMULA",
        "location": "Italy, San Quirino, Friuli"
      },
      {
        "name": "RISTORANTE DEL LAGO",
        "location": "Italy, Bagno di Romagna, Emilia Romagna"
      }
    ],
    "stockStatus": "sold_out",
    "stockQty": 0,
    "staffTalk30sKo": "프리울리 Friuli, Isonzo의 브레싼(Bressan)가 Pinot Nero 품종으로 빚은 와인입니다. 잔에서는 블랙페퍼, 나무바닥, 머스크, 트러플향과레드체리, 유칼립튜스, 철분이느껴지고대담하게드라이하며타닌이 조화롭게느껴짐 매력이 느껴지며, Fegato alla veneziana/ Unconvetional pairing: 방어 crudo와 훌륭하게 어우러집니다. 해외 PIAZZA D’UOMO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Isonzo, Friuli from Pinot Nero. Highlights: WSET에서는시라에서블랙페퍼향이라고흔히들가르칩니다. Ideal with Fegato alla veneziana/ Unconvetional pairing: 방어 crudo.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "블랙페퍼, 나무바닥, 머스크, 트러플향과레드체리, 유칼립튜스, 철분이느껴지고대담하게드라이하며타닌이 조화롭게느껴짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "블랙페퍼, 나무바닥, 머스크, 트러플향과레드체리, 유칼립튜스, 철분이느껴지고대담하게드라이하며타닌이 조화롭게느껴짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Fegato alla veneziana/ Unconvetional pairing: 방어 crudo'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Fegato alla veneziana/ Unconvetional pairing: 방어 crudo"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p50",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "N.3",
    "nameKo": "N.3",
    "vintage": "2020",
    "abv": "13%",
    "grapesKo": "카베르네쇼비뇽, 스키오페티노, 피노네로",
    "grapesEn": "카베르네쇼비뇽, 스키오페티노, 피노네로",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Isonzo",
    "oneLinerKo": "브레싼생산자의집념과열정에서비롯된개인적해석과도같은N3은 국제적품종인카베르네소비뇽과피노네로, 그리고프리울리의전통품종인스키오페티노(리볼라네라)를현명하게결합한결과물입니다.",
    "oneLinerEn": "Bressan · Friuli, Isonzo (2020)",
    "tastingNotesKo": "야생블랙베리, 블루베리, 바이올렛의부케와함께 주니퍼, 나무향과같은따스함이매력적",
    "tastingNotesEn": "야생블랙베리, 블루베리, 바이올렛의부케와함께 주니퍼, 나무향과같은따스함이매력적",
    "pairingKo": "Veal Fillet marinated with liquorice and tropea onion",
    "pairingEn": "Veal Fillet marinated with liquorice and tropea onion",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "4년가량대형오크통에서4여년간숙성후병에서숙성됩니다",
    "descriptionKo": "브레싼생산자의집념과열정에서비롯된개인적해석과도같은N3은 국제적품종인카베르네소비뇽과피노네로, 그리고프리울리의전통품종인스키오페티노(리볼라네라)를현명하게결합한결과물입니다. 카베르네소비뇽은 매년완전히익지않기때문에, 이뀌베는좋은빈티지에만생산됩니다. 엄선된포도로만만드는특별히흥미로운 레드와인으로30일간스킨컨택진행하며, 4년가량대형오크통에서4여년간숙성후병에서숙성됩니다. 숙성중 주기적인바토나주를실시하고, 자연적으로말로락틱발효가진행됩니다. 깊은루비레드컬러, 탄나무, 트러플, 나무 바닥향이자연스럽게나며, 드라이하고우아한스타일의 적당한타닌감까지긴여운을주는레드와인입니다.",
    "photo": "/media/wines/wine_p50.webp?v=2",
    "restaurants": [],
    "stockStatus": "in_stock",
    "stockQty": 9,
    "staffTalk30sKo": "프리울리 Friuli, Isonzo의 브레싼(Bressan)가 카베르네쇼비뇽, 스키오페티노, 피노네로 품종으로 빚은 와인입니다. 잔에서는 야생블랙베리, 블루베리, 바이올렛의부케와함께 주니퍼, 나무향과같은따스함이매력적 매력이 느껴지며, Veal Fillet marinated with liquorice and tropea onion와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Isonzo, Friuli from 카베르네쇼비뇽, 스키오페티노, 피노네로. Highlights: 브레싼생산자의집념과열정에서비롯된개인적해석과도같은N3은 국제적품종인카베르네소비뇽과피노네로, 그리고프리울리의전통품종인스키오페티노(리볼라네라)를현명하게결합한결과물입니다. Ideal with Veal Fillet marinated with liquorice and tropea onion.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "야생블랙베리, 블루베리, 바이올렛의부케와함께 주니퍼, 나무향과같은따스함이매력적",
        "qEn": "What are the key tasting notes?",
        "aEn": "야생블랙베리, 블루베리, 바이올렛의부케와함께 주니퍼, 나무향과같은따스함이매력적"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Veal Fillet marinated with liquorice and tropea onion'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Veal Fillet marinated with liquorice and tropea onion"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p51",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "Schiopettino",
    "nameKo": "스키오페티노",
    "vintage": "2020",
    "abv": "13%",
    "grapesKo": "스키오페티노",
    "grapesEn": "스키오페티노",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Isonzo",
    "oneLinerKo": "발음하기도쉽지않은품종의이름입니다.",
    "oneLinerEn": "Bressan · Friuli, Isonzo (2020)",
    "tastingNotesKo": "후추, 블랙베리, 블루베리, 자두, 숲속흙내음, 바이올렛, 머스크향이층층이표현됨",
    "tastingNotesEn": "후추, 블랙베리, 블루베리, 자두, 숲속흙내음, 바이올렛, 머스크향이층층이표현됨",
    "pairingKo": "Hanwoo ragu’ fresh pasta / Lamb chop with mustard crust",
    "pairingEn": "Hanwoo ragu’ fresh pasta / Lamb chop with mustard crust",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "5년간숙성합니다",
    "descriptionKo": "발음하기도쉽지않은품종의이름입니다. 서울디핀레스토랑의매니저(김건우)는\"스키오페티노!\"를크게 외치며마치해리포터의마법주문처럼지팡이를들고흉내내곤했습니다. 어렵다면리볼라네라(Ribolla Nera), 즉\"검은 리볼라\"라고불러도좋습니다. 이품종은피노누아와닮아있으며, 미디엄바디, 옅은색감, 높은산도와부드럽고섬세한타닌이 예술입니다. 재배가극도로까다롭고수확량도적어, 오직프리울리 지역의소수의열정적이고헌신적인와인메이커들만이이 품종의잠재력을끌어내고있습니다. 브레싼와이너리는그중에서도특히우아하고복합적이며후추향이살아있는 스키오페티노를만드는생산자입니다. 이지역은알프스와바다사이, 이손쪼(Isonzo) 계곡에자리합니다. 수천년전지금보다 훨씬거대했던이손쪼강이남긴석회질토양과높은철분함량이이와인의개성을만들어냅니다. 포도는손으로수확하며약간 과숙된상태에서채취하며, 줄기를제거한후부드럽게압착하여스테인리스스틸에서35일간의긴발효를거치고, 이후2,000L 대형배럴에서5년간숙성합니다. 후추, 블랙베리, 자두, 숲속의흙내음, 버섯향이층층이펼쳐집니다. 잔을스월링할때마다 새로운감각이열리는, 깊고매혹적인노즈입니다. 입안에서는섬세하고우아하면서도동시에폭발적입니다. 노즈에서느꼈던 아로마가그대로입안에서이어지며, 미디엄플러스의타닌, 높은산도, 그리고길고신선한미네랄로마무리됩니다.",
    "photo": "/media/wines/wine_p51.webp?v=2",
    "restaurants": [
      {
        "name": "PIAZZA D’UOMO",
        "location": "Italy, Alba, Piemonte"
      },
      {
        "name": "LA PECA",
        "location": "Italy, Lonigo, Vicenza, Veneto"
      },
      {
        "name": "SANTA ELISABETTA",
        "location": "Italy, Firenze, Toscana"
      },
      {
        "name": "VILLA MAIELLA",
        "location": "Italy, Guardiagrele, Abruzzo"
      },
      {
        "name": "HYLE",
        "location": "Italy, San Giovanni in Fiore, Calabria"
      },
      {
        "name": "RISTORANTE DEL LAGO",
        "location": "Italy, Bagno di Romagna, Emilia Romagna"
      },
      {
        "name": "I PORTICI",
        "location": "Bologna, Emilia Romagna, Italy"
      },
      {
        "name": "WOOD",
        "location": "Italy, Cervinia, Valle d’Aosta"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 20,
    "staffTalk30sKo": "프리울리 Friuli, Isonzo의 브레싼(Bressan)가 스키오페티노 품종으로 빚은 와인입니다. 잔에서는 후추, 블랙베리, 블루베리, 자두, 숲속흙내음, 바이올렛, 머스크향이층층이표현됨 매력이 느껴지며, Hanwoo ragu’ fresh pasta / Lamb chop with mustard crust와 훌륭하게 어우러집니다. 해외 PIAZZA D’UOMO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Isonzo, Friuli from 스키오페티노. Highlights: 발음하기도쉽지않은품종의이름입니다. Ideal with Hanwoo ragu’ fresh pasta / Lamb chop with mustard crust.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "후추, 블랙베리, 블루베리, 자두, 숲속흙내음, 바이올렛, 머스크향이층층이표현됨",
        "qEn": "What are the key tasting notes?",
        "aEn": "후추, 블랙베리, 블루베리, 자두, 숲속흙내음, 바이올렛, 머스크향이층층이표현됨"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Hanwoo ragu’ fresh pasta / Lamb chop with mustard crust'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Hanwoo ragu’ fresh pasta / Lamb chop with mustard crust"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p52",
    "importerId": "cannonau",
    "producerId": "bressan",
    "regionId": "friuli",
    "category": "red",
    "nameEn": "Ego",
    "nameKo": "에고",
    "vintage": "2020",
    "abv": "13%",
    "grapesKo": "카베르네프랑, 스키오페티노",
    "grapesEn": "카베르네프랑, 스키오페티노",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Friuli, Isonzo",
    "oneLinerKo": "라틴어로에고(Ego)는\"나\"를의미합니다.",
    "oneLinerEn": "Bressan · Friuli, Isonzo (2020)",
    "tastingNotesKo": "페퍼, 너트메그, 정향, 레드체리, 블루베리 등의 검붉은과실류의향이아름답게퍼짐",
    "tastingNotesEn": "페퍼, 너트메그, 정향, 레드체리, 블루베리 등의 검붉은과실류의향이아름답게퍼짐",
    "pairingKo": "Cappelletti in brodo di cappone",
    "pairingEn": "Cappelletti in brodo di cappone",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "4년간숙성합니다",
    "descriptionKo": "라틴어로에고(Ego)는\"나\"를의미합니다. 각병마다손으로직접사인이되어있으며, 이사실자체가생산자 풀비오의이와인에담긴사랑과열정이얼마나큰지알게해줍니다. 단700병만생산되며, 좋은빈티지가허락할 때만생산됩니다. 스키오페티노(리볼라네라)와카베르네프랑을50-50으로블렌딩하며, 각각따로수확하여스틸 탱크에서30일간긴스킨컨택후, 대형배럴에서4년간숙성합니다. 개별양조후병입전에블렌딩합니다. 에고는 장기숙성잠재력이매우뛰어난와인으로, 특별함을지니고있습니다. 절반은스키오페티노의레드과일과신선한 산미를지닌프리울리의영혼, 절반은카베르네프랑의블루베리, 가죽, 은은한식물성노트를지닌그의의도가 그대로담겨있습니다. 훌륭한조화로탄생한벨벳처럼부드럽고둥글며, 깊이감이있으면서도마시기편한와인으로",
    "photo": "/media/wines/wine_p52.webp?v=2",
    "restaurants": [
      {
        "name": "LA REI NATURA",
        "location": "Italy, Serralunga D’Alba, Piemonte"
      },
      {
        "name": "ZASH",
        "location": "Italy, Sicily, Catania"
      },
      {
        "name": "CROCIFISSO",
        "location": "Italy, Sicily, Noto"
      },
      {
        "name": "LAITE",
        "location": "Italy, Friuli, Sappada"
      },
      {
        "name": "TERRAZZA BOSQUET",
        "location": "Italy, Campania, Sorrento"
      },
      {
        "name": "LOCANDA DE BANCHIERI",
        "location": "Italy, Fosdinovo, Toscana"
      },
      {
        "name": "IL PATIO",
        "location": "Italy, Biella, Piemonte"
      },
      {
        "name": "SHALAI",
        "location": "Italy, Linguaglossa CT"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 14,
    "staffTalk30sKo": "프리울리 Friuli, Isonzo의 브레싼(Bressan)가 카베르네프랑, 스키오페티노 품종으로 빚은 와인입니다. 잔에서는 페퍼, 너트메그, 정향, 레드체리, 블루베리 등의 검붉은과실류의향이아름답게퍼짐 매력이 느껴지며, Cappelletti in brodo di cappone와 훌륭하게 어우러집니다. 해외 LA REI NATURA 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Bressan in Friuli, Isonzo, Friuli from 카베르네프랑, 스키오페티노. Highlights: 라틴어로에고(Ego)는\"나\"를의미합니다. Ideal with Cappelletti in brodo di cappone.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "페퍼, 너트메그, 정향, 레드체리, 블루베리 등의 검붉은과실류의향이아름답게퍼짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "페퍼, 너트메그, 정향, 레드체리, 블루베리 등의 검붉은과실류의향이아름답게퍼짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Cappelletti in brodo di cappone'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Cappelletti in brodo di cappone"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "브레싼(Bressan) — 찰스 부코스키가 와인을 만들었다면 바로 그였을 것. 타협 없는 프리울리의 상징.",
        "qEn": "Tell me about the producer.",
        "aEn": "Bressan — If Charles Bukowski made wine, he would be Fulvio Bressan—uncompromising, iconic Friuli."
      }
    ]
  },
  {
    "id": "cn_p53",
    "importerId": "cannonau",
    "producerId": "sannas",
    "regionId": "sardegna",
    "category": "red",
    "nameEn": "Bobotti",
    "nameKo": "보보띠",
    "vintage": "2022",
    "abv": "15.5%",
    "grapesKo": "칸노나우",
    "grapesEn": "칸노나우",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Cannonau di Sardegna DOC, Mamoiada",
    "oneLinerKo": "흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 100% 칸노나우 (아주오래된100여년된올드바인으로부터25%, 그리고25여년된어린빈야드로부터75%).",
    "oneLinerEn": "Sannas · Cannonau di Sardegna DOC, Mamoiada (2022)",
    "tastingNotesKo": "지중해의허브, 발사믹노트와라즈베리, 자두, 숲, 흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 이룸",
    "tastingNotesEn": "지중해의허브, 발사믹노트와라즈베리, 자두, 숲, 흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 이룸",
    "pairingKo": "Cotechino and lentils, Local Sheperd’s food (lamb/hard cheese)",
    "pairingEn": "Cotechino and lentils, Local Sheperd’s food (lamb/hard cheese)",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 100% 칸노나우 (아주오래된100여년된올드바인으로부터25%, 그리고25여년된어린빈야드로부터75%). 포도나무는해발800미터의화강암토양에서포도나무를지지대없이낮고덤불형태로키우는수형방식으로 재배되며, 이곳은칸노나우가최고의표현에도달하는곳입니다. 높은해발고도, 부시트레이닝, 그리고 화강암 토양의요소들이와인의산도와미네랄리티에기여합니다. 마모이아다마을에위치한빈야드는생산자가그어떠한 화학물을쓰지않고손으로그리고맨발로풀을깎는땅입니다. 마세레이션기간동안에는매일밤낮4시간마다 잠에서도깨어나밤나무스틱으로바토나주를진행합니다. 와인은오픈된탱크에서알코올발효를거친후, 오래된 대형오크배럴에서수년간숙성됩니다. 숲길, 고요한곳에서느껴지는듯아로마와노트가선명하고, 소나무, 라즈베리, 자두의향들이평온하게하고, 여성스럽고엘레강스함이느껴집니다. 맛은따뜻하고, 중간+/풀바디, 산도와 미네랄, 그리고타닌감이모두적절하게어울리며, 지속력은아름답게표현됩니다. 생산자의엄청난소울과그 지역에서만만들수있는떼루아가아티잔방식과헌신으로꼭이와인에녹아져있습니다.",
    "photo": "/media/wines/wine_p53.webp?v=2",
    "restaurants": [
      {
        "name": "ARPEGE",
        "location": "France, Paris"
      },
      {
        "name": "SCHLOSS SCHAUENSTEIN",
        "location": "Switzerland, Furstenau"
      },
      {
        "name": "REALE",
        "location": "Italy, L’Aquila, Abruzzo"
      },
      {
        "name": "CAINO",
        "location": "Italy, Montemerano, Toscana"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "LOCANDA DEL MAMMI’",
        "location": "Italy, Agnone, Molise"
      },
      {
        "name": "RIMESSA ROSCIOLI",
        "location": "Italy, Roma"
      },
      {
        "name": "ARMANI",
        "location": "Italy, Milano"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 18,
    "staffTalk30sKo": "사르데냐 Cannonau di Sardegna DOC, Mamoiada의 산나스(Sannas)가 칸노나우 품종으로 빚은 와인입니다. 잔에서는 지중해의허브, 발사믹노트와라즈베리, 자두, 숲, 흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 이룸 매력이 느껴지며, Cotechino and lentils, Local Sheperd’s food (lamb/hard cheese)와 훌륭하게 어우러집니다. 해외 ARPEGE 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Sannas in Cannonau di Sardegna DOC, Mamoiada, Sardegna from 칸노나우. Highlights: 흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 100% 칸노나우 (아주오래된100여년된올드바인으로부터25%, 그리고25여년된어린빈야드로부터75%). Ideal with Cotechino and lentils, Local Sheperd’s food (lamb/hard cheese).",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "지중해의허브, 발사믹노트와라즈베리, 자두, 숲, 흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 이룸",
        "qEn": "What are the key tasting notes?",
        "aEn": "지중해의허브, 발사믹노트와라즈베리, 자두, 숲, 흰후추, 소나무향과함께산도, 미네랄, 타닌감이조화를매우잘 이룸"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Cotechino and lentils, Local Sheperd’s food (lamb/hard cheese)'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Cotechino and lentils, Local Sheperd’s food (lamb/hard cheese)"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "산나스(Sannas) — 파리 아르페주와 스위스 슐로스 샤우엔슈타인이 선택한 사르데냐 마모이아다의 극소량 칸노나우.",
        "qEn": "Tell me about the producer.",
        "aEn": "Sannas — Selected by Paris's Arpège and Schloss Schauenstein—high-altitude old-vine Cannonau from Mamoiada."
      }
    ]
  },
  {
    "id": "cn_p54",
    "importerId": "cannonau",
    "producerId": "sannas",
    "regionId": "sardegna",
    "category": "red",
    "nameEn": "Bobotti +",
    "nameKo": "보보띠 플러스",
    "vintage": "2021",
    "abv": "15%",
    "grapesKo": "Cannonau",
    "grapesEn": "Cannonau",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Cannonau di Sardegna DOC, Mamoiada",
    "oneLinerKo": "유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스.",
    "oneLinerEn": "Sannas · Cannonau di Sardegna DOC, Mamoiada (2021)",
    "tastingNotesKo": "지중해허브, 정향, 약초향들과함께소나무, 유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. 야생딸기, 진한자두, 라즈베리의프루티함과 미네랄리티가풍부하고좋은산도가밸런스를잘이룸",
    "tastingNotesEn": "지중해허브, 정향, 약초향들과함께소나무, 유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. 야생딸기, 진한자두, 라즈베리의프루티함과 미네랄리티가풍부하고좋은산도가밸런스를잘이룸",
    "pairingKo": "Fiorentina steak / Lamb chop",
    "pairingEn": "Fiorentina steak / Lamb chop",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. 야생딸기, 진한자두, 라즈베리의프루티함과 저(Antonio Sulis)는 칸노나우의땅에서자랐고, 저희회사의이름또한칸노나우입니다. 수많은칸노나우품종와인 중에유일하게들고오는칸노나우와인입니다. 평생을자라오면서많은칸노나우를마셔봤지만, 콤플렉스하고, 우리의땅을잘보여주며, 파워풀하고, 오랫동안기억에남을만한와인입니다. 칸노나우는그르나슈의클론으로, 해발800미터이상의포도밭이위치한마모이아다 마을에서최고의표현이느껴지는와인입니다. 지중해레드 와인이어떤지를확실하게느껴주는, 따뜻하고강렬하며, 미네랄이풍부한, 입안가득선샤인을머금은듯한잘 익은라즈베리, 자두노트가느껴지고높은산도도함께따라옵니다. 소나무, 유칼립투스의향기가이국적이기도 하죠. 75% 정도는100년가량된오래된빈야드에서, 그리고25% 정도는해발고도800미터의칸노나우가지배하는 마을, 마모이아다에위치한25년정도의어린빈야드의포도입니다. 보보띠플러스는꼭셀러에넣어두면서, 중요한 순간에꺼낼수있는무기가될수있어요. 라벨에그려진그림은이탈리아사르데냐섬의방언인보보띠이며, 밤에 나타나는어린이들이무서워하는도깨비를나타냅니다.",
    "photo": "/media/wines/wine_p54.webp?v=2",
    "restaurants": [
      {
        "name": "ARPEGE",
        "location": "France, Paris"
      },
      {
        "name": "SCHLOSS SCHAUENSTEIN",
        "location": "Switzerland, Furstenau"
      },
      {
        "name": "REALE",
        "location": "Italy, L’Aquila, Abruzzo"
      },
      {
        "name": "CAINO",
        "location": "Italy, Montemerano, Toscana"
      },
      {
        "name": "CAVALLINO",
        "location": "Maranello -Ferrari, Emilia Romagna, Italy"
      },
      {
        "name": "LOCANDA DEL MAMMI’",
        "location": "Italy, Agnone, Molise"
      },
      {
        "name": "RIMESSA ROSCIOLI",
        "location": "Italy, Roma"
      },
      {
        "name": "ARMANI",
        "location": "Italy, Milano"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 12,
    "staffTalk30sKo": "사르데냐 Cannonau di Sardegna DOC, Mamoiada의 산나스(Sannas)가 Cannonau 품종으로 빚은 와인입니다. 잔에서는 지중해허브, 정향, 약초향들과함께소나무, 유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. 야생딸기, 진한자두, 라 매력이 느껴지며, Fiorentina steak / Lamb chop와 훌륭하게 어우러집니다. 해외 ARPEGE 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Sannas in Cannonau di Sardegna DOC, Mamoiada, Sardegna from Cannonau. Highlights: 유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. Ideal with Fiorentina steak / Lamb chop.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "지중해허브, 정향, 약초향들과함께소나무, 유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. 야생딸기, 진한자두, 라즈베리의프루티함과 미네랄리티가풍부하고좋은산도가밸런스를잘이룸",
        "qEn": "What are the key tasting notes?",
        "aEn": "지중해허브, 정향, 약초향들과함께소나무, 유칼립투스, 발사믹노트와깔끔한산도, 그리고은은한산화 뉘앙스. 야생딸기, 진한자두, 라즈베리의프루티함과 미네랄리티가풍부하고좋은산도가밸런스를잘이룸"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Fiorentina steak / Lamb chop'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Fiorentina steak / Lamb chop"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "산나스(Sannas) — 파리 아르페주와 스위스 슐로스 샤우엔슈타인이 선택한 사르데냐 마모이아다의 극소량 칸노나우.",
        "qEn": "Tell me about the producer.",
        "aEn": "Sannas — Selected by Paris's Arpège and Schloss Schauenstein—high-altitude old-vine Cannonau from Mamoiada."
      }
    ]
  },
  {
    "id": "cn_p55",
    "importerId": "cannonau",
    "producerId": "paradiso_di_cacuci",
    "regionId": "toscana",
    "category": "red",
    "nameEn": "Rosso di Montalcino",
    "nameKo": "로쏘 디 몬탈치노",
    "vintage": "2022",
    "abv": "14%",
    "grapesKo": "산지오베제그로쏘(Sangiovese grosso)",
    "grapesEn": "산지오베제그로쏘(Sangiovese grosso)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Rosso di Montalcino DOC",
    "oneLinerKo": "이와인은브루넬로의동생입니다.",
    "oneLinerEn": "Paradiso di Cacuci · Rosso di Montalcino DOC (2022)",
    "tastingNotesKo": "딸기, 라즈베리 붉은과실뉘앙스가 은은하게퍼지며좋은산도와함께어우러짐",
    "tastingNotesEn": "딸기, 라즈베리 붉은과실뉘앙스가 은은하게퍼지며좋은산도와함께어우러짐",
    "pairingKo": "수제Hamburger with rucola, dried tomato and mozzarella 이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 가진젊은버전일뿐입니다. 수작업으로 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다.",
    "pairingEn": "수제Hamburger with rucola, dried tomato and mozzarella 이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 가진젊은버전일뿐입니다. 수작업으로 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다.",
    "vinificationKo": "포도 껍질째 발효하는 스킨 컨택(침용) 양조",
    "agingKo": "1년숙성 후병입숙성합니다",
    "descriptionKo": "이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다.",
    "photo": "/media/wines/wine_p55.webp?v=2",
    "restaurants": [
      {
        "name": "ONJIUM",
        "location": "Korea, Seoul"
      }
    ],
    "stockStatus": "low_stock",
    "stockQty": 6,
    "staffTalk30sKo": "토스카나 Rosso di Montalcino DOC의 파라디소 디 카쿠치(Paradiso di Cacuci)가 산지오베제그로쏘(Sangiovese grosso) 품종으로 빚은 와인입니다. 잔에서는 딸기, 라즈베리 붉은과실뉘앙스가 은은하게퍼지며좋은산도와함께어우러짐 매력이 느껴지며, 수제Hamburger with rucola, dried tomato and mozzarella 이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 가진젊은버전일뿐입니다. 수작업으로 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다.와 훌륭하게 어우러집니다. 해외 ONJIUM 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Paradiso di Cacuci in Rosso di Montalcino DOC, Toscana from 산지오베제그로쏘(Sangiovese grosso). Highlights: 이와인은브루넬로의동생입니다. Ideal with 수제Hamburger with rucola, dried tomato and mozzarella 이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 가진젊은버전일뿐입니다. 수작업으로 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다..",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "딸기, 라즈베리 붉은과실뉘앙스가 은은하게퍼지며좋은산도와함께어우러짐",
        "qEn": "What are the key tasting notes?",
        "aEn": "딸기, 라즈베리 붉은과실뉘앙스가 은은하게퍼지며좋은산도와함께어우러짐"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 '수제Hamburger with rucola, dried tomato and mozzarella 이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 가진젊은버전일뿐입니다. 수작업으로 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다.'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "수제Hamburger with rucola, dried tomato and mozzarella 이와인은브루넬로의동생입니다. 바롤로와바르바레스코에대한네비올로의관계와같죠. 훌륭한랑게의와인 메이커들이단순하고의미없는네비올로(바롤로나바르바레스코이전단계의)를출시하지않는것처럼, 이로쏘 역시젊은브루넬로입니다. 더젊지만결코단순하지않고, 브루넬로에뒤쳐지지않으며, 다만다른특성과개성을 가진젊은버전일뿐입니다. 수작업으로 수확하며 몬탈치노북부(마을지역)의포도밭에위치합니다. 제경후압착, 스테인리스스틸에서40일간스킨컨택하며발효가되고, 큰사이즈의오크통에서단1년숙성 후병입숙성합니다. 이로쏘디몬탈치노는시장에서볼수있는다른로쏘들보다긴숙성기간을거칩니다. 딸기, 라즈베리, 수줍게 드러나는아로마들이매력적으로느껴지고, 브루넬로처럼풍성하지는않지만가죽과나무바닥의뉘앙스가중간 이상의산도, 부드러운타닌과함께즐겁게어우러집니다."
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "파라디소 디 카쿠치(Paradiso di Cacuci) — 몬탈치노 북서쪽 '천국'이라 불리는 언덕에서 빚는 클래식하고 우아한 브루넬로 디 몬탈치노.",
        "qEn": "Tell me about the producer.",
        "aEn": "Paradiso di Cacuci — Classic, graceful Brunello di Montalcino from the revered northwest slopes of Montalcino."
      }
    ]
  },
  {
    "id": "cn_p56",
    "importerId": "cannonau",
    "producerId": "paradiso_di_cacuci",
    "regionId": "toscana",
    "category": "red",
    "nameEn": "Brunello di Montalcino",
    "nameKo": "브루넬로 디 몬탈치노",
    "vintage": "2017, 2018, 2020",
    "abv": "14%",
    "grapesKo": "산지오베제그로쏘(Sangiovese grosso)",
    "grapesEn": "산지오베제그로쏘(Sangiovese grosso)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Brunello di Montalcino DOCG",
    "oneLinerKo": "브루넬로디몬탈치노20 1 7 , 20 1 8 ,20 20 한국에는수많은브루넬로가수입되어있습니다.",
    "oneLinerEn": "Paradiso di Cacuci · Brunello di Montalcino DOCG (2017, 2018, 2020)",
    "tastingNotesKo": "익은붉은과실류, 산도, 미네랄이우아함",
    "tastingNotesEn": "익은붉은과실류, 산도, 미네랄이우아함",
    "pairingKo": "Lamb with rosemary or thyme aroma cooked with artichoke and potatoes 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다.",
    "pairingEn": "Lamb with rosemary or thyme aroma cooked with artichoke and potatoes 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다.",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다",
    "descriptionKo": "브루넬로디몬탈치노20 1 7 , 20 1 8 ,20 20 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다.",
    "photo": "/media/wines/wine_p56.webp?v=2",
    "restaurants": [
      {
        "name": "ONJIUM",
        "location": "Korea, Seoul"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 24,
    "staffTalk30sKo": "토스카나 Brunello di Montalcino DOCG의 파라디소 디 카쿠치(Paradiso di Cacuci)가 산지오베제그로쏘(Sangiovese grosso) 품종으로 빚은 와인입니다. 잔에서는 익은붉은과실류, 산도, 미네랄이우아함 매력이 느껴지며, Lamb with rosemary or thyme aroma cooked with artichoke and potatoes 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다.와 훌륭하게 어우러집니다. 해외 ONJIUM 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Paradiso di Cacuci in Brunello di Montalcino DOCG, Toscana from 산지오베제그로쏘(Sangiovese grosso). Highlights: 브루넬로디몬탈치노20 1 7 , 20 1 8 ,20 20 한국에는수많은브루넬로가수입되어있습니다. Ideal with Lamb with rosemary or thyme aroma cooked with artichoke and potatoes 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다..",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "익은붉은과실류, 산도, 미네랄이우아함",
        "qEn": "What are the key tasting notes?",
        "aEn": "익은붉은과실류, 산도, 미네랄이우아함"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Lamb with rosemary or thyme aroma cooked with artichoke and potatoes 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다.'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Lamb with rosemary or thyme aroma cooked with artichoke and potatoes 한국에는수많은브루넬로가수입되어있습니다. 상당수가훌륭한와인들이죠. 그럼에도또다른브루넬로를수입하게된 이유는이와인이조금은기존스타일과다르다고생각했기때문입니다. 차이가있다면, 이것이전통방식그대로의 브루넬로라는점입니다. 미국시장에서이지역이유명해지기전, 몬탈치노에서한참떨어진곳까지산지오베제그로소를심기 시작하기전, 그리고공격적인오크사용으로이고귀한품종을변질시키기전, 옛날빈티지들이만들어지던그방식그대로 만들어진와인입니다. 파라디소와이너리는몬탈치노중심의브루넬로디몬탈치노입니다(마을중심광장에서400미터). 마을 북쪽지역, 일마로네토에서불과몇미터떨어진곳에위치해있습니다. 이곳은Montosoli (몬토솔리) 언덕옆카날리키라고 불리는유명한크뤼입니다. 포도나무는점토, 해저모래, 화산암이섞여있는복합적인토양에뿌리내리고있으며, 북쪽지역은 숲으로둘러싸인야생그대로의환경으로, 해발약370미터에서북쪽의건조하고차가운바람의영향을받습니다. 마을의 북쪽에서는브루넬로가더무겁고구조감있는스타일보다는우아한표현으로나타나며, 산지오베제의품격과섬세함이 드러납니다. 이산지오베제의우아함은바롤로를연상시킵니다. 섬세하면서도산지오베제특유의특성들, 그리고숙성을거치며 나타나는가죽과체리같은아로마가함께합니다. 대형오크통에서3년간의숙성은와인의구조를바꾸거나오크향을더하지 않으면서와인이자연스럽게진화할수있도록도와줍니다."
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "파라디소 디 카쿠치(Paradiso di Cacuci) — 몬탈치노 북서쪽 '천국'이라 불리는 언덕에서 빚는 클래식하고 우아한 브루넬로 디 몬탈치노.",
        "qEn": "Tell me about the producer.",
        "aEn": "Paradiso di Cacuci — Classic, graceful Brunello di Montalcino from the revered northwest slopes of Montalcino."
      }
    ]
  },
  {
    "id": "cn_p57",
    "importerId": "cannonau",
    "producerId": "klinec",
    "regionId": "slovenia",
    "category": "red",
    "nameEn": "Askoy II",
    "nameKo": "아스코이 II",
    "vintage": "2009",
    "abv": "15.5%",
    "grapesKo": "몬테풀치아노다브루쪼",
    "grapesEn": "몬테풀치아노다브루쪼",
    "countryKo": "슬로베니아",
    "countryEn": "Slovenia",
    "countryCode": "SI",
    "subregion": "Abruzzo, Maiella",
    "oneLinerKo": "어디에서도찾기힘든유니콘와인이며와인메이커의걸작입니다.",
    "oneLinerEn": "Klinec · Abruzzo, Maiella (2009)",
    "tastingNotesKo": "블루베리, 소나무잎, 매우익은자두, 코코넛우드, 구운아몬드, 브랜디향",
    "tastingNotesEn": "블루베리, 소나무잎, 매우익은자두, 코코넛우드, 구운아몬드, 브랜디향",
    "pairingKo": "풍미 있는 제철 코스 및 치즈",
    "pairingEn": "Seasonal fine dining & aged cheeses",
    "vinificationKo": "자연 발효 및 생산자 전통 양조",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "어디에서도찾기힘든유니콘와인이며와인메이커의걸작입니다. 크리스티아나의모든투지, 꿈, 열정이병안에 담겨있습니다. 1200병만생산되었고, 142병수입되었으며, 다시는생산되지않습니다. 와인명은벨기에인가수 Jacques Brel 자크브렐의유명한보트이야기의오마주입니다. 1960년대 돛단배를타고세계를향해하며 발라드가수들이마약밀수선박들이도착하는Polinesia 폴리네시아섬에도착하여사랑에빠지는모험이야기를 담고있죠. 배의주인들이아니라배자체가걸작인것과같이아스코이와인도오늘날와인을만드는것은와인그",
    "photo": "/media/wines/wine_p57.webp?v=2",
    "restaurants": [],
    "stockStatus": "low_stock",
    "stockQty": 4,
    "staffTalk30sKo": "슬로베니아 브르다 Abruzzo, Maiella의 클리넥(Klinec)가 몬테풀치아노다브루쪼 품종으로 빚은 와인입니다. 잔에서는 블루베리, 소나무잎, 매우익은자두, 코코넛우드, 구운아몬드, 브랜디향 매력이 느껴지며, 풍미 깊은 요리와 훌륭하게 어우러집니다.",
    "staffTalk30sEn": "Crafted by Klinec in Abruzzo, Maiella, Slovenia Brda from 몬테풀치아노다브루쪼. Highlights: 어디에서도찾기힘든유니콘와인이며와인메이커의걸작입니다. Ideal with seasonal gastronomy.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "블루베리, 소나무잎, 매우익은자두, 코코넛우드, 구운아몬드, 브랜디향",
        "qEn": "What are the key tasting notes?",
        "aEn": "블루베리, 소나무잎, 매우익은자두, 코코넛우드, 구운아몬드, 브랜디향"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "슬로베니아 브르다 지역 요리와 조화롭게 어울립니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Pairs naturally with Slovenia Brda cuisine."
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "클리넥(Klinec) — 슬로베니아 브르다 메다나 언덕에서 아카시아·뽕나무·체리 배럴로 빚는 살아있는 오렌지 와인.",
        "qEn": "Tell me about the producer.",
        "aEn": "Klinec — From Medana in Slovenia's Brda hills, crafting soulful skin-contact wines aged in acacia, mulberry, and cherry barrels."
      }
    ]
  },
  {
    "id": "cn_p59",
    "importerId": "cannonau",
    "producerId": "levi_romano",
    "regionId": "piemonte",
    "category": "grappa",
    "nameEn": "Grappa di Arneis",
    "nameKo": "그라빠 아르네이스",
    "vintage": "NV",
    "abv": "42%",
    "grapesKo": "100% 아르네이스 DOCG",
    "grapesEn": "100% 아르네이스 DOCG",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Langhe",
    "oneLinerKo": "1925년설립한Levi Romano 증류소는올해100년이되는해입니다.",
    "oneLinerEn": "Levi Romano · Langhe (NV)",
    "tastingNotesKo": "흰과일, 프레쉬한복숭아, 배, 파인애플, 열대과실, 흰꽃향이아주아로마틱 숙성: 약3개월간배럴숙성후1년간스틸숙성",
    "tastingNotesEn": "흰과일, 프레쉬한복숭아, 배, 파인애플, 열대과실, 흰꽃향이아주아로마틱 숙성: 약3개월간배럴숙성후1년간스틸숙성",
    "pairingKo": "Fruits and fresh cream or just as digestive",
    "pairingEn": "Fruits and fresh cream or just as digestive",
    "vinificationKo": "직화식 구리 증류기 전통 장인 증류",
    "agingKo": "1년간숙성합니다",
    "descriptionKo": "1925년설립한Levi Romano 증류소는올해100년이되는해입니다. 그가직접그린라벨들중에서도대표적인 아르네이스는아르네이스DOCG의포도찌꺼기만으로만들어집니다. 주로Tanaro (타나로) 강왼쪽강둑에위치한 상징적인 생산자들의것을사용하며, 직화증류후뉴트럴오크통에서아주짧은기간거치고, 병입전스테인리스 스틸에서1년간숙성합니다. 로마노레비가살아있을때직접그린라벨인아르네이스는어린아이같은그림과시로 이루어진이라벨은＇아르테셀바티카(Art Selvatica, 야생의예술)＇라고불립니다. 향을맡는순간가득퍼지는 아르네이스그라빠는젊고열대과일의강한아로마부케를지녔습니다. 정말부드러워서목을태우지않고, 편안하게넘어가며기분좋은온기만을남깁니다. 드라이하고살짝쌉쌀하며, 둥글고부드러우며허브의뉘앙스가 서빙: 14°C, 가능하다면브랜디글라스로아로마를충분히감상할수있음",
    "photo": "/media/wines/wine_p59.webp?v=2",
    "restaurants": [
      {
        "name": "VECCHIO RISTORO",
        "location": "Italy, Aosta, Valle d’Aosta"
      },
      {
        "name": "LA BUCA",
        "location": "Italy, Cesenatico, Emilia Romagna"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 15,
    "staffTalk30sKo": "피에몬테 Langhe의 레비 로마노(Levi Romano)가 100% 아르네이스 DOCG 품종으로 빚은 와인입니다. 잔에서는 흰과일, 프레쉬한복숭아, 배, 파인애플, 열대과실, 흰꽃향이아주아로마틱 숙성: 약3개월간배럴숙성후1년간스틸숙성 매력이 느껴지며, Fruits and fresh cream or just as digestive와 훌륭하게 어우러집니다. 해외 VECCHIO RISTORO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Levi Romano in Langhe, Piemonte from 100% 아르네이스 DOCG. Highlights: 1925년설립한Levi Romano 증류소는올해100년이되는해입니다. Ideal with Fruits and fresh cream or just as digestive.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "흰과일, 프레쉬한복숭아, 배, 파인애플, 열대과실, 흰꽃향이아주아로마틱 숙성: 약3개월간배럴숙성후1년간스틸숙성",
        "qEn": "What are the key tasting notes?",
        "aEn": "흰과일, 프레쉬한복숭아, 배, 파인애플, 열대과실, 흰꽃향이아주아로마틱 숙성: 약3개월간배럴숙성후1년간스틸숙성"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Fruits and fresh cream or just as digestive'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Fruits and fresh cream or just as digestive"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레비 로마노(Levi Romano) — 천사의 증류사. 100년 전 방식 그대로 그라빠를 증류하는 살아있는 박물관.",
        "qEn": "Tell me about the producer.",
        "aEn": "Levi Romano — The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago."
      }
    ]
  },
  {
    "id": "cn_p60",
    "importerId": "cannonau",
    "producerId": "levi_romano",
    "regionId": "piemonte",
    "category": "grappa",
    "nameEn": "Grappa di Barolo",
    "nameKo": "그라빠 바롤로",
    "vintage": "NV",
    "abv": "42%",
    "grapesKo": "100% 네비올로 (from Barolo)",
    "grapesEn": "100% 네비올로 (from Barolo)",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Langhe",
    "oneLinerKo": "드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in A.",
    "oneLinerEn": "Levi Romano · Langhe (NV)",
    "tastingNotesKo": "드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in Acacia 220l barrels",
    "tastingNotesEn": "드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in Acacia 220l barrels",
    "pairingKo": "Panettone, Dark chocolate, just as digestive",
    "pairingEn": "Panettone, Dark chocolate, just as digestive",
    "vinificationKo": "직화식 구리 증류기 전통 장인 증류",
    "agingKo": "4년간숙성되며",
    "descriptionKo": "숙성: 4 years in Acacia 220l barrels 매우소량으로생산되는그라빠바롤로는이탈리아에현존하는마지막직화식알렘빅(Alembic) 증류기로 만들어지는유일무이한그라빠입니다. 증류소는기본적으로박물관이나다름없으며, 100년전방식그대로그라빠를 생산하고있습니다. 전통증류방식과긴숙성기간은비할데없이강렬한맛을지닌\"역사적인\" 그라빠를 만들어내며, 그라빠바롤로는가야, 체레토, 브루노자코사, 마스카렐로등바롤로DOCG를생산하는엄선된 네비올로찌꺼기로만들어집니다. 아카시아배럴에서최소4년간숙성되며, 처음에는토바코, 아니스, 아몬드, 이후 초콜릿향이퍼지면서복합적이고따스한지속력있는온기가느껴집니다. 드라이하고균형잡혀있으며, 감초의긴 여운과마지막에나무와스파이스의강렬한맛은더욱깊이가느껴지고, 우아하고섬세한스타일입니다. 영혼과 서빙: 14°C, 가능하다면브랜디글라스로아로마를충분히감상할수있음",
    "photo": "/media/wines/wine_p60.webp?v=2",
    "restaurants": [
      {
        "name": "VECCHIO RISTORO",
        "location": "Italy, Aosta, Valle d’Aosta"
      },
      {
        "name": "LA BUCA",
        "location": "Italy, Cesenatico, Emilia Romagna"
      }
    ],
    "stockStatus": "sold_out",
    "stockQty": 0,
    "staffTalk30sKo": "피에몬테 Langhe의 레비 로마노(Levi Romano)가 100% 네비올로 (from Barolo) 품종으로 빚은 와인입니다. 잔에서는 드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in 매력이 느껴지며, Panettone, Dark chocolate, just as digestive와 훌륭하게 어우러집니다. 해외 VECCHIO RISTORO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Levi Romano in Langhe, Piemonte from 100% 네비올로 (from Barolo). Highlights: 드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in A. Ideal with Panettone, Dark chocolate, just as digestive.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in Acacia 220l barrels",
        "qEn": "What are the key tasting notes?",
        "aEn": "드라이하며, 스파이시함, 초콜릿, 아몬드, 토바코향들이 잘어우러지며지속력이매우길고, 따스함이 느껴짐 숙성: 4 years in Acacia 220l barrels"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Panettone, Dark chocolate, just as digestive'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Panettone, Dark chocolate, just as digestive"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레비 로마노(Levi Romano) — 천사의 증류사. 100년 전 방식 그대로 그라빠를 증류하는 살아있는 박물관.",
        "qEn": "Tell me about the producer.",
        "aEn": "Levi Romano — The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago."
      }
    ]
  },
  {
    "id": "cn_p61",
    "importerId": "cannonau",
    "producerId": "levi_romano",
    "regionId": "piemonte",
    "category": "grappa",
    "nameEn": "Grappa di Moscato",
    "nameKo": "그라빠 모스카토",
    "vintage": "NV",
    "abv": "40%",
    "grapesKo": "100% Moscato DOCG",
    "grapesEn": "100% Moscato DOCG",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Langhe",
    "oneLinerKo": "복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (different.",
    "oneLinerEn": "Levi Romano · Langhe (NV)",
    "tastingNotesKo": "복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (different woods)",
    "tastingNotesEn": "복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (different woods)",
    "pairingKo": "Almond base pastries",
    "pairingEn": "Almond base pastries",
    "vinificationKo": "직화식 구리 증류기 전통 장인 증류",
    "agingKo": "와이너리 셀러 장기 숙성",
    "descriptionKo": "숙성: 6 months in 225L barrels (different woods) 마스터증류사(“Mastro Grappaio”) 파브리지오에따르면, 모스카토그라빠는증류하기가장까다로운그라빠입니다. 좋은 그라빠를만들기위해서는포마체(와인을만들고난후남은포도찌꺼기)의품질과신선도가무엇보다중요합니다. 포마체선별이나화염증류(Fire Distillation: 직접불을사용해가열하는전통적인증류방식) 과정에서작은실수하나가 모든노력을한순간에무너뜨릴수있습니다. 이그라빠에사용되는모든포마체는모스카토DOCG 지역인네이베(Neive), 트레쪼(Trezzo), 트레이소(Treiso) 마을에서만가져옵니다. 향은모스카토품종특유의열대과일향이풍부하게펼쳐지며, 맛은잘익은열대과일의풍미가깊고강렬하게느껴지고, 드라이그라빠임에도불구하고은은한달콤함이감돕니다. 한모금넘긴후에도그향의여운이입안에길게남아, 자연스럽게다음한모금을부르기때문에진정한즐거움을느낄 수있습니다.숙성은225L 배럴에서6개월간진행됩니다. Levi Romano의이그라빠는반드시경험해봐야할이유가 있습니다. 이탈리아장인정신의열정과전통을담고있을뿐만아니라, 시장에출시된여러모스카토그라빠중에서도 가장아이코닉하고독보적입니다. 단순히향이좋은그라빠를넘어, 층층이쌓인복합미와탄탄한구조감이이그라빠를 서빙: 14°C, 가능하다면브랜디글라스로아로마를충분히감상할수있음",
    "photo": "/media/wines/wine_p61.webp?v=2",
    "restaurants": [
      {
        "name": "VECCHIO RISTORO",
        "location": "Italy, Aosta, Valle d’Aosta"
      },
      {
        "name": "LA BUCA",
        "location": "Italy, Cesenatico, Emilia Romagna"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 9,
    "staffTalk30sKo": "피에몬테 Langhe의 레비 로마노(Levi Romano)가 100% Moscato DOCG 품종으로 빚은 와인입니다. 잔에서는 복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (differen 매력이 느껴지며, Almond base pastries와 훌륭하게 어우러집니다. 해외 VECCHIO RISTORO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Levi Romano in Langhe, Piemonte from 100% Moscato DOCG. Highlights: 복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (different. Ideal with Almond base pastries.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (different woods)",
        "qEn": "What are the key tasting notes?",
        "aEn": "복숭아, 흰꽃, 열대과일, 꿀향이은은하게느껴지며고급스러움 숙성: 6 months in 225L barrels (different woods)"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Almond base pastries'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Almond base pastries"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레비 로마노(Levi Romano) — 천사의 증류사. 100년 전 방식 그대로 그라빠를 증류하는 살아있는 박물관.",
        "qEn": "Tell me about the producer.",
        "aEn": "Levi Romano — The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago."
      }
    ]
  },
  {
    "id": "cn_p62",
    "importerId": "cannonau",
    "producerId": "levi_romano",
    "regionId": "piemonte",
    "category": "grappa",
    "nameEn": "Grappa Paglierina",
    "nameKo": "그라빠 파리에리나",
    "vintage": "NV",
    "abv": "45%",
    "grapesKo": "네비올로 (from Barbaresco DOCG), Dolcetto and Barbera",
    "grapesEn": "네비올로 (from Barbaresco DOCG), Dolcetto and Barbera",
    "countryKo": "이탈리아",
    "countryEn": "Italy",
    "countryCode": "IT",
    "subregion": "Langhe",
    "oneLinerKo": "숙성: 4+ years in 700l barrels 포마체는아직즙이풍부하게남아있는신선한상태에서선별되어, 지하구덩이에서압착하고발효시켜아로마와 풍미를최대한끌어냅니다.",
    "oneLinerEn": "Levi Romano · Langhe (NV)",
    "tastingNotesKo": "감초, 약용허브의향들과감싸주는따스한느낌 숙성: 4+ years in 700l barrels",
    "tastingNotesEn": "감초, 약용허브의향들과감싸주는따스한느낌 숙성: 4+ years in 700l barrels",
    "pairingKo": "Herbed cheese, Crostata, Tiramisu’ / Chocolate / a good cigar!",
    "pairingEn": "Herbed cheese, Crostata, Tiramisu’ / Chocolate / a good cigar!",
    "vinificationKo": "직화식 구리 증류기 전통 장인 증류",
    "agingKo": "4년간숙성됩니다",
    "descriptionKo": "숙성: 4+ years in 700l barrels 포마체는아직즙이풍부하게남아있는신선한상태에서선별되어, 지하구덩이에서압착하고발효시켜아로마와 풍미를최대한끌어냅니다. 피에몬테의가장유명한레드포도품종들, 바르바레스코DOCG의네비올로, 돌체토달바, 바르베라달바를블렌딩하여만들어집니다. 이그라빠의깊은풍미와복합적인아로마는오늘날이탈리아에서 극소수의증류소만이유지하고있는희귀한장인증류방식에서비롯됩니다. 구리알렘빅(copper alembic) 바로 아래에직접불꽃을놓는이방식은마스터증류사 (“Mastro Grappaio”)의탁월한기술과경험을요구합니다. 이 까다로운방식이그라빠특유의깊은풍미와개성을만들어냅니다. 증류후700L 목재배럴에서4년간숙성됩니다. 긴숙성은그라빠를부드럽고섬세하게다듬으며, 이탈리아어로파리에리나(Paglierina) 라불리는우아한밀짚색 노란빛을띠게됩니다. 향은잘익은과일, 바닐라, 달콤한스파이스가풍부하고강렬하게펼쳐지고, 맛은벨벳처럼 부드럽고따뜻하며힘이있습니다. 스파이스가자연스럽게녹아들어조화롭고, 길고섬세한피니쉬로마무리됩니다. 다크초콜릿이나좋은시가와함께하기에완벽한그라빠입니다. 이탈리아정통그라빠장인정신의살아있는 서빙: 14°C, 가능하다면브랜디글라스로아로마를충분히감상할수있음",
    "photo": "/media/wines/wine_p62.webp?v=2",
    "restaurants": [
      {
        "name": "VECCHIO RISTORO",
        "location": "Italy, Aosta, Valle d’Aosta"
      },
      {
        "name": "LA BUCA",
        "location": "Italy, Cesenatico, Emilia Romagna"
      }
    ],
    "stockStatus": "in_stock",
    "stockQty": 20,
    "staffTalk30sKo": "피에몬테 Langhe의 레비 로마노(Levi Romano)가 네비올로 (from Barbaresco DOCG), Dolcetto and Barbera 품종으로 빚은 와인입니다. 잔에서는 감초, 약용허브의향들과감싸주는따스한느낌 숙성: 4+ years in 700l barrels 매력이 느껴지며, Herbed cheese, Crostata, Tiramisu’ / Chocolate / a good cigar!와 훌륭하게 어우러집니다. 해외 VECCHIO RISTORO 등 미슐랭 다이닝에서도 서빙됩니다.",
    "staffTalk30sEn": "Crafted by Levi Romano in Langhe, Piemonte from 네비올로 (from Barbaresco DOCG), Dolcetto and Barbera. Highlights: 숙성: 4+ years in 700l barrels 포마체는아직즙이풍부하게남아있는신선한상태에서선별되어, 지하구덩이에서압착하고발효시켜아로마와 풍미를최대한끌어냅니다. Ideal with Herbed cheese, Crostata, Tiramisu’ / Chocolate / a good cigar!.",
    "staffFaq": [
      {
        "qKo": "어떤 맛과 향이 가장 먼저 느껴지나요?",
        "aKo": "감초, 약용허브의향들과감싸주는따스한느낌 숙성: 4+ years in 700l barrels",
        "qEn": "What are the key tasting notes?",
        "aEn": "감초, 약용허브의향들과감싸주는따스한느낌 숙성: 4+ years in 700l barrels"
      },
      {
        "qKo": "어떤 음식과 함께 마시면 좋을까요?",
        "aKo": "수입사 추천 페어링은 'Herbed cheese, Crostata, Tiramisu’ / Chocolate / a good cigar!'입니다.",
        "qEn": "What dishes pair best?",
        "aEn": "Herbed cheese, Crostata, Tiramisu’ / Chocolate / a good cigar!"
      },
      {
        "qKo": "이 생산자는 어떤 곳인가요?",
        "aKo": "레비 로마노(Levi Romano) — 천사의 증류사. 100년 전 방식 그대로 그라빠를 증류하는 살아있는 박물관.",
        "qEn": "Tell me about the producer.",
        "aEn": "Levi Romano — The Angel's Distiller—a living museum distilling artisanal grappa over direct fire as it was a century ago."
      }
    ]
  }
];

export const TOTAL_REFERENCE_RESTAURANTS = 119;

export const INITIAL_VENUE: VenueProfile = {
  id: 'antonios_seoul',
  nameKo: '안토니오스 레스토랑',
  nameEn: "ANTONIO'S",
  cuisineKo: '이탈리안 컨템포러리 다이닝',
  cuisineEn: 'Italian Contemporary Dining',
  locationKo: '서울 한남동',
  tableNo: '1',
  selections: {
    cn_p10: { wineId: 'cn_p10', enabled: true, byGlass: true, byBottle: true, glassPrice: 34000, bottlePrice: 210000, visibleToGuest: true },
    cn_p13: { wineId: 'cn_p13', enabled: true, byGlass: true, byBottle: true, glassPrice: 24000, bottlePrice: 135000, visibleToGuest: true },
    cn_p14: { wineId: 'cn_p14', enabled: true, byGlass: false, byBottle: true, bottlePrice: 158000, visibleToGuest: true },
    cn_p15: { wineId: 'cn_p15', enabled: true, byGlass: false, byBottle: true, bottlePrice: 175000, visibleToGuest: true },
    cn_p16: { wineId: 'cn_p16', enabled: true, byGlass: true, byBottle: true, glassPrice: 21000, bottlePrice: 118000, visibleToGuest: true },
    cn_p18: { wineId: 'cn_p18', enabled: true, byGlass: true, byBottle: true, glassPrice: 22000, bottlePrice: 120000, visibleToGuest: true },
    cn_p20: { wineId: 'cn_p20', enabled: true, byGlass: false, byBottle: true, bottlePrice: 165000, visibleToGuest: true },
    cn_p21: { wineId: 'cn_p21', enabled: true, byGlass: true, byBottle: true, glassPrice: 24000, bottlePrice: 138000, visibleToGuest: true },
    cn_p22: { wineId: 'cn_p22', enabled: true, byGlass: false, byBottle: true, bottlePrice: 168000, visibleToGuest: true },
    cn_p23: { wineId: 'cn_p23', enabled: true, byGlass: true, byBottle: true, glassPrice: 19000, bottlePrice: 98000, visibleToGuest: true },
    cn_p24: { wineId: 'cn_p24', enabled: true, byGlass: false, byBottle: true, bottlePrice: 155000, visibleToGuest: true },
    cn_p25: { wineId: 'cn_p25', enabled: true, byGlass: true, byBottle: true, glassPrice: 18000, bottlePrice: 92000, visibleToGuest: true },
    cn_p29: { wineId: 'cn_p29', enabled: true, byGlass: false, byBottle: true, bottlePrice: 148000, visibleToGuest: true },
    cn_p30: { wineId: 'cn_p30', enabled: true, byGlass: true, byBottle: true, glassPrice: 25000, bottlePrice: 148000, visibleToGuest: true },
    cn_p31: { wineId: 'cn_p31', enabled: true, byGlass: false, byBottle: true, bottlePrice: 152000, visibleToGuest: true },
    cn_p33: { wineId: 'cn_p33', enabled: true, byGlass: false, byBottle: true, bottlePrice: 162000, visibleToGuest: true },
    cn_p34: { wineId: 'cn_p34', enabled: true, byGlass: false, byBottle: true, bottlePrice: 168000, visibleToGuest: true },
    cn_p36: { wineId: 'cn_p36', enabled: true, byGlass: false, byBottle: true, bottlePrice: 145000, visibleToGuest: true },
    cn_p39: { wineId: 'cn_p39', enabled: true, byGlass: false, byBottle: true, bottlePrice: 178000, visibleToGuest: true },
    cn_p40: { wineId: 'cn_p40', enabled: true, byGlass: false, byBottle: true, bottlePrice: 172000, visibleToGuest: true },
    cn_p45: { wineId: 'cn_p45', enabled: true, byGlass: false, byBottle: true, bottlePrice: 175000, visibleToGuest: true },
    cn_p46: { wineId: 'cn_p46', enabled: true, byGlass: false, byBottle: true, bottlePrice: 182000, visibleToGuest: true },
    cn_p47: { wineId: 'cn_p47', enabled: true, byGlass: false, byBottle: true, bottlePrice: 215000, visibleToGuest: true },
    cn_p49: { wineId: 'cn_p49', enabled: true, byGlass: false, byBottle: true, bottlePrice: 195000, visibleToGuest: true },
    cn_p51: { wineId: 'cn_p51', enabled: true, byGlass: false, byBottle: true, bottlePrice: 198000, visibleToGuest: true },
    cn_p52: { wineId: 'cn_p52', enabled: true, byGlass: false, byBottle: true, bottlePrice: 265000, visibleToGuest: true },
    cn_p53: { wineId: 'cn_p53', enabled: true, byGlass: true, byBottle: true, glassPrice: 26000, bottlePrice: 158000, visibleToGuest: true },
    cn_p55: { wineId: 'cn_p55', enabled: true, byGlass: false, byBottle: true, bottlePrice: 142000, visibleToGuest: true },
    cn_p56: { wineId: 'cn_p56', enabled: true, byGlass: false, byBottle: true, bottlePrice: 245000, visibleToGuest: true },
    cn_p60: { wineId: 'cn_p60', enabled: true, byGlass: true, byBottle: true, glassPrice: 28000, bottlePrice: 290000, visibleToGuest: true },
    cn_p61: { wineId: 'cn_p61', enabled: true, byGlass: true, byBottle: true, glassPrice: 24000, bottlePrice: 250000, visibleToGuest: true },
  },
};

export const INITIAL_SHIPMENTS: ShipmentRecord[] = [
  { id: 'sh_1', date: '2026.12.02', venueName: '안토니오스 레스토랑', wineId: 'cn_p13', wineName: '48 Mesi 2017', qty: 12, type: 'outbound', note: '연말 페어링 리스트 재주문' },
  { id: 'sh_2', date: '2026.12.01', venueName: '피오또 (부산)', wineId: 'cn_p20', wineName: 'Sacrisassi Bianco 2023', qty: 6, type: 'outbound', note: '화이트 코스 정규 출고' },
  { id: 'sh_3', date: '2026.11.29', venueName: '비노 (서울)', wineId: 'cn_p51', wineName: 'Schiopettino 2020', qty: 6, type: 'outbound', note: '시그니처 레드 리스팅' },
  { id: 'sh_4', date: '2026.11.27', venueName: '안토니오스 레스토랑', wineId: 'cn_p60', wineName: 'Grappa di Barolo', qty: 3, type: 'outbound', note: '디제스티프 카트 입고' },
  { id: 'sh_5', date: '2026.11.25', venueName: '칸노나우 냉장 컨테이너 #26-11', wineId: 'cn_p24', wineName: 'Rincrocca Riserva 2023', qty: 36, type: 'inbound', note: '마르케 직수입 냉장 입고' },
];
