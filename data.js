// Complete structured data faithfully extracted from 義大利10日行程攻略.pdf (32 pages)
window.ITALY_GUIDE_DATA = {
  meta: {
    eyebrow: "ITALIA · 2027",
    title: "義大利 10 日行程攻略",
    subtitle: "1/30 – 2/8 東南旅遊「喜羊迎春」團",
    intro: "1/30 晚上從桃園出發，2/8 清晨回到桃園。日期依行程天數推算，景點與規定以旅行社行程頁（GFG0000034768）及官方公告為準。",
    heroImage: "assets/images/spots/01-civita.jpg",
    heroAlt: "白露里治奧天空之城遠景",
    pdfUrl: "assets/pdf/italy-2027-guide.pdf",
    pdfFilename: "義大利10日行程攻略_2027.pdf",
    pdfPages: 32,
    pdfSize: "6.3 MB",
    eurRate: 36
  },

  overviewTimeline: [
    { date: "1/30", dow: "六", icon: "plane", summary: "桃園出發，深夜直飛航班（CI75 23:25）", dayId: "day-0130", cityKey: "rome" },
    { date: "1/31", dow: "日", icon: "bus", summary: "抵達羅馬 · 白露里治奧天空之城 · 住比薩", dayId: "day-0131", cityKey: "civita" },
    { date: "2/1", dow: "一", icon: "train", summary: "比薩斜塔 · 五漁村沿海火車 · 住米蘭", dayId: "day-0201", cityKey: "cinqueterre" },
    { date: "2/2", dow: "二", icon: "rail", summary: "米蘭大教堂入內與登頂 · 高鐵到威尼斯", dayId: "day-0202", cityKey: "milan" },
    { date: "2/3", dow: "三", icon: "boat", summary: "威尼斯本島 · 聖馬可廣場 · 貢多拉遊船", dayId: "day-0203", cityKey: "venice" },
    { date: "2/4", dow: "四", icon: "rail", summary: "高鐵到佛羅倫斯 · 百花大教堂 · 老橋", dayId: "day-0204", cityKey: "florence" },
    { date: "2/5", dow: "五", icon: "bus", summary: "西恩納田野廣場與大教堂 · 南下住羅馬", dayId: "day-0205", cityKey: "siena" },
    { date: "2/6", dow: "六", icon: "walk", summary: "梵蒂岡聖彼得大教堂 · 競技場 · 許願池", dayId: "day-0206", cityKey: "vatican" },
    { date: "2/7", dow: "日", icon: "plane", summary: "機場退稅 · 羅馬回程航班（CI76 10:25）", dayId: "day-0207", cityKey: "rome" },
    { date: "2/8", dow: "一", icon: "home", summary: "清晨 05:35 回到桃園，銜接春節連假", dayId: "day-0207", cityKey: "rome" }
  ],

  mapStops: [
    { key: "milan", name: "米蘭", dates: "2/2", x: 146, y: 112, labelPos: "left", dayId: "day-0202", note: "大教堂入內登頂 · 艾曼紐二世拱廊" },
    { key: "venice", name: "威尼斯", dates: "2/3", x: 248, y: 118, labelPos: "right", dayId: "day-0203", note: "聖馬可廣場 · 嘆息橋 · 貢多拉（適逢嘉年華）" },
    { key: "cinqueterre", name: "五漁村", dates: "2/1", x: 138, y: 174, labelPos: "left", dayId: "day-0201", note: "沿海小火車串連懸崖彩色村落" },
    { key: "pisa", name: "比薩", dates: "2/1", x: 164, y: 214, labelPos: "left", dayId: "day-0201", note: "奇蹟廣場 · 比薩斜塔借位拍照" },
    { key: "florence", name: "佛羅倫斯", dates: "2/4", x: 204, y: 210, labelPos: "right", dayId: "day-0204", note: "聖母百花大教堂 · 領主廣場 · 老橋 · 丁骨牛排" },
    { key: "siena", name: "西恩納", dates: "2/5", x: 202, y: 252, labelPos: "left", dayId: "day-0205", note: "中世紀紅磚山城 · 貝殼形田野廣場" },
    { key: "civita", name: "天空之城", dates: "1/31", x: 222, y: 294, labelPos: "right", dayId: "day-0131", note: "白露里治奧 · 300 公尺長橋走進雲端古城" },
    { key: "rome", name: "羅馬・梵蒂岡", dates: "1/31 抵達・2/6 市區", x: 236, y: 342, labelPos: "right", dayId: "day-0206", note: "聖彼得大教堂 · 競技場 · 許願池 · 西班牙階梯" }
  ],

  temperatures: [
    { city: "米蘭", dates: "2/1 晚 – 2/2", low: 0, high: 9, tip: "屋頂風勢強勁、早晚近 0°C，羽絨外套、帽子與手套必備。" },
    { city: "威尼斯", dates: "2/2 晚 – 2/4 早", low: 1, high: 9, tip: "貢多拉水面上體感更冷；冬季偶有漲潮積水，建議穿防水好走的鞋。" },
    { city: "比薩・五漁村", dates: "1/31 晚 – 2/1", low: 3, high: 13, tip: "海岸風大、石階多，擋風外套與止滑步行鞋比穿搭更重要。" },
    { city: "佛羅倫斯・西恩納", dates: "2/4 – 2/5", low: 3, high: 13, tip: "日夜溫差明顯，走路與上下坡多，採洋蔥式穿法最方便穿脫。" },
    { city: "羅馬", dates: "1/31 早・2/5 晚 – 2/7", low: 3, high: 14, tip: "清晨落地僅約 3°C；約 17:30 天黑（1/31 日落 17:24，2/6 為 17:32），下午很快進入夜景。" }
  ],

  prepCards: [
    {
      icon: "bolt",
      title: "時差與電源",
      body: "義大利比台灣<mark>慢 7 小時</mark>。電壓 230V，插座為圓形雙孔或三孔一排；手機與筆電充電器通常支援國際電壓可直接用，只需準備<mark>歐規圓腳轉接頭</mark>。"
    },
    {
      icon: "coin",
      title: "錢怎麼帶",
      body: "大部分店家都能刷卡或感應支付。身上留一些 <mark>1 歐元硬幣</mark>，付費公廁多半投 1 歐元；不想付公廁費時，進咖啡吧站著點一杯約 1 歐元濃縮咖啡再借廁所也很常見。導遊與司機小費全程合計約 <mark>120 歐元</mark>（約 4,300 元）。"
    },
    {
      icon: "shield",
      title: "防扒與常見騙局",
      tone: "warn",
      body: "包包<mark>背在身前、拉鍊用手護住</mark>，手機掛手機繩。遇到硬綁幸運繩（伸手就要 20–50 歐元）直接說 No 走開；穿古羅馬戰士服拉合照事後也會討錢。若有人突然潑髒衣服或掉東西在面前，先抱緊包包；要求查護照的「便衣警察」切勿理會。"
    },
    {
      icon: "cloud",
      title: "天候與罷工退費標準",
      body: "行程頁載明：五漁村火車因罷工或天氣停駛，每人退 <strong>10 歐元</strong>；米蘭大教堂屋頂不開放時，改去布雷拉美術館或每人退 <strong>20 歐元</strong>；威尼斯貢多拉因天氣停開，每人退 <strong>15 歐元</strong>。"
    },
    {
      icon: "clock",
      title: "自由活動說明",
      body: "行程頁未排固定自由活動時段，10 天皆有既定景點，也<strong>沒有自費行程</strong>。實際空檔長短依領隊現場安排，行前說明會可先詢問；下方各站已標出「有空檔的話」順路推薦去處。"
    }
  ],

  moneyCards: [
    { label: "導遊與司機小費", value: "約 120 歐元", eur: 120, sub: "全程合計，約 4,300 元", type: "normal" },
    { label: "付費公廁", value: "約 1 歐元", eur: 1, sub: "身上預留零錢硬幣", type: "normal" },
    { label: "許願池下到池邊", value: "2 歐元", eur: 2, sub: "約 72 元，現場只收卡", type: "normal" },
    { label: "同店退稅門檻", value: "70.01 歐元", eur: 70.01, sub: "約 2,500 元，結帳出示護照", type: "normal" },
    { label: "西班牙階梯坐台階", value: "罰 250 歐元", eur: 250, sub: "約 9,000 元，2019 年起禁坐", type: "fine" },
    { label: "威尼斯坐地上吃喝", value: "罰 100–200 歐元", eur: 150, sub: "餵鴿子另罰 25–500 歐元", type: "fine" }
  ],

  busDistances: [
    { date: "1/31", route: "羅馬 → 天空之城", km: 125, long: false },
    { date: "1/31", route: "天空之城 → 比薩", km: 263, long: true },
    { date: "2/1", route: "比薩 → 拉斯佩齊亞", km: 80, long: false },
    { date: "2/1", route: "五漁村 → 米蘭", km: 274, long: true },
    { date: "2/5", route: "佛羅倫斯 → 西恩納", km: 87, long: false },
    { date: "2/5", route: "西恩納 → 羅馬", km: 234, long: true }
  ],

  checklist: [
    { id: "plug", text: "歐規雙圓孔轉接頭（230V）" },
    { id: "coins", text: "1 歐元硬幣數枚（公廁用）＋感應信用卡" },
    { id: "antitheft", text: "前背隨身小包＋手機掛繩（進大教堂禁背大包）" },
    { id: "flight", text: "頸枕、眼罩、薄外套放隨身；厚外套別全塞託運（羅馬清晨約 3°C）" },
    { id: "warmth", text: "羽絨外套、圍巾、手套、毛帽（米蘭屋頂與威尼斯水面風冷）" },
    { id: "shoes", text: "防水、止滑、好爬坡的步行鞋（石板路、斜坡屋頂、威尼斯漲潮）" },
    { id: "passport", text: "護照隨身妥善收好（同店滿 70.01 歐元開退稅單須出示）" }
  ],

  days: [
    {
      id: "day-0130",
      part: "PART 1 · 1/30–1/31 出發、天空之城、比薩",
      date: "1/30（六）",
      shortLabel: "1/30 出發",
      title: "桃園出發・深夜直飛羅馬",
      badges: ["CI75 23:25 起飛", "航程 14 小時 40 分"],
      paragraphs: [
        "中華航空 <strong>CI75 晚上 23:25 起飛</strong>。團體規定起飛前 3 小時集合，因此 <strong>20:25 前要抵達桃園機場</strong>。航程 14 小時 40 分，隔天（1/31）早上 07:05 降落羅馬達文西機場。"
      ],
      callouts: [
        {
          type: "tip",
          title: "上機前提醒",
          body: "第一天落地後沒有排飯店休息，下機即搭車往北走。<strong>能在飛機上睡就盡量睡</strong>，頸枕、眼罩與薄外套放隨身行李；落地時羅馬清晨約 <strong>3°C 上下</strong>，厚外套別全部塞進託運行李。"
        }
      ]
    },
    {
      id: "day-0131",
      part: "PART 1",
      date: "1/31（日）",
      shortLabel: "1/31 天空之城",
      title: "白露里治奧天空之城",
      links: [
        { label: "官方網站", url: "https://www.italia.it/en/lazio/viterbo/civita-di-bagnoregio" },
        { label: "聖瑪利亞門地圖", url: "https://www.google.com/maps/search/?api=1&query=Porta+Santa+Maria%2C+Civita+di+Bagnoregio" },
        { label: "聖多納托教堂地圖", url: "https://www.google.com/maps/search/?api=1&query=Chiesa+di+San+Donato%2C+Civita+di+Bagnoregio" }
      ],
      images: [
        { src: "assets/images/spots/01-civita.jpg", caption: "白露里治奧（Civita di Bagnoregio）與 300 公尺長橋" }
      ],
      transport: "從羅馬往北約 125 公里，團費已含進城接駁小巴與門票。",
      paragraphs: [
        "白露里治奧是伊特拉斯坎人兩千五百多年前建在凝灰岩台地上的小鎮。1695 年大地震震垮了與對面巴尼奧雷焦相連的山脊，周圍黏土谷地長年受雨水侵蝕，小鎮越來越孤立而有<mark>「垂死之城」</mark>之稱。常住人口僅十餘人，起霧時整座城宛如浮在半空，中文稱為「天空之城」。",
        "進城唯一的通道是 1965 年完工、約 <strong>300 公尺長的步行橋</strong>，前段平緩往下，最後一段<mark>很陡地往上爬</mark>到城門。走進<strong>聖瑪利亞門</strong>後是石板巷與爬滿植物的老屋，主廣場上的<strong>聖多納托教堂</strong>是鎮中心，邊走邊拍約一小時可逛完。"
      ],
      callouts: [
        {
          type: "photo",
          title: "拍照點",
          body: "全景要在<strong>橋頭觀景台</strong>拍，把整座長橋與小鎮一起收進畫面；進城後可找房屋之間的缺口，俯拍底下灰白色的侵蝕谷地。小技巧：把手機倒過來拿、鏡頭朝下微仰拍，小鎮會顯得更高聳。"
        },
        {
          type: "warn",
          title: "注意",
          body: "長橋最後一段坡度很陡，務必穿好走的鞋；山上風大，擋風外套與帽子都派得上用場。冬季屬淡季，許多住家與小店休息、城裡安靜是常態。"
        },
        {
          type: "traveler",
          title: "旅人心得",
          body: "跟團旅人分享：橋不長但後段很陡，爬上去略喘；咖啡與冰淇淋價格親民。紀念品明信片多半加過濃重濾鏡，現場色調較質樸，反而起霧的日子最有天空之城的氛圍。"
        }
      ],
      meals: "午餐：古城風味餐 ｜ 下午往北約 263 公里前往比薩",
      hotelNote: "比薩四星飯店（三選一，出發前由旅行社確認；三間皆不在斜塔步行範圍內）：",
      hotels: [
        {
          name: "Hotel San Ranieri",
          stars: 4,
          image: "assets/images/hotels/pisa-san-ranieri.jpg",
          url: "https://www.google.com/maps/search/?api=1&query=Hotel+San+Ranieri%2C+Via+Filippo+Mazzei+2%2C+Pisa",
          desc: "位於比薩東側 Cisanello 區，距離斜塔約 6 公里、車程約 8 分鐘。"
        },
        {
          name: "AC Hotel Pisa by Marriott",
          stars: 4,
          image: "assets/images/hotels/pisa-ac-hotel.jpg",
          url: "https://www.marriott.com/en-us/hotels/psaps-ac-hotel-pisa/overview/",
          desc: "同樣位於 Cisanello 商業區，距離比薩舊城不到 3 公里。"
        },
        {
          name: "TH Tirrenia Green Park",
          stars: 4,
          image: "assets/images/hotels/pisa-th-tirrenia.jpg",
          url: "https://www.google.com/maps/search/?api=1&query=TH+Tirrenia+Green+Park+Resort%2C+Tirrenia",
          desc: "位於海濱 Calambrone，距斜塔約 22 公里（車程半小時），步行 5 分鐘到海灘。"
        }
      ]
    },
    {
      id: "day-0201",
      part: "PART 2 · 2/1–2/2 比薩、五漁村、米蘭大教堂",
      date: "2/1（一）",
      shortLabel: "2/1 比薩・五漁村",
      title: "比薩斜塔 ＆ 五漁村",
      links: [
        { label: "比薩奇蹟廣場官網", url: "https://www.opapisa.it/en/" },
        { label: "五漁村火車資訊", url: "https://www.trenitalia.com/en/services/travel-around-5-terre.html" },
        { label: "馬納羅拉地圖", url: "https://www.google.com/maps/search/?api=1&query=Manarola" },
        { label: "里奧馬焦雷地圖", url: "https://www.google.com/maps/search/?api=1&query=Riomaggiore" },
        { label: "韋爾納扎地圖", url: "https://www.google.com/maps/search/?api=1&query=Vernazza" }
      ],
      images: [
        { src: "assets/images/spots/02-pisa.jpg", caption: "比薩奇蹟廣場與比薩斜塔" },
        { src: "assets/images/spots/03-cinque-terre.jpg", caption: "五漁村・馬納羅拉（Manarola）懸崖彩色屋" }
      ],
      transport: "比薩往北約 80 公里至拉斯佩齊亞（La Spezia），轉搭沿海小火車串連五漁村；傍晚往北約 274 公里至米蘭。",
      paragraphs: [
        "<strong>比薩斜塔</strong>其實是旁邊大教堂的鐘樓，1173 年開工，因地基僅約 3 公尺深且土質鬆軟，蓋到一半便開始傾斜，前後歷時近 200 年完工；經整修後目前傾角約 <strong>3.97 度</strong>、塔高約 56 公尺。所在的<strong>奇蹟廣場</strong>（1987 世界遺產）草坪上並列大教堂、斜塔、洗禮堂與墓園四座白色大理石建築。此站為<mark>下車拍照，不登塔、不進教堂</mark>。",
        "<strong>五漁村（Cinque Terre）</strong>是利古里亞海岸懸崖上的五座村落，由北往南依序為：<strong>蒙特羅索</strong>（最大、唯一有沙灘）、<strong>韋爾納扎</strong>（小港口與古城堡）、<strong>科爾尼利亞</strong>（唯一不靠海山城，距車站 382 階）、<strong>馬納羅拉</strong>（70 公尺海岩上的經典明信片視角）、<strong>里奧馬焦雷</strong>（最南端第一村，從小碼頭回望最美）。"
      ],
      callouts: [
        {
          type: "photo",
          title: "拍照點",
          body: "<strong>比薩：</strong>扶塔、推塔照在草坪邊拍，掌鏡者蹲低把鏡頭放低，被拍者退遠並將手掌對齊塔緣；想把四座建築同框，退到洗禮堂那頭往斜塔拍。<br><strong>五漁村：</strong>馬納羅拉經典角度須沿村北步道往上走到觀景點；搭火車往北時<strong>海在左手邊，可坐左側座位</strong>。"
        },
        {
          type: "warn",
          title: "注意",
          body: "奇蹟廣場人潮擁擠，遇主動推銷自拍棒或手環直接走開。五漁村冬季為淡季（11 月至 3 月中），<strong>冬天停開渡輪、僅靠火車往返</strong>，每小時約 1–2 班且停靠極短，務必跟緊領隊上下車；海邊風大石階多，好走的鞋最重要。"
        },
        {
          type: "traveler",
          title: "旅人心得",
          body: "五漁村官網提到 2 月通常比 12、1 月晴朗，且正值含羞草開花。當地人仰賴火車通勤因此冬季班次照跑，但部分餐館與小店營業時間縮短，每村至少仍有一家餐廳與咖啡吧營業。"
        }
      ],
      meals: "午餐：中式七菜一湯 ｜ 傍晚前往米蘭機場周邊住宿",
      hotelNote: "米蘭馬爾彭薩機場四星飯店（二選一，離市區遠，建議早點休息）：",
      hotels: [
        {
          name: "Novotel 米蘭馬爾彭薩機場",
          stars: 4,
          image: "assets/images/hotels/milan-novotel.jpg",
          url: "https://all.accor.com/hotel/3458/index.en.shtml",
          desc: "位於 Cardano al Campo，距機場約 7–10 公里、距米蘭市區約 40 公里。"
        },
        {
          name: "Crowne Plaza 米蘭馬爾彭薩機場",
          stars: 4,
          image: "assets/images/hotels/milan-crowne-plaza.jpg",
          url: "https://www.ihg.com/crowneplaza/hotels/us/en/somma-lombardo/milma/hoteldetail",
          desc: "位於 Somma Lombardo（Case Nuove），就在機場旁，附設接駁服務。"
        }
      ]
    },
    {
      id: "day-0202",
      part: "PART 2",
      date: "2/2（二）",
      shortLabel: "2/2 米蘭登頂",
      title: "米蘭大教堂入內與登頂・高鐵往威尼斯",
      links: [
        { label: "大教堂官方網站", url: "https://ticket.duomomilano.it/en/biglietti-2/" },
        { label: "艾曼紐二世拱廊地圖", url: "https://www.google.com/maps/search/?api=1&query=Galleria+Vittorio+Emanuele+II%2C+Milano" }
      ],
      images: [
        { src: "assets/images/spots/04-milan-duomo.jpg", caption: "米蘭大教堂（Duomo di Milano）大理石立面與尖塔" }
      ],
      transport: "下午搭乘義大利高鐵前往威尼斯郊區梅斯特雷（連住兩晚）。",
      paragraphs: [
        "米蘭大教堂是義大利境內最大的教堂（聖彼得大教堂位於梵蒂岡國境），可容納約 4 萬人，1386 年開工至 1965 年最後一扇銅門落成，前後蓋了近 600 年。團費含<mark>入內參觀與登頂</mark>：殿內必看彩繪玻璃窗、三色大理石拼花地板、入口地面的銅製子午線，以及披著自身人皮、極具震撼力的<strong>聖巴多羅買雕像</strong>。",
        "<strong>屋頂登頂</strong>是重頭戲：穿梭在 <strong>135 座大理石尖塔</strong>之間，最高尖塔（108.5 公尺）頂端矗立金色聖母像（Madonnina），晴朗時可遠眺北方的阿爾卑斯山。教堂旁即為<strong>艾曼紐二世拱廊</strong>，地面公牛馬賽克傳說用腳跟踩轉一圈會帶來好運（2026 年 5 月曾因磨損再度修補）。"
      ],
      callouts: [
        {
          type: "photo",
          title: "拍照點",
          body: "屋頂可拍尖塔連綿的「石頭森林」與俯瞰大教堂廣場；想拍進整個教堂正面立面，要退到廣場另一端。"
        },
        {
          type: "warn",
          title: "安檢與服裝注意",
          body: "進教堂須過<strong>安檢</strong>，禁穿無袖、短褲、短裙，大件行李、腳架與尖銳物品禁止攜入。屋頂為大理石斜面，雨天濕滑請穿<strong>止滑鞋</strong>；米蘭 2 月低溫約 0°C 且屋頂風強，手套與毛帽必備。"
        },
        {
          type: "traveler",
          title: "旅人心得",
          body: "走樓梯登頂約 200 多階，5–10 分鐘即可抵達；<strong>屋頂動線為單向通行</strong>且各區有警衛，不能走回頭路，看到喜歡的角度就先拍。上午 10 點後廣場人潮變多，小心強塞鴿子飼料或幸運繩的人。"
        },
        {
          type: "spare",
          title: "有空檔的話",
          body: "拱廊踩公牛轉圈只需幾秒；大教堂旁的 <strong>La Rinascente 文藝復興百貨</strong>頂樓有設計家居與食品樓層，挑伴手禮比廣場周邊攤位更有質感。"
        }
      ],
      meals: "午餐：海鮮燉飯配地中海鹽焗鮮魚 ｜ 晚餐：中式七菜一湯",
      hotelNote: "威尼斯對岸梅斯特雷（Mestre）四星飯店（二選一，連住兩晚）：",
      hotels: [
        {
          name: "Four Points by Sheraton Venice Mestre",
          stars: 4,
          image: "assets/images/hotels/venice-four-points.jpg",
          url: "https://www.marriott.com/en-us/hotels/vcevm-four-points-venice-mestre/overview/",
          desc: "位於梅斯特雷商業區，鄰近 Mestre Ospedale 車站。"
        },
        {
          name: "Novotel Venezia Mestre Castellana",
          stars: 4,
          image: "assets/images/hotels/venice-novotel.jpg",
          url: "https://all.accor.com/hotel/3307/index.en.shtml",
          desc: "距威尼斯本島約 7 公里（大眾運輸約 30 分鐘），門口 100 公尺有公車站。"
        }
      ]
    },
    {
      id: "day-0203",
      part: "PART 3 · 2/3–2/4 威尼斯、佛羅倫斯",
      date: "2/3（三）",
      shortLabel: "2/3 威尼斯",
      title: "威尼斯本島・貢多拉・嘉年華期間",
      links: [
        { label: "聖馬可廣場地圖", url: "https://www.google.com/maps/search/?api=1&query=Piazza+San+Marco%2C+Venezia" },
        { label: "聖馬可大教堂官網", url: "https://www.basilicasanmarco.it/en/" },
        { label: "總督宮官網", url: "https://palazzoducale.visitmuve.it/en/visitor-information/" },
        { label: "嘆息橋地圖", url: "https://www.google.com/maps/search/?api=1&query=Ponte+dei+Sospiri%2C+Venezia" }
      ],
      images: [
        { src: "assets/images/spots/05-venice-gondola.jpg", caption: "威尼斯運河與傳統黑色貢多拉（Gondola）" }
      ],
      transport: "從梅斯特雷搭船進入威尼斯本島，島上無車，全天搭船與步行。",
      paragraphs: [
        "<strong>聖馬可廣場</strong>是本島核心：東側<strong>聖馬可大教堂</strong>內外皆為金底馬賽克，供奉 828 年自亞歷山卓運回的聖馬可遺骨（正門陽台四匹青銅馬為複製品，真品收於館內）；一旁粉白相間的哥德式建築為<strong>總督宮</strong>，後方連接新監獄的白色封閉石橋即為約 1600 年建成的<strong>嘆息橋</strong>。",
        "搭乘<strong>貢多拉</strong>（4–5 人一艘）：船長約 11 公尺，17 世紀起法令規定一律漆成黑色以防貴族競奢；船身刻意設計為左右不對稱，讓船夫單側划槳也能直線前進，目前全城約 400 艘營運中。"
      ],
      callouts: [
        {
          type: "tip",
          title: "2027 威尼斯嘉年華（1/23 – 2/9）＆ 冬季漲潮",
          body: "2/3 剛好落在 <mark>2027 威尼斯嘉年華期間</mark>，廣場上有機會遇見戴華麗面具與古裝的人潮，非常適合拍照，但遊客也更密集。此外冬季為漲潮季（Acqua Alta），聖馬可廣場地勢最低，穿<strong>防水鞋</strong>較保險。"
        },
        {
          type: "photo",
          title: "拍照點",
          body: "嘆息橋要站在海邊的<strong>稻草橋（Ponte della Paglia）</strong>往內拍；搭貢多拉穿行小運河時，抬頭拍兩側斑駁老牆與低矮石橋最有味道。"
        },
        {
          type: "warn",
          title: "威尼斯高額罰款規定",
          body: "市政府明訂：<mark>坐在地上或台階吃喝罰 100–200 歐元</mark>、餵鴿子罰 25–500 歐元、橋上掛愛情鎖罰 100 歐元、向無照攤販購物罰 200 歐元。（2027 一日遊入城費報導自 3/26 起收，2/3 不在收費日內。）"
        },
        {
          type: "traveler",
          title: "旅人心得 ＆ 空檔推薦",
          body: "貢多拉航程約 25–30 分鐘，水面風冷務必戴帽圍巾。若有空檔可在聖馬可廣場百年咖啡館外站著聽現場弦樂演奏；買慕拉諾玻璃與面具前，先對照下方「伴手禮」篇的真偽辨別法。"
        }
      ],
      meals: "午餐：窯烤披薩配飲料 ｜ 晚餐：墨魚麵＋酥炸海鮮四道式套餐（續住梅斯特雷同飯店）"
    },
    {
      id: "day-0204",
      part: "PART 3",
      date: "2/4（四）",
      shortLabel: "2/4 佛羅倫斯",
      title: "佛羅倫斯・文藝復興舊城漫步",
      links: [
        { label: "主教座堂廣場地圖", url: "https://www.google.com/maps/search/?api=1&query=Piazza+del+Duomo%2C+Firenze" },
        { label: "聖母百花大教堂官網", url: "https://duomo.firenze.it/it/visita/organizza-la-tua-visita" },
        { label: "領主廣場地圖", url: "https://www.google.com/maps/search/?api=1&query=Piazza+della+Signoria%2C+Firenze" },
        { label: "老橋地圖", url: "https://www.google.com/maps/search/?api=1&query=Ponte+Vecchio%2C+Firenze" },
        { label: "但丁之家官網", url: "https://www.italia.it/it/toscana/firenze/casa-museo-di-dante" }
      ],
      images: [
        { src: "assets/images/spots/06-florence-duomo.jpg", caption: "佛羅倫斯聖母百花大教堂與布魯內萊斯基紅磚圓頂" }
      ],
      transport: "搭乘高鐵前往佛羅倫斯，舊城區景點集中，全程步行遊覽。",
      paragraphs: [
        "<strong>聖母百花大教堂</strong>外牆由白、綠、紅三色大理石拼成，布魯內萊斯基設計的紅色圓頂（1436 完工）至今仍是世界最大磚石圓頂（外部解說，入內須視空檔自費）。正對面八角形<strong>洗禮堂</strong>東側為吉貝爾蒂耗時 27 年打造的鍍金青銅浮雕<strong>「天堂之門」</strong>。",
        "<strong>領主廣場</strong>是政治核心：舊宮前有大衛像複製品，一旁<strong>傭兵涼廊</strong>有切利尼《帕修斯》與詹波隆那《劫掠薩賓婦女》等露天真跡雕塑免費欣賞。接著走訪二戰唯一倖存、整排金飾店的<strong>老橋（Ponte Vecchio）</strong>與上方的瓦薩里走廊，以及<strong>但丁之家</strong>。"
      ],
      callouts: [
        {
          type: "photo",
          title: "拍照點",
          body: "拍老橋全貌要走到旁邊的<strong>聖三一橋（Ponte Santa Trinita）</strong>，傍晚色溫最美；但丁之家門口低頭找地面石板上的<strong>但丁側臉浮雕</strong>。"
        },
        {
          type: "warn",
          title: "街頭飲食禁令 ＆ 免費氣泡水",
          body: "烏菲茲美術館周邊數條街道於 <strong>12:00–15:00 及 18:00–22:00 禁止邊走邊吃</strong>。領主廣場一角設有免費飲水機，可直接裝生飲水與氣泡水。"
        },
        {
          type: "spare",
          title: "旅人心得 ＆ 有空檔的話",
          body: "冬季推薦舊城區熱騰騰的<strong>牛肚包</strong>（約 6 歐元）與百年名店 Caffè Gilli 濃郁熱巧克力（站吧台喝比入座划算）。百年香氛老店 <strong>SMN 修道院藥局本店</strong>（Via della Scala 16，9:30–20:00）就在聖母新堂車站旁，若住 Leonardo da Vinci 飯店晚上也能散步前往。"
        }
      ],
      meals: "午餐：托斯卡尼丁骨牛排配紅酒 ｜ 晚餐：中式七菜一湯",
      hotelNote: "佛羅倫斯住宿（二選一）：",
      hotels: [
        {
          name: "Hotel Leonardo da Vinci",
          stars: 4,
          image: "assets/images/hotels/florence-leonardo.jpg",
          url: "https://www.google.com/maps/search/?api=1&query=Hotel+Leonardo+da+Vinci%2C+Via+Guido+Monaco+12%2C+Firenze",
          desc: "聖母新堂車站附近，步行約 7 分鐘到車站、19 分鐘到領主廣場，晚上可散步進舊城。"
        },
        {
          name: "INH Firenze（待旅行社確認）",
          stars: 0,
          url: "https://www.google.com/maps/search/?api=1&query=Firenze+Hotel",
          desc: "行程頁暫列名稱，羅馬以外原則安排四星，實際飯店名稱與位置以行前說明書為準。"
        }
      ]
    },
    {
      id: "day-0205",
      part: "PART 4 · 2/5–2/8 西恩納、羅馬與梵蒂岡、回程",
      date: "2/5（五）",
      shortLabel: "2/5 西恩納",
      title: "西恩納中世紀山城・南下羅馬",
      links: [
        { label: "田野廣場地圖", url: "https://www.google.com/maps/search/?api=1&query=Piazza+del+Campo%2C+Siena" },
        { label: "曼吉亞塔樓地圖", url: "https://www.google.com/maps/search/?api=1&query=Torre+del+Mangia%2C+Siena" },
        { label: "西恩納大教堂官網", url: "https://operaduomo.siena.it/en/visiting/" }
      ],
      images: [
        { src: "assets/images/spots/07-siena-campo.jpg", caption: "西恩納貝殼形斜坡「田野廣場」與曼吉亞塔樓" }
      ],
      transport: "佛羅倫斯往南約 87 公里至西恩納（山腳下車步行上坡進老城）；下午往南約 234 公里至羅馬。",
      paragraphs: [
        "西恩納在中世紀是與佛羅倫斯分庭抗禮的強盛城邦，紅磚歷史中心（1995 世界遺產）完整保留中世紀街巷格局。核心<strong>田野廣場（Piazza del Campo）</strong>呈貝殼扇形斜坡，白石條分為 9 區紀念「九人議會」，每年夏天的傳統賽馬節（Palio）即沿廣場邊緣奔馳。",
        "廣場高處有 1419 年建成的<strong>歡樂噴泉</strong>，低處市政廳旁矗立 102 公尺高的<strong>曼吉亞塔樓</strong>；步行數分鐘即達內外皆為黑白條紋大理石的<strong>西恩納大教堂</strong>（此站為下車拍照，入內需另購票）。"
      ],
      callouts: [
        {
          type: "photo",
          title: "拍照點",
          body: "站在田野廣場最上緣往下拍，能把扇形紅磚地面、市政廳與高塔一次收進畫面；拍大教堂正面需退到廣場邊緣。"
        },
        {
          type: "spare",
          title: "旅人心得 ＆ 有空檔的話",
          body: "老字號咖啡甜點店 <strong>Nannini</strong> 可站吧台點濃縮咖啡配一片 13 世紀傳承至今的堅果蜂蜜蛋糕<strong>潘芙蕾（Panforte）</strong>或入口即化的<strong>杏仁餅（Ricciarelli）</strong>。"
        }
      ],
      meals: "午餐：托斯卡尼燉雞 ｜ 晚餐：義式料理",
      hotelNote: "羅馬市中心北側五星飯店（三選一，連住兩晚）：",
      hotels: [
        {
          name: "Grand Hotel Palace Rome",
          stars: 5,
          image: "assets/images/hotels/rome-grand-palace.jpg",
          url: "https://www.millenniumhotels.com/zh-tw/rome/grand-hotel-palace-rome",
          desc: "位於威尼托街、美國大使館對面，步行至西班牙階梯約 10 分鐘、Barberini 地鐵站 5 分鐘。"
        },
        {
          name: "Sina Bernini Bristol",
          stars: 5,
          image: "assets/images/hotels/rome-sina-bernini.jpg",
          url: "https://www.marriott.com/it/hotels/romab-sina-bernini-bristol-autograph-collection/",
          desc: "坐落巴貝里尼廣場上，介於西班牙階梯、許願池與威尼托街之間。"
        },
        {
          name: "art’otel Rome Via Veneto",
          stars: 5,
          image: "assets/images/hotels/rome-artotel.jpg",
          url: "https://www.radissonhotels.com/en-us/hotels/artotel-rome-via-veneto",
          desc: "位於薩盧斯提烏斯廣場一帶，距離西班牙階梯約 1.3 公里、許願池約 1.5 公里。"
        }
      ]
    },
    {
      id: "day-0206",
      part: "PART 4",
      date: "2/6（六）",
      shortLabel: "2/6 羅馬・梵蒂岡",
      title: "梵蒂岡聖彼得大教堂・羅馬競技場・許願池",
      links: [
        { label: "聖彼得大教堂官網", url: "https://www.basilicasanpietro.va/en/" },
        { label: "羅馬競技場官網", url: "https://colosseo.it/area/colosseo/" },
        { label: "許願池地圖", url: "https://www.google.com/maps/search/?api=1&query=Fontana+di+Trevi%2C+Roma" },
        { label: "西班牙階梯地圖", url: "https://www.google.com/maps/search/?api=1&query=Scalinata+di+Trinit%C3%A0+dei+Monti%2C+Roma" }
      ],
      images: [
        { src: "assets/images/spots/10-st-peters.jpg", caption: "梵蒂岡聖彼得大教堂與聖彼得廣場柱廊" },
        { src: "assets/images/spots/08-colosseum.jpg", caption: "古羅馬競技場（Colosseo）外觀" },
        { src: "assets/images/spots/09-trevi.jpg", caption: "特雷維噴泉（許願池 Fontana di Trevi）" }
      ],
      paragraphs: [
        "上午前往世界最小國度<strong>梵蒂岡</strong>，入內參觀世界內部面積最大的<strong>聖彼得大教堂</strong>（2/6 為週六，避開週三教宗接見與週日彌撒管制）：進門右手邊第一小堂即為米開朗基羅唯一簽名傑作<strong>《聖殤》（Pietà）</strong>；中央主祭壇上方是貝尼尼近 29 公尺高的<strong>青銅華蓋</strong>與 136 公尺高圓頂；外有貝尼尼雙弧柱廊環抱的<strong>聖彼得廣場</strong>與彩色條紋制服的<strong>瑞士衛隊</strong>。",
        "下午羅馬市區巡禮：西元 80 年啟用、可容納 5 萬人的<strong>羅馬競技場</strong>與旁邊 315 年落成的<strong>君士坦丁凱旋門</strong>（外部拍照）；接著前往巴洛克經典<strong>許願池</strong>（背對水池右手持幣從左肩往後拋，祈願重返羅馬，池內硬幣全數捐作慈善），最後造訪 135 階的<strong>西班牙階梯</strong>與階下的<strong>破船噴泉</strong>。"
      ],
      callouts: [
        {
          type: "warn",
          title: "梵蒂岡安檢與服裝規定",
          body: "<mark>禁露肩、禁穿拖鞋與短褲、裙長須過膝</mark>；腳架、尖銳金屬物與中大型背包皆禁止攜入，當天請背隨身小包過機場級安檢。"
        },
        {
          type: "warn",
          title: "2026 新制：許願池門票 2 歐元 ＆ 西班牙階梯禁坐令",
          body: "<strong>許願池：</strong>2026 年 2 月起走下台階到池邊須購票 <mark>2 歐元（約 72 元，週末 9:00–22:00 收費，現場只收卡）</mark>，且禁止坐大理石池邊與飲食。<br><strong>西班牙階梯：</strong>2019 年起全面禁止坐在台階上，違者重罰 <mark>250 歐元（約 9,000 元）</mark>。"
        },
        {
          type: "photo",
          title: "拍照點",
          body: "競技場最經典機位在地鐵站後方 <strong>Via Nicola Salvi 階梯高處</strong>，整排拱門可填滿畫面；西班牙階梯從破船噴泉往仰拍可連同雙塔教堂一併入鏡。"
        },
        {
          type: "spare",
          title: "有空檔的話",
          body: "萬神殿旁的<strong>金杯咖啡（Tazza d'Oro，Via degli Orfani 84）</strong>可買咖啡豆（焙炒豆免檢疫）；協和大道老字號宗教用品店的玫瑰念珠通常比博物館商店實惠。"
        }
      ],
      meals: "午餐：中式七菜一湯 ｜ 晚餐：龍蝦義大利麵配餐酒（續住羅馬同飯店）"
    },
    {
      id: "day-0207",
      part: "PART 4",
      date: "2/7（日）– 2/8（一）",
      shortLabel: "2/7–8 退稅回程",
      title: "羅馬機場退稅・平安返抵桃園",
      badges: ["CI76 10:25 起飛", "2/8 05:35 抵桃機"],
      paragraphs: [
        "2/7 早上享用飯店早餐或外帶早餐盒前往羅馬機場，搭乘中華航空 <strong>CI76 10:25 起飛</strong>；於 <strong>2/8（一）清晨 05:35 返抵桃園機場</strong>，剛好銜接春節連假。"
      ],
      callouts: [
        {
          type: "tip",
          title: "退稅門檻與單據準備",
          body: "同一家店當日消費滿 <mark>70.01 歐元（約 2,500 元）</mark>即可退稅。結帳時出示護照請店員開立退稅單；退稅品須保持<strong>全新未使用、留存吊牌與包裝</strong>。收到退稅單先用手機拍照留底。"
        },
        {
          type: "warn",
          title: "羅馬機場退稅動線（託運 vs 手提）",
          body: "<strong>若退稅品要託運：</strong>先到航空櫃台報到聲明有退稅物、領登機證後<strong>連同行李帶去海關／退稅櫃台電子掃碼驗證</strong>，完成後再回櫃台託運（T3 退稅櫃台在 196–225 報到櫃台附近；T1 在 111–140 附近）。<br><strong>若放手提行李：</strong>通過安檢出境後再辦（液體超過 100ml 不可手提）。羅馬機場退稅排隊常需 45–60 分鐘，退信用卡約 1–3 週入帳且手續費低於領現金。"
        }
      ]
    }
  ],

  souvenirRules: {
    customs: "<strong>嚴禁與檢疫：</strong><mark>火腿、臘腸、香腸等肉製品（含真空包裝）無檢疫證明嚴禁攜入</mark>，未申報最高罰 100 萬元（疫區豬肉首犯罰 20 萬），不買最保險；<strong>新鮮水果禁止攜入</strong>。<br><strong>可帶免檢疫：</strong>乳酪、起司、保久乳、果醬、果乾、焙炒咖啡豆免檢疫。動植物產品總重限 <strong>6 公斤</strong>；年滿 18 歲免稅酒限 <strong>1.5 公升</strong>；行李免稅總額 2 萬元內。不確定請走紅線誠實申報。",
    liquids: "檸檬酒、葡萄酒、橄欖油、巴薩米克醋、青醬、香水等超過 <strong>100ml</strong> 的液體與醬料，一律須用衣物包妥放入<strong>託運行李</strong>。"
  },

  souvenirCategories: [
    { id: "all", name: "全部" },
    { id: "saved", name: "必買清單" },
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
    { id: "s-magnet", cat: "anywhere", city: "隨處可買", name: "磁鐵、鑰匙圈", price: "約 70–110 元（2–3 歐元）", image: "assets/images/souvenirs/magnets.jpg", desc: "景點旁攤位最貴；一次買 5 個或 10 個可請老闆算優惠價。" },
    { id: "s-postcard", cat: "anywhere", city: "隨處可買", name: "明信片", price: "約 40–70 元（1–2 歐元）", desc: "郵票需另外購買（認明官方郵局 Poste Italiane 投遞最穩妥）。" },
    { id: "s-baci", cat: "anywhere", city: "隨處可買", name: "Baci 榛果巧克力、Pocket Coffee", price: "一件約 40–110 元（1–3 歐元）", image: "assets/images/souvenirs/baci.jpg", desc: "超市購買最划算；冬季限定的 Pocket Coffee 內含真正濃縮咖啡液。" },
    { id: "s-pods", cat: "anywhere", city: "隨處可買", name: "義式膠囊咖啡", price: "一盒約 70–110 元（2–3 歐元）", image: "assets/images/souvenirs/coffee-pods.jpg", desc: "超市有大量相容 Nespresso 機型的義大利品牌款式。" },
    { id: "s-oil", cat: "anywhere", city: "隨處可買", name: "橄欖油、巴薩米克醋", price: "約 180–540 元（5–15 歐元）", image: "assets/images/souvenirs/olive-oil-balsamic.jpg", tag: "需託運", desc: "玻璃瓶裝液體超過 100ml 務必用厚衣物包妥放託運行李。" },
    { id: "s-nesti", cat: "anywhere", city: "隨處可買", name: "Nesti Dante 手工植物香皂", price: "約 110–180 元（3–5 歐元）", image: "assets/images/souvenirs/nesti-dante.jpg", desc: "佛羅倫斯發源品牌，在佛羅倫斯買通常比羅馬略便宜。" },
    { id: "s-civita", cat: "civita", city: "天空之城", name: "Acqua di Civita 香水", price: "依現場容量標價", tag: "需託運", desc: "白露里治奧古城內小店販售的在地限定香氛。" },
    { id: "s-limoncino", cat: "cinqueterre", city: "五漁村", name: "檸檬酒 Limoncino", price: "約 200–640 元（5.5–17.8 歐元，100–700ml）", image: "assets/images/souvenirs/limoncino.jpg", tag: "需託運", desc: "里奧馬焦雷 Cantina Cinque Terre 合作社或蒙特羅索 Pesto Lab（Via Roma 35）皆有售。" },
    { id: "s-sciacchetra", cat: "cinqueterre", city: "五漁村", name: "Sciacchetrà 風乾甜白酒", price: "約 2,500–5,400 元（70–150 歐元，375ml）", image: "assets/images/souvenirs/sciacchetra.jpg", tag: "認官方封條", desc: "五漁村梯田珍釀，認明瓶口官方紙封；賣 15 歐元左右的多半非真品。" },
    { id: "s-ctwine", cat: "cinqueterre", city: "五漁村", name: "五漁村不甜白酒", price: "約 540–1,260 元（15–35 歐元）", image: "assets/images/souvenirs/cinque-terre-wine.jpg", tag: "需託運", desc: "海風吹拂的海岸葡萄園釀造，口感帶有迷人微鹹礦物感。" },
    { id: "s-pesto", cat: "cinqueterre", city: "五漁村", name: "利古里亞青醬、蒙特羅索醃鯷魚", price: "依現場包裝標價", image: "assets/images/souvenirs/pesto-anchovy.jpg", tag: "需託運", desc: "村內雜貨店可尋寶，醃鯷魚是蒙特羅索名產（冬季留意營業時間）。" },
    { id: "s-amaretti", cat: "milan", city: "米蘭", name: "杏仁餅 Amaretti", price: "一罐約 180 元（約 5 歐元）", image: "assets/images/souvenirs/amaretti.jpg", desc: "經典鐵罐包裝好看耐放，比大教堂周邊普通紀念品實在。" },
    { id: "s-panettone", cat: "milan", city: "米蘭", name: "潘娜朵尼水果麵包 Panettone", price: "依老店款式標價", image: "assets/images/souvenirs/panettone.jpg", desc: "Marchesi、Cova、Peck 等百年老店手工款可保存數週，建議手提才不會壓扁。" },
    { id: "s-kiko", cat: "milan", city: "米蘭", name: "KIKO Milano 彩妝", price: "平價好入手", desc: "米蘭起家的國民彩妝品牌，口紅與眼影很受歡迎。" },
    { id: "s-mask", cat: "venice", city: "威尼斯", name: "手工紙漿面具", price: "約 2,900–14,400 元（80–400 歐元）", image: "assets/images/souvenirs/venice-mask.jpg", tag: "辨別真偽", desc: "真品看得到手繪筆刷痕與金箔（推薦名店 Ca' Macana）；表面光滑一致、5–20 歐元的是塑膠製品。" },
    { id: "s-murano", cat: "venice", city: "威尼斯", name: "慕拉諾玻璃 Murano Glass", price: "依工藝價差大", image: "assets/images/souvenirs/murano-glass.jpg", tag: "認雷射標章", desc: "認明 Vetro Artistico Murano 官方序號雷射貼紙與授權櫥窗標誌；路邊低價攤位多為仿品。" },
    { id: "s-paper", cat: "venice", city: "威尼斯", name: "手工大理石紋紙", price: "書籤約 140–290 元（4–8 歐元）／A4 約 8–25 歐元", image: "assets/images/souvenirs/marbled-paper.jpg", desc: "真手工每張紋路獨一無二；1–3 歐元的機器印刷紙每隔 30–40 公分花紋會重複。" },
    { id: "s-leather", cat: "florence", city: "佛羅倫斯", name: "托斯卡尼手工皮件", price: "小皮夾 35–60 歐元／中型包 180–350 歐元", image: "assets/images/souvenirs/leather.jpg", tag: "真皮三招", desc: "聖十字教堂內 Scuola del Cuoio 最可靠；市場賣 25–40 歐元多為合成皮。真皮辨法：有自然皮革香、拇指按壓皺紋 2–3 秒回彈、切邊見纖維。" },
    { id: "s-smn", cat: "florence", city: "佛羅倫斯", name: "SMN 聖瑪莉亞諾維拉百年藥局香皂", price: "單顆約 430 元（12 歐元）／三入盒約 30 歐元", image: "assets/images/souvenirs/smn-soap.jpg", desc: "本店在 Via della Scala 16（近車站），定價比海外與部分分店實惠，滿額可直接在店內開退稅單。" },
    { id: "s-tutto", cat: "florence", city: "佛羅倫斯", name: "Tutto 99 cent 百元店小物", price: "一件約 36 元（0.99 歐元）", desc: "買磁鐵與分送同事的小紀念品非常便宜。" },
    { id: "s-panforte", cat: "siena", city: "西恩納", name: "潘芙蕾堅果香料餅 Panforte", price: "一個約 360–900 元（10–25 歐元）", image: "assets/images/souvenirs/panforte.jpg", tag: "認 IGP 標誌", desc: "認明藍黃色 IGP 地理標示，可常溫放數個月最適合帶回台灣；Antica Drogheria Manganelli 可試吃。" },
    { id: "s-ricciarelli", cat: "siena", city: "西恩納", name: "西恩納軟杏仁餅 Ricciarelli", price: "每公斤約 900–1,260 元（25–35 歐元）", image: "assets/images/souvenirs/ricciarelli.jpg", desc: "表面覆糖粉裂紋、入口鬆軟杏仁香濃（大教堂旁 Pasticceria Bini 有名），較不耐放建議早點享用。" },
    { id: "s-tazzadoro", cat: "rome", city: "羅馬・梵蒂岡", name: "金杯咖啡豆 Tazza d'Oro", price: "250g 約 220 元（約 6 歐元）", desc: "位於萬神殿旁 Via degli Orfani 84；女王咖啡豆與巧克力咖啡豆最受歡迎，焙炒豆免檢疫。" },
    { id: "s-rosary", cat: "rome", city: "羅馬・梵蒂岡", name: "梵蒂岡玫瑰念珠", price: "木／玻璃 15–40 歐元；純銀 80 歐元起", image: "assets/images/souvenirs/rosary.jpg", desc: "協和大道上的老字號宗教用品店通常比博物館內便宜，避開路邊臨時攤位。" },
    { id: "s-romestall", cat: "rome", city: "羅馬・梵蒂岡", name: "街邊紀念小物", price: "約 36 元起（1 歐元起）", desc: "造型磁鐵、雕花湯匙、迷你水晶球等平價紀念品。" }
  ],

  sources: [
    "每日行程、餐食、住宿與天候退費規定：東南旅遊行程頁 GFG0000034768（2026/12/18–19 讀取）；航班時間依機票資訊（CI75 / CI76）。",
    "氣候與日落：義大利空軍氣象局均值（currentresults 整理）、sunrisesunset.io；台幣換算依臺灣銀行歐元現金賣出價抓整數 1 歐元 ≈ 36 元。",
    "法規與門票：羅馬觀光局 Turismo Roma（許願池 2026 年 2 月新制門票 2 歐元）、威尼斯市政府禁止行為公告、Planet 與 Prive 羅馬機場退稅指南、財政部關務署臺北關與防檢署入境檢疫規定。",
    "攝影與圖像授權（Wikimedia Commons / CC 授權與公有領域）：天空之城 Mlauram (CC BY-SA 4.0)、比薩斜塔 Arne Müseler (CC BY-SA 3.0 DE)、馬納羅拉 Vald0506 (CC BY 4.0)、米蘭大教堂 NahidSultan (CC BY-SA 4.0)、貢多拉 Zxb (CC BY-SA 3.0)、聖母百花大教堂 Vyacheslav Argenberg (CC BY 4.0)、田野廣場 Krzysztof Wysocki (CC BY-SA 3.0)、競技場 Mattia.masala (CC0)、許願池 Diliff (CC BY 3.0)、聖彼得大教堂 Alvesgaspar (CC BY-SA 4.0)；伴手禮示意照取自維基共享資源各原作者（詳見完整版 PDF 第 31–32 頁），飯店外觀小圖供行前參考。"
  ]
};
