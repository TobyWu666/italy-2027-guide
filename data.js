// Structured content from 義大利10日行程攻略.pdf (32 pages)
// Refined following unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
window.ITALY_GUIDE_DATA = {
  meta: {
    period: "2027.01.30 – 02.08",
    tourName: "東南旅遊「喜羊迎春」團",
    title: "義大利 10 日行程攻略",
    lead: "1/30 深夜自桃園直飛羅馬，2/8 清晨返抵桃園。整理十日動線、二月氣溫穿搭、防扒與退稅規定、景點拍攝位置與伴手禮選購筆記。",
    outboundFlight: "去程 CI75 · 1/30 23:25 桃園 → 1/31 07:05 羅馬",
    inboundFlight: "回程 CI76 · 2/7 10:25 羅馬 → 2/8 05:35 桃園",
    heroImage: "assets/images/spots/01-civita.jpg",
    heroCaption: "白露里治奧（Civita di Bagnoregio），1/31 首站造訪的凝灰岩山城",
    pdfUrl: "assets/pdf/italy-2027-guide.pdf",
    pdfFilename: "義大利10日行程攻略_2027.pdf",
    eurRate: 36
  },

  overviewTimeline: [
    { date: "01/30", dow: "六", icon: "plane", mode: "flight", summary: "桃園出發，深夜直飛羅馬（CI75 23:25）", dayId: "day-0130", cityKey: "rome" },
    { date: "01/31", dow: "日", icon: "bus", mode: "bus", summary: "抵達羅馬 · 白露里治奧天空之城 · 住比薩", dayId: "day-0131", cityKey: "civita" },
    { date: "02/01", dow: "一", icon: "train", mode: "bus", summary: "比薩斜塔 · 五漁村沿海火車 · 住米蘭", dayId: "day-0201", cityKey: "cinqueterre" },
    { date: "02/02", dow: "二", icon: "rail", mode: "rail", summary: "米蘭大教堂入內與登頂 · 高鐵往威尼斯", dayId: "day-0202", cityKey: "milan" },
    { date: "02/03", dow: "三", icon: "ship", mode: "boat", summary: "威尼斯本島 · 聖馬可廣場 · 貢多拉遊船", dayId: "day-0203", cityKey: "venice" },
    { date: "02/04", dow: "四", icon: "rail", mode: "rail", summary: "高鐵往佛羅倫斯 · 百花大教堂 · 老橋", dayId: "day-0204", cityKey: "florence" },
    { date: "02/05", dow: "五", icon: "bus", mode: "bus", summary: "西恩納田野廣場與大教堂 · 南下住羅馬", dayId: "day-0205", cityKey: "siena" },
    { date: "02/06", dow: "六", icon: "footprints", mode: "walk", summary: "梵蒂岡聖彼得大教堂 · 競技場 · 許願池", dayId: "day-0206", cityKey: "vatican" },
    { date: "02/07", dow: "日", icon: "plane", mode: "flight", summary: "羅馬機場退稅 · 搭機返台（CI76 10:25）", dayId: "day-0207", cityKey: "rome" },
    { date: "02/08", dow: "一", icon: "home", mode: "flight", summary: "清晨 05:35 抵達桃園，銜接春節連假", dayId: "day-0207", cityKey: "rome" }
  ],

  mapStops: [
    { key: "milan", name: "米蘭", dates: "02/02", x: 72.3, y: 61.1, dx: 0, dy: -19, anchor: "middle", dayId: "day-0202", note: "大教堂入內與登頂 · 艾曼紐二世拱廊" },
    { key: "venice", name: "威尼斯", dates: "02/03", x: 214.3, y: 62.6, dx: 12, dy: -2, anchor: "start", dayId: "day-0203", note: "聖馬可廣場 · 嘆息橋 · 貢多拉（適逢嘉年華）" },
    { key: "cinqueterre", name: "五漁村", dates: "02/01", x: 96.8, y: 147.9, dx: -12, dy: -4, anchor: "end", dayId: "day-0201", note: "沿海小火車串連懸崖村落" },
    { key: "pisa", name: "比薩", dates: "02/01", x: 127.4, y: 172.1, dx: -12, dy: 4, anchor: "end", dayId: "day-0201", note: "奇蹟廣場 · 比薩斜塔" },
    { key: "florence", name: "佛羅倫斯", dates: "02/04", x: 166.2, y: 169.2, dx: 12, dy: -4, anchor: "start", dayId: "day-0204", note: "聖母百花大教堂 · 領主廣場 · 老橋" },
    { key: "siena", name: "西恩納", dates: "02/05", x: 169.6, y: 197.4, dx: 12, dy: 4, anchor: "start", dayId: "day-0205", note: "紅磚舊城 · 貝殼形田野廣場" },
    { key: "civita", name: "天空之城", dates: "01/31", x: 205.2, y: 240.3, dx: -12, dy: 2, anchor: "end", dayId: "day-0131", note: "白露里治奧 · 300 公尺長橋進城" },
    { key: "rome", name: "羅馬・梵蒂岡", dates: "01/31・02/06", x: 222.6, y: 284.8, dx: 12, dy: 3, anchor: "start", dayId: "day-0206", note: "聖彼得大教堂 · 競技場 · 許願池 · 西班牙階梯" }
  ],

  temperatures: [
    { city: "米蘭", dates: "02/01 – 02/02", low: 0, high: 9, tip: "屋頂風勢強勁、早晚接近 0°C，羽絨外套、毛帽與手套必備。" },
    { city: "威尼斯", dates: "02/02 – 02/04", low: 1, high: 9, tip: "貢多拉水面體感比岸上更冷；冬季偶遇漲潮積水，建議穿防水鞋。" },
    { city: "比薩・五漁村", dates: "01/31 – 02/01", low: 3, high: 13, tip: "海風大且村內石階多，防風外套與止滑步行鞋比穿搭更重要。" },
    { city: "佛羅倫斯・西恩納", dates: "02/04 – 02/05", low: 3, high: 13, tip: "舊城全程步行與上下坡，日夜溫差大，洋蔥式穿法最方便。" },
    { city: "羅馬", dates: "01/31・02/05 – 02/07", low: 3, high: 14, tip: "清晨落地僅約 3°C；約 17:30 天黑（1/31 日落 17:24，2/6 為 17:32），下午很快進入夜景。" }
  ],

  busDistances: [
    { date: "01/31", route: "羅馬 → 天空之城", km: 125, long: false },
    { date: "01/31", route: "天空之城 → 比薩", km: 263, long: true },
    { date: "02/01", route: "比薩 → 拉斯佩齊亞", km: 80, long: false },
    { date: "02/01", route: "五漁村 → 米蘭", km: 274, long: true },
    { date: "02/05", route: "佛羅倫斯 → 西恩納", km: 87, long: false },
    { date: "02/05", route: "西恩納 → 羅馬", km: 234, long: true }
  ],

  moneyStats: [
    { label: "導遊與司機小費", figure: "€120", eur: 120, compare: "全程合計 · 約 NT$4,320", warn: false },
    { label: "同店退稅門檻", figure: "€70.01", eur: 70.01, compare: "約 NT$2,520 · 結帳出示護照", warn: false },
    { label: "許願池池邊門票", figure: "€2", eur: 2, compare: "約 NT$72 · 現場僅收感應卡", warn: false },
    { label: "付費公廁／濃縮咖啡", figure: "€1", eur: 1, compare: "約 NT$36 · 隨身預留硬幣", warn: false },
    { label: "西班牙階梯禁坐罰款", figure: "€250", eur: 250, compare: "約 NT$9,000 · 2019 年起嚴格取締", warn: true },
    { label: "威尼斯坐地飲食罰款", figure: "€100–200", eur: 150, compare: "餵鴿子另罰 €25–500", warn: true }
  ],

  prepCards: [
    {
      title: "時差與電源",
      warn: false,
      body: "義大利比台灣<strong>慢 7 小時</strong>。電壓 230V，插座為圓形雙孔或三孔一排；手機與筆電充電器多可直接插用，只需攜帶<strong>歐規雙圓孔轉接頭</strong>。"
    },
    {
      title: "刷卡與零錢",
      warn: false,
      body: "多數店家皆可感應刷卡。身上備妥數枚 <strong>1 歐元硬幣</strong>供付費公廁投幣；亦可進咖啡吧站著點一杯約 €1 的濃縮咖啡，順道借用洗手間。"
    },
    {
      title: "防扒與街頭騙局",
      warn: true,
      body: "隨身包<strong>背在胸前並護住拉鍊</strong>，手機繫掛繩。遇到硬綁幸運繩（開口索討 €20–50）或古羅馬戰士服拉合照直接拒絕走開；若遭人潑髒衣物或面前掉東西，先護緊隨身包；要求查護照的「便衣警察」切勿理會。"
    },
    {
      title: "天候與罷工退費標準",
      warn: false,
      body: "依旅行社行程頁規定：五漁村火車停駛每人退 <strong>€10</strong>；米蘭大教堂屋頂關閉改訪布雷拉美術館或退 <strong>€20</strong>；威尼斯貢多拉因天候停開每人退 <strong>€15</strong>。"
    },
    {
      title: "自由活動安排",
      warn: false,
      body: "行程表未排固定自由時段，十天皆有既定路線且<strong>無自費行程</strong>。各站實際空檔由領隊依當日車況調配；下方每日攻略已整理「空檔去處」供現場順遊。"
    }
  ],

  checklist: [
    { id: "plug", text: "歐規雙圓孔轉接頭（230V）" },
    { id: "coins", text: "1 歐元硬幣數枚與感應式信用卡" },
    { id: "antitheft", text: "前背隨身小包與手機掛繩（大教堂安檢禁背大包）" },
    { id: "flight", text: "頸枕、眼罩、薄外套放隨身；厚外套勿全放託運（羅馬清晨約 3°C）" },
    { id: "warmth", text: "羽絨外套、圍巾、手套、毛帽（米蘭屋頂與威尼斯水面風強）" },
    { id: "shoes", text: "防水止滑步行鞋（石板坡道、大理石斜屋頂、威尼斯漲潮）" },
    { id: "passport", text: "護照隨身收妥（單店滿 €70.01 開立退稅單須出示）" }
  ],

  days: [
    {
      id: "day-0130",
      part: "第一段 · 01/30 – 01/31 · 出發、天空之城、比薩",
      date: "01/30（六）",
      shortLabel: "01/30 出發",
      mode: "flight",
      title: "桃園出發，深夜直飛羅馬",
      metaTags: ["CI75 23:25 起飛", "航程 14 小時 40 分"],
      paragraphs: [
        "中華航空 <strong>CI75 晚間 23:25 起飛</strong>。依團體規定起飛前 3 小時集合，須於 <strong>20:25 前抵達桃園機場</strong>。航程 14 小時 40 分，隔日清晨 07:05 降落羅馬達文西機場。"
      ],
      callouts: [
        {
          label: "上機前準備",
          warn: false,
          body: "落地當天未排飯店休息，下機後直接搭車北上。建議在機上盡量補眠，頸枕、眼罩與薄外套放隨身袋；羅馬清晨約 <strong>3°C</strong>，厚外套請留一件在手提行李。"
        }
      ]
    },
    {
      id: "day-0131",
      part: "第一段",
      date: "01/31（日）",
      shortLabel: "01/31 天空之城",
      mode: "bus",
      title: "白露里治奧天空之城",
      links: [
        { label: "官方網站", url: "https://www.italia.it/en/lazio/viterbo/civita-di-bagnoregio" },
        { label: "聖瑪利亞門", url: "https://www.google.com/maps/search/?api=1&query=Porta+Santa+Maria%2C+Civita+di+Bagnoregio" },
        { label: "聖多納托教堂", url: "https://www.google.com/maps/search/?api=1&query=Chiesa+di+San+Donato%2C+Civita+di+Bagnoregio" }
      ],
      images: [
        { src: "assets/images/spots/01-civita.jpg", caption: "白露里治奧（Civita di Bagnoregio）與 300 公尺長橋" }
      ],
      transport: "遊覽車 · 羅馬往北 125 公里（含接駁小巴與入城門票）；午後北上 263 公里至比薩",
      paragraphs: [
        "白露里治奧由伊特拉斯坎人於兩千五百多年前建在凝灰岩台地上。1695 年地震震斷相連山脊，周圍黏土谷地長年受雨水侵蝕而日漸孤立，被稱為<strong>「垂死之城」</strong>。常住居民僅十餘人，起霧時整座山城宛如浮於半空。",
        "進城唯一通道為 1965 年完工、長約 <strong>300 公尺的步行橋</strong>，前段平緩，末段陡坡直上<strong>聖瑪利亞門</strong>。城內石板小巷環繞主廣場上的<strong>聖多納托教堂</strong>，邊走邊拍約一小時可走完。"
      ],
      callouts: [
        {
          label: "拍攝位置",
          warn: false,
          body: "全景在<strong>橋頭觀景台</strong>拍，可將長橋與山城完整收進畫面；進城後可由屋舍間缺口俯拍灰白色侵蝕谷地。將手機倒拿、鏡頭朝下微仰拍，山城視覺上更顯高聳。"
        },
        {
          label: "注意事項",
          warn: true,
          body: "長橋末段坡度陡、山頭風勢強，請穿好走的鞋並備妥防風帽與外套。冬季屬淡季，部分小店休息、巷弄安靜屬正常現象。"
        },
        {
          label: "旅人筆記",
          warn: false,
          body: "跟團遊記提到鎮上咖啡與義式冰淇淋價格平實；紀念品明信片多半套過濃重濾鏡，現場色調偏樸實岩灰，微霧天氣最有雲端古城的氣氛。"
        }
      ],
      meals: "午餐：古城風味餐",
      hotelNote: "比薩四星飯店（三選一，皆距斜塔舊城有段車程，出發前由旅行社確認）",
      hotels: [
        {
          name: "Hotel San Ranieri",
          tier: "四星飯店",
          image: "assets/images/hotels/pisa-san-ranieri.jpg",
          url: "https://www.google.com/maps/search/?api=1&query=Hotel+San+Ranieri%2C+Via+Filippo+Mazzei+2%2C+Pisa",
          desc: "比薩東側 Cisanello 區，距斜塔約 6 公里、車程約 8 分鐘。"
        },
        {
          name: "AC Hotel Pisa by Marriott",
          tier: "四星飯店",
          image: "assets/images/hotels/pisa-ac-hotel.jpg",
          url: "https://www.marriott.com/en-us/hotels/psaps-ac-hotel-pisa/overview/",
          desc: "位於 Cisanello 商業區，距比薩舊城不到 3 公里。"
        },
        {
          name: "TH Tirrenia Green Park",
          tier: "四星飯店",
          image: "assets/images/hotels/pisa-th-tirrenia.jpg",
          url: "https://www.google.com/maps/search/?api=1&query=TH+Tirrenia+Green+Park+Resort%2C+Tirrenia",
          desc: "位於海濱 Calambrone，距斜塔約 22 公里，步行 5 分鐘至海灘。"
        }
      ]
    },
    {
      id: "day-0201",
      part: "第二段 · 02/01 – 02/02 · 比薩、五漁村、米蘭大教堂",
      date: "02/01（一）",
      shortLabel: "02/01 比薩・五漁村",
      mode: "bus",
      title: "比薩斜塔與五漁村海岸",
      links: [
        { label: "奇蹟廣場官網", url: "https://www.opapisa.it/en/" },
        { label: "五漁村火車時刻", url: "https://www.trenitalia.com/en/services/travel-around-5-terre.html" },
        { label: "馬納羅拉", url: "https://www.google.com/maps/search/?api=1&query=Manarola" },
        { label: "里奧馬焦雷", url: "https://www.google.com/maps/search/?api=1&query=Riomaggiore" },
        { label: "韋爾納扎", url: "https://www.google.com/maps/search/?api=1&query=Vernazza" }
      ],
      images: [
        { src: "assets/images/spots/02-pisa.jpg", caption: "比薩奇蹟廣場與鐘樓斜塔" },
        { src: "assets/images/spots/03-cinque-terre.jpg", caption: "五漁村馬納羅拉（Manarola）海岸岩壁屋舍" }
      ],
      transport: "遊覽車 · 比薩北上 80 公里至拉斯佩齊亞轉乘區間火車；傍晚北上 274 公里至米蘭",
      paragraphs: [
        "<strong>比薩斜塔</strong>為大教堂鐘樓，1173 年動工後因地基僅深 3 公尺且土層鬆軟而傾斜，歷時近兩百年完工；整修穩定後傾角約 <strong>3.97 度</strong>、高約 56 公尺。<strong>奇蹟廣場</strong>草坪上並列大教堂、斜塔、洗禮堂與墓園四座白大理石建築。本站為<strong>外部拍照，不登塔亦不入教堂</strong>。",
        "<strong>五漁村</strong>由北至南為蒙特羅索（唯一沙灘）、韋爾納扎（海港與古堡）、科爾尼利亞（山城，距車站 382 階）、馬納羅拉（70 公尺海岩上的經典視角）與里奧馬焦雷（南端小碼頭）。各村實際停留站點依領隊當日火車班次安排。"
      ],
      callouts: [
        {
          label: "拍攝位置",
          warn: false,
          body: "比薩借位照在草坪邊緣拍，掌鏡者蹲低仰拍較易對齊手掌與塔身；四座建築同框須退至洗禮堂外側。馬納羅拉明信片角度須沿村北步道往上走到觀景台；搭火車往北時<strong>海面在左側，可選左排座位</strong>。"
        },
        {
          label: "注意事項",
          warn: true,
          body: "冬季（11 月至 3 月中）五漁村停開渡輪，村落間僅靠火車往返，每小時約 1–2 班且靠站時間短，上下車務必緊隨領隊。廣場上遇推銷手環或自拍棒請直接離開。"
        },
        {
          label: "旅人筆記",
          warn: false,
          body: "五漁村官方旅遊頁指出 2 月晴天率通常高於 12、1 月，山坡正值含羞草花期。當地居民仰賴火車通勤故班次照常，每村冬季至少仍有一家餐館與咖啡吧營業。"
        }
      ],
      meals: "午餐：中式七菜一湯",
      hotelNote: "米蘭馬爾彭薩機場四星飯店（二選一，距市區約 40 公里）",
      hotels: [
        {
          name: "Novotel Milano Malpensa Airport",
          tier: "四星飯店",
          image: "assets/images/hotels/milan-novotel.jpg",
          url: "https://all.accor.com/hotel/3458/index.en.shtml",
          desc: "位於 Cardano al Campo，距機場約 7–10 公里。"
        },
        {
          name: "Crowne Plaza Milan Malpensa Airport",
          tier: "四星飯店",
          image: "assets/images/hotels/milan-crowne-plaza.jpg",
          url: "https://www.ihg.com/crowneplaza/hotels/us/en/somma-lombardo/milma/hoteldetail",
          desc: "位於 Somma Lombardo，緊鄰機場航廈。"
        }
      ]
    },
    {
      id: "day-0202",
      part: "第二段",
      date: "02/02（二）",
      shortLabel: "02/02 米蘭登頂",
      mode: "rail",
      title: "米蘭大教堂登頂，午後高鐵往威尼斯",
      links: [
        { label: "大教堂官網", url: "https://ticket.duomomilano.it/en/biglietti-2/" },
        { label: "艾曼紐二世拱廊", url: "https://www.google.com/maps/search/?api=1&query=Galleria+Vittorio+Emanuele+II%2C+Milano" }
      ],
      images: [
        { src: "assets/images/spots/04-milan-duomo.jpg", caption: "米蘭大教堂（Duomo di Milano）坎多利亞大理石立面" }
      ],
      transport: "高速鐵路 · 午後由米蘭搭乘高鐵前往威尼斯梅斯特雷（連住兩晚）",
      paragraphs: [
        "米蘭大教堂為義大利境內最大教堂，可容納約 4 萬人，自 1386 年動工至 1965 年最後一扇銅門落成歷時近六百年。團費含<strong>入內參觀與屋頂登頂</strong>：殿內可看彩繪玻璃窗、三色大理石拼花地面、入口銅製子午線，以及身披自身人皮的<strong>聖巴多羅買雕像</strong>。",
        "屋頂共有 <strong>135 座尖塔</strong>，最高尖塔（108.5 公尺）頂端立有金色聖母像，晴天可遠眺阿爾卑斯山脈。一旁為<strong>艾曼紐二世拱廊</strong>，地面公牛馬賽克傳說以腳跟踩轉一圈可招來好運。"
      ],
      callouts: [
        {
          label: "安檢與穿著規定",
          warn: true,
          body: "入教堂須過安檢，禁穿無袖、短褲與短裙，禁帶大件行李、腳架與尖銳物。屋頂為大理石斜面，雨天濕滑請穿<strong>止滑鞋</strong>；米蘭 2 月低溫約 0°C 且屋頂風強，手套與毛帽必備。"
        },
        {
          label: "拍攝位置與動線",
          warn: false,
          body: "屋頂動線為<strong>單向通行</strong>且有警衛看守，無法折返，遇到喜歡的角度請直接拍；拍正面全貌須退至大教堂廣場另一端。"
        },
        {
          label: "空檔去處",
          warn: false,
          body: "教堂旁的 <strong>La Rinascente 文藝復興百貨</strong>頂樓設有設計選物與食品專區，挑選伴手禮比廣場攤販可靠。"
        }
      ],
      meals: "午餐：海鮮燉飯配地中海鹽焗鮮魚 ｜ 晚餐：中式七菜一湯",
      hotelNote: "威尼斯梅斯特雷（Mestre）四星飯店（二選一，連住兩晚）",
      hotels: [
        {
          name: "Four Points by Sheraton Venice Mestre",
          tier: "四星飯店",
          image: "assets/images/hotels/venice-four-points.jpg",
          url: "https://www.marriott.com/en-us/hotels/vcevm-four-points-venice-mestre/overview/",
          desc: "梅斯特雷商業區，鄰近 Mestre Ospedale 火車站。"
        },
        {
          name: "Novotel Venezia Mestre Castellana",
          tier: "四星飯店",
          image: "assets/images/hotels/venice-novotel.jpg",
          url: "https://all.accor.com/hotel/3307/index.en.shtml",
          desc: "距威尼斯本島約 7 公里，門口 100 公尺即有公車站牌。"
        }
      ]
    },
    {
      id: "day-0203",
      part: "第三段 · 02/03 – 02/04 · 威尼斯、佛羅倫斯",
      date: "02/03（三）",
      shortLabel: "02/03 威尼斯",
      mode: "boat",
      title: "威尼斯本島與貢多拉遊船",
      links: [
        { label: "聖馬可廣場", url: "https://www.google.com/maps/search/?api=1&query=Piazza+San+Marco%2C+Venezia" },
        { label: "聖馬可大教堂官網", url: "https://www.basilicasanmarco.it/en/" },
        { label: "總督宮官網", url: "https://palazzoducale.visitmuve.it/en/visitor-information/" },
        { label: "嘆息橋", url: "https://www.google.com/maps/search/?api=1&query=Ponte+dei+Sospiri%2C+Venezia" }
      ],
      images: [
        { src: "assets/images/spots/05-venice-gondola.jpg", caption: "威尼斯水巷與傳統黑色貢多拉" }
      ],
      transport: "交通船與步行 · 由梅斯特雷搭船進出威尼斯本島，全天島上漫步",
      paragraphs: [
        "<strong>聖馬可廣場</strong>東側的<strong>聖馬可大教堂</strong>以金底馬賽克聞名，正門陽台四匹青銅馬為複製品（真品藏於館內）；相鄰粉白紋理建築為昔日共和國政府與法院所在的<strong>總督宮</strong>，後方白色石灰岩封閉小橋即為連接新監獄的<strong>嘆息橋</strong>。",
        "隨後搭乘<strong>貢多拉</strong>（每艘 4–5 人，航程約 25–30 分鐘）：船身長約 11 公尺，依 17 世紀禁奢令統一漆成黑色，船體採左右不對稱設計以便船夫單側操槳直行。"
      ],
      callouts: [
        {
          label: "2027 威尼斯嘉年華與漲潮",
          warn: false,
          body: "2027 嘉年華預定於 <strong>1/23 – 2/9</strong> 舉行，2/3 正逢活動期間，廣場常見面具與古裝扮相，人潮亦較平日密集。冬季屬漲潮季，聖馬可廣場地勢低窪，穿防水鞋較穩妥。"
        },
        {
          label: "市政府罰款規定",
          warn: true,
          body: "<strong>坐在地面或橋階飲食罰 €100–200</strong>、餵鴿子罰 €25–500、橋上掛鎖罰 €100、向無照攤販購物罰 €200。（2027 入城費報導自 3/26 起徵，2/3 免收。）"
        },
        {
          label: "拍攝位置與空檔去處",
          warn: false,
          body: "嘆息橋須站上海邊<strong>稻草橋（Ponte della Paglia）</strong>往內拍；貢多拉進入安靜小運河時抬頭仰拍老牆與石橋最有層次。空檔可於聖馬可廣場百年咖啡館外聆聽現場演奏。"
        }
      ],
      meals: "午餐：窯烤披薩配飲料 ｜ 晚餐：墨魚麵與酥炸海鮮四道式套餐（續住梅斯特雷）"
    },
    {
      id: "day-0204",
      part: "第三段",
      date: "02/04（四）",
      shortLabel: "02/04 佛羅倫斯",
      mode: "rail",
      title: "佛羅倫斯文藝復興舊城",
      links: [
        { label: "主教座堂廣場", url: "https://www.google.com/maps/search/?api=1&query=Piazza+del+Duomo%2C+Firenze" },
        { label: "百花大教堂官網", url: "https://duomo.firenze.it/it/visita/organizza-la-tua-visita" },
        { label: "領主廣場", url: "https://www.google.com/maps/search/?api=1&query=Piazza+della+Signoria%2C+Firenze" },
        { label: "老橋", url: "https://www.google.com/maps/search/?api=1&query=Ponte+Vecchio%2C+Firenze" },
        { label: "但丁之家官網", url: "https://www.italia.it/it/toscana/firenze/casa-museo-di-dante" }
      ],
      images: [
        { src: "assets/images/spots/06-florence-duomo.jpg", caption: "佛羅倫斯聖母百花大教堂與布魯內萊斯基圓頂" }
      ],
      transport: "高速鐵路與步行 · 搭乘高鐵南下佛羅倫斯，舊城區全程步行",
      paragraphs: [
        "<strong>聖母百花大教堂</strong>外牆以白、綠、紅三色大理石鑲嵌，1436 年完工的紅磚圓頂至今仍是世界最大磚石圓頂（外部解說）；正對面八角形<strong>洗禮堂</strong>東門即為吉貝爾蒂耗時 27 年鑄造的鍍金青銅浮雕<strong>「天堂之門」</strong>。",
        "<strong>領主廣場</strong>舊宮前立有大衛像複製品，一旁<strong>傭兵涼廊</strong>免費展示《帕修斯》與《劫掠薩賓婦女》等文藝復興雕塑真跡；續行至二戰唯一倖存、金飾店林立的<strong>老橋</strong>與<strong>但丁之家</strong>。"
      ],
      callouts: [
        {
          label: "拍攝位置",
          warn: false,
          body: "老橋全貌須走至相鄰的<strong>聖三一橋</strong>側拍，傍晚光線最佳；但丁之家入口地面石板嵌有一塊隱密的<strong>但丁側臉浮雕</strong>，記得低頭尋找。"
        },
        {
          label: "街頭飲食禁令與飲水機",
          warn: true,
          body: "烏菲茲美術館周邊部分街巷於 <strong>12:00–15:00、18:00–22:00 禁止邊走邊吃</strong>。領主廣場角落設有免費飲水機，可裝生飲水與氣泡水。"
        },
        {
          label: "空檔去處",
          warn: false,
          body: "舊城冬季點心推薦<strong>牛肚包</strong>（約 €6）與百年名店 Caffè Gilli 濃熱巧克力（站吧台比入座便宜）。<strong>SMN 修道院藥局本店</strong>（Via della Scala 16，09:30–20:00）鄰近車站，住 Leonardo da Vinci 飯店晚間亦可步行前往。"
        }
      ],
      meals: "午餐：托斯卡尼丁骨牛排配紅酒 ｜ 晚餐：中式七菜一湯",
      hotelNote: "佛羅倫斯住宿（二選一）",
      hotels: [
        {
          name: "Hotel Leonardo da Vinci",
          tier: "四星飯店",
          image: "assets/images/hotels/florence-leonardo.jpg",
          url: "https://www.google.com/maps/search/?api=1&query=Hotel+Leonardo+da+Vinci%2C+Via+Guido+Monaco+12%2C+Firenze",
          desc: "近聖母新堂車站（步行 7 分鐘），走進領主廣場約 19 分鐘。"
        },
        {
          name: "INH Firenze",
          tier: "待旅行社確認",
          url: "https://www.google.com/maps/search/?api=1&query=Firenze+Hotel",
          desc: "行程頁暫列名稱，實際入住四星飯店名稱與位置依行前說明書為準。"
        }
      ]
    },
    {
      id: "day-0205",
      part: "第四段 · 02/05 – 02/08 · 西恩納、羅馬與梵蒂岡、回程",
      date: "02/05（五）",
      shortLabel: "02/05 西恩納",
      mode: "bus",
      title: "西恩納紅磚山城，午後南下羅馬",
      links: [
        { label: "田野廣場", url: "https://www.google.com/maps/search/?api=1&query=Piazza+del+Campo%2C+Siena" },
        { label: "曼吉亞塔樓", url: "https://www.google.com/maps/search/?api=1&query=Torre+del+Mangia%2C+Siena" },
        { label: "西恩納大教堂官網", url: "https://operaduomo.siena.it/en/visiting/" }
      ],
      images: [
        { src: "assets/images/spots/07-siena-campo.jpg", caption: "西恩納貝殼形「田野廣場」與 102 公尺曼吉亞塔樓" }
      ],
      transport: "遊覽車 · 佛羅倫斯往南 87 公里至西恩納（山腳下車步行上坡）；午後南下 234 公里至羅馬",
      paragraphs: [
        "西恩納完整保留中世紀紅磚街巷格局。核心<strong>田野廣場</strong>呈貝殼扇形緩坡，白石條劃分 9 區紀念昔日「九人議會」，夏季傳統賽馬節（Palio）即沿廣場外圍奔馳。",
        "廣場高處為<strong>歡樂噴泉</strong>，低處市政廳旁聳立 102 公尺高的<strong>曼吉亞塔樓</strong>；步行數分鐘可達黑白條紋大理石砌成的<strong>西恩納大教堂</strong>（本站為外部參觀，入內須另購票）。"
      ],
      callouts: [
        {
          label: "拍攝位置與空檔去處",
          warn: false,
          body: "由田野廣場最高緣往下俯拍可同時收錄紅磚扇面與高塔。老字號甜點店 <strong>Nannini</strong> 可站吧台點濃縮咖啡，配一片堅果香料餅<strong>潘芙蕾（Panforte）</strong>或軟杏仁餅<strong>（Ricciarelli）</strong>。"
        }
      ],
      meals: "午餐：托斯卡尼燉雞 ｜ 晚餐：義式料理",
      hotelNote: "羅馬市中心北側五星飯店（三選一，連住兩晚）",
      hotels: [
        {
          name: "Grand Hotel Palace Rome",
          tier: "五星飯店",
          image: "assets/images/hotels/rome-grand-palace.jpg",
          url: "https://www.millenniumhotels.com/zh-tw/rome/grand-hotel-palace-rome",
          desc: "威尼托街、美國大使館對面，步行至西班牙階梯約 10 分鐘。"
        },
        {
          name: "Sina Bernini Bristol",
          tier: "五星飯店",
          image: "assets/images/hotels/rome-sina-bernini.jpg",
          url: "https://www.marriott.com/it/hotels/romab-sina-bernini-bristol-autograph-collection/",
          desc: "位於巴貝里尼廣場，介於西班牙階梯、許願池與威尼托街之間。"
        },
        {
          name: "art’otel Rome Via Veneto",
          tier: "五星飯店",
          image: "assets/images/hotels/rome-artotel.jpg",
          url: "https://www.radissonhotels.com/en-us/hotels/artotel-rome-via-veneto",
          desc: "薩盧斯提烏斯廣場一帶，距西班牙階梯約 1.3 公里。"
        }
      ]
    },
    {
      id: "day-0206",
      part: "第四段",
      date: "02/06（六）",
      shortLabel: "02/06 羅馬・梵蒂岡",
      mode: "walk",
      title: "梵蒂岡聖彼得大教堂、競技場與許願池",
      links: [
        { label: "聖彼得大教堂官網", url: "https://www.basilicasanpietro.va/en/" },
        { label: "羅馬競技場官網", url: "https://colosseo.it/area/colosseo/" },
        { label: "許願池", url: "https://www.google.com/maps/search/?api=1&query=Fontana+di+Trevi%2C+Roma" },
        { label: "西班牙階梯", url: "https://www.google.com/maps/search/?api=1&query=Scalinata+di+Trinit%C3%A0+dei+Monti%2C+Roma" }
      ],
      images: [
        { src: "assets/images/spots/10-st-peters.jpg", caption: "梵蒂岡聖彼得大教堂與貝尼尼雙弧柱廊" },
        { src: "assets/images/spots/08-colosseum.jpg", caption: "古羅馬競技場（Colosseo）" },
        { src: "assets/images/spots/09-trevi.jpg", caption: "特雷維噴泉（許願池 Fontana di Trevi）" }
      ],
      paragraphs: [
        "上午進入<strong>梵蒂岡聖彼得大教堂</strong>（週六不受週三教宗接見與週日彌撒影響）：進門右側第一小堂為米開朗基羅唯一簽名雕塑<strong>《聖殤》</strong>，中央祭壇矗立貝尼尼近 29 公尺高的<strong>青銅華蓋</strong>與 136 公尺高圓頂；外為貝尼尼柱廊環抱的<strong>聖彼得廣場</strong>與瑞士衛隊。",
        "下午走訪西元 80 年啟用的<strong>羅馬競技場</strong>與<strong>君士坦丁凱旋門</strong>（外部拍照），續往巴洛克經典<strong>許願池</strong>（背對水池右手持幣越過左肩拋入池中）及 135 階的<strong>西班牙階梯</strong>與<strong>破船噴泉</strong>。"
      ],
      callouts: [
        {
          label: "梵蒂岡安檢與服裝規定",
          warn: true,
          body: "<strong>禁露肩、禁穿拖鞋與短褲、裙長須過膝</strong>；禁帶腳架、尖銳金屬物與中大型背包，請背隨身小包過機場級安檢。"
        },
        {
          label: "許願池收費新制與西班牙階梯禁坐令",
          warn: true,
          body: "2026 年 2 月起走下台階至許願池邊須購票 <strong>€2（週末 09:00–22:00 收費，現場僅收卡）</strong>，並禁坐大理石池緣與飲食。西班牙階梯自 2019 年起全面禁坐，違者罰 <strong>€250</strong>。"
        },
        {
          label: "拍攝位置與空檔去處",
          warn: false,
          body: "競技場經典機位在地鐵站後方 <strong>Via Nicola Salvi 階梯高處</strong>。空檔可至萬神殿旁的<strong>金杯咖啡（Tazza d'Oro，Via degli Orfani 84）</strong>買焙炒咖啡豆（免檢疫），或於協和大道老店挑選玫瑰念珠。"
        }
      ],
      meals: "午餐：中式七菜一湯 ｜ 晚餐：龍蝦義大利麵配餐酒（續住羅馬）"
    },
    {
      id: "day-0207",
      part: "第四段",
      date: "02/07（日）– 02/08（一）",
      shortLabel: "02/07 退稅回程",
      mode: "flight",
      title: "羅馬機場退稅，返抵桃園",
      metaTags: ["CI76 10:25 起飛", "02/08 05:35 抵桃機"],
      paragraphs: [
        "2/7 享用飯店早餐或外帶餐盒前往羅馬機場，搭乘中華航空 <strong>CI76 上午 10:25 起飛</strong>，於 <strong>2/8（一）清晨 05:35 返抵桃園機場</strong>。"
      ],
      callouts: [
        {
          label: "退稅門檻與單據",
          warn: false,
          body: "同店當日滿 <strong>€70.01（約 NT$2,520）</strong>可退稅，結帳出示護照開立退稅單；商品須保持全新未拆並留存吊牌。退稅單先拍照留底，盡量集中同一退稅公司一次辦理。"
        },
        {
          label: "羅馬機場退稅動線",
          warn: true,
          body: "<strong>退稅品放託運：</strong>先至航空櫃台報到領登機證（聲明有退稅物），連同行李帶往海關／退稅櫃台電子驗證後，再回櫃台託運（T3 位於 196–225 櫃台附近；T1 位於 111–140 附近）。<br><strong>退稅品放手提：</strong>安檢出境後再辦（超過 100ml 液體不可手提）。機場排隊常需 45–60 分鐘；退信用卡約 1–3 週入帳，手續費低於領現金。"
        }
      ]
    }
  ],

  souvenirRules: {
    customs: "<strong>嚴禁攜入：</strong>火腿、臘腸、香腸等肉製品（含真空包裝）無檢疫證明嚴禁入境，違者罰 1 萬至 100 萬元（疫區豬肉首犯罰 20 萬元），不買最保險；新鮮水果禁止入境。<br><strong>免檢疫可帶：</strong>乳酪、起司、保久乳、果醬、果乾、焙炒咖啡豆免檢疫。動植物產品總重限 <strong>6 公斤</strong>；年滿 18 歲免稅酒限 <strong>1.5 公升</strong>；免稅總額 NT$20,000 內。不確定請走紅線誠實申報。",
    liquids: "檸檬酒、葡萄酒、橄欖油、巴薩米克醋、青醬與香水等超過 <strong>100ml</strong> 液體醬料，請以厚衣物包妥放入<strong>託運行李</strong>。"
  },

  souvenirCategories: [
    { id: "all", name: "全部" },
    { id: "saved", name: "收藏清單" },
    { id: "anywhere", name: "隨處可買" },
    { id: "civita", name: "天空之城" },
    { id: "cinqueterre", name: "五漁村" },
    { id: "milan", name: "米蘭" },
    { id: "venice", name: "威尼斯" },
    { id: "florence", name: "佛羅倫斯" },
    { id: "siena", name: "西恩納" },
    { id: "rome", name: "羅馬・梵蒂岡" }
  ],

  souvenirs: [
    { id: "s-magnet", cat: "anywhere", city: "隨處可買", name: "磁鐵、鑰匙圈", price: "€2–3 · 約 NT$70–110", image: "assets/images/souvenirs/magnets.jpg", desc: "景點旁攤位定價較高，一次買 5 或 10 件可議價。" },
    { id: "s-postcard", cat: "anywhere", city: "隨處可買", name: "明信片", price: "€1–2 · 約 NT$40–70", desc: "郵票另購，認明官方郵局 Poste Italiane 郵筒投遞最穩妥。" },
    { id: "s-baci", cat: "anywhere", city: "隨處可買", name: "Baci 榛果巧克力、Pocket Coffee", price: "€1–3 · 約 NT$40–110", image: "assets/images/souvenirs/baci.jpg", desc: "超市購買最實惠；冬季限定 Pocket Coffee 內包濃縮咖啡液。" },
    { id: "s-pods", cat: "anywhere", city: "隨處可買", name: "義式膠囊咖啡", price: "€2–3 · 約 NT$70–110", image: "assets/images/souvenirs/coffee-pods.jpg", desc: "超市有多款相容 Nespresso 規格的當地烘焙品牌。" },
    { id: "s-oil", cat: "anywhere", city: "隨處可買", name: "橄欖油、巴薩米克醋", price: "€5–15 · 約 NT$180–540", image: "assets/images/souvenirs/olive-oil-balsamic.jpg", tag: "需託運", desc: "玻璃瓶裝液體超過 100ml 須包妥放託運行李。" },
    { id: "s-nesti", cat: "anywhere", city: "隨處可買", name: "Nesti Dante 植物香皂", price: "€3–5 · 約 NT$110–180", image: "assets/images/souvenirs/nesti-dante.jpg", desc: "佛羅倫斯品牌，於產地購買通常略低於羅馬。" },
    { id: "s-civita", cat: "civita", city: "天空之城", name: "Acqua di Civita 香水", price: "依現場容量標價", tag: "需託運", desc: "白露里治奧古城小店販售的在地香氛。" },
    { id: "s-limoncino", cat: "cinqueterre", city: "五漁村", name: "檸檬酒 Limoncino", price: "€5.5–17.8 · 約 NT$200–640", image: "assets/images/souvenirs/limoncino.jpg", tag: "需託運", desc: "里奧馬焦雷 Cantina Cinque Terre 合作社或蒙特羅索 Pesto Lab（Via Roma 35）皆有售。" },
    { id: "s-sciacchetra", cat: "cinqueterre", city: "五漁村", name: "Sciacchetrà 風乾甜白酒", price: "€70–150（375ml）· 約 NT$2,500–5,400", image: "assets/images/souvenirs/sciacchetra.jpg", tag: "認官方封條", desc: "認明瓶口官方紙封；售價 €15 左右多半非真品。" },
    { id: "s-ctwine", cat: "cinqueterre", city: "五漁村", name: "五漁村白酒", price: "€15–35 · 約 NT$540–1,260", image: "assets/images/souvenirs/cinque-terre-wine.jpg", tag: "需託運", desc: "海岸梯田葡萄釀造，口感帶微鹹礦物風味。" },
    { id: "s-pesto", cat: "cinqueterre", city: "五漁村", name: "利古里亞青醬、蒙特羅索醃鯷魚", price: "依現場包裝標價", image: "assets/images/souvenirs/pesto-anchovy.jpg", tag: "需託運", desc: "村內雜貨店可選購，醃鯷魚為蒙特羅索名產。" },
    { id: "s-amaretti", cat: "milan", city: "米蘭", name: "杏仁餅 Amaretti", price: "€5 · 約 NT$180", image: "assets/images/souvenirs/amaretti.jpg", desc: "鐵罐裝耐放好帶，比大教堂周邊紀念品實在。" },
    { id: "s-panettone", cat: "milan", city: "米蘭", name: "潘娜朵尼水果麵包 Panettone", price: "依老店款式標價", image: "assets/images/souvenirs/panettone.jpg", desc: "Marchesi、Cova、Peck 老店手工款可存數週，建議手提避免壓扁。" },
    { id: "s-kiko", cat: "milan", city: "米蘭", name: "KIKO Milano 彩妝", price: "平價彩妝", desc: "米蘭起家品牌，口紅與眼影色號齊全。" },
    { id: "s-mask", cat: "venice", city: "威尼斯", name: "手工紙漿面具", price: "€80–400 · 約 NT$2,900–14,400", image: "assets/images/souvenirs/venice-mask.jpg", tag: "辨真偽", desc: "真品可見筆刷痕與金箔（推薦工坊 Ca' Macana）；表面光滑、€5–20 為塑膠製。" },
    { id: "s-murano", cat: "venice", city: "威尼斯", name: "慕拉諾玻璃 Murano Glass", price: "依工藝價差大", image: "assets/images/souvenirs/murano-glass.jpg", tag: "認雷射標章", desc: "認明 Vetro Artistico Murano 序號雷射標籤與授權櫥窗標誌。" },
    { id: "s-paper", cat: "venice", city: "威尼斯", name: "手工大理石紋紙", price: "€4–25 · 約 NT$140–900", image: "assets/images/souvenirs/marbled-paper.jpg", desc: "書籤 €4–8、A4 €8–25；€1–3 印刷品每隔 30–40 公分花紋會重複。" },
    { id: "s-leather", cat: "florence", city: "佛羅倫斯", name: "托斯卡尼皮件", price: "€35–350 · 約 NT$1,260–12,600", image: "assets/images/souvenirs/leather.jpg", tag: "辨真皮", desc: "聖十字教堂內 Scuola del Cuoio 最可靠；市場 €25–40 多為合成皮。真皮具自然革香、指壓紋路 2–3 秒回彈、切邊見纖維。" },
    { id: "s-smn", cat: "florence", city: "佛羅倫斯", name: "SMN 百年修道院藥局香皂", price: "€12（單顆）／€30（三入盒）", image: "assets/images/souvenirs/smn-soap.jpg", desc: "本店位於 Via della Scala 16，價格低於海外，滿額可店內開退稅單。" },
    { id: "s-tutto", cat: "florence", city: "佛羅倫斯", name: "Tutto 99 cent 小物", price: "€0.99 · 約 NT$36", desc: "適合採購平價磁鐵與分送小禮。" },
    { id: "s-panforte", cat: "siena", city: "西恩納", name: "潘芙蕾堅果香料餅 Panforte", price: "€10–25 · 約 NT$360–900", image: "assets/images/souvenirs/panforte.jpg", tag: "認 IGP 標誌", desc: "認明藍黃色 IGP 標章，可常溫保存數月；Antica Drogheria Manganelli 提供試吃。" },
    { id: "s-ricciarelli", cat: "siena", city: "西恩納", name: "西恩納軟杏仁餅 Ricciarelli", price: "€25–35／kg · 約 NT$900–1,260", image: "assets/images/souvenirs/ricciarelli.jpg", desc: "表面糖粉裂紋、入口鬆化（大教堂旁 Pasticceria Bini 知名），建議趁新鮮享用。" },
    { id: "s-tazzadoro", cat: "rome", city: "羅馬・梵蒂岡", name: "金杯咖啡豆 Tazza d'Oro", price: "€6（250g）· 約 NT$220", desc: "萬神殿旁 Via degli Orfani 84；焙炒咖啡豆免檢疫。" },
    { id: "s-rosary", cat: "rome", city: "羅馬・梵蒂岡", name: "梵蒂岡玫瑰念珠", price: "€15–40（木／玻璃）· €80 起（純銀）", image: "assets/images/souvenirs/rosary.jpg", desc: "協和大道老字號宗教用品店定價常比博物館商店實惠。" },
    { id: "s-romestall", cat: "rome", city: "羅馬・梵蒂岡", name: "街邊紀念小物", price: "€1 起 · 約 NT$36 起", desc: "磁鐵、雕花湯匙、迷你水晶球。" }
  ],

  sources: [
    "行程、餐食、住宿與退費規定：東南旅遊行程頁 GFG0000034768（2026/12/18–19 讀取）；航班時程依 CI75 / CI76 機票資訊。",
    "氣候與匯率：義大利空軍氣象局均值（currentresults 整理）、sunrisesunset.io；換算匯率依臺灣銀行歐元現金賣出價抓整數 1 EUR ≈ 36 TWD。",
    "法規與退稅：羅馬觀光局 Turismo Roma（許願池 2026 年 2 月新制）、威尼斯市政府禁止行為公告、Planet 與 Prive 退稅指南、關務署臺北關與防檢署入境檢疫規定。",
    "攝影授權（Wikimedia Commons）：天空之城 Mlauram (CC BY-SA 4.0)、比薩斜塔 Arne Müseler (CC BY-SA 3.0 DE)、馬納羅拉 Vald0506 (CC BY 4.0)、米蘭大教堂 NahidSultan (CC BY-SA 4.0)、貢多拉 Zxb (CC BY-SA 3.0)、聖母百花大教堂 Vyacheslav Argenberg (CC BY 4.0)、田野廣場 Krzysztof Wysocki (CC BY-SA 3.0)、競技場 Mattia.masala (CC0)、許願池 Diliff (CC BY 3.0)、聖彼得大教堂 Alvesgaspar (CC BY-SA 4.0)；伴手禮示意照詳見原版 PDF 第 31–32 頁。"
  ]
};
