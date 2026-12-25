'use strict';

// Curated archive of 1,000 verified scientific accidents, cosmic origins, and historical turning points.
// First 120 entries preserve exact v001 IDs and ordering; entries 121-1000 expand all 8 tags to 125 each.
// Narrative text is crafted in Traditional Chinese (zh) and English (en); UI shell supports 18 languages.
const SERENDIPITY_ENTRIES = [
  {
    id: "cmb-pigeon-droppings",
    year: "1964",
    tag: "cosmos",
    title: {
      zh: "擦掉鴿糞後仍在響的宇宙低語",
      en: "Cosmic Static Behind the Pigeon Droppings"
    },
    story: {
      zh: "彭齊亞斯與威爾遜在貝爾實驗室清除了號角天線裡的鴿子與白色糞便，卻仍測得來自四面八方的微弱雜訊。這份無法消除的 2.7 K 雜音，竟是大爆炸後 38 萬年留下的宇宙微波背景輻射。",
      en: "After scrubbing pigeons and droppings from their Bell Labs horn antenna, Penzias and Wilson still heard faint hiss from every direction. That stubborn 2.7 K static turned out to be the microwave afterglow of the Big Bang."
    },
    source: {
      zh: "1964 · 紐澤西州荷姆德爾貝爾實驗室 · Arno Penzias & Robert Wilson（1978 諾貝爾物理學獎）",
      en: "1964 · Bell Labs, Holmdel · Arno Penzias & Robert Wilson (1978 Nobel Prize)"
    },
    query: "\"Penzias\" \"Wilson\" cosmic microwave background pigeon droppings 1964"
  },
  {
    id: "supernova-iron-blood",
    year: "1957",
    tag: "cosmos",
    title: {
      zh: "血液裡的鐵曾在一顆恆星死去時誕生",
      en: "The Iron in Blood Was Forged in Dying Stars"
    },
    story: {
      zh: "大爆炸幾乎只留下了氫與氦，無法造出構成血紅素的鐵。1957 年的 B2FH 論文系統論證：人體攜帶氧氣的鐵原子，主要是在超新星爆發與白矮星爆炸的核合成中被鑄造並拋向星際。",
      en: "The Big Bang produced almost only hydrogen and helium, leaving no room for hemoglobin. The 1957 B2FH paper demonstrated that the iron carrying oxygen in human blood was forged in dying stars and scattered by supernovae."
    },
    source: {
      zh: "1957 · B2FH 論文《恆星中的元素合成》 · Burbidge, Burbidge, Fowler & Hoyle",
      en: "1957 · B2FH paper, Reviews of Modern Physics · Burbidge, Burbidge, Fowler & Hoyle"
    },
    query: "\"B2FH\" paper 1957 supernova iron nucleosynthesis"
  },
  {
    id: "pulsar-little-green-men",
    year: "1967",
    tag: "cosmos",
    title: {
      zh: "紙捲上每隔 1.337 秒跳動一次的訊號",
      en: "A Pulse Every 1.337 Seconds on Chart Paper"
    },
    story: {
      zh: "研究生喬絲琳·貝爾在數公里長的無線電紀錄紙上，挑出一串過於精準而曾被戲稱為「小綠人」的脈衝。那並非外星燈塔，而是人類首次確認快速自轉的緻密中子星——脈衝星。",
      en: "Scrolling through miles of radio chart paper, graduate student Jocelyn Bell flagged a repeating spike nicknamed \"Little Green Men.\" It was not an alien beacon, but the first observed pulsar — a rapidly spinning neutron star."
    },
    source: {
      zh: "1967 · 英國劍橋卡文迪什實驗室 · Jocelyn Bell Burnell（PSR B1919+21）",
      en: "1967 · Cavendish Laboratory, Cambridge · Jocelyn Bell Burnell (PSR B1919+21)"
    },
    query: "\"Jocelyn Bell Burnell\" pulsar \"LGM-1\" 1967"
  },
  {
    id: "neptune-math-prediction",
    year: "1846",
    tag: "cosmos",
    title: {
      zh: "用筆尖在紙上先找到的行星",
      en: "A Planet Found First on Paper"
    },
    story: {
      zh: "天王星軌道總與牛頓力學計算有些許偏差，天文學家因此推算外側應藏著未知天體。勒維耶把座標寄往柏林天文台，加勒當晚對準星空，僅在預測位置不到 1 度處看見海王星。",
      en: "Tiny deviations in the orbit of Uranus defied Newtonian tables, hinting at an unseen pull. When Urbain Le Verrier mailed his coordinates to Berlin Observatory, Johann Galle spotted Neptune that very night less than a degree away."
    },
    source: {
      zh: "1846 · 巴黎與柏林天文台 · Urbain Le Verrier & Johann Gottfried Galle",
      en: "1846 · Paris & Berlin Observatories · Urbain Le Verrier & Johann Gottfried Galle"
    },
    query: "discovery of Neptune 1846 Le Verrier Galle orbit"
  },
  {
    id: "uranus-comet-mistake",
    year: "1781",
    tag: "cosmos",
    title: {
      zh: "原本被登記為彗星的太陽系第七顆行星",
      en: "A New Planet Logged as a Comet"
    },
    story: {
      zh: "業餘天文學家赫歇爾用自製反射望遠鏡搜尋雙星，在雙子座看見一顆模糊光盤，直覺記為彗星。隨著軌道算出來是近似圓形，人類自遠古以來第一次將太陽系邊界推向外太空。",
      en: "Scanning for double stars with a homemade reflector, musician William Herschel noted a fuzzy disk and logged it as a comet. Its nearly circular orbit soon doubled the known span of the Solar System."
    },
    source: {
      zh: "1781 · 英國巴斯 · William Herschel（後命名為 Uranus）",
      en: "1781 · Bath, England · William Herschel (later named Uranus)"
    },
    query: "\"William Herschel\" Uranus comet discovery 1781"
  },
  {
    id: "ceres-lost-asteroid",
    year: "1801",
    tag: "cosmos",
    title: {
      zh: "消失在太陽背後又被數學撈回的穀神星",
      en: "The Lost Dwarf Planet Recovered by Math"
    },
    story: {
      zh: "皮亞齊編撰星表時意外發現穀神星，但觀測數週後它就隱沒進太陽耀光裡。24 歲的高斯僅憑零星數據發明最小平方法重新算出軌道，天文學家在年底順利於預測處將它尋回。",
      en: "Giuseppe Piazzi spotted Ceres while compiling a star catalog, only to lose it in the Sun’s glare weeks later. At 24, Carl Friedrich Gauss used sparse observations to calculate its orbit, leading astronomers right back to it."
    },
    source: {
      zh: "1801 · 巴勒莫天文台與哥廷根 · Giuseppe Piazzi & Carl Friedrich Gauss",
      en: "1801 · Palermo & Göttingen · Giuseppe Piazzi & Carl Friedrich Gauss"
    },
    query: "Ceres 1801 Piazzi Gauss least squares orbit"
  },
  {
    id: "halley-orbit-return",
    year: "1705",
    tag: "cosmos",
    title: {
      zh: "三顆看似獨立的彗星其實是同一位常客",
      en: "Three Separate Comets Were One Returning Visitor"
    },
    story: {
      zh: "愛德蒙·哈雷比對歷史星表時發現，1531、1607 與 1682 年出現的大彗星擁有幾乎相同的軌道參數。他大膽預言它會在 1758 年歸來；彗星準時現身，把偶發天災變成了可計算的週期律。",
      en: "Comparing historical records, Edmond Halley noticed the comets of 1531, 1607, and 1682 shared nearly identical orbits. When the comet returned on schedule in 1758, dreaded omens became predictable orbital mechanics."
    },
    source: {
      zh: "1705 · 倫敦皇家學會 · Edmond Halley（《彗星天文學論說》）",
      en: "1705 · Royal Society, London · Edmond Halley (Synopsis of the Astronomy of Comets)"
    },
    query: "Edmond Halley 1705 comet 1531 1607 1682 prediction"
  },
  {
    id: "jupiter-moons-speed-of-light",
    year: "1676",
    tag: "cosmos",
    title: {
      zh: "木衛一總是遲到，暴露出光的速度上限",
      en: "A Moon Running Late Revealed the Speed of Light"
    },
    story: {
      zh: "天文學家原先以為木衛一繞行時間能當成宇宙級標準時鐘，羅默卻發現當地球遠離木星時蝕象會越變越晚。這個 22 分鐘的累計落差，首次證明連光也需要時間橫越太空。",
      en: "Astronomers hoped Jupiter’s moon Io would act as a universal clock, yet Ole Rømer saw its eclipses arrive progressively late as Earth moved away. That delay proved light does not travel instantaneously."
    },
    source: {
      zh: "1676 · 巴黎天文台 · Ole Rømer（觀測木衛一 Io 蝕週期）",
      en: "1676 · Paris Observatory · Ole Rømer (Io eclipse timing)"
    },
    query: "Ole Romer 1676 speed of light Io eclipses"
  },
  {
    id: "dark-matter-rotation-curves",
    year: "1970",
    tag: "cosmos",
    title: {
      zh: "沒有飛散出去的外圍星光",
      en: "Outer Stars Refusing to Slow Down"
    },
    story: {
      zh: "薇拉·魯賓與肯特·福特原想測量螺旋星系的旋轉速度，以為越靠外側恆星會轉得越慢。但曲線竟然一路保持平坦，顯示可見星辰背後還包裹著大量看不見的引力質量——暗物質。",
      en: "Measuring spiral galaxies, Vera Rubin and Kent Ford expected outer stars to orbit more slowly like distant planets. Instead, speeds stayed flat, offering compelling evidence that unseen dark matter holds galaxies together."
    },
    source: {
      zh: "1970 · 卡內基研究所 · Vera Rubin & Kent Ford（仙女座星系 M31 觀測）",
      en: "1970 · Carnegie Institution · Vera Rubin & Kent Ford (Andromeda M31)"
    },
    query: "Vera Rubin Kent Ford 1970 galaxy rotation curves dark matter"
  },
  {
    id: "cosmic-expansion-acceleration",
    year: "1998",
    tag: "cosmos",
    title: {
      zh: "原本想算宇宙何時煞車，卻測出正在加速",
      en: "Searching for Cosmic Braking, Finding Acceleration"
    },
    story: {
      zh: "兩組獨立團隊觀測遙遠 Ia 型超新星，本打算量測重力讓宇宙膨脹減緩的幅度。結果遠方超新星比預期更暗更遠，揭示宇宙正在加速張開，促使物理學重新引入「暗能量」。",
      en: "Two rival teams tracked distant Type Ia supernovae expecting gravity to be slowing cosmic expansion. Instead, the explosions looked fainter than predicted, showing expansion is accelerating under what we call dark energy."
    },
    source: {
      zh: "1998 · Perlmutter, Schmidt & Riess 團隊（2011 諾貝爾物理學獎）",
      en: "1998 · Supernova Cosmology Project & High-Z Team (2011 Nobel Prize)"
    },
    query: "1998 accelerating universe Type Ia supernovae Perlmutter Schmidt Riess"
  },
  {
    id: "vela-gamma-ray-bursts",
    year: "1967",
    tag: "cosmos",
    title: {
      zh: "監測核試爆的衛星聽見了星辰崩塌",
      en: "Nuclear-Watch Satellites Caught Collapsing Stars"
    },
    story: {
      zh: "美國發射 Vela 衛星群原本只為抓捕秘密核試，卻多次收到短促而猛烈的伽瑪射線閃光。逐一排除地球與太陽後，科學家才驚覺它們來自億萬光年外極端天體的最後一搏。",
      en: "Cold War Vela satellites were built to catch secret nuclear tests, not do astronomy. After ruling out Earth and the Sun, researchers realized the intense gamma-ray flashes came from cataclysmic events deep in space."
    },
    source: {
      zh: "1967（1973 解密發表） · 洛斯阿拉莫斯國家實驗室 · Ray Klebesadel 等",
      en: "1967 (published 1973) · Los Alamos National Laboratory · Ray Klebesadel et al."
    },
    query: "Vela satellites gamma-ray bursts 1967 1973 Klebesadel"
  },
  {
    id: "quasar-redshift-surprise",
    year: "1963",
    tag: "cosmos",
    title: {
      zh: "一顆看起來像普通藍星的遙遠巨獸",
      en: "An Ordinary Blue Star That Turned Out Billions of Light-Years Away"
    },
    story: {
      zh: "電波源 3C 273 的光譜線怎麼都對不上已知元素，天文學家一度困惑不已。施密特靈光一閃把整組氫譜線向右移動 16% 紅移，這才明白它是遠在二十餘億光年外、亮度抵得上整座星系的類星體。",
      en: "The optical spectrum of radio source 3C 273 refused to match any known element. Maarten Schmidt finally recognized familiar hydrogen lines shifted 16 percent redward, unveiling quasars shining from across billions of light-years."
    },
    source: {
      zh: "1963 · 帕洛瑪天文台 · Maarten Schmidt（3C 273 光譜解讀）",
      en: "1963 · Palomar Observatory · Maarten Schmidt (3C 273 spectrum)"
    },
    query: "Maarten Schmidt 1963 quasar 3C 273 redshift"
  },
  {
    id: "exoplanet-51-pegasi-b",
    year: "1995",
    tag: "cosmos",
    title: {
      zh: "貼著恆星狂奔四天一年的巨型氣體行星",
      en: "A Giant Planet Orbiting in Four Days"
    },
    story: {
      zh: "依照太陽系教科書的經驗，氣體巨行星只會乖乖待在寒冷外圍。然而馬約爾與奎洛茲觀測到的飛馬座 51b 竟與太陽般大小的恆星貼身繞行，徹底打破人類對行星系統長相的單一想像。",
      en: "Based on our own Solar System, astronomers expected gas giants to live far from their stars. Finding 51 Pegasi b whipping around a Sun-like star every four days overturned centuries of planet-formation assumptions."
    },
    source: {
      zh: "1995 · 上普羅旺斯天文台 · Michel Mayor & Didier Queloz（2019 諾貝爾物理學獎）",
      en: "1995 · Haute-Provence Observatory · Michel Mayor & Didier Queloz (2019 Nobel Prize)"
    },
    query: "51 Pegasi b 1995 Mayor Queloz exoplanet hot Jupiter"
  },
  {
    id: "solar-neutrino-oscillation",
    year: "1968",
    tag: "cosmos",
    title: {
      zh: "少掉三分之二的微中子，替物理學添上質量",
      en: "Two-Thirds of Solar Neutrinos Seemed to Vanish"
    },
    story: {
      zh: "戴維斯在金礦深處架設裝滿乾洗液的大槽來抓太陽微中子，結果只抓到理論值的三分之一。起初人人懷疑實驗漏算，直到後來證實微中子在旅途中會「變身」，代表它們並非零質量。",
      en: "Deep in a gold mine, Ray Davis filled a tank with dry-cleaning fluid to catch solar neutrinos and detected only a third of the expected number. Rather than an error, neutrinos were changing flavors in flight — proving they carry mass."
    },
    source: {
      zh: "1968 · 南達科他州霍姆斯特克金礦 · Raymond Davis Jr.（2002 諾貝爾物理學獎）",
      en: "1968 · Homestake Gold Mine · Raymond Davis Jr. (2002 Nobel Prize)"
    },
    query: "Homestake experiment 1968 solar neutrino problem Ray Davis"
  },
  {
    id: "tunguska-meteor-airburst",
    year: "1908",
    tag: "cosmos",
    title: {
      zh: "夷平兩千平方公里森林卻沒留下一座隕石坑",
      en: "Two Thousand Square Kilometers Flattened Without a Crater"
    },
    story: {
      zh: "西伯利亞通古斯上空傳來震耳巨響，數千萬棵樹木呈放射狀倒下，探險隊苦尋多年卻找不到坑洞與巨大隕石塊。後來物理模型證實，那是小行星在數公里高空解體釋放能量的「空氣爆炸」。",
      en: "An explosion over Siberia flattened tens of millions of trees in a radial pattern, yet expeditions found no impact crater. Decades later, modeling showed a stony asteroid or comet fragment had shattered mid-air as an airburst."
    },
    source: {
      zh: "1908 · 俄羅斯通古斯河流域 · Leonid Kulik（1927 首次科考）",
      en: "1908 · Tunguska, Siberia · Leonid Kulik (first expedition 1927)"
    },
    query: "Tunguska event 1908 airburst no crater Kulik"
  },
  {
    id: "solar-corona-helium",
    year: "1868",
    tag: "cosmos",
    title: {
      zh: "先在太陽上找到名字，27 年後才在地球挖出來",
      en: "An Element Discovered on the Sun Before Earth"
    },
    story: {
      zh: "觀測日全食色球層光譜時，法國與英國學者同時發現一條不屬於地球任何已知物質的明黃譜線，遂以希臘太陽神 Helios 命名。直到 1895 年，科學家才在地球鈾礦氣體中真正收集到氦。",
      en: "During a solar eclipse, spectroscopists spotted an unknown bright yellow line and named the element helium after Helios, the Greek sun god. Twenty-seven years passed before chemists finally isolated it on Earth from uranium ore."
    },
    source: {
      zh: "1868 · 印度貢土爾與倫敦 · Pierre Janssen & Norman Lockyer",
      en: "1868 · Guntur & London · Pierre Janssen & Norman Lockyer"
    },
    query: "helium discovery 1868 solar eclipse Janssen Lockyer"
  },
  {
    id: "x-rays-barium-screen",
    year: "1895",
    tag: "physics",
    title: {
      zh: "黑紙都擋不住的那片螢光微亮",
      en: "The Fluorescent Glow Behind Black Cardboard"
    },
    story: {
      zh: "倫琴用厚黑紙包緊陰極射線管測試漏光，卻發現數呎外一塊塗布鉑氰化鋇的螢幕跟著發亮。他給這股能穿透皮肉卻被骨頭擋住的未知射線取了代數符號「X」，從此改變整個醫學診斷。",
      en: "Wrapping a cathode-ray tube in thick black cardboard, Wilhelm Röntgen noticed a coated screen across the room faintly glowing. Unable to identify the rays that pierced flesh yet stopped at bone, he simply called them X."
    },
    source: {
      zh: "1895 · 德國符茲堡大學 · Wilhelm Conrad Röntgen（1901 首屆諾貝爾物理學獎）",
      en: "1895 · University of Würzburg · Wilhelm Röntgen (1901 Nobel Prize)"
    },
    query: "Wilhelm Rontgen 1895 X-rays barium platinocyanide screen"
  },
  {
    id: "radioactivity-cloudy-drawer",
    year: "1896",
    tag: "physics",
    title: {
      zh: "巴黎連日陰天，底片在抽屜裡自己曝光了",
      en: "Cloudy Paris Skies Exposed a Plate in the Dark"
    },
    story: {
      zh: "貝克勒以為鈾鹽要先曬過太陽才會發出類似 X 光的射線，恰好二月陰天不斷，他只好把鈾鹽與包黑紙的底片一起塞進抽屜。幾天後出於習慣沖洗底片，竟然印出清晰的鈾鹽輪廓，揭開自發放射性。",
      en: "Assuming uranium salts needed sunlight to emit X-ray-like glow, Henri Becquerel tucked a sample and wrapped photographic plate into a drawer during cloudy days. Developing it anyway revealed a crisp silhouette — spontaneous radioactivity."
    },
    source: {
      zh: "1896 · 巴黎自然歷史博物館 · Henri Becquerel（1903 諾貝爾物理學獎）",
      en: "1896 · Muséum national d’Histoire naturelle, Paris · Henri Becquerel"
    },
    query: "Henri Becquerel 1896 radioactivity cloudy drawer uranium plate"
  },
  {
    id: "oersted-compass-wire",
    year: "1820",
    tag: "physics",
    title: {
      zh: "講台旁一隻突然轉頭的指南針",
      en: "A Compass Needle Twitching Beside a Live Wire"
    },
    story: {
      zh: "物理教授厄斯特原本在課堂上示範通電導線發熱，桌上恰好放著一具磁羅盤。當電流接通的瞬間，指針悄悄偏離了北方，讓長期分家的「電」與「磁」在人類眼前第一次握上了手。",
      en: "While demonstrating heat in a current-carrying wire during a lecture, Hans Christian Ørsted saw a nearby compass needle deflect from north. That brief twitch united electricity and magnetism as a single phenomenon."
    },
    source: {
      zh: "1820 · 哥本哈根大學 · Hans Christian Ørsted",
      en: "1820 · University of Copenhagen · Hans Christian Ørsted"
    },
    query: "Hans Christian Orsted 1820 compass needle electromagnetism"
  },
  {
    id: "cosmic-rays-balloon",
    year: "1912",
    tag: "physics",
    title: {
      zh: "升到五公里高空，輻射反而比地面強",
      en: "Higher Above Earth, the Radiation Grew Stronger"
    },
    story: {
      zh: "大家原先推測使驗電器漏電的輻射來自地殼岩石，升空越遠應該越安靜。維克托·赫斯搭乘開放式熱氣球升到 5300 公尺高空，讀數卻急劇翻倍，證明地球時刻沐浴在來自深空的宇宙射線中。",
      en: "Physicists expected background ionization to drop away from Earth’s rocks. Ascending to 5,300 meters in an open hydrogen balloon, Victor Hess saw readings multiply instead — proving Earth is bathed in cosmic rays from space."
    },
    source: {
      zh: "1912 · 奧地利熱氣球觀測 · Victor Francis Hess（1936 諾貝爾物理學獎）",
      en: "1912 · Balloon flight, Austria · Victor Hess (1936 Nobel Prize)"
    },
    query: "Victor Hess 1912 balloon cosmic rays 5300 meters"
  },
  {
    id: "helium-superfluidity",
    year: "1937",
    tag: "physics",
    title: {
      zh: "冷到 2.17 K，液體會自己翻越杯壁逃跑",
      en: "Below 2.17 K, Liquid Helium Climbs Out of Its Cup"
    },
    story: {
      zh: "物理學家將液態氦冷卻至絕對零度上方僅 2.17 度時，發現它的黏滯度突然消失，能毫不費力鑽過微米級縫隙甚至沿著玻璃壁往上爬行。這是量子效應首次在肉眼尺度公開現形。",
      en: "Chilled below 2.17 kelvin, liquid helium abruptly loses viscosity, slips through microscopic leaks, and creeps up container walls against gravity. Superfluidity brought quantum mechanics right into plain sight."
    },
    source: {
      zh: "1937 · 莫斯科與劍橋獨立發現 · Pyotr Kapitsa, John Allen & Don Misener",
      en: "1937 · Moscow & Cambridge · Pyotr Kapitsa, John Allen & Don Misener"
    },
    query: "liquid helium superfluidity 1937 Kapitsa Allen Misener"
  },
  {
    id: "superconductivity-mercury",
    year: "1911",
    tag: "physics",
    title: {
      zh: "水銀冷卻到 4.2 K 時電阻像跳崖一樣歸零",
      en: "Mercury’s Resistance Dropped Off a Cliff to Zero"
    },
    story: {
      zh: "當時學界爭論低溫金屬的電阻會緩慢降低還是因電子凍結而上升。昂內斯測試極純淨液態水銀時，以為儀表短路壞了——直到反覆驗證，電阻確實是在 4.2 K 一瞬間精準跌為零。",
      en: "Debating whether cold metals would slowly lose or gain resistance, Heike Kamerlingh Onnes cooled pure mercury and thought his meter had shorted out. Repeated checks confirmed electrical resistance simply vanished at 4.2 K."
    },
    source: {
      zh: "1911 · 荷蘭萊頓大學 · Heike Kamerlingh Onnes（1913 諾貝爾物理學獎）",
      en: "1911 · Leiden University · Heike Kamerlingh Onnes (1913 Nobel Prize)"
    },
    query: "Kamerlingh Onnes 1911 mercury superconductivity 4.2 K"
  },
  {
    id: "electron-diffraction-accident",
    year: "1925",
    tag: "physics",
    title: {
      zh: "烤修破裂的鎳晶體，卻意外看見電子像波一樣繞射",
      en: "Baking a Broken Nickel Target Revealed Electron Waves"
    },
    story: {
      zh: "一次液態空氣瓶炸裂震碎了戴維森與革末的真空管，他們高溫烘烤除氧化層時無意間讓鎳樣本重結晶成大片單晶。重開實驗後，反彈電子畫出了明確的干涉波紋，印證物質波假說。",
      en: "When an exploded bottle shattered their vacuum tube, Davisson and Germer baked the oxidized nickel target to clean it, accidentally turning it into large crystals. Electrons bouncing off then formed crisp diffraction peaks — confirming wave-particle duality."
    },
    source: {
      zh: "1925–1927 · 貝爾實驗室 · Clinton Davisson & Lester Germer（1937 諾貝爾獎）",
      en: "1925–1927 · Bell Labs · Clinton Davisson & Lester Germer"
    },
    query: "Davisson Germer experiment 1925 vacuum tube accident nickel"
  },
  {
    id: "brownian-motion-pollen",
    year: "1827",
    tag: "physics",
    title: {
      zh: "換成百年礦粉也照樣跳個不停的微粒",
      en: "Even Lifeless Dust Kept Dancing Under the Lens"
    },
    story: {
      zh: "植物學家羅伯特·布朗原想透過顯微鏡觀察花粉裡「有生命的微粒」，卻發現放進水裡的花崗岩細粉與埃及古灰照樣抖個不停。近八十年後，愛因斯坦證明那是肉眼看不見的水分子在四周碰撞。",
      en: "Examining pollen grains suspended in water, Robert Brown wondered if their jitter was a sign of life — until ground granite and ancient dust danced the same way. In 1905, Einstein showed unseen water molecules were jostling them."
    },
    source: {
      zh: "1827 · 倫敦 · Robert Brown（1905 Albert Einstein 定量解釋）",
      en: "1827 · London · Robert Brown (explained by Albert Einstein, 1905)"
    },
    query: "Robert Brown 1827 Brownian motion pollen granite"
  },
  {
    id: "infrared-thermometer-control",
    year: "1800",
    tag: "physics",
    title: {
      zh: "擺在彩虹光譜外的對照溫度計，讀數反而最高",
      en: "The Control Thermometer Past Red Ran Hottest"
    },
    story: {
      zh: "赫歇爾想測量七色陽光各自有多熱，便隨手在紅光外側放了一支測量室溫的對照溫度計。沒想到紅外側黑暗處升溫最劇烈，人類第一次明白眼睛所能看見的光只是極窄的一扇窗。",
      en: "Checking how much heat each prism color carried, William Herschel placed a control thermometer just beyond red to track room temperature. That darkened spot climbed highest, unveiling infrared light beyond human sight."
    },
    source: {
      zh: "1800 · 英國斯勞 · William Herschel（英國皇家學會論文）",
      en: "1800 · Slough, England · William Herschel (Royal Society)"
    },
    query: "William Herschel 1800 infrared radiation thermometer control"
  },
  {
    id: "microwave-chocolate-bar",
    year: "1945",
    tag: "physics",
    title: {
      zh: "雷達工程師口袋裡融化的一根花生巧克力",
      en: "A Melted Candy Bar Beside a Radar Magnetron"
    },
    story: {
      zh: "雷神公司工程師史賓塞站在通電的磁控管旁邊，忽然察覺口袋裡的花生巧克力棒軟成糊狀。他沒有擦掉就算，而是拿生玉米粒和生雞蛋接連測試，兩年內催生出首台商用微波爐。",
      en: "Standing near an active radar magnetron, Raytheon engineer Percy Spencer felt a peanut candy bar melt in his pocket. Instead of shrugging it off, he tested popcorn kernels and an egg, sparking the invention of the microwave oven."
    },
    source: {
      zh: "1945 · 麻州雷神公司 · Percy Spencer（Radarange 專利）",
      en: "1945 · Raytheon, Massachusetts · Percy Spencer (Radarange)"
    },
    query: "Percy Spencer 1945 microwave oven chocolate bar magnetron"
  },
  {
    id: "doppler-brass-band",
    year: "1845",
    tag: "physics",
    title: {
      zh: "請銅管樂隊搭上敞篷火車來驗證音高變化",
      en: "Putting a Brass Band on an Open Train Car"
    },
    story: {
      zh: "當時很多人懷疑「移動會改變波頻」只是紙上空談。荷蘭學者拜斯·巴洛租下烏特勒支的新鐵路，請樂手在疾駛的敞篷車上吹固定長音，站台上的聽眾親耳確認火車靠近變高、遠離變低。",
      en: "To test whether motion really shifts pitch, Christophorus Buys Ballot hired musicians to hold steady notes on an open railroad car racing past observers in Utrecht. Listeners heard the unmistakable rise and fall of the Doppler effect."
    },
    source: {
      zh: "1845 · 荷蘭烏特勒支鐵路 · Christophorus Buys Ballot",
      en: "1845 · Utrecht railway, Netherlands · Christophorus Buys Ballot"
    },
    query: "Buys Ballot 1845 Doppler effect train brass band"
  },
  {
    id: "cherenkov-blue-glow",
    year: "1934",
    tag: "physics",
    title: {
      zh: "在暗室盯著液體瓶的淡藍微光，並非普通螢光",
      en: "A Pale Blue Glow That Outpaced Light in Water"
    },
    story: {
      zh: "研究生契倫科夫耐著性子在全暗室觀察放射性溶液微弱藍光，指導教授一度以為只是雜質螢光。後續證實，那是高速帶電粒子在水中超過「光在水中速度」時激發的光學音爆。",
      en: "Sitting in total darkness, Pavel Cherenkov noticed a faint blue glow from irradiated water that many dismissed as mere fluorescence. It turned out to be the optical sonic boom of charged particles outrunning light in water."
    },
    source: {
      zh: "1934 · 莫斯科列別捷夫物理研究所 · Pavel Cherenkov（1958 諾貝爾物理學獎）",
      en: "1934 · Lebedev Physical Institute, Moscow · Pavel Cherenkov"
    },
    query: "Pavel Cherenkov 1934 blue glow radiation discovery"
  },
  {
    id: "maser-park-bench",
    year: "1951",
    tag: "physics",
    title: {
      zh: "清晨公園長椅上畫在信封背面的放大構想",
      en: "A Park Bench Sketch That Sparked the Laser"
    },
    story: {
      zh: "湯斯受困於如何造出比電子電路更短的微波源，某天早晨在華盛頓富蘭克林廣場長椅上想到：與其逼迫金屬震盪，不如直接篩選激發態氨分子釋放同相波。這張草圖直接孕育了邁射與雷射。",
      en: "Struggling to generate shorter microwaves electronically, Charles Townes sat on a Washington park bench and scribbled an idea on an envelope: coax excited ammonia molecules into emitting waves in lockstep — birthing the maser and later the laser."
    },
    source: {
      zh: "1951 · 華盛頓哥倫比亞特區富蘭克林廣場 · Charles H. Townes（1964 諾貝爾獎）",
      en: "1951 · Franklin Park, Washington D.C. · Charles H. Townes"
    },
    query: "Charles Townes 1951 Franklin Park bench maser laser envelope"
  },
  {
    id: "lorentz-butterflies-rounding",
    year: "1961",
    tag: "physics",
    title: {
      zh: "少輸入三個小數位數，把整個天氣跑成了另一個世界",
      en: "Rounding Three Decimal Places Rewrote the Weather"
    },
    story: {
      zh: "氣象學家勞倫茲想重跑一段模擬便圖省事把 0.506127 打成 0.506，出門喝完咖啡回來卻見兩條曲線徹底分道揚鑣。這個微不足道的鍵盤捷徑，替人類掀開了「蝴蝶效應」與混沌理論的門簾。",
      en: "Restarting a weather simulation, Edward Lorenz typed 0.506 instead of 0.506127 and stepped out for coffee. Returning to wildly diverging forecasts, he uncovered sensitive dependence on initial conditions — chaos theory."
    },
    source: {
      zh: "1961 · 麻省理工學院 · Edward Norton Lorenz（Royal McBee LGP-30）",
      en: "1961 · MIT · Edward Lorenz (Royal McBee LGP-30 computer)"
    },
    query: "Edward Lorenz 1961 0.506 0.506127 chaos theory weather"
  },
  {
    id: "graphene-scotch-tape",
    year: "2004",
    tag: "physics",
    title: {
      zh: "一捲文具店透明膠帶撕出只有單原子厚的材料",
      en: "A Roll of Office Tape Peeled Off a One-Atom Sheet"
    },
    story: {
      zh: "數十年來理論學家都認定二維單層晶體無法獨立穩定存在。海姆與諾沃肖洛夫在「星期五夜間實驗」用普通透明膠帶反覆黏貼剝離石墨廢屑，竟然拿到穩定且導電驚人的單層石墨烯。",
      en: "Theory long claimed flat single-atom crystals would crumble on their own. During Friday-night experiments, Andre Geim and Konstantin Novoselov repeatedly pressed ordinary sticky tape onto graphite flakes and isolated graphene."
    },
    source: {
      zh: "2004 · 英國曼徹斯特大學 · Andre Geim & Konstantin Novoselov（2010 諾貝爾獎）",
      en: "2004 · University of Manchester · Andre Geim & Konstantin Novoselov"
    },
    query: "graphene 2004 Scotch tape Geim Novoselov Friday night"
  },
  {
    id: "foucault-pendulum-lathe",
    year: "1851",
    tag: "physics",
    title: {
      zh: "車床上抖動的細鐵棒，讓地球悄悄露出了自轉的證據",
      en: "A Vibrating Rod on a Lathe Caught Earth Turning"
    },
    story: {
      zh: "傅科原本只是在觀察車床夾著的鋼棒彈振，無意間轉動卡盤時發現振動面竟不受旋轉影響而保持朝向原處。他把這套想法放大成 67 公尺長的大擺垂在巴黎先賢祠，世人第一次親眼「看見」地球自轉。",
      en: "Clamping a steel rod in a lathe, Léon Foucault noticed it kept vibrating along the same plane even as the chuck turned. Scaling the insight to a 67-meter pendulum in Paris’s Panthéon let the public literally watch Earth spin."
    },
    source: {
      zh: "1851 · 巴黎先賢祠 · Léon Foucault",
      en: "1851 · Panthéon, Paris · Léon Foucault"
    },
    query: "Leon Foucault 1851 pendulum lathe steel rod"
  },
  {
    id: "vulcanized-rubber-stove",
    year: "1839",
    tag: "chemistry",
    title: {
      zh: "掉在熱爐上的硫磺橡膠沒有融化，反而變得堅韌",
      en: "Sulfur Rubber Dropped on a Hot Stove Refused to Melt"
    },
    story: {
      zh: "天然橡膠一到夏天就發黏融化、冬天又硬脆龜裂。長年負債研究的固特異把混了硫磺的橡膠意外掉落熾熱火爐，燒焦處卻留下彈性極佳且不畏冷熱的新邊緣，開啟了現代輪胎工業。",
      en: "Natural rubber melted in summer heat and cracked in winter cold. When Charles Goodyear accidentally dropped a sulfur-rubber mix onto a hot stove, it charred into a tough, resilient sheet — launching vulcanization."
    },
    source: {
      zh: "1839 · 美國麻州沃本 · Charles Goodyear（1844 取得專利）",
      en: "1839 · Woburn, Massachusetts · Charles Goodyear (patented 1844)"
    },
    query: "Charles Goodyear 1839 vulcanized rubber hot stove sulfur"
  },
  {
    id: "mauveine-synthetic-dye",
    year: "1856",
    tag: "chemistry",
    title: {
      zh: "沒合成出瘧疾解藥，卻洗出一燒杯鮮豔紫色",
      en: "A Failed Malaria Cure Washed Out Vibrant Purple"
    },
    story: {
      zh: "18 歲的珀金趁復活節假期在家裡閣樓試圖用煤焦油合成奎寧，最後只得到一坨黑泥。用酒精刷洗試管時，濃稠殘渣突然溶成絢麗紫紅，成為人類史上第一款量產合成染料苯胺紫。",
      en: "Trying to synthesize malaria-fighting quinine from coal tar during Easter break, 18-year-old William Perkin got only dark sludge. Rinsing the flask with alcohol revealed a vivid purple dye — mauveine, sparking synthetic chemistry."
    },
    source: {
      zh: "1856 · 倫敦 · William Henry Perkin",
      en: "1856 · London · William Henry Perkin"
    },
    query: "William Henry Perkin 1856 mauveine quinine coal tar"
  },
  {
    id: "teflon-empty-cylinder",
    year: "1938",
    tag: "chemistry",
    title: {
      zh: "打不開氣體卻依然沉甸甸的「空」鋼瓶",
      en: "An Empty Gas Cylinder That Still Felt Heavy"
    },
    story: {
      zh: "杜邦化學家普倫基特打開冷媒氣瓶準備實驗，氣閥開到底卻沒有任何氣體衝出，秤重卻沒減輕。他鋸開鋼瓶一看，裡面滿是滑得幾乎什麼都黏不住的白色蠟狀粉末——鐵氟龍。",
      en: "Opening a valve on a refrigerant cylinder, Roy Plunkett got zero gas — yet the tank weighed just as much. Sawing it open uncovered a waxy, astonishingly slippery white powder that became Teflon."
    },
    source: {
      zh: "1938 · 紐澤西州杜邦傑克森實驗室 · Roy J. Plunkett",
      en: "1938 · DuPont Jackson Lab, New Jersey · Roy J. Plunkett"
    },
    query: "Roy Plunkett 1938 Teflon empty cylinder PTFE"
  },
  {
    id: "saccharin-unwashed-hands",
    year: "1879",
    tag: "chemistry",
    title: {
      zh: "做完實驗忘了洗手，晚餐麵包甜得不合常理",
      en: "Unwashed Lab Hands Made Dinner Bread Taste Sweet"
    },
    story: {
      zh: "法爾伯格整天埋首煤焦油衍生物，回家匆忙沒洗手就拿起麵包，第一口竟甜得發膩。一路舔過餐巾與水杯依然甜味不減，他急忙衝回實驗室逐一排查燒杯，找出零熱量代糖糖精。",
      en: "Skipping a handwash after a long day with coal-tar compounds, Constantin Fahlberg noticed his dinner bread tasted unnaturally sweet. Racing back to the lab, he traced the sweetness to a beaker containing saccharin."
    },
    source: {
      zh: "1879 · 約翰霍普金斯大學 · Constantin Fahlberg & Ira Remsen",
      en: "1879 · Johns Hopkins University · Constantin Fahlberg & Ira Remsen"
    },
    query: "Constantin Fahlberg 1879 saccharin unwashed hands bread"
  },
  {
    id: "safety-glass-fallen-flask",
    year: "1903",
    tag: "chemistry",
    title: {
      zh: "摔落高架卻沒有碎開四濺的乾涸燒瓶",
      en: "A Dropped Glass Flask That Refused to Scatter"
    },
    story: {
      zh: "法國化學家貝內迪克圖斯不慎打翻高架上的玻璃燒瓶，裂紋爬滿瓶身卻奇蹟般沒有飛濺成碎片。原來瓶內早就乾涸了一層透明硝化纖維薄膜，幾年後他在報紙看見車禍傷亡便立刻做出夾層安全玻璃。",
      en: "Dropping a flask from a high shelf, Édouard Bénédictus was startled to see it crack without flying apart — an evaporated film of cellulose nitrate held every shard in place. Days after reading about a car crash, he invented laminated safety glass."
    },
    source: {
      zh: "1903 · 法國巴黎 · Édouard Bénédictus（Triplex 安全玻璃）",
      en: "1903 · Paris · Édouard Bénédictus (Triplex laminated glass)"
    },
    query: "Edouard Benedictus 1903 safety glass cellulose nitrate flask"
  },
  {
    id: "urea-organic-synthesis",
    year: "1828",
    tag: "chemistry",
    title: {
      zh: "無機藥瓶裡長出尿素，敲碎了「生命力論」",
      en: "Inorganic Salts Yielded Organic Urea"
    },
    story: {
      zh: "過去學界堅信只有活體器官裡的神秘「生命力」能製造有機物。維勒原本只是想在試管加熱合成無機的氰酸銨，得到的卻是與動物尿液毫無二致的晶體，讓有機化學正式脫離神祕主義。",
      en: "Chemists long believed only a mysterious \"vital force\" inside living things could make organic molecules. Trying to prepare inorganic ammonium cyanate, Friedrich Wöhler produced ordinary urea instead, opening modern organic chemistry."
    },
    source: {
      zh: "1828 · 柏林 · Friedrich Wöhler",
      en: "1828 · Berlin · Friedrich Wöhler"
    },
    query: "Friedrich Wohler 1828 urea synthesis vitalism"
  },
  {
    id: "dynamite-broken-can",
    year: "1866",
    tag: "chemistry",
    title: {
      zh: "漏出鐵罐滲進矽藻土的危險液體忽然聽話了",
      en: "Volatile Liquid Soaked Into Earth Became Safe to Handle"
    },
    story: {
      zh: "液態硝化甘油稍微顛簸便會猛烈爆裂，曾奪去諾貝爾弟弟的性命。一次運送罐體滲漏，流進填充防撞用的多孔矽藻土，諾貝爾這才發現將兩者揉成泥條就能穩定搬運並精準引爆。",
      en: "Pure nitroglycerin detonated at the slightest jolt. When a leaking can seeped into packing soil made of diatomaceous earth, Alfred Nobel realized the spongy paste tamed the explosive enough to mold into safe sticks of dynamite."
    },
    source: {
      zh: "1866–1867 · 德國克呂梅爾 · Alfred Nobel",
      en: "1866–1867 · Krümmel, Germany · Alfred Nobel"
    },
    query: "Alfred Nobel 1866 dynamite kieselguhr leak"
  },
  {
    id: "superglue-rejected-sight",
    year: "1942",
    tag: "chemistry",
    title: {
      zh: "被當成失敗品嫌棄「太黏」的槍械瞄準鏡材料",
      en: "A Plastic Rejected for Being Too Sticky"
    },
    story: {
      zh: "庫弗想替二戰精密瞄準鏡尋找超透明塑膠，結果氰基丙烯酸酯沾到什麼就黏死什麼，連模具都拔不下來而遭捨棄。直到九年後在飛機座艙實驗再度粘死兩枚昂貴稜鏡，他才明白自己握著快乾膠。",
      en: "Searching for crystal-clear plastics for gun sights in 1942, Harry Coover discarded cyanoacrylate because it ruined every instrument it touched. Only when it fused two costly prisms nine years later did he see the promise of Super Glue."
    },
    source: {
      zh: "1942 / 1951 · 伊士曼柯達公司 · Harry Coover",
      en: "1942 / 1951 · Eastman Kodak · Harry Coover"
    },
    query: "Harry Coover 1942 1951 Super Glue cyanoacrylate prisms"
  },
  {
    id: "post-it-weak-adhesive",
    year: "1968",
    tag: "chemistry",
    title: {
      zh: "一場「黏不住又撕不壞」的失敗，等了六年才遇上書籤",
      en: "A Weak Glue Waited Six Years for a Hymnbook"
    },
    story: {
      zh: "史賓塞·西爾弗想研製超強膠水卻意外作出幾乎一撕就掉、還不留痕跡的微球黏膠，多年無人問津。直到同事亞特·弗萊苦惱詩歌本裡的紙書籤總掉出來，兩件小困擾湊出了便利貼。",
      en: "Trying to invent a super-strong adhesive, Spencer Silver produced microspheres that stuck lightly and peeled cleanly away. Six years later, colleague Art Fry needed bookmarks that would not slip out of his choir hymnal — creating Post-it Notes."
    },
    source: {
      zh: "1968 / 1974 · 美國明尼蘇達 3M · Spencer Silver & Art Fry",
      en: "1968 / 1974 · 3M, Minnesota · Spencer Silver & Art Fry"
    },
    query: "Spencer Silver Art Fry 1968 Post-it Note weak adhesive"
  },
  {
    id: "stainless-steel-scrap",
    year: "1913",
    tag: "chemistry",
    title: {
      zh: "廢料堆裡幾週不鏽的那一塊實驗鋼",
      en: "The Only Shiny Piece Left in the Scrap Heap"
    },
    story: {
      zh: "冶金師布雷爾利替兵工廠測試抗侵蝕槍管合金，把失敗配方隨手丟進戶外廢鐵堆。幾週後他路過時，發現周圍鋼塊全裹上紅褐色鐵鏽，唯獨那塊含鉻 12.8% 的樣本依舊亮得發光。",
      en: "Testing alloys to resist gun-barrel erosion, Harry Brearley tossed rejected samples into a scrap pile. Weeks later, surrounded by rusted iron, one chromium-rich bar still gleamed — introducing modern stainless steel."
    },
    source: {
      zh: "1913 · 英國謝菲爾德 · Harry Brearley",
      en: "1913 · Sheffield, England · Harry Brearley"
    },
    query: "Harry Brearley 1913 stainless steel scrap heap Sheffield"
  },
  {
    id: "cellophane-wine-stain",
    year: "1908",
    tag: "chemistry",
    title: {
      zh: "防紅酒漬桌巾做失敗了，但剝下來的膜透明如玻璃",
      en: "A Failed Wine-Proof Tablecloth Became Clear Film"
    },
    story: {
      zh: "瑞士紡織化學家布蘭登伯格目睹顧客打翻紅酒後心想發明防污塗層桌巾，但塗上的纖維素膜冷卻就脆裂剝落。他盯著手裡那張透明柔軟又防油水的薄膜，轉手開拓出賽璐玢包裝時代。",
      en: "Watching red wine soak a restaurant tablecloth, Jacques Brandenberger tried coating fabric with liquid viscose. The brittle layer peeled right off, yet held together as a clear, flexible sheet — cellophane."
    },
    source: {
      zh: "1908 · 瑞士與法國 · Jacques E. Brandenberger",
      en: "1908 · Switzerland & France · Jacques E. Brandenberger"
    },
    query: "Jacques Brandenberger 1908 cellophane tablecloth wine"
  },
  {
    id: "bakelite-resin-mold",
    year: "1907",
    tag: "chemistry",
    title: {
      zh: "沒找到替代天然蟲膠的塗料，反造出無法重熔的電木",
      en: "Seeking Shellac, Finding the First Synthetic Plastic"
    },
    story: {
      zh: "貝克蘭原本只想替當時電線絕緣層找一種便宜蟲膠替代品，卻在高壓加熱下得到一種冷卻後絕緣、耐熱、耐酸且無法重新熔化的硬樹脂——人類第一種全合成塑膠電木誕生。",
      en: "Looking to replace costly insect shellac for electrical insulation, Leo Baekeland heated phenol and formaldehyde under pressure. Out came an infusible, heat-resistant resin — Bakelite, the dawn of modern plastics."
    },
    source: {
      zh: "1907 · 紐約揚克斯 · Leo Hendrik Baekeland",
      en: "1907 · Yonkers, New York · Leo Baekeland"
    },
    query: "Leo Baekeland 1907 Bakelite shellac thermosetting plastic"
  },
  {
    id: "fullerene-c60-soot",
    year: "1985",
    tag: "chemistry",
    title: {
      zh: "模擬紅巨星碳塵，冒出一顆 60 原子組成的足球",
      en: "Simulating Red-Giant Star Dust Produced a Carbon Soccer Ball"
    },
    story: {
      zh: "克羅托到萊斯大學只是想用雷射蒸發石墨來解釋宇宙星際塵埃的奇異光譜，質譜儀卻跳出一根壓倒性的 C60 尖峰。團隊在廚房桌上剪紙片拼出二十面截角足球，開啟了奈米碳管與碳材料世紀。",
      en: "Vaporizing graphite with a laser to mimic interstellar dust around aging stars, Harold Kroto and colleagues hit an unusually towering peak at 60 carbon atoms. Cutting paper polygons led them to the hollow soccer-ball molecule C60."
    },
    source: {
      zh: "1985 · 美國休士頓萊斯大學 · Kroto, Curl & Smalley（1996 諾貝爾化學獎）",
      en: "1985 · Rice University · Kroto, Curl & Smalley (1996 Nobel Prize)"
    },
    query: "fullerene C60 1985 Kroto Curl Smalley red giant stars"
  },
  {
    id: "phosphorus-alchemy-urine",
    year: "1669",
    tag: "chemistry",
    title: {
      zh: "想從尿液裡煉出黃金，卻在黑夜裡捧出一團幽光",
      en: "Boiling Urine for Gold Yielded Cold Fire"
    },
    story: {
      zh: "漢堡煉金術士布蘭德深信金色液體能煉出賢者之石，收集蒸乾數千公升尿液，金子沒出現，燒瓶內卻凝出會自發冒煙散發青白冷光的蠟質固體。這是人類自古以來首次以現代化學步驟發現新元素——磷。",
      en: "Convinced golden urine might yield the Philosopher’s Stone, Hennig Brand boiled down thousands of liters in Hamburg. No gold appeared, only a pale waxy glow — phosphorus, the first element discovered in recorded history."
    },
    source: {
      zh: "1669 · 德國漢堡 · Hennig Brand",
      en: "1669 · Hamburg, Germany · Hennig Brand"
    },
    query: "Hennig Brand 1669 phosphorus discovery urine alchemy"
  },
  {
    id: "aspartame-licked-finger",
    year: "1965",
    tag: "chemistry",
    title: {
      zh: "研究胃潰瘍藥時舔了一下沾粉的手指",
      en: "Licking a Finger While Reaching for Paper"
    },
    story: {
      zh: "化學家施拉特在合成治療胃潰瘍的檢測胜肽時，不慎把白色粉末濺到手上。稍後伸手翻紙前下意識舔了一下指尖，意外嘗到比蔗糖甜上兩百倍的滋味，催生了阿斯巴甜。",
      en: "Synthesizing a peptide to test an ulcer drug, James Schlatter spilled powder on his fingers. Later licking his fingertip to lift a sheet of paper, he tasted something roughly 200 times sweeter than sugar — aspartame."
    },
    source: {
      zh: "1965 · 美國 G. D. Searle 實驗室 · James M. Schlatter",
      en: "1965 · G. D. Searle, Illinois · James M. Schlatter"
    },
    query: "James Schlatter 1965 aspartame licked finger ulcer drug"
  },
  {
    id: "iodine-seaweed-acid",
    year: "1811",
    tag: "chemistry",
    title: {
      zh: "清洗硝石海藻灰槽倒太多酸，冒出夢幻紫霧",
      en: "Too Much Acid in a Seaweed Vat Released Violet Vapor"
    },
    story: {
      zh: "拿破崙戰爭期間缺火藥硝石，庫圖瓦改燒海藻灰提取鉀鹽。某天清理鍋爐時多倒了一些硫酸，槽內突然升騰起艷麗紫雲並在冷管壁凝成金屬光澤晶體，成為急救消毒與甲狀腺醫學離不開的碘。",
      en: "Extracting saltpeter from seaweed ash during the Napoleonic Wars, Bernard Courtois accidentally poured excess sulfuric acid into a vat. Billows of violet vapor condensed into dark crystals — discovering iodine."
    },
    source: {
      zh: "1811 · 法國第戎 · Bernard Courtois（1813 蓋-呂薩克確認為新元素）",
      en: "1811 · Dijon, France · Bernard Courtois (named by Gay-Lussac, 1813)"
    },
    query: "Bernard Courtois 1811 iodine seaweed ash sulfuric acid"
  },
  {
    id: "velcro-burdock-burrs",
    year: "1941",
    tag: "biology",
    title: {
      zh: "從褲腳和狗毛拔下來的牛蒡果實",
      en: "Burdock Burrs Clinging to Trousers and Dog Fur"
    },
    story: {
      zh: "阿爾卑斯山打獵回家，工程師德·梅斯特拉爾煩惱褲管沾滿甩不掉的牛蒡刺球。把一顆放上顯微鏡後，他看見數百個精緻的彈性倒勾死死扣住布料線圈，費時十餘年仿製出魔鬼氈。",
      en: "After a walk in the Alps, George de Mestral wondered why burdock burrs clung so stubbornly to his trousers and dog. Under a microscope he saw hundreds of tiny hooks catching every fabric loop — inspiring Velcro."
    },
    source: {
      zh: "1941 · 瑞士阿爾卑斯山麓 · George de Mestral（1955 取得專利）",
      en: "1941 · Switzerland · George de Mestral (patented 1955)"
    },
    query: "George de Mestral 1941 Velcro burdock burrs microscope"
  },
  {
    id: "pcr-hot-spring-enzyme",
    year: "1969",
    tag: "biology",
    title: {
      zh: "滾燙黃石溫泉裡的小細菌，撐起現代基因放大術",
      en: "A Heat-Loving Hot-Spring Microbe Powered Modern PCR"
    },
    story: {
      zh: "微生物學家布洛克原本只是好奇為什麼 70°C 的黃石公園溫泉還長得出色彩，從中分離出水生棲熱菌。十多年後穆利斯發明 PCR 時正苦於高溫殺死普通酵素，這株溫泉菌的耐熱 Taq 酵素瞬間改寫生技史。",
      en: "Curious why colorful mats grew in boiling Yellowstone springs, Thomas Brock isolated Thermus aquaticus in 1969. Years later, its heat-stable Taq enzyme rescued PCR, allowing DNA amplification to reshape biology and medicine."
    },
    source: {
      zh: "1969 · 黃石國家公園蘑菇泉 · Thomas Brock（1983 Kary Mullis 應用）",
      en: "1969 · Mushroom Spring, Yellowstone · Thomas Brock (applied in PCR, 1983)"
    },
    query: "Thomas Brock 1969 Thermus aquaticus Yellowstone PCR Taq"
  },
  {
    id: "crispr-strange-repeats",
    year: "1987",
    tag: "biology",
    title: {
      zh: "論文最後一句輕輕寫下「生理意義尚不明朗」的重複片段",
      en: "Unusual DNA Repeats With \"Unknown Biological Significance\""
    },
    story: {
      zh: "石野良純定序大腸桿菌基因時，注意到一段規律隔開的奇異回文重複序列，當時只能坦承不知道有何用途。二十餘年後學界揭曉那是細菌紀錄病毒的「檔案夾」，進化成精準修改生命密碼的 CRISPR 工具。",
      en: "Sequencing an E. coli gene, Yoshizumi Ishino noted odd clustered DNA repeats and wrote that their meaning was unknown. Over two decades later, those microbial virus memories became the foundation for CRISPR gene editing."
    },
    source: {
      zh: "1987 · 大阪大學 · Yoshizumi Ishino（2012 Doudna & Charpentier 應用）",
      en: "1987 · Osaka University · Yoshizumi Ishino (gene editing, 2012)"
    },
    query: "Yoshizumi Ishino 1987 CRISPR repeats unknown significance"
  },
  {
    id: "gfp-jellyfish-lantern",
    year: "1962",
    tag: "biology",
    title: {
      zh: "原本要的是藍光蛋白，卻撈出點亮活細胞的綠螢光燈籠",
      en: "Chasing Blue Glow, Finding a Green Cell Lantern"
    },
    story: {
      zh: "下村脩捕撈數十萬隻水晶水母原本只為提取發藍光的水母素，卻留意到副產物裡有種遇紫外線就發亮綠光的神秘蛋白。數十年後科學家將這段基因接進其他生物體，讓活生生的癌細胞與神經路徑直接在顯微鏡下發光。",
      en: "Harvesting crystal jellyfish to study their blue-glowing aequorin protein, Osamu Shimomura noticed a green-fluorescing companion protein. Decades later, GFP became a living lantern lighting up neurons and cells under microscopes."
    },
    source: {
      zh: "1962 · 華盛頓州星期五港實驗室 · Osamu Shimomura（2008 諾貝爾化學獎）",
      en: "1962 · Friday Harbor Labs · Osamu Shimomura (2008 Nobel Prize)"
    },
    query: "Osamu Shimomura 1962 GFP jellyfish aequorin"
  },
  {
    id: "circadian-mimosa-closet",
    year: "1729",
    tag: "biology",
    title: {
      zh: "關進全黑櫥櫃裡的含羞草，依然準時早開晚合",
      en: "A Mimosa Kept in Darkness Still Knew Morning"
    },
    story: {
      zh: "天文學家德梅蘭好奇植物開合是不是單純聽太陽的話，便把一盆含羞草鎖進終日不見光的櫥櫃。沒想到它依舊照常晝夜開闔，替人類打開「內建生理時鐘」這門全新學問。",
      en: "Wondering if plants merely react to daylight, astronomer Jean-Jacques d’Ortous de Mairan shut a mimosa inside a dark cupboard. Its leaves still opened and folded on a 24-hour beat, uncovering the internal circadian clock."
    },
    source: {
      zh: "1729 · 法國皇家科學院 · Jean-Jacques d’Ortous de Mairan",
      en: "1729 · French Academy of Sciences · Jean-Jacques d’Ortous de Mairan"
    },
    query: "de Mairan 1729 mimosa dark cupboard circadian rhythm"
  },
  {
    id: "pavlov-anticipatory-saliva",
    year: "1901",
    tag: "biology",
    title: {
      zh: "研究消化液的實驗室，意外聽懂了腳步聲的語言",
      en: "Digestive Experiments Hijacked by Footsteps"
    },
    story: {
      zh: "巴夫洛夫起初只是量測狗吃到食物後分泌多少胃液與唾液，卻困擾於實驗狗還沒見到食物、光聽見餵食員開門腳步聲就口水直流。這個讓原先數據「受干擾」的現象，奠定了行為科學的制約理論。",
      en: "Studying digestion, Ivan Pavlov was annoyed when dogs began salivating before food arrived — triggered by the assistant’s footsteps. Investigating that nuisance unveiled classical conditioning."
    },
    source: {
      zh: "1901 · 聖彼得堡實驗醫學研究所 · Ivan Pavlov（1904 諾貝爾生醫獎）",
      en: "1901 · Institute of Experimental Medicine, St. Petersburg · Ivan Pavlov"
    },
    query: "Ivan Pavlov classical conditioning footsteps digestion saliva"
  },
  {
    id: "dna-structure-photo-51",
    year: "1952",
    tag: "biology",
    title: {
      zh: "濕度剛好的那一張 X 光繞射照片，畫出生命雙螺旋的 X",
      en: "A Clear X Pattern in Moist DNA Fibers"
    },
    story: {
      zh: "羅莎琳·富蘭克林與學生高斯林調整樣本濕度，經過約一百小時曝光拍出 DNA 清晰的 X 型繞射圖「第 51 號」。那組對稱斜紋直接鎖定了雙股螺旋的螺距與傾角，成為解開遺傳複製機制的鑰匙。",
      en: "Controlling fiber humidity over roughly 100 hours of exposure, Rosalind Franklin and Raymond Gosling captured Photo 51. Its crisp X-shaped diffraction pattern revealed the exact helical geometry underlying life’s code."
    },
    source: {
      zh: "1952 · 倫敦國王學院 · Rosalind Franklin & Raymond Gosling",
      en: "1952 · King’s College London · Rosalind Franklin & Raymond Gosling"
    },
    query: "Photo 51 1952 Rosalind Franklin Raymond Gosling DNA diffraction"
  },
  {
    id: "endosymbiosis-organelles",
    year: "1967",
    tag: "biology",
    title: {
      zh: "十餘家期刊退稿的構想：我們每個細胞裡都住著遠古房客",
      en: "Ancient Bacteria Living Inside Every Complex Cell"
    },
    story: {
      zh: "琳恩·馬古利斯重新整理線粒體與葉綠體自帶 DNA 的線索，主張它們原本是獨立細菌，數十億年前被吞噬卻沒消化反而共生。這篇論文一度被十多家期刊退稿，如今已是演化生物學基石。",
      en: "Highlighting that mitochondria carry their own DNA, Lynn Margulis proposed they were once free-living bacteria engulfed by ancestors of complex cells. Rejected by over a dozen journals, endosymbiosis is now foundational biology."
    },
    source: {
      zh: "1967 · 《理論生物學期刊》 · Lynn Margulis（內共生假說）",
      en: "1967 · Journal of Theoretical Biology · Lynn Margulis"
    },
    query: "Lynn Margulis 1967 endosymbiosis mitochondria rejected journals"
  },
  {
    id: "tardigrade-moss-resurrection",
    year: "1773",
    tag: "biology",
    title: {
      zh: "泡水觀察乾燥苔蘚，喚醒了能熬過太空真空的小生物",
      en: "Rehydrating Moss Awoke a Survivor of Outer Space"
    },
    story: {
      zh: "十八世紀牧師兼動物學家戈澤將乾燥苔蘚浸水，在鏡筒下遇見像迷你熊般搖晃爬行的水熊蟲。直到近現代實驗室才發現牠進入「隱生」脫水狀態後，能抵擋沸水、極寒甚至太空真空輻射。",
      en: "Soaking dried moss in 1773, Johann Goeze peered at plump little creatures he called \"water bears.\" Centuries later, scientists discovered dried tardigrades can survive boiling, deep freeze, and the raw vacuum of space."
    },
    source: {
      zh: "1773 · 德國奎德林堡 · Johann August Ephraim Goeze（2007 太空任務實測）",
      en: "1773 · Quedlinburg, Germany · Johann Goeze (space exposure test, 2007)"
    },
    query: "Johann Goeze 1773 tardigrade water bear moss cryptobiosis"
  },
  {
    id: "epigenetics-dutch-famine",
    year: "1944",
    tag: "biology",
    title: {
      zh: "戰火裡的嚴酷飢荒紀錄，數十年後揭開基因開關記憶",
      en: "A Wartime Famine Became Evidence for Gene Switches"
    },
    story: {
      zh: "1944 年冬荷蘭遭封鎖爆發嚴重飢荒，由於戶籍與醫療紀錄極為完整，幾十年後流行病學家對照出：母親孕期挨餓的孩子就算後來衣食無缺，基因甲基化標記仍悄悄改變了一生的代謝風險。",
      en: "A severe 1944–45 winter blockade in the Netherlands left meticulously tracked birth records. Decades later, researchers saw that children conceived in famine carried lasting epigenetic marks altering metabolism long after food returned."
    },
    source: {
      zh: "1944–1945 · 荷蘭飢荒世代追蹤研究（Dutch Hunger Winter cohort）",
      en: "1944–1945 · Dutch Hunger Winter epidemiological cohort"
    },
    query: "Dutch Hunger Winter 1944 epigenetics DNA methylation cohort"
  },
  {
    id: "mirror-neurons-motor",
    year: "1992",
    tag: "biology",
    title: {
      zh: "沒動手的猴子，腦中運動神經卻悄悄亮了起來",
      en: "Neurons Fired Even When the Monkey Only Watched"
    },
    story: {
      zh: "義大利神經科學團隊記錄獼猴抓取物件時的腦皮質電訊號，卻意外注意到研究員在實驗空檔拿取物品時，坐著不動的猴子竟在同一個腦區發出放電。這是「鏡像神經元」被發現的轉折點。",
      en: "Tracking macaque brain cells wired for grasping, researchers in Parma were surprised when the same neurons fired while the monkey sat still, simply watching an experimenter pick up an object — revealing mirror neurons."
    },
    source: {
      zh: "1992 · 義大利帕爾馬大學 · Giacomo Rizzolatti 團隊",
      en: "1992 · University of Parma · Giacomo Rizzolatti et al."
    },
    query: "Giacomo Rizzolatti 1992 Parma mirror neurons macaque"
  },
  {
    id: "quorum-sensing-squid",
    year: "1970",
    tag: "biology",
    title: {
      zh: "一隻孤獨的海洋細菌不亮，聚在一起卻同時開燈",
      en: "Lonely Bacteria Stay Dark Until Enough Neighbors Arrive"
    },
    story: {
      zh: "海斯廷斯與尼爾森觀察與烏賊共生的費氏弧菌，疑惑為什麼稀釋的菌液永遠黯淡、濃到特定門檻卻瞬間全體發光。原來連單細胞細菌也會用化學訊號「點名」，這套機制改寫了學界對微生物協作的認知。",
      en: "Studying glowing marine bacteria, Hastings and Nealson noticed sparse cultures stayed dark while crowded ones lit up all at once. Bacteria were counting neighbors chemically — \"quorum sensing\" in single-celled life."
    },
    source: {
      zh: "1970 · 哈佛大學與斯克里普斯海洋研究所 · J. W. Hastings & K. H. Nealson",
      en: "1970 · Harvard & Scripps · J. W. Hastings & K. H. Nealson"
    },
    query: "quorum sensing 1970 Hastings Nealson Vibrio fischeri"
  },
  {
    id: "sea-urchin-cyclin",
    year: "1982",
    tag: "biology",
    title: {
      zh: "暑期課帶學生做的簡單實驗，意外揪出細胞分裂鐘擺",
      en: "A Summer-Class Sea Urchin Lab Revealed the Cell Clock"
    },
    story: {
      zh: "提姆·杭特在海洋生物實驗室順手用海膽卵示範蛋白質合成，卻在電泳膠片看見一條神秘條帶隨著每次細胞分裂規律升高又驟然消失。他將這個控制生命節拍的分子命名為週期蛋白 Cyclin。",
      en: "During a routine summer teaching lab with sea urchin eggs, Tim Hunt spotted a protein band rising and abruptly vanishing with every cell division. Dubbed cyclin, it unlocked how cells pace their own reproduction."
    },
    source: {
      zh: "1982 · 美國麻州伍茲霍爾海洋生物實驗室 · Tim Hunt（2001 諾貝爾生醫獎）",
      en: "1982 · Marine Biological Laboratory, Woods Hole · Tim Hunt"
    },
    query: "Tim Hunt 1982 cyclin sea urchin Woods Hole"
  },
  {
    id: "antibiotic-resistant-ice",
    year: "2011",
    tag: "biology",
    title: {
      zh: "冰封三萬年的遠古土壤裡，早就有對付抗生素的盾牌",
      en: "30,000-Year-Old Permafrost Already Carried Antibiotic Armor"
    },
    story: {
      zh: "許多人曾以為細菌抗藥性完全是現代人濫用藥物催生的產物。直到科學家鑽開從未接觸醫院的育空三萬年永凍土，卻一樣在古菌基因裡測到對抗青黴素與萬古黴素的古老機制，揭示這是演化億萬年的軍備競賽。",
      en: "Resistance was often assumed to be purely a product of modern hospitals. Drilling into pristine 30,000-year-old Yukon permafrost, scientists found intact genes resisting modern antibiotics — proving microbial chemical warfare is ancient."
    },
    source: {
      zh: "2011 · 加拿大育空地區 · Gerard Wright 團隊（《Nature》）",
      en: "2011 · Yukon permafrost, Canada · Gerard Wright et al. (Nature)"
    },
    query: "Yukon permafrost 2011 antibiotic resistance 30000 years Nature"
  },
  {
    id: "penicillin-mold",
    year: "1928",
    tag: "medicine",
    title: {
      zh: "休假前沒洗的那個培養皿，救回數億條性命",
      en: "An Unwashed Petri Dish Left Before Vacation"
    },
    story: {
      zh: "弗萊明度完兩週假回來整理雜亂實驗桌，準備倒掉發霉的葡萄球菌培養皿時多看了一眼：那團青黴菌周圍竟乾乾淨淨圈出一道空白抑菌環。一場沒收桌子的疏忽，正式開啟了人類的抗生素時代。",
      en: "Returning from holiday, Alexander Fleming glanced at a discarded Staphylococcus plate before tossing it and saw a crisp halo cleared around a stray speck of Penicillium mold. That clutter inaugurated the antibiotic era."
    },
    source: {
      zh: "1928 · 倫敦聖瑪麗醫院 · Alexander Fleming（1945 諾貝爾生醫獎）",
      en: "1928 · St Mary’s Hospital, London · Alexander Fleming (1945 Nobel Prize)"
    },
    query: "Alexander Fleming 1928 penicillin mold petri dish"
  },
  {
    id: "insulin-pancreas-ants",
    year: "1889",
    tag: "medicine",
    title: {
      zh: "蒼蠅圍聚在甜尿旁邊，把糖尿病與胰臟連在了一起",
      en: "Flies Clustering Around Urine Linked Diabetes to the Pancreas"
    },
    story: {
      zh: "閔可夫斯基與馮·梅林切除狗的胰臟原本只想研究脂肪消化，管理員卻抱怨手術後的狗頻頻尿在地上且總引來成群蒼蠅。檢驗後赫然發現尿液滿是糖分，直接指出了胰島素存在的線索。",
      en: "Removing a dog’s pancreas strictly to study fat digestion, Minkowski and von Mering noticed swarms of flies drawn to its puddles on the lab floor. Testing revealed sugar in the urine — pinning diabetes to the pancreas."
    },
    source: {
      zh: "1889 · 史特拉斯堡大學 · Oskar Minkowski & Josef von Mering",
      en: "1889 · University of Strasbourg · Oskar Minkowski & Josef von Mering"
    },
    query: "Minkowski von Mering 1889 pancreas diabetes urine flies"
  },
  {
    id: "h-pylori-easter-holiday",
    year: "1982",
    tag: "medicine",
    title: {
      zh: "一場復活節長假，讓胃潰瘍的真兇多長了三天",
      en: "An Easter Holiday Gave Ulcer Bacteria Time to Grow"
    },
    story: {
      zh: "醫界過去深信胃酸強到不可能有細菌存活，潰瘍全是壓力造成。巴里·馬歇爾的培養皿原本照規定 48 小時沒動靜就會丟棄，偏逢 1982 年復活節連假被多留了五天，終於長出改變胃腸醫學的幽門螺旋桿菌。",
      en: "Medicine assumed stomach acid sterilized all life, blaming ulcers on stress. Standard plates were tossed after two days, yet an Easter weekend in 1982 left cultures incubating for five — letting Helicobacter pylori finally appear."
    },
    source: {
      zh: "1982 · 澳洲伯斯皇家醫院 · Barry Marshall & Robin Warren（2005 諾貝爾獎）",
      en: "1982 · Royal Perth Hospital · Barry Marshall & Robin Warren"
    },
    query: "Barry Marshall Robin Warren 1982 H pylori Easter weekend"
  },
  {
    id: "cowpox-smallpox-vaccine",
    year: "1796",
    tag: "medicine",
    title: {
      zh: "擠奶婦雙手的牛痘水泡，築起人類首道疫苗防線",
      en: "Milkmaids’ Mild Blisters Ended a Millennial Plague"
    },
    story: {
      zh: "英國鄉間流傳「得過輕微牛痘的擠奶婦幾乎不會染上致命天花」。鄉村醫師愛德華·詹納沒有當成迷信一笑置之，而是驗證了這套跨物種免疫現象，開啟了最終根除天花與預防醫學的長征。",
      en: "Rural folklore held that milkmaids who caught mild cowpox rarely contracted deadly smallpox. Testing that quiet observation, Edward Jenner laid the foundation for vaccination and the eventual eradication of smallpox."
    },
    source: {
      zh: "1796 · 英國格洛斯特郡伯克利 · Edward Jenner",
      en: "1796 · Berkeley, Gloucestershire · Edward Jenner"
    },
    query: "Edward Jenner 1796 cowpox smallpox milkmaid vaccination"
  },
  {
    id: "ether-anesthesia-frolics",
    year: "1842",
    tag: "medicine",
    title: {
      zh: "原本只是歐美派對遊戲的乙醚，走進了手術室",
      en: "A Parlor Party Gas Stepped Into the Operating Room"
    },
    story: {
      zh: "十九世紀初年輕人流行辦「乙醚派對」吸入蒸氣嘻笑狂歡，醫師克勞福德·朗發現參與者跌撞瘀青卻毫無痛覺。這個觀察讓外科手術不再是一場清醒受刑，從此能從容精細地救命。",
      en: "Before hospitals used it, young adults threw \"ether frolics\" to inhale sweet vapors for amusement. Noticing bruised guests felt no pain, Crawford Long brought ether into surgery, ending the era of conscious operations."
    },
    source: {
      zh: "1842 · 美國喬治亞州傑斐遜 · Crawford W. Long（1846 Morton 公開演示）",
      en: "1842 · Jefferson, Georgia · Crawford Long (public demo by Morton, 1846)"
    },
    query: "Crawford Long 1842 ether frolics anesthesia surgery"
  },
  {
    id: "warfarin-spoiled-clover",
    year: "1933",
    tag: "medicine",
    title: {
      zh: "暴風雪裡抱著病牛血桶的農夫，帶來現代抗凝血藥",
      en: "A Farmer’s Bucket of Unclotting Blood Saved Millions"
    },
    story: {
      zh: "威斯康辛農夫愛德·卡爾森在暴風雪中把不會凝固的牛血與發霉草木樨乾草送到實驗室求助。化學家林克從中分離出雙香豆素，先變成鼠藥，後來成為守護中風與換瓣膜病人的華法林。",
      en: "Driving through a blizzard with dead cattle and a bucket of unclotting blood, farmer Ed Carlson reached Karl Link’s lab. Tracking the toxin in moldy sweet clover yielded warfarin — a cornerstone drug preventing deadly clots."
    },
    source: {
      zh: "1933 · 威斯康辛大學麥迪遜分校 · Ed Carlson & Karl Paul Link",
      en: "1933 · University of Wisconsin–Madison · Ed Carlson & Karl Paul Link"
    },
    query: "warfarin 1933 Karl Link Ed Carlson moldy sweet clover"
  },
  {
    id: "pacemaker-wrong-resistor",
    year: "1956",
    tag: "medicine",
    title: {
      zh: "伸手拿錯一顆電阻，造出讓心臟穩穩跳動的節拍器",
      en: "Grabbing the Wrong Resistor Made a Heart Beat Again"
    },
    story: {
      zh: "工程師格雷巴奇原本只想組裝記錄心跳雜音的儀器，卻在零件盒摸錯了一顆阻值大上一百倍的電阻。機器沒有錄音，反而不急不徐打出 1.8 毫秒一次的脈衝——第一顆體內植入心律調節器誕生。",
      en: "Building a circuit to record heart sounds, Wilson Greatbatch accidentally pulled a resistor a hundred times larger from his parts box. Instead of recording, the circuit emitted steady rhythmic pulses — birthing the implantable pacemaker."
    },
    source: {
      zh: "1956 · 紐約水牛城 · Wilson Greatbatch",
      en: "1956 · Buffalo, New York · Wilson Greatbatch"
    },
    query: "Wilson Greatbatch 1956 pacemaker wrong resistor"
  },
  {
    id: "semmelweis-handwashing",
    year: "1847",
    tag: "medicine",
    title: {
      zh: "隔壁助產士病房的死亡率低了十倍，逼出了洗手這件事",
      en: "A Tenfold Gap Between Two Wards Revealed Handwashing"
    },
    story: {
      zh: "在細菌理論還沒確立的 1847 年，塞麥爾維斯比對發現醫師接生病房的產褥熱死亡率遠高於助產士病房。差異在於醫師常剛解剖完屍體便直接接生；改用含氯石灰水洗手後，死亡率迅速崩落。",
      en: "Decades before germ theory took hold, Ignaz Semmelweis saw mothers dying far more often in the doctors’ ward than the midwives’ ward. Doctors walked straight from autopsies to births; simple chlorinated handwashing slashed deaths dramatically."
    },
    source: {
      zh: "1847 · 維也納總醫院 · Ignaz Semmelweis",
      en: "1847 · Vienna General Hospital · Ignaz Semmelweis"
    },
    query: "Ignaz Semmelweis 1847 Vienna handwashing puerperal fever"
  },
  {
    id: "lithium-guinea-pigs",
    year: "1949",
    tag: "medicine",
    title: {
      zh: "想測尿酸毒性，結果滿籠子躁動天竺鼠都安靜了下來",
      en: "Testing Urine Toxicity Calmed Restless Guinea Pigs"
    },
    story: {
      zh: "精神科醫師約翰·凱德為了讓尿酸溶進水裡好測試毒性，隨手選用溶解度高的鋰鹽，不料注入後天竺鼠變得異常溫順平靜。他敏感察覺這正是鋰離子的鎮定效果，改變了躁鬱症患者的命運。",
      en: "Seeking a soluble salt to test uric acid’s toxicity, psychiatrist John Cade picked lithium urate and watched his guinea pigs grow unexpectedly calm. That accidental calm introduced lithium therapy for bipolar disorder."
    },
    source: {
      zh: "1949 · 澳洲墨爾本 · John Cade",
      en: "1949 · Melbourne, Australia · John Cade"
    },
    query: "John Cade 1949 lithium bipolar guinea pigs uric acid"
  },
  {
    id: "viagra-angina-trial",
    year: "1992",
    tag: "medicine",
    title: {
      zh: "心絞痛臨床試驗效果平平，但受試者集體拒絕繳回剩藥",
      en: "A Disappointing Heart Trial Where Patients Kept the Pills"
    },
    story: {
      zh: "輝瑞測試心血管新藥西地那非時，舒緩胸痛的效果不甚理想，偏偏研究護士回報男性受試者出現一項奇妙的「共通副作用」且不願退藥。團隊順勢轉向血管平滑肌研究，徹底改寫藥物開發史。",
      en: "Pfizer’s angina compound sildenafil barely eased chest pain, yet male trial volunteers were oddly reluctant to return unused pills. Tracking the unexpected vascular side effect turned a stalled heart drug into Viagra."
    },
    source: {
      zh: "1992 · 英國威爾斯梅瑟蒂德菲爾 · 輝瑞臨床試驗（1998 核准）",
      en: "1992 · Merthyr Tydfil, Wales · Pfizer clinical trial (approved 1998)"
    },
    query: "sildenafil Viagra 1992 angina trial Wales Pfizer"
  },
  {
    id: "cisplatin-platinum-electrodes",
    year: "1965",
    tag: "medicine",
    title: {
      zh: "以為電場停住細菌分裂，其實兇手是溶掉的白金電極",
      en: "Not the Electric Field — Dissolved Platinum Stopped Division"
    },
    story: {
      zh: "生物物理學家羅森伯格用交流電照測大腸桿菌時，發現它們變成細長絲狀卻不再分裂。追查才發現根本不是電流，而是以為絕對惰性的白金電極意外溶出的順鉑化合物，後來成為抗癌化療支柱。",
      en: "Applying electric fields to E. coli, Barnett Rosenberg watched cells stretch into long filaments without dividing. The culprit was not electricity but platinum leached from supposedly inert electrodes — discovering the anticancer drug cisplatin."
    },
    source: {
      zh: "1965 · 密西根州立大學 · Barnett Rosenberg 團隊",
      en: "1965 · Michigan State University · Barnett Rosenberg et al."
    },
    query: "Barnett Rosenberg 1965 cisplatin platinum electrodes E coli"
  },
  {
    id: "cholera-water-pump-map",
    year: "1854",
    tag: "medicine",
    title: {
      zh: "把死亡地址點上街道地圖，讓臭氣學說瞬間破功",
      en: "Dots on a Street Map Toppled the Miasma Theory"
    },
    story: {
      zh: "倫敦蘇活區霍亂爆發時，主流醫學深信病原來自惡臭毒霧。醫師約翰·斯諾逐戶訪查並把每筆死亡畫成黑條標上地圖，赫然發現密度圍繞著寬街水泵。拆掉抽水把手後，疫情數日內平息。",
      en: "With mainstream doctors blaming London’s cholera outbreak on foul air, John Snow marked every death on a street map. Clusters centered unmistakably on the Broad Street pump; removing its handle helped confirm waterborne disease."
    },
    source: {
      zh: "1854 · 倫敦蘇活區寬街水泵 · John Snow",
      en: "1854 · Broad Street Pump, Soho, London · John Snow"
    },
    query: "John Snow 1854 Broad Street pump cholera map"
  },
  {
    id: "quinine-bark-history",
    year: "1630s",
    tag: "medicine",
    title: {
      zh: "不認識瘧原蟲的時代，先從安第斯樹皮借來解藥",
      en: "Bark From the Andes Treated Malaria Centuries Before Germs"
    },
    story: {
      zh: "早於人類明白蚊子與寄生蟲關係兩百五十多年，秘魯安第斯地區使用金雞納樹皮退熱的經驗便經傳教士帶回歐洲。這段跨越海洋的草藥知識，成為後來純化奎寧與現代抗瘧藥的起點。",
      en: "Centuries before anyone knew parasites or mosquitoes spread malaria, Andean knowledge of fever-relieving cinchona bark traveled from Peru to Europe, paving the way for the isolation of quinine."
    },
    source: {
      zh: "1630s · 秘魯與歐洲 · 金雞納樹皮（1820 法國化學家純化奎寧）",
      en: "1630s · Peru to Europe · Cinchona bark (quinine isolated 1820)"
    },
    query: "cinchona bark 1630s Peru quinine malaria history"
  },
  {
    id: "cyclosporine-soil-sample",
    year: "1970",
    tag: "medicine",
    title: {
      zh: "員工度假順手挖回的泥土，開啟器官移植存活年代",
      en: "A Vacation Soil Bag Changed Organ Transplantation"
    },
    story: {
      zh: "瑞士藥廠鼓勵員工出差度假時順便帶回土壤篩選抗生素。一袋從挪威高地挖回的泥巴裡長出普通黴菌，沒成為強效抗生素，卻壓制免疫排斥且不破壞骨髓，讓換心換肝不再只能仰賴運氣。",
      en: "Employees at Sandoz routinely gathered soil on vacations to screen for antibiotics. A Norwegian dirt sample yielded a fungus weak against germs yet remarkable at stopping organ rejection — cyclosporine transformed transplants."
    },
    source: {
      zh: "1970 · 挪威哈當厄爾高原與瑞士巴塞爾 · Sandoz / Jean-François Borel",
      en: "1970 · Hardangervidda, Norway & Basel · Sandoz / Jean-François Borel"
    },
    query: "cyclosporine 1970 Norway soil sample Sandoz Borel"
  },
  {
    id: "vitamin-c-scurvy-trial",
    year: "1747",
    tag: "medicine",
    title: {
      zh: "甲板上的兩顆柳丁與一顆檸檬，寫下首場現代臨床對照",
      en: "Two Oranges and a Lemon Sparked Controlled Trials"
    },
    story: {
      zh: "大航海時代壞血病奪走的水手比海戰還多。蘇格蘭船醫林德在索爾茲伯里號挑出 12 名病患分組給予醋、海水或柑橘，六天後吃柳丁與檸檬的兩人幾乎痊癒，孕育了現代臨床對照試驗概念。",
      en: "With scurvy killing more sailors than battle, ship surgeon James Lind split twelve afflicted men into six dietary pairs aboard HMS Salisbury. Those given oranges and lemons recovered within days, pioneering the controlled trial."
    },
    source: {
      zh: "1747 · 英國海軍索爾茲伯里號 · James Lind",
      en: "1747 · HMS Salisbury · James Lind"
    },
    query: "James Lind 1747 scurvy citrus HMS Salisbury controlled trial"
  },
  {
    id: "heparin-dog-liver",
    year: "1916",
    tag: "medicine",
    title: {
      zh: "想找加速凝血的成分，卻找到讓血液永遠不結塊的物質",
      en: "Looking for a Clotting Agent, Finding Its Opposite"
    },
    story: {
      zh: "二年級醫學生傑伊·麥克林被分配去提取能幫助止血的磷脂成分，卻在放置狗肝萃取物一陣子後發現它竟徹底阻止血液凝固。這項逆向結果誕生了外科與洗腎室必備的肝素。",
      en: "Assigned to isolate a blood-clotting factor, second-year medical student Jay McLean kept checking a canine liver extract and found it stopped coagulation entirely. Heparin went on to make open-heart surgery and dialysis safe."
    },
    source: {
      zh: "1916 · 約翰霍普金斯大學 · Jay McLean & William Henry Howell",
      en: "1916 · Johns Hopkins University · Jay McLean & William Howell"
    },
    query: "Jay McLean 1916 heparin dog liver Johns Hopkins"
  },
  {
    id: "first-computer-bug-moth",
    year: "1947",
    tag: "computing",
    title: {
      zh: "貼進工程日誌的那隻飛蛾，讓「debug」有了實體長相",
      en: "A Moth Taped Into the Logbook Made \"Bug\" Literal"
    },
    story: {
      zh: "哈佛 Mark II 電腦運算突然當機，工程師順著繼電器排線排查，竟在第 70 號接點夾出一隻死飛蛾。格蕾絲·霍普團隊將牠膠帶黏上工作日誌並寫下「發現首個真正的 bug」，成為軟體史最著名的註腳。",
      en: "When Harvard’s Mark II computer halted, operators pulled a trapped moth from Relay #70. Taping it into the logbook with the note \"First actual case of bug being found,\" Grace Hopper’s team immortalized the term debugging."
    },
    source: {
      zh: "1947 · 哈佛大學 Mark II 日誌（現藏史密森尼博物館） · Grace Hopper 團隊",
      en: "1947 · Harvard Mark II logbook (Smithsonian) · Grace Hopper team"
    },
    query: "1947 Mark II moth Relay 70 Grace Hopper first actual bug"
  },
  {
    id: "jacquard-punched-cards",
    year: "1804",
    tag: "computing",
    title: {
      zh: "讓織布機織出繁複花紋的打孔紙卡，悄悄成為程式祖先",
      en: "Punched Cards for Silk Brocade Became Early Software"
    },
    story: {
      zh: "雅卡爾改良提花織布機，用一連串打孔硬紙卡控制哪些經線舉起、哪些落下。這個「只換卡片不改機器就能換任務」的巧思，半世紀後啟發了分析機，一路連上二十世紀早期大型電腦。",
      en: "Joseph Marie Jacquard strung together punched cards to dictate which threads rose on silk looms. Separating instructions from hardware inspired Babbage’s Analytical Engine and echoed through a century of early computing."
    },
    source: {
      zh: "1804 · 法國里昂 · Joseph Marie Jacquard",
      en: "1804 · Lyon, France · Joseph Marie Jacquard"
    },
    query: "Jacquard loom 1804 punched cards computing history"
  },
  {
    id: "ada-lovelace-note-g",
    year: "1843",
    tag: "computing",
    title: {
      zh: "在沒有實體機器的時代，先看見它不只能算數字",
      en: "Seeing Music and Symbols Before the Machine Existed"
    },
    story: {
      zh: "愛達·洛芙萊斯原本受邀翻譯一篇分析機論文，她寫下的註解卻長達原文三倍。她在「註解 G」裡寫出計算白努利數的完整步驟，更點出這種機器只要編寫規則，未來連音樂與符號都能處理。",
      en: "Asked only to translate an essay on Babbage’s Analytical Engine, Ada Lovelace added notes three times as long. Note G laid out the first published algorithm and foresaw machines manipulating music and symbols, not merely numbers."
    },
    source: {
      zh: "1843 · 倫敦 · Ada Lovelace（《分析機草圖》註解 G）",
      en: "1843 · London · Ada Lovelace (Note G, Analytical Engine)"
    },
    query: "Ada Lovelace 1843 Note G Bernoulli algorithm Analytical Engine"
  },
  {
    id: "shannon-master-thesis",
    year: "1937",
    tag: "computing",
    title: {
      zh: "21 歲的碩士論文，把十九世紀的冷門邏輯接進了電線",
      en: "A Master’s Thesis Wired 19th-Century Logic Into Switches"
    },
    story: {
      zh: "十九世紀布林代數原本只躺在哲學與純數學的角落。香農暑假到貝爾實驗室打工擺弄電話交換繼電器，突然看出「開／關」正好對應「真／假」，寫下被後世譽為二十世紀最重要之一的碩士論文。",
      en: "Boolean algebra had sat quietly in pure logic for decades. While working on telephone relays, 21-year-old Claude Shannon saw that open and closed switches could execute true-and-false logic — laying the blueprint for digital computers."
    },
    source: {
      zh: "1937 · 麻省理工學院碩士論文 · Claude E. Shannon",
      en: "1937 · MIT master’s thesis · Claude E. Shannon"
    },
    query: "Claude Shannon 1937 master thesis Boolean relay circuits"
  },
  {
    id: "world-wide-web-cern-memo",
    year: "1989",
    tag: "computing",
    title: {
      zh: "主管在邊緣批下「模糊但令人興奮」的內部備忘錄",
      en: "A Memo Marked \"Vague, But Exciting\""
    },
    story: {
      zh: "為了不讓歐洲核子研究組織的人員與實驗資料隨離職四散，柏內茲-李寫了份極不起眼的內部管理提案。主管在封面批註「Vague, but exciting」默許他試試看，全球資訊網就從這行潦草字跡發芽。",
      en: "Frustrated that CERN physicists kept losing project notes across incompatible systems, Tim Berners-Lee circulated a modest memo. His supervisor penciled \"Vague, but exciting\" at the top — letting the World Wide Web quietly begin."
    },
    source: {
      zh: "1989 · 瑞士日內瓦 CERN · Tim Berners-Lee（批註者 Mike Sendall）",
      en: "1989 · CERN, Geneva · Tim Berners-Lee (noted by Mike Sendall)"
    },
    query: "Tim Berners-Lee 1989 CERN vague but exciting memo"
  },
  {
    id: "qr-code-go-game",
    year: "1994",
    tag: "computing",
    title: {
      zh: "午休下了一盤圍棋，催生今天掃遍街巷的黑白方塊",
      en: "A Lunchtime Game of Go Inspired the QR Code"
    },
    story: {
      zh: "豐田零件廠急需能高速辨識又不佔空間的新條碼，負責開發的原昌宏總卡在機器辨識角度容易混淆。直到某天午休盯著黑白棋盤上的子落位置，他突然領悟二維矩陣座標與三個定位角方塊的解法。",
      en: "Struggling to replace slow one-dimensional barcodes in auto factories, engineer Masahiro Hara found his breakthrough watching black and white stones on a lunchtime Go board — designing the two-dimensional QR Code."
    },
    source: {
      zh: "1994 · 日本愛知縣電裝公司（Denso Wave） · 原昌宏（Masahiro Hara）",
      en: "1994 · Denso Wave, Japan · Masahiro Hara"
    },
    query: "Masahiro Hara 1994 QR code Go game Denso"
  },
  {
    id: "webcam-coffee-pot",
    year: "1991",
    tag: "computing",
    title: {
      zh: "只是不想白跑一趟樓下看空咖啡壺，誕生史上第一台網路攝影機",
      en: "The First Webcam Simply Watched an Empty Coffee Pot"
    },
    story: {
      zh: "劍橋大學電腦實驗室只有「特洛伊房」放了一具咖啡壺，樓上工程師常走下去才撲空。幾個研究員把黑白鏡頭對準壺身並分享到內網桌面，這場怕白走路的小懶惰催生了網路即時影像。",
      en: "Tired of walking down flights of stairs only to find the lab’s Trojan Room coffee pot empty, Cambridge researchers pointed a spare grayscale camera at it and streamed tiny frames across the network — inventing the webcam."
    },
    source: {
      zh: "1991 · 英國劍橋大學電腦實驗室 · Quentin Stafford-Fraser & Paul Jardetzky",
      en: "1991 · Cambridge Computer Lab · Trojan Room coffee pot"
    },
    query: "Trojan Room coffee pot 1991 Cambridge first webcam"
  },
  {
    id: "packet-switching-resilience",
    year: "1964",
    tag: "computing",
    title: {
      zh: "為了承受斷裂風險的通訊草稿，成為全球網路的呼吸方式",
      en: "A Resilient Network Designed to Survive Severed Lines"
    },
    story: {
      zh: "冷戰時保羅·巴蘭擔心單一交換中心一炸即全盤癱瘓，提出把整封訊息切成微小「封包」，各自分散繞路再於終點重組。這套分散容錯架構被電信巨頭嘲笑多年，最後卻撐起今日整個網際網路。",
      en: "Tasked with designing communications resilient to damaged hubs, Paul Baran proposed chopping messages into tiny packets that route independently and reassemble at the destination. Dismissed by telecom giants, packet switching became the internet."
    },
    source: {
      zh: "1964 · 美國蘭德公司報告 · Paul Baran（英國 Donald Davies 獨立提出）",
      en: "1964 · RAND Corporation · Paul Baran (independently by Donald Davies)"
    },
    query: "Paul Baran 1964 RAND packet switching internet history"
  },
  {
    id: "postscript-printer-font",
    year: "1982",
    tag: "computing",
    title: {
      zh: "離開大公司之後，用數學曲線把文字從點陣鋸齒中解放",
      en: "Mathematical Curves Freed Type From Jagged Pixels"
    },
    story: {
      zh: "沃諾克與格施克在施樂研究多年未獲採納，乾脆辭職創辦小公司，用貝茲曲線描述字形讓任何螢幕與印表機放大都不再鋸齒。PostScript 意外點燃了 1980 年代桌上出版與數位字體革命。",
      en: "Leaving Xerox when their page-description research stalled, John Warnock and Charles Geschke turned letters into scalable mathematical curves. PostScript ignited desktop publishing across studios and homes."
    },
    source: {
      zh: "1982 · 美國加州聖荷西 Adobe · John Warnock & Charles Geschke",
      en: "1982 · Adobe, San Jose · John Warnock & Charles Geschke"
    },
    query: "PostScript 1982 Warnock Geschke Adobe desktop publishing"
  },
  {
    id: "touchscreen-air-traffic",
    year: "1965",
    tag: "computing",
    title: {
      zh: "幫航管員省下視線切換的一塊觸控玻璃",
      en: "Touch Glass Built So Radar Operators Could Keep Looking"
    },
    story: {
      zh: "英國皇家雷達機構的約翰遜煩惱航管員必須一邊緊盯暗室雷達光點、一邊摸索桌上的旋鈕。他在顯示屏表面鋪上導線做出早期電容式觸控螢幕，雖然笨重昂貴，卻讓「直接觸碰畫面」第一次成立。",
      en: "To spare air-traffic controllers from glancing between glowing radar scopes and control panels, E. A. Johnson coated a screen with conductive wires in 1965 — crafting the first working capacitive touchscreen."
    },
    source: {
      zh: "1965 · 英國皇家雷達機構（RRE Malvern） · E. A. Johnson",
      en: "1965 · Royal Radar Establishment, Malvern · E. A. Johnson"
    },
    query: "E A Johnson 1965 capacitive touchscreen air traffic radar"
  },
  {
    id: "rsa-public-key-seder",
    year: "1977",
    tag: "computing",
    title: {
      zh: "逾越節晚宴後失眠的深夜，想出陌生人也能寄密信的鑰匙",
      en: "A Sleepless Night Turned Prime Factors Into Modern Privacy"
    },
    story: {
      zh: "里維斯特、薩莫爾與阿德曼反覆推翻了四十多個公開金鑰點子。1977 年春晚宴返家後，里維斯特在失眠夜裡把兩個大質數相乘容易、拆解極難的特性寫進數論同餘式，一舉造就保護網路銀行與 HTTPS 的 RSA。",
      en: "After rejecting dozens of candidate ciphers, Ron Rivest returned from a Passover dinner unable to sleep and scribbled an equation pairing easy multiplication with hard prime factoring. RSA still underpins secure web traffic today."
    },
    source: {
      zh: "1977 · 麻省理工學院 · Rivest, Shamir & Adleman",
      en: "1977 · MIT · Rivest, Shamir & Adleman"
    },
    query: "RSA 1977 Rivest Shamir Adleman Passover sleepless night"
  },
  {
    id: "unicode-pangram-design",
    year: "1987",
    tag: "computing",
    title: {
      zh: "厭倦了寄封信就變亂碼，工程師替世界文字蓋了同一棟樓",
      en: "Ending Garbled Text by Building One House for Every Script"
    },
    story: {
      zh: "早期電腦圈各國各設編碼表，中、日、韓、阿拉伯文一換台機器就崩成亂碼。一群工程師在 1987 年起草「所有語言共居一張字元表」的構想，最終長成今日承載逾十五萬字元的 Unicode。",
      en: "Incompatible regional encodings long turned multilingual files into gibberish. In 1987 a small team sketched a single universal table where every script could share the same file — evolving into Unicode."
    },
    source: {
      zh: "1987–1991 · Xerox 與 Apple 聯合提案 · Joe Becker, Lee Collins & Mark Davis",
      en: "1987–1991 · Xerox & Apple · Joe Becker, Lee Collins & Mark Davis"
    },
    query: "Unicode 1988 Joe Becker Lee Collins Mark Davis history"
  },
  {
    id: "mouse-wooden-shell",
    year: "1964",
    tag: "computing",
    title: {
      zh: "兩枚垂直滾輪加上一具手刨木頭外殼，抓住了螢幕游標",
      en: "Two Perpendicular Wheels Inside a Carved Block of Wood"
    },
    story: {
      zh: "恩格爾巴特團隊比較了光筆、搖桿與膝蓋轉輪後，由比爾·英格利許在車間刨出裝著兩枚金屬輪的木盒。細細拖著電線的模樣像極了老鼠，它默默改變了億萬人與電腦相處的肢體直覺。",
      en: "After testing light pens, joysticks, and knee controls, Bill English carved a wooden block around two perpendicular metal wheels for Douglas Engelbart. Its trailing wire earned it the nickname \"mouse.\""
    },
    source: {
      zh: "1964 · 史丹佛研究所（SRI） · Douglas Engelbart & Bill English",
      en: "1964 · Stanford Research Institute · Douglas Engelbart & Bill English"
    },
    query: "Douglas Engelbart Bill English 1964 wooden mouse prototype"
  },
  {
    id: "gps-sputnik-doppler",
    year: "1957",
    tag: "computing",
    title: {
      zh: "聽著蘇聯衛星的嗶嗶聲，逆向推算出了今天的 GPS 衛星定位",
      en: "Listening to Sputnik’s Beep Sparked Global Positioning"
    },
    story: {
      zh: "兩名約翰霍普金斯物理學家在午餐時用都卜勒頻移算出剛升空史普尼克 1 號的軌道。主管隨口反問：如果能從已知地點算出未知衛星，那反過來也能從已知衛星算出地面哪裡嗎？這句話催生了 GPS。",
      en: "Tracking Sputnik 1’s radio shift over lunch, two physicists plotted the satellite’s orbit. Their director asked the reverse question: if a known point can locate a satellite, can known satellites locate any point on Earth?"
    },
    source: {
      zh: "1957 · 約翰霍普金斯應用物理實驗室 · William Guier, George Weiffenbach & Frank McClure",
      en: "1957 · Johns Hopkins APL · Guier, Weiffenbach & McClure"
    },
    query: "Sputnik 1957 Doppler shift Johns Hopkins APL GPS Transit"
  },
  {
    id: "continental-drift-jigsaw",
    year: "1912",
    tag: "earth",
    title: {
      zh: "把南美與非洲海岸線拉在一起看，像同一張被撕破的舊信紙",
      en: "Coastlines That Fit Like a Torn Letter"
    },
    story: {
      zh: "氣象學家韋格納看著世界地圖疑惑南美東岸與非洲西岸怎麼契合得宛如拼圖，連古老蕨類化石都恰好接軌。他因此提出大陸漂移說遭嘲笑數十年，直到海底擴張證實板塊真的在腳下緩慢行走。",
      en: "Meteorologist Alfred Wegener was struck by how South America and Africa fit like torn paper, matching ancient fossils on both shores. Ridiculed for decades, continental drift became the centerpiece of plate tectonics."
    },
    source: {
      zh: "1912 · 德國法蘭克福地質學會演講 · Alfred Wegener",
      en: "1912 · Frankfurt Geological Association · Alfred Wegener"
    },
    query: "Alfred Wegener 1912 continental drift fossils jigsaw"
  },
  {
    id: "chicxulub-iridium-layer",
    year: "1980",
    tag: "earth",
    title: {
      zh: "拿稀有金屬當碼錶測沉積速度，卻撞上恐龍滅絕的灰燼層",
      en: "Measuring Sediment Speed With Iridium Hit Dinosaur Extinction"
    },
    story: {
      zh: "沃爾特·阿瓦雷茲只想靠微量的宇宙銥元素估算義大利岩石層沉積了多久，物理學家父親一測卻驚呼交界處銥含量暴增上百倍。這條薄薄黏土層證實六千六百萬年前曾有小行星撞擊改寫生命史。",
      en: "Using cosmic iridium to clock limestone deposition in Italy, Walter Alvarez and his physicist father found a hundredfold spike right where dinosaurs vanished — exposing the Chicxulub asteroid impact."
    },
    source: {
      zh: "1980 · 義大利古比奧地層 · Luis & Walter Alvarez（《Science》）",
      en: "1980 · Gubbio, Italy · Luis & Walter Alvarez (Science)"
    },
    query: "Alvarez 1980 iridium layer Gubbio Chicxulub extinction"
  },
  {
    id: "earth-age-lead-cleanroom",
    year: "1956",
    tag: "earth",
    title: {
      zh: "為了算準地球幾歲，意外揪出覆蓋全人類血液的鉛污染",
      en: "Dating Earth Uncovered Global Lead Contamination"
    },
    story: {
      zh: "派特森測定隕石鉛同位素算出地球年齡為 45.5 億年，期間卻一直被實驗室空氣裡莫名其妙的鉛灰干擾。打造超潔淨室追查源頭後，他揭穿含鉛汽油讓現代人體含鉛量暴增數百倍並推動禁用。",
      en: "Clair Patterson built the first ultra-clean lab simply to stop stray lead from ruining his meteorite dating of Earth (4.55 billion years). Tracing that airborne dust exposed global pollution from leaded gasoline."
    },
    source: {
      zh: "1956 · 加州理工學院 · Clair Cameron Patterson",
      en: "1956 · Caltech · Clair Patterson"
    },
    query: "Clair Patterson 1956 age of Earth cleanroom leaded gasoline"
  },
  {
    id: "deep-sea-hydrothermal-vents",
    year: "1977",
    tag: "earth",
    title: {
      zh: "以為漆黑海底只有荒漠，卻遇見不靠太陽活下去的巨型管蟲",
      en: "A Living Oasis Without Sunlight Miles Below the Waves"
    },
    story: {
      zh: "阿爾文號潛艇下潛至 2500 公尺加拉巴哥海溝原只想測量海底熱泉溫度，探照燈卻照出高聳的紅冠巨型管蟲與盲蝦群。人類第一次確認生命根本不必只靠陽光，地底硫化氫同樣能燃起生態系。",
      en: "Diving 2,500 meters near the Galápagos strictly to map warm volcanic seeps, scientists aboard Alvin lit up towering red tube worms thriving in total darkness — proving ecosystems can run on chemistry instead of sunlight."
    },
    source: {
      zh: "1977 · 加拉巴哥裂谷 · DSV Alvin 潛艇考察隊（Woods Hole）",
      en: "1977 · Galápagos Rift · DSV Alvin expedition (WHOI)"
    },
    query: "1977 Alvin hydrothermal vents Galapagos giant tube worms"
  },
  {
    id: "ozone-hole-data-outlier",
    year: "1985",
    tag: "earth",
    title: {
      zh: "衛星軟體自動刪掉「異常低值」，老老實實的地面紀錄救了天空",
      en: "Software Filtered Out the Ozone Hole as an Error"
    },
    story: {
      zh: "南極英國站人員發現春季臭氧量年年暴跌，一度不敢相信直到反覆檢修老式光譜儀仍如故。後來追查發現美國衛星其實早就拍到了，只是濾除程式認定數字低得太離譜而自動當雜訊丟掉。",
      en: "British observers in Antarctica double-checked aging instruments as spring ozone plunged year after year. American satellites had actually recorded the drop all along — software simply discarded the lows as impossible glitches."
    },
    source: {
      zh: "1985 · 英國南極調查局哈雷站 · Joe Farman, Brian Gardiner & Jonathan Shanklin",
      en: "1985 · Halley Bay, Antarctica · Farman, Gardiner & Shanklin"
    },
    query: "1985 ozone hole Farman Halley Bay satellite outlier filter"
  },
  {
    id: "keeling-curve-co2",
    year: "1958",
    tag: "earth",
    title: {
      zh: "這條會呼吸的鋸齒曲線，替人類留下了地球發燒的日記",
      en: "A Sawtooth Line That Recorded Earth Breathing"
    },
    story: {
      zh: "基林帶著自己手工調校的氣體分析儀登上夏威夷高山，起初只打算長期記錄純淨空氣中的二氧化碳。結果數據畫出宛如肺葉呼吸的季節起伏，以及逐年攀升無法否認的上升斜率。",
      en: "Setting a precise analyzer high on Mauna Loa, Charles David Keeling simply wanted clean baseline readings of atmospheric CO2. His steady chart captured the planet’s seasonal breath — riding atop a relentless upward climb."
    },
    source: {
      zh: "1958 · 夏威夷茂納羅亞觀測站 · Charles David Keeling（Keeling Curve）",
      en: "1958 · Mauna Loa Observatory · Charles David Keeling"
    },
    query: "Charles David Keeling 1958 Mauna Loa CO2 curve"
  },
  {
    id: "mid-ocean-magnetic-stripes",
    year: "1963",
    tag: "earth",
    title: {
      zh: "海底玄武岩上的斑馬條紋，像磁帶般錄下地球磁極倒轉史",
      en: "Seafloor Zebra Stripes Recorded Earth’s Magnetic Flips"
    },
    story: {
      zh: "海洋磁力儀掃過大西洋中洋脊兩側時，描出對稱得不可思議的黑白磁極條紋。這張意外的地質錄音帶證實新地殼不斷從裂谷湧出推開兩岸大陸，為板塊構造論補上最後一塊鐵證。",
      en: "Towing magnetometers across mid-ocean ridges revealed strikingly symmetrical magnetic stripes. Like tape from a recorder, cooling seafloor lava had logged Earth’s reversing magnetic poles, sealing proof of seafloor spreading."
    },
    source: {
      zh: "1963 · 英國劍橋 · Fred Vine & Drummond Matthews（及 Lawrence Morley）",
      en: "1963 · Cambridge · Vine, Matthews & Morley"
    },
    query: "Vine Matthews Morley 1963 magnetic stripes seafloor spreading"
  },
  {
    id: "ice-age-milankovitch",
    year: "1920s",
    tag: "earth",
    title: {
      zh: "戰俘營裡靠紙筆算出的軌道節拍，半世紀後獲深海泥芯證實",
      en: "Orbital Math From a Wartime Desk Matched Deep-Sea Mud"
    },
    story: {
      zh: "米蘭科維奇在一戰拘禁期間只用鉛筆與對數表，算出地球公轉橢圓率、傾角與歲差的百年週期。學界曾冷落他數十年，直到 1976 年海底有孔蟲岩芯證實冰河期確實跟隨天文節奏起落。",
      en: "With only paper and log tables during World War I internment, Milutin Milanković calculated subtle wobbles in Earth’s orbit. Ignored for decades, his math matched deep-sea sediment cores uncovered in 1976."
    },
    source: {
      zh: "1920s / 1976 · 貝爾格勒 · Milutin Milanković（Hays, Imbrie & Shackleton 驗證）",
      en: "1920s / 1976 · Belgrade · Milutin Milanković (verified 1976)"
    },
    query: "Milutin Milankovic orbital cycles 1976 deep sea cores ice age"
  },
  {
    id: "earths-solid-inner-core",
    year: "1936",
    tag: "earth",
    title: {
      zh: "地震紙捲上多出來的一絲微弱反彈波，揭開實心鐵核",
      en: "A Faint Seismic Echo Revealed Earth’s Solid Heart"
    },
    story: {
      zh: "大家原先都相信地心是一個單純的液態熔融球體。丹麥地震學家萊曼仔細檢查紐西蘭大地震在「陰影區」不該出現的微弱震波，推斷液態外核裡還藏著一顆堅硬的固態金屬內核。",
      en: "Seismologists assumed Earth’s core was wholly molten. Checking weak waves arriving inside a supposed \"shadow zone\" after a 1929 New Zealand quake, Inge Lehmann deduced a solid inner core hiding inside the liquid one."
    },
    source: {
      zh: "1936 · 丹麥哥本哈根 · Inge Lehmann（論文標題僅簡短寫作《P’》）",
      en: "1936 · Copenhagen · Inge Lehmann (paper titled simply \"P’\")"
    },
    query: "Inge Lehmann 1936 inner core P prime seismic wave"
  },
  {
    id: "stromatolites-living-fossils",
    year: "1956",
    tag: "earth",
    title: {
      zh: "找石油卻在淺灣踩進了 35 億年前地球呼吸的模樣",
      en: "Oil Prospectors Stumbled Into Earth’s Earliest Breath"
    },
    story: {
      zh: "探勘團隊在西澳鯊魚灣原本想尋覓礦藏，卻在鹹度極高的淺海遇見一簇簇岩石般的圓丘「疊層石」。裡面活著的藍綠菌群落，正是數十億年前默默將地球大氣填入氧氣的古老推手。",
      en: "Surveying Western Australia’s Shark Bay, geologists came across eerie living domes called stromatolites. Built by cyanobacteria in hypersaline shallows, they mirror the 3.5-billion-year-old mats that oxygenated our atmosphere."
    },
    source: {
      zh: "1956 · 西澳鯊魚灣哈梅林池 · Phillip Playford 等地質調查隊",
      en: "1956 · Shark Bay, Western Australia · Phillip Playford survey"
    },
    query: "Shark Bay 1956 stromatolites discovery Playford cyanobacteria"
  },
  {
    id: "earth-circumference-well",
    year: "240 BCE",
    tag: "earth",
    title: {
      zh: "聽說遠方有一口正午無影的井，他只用一根木棍算出地球大小",
      en: "A Sunlit Well and One Stick Measured the Planet"
    },
    story: {
      zh: "亞歷山卓圖書館長埃拉托斯特尼讀到紀錄：夏至正午太陽能直射塞尼城深井的井底。他立刻量出同日同刻亞歷山卓方尖碑的影長傾角約為圓周五十分之一，憑一項簡單幾何就把地球周長算得八九不離十。",
      en: "Reading that noon sunlight hit the bottom of a well in Syene on the summer solstice, librarian Eratosthenes measured a shadow angle of 7.2 degrees in Alexandria — estimating Earth’s circumference with remarkable accuracy."
    },
    source: {
      zh: "約 240 BCE · 埃及亞歷山卓圖書館 · Eratosthenes",
      en: "c. 240 BCE · Library of Alexandria · Eratosthenes"
    },
    query: "Eratosthenes 240 BCE circumference of Earth well Syene Alexandria"
  },
  {
    id: "pompeii-time-capsule",
    year: "1748",
    tag: "earth",
    title: {
      zh: "為王宮挖一條引水溝，敲開了一座睡了一千六百年的日常之城",
      en: "Digging a Canal Reopened a Frozen Roman Morning"
    },
    story: {
      zh: "十八世紀工程兵在拿坡里郊外開鑿水渠時撞見彩繪壁畫與石像，原以為只是無名小鎮。幾十年間的層層清挖，讓被維蘇威火山灰完整封存的街市、烤爐麵包與塗鴉重新站回人間。",
      en: "Soldiers digging an irrigation channel near Naples struck frescoes and marble statues beneath ash. Careful excavation uncovered Pompeii — preserving loaves in ovens, street signs, and everyday Roman life sealed in 79 CE."
    },
    source: {
      zh: "1748 · 義大利坎帕尼亞（79 CE 維蘇威火山爆發掩埋）",
      en: "1748 · Campania, Italy (buried by Vesuvius, 79 CE)"
    },
    query: "Pompeii 1748 rediscovery canal excavation Vesuvius"
  },
  {
    id: "lake-nyos-outgassing",
    year: "1986",
    tag: "earth",
    title: {
      zh: "沒有火焰的沉默噴發，讓地質學認識了會釋放窒息雲的深湖",
      en: "A Silent Eruption Revealed Lakes Can Hold Deadly Breath"
    },
    story: {
      zh: "1986 年喀麥隆尼奧斯湖一夜之間湧出無聲無臭的二氧化碳重霧，震驚全球地質界。這場慘痛意外揭穿了火山底層氣體能在深湖底高壓累積的「湖泊噴發」機制，促成後來的垂直排氣管減災設計。",
      en: "In 1986 a silent cloud of dense carbon dioxide spilled out of Cameroon’s Lake Nyos, alerting geologists to the rare hazard of limnic eruptions. Engineers subsequently installed degassing pipes to safely vent trapped gas."
    },
    source: {
      zh: "1986 · 喀麥隆西北部尼奧斯湖（後續設置減災排氣管）",
      en: "1986 · Lake Nyos, Cameroon (degassing pipes installed 2001)"
    },
    query: "Lake Nyos 1986 limnic eruption carbon dioxide degassing"
  },
  {
    id: "yellowstone-supervolcano-caldera",
    year: "1960s",
    tag: "earth",
    title: {
      zh: "站得夠遠看航照圖，才發現整座國家公園本身就是一座火山口",
      en: "Zooming Out Revealed the Whole Park Was One Crater"
    },
    story: {
      zh: "站在地面上的旅人只能驚嘆間歇泉與熱泉，多年來沒人猜得出牠們的共同來源。直到 1960 年代地質學家把數張高空航照拚在一起往後退一步，赫然發現整片數十公里寬的盆地就是超級破火山口。",
      en: "For a century visitors admired geysers and hot pools without grasping their scale. Only when geologists pieced together aerial photos in the 1960s did the entire Yellowstone basin snap into focus as one colossal caldera."
    },
    source: {
      zh: "1960s · 美國懷俄明州黃石國家公園 · Robert L. Christiansen (USGS)",
      en: "1960s · Yellowstone National Park · Robert L. Christiansen (USGS)"
    },
    query: "Yellowstone caldera 1960s Robert Christiansen USGS aerial photos"
  },
  {
    id: "rosetta-stone-trench",
    year: "1799",
    tag: "history",
    title: {
      zh: "挖戰壕撬出來的一塊舊石頭，替沉默三千年的象形文配了字典",
      en: "A Fortress Trench Unearthed a Key to Silent Stones"
    },
    story: {
      zh: "拿破崙軍隊在埃及拉希德整修老舊堡壘地基時，士兵撬出一塊寫滿三種文字的黑色玄武岩。這份同時刻著聖書體、世俗體與古希臘文的石碑，最終幫助商博良解開沉睡千年的古埃及文。",
      en: "Reinforcing a fort near Rashid, French soldiers pulled a dark slab inscribed with three scripts from a crumbling wall. Carrying the same decree in hieroglyphs, Demotic, and Greek, the Rosetta Stone unlocked ancient Egypt."
    },
    source: {
      zh: "1799 · 埃及拉希德 · Pierre-François Bouchard（1822 Champollion 破譯）",
      en: "1799 · Rashid, Egypt · Pierre-François Bouchard (deciphered 1822)"
    },
    query: "Rosetta Stone 1799 Bouchard Champollion decipherment"
  },
  {
    id: "dead-sea-scrolls-goat",
    year: "1947",
    tag: "history",
    title: {
      zh: "對著洞穴丟出一塊找羊的小石頭，聽見了兩千年前陶罐碎裂聲",
      en: "A Stone Tossed After a Lost Goat Hit Ancient Clay"
    },
    story: {
      zh: "貝都因牧羊青年追尋走失山羊，隨手往懸崖裂縫扔了塊石頭想把羊嚇出來，卻聽見屋裡不該出現的清脆陶罐破聲。爬進洞裡一看，整批保存兩千多年的古希伯來語死海古卷就此重見光明。",
      en: "Tossing a rock into a cliff cave to flush out a stray goat, a Bedouin shepherd heard shattering pottery instead. Inside lay jars cradling two-thousand-year-old manuscripts — the Dead Sea Scrolls."
    },
    source: {
      zh: "1947 · 庫姆蘭洞穴 · Muhammed edh-Dhib 等牧羊人",
      en: "1947 · Qumran Caves · Muhammed edh-Dhib & companions"
    },
    query: "Dead Sea Scrolls 1947 Qumran goat stone pottery"
  },
  {
    id: "oracle-bones-pharmacy",
    year: "1899",
    tag: "history",
    title: {
      zh: "差點被熬進藥罐的中藥「龍骨」，保留了商代最早的信史",
      en: "Soup-Pot \"Dragon Bones\" Held China’s Earliest Writing"
    },
    story: {
      zh: "清末金石學家王懿榮罹患瘧疾抓藥，敏銳察覺中藥材「龍骨」骨片上刻著工整的古老筆畫。追查貨源到河南安陽小屯村後，商代甲骨文走出神話與藥舖，把華夏文字信史往前推了一千多年。",
      en: "Ordering medicinal \"dragon bones\" for illness in 1899, scholar Wang Yirong noticed deliberate carvings etched across the fragments. Traced to Anyang, the oracle bones pulled the Shang Dynasty out of legend into verifiable history."
    },
    source: {
      zh: "1899 · 北京與河南安陽殷墟 · 王懿榮（Wang Yirong）",
      en: "1899 · Beijing & Anyang, Henan · Wang Yirong"
    },
    query: "Wang Yirong 1899 oracle bones dragon bones Anyang"
  },
  {
    id: "dunhuang-library-cave",
    year: "1900",
    tag: "history",
    title: {
      zh: "清理積沙時敲出一聲空響，推開了沉睡千年的世界時間膠囊",
      en: "A Hollow Sound Behind Sand Opened a Thousand-Year Vault"
    },
    story: {
      zh: "敦煌莫高窟牆壁積沙剝落，王圓箓敲掃壁面時聽見不該有的空洞回音。鑿開抹平的封泥牆後，一個藏有逾五萬件唐宋文書、世界最早標註年份雕版印書《金剛經》的藏經洞悄然開啟。",
      en: "Sweeping drifting sand from a Dunhuang grotto wall, Wang Yuanlu heard a hollow echo. Breaking through the plaster revealed a sealed chamber holding over 50,000 manuscripts, including the earliest dated printed book, the Diamond Sutra."
    },
    source: {
      zh: "1900 · 甘肅敦煌莫高窟第 17 窟（蔵經洞）",
      en: "1900 · Mogao Cave 17, Dunhuang, Gansu"
    },
    query: "Dunhuang Cave 17 1900 library cave Diamond Sutra"
  },
  {
    id: "terracotta-army-well",
    year: "1974",
    tag: "history",
    title: {
      zh: "抗旱打井挖到了陶土鼻子，喚醒整支地下兩千年的軍陣",
      en: "Digging a Dry-Season Well Struck an Underground Army"
    },
    story: {
      zh: "1974 年春陝西臨潼一帶大旱，農民楊志發兄弟相約挖井取水，下鋤卻撞出堅硬紅陶碎片與真人般大小的無頭陶軀幹。隨後考古隊清開黃土，八千多尊面容各異的秦始皇兵馬俑緩緩現身。",
      en: "During a drought in 1974, farmers digging a well outside Xi’an hit broken terracotta and bronze arrowheads instead of water. Excavations soon uncovered thousands of life-sized soldiers guarding China’s first emperor."
    },
    source: {
      zh: "1974 · 陝西西安臨潼區西楊村 · 楊志發等農民",
      en: "1974 · Lintong, Xi’an, Shaanxi · Yang Zhifa & fellow villagers"
    },
    query: "Terracotta Army 1974 farmers well digging Xi an"
  },
  {
    id: "printing-press-wine-screw",
    year: "1440s",
    tag: "history",
    title: {
      zh: "把葡萄榨汁機轉個念頭拿來壓紙，讓書籍走出修道院高牆",
      en: "A Wine Press Repurposed to Move Ideas Faster Than Horses"
    },
    story: {
      zh: "萊茵河畔金匠古騰堡看慣了酒莊裡沉重的螺旋榨汁機，把同樣的均勻下壓力搬進金屬活字與油性墨水裡。原本只有少數修道士抄得起的手抄書，一夕間走進市鎮教室與科學討論桌。",
      en: "Borrowing the steady screw pressure of Rhineland wine presses and combining it with movable metal type and oil-based ink, Johannes Gutenberg broke the monopoly on copied knowledge and accelerated scientific exchange."
    },
    source: {
      zh: "約 1440–1450 · 德國美因茨 · Johannes Gutenberg",
      en: "c. 1440–1450 · Mainz, Germany · Johannes Gutenberg"
    },
    query: "Johannes Gutenberg 1440s printing press wine screw Mainz"
  },
  {
    id: "brass-telescope-children",
    year: "1608",
    tag: "history",
    title: {
      zh: "眼鏡師把兩片鏡片舉成直線，人類第一次看清月亮上的坑",
      en: "Two Spectacle Lenses Ended the Smooth Sky"
    },
    story: {
      zh: "荷蘭眼鏡師利珀希申請望遠鏡專利的消息幾個月後傳進義大利，伽利略沒見過實物就動手磨製出放大二十倍的鏡筒。對準夜空第一眼，他打破兩千年哲學想像：月亮坑坑疤疤，木星還帶著四顆小月亮。",
      en: "Hearing word of Hans Lippershey’s spectacle-lens tube patent in Holland, Galileo ground his own higher-power lenses. Turning them skyward, he saw a scarred Moon and four moons circling Jupiter — shattering ancient perfection."
    },
    source: {
      zh: "1608–1609 · 荷蘭米德爾堡與義大利帕多瓦 · Lippershey & Galileo",
      en: "1608–1609 · Middelburg & Padua · Lippershey & Galileo"
    },
    query: "Hans Lippershey 1608 telescope patent Galileo 1609"
  },
  {
    id: "antikythera-mechanism",
    year: "1901",
    tag: "history",
    title: {
      zh: "躲避風暴潛進陌生海底，撈起一座兩千年前的青銅齒輪電腦",
      en: "Storm-Sheltered Divers Found a 2,000-Year-Old Gear Computer"
    },
    story: {
      zh: "希臘採海綿潛水船被地中海暴風吹偏，潛水員在陌生沉船打撈出一塊看似腐爛石頭的綠鏽銅塊。直到幾個月後乾裂露出精細嚙合的齒輪，百年後 X 光斷層掃描才驚嘆它竟能計算日食與奧運週期。",
      en: "Driven off course by a storm in 1900, Greek sponge divers salvaged a corroded green lump from a Roman-era wreck. Cracking open into intricate bronze gears, it proved to be an ancient astronomical calculator centuries ahead of its time."
    },
    source: {
      zh: "1901 · 希臘安提基特拉島外海（現藏雅典國家考古博物館）",
      en: "1901 · Off Antikythera, Greece (National Archaeological Museum, Athens)"
    },
    query: "Antikythera mechanism 1901 sponge divers storm bronze gears"
  },
  {
    id: "lascaux-cave-dog",
    year: "1940",
    tag: "history",
    title: {
      zh: "追著掉進地洞的小狗，抬頭撞見一萬七千年前的奔牛",
      en: "Searching for a Dog Revealed 17,000-Year-Old Horses"
    },
    story: {
      zh: "四名法國少年在樹林陪著尋找落穴小狗 Robot 的線索，撥開樹根順著窄縫爬下去，提燈照亮洞壁那刻全員屏息：數百頭栩栩如生、彷彿正呼吸奔跑的遠古野牛與駿馬繞著石穹奔騰。",
      en: "In 1940 four French teenagers widened a wooded hole where a dog had slipped in. Raising their lantern underground revealed hundreds of vividly painted Ice Age bulls, deer, and horses curving across the Lascaux ceiling."
    },
    source: {
      zh: "1940 · 法國多爾多涅省拉斯科洞窟（約 17,000 年前）",
      en: "1940 · Lascaux Cave, Dordogne, France (c. 17,000 years old)"
    },
    query: "Lascaux cave 1940 teenagers dog Robot discovery"
  },
  {
    id: "paper-making-recycling",
    year: "105 CE",
    tag: "history",
    title: {
      zh: "把破布、麻線和舊漁網煮成紙，讓知識不再被竹簡重量綁住",
      en: "Boiling Rags and Old Nets Freed Words From Bamboo Weight"
    },
    story: {
      zh: "竹簡笨重、絲帛昂貴，讀書與通信一度是少數人的奢侈。東漢蔡倫總結前人技術改用樹皮、破布與廢棄漁網造出平整輕巧的紙張，大幅壓低書寫成本，讓思想得以跟著商隊跨越歐亞大陸。",
      en: "With silk too costly and bamboo scrolls brutally heavy, Cai Lun refined pulping techniques using tree bark, hemp scraps, rags, and worn fishing nets — creating light, affordable paper that carried scholarship across Eurasia."
    },
    source: {
      zh: "105 CE · 東漢洛陽（《後漢書》載蔡倫監製改良）",
      en: "105 CE · Luoyang, Eastern Han Dynasty (Cai Lun)"
    },
    query: "Cai Lun 105 CE papermaking rags fishing nets Han Dynasty"
  },
  {
    id: "marine-chronometer-h4",
    year: "1759",
    tag: "history",
    title: {
      zh: "沒有大學文憑的木匠造出一只懷錶，終結遠洋迷航世紀",
      en: "A Self-Taught Carpenter Solved Longitude With a Pocket Watch"
    },
    story: {
      zh: "歐洲海軍長期為無法在顛簸海浪算出經度而苦，皇家天文台都一心盼著靠複雜星象表解決。約翰·哈里森卻獨自埋頭四十餘年打磨出克服溫差與晃動的 H4 航海鐘，讓船隻終於知道自己在哪裡。",
      en: "While elite astronomers sought longitude in complex star tables, self-taught carpenter John Harrison spent four decades building steady marine timekeepers. His compact H4 watch solved safe ocean navigation."
    },
    source: {
      zh: "1759 · 英國倫敦 · John Harrison（格林威治天文台現存 H4）",
      en: "1759 · London · John Harrison (H4 chronometer, Greenwich)"
    },
    query: "John Harrison 1759 H4 marine chronometer longitude carpenter"
  },
  {
    id: "braille-night-writing",
    year: "1824",
    tag: "history",
    title: {
      zh: "十五歲少年改良軍用「夜間暗碼」，替全球盲人打開閱讀世界",
      en: "A Teen Simplified Military Night Code Into Braille"
    },
    story: {
      zh: "法軍上尉巴比埃原本設計十二點凸字供士兵夜間不點火閱讀密令，卻過於繁複難以流暢書寫。巴黎盲校十五歲的路易·布萊葉縮簡成六點矩陣，一個手指指腹便能輕觸整座人類圖書館。",
      en: "Captain Charles Barbier invented raised twelve-dot \"night writing\" so soldiers could read orders in the dark. At fifteen, blind student Louis Braille distilled it into an elegant six-dot cell still read worldwide."
    },
    source: {
      zh: "1824 · 巴黎皇家盲童學校 · Louis Braille",
      en: "1824 · National Institute for Blind Youth, Paris · Louis Braille"
    },
    query: "Louis Braille 1824 Charles Barbier night writing 6 dots"
  },
  {
    id: "ashurbanipal-tablets",
    year: "1849",
    tag: "history",
    title: {
      zh: "焚毀皇宮的一場大火，反而把脆弱的楔形文字泥板烤成了永恆",
      en: "The Fire That Sacked a Palace Baked Its Library Permanent"
    },
    story: {
      zh: "西元前 612 年亞述首都尼尼微遭攻陷燒毀，紙草早就化為灰燼，但兩萬五千多塊未曬硬的泥板書卻在烈火裡被高溫燒製成堅固陶片。兩千多年後出土，讓最早史詩《吉爾伽美什》奇蹟存活至今。",
      en: "When invaders burned Nineveh in 612 BCE, ordinary scrolls turned to ash — yet the blaze kiln-baked over 25,000 clay tablets of Ashurbanipal’s library into hard ceramic, preserving the Epic of Gilgamesh for millennia."
    },
    source: {
      zh: "1849 · 伊拉克尼尼微遺址 · Austen Henry Layard & Hormuzd Rassam",
      en: "1849 · Nineveh, Iraq · Austen Henry Layard & Hormuzd Rassam"
    },
    query: "Library of Ashurbanipal 1849 Nineveh fire baked clay tablets Gilgamesh"
  },
  {
    id: "svalbard-permafrost-seed-vault",
    year: "2008",
    tag: "history",
    title: {
      zh: "在北極永凍山腹鑿出保險箱，替萬年農耕留下一份備份",
      en: "A Frozen Backup Vault Carved for Ten Millennia of Crops"
    },
    story: {
      zh: "眼看戰爭與災害不斷抹去珍貴的單一地方種子，科學界選擇在遠離戰線的北緯 78 度斯瓦爾巴群島永凍層開挖地窖。即使斷電，自然嚴寒仍替全球一百多萬份作物樣本保留了重來一次的岔路。",
      en: "To ensure wars or floods never erase centuries of crop diversity, scientists carved a vault deep into Arctic permafrost at 78°N. Even without power, the frozen rock safeguards over a million seed samples as humanity’s quiet backup."
    },
    source: {
      zh: "2008 · 挪威斯瓦爾巴群島朗伊爾城 · Global Seed Vault",
      en: "2008 · Svalbard, Norway · Svalbard Global Seed Vault"
    },
    query: "Svalbard Global Seed Vault 2008 permafrost Arctic backup"
  },
  {
    id: "babylonian-jupiter-trapezoids",
    year: "350 BCE",
    tag: "cosmos",
    title: {
      zh: "刻在巴比倫泥板上的木星梯形面積",
      en: "Jupiter's Velocity Plotted as a Babylonian Trapezoid"
    },
    story: {
      zh: "學界原以為古巴比倫天文只懂純算術，直到 2016 年解密的楔形泥板揭露，他們早在兩千三百年前便以時間－速度梯形面積計算木星位移，領先中世紀歐洲約 1,400 年。",
      en: "Scholars long assumed Babylonian astronomy relied strictly on arithmetic until cuneiform tablets deciphered in 2016 showed scribes computing Jupiter's displacement from the area of a time-velocity trapezoid—some 1,400 years before medieval Europe."
    },
    source: {
      zh: "350–50 BCE · 巴比倫泥板 · 2016 Mathieu Ossendrijver, Science",
      en: "350–50 BCE · Babylonian clay tablets · 2016 Mathieu Ossendrijver, Science"
    },
    query: "Babylonian cuneiform Jupiter trapezoid velocity Mathieu Ossendrijver 2016 Science"
  },
  {
    id: "aristarchus-heliocentric-model",
    year: "270 BCE",
    tag: "cosmos",
    title: {
      zh: "用上弦月角度推算太陽大得離譜的孤獨構想",
      en: "Measuring a Quarter Moon to Propose a Sun-Centered Sky"
    },
    story: {
      zh: "薩摩斯的阿里斯塔克斯量測弦月時日月夾角，雖低估太陽距離許多倍，仍得出太陽體積遠超地球的結論；他據此提出日心說，卻比哥白尼早了近一千八百年。",
      en: "Measuring the Sun-Moon angle at quarter moon, Aristarchus of Samos underestimated solar distance yet still proved the Sun dwarfed Earth. He proposed a heliocentric cosmos nearly 1,800 years before Copernicus, though antiquity ignored him."
    },
    source: {
      zh: "270 BCE · 希臘薩摩斯島 · Aristarchus of Samos",
      en: "270 BCE · Samos, Greece · Aristarchus of Samos"
    },
    query: "Aristarchus of Samos heliocentric quarter moon distance 270 BCE"
  },
  {
    id: "hipparchus-precession-discovery",
    year: "130 BCE",
    tag: "cosmos",
    title: {
      zh: "角宿一悄悄移了兩度，洩漏地球陀螺般的擺動",
      en: "Spica's Two-Degree Drift Revealed Earth's Wobbling Axis"
    },
    story: {
      zh: "喜帕恰斯將自己測得的角宿一黃經與約一百六十年前的舊紀錄比對，發現差了約兩度；原本被視為絕對不動的天球座標，就此洩漏出地軸歲差的緩慢圓錐擺動。",
      en: "Comparing his position for Spica against measurements made roughly 160 years earlier, Hipparchus spotted a two-degree shift. What looked like an immutable sky betrayed the slow precession of Earth's tilted axis."
    },
    source: {
      zh: "130 BCE · 羅得島 · Hipparchus",
      en: "130 BCE · Rhodes · Hipparchus"
    },
    query: "Hipparchus precession of the equinoxes Spica Timocharis 130 BCE"
  },
  {
    id: "ptolemy-almagest-epicycles",
    year: "150 CE",
    tag: "cosmos",
    title: {
      zh: "架構錯得徹底，卻準確預測星空一千四百年的本輪體系",
      en: "A Flawed Clockwork Sky That Worked for 1,400 Years"
    },
    story: {
      zh: "托勒密在《天文學大成》裡疊加均輪與本輪，雖把地球放在錯誤的宇宙中心，卻憑藉驚人的幾何擬合精度，支撐起地中海與伊斯蘭世界的星曆計算逾一千四百年。",
      en: "In the Almagest, Claudius Ptolemy stacked circles upon circles around a stationary Earth. Physically mistaken, his epicycle model nonetheless predicted planetary positions well enough to guide sky charts for over 1,400 years."
    },
    source: {
      zh: "150 CE · 埃及亞歷山卓 · Claudius Ptolemy, Almagest",
      en: "150 CE · Alexandria · Claudius Ptolemy, Almagest"
    },
    query: "Claudius Ptolemy Almagest epicycles deferent 150 CE"
  },
  {
    id: "sn185-recorded-guest-star",
    year: "185 CE",
    tag: "cosmos",
    title: {
      zh: "《後漢書》記下史上最早確認的超新星客星",
      en: "The Oldest Confirmed Supernova in Imperial Court Logs"
    },
    story: {
      zh: "東漢司天官於中平二年記下南門二附近出現一顆「如半筵」五色客星，閃耀八個月後隱沒；現代 X 光與紅外線觀測將它對回殘骸 RCW 86，確認為人類最早有據可查的超新星紀錄。",
      en: "Court astronomers of the Eastern Han recorded a multicolored 'guest star' near Centaurus that shone for eight months in 185 CE. Modern X-ray and infrared telescopes matched the account to remnant RCW 86, the oldest confirmed supernova record."
    },
    source: {
      zh: "185 CE · 東漢洛陽 · 《後漢書·天文志》 / RCW 86",
      en: "185 CE · Luoyang, Han Dynasty · Book of Later Han / RCW 86"
    },
    query: "SN 185 guest star Book of Later Han RCW 86 supernova"
  },
  {
    id: "al-sufi-andromeda-cloud",
    year: "964 CE",
    tag: "cosmos",
    title: {
      zh: "波斯星圖角落那一小團雲霧，竟是另一個星系",
      en: "A 'Little Cloud' in a Persian Star Atlas Was Another Galaxy"
    },
    story: {
      zh: "阿卜杜勒-拉赫曼·蘇菲在《恆星之書》記下仙女座旁一抹裸眼可見的「小雲」；當時無人能料，這筆早於望遠鏡六百餘年的素描，正是距離銀河系兩百五十萬光年的鄰近大星系。",
      en: "In his 964 CE Book of Fixed Stars, Persian astronomer Abd al-Rahman al-Sufi noted a 'little cloud' in Andromeda visible to the naked eye. Over six centuries before telescopes, he had sketched humanity's first known external galaxy."
    },
    source: {
      zh: "964 CE · 伊斯法罕 · Abd al-Rahman al-Sufi",
      en: "964 CE · Isfahan · Abd al-Rahman al-Sufi, Book of Fixed Stars"
    },
    query: "Abd al-Rahman al-Sufi Andromeda galaxy 964 Book of Fixed Stars"
  },
  {
    id: "sn1006-brightest-supernova",
    year: "1006 CE",
    tag: "cosmos",
    title: {
      zh: "亮到能在深夜投下人影的史上最耀眼新星",
      en: "A Dying Star Bright Enough to Cast Shadows at Night"
    },
    story: {
      zh: "西元 1006 年春末，埃及醫師阿里·伊本·里德萬與北宋、瑞士等地觀測者同時記下豺狼座暴亮客星；它比金星更耀眼，在夜晚足以照出輪廓，成為有史紀錄最亮的超新星。",
      en: "In spring 1006, Egyptian physician Ali ibn Ridwan alongside chroniclers in China and Europe logged an exploding star in Lupus brighter than Venus. Capable of casting faint night shadows, SN 1006 remains the brightest supernova ever recorded."
    },
    source: {
      zh: "1006 CE · 開羅／開封／歐洲 · Ali ibn Ridwan / SN 1006",
      en: "1006 CE · Cairo, Kaifeng & Europe · Ali ibn Ridwan / SN 1006"
    },
    query: "SN 1006 brightest recorded supernova Ali ibn Ridwan Lupus"
  },
  {
    id: "sn1054-crab-guest-star",
    year: "1054 CE",
    tag: "cosmos",
    title: {
      zh: "白晝連亮二十三天的宋代客星，炸出了蟹狀星雲",
      en: "A Guest Star Visible in Broad Daylight Left the Crab Nebula"
    },
    story: {
      zh: "北宋司天監於 1054 年夏天觀測到天關附近一顆客星，白晝可見達 23 日、夜空持續近兩年；它爆炸後拋散的氣體雲與高速自轉中子星，如今成為天體物理最重要的實驗室之一。",
      en: "Song dynasty astronomers saw a new star blaze near Taurus in July 1054—visible in daylight for 23 days and at night for nearly two years. Its expanding wreckage became the Crab Nebula, anchored by a rapidly spinning neutron star."
    },
    source: {
      zh: "1054 CE · 北宋開封 · 《宋史》 / Crab Nebula (M1)",
      en: "1054 CE · Kaifeng, Song Dynasty · History of Song / Crab Nebula"
    },
    query: "SN 1054 Crab Nebula guest star Song dynasty 23 days daylight"
  },
  {
    id: "su-song-astronomical-clock",
    year: "1092",
    tag: "cosmos",
    title: {
      zh: "用水輪與天梯鏈條同步追蹤星空的北宋水運儀象台",
      en: "A Water-Driven Chain Tower Built to Track the Turning Sky"
    },
    story: {
      zh: "蘇頌與韓公廉團隊在開封建成十二公尺高的水運儀象台，以水力樞衡擒縱機構與無窮鏈條帶動渾儀自動追蹤恆星視運動，把觀星、報時與天象演示整合為一座機械塔。",
      en: "Su Song's team erected a 12-meter hydro-mechanical clock tower in Kaifeng driven by a water-wheel escapement and an endless chain drive. Its bronze armillary sphere rotated smoothly with the stars centuries before European mechanical clock drives."
    },
    source: {
      zh: "1092 · 北宋開封 · 蘇頌《新儀象法要》",
      en: "1092 · Kaifeng, Northern Song · Su Song, Xin Yi Xiang Fa Yao"
    },
    query: "Su Song astronomical clock tower Kaifeng 1092 escapement chain drive"
  },
  {
    id: "ulugh-beg-samarkand-catalog",
    year: "1437",
    tag: "cosmos",
    title: {
      zh: "地下四十公尺大理石六分儀，把恆星年算到誤差不到一分鐘",
      en: "A 40-Meter Marble Sextant Timed the Year Within One Minute"
    },
    story: {
      zh: "帖木兒帝國統治者兼天文學家兀魯伯在撒馬爾罕建造巨型地下大理石六分儀，靠裸眼刻度將恆星年長度算出 365 天 6 小時 10 分 8 秒，與現代數值僅差 58 秒。",
      en: "Ruler-astronomer Ulugh Beg built a 40-meter subterranean marble sextant in Samarkand to measure solar altitudes with unprecedented scale. Without lenses, his 1437 Zij-i Sultani fixed the sidereal year to within 58 seconds of the modern value."
    },
    source: {
      zh: "1437 · 撒馬爾罕天文台 · Ulugh Beg, Zij-i Sultani",
      en: "1437 · Samarkand Observatory · Ulugh Beg, Zij-i Sultani"
    },
    query: "Ulugh Beg Samarkand observatory 1437 sidereal year 58 seconds Zij-i Sultani"
  },
  {
    id: "copernicus-de-revolutionibus",
    year: "1543",
    tag: "cosmos",
    title: {
      zh: "臨終前才敢問世的日心書卷，仍捨不得放手正圓軌道",
      en: "A Deathbed Revolution Still Tied to Perfect Circles"
    },
    story: {
      zh: "哥白尼遲至生命最後一刻才出版《天體運行論》，將太陽放回行星秩序核心，卻因執著「正圓等速」古老信條而不得不保留繁瑣本輪，真正的軌道拼圖還得再等半個世紀。",
      en: "Copernicus released De revolutionibus only in 1543, placing the Sun near the center to explain planetary order and retrograde motion. Yet he still clung to uniform circular orbits, leaving messy epicycles for Kepler to dismantle."
    },
    source: {
      zh: "1543 · 波蘭佛倫堡／紐倫堡 · Nicolaus Copernicus",
      en: "1543 · Frombork / Nuremberg · Nicolaus Copernicus, De revolutionibus"
    },
    query: "Nicolaus Copernicus De revolutionibus orbium coelestium 1543 circles"
  },
  {
    id: "tycho-brahe-sn1572",
    year: "1572",
    tag: "cosmos",
    title: {
      zh: "仙后座零視差的新星，敲碎了亞里斯多德「永恆不變的天球」",
      en: "Zero Parallax in Cassiopeia Shattered the Unchanging Heavens"
    },
    story: {
      zh: "第谷·布拉赫連續數月量測 1572 年突然冒出的亮星，卻找不到絲毫月球距離應有的視差；這證明劇變發生在遙遠恆星界，直接瓦解流傳兩千年的「月上天界永恆不滅」教條。",
      en: "Tracking a brilliant new star in Cassiopeia for months, Tycho Brahe detected none of the parallax expected for a nearby atmospheric event. Proving the sky could violently change beyond the Moon broke two millennia of Aristotelian dogma."
    },
    source: {
      zh: "1572 · 丹麥赫爾維德 · Tycho Brahe, De nova stella",
      en: "1572 · Herrevad Abbey, Denmark · Tycho Brahe, De nova stella"
    },
    query: "Tycho Brahe SN 1572 De nova stella parallax Cassiopeia"
  },
  {
    id: "tycho-comet-1577-spheres",
    year: "1577",
    tag: "cosmos",
    title: {
      zh: "一顆大彗星筆直穿過太空，戳破了水晶天球的存在",
      en: "A Great Comet Sliced Right Through Solid Celestial Spheres"
    },
    story: {
      zh: "1577 年大彗星掠過夜空，第谷測出它位於月球軌道之外四倍遠處，且軌道橫跨多層行星天域；既然彗星沒有撞碎任何東西，古代想像中嵌套的水晶透明天球便不復存在。",
      en: "Measuring minimal parallax for the Great Comet of 1577, Tycho Brahe placed it at least four times farther than the Moon. Because its path sliced across planetary domains unimpeded, the solid crystalline spheres of antiquity vanished."
    },
    source: {
      zh: "1577 · 丹麥汶島 · Tycho Brahe",
      en: "1577 · Uraniborg, Hven · Tycho Brahe"
    },
    query: "Tycho Brahe Great Comet of 1577 crystalline spheres parallax"
  },
  {
    id: "kepler-mars-eight-arcminutes",
    year: "1609",
    tag: "cosmos",
    title: {
      zh: "拒絕無視那 8 角分的誤差，克卜勒撞見了橢圓軌道",
      en: "Refusing to Ignore Eight Arcminutes Unlocked Elliptical Orbits"
    },
    story: {
      zh: "整理第谷的火星觀測紀錄時，克卜勒怎麼算都與正圓模型差了 8 角分——不到滿月直徑的三分之一；他堅信第谷數據無誤，寧可拋棄兩千年的圓形美學，就此揭開行星橢圓定律。",
      en: "No circular orbit could reconcile Tycho Brahe's Mars observations within eight arcminutes—barely a quarter of a full Moon's width. Refusing to fudge that tiny discrepancy, Johannes Kepler abandoned two millennia of circles and discovered ellipses."
    },
    source: {
      zh: "1609 · 布拉格 · Johannes Kepler, Astronomia nova",
      en: "1609 · Prague · Johannes Kepler, Astronomia nova"
    },
    query: "Johannes Kepler Astronomia nova 1609 Mars eight arcminutes elliptical orbit"
  },
  {
    id: "galileo-venus-phases",
    year: "1610",
    tag: "cosmos",
    title: {
      zh: "金星走完一整圈盈虧，當場判了純地心說死刑",
      en: "Venus Exhibited Full Phases, Fatal to Ptolemy's Cosmos"
    },
    story: {
      zh: "伽利略以望遠鏡追蹤金星數月，看著它從大而細的眉月縮成小而圓的滿金星；這種完整盈虧循環在托勒密地心軌道上絕不可能出現，證實金星確實繞著太陽公轉。",
      en: "Watching Venus through his spyglass in late 1610, Galileo saw it cycle from a large thin crescent to a tiny full disk. Impossible under Ptolemy's pure geocentric arrangement, full phases proved Venus must circle the Sun."
    },
    source: {
      zh: "1610 · 佛羅倫斯 · Galileo Galilei",
      en: "1610 · Florence · Galileo Galilei"
    },
    query: "Galileo Galilei phases of Venus 1610 Ptolemaic model"
  },
  {
    id: "galileo-saturn-ears",
    year: "1610",
    tag: "cosmos",
    title: {
      zh: "解析度太低，伽利略把土星環誤記成兩隻奇怪的「耳朵」",
      en: "Low Optics Turned Saturn's Rings Into a Pair of 'Ears'"
    },
    story: {
      zh: "受限於粗糙鏡片，伽利略在 1610 年把土星看成一顆大球緊貼兩顆小跟班，幾年後兩側突起卻又神秘消失，令他困惑寫下「土星難道吞掉了自己的孩子」；真相直到四十五年後才揭曉。",
      en: "Through an underpowered tube in 1610, Galileo saw Saturn flanked by two immobile lumps like 'ears'—and then watched them mysteriously vanish in 1612. Only 45 years later did sharper optics reveal an edge-on tilted ring."
    },
    source: {
      zh: "1610 · 帕多瓦／佛羅倫斯 · Galileo Galilei",
      en: "1610 · Padua / Florence · Galileo Galilei"
    },
    query: "Galileo Saturn rings ears 1610 triple planet anagram"
  },
  {
    id: "huygens-saturn-ring-titan",
    year: "1655",
    tag: "cosmos",
    title: {
      zh: "惠更斯用自製望遠鏡找出土衛六，也讀懂了伽利略的土星耳朵",
      en: "Decoding Galileo's Puzzle as a Thin Ring Encircling Saturn"
    },
    story: {
      zh: "克里斯蒂安·惠更斯憑藉與兄長研磨的高品質鏡片先找到土衛六，再對比土星多年來傾斜角度變化，終於提出震撼解讀：土星被一圈扁平、不相連的薄環圍繞。",
      en: "With superior lenses ground alongside his brother, Christiaan Huygens spotted Titan in 1655 and tracked Saturn's changing silhouette. His anagrammed solution ended decades of confusion: Saturn is encircled by a thin, tilted, detached ring."
    },
    source: {
      zh: "1655–1659 · 荷蘭海牙 · Christiaan Huygens, Systema Saturnium",
      en: "1655–1659 · The Hague · Christiaan Huygens, Systema Saturnium"
    },
    query: "Christiaan Huygens Saturn ring Titan 1655 Systema Saturnium"
  },
  {
    id: "cassini-division-saturn",
    year: "1675",
    tag: "cosmos",
    title: {
      zh: "劈開土星光環的暗黑裂縫，竟由小衛星的節拍雕刻而成",
      en: "A Dark Band Splitting Saturn's Rings Sculpted by Resonance"
    },
    story: {
      zh: "卡西尼在巴黎天文台察覺土星光環並非完整一片，中間藏著一條寬達約 4,800 公里的清晰黑帶；數百年後軌道力學證明，這是土衛一以二比一軌道共振長年清空冰粒的傑作。",
      en: "In 1675, Giovanni Domenico Cassini spotted a crisp dark gap splitting Saturn's bright ring system—some 4,800 km wide. Later celestial mechanics showed the tiny moon Mimas clears the lane through a gravitational 2:1 orbital resonance."
    },
    source: {
      zh: "1675 · 巴黎天文台 · Giovanni Domenico Cassini",
      en: "1675 · Paris Observatory · Giovanni Domenico Cassini"
    },
    query: "Cassini Division Saturn rings 1675 Mimas resonance 4800 km"
  },
  {
    id: "newton-principia-gravitation",
    year: "1687",
    tag: "cosmos",
    title: {
      zh: "地面石頭的拋物線與月球公轉，竟服從同一行萬有引力方程式",
      en: "One Equation Bound Falling Stones and the Orbiting Moon"
    },
    story: {
      zh: "在哈雷催稿與資助下，牛頓於《自然哲學的數學原理》將地上落體與天上星體歸入同一套平方反比引力律，終結了兩千年來「天界與塵世各守不同物理」的割裂觀點。",
      en: "Urged and funded by Edmond Halley, Isaac Newton's 1687 Principia united terrestrial projectiles and celestial orbits under one inverse-square law of gravitation, collapsing the ancient wall between Earthly and heavenly physics."
    },
    source: {
      zh: "1687 · 劍橋／倫敦皇家學會 · Isaac Newton, Principia",
      en: "1687 · Cambridge / Royal Society · Isaac Newton, Principia"
    },
    query: "Isaac Newton Principia Mathematica 1687 universal gravitation Halley"
  },
  {
    id: "halley-proper-motion-fixed-stars",
    year: "1718",
    tag: "cosmos",
    title: {
      zh: "「恆星」原來會走動：天狼星悄悄偏離了古希臘星圖",
      en: "Ancient Star Charts Caught Sirius and Arcturus on the Move"
    },
    story: {
      zh: "哈雷比對喜帕恰斯與托勒密的古老黃緯紀錄與當時觀測，驚訝發現天狼星、大角星與畢宿五都已明顯移位；人類就此告别「永遠定格不動的恆星天幕」。",
      en: "Comparing contemporary observations with Greek catalogs compiled 1,800 years earlier, Edmond Halley realized Sirius, Arcturus, and Aldebaran had noticeably shifted—ending the notion that 'fixed stars' never move."
    },
    source: {
      zh: "1718 · 倫敦皇家學會 · Edmond Halley",
      en: "1718 · Royal Society, London · Edmond Halley"
    },
    query: "Edmond Halley proper motion fixed stars 1718 Sirius Arcturus Aldebaran"
  },
  {
    id: "bradley-stellar-aberration",
    year: "1728",
    tag: "cosmos",
    title: {
      zh: "想測恆星視差卻全猜反，意外撈出地球繞日奔跑的鐵證",
      en: "Hunting Parallax Missed, Catching Starlight Aberration Instead"
    },
    story: {
      zh: "布拉德雷為了尋找地球公轉造成的恆星視差，卻發現天龍座 γ 星偏折的時機與理論完全差了九十度；思考搭船時的風向後，他悟出光速有限與地球公轉疊加出的「光行差」。",
      en: "Searching for stellar parallax, James Bradley found Gamma Draconis drifting 90 degrees out of phase with geometry. Watching a river vane shift on a moving boat sparked the answer: aberration from Earth's orbital speed compounding finite light speed."
    },
    source: {
      zh: "1728 · 倫敦丘園 · James Bradley",
      en: "1728 · Kew, London · James Bradley"
    },
    query: "James Bradley stellar aberration 1728 Gamma Draconis Earth orbit"
  },
  {
    id: "transit-of-venus-global",
    year: "1761",
    tag: "cosmos",
    title: {
      zh: "冒著戰火與海難跨海計時金星凌日，只為量出地球到太陽的距離",
      en: "Sailing Into War Zones to Time Venus Crossing the Sun"
    },
    story: {
      zh: "響應哈雷遺願，數十名天文學家在 1761 與 1769 年頂著七年戰爭與風浪奔赴西伯利亞、大溪地等地觀測金星凌日，完成了科學史上首場跨洲際協作三角測量，定出天文單位的量級。",
      en: "In 1761 and 1769, astronomers braved the Seven Years' War, shipwrecks, and Siberia to time Venus transiting the solar disk. Astronomy's first global collaboration triangulated the Earth-Sun distance to within a few percent."
    },
    source: {
      zh: "1761–1769 · 全球多站觀測 · Edmond Halley / James Cook",
      en: "1761–1769 · Global expeditions · Edmond Halley / James Cook"
    },
    query: "1761 1769 Transit of Venus astronomical unit global expedition"
  },
  {
    id: "messier-comet-nuisance-list",
    year: "1771",
    tag: "cosmos",
    title: {
      zh: "一張「請勿誤認為彗星」的排除清單，變成了深空天體聖經",
      en: "A 'Not-a-Comet' Nuisance List Became Astronomy's Greatest Catalog"
    },
    story: {
      zh: "法國彗星獵人梅西耶每每被模糊雲斑欺騙，乾脆逐一編號建檔以免浪費時間；結果他本人追過的彗星少人記得，這份 M1 至 M110 干擾清單卻成了星系與星雲最經典的名錄。",
      en: "Tired of fuzzy smudges masquerading as comets, Charles Messier cataloged objects to ignore. Few recall his comets today, yet his 'nuisance list' (M1–M110) became humanity's iconic directory of galaxies, nebulae, and clusters."
    },
    source: {
      zh: "1771 · 巴黎 · Charles Messier, Catalogue des nébuleuses",
      en: "1771 · Paris · Charles Messier, Catalogue des nébuleuses"
    },
    query: "Charles Messier catalog 1771 comets nebulae M1 M31"
  },
  {
    id: "michell-dark-stars",
    year: "1783",
    tag: "cosmos",
    title: {
      zh: "英國牧師在廣義相對論前 133 年，先算出了困住光線的「暗星」",
      en: "A Country Rector Predicted Light-Trapping 'Dark Stars' in 1783"
    },
    story: {
      zh: "約翰·米歇爾寄給卡文迪許的信中推算，若一顆與太陽同密度的恆星直徑放大五百倍，其表面逃逸速度便將超過光速而無法被看見——在黑洞一詞誕生前近兩世紀便預言了它的輪廓。",
      en: "In a 1783 letter to Henry Cavendish, clergyman John Michell calculated that a star matching the Sun's density but 500 times wider would have an escape velocity exceeding light speed—anticipating black holes 133 years before Schwarzschild."
    },
    source: {
      zh: "1783 · 英國約克郡 · John Michell, Philosophical Transactions",
      en: "1783 · Thornhill, Yorkshire · John Michell, Philosophical Transactions"
    },
    query: "John Michell dark stars 1783 Henry Cavendish black hole escape velocity"
  },
  {
    id: "laplace-nebular-hypothesis",
    year: "1796",
    tag: "cosmos",
    title: {
      zh: "為何行星全排在同一個圓盤上？拉普拉斯指向一團旋轉星雲",
      en: "Why Planets Share One Flat Plane: A Spinning Gas Cloud"
    },
    story: {
      zh: "注意到太陽系行星幾乎同向、共面繞日運行，拉普拉斯推論它們必定源自同一團扁平收縮的旋轉星雲，奠定現代行星系統形成理論的直覺骨架。",
      en: "Struck by every known planet orbiting the Sun in the same direction and nearly one plane, Pierre-Simon Laplace proposed they condensed from a flattening, rotating gas nebula—the blueprint of modern solar-system formation theory."
    },
    source: {
      zh: "1796 · 巴黎 · Pierre-Simon Laplace",
      en: "1796 · Paris · Pierre-Simon Laplace, Exposition du système du monde"
    },
    query: "Pierre-Simon Laplace nebular hypothesis 1796 solar system formation"
  },
  {
    id: "fraunhofer-solar-dark-lines",
    year: "1814",
    tag: "cosmos",
    title: {
      zh: "本想校準稜鏡玻璃折射率，卻意外切出陽光裡的 574 道黑條碼",
      en: "Testing Prism Glass Revealed 574 Dark Barcodes in Sunlight"
    },
    story: {
      zh: "巴伐利亞光學工匠夫琅和費只是想替消色差透鏡找精準基準色，卻在太陽光譜中數出超過五百七十條極細暗線；當時沒人懂它的成因，後來卻成了辨識宇宙元素的化學指紋。",
      en: "While measuring refractive indices for pure optical glass, Bavarian lensmaker Joseph von Fraunhofer cataloged over 570 razor-sharp dark lines slicing the solar rainbow. He died before knowing those gaps were atomic fingerprints."
    },
    source: {
      zh: "1814 · 慕尼黑 · Joseph von Fraunhofer",
      en: "1814 · Munich · Joseph von Fraunhofer"
    },
    query: "Joseph von Fraunhofer dark absorption lines solar spectrum 1814 574"
  },
  {
    id: "bessel-61-cygni-parallax",
    year: "1838",
    tag: "cosmos",
    title: {
      zh: "熬了三百年的零點三角秒微擺，終於量出第一顆恆星距離",
      en: "A 0.3-Arcsecond Wobble Measured the First Distance to a Star"
    },
    story: {
      zh: "從哥白尼時代便苦尋不著的恆星視差，終於被貝塞爾挑選的高自行暗星「天鵝座 61」打破僵局；他量出約 0.3 角秒的周年微擺，首度證實其他太陽遠在十光年之外。",
      en: "After centuries of fruitless hunting, Friedrich Bessel ignored bright stars and measured the faint, fast-moving 61 Cygni. Detecting a 0.3-arcsecond annual parallax gave humanity its first firm distance to another star—over ten light-years away."
    },
    source: {
      zh: "1838 · 柯尼斯堡天文台 · Friedrich Wilhelm Bessel",
      en: "1838 · Königsberg Observatory · Friedrich Wilhelm Bessel"
    },
    query: "Friedrich Bessel 61 Cygni stellar parallax 1838 first distance"
  },
  {
    id: "bessel-sirius-invisible-companion",
    year: "1844",
    tag: "cosmos",
    title: {
      zh: "天狼星走成波浪線，逼出十八年後測試新鏡片時撞見的白矮星",
      en: "A Weaving Sirius Predicted a Companion Found During a Lens Test"
    },
    story: {
      zh: "貝塞爾發現天狼星在天空中呈波浪軌跡移動，推斷身邊躲著一顆看不見的伴星；1862 年克拉克父子在測試新研磨的 18.5 吋折射望遠鏡時，果然在眩光旁瞥見第一顆被確認的白矮星天狼星 B。",
      en: "Noting Sirius's wavy path across the sky in 1844, Friedrich Bessel deduced an unseen gravitational partner. Eighteen years later, Alvan Graham Clark spotted Sirius B while casually testing a new 18.5-inch lens—revealing a future prototype white dwarf."
    },
    source: {
      zh: "1844 / 1862 · 柯尼斯堡／劍橋 · Friedrich Bessel & Alvan Graham Clark",
      en: "1844 / 1862 · Königsberg / Cambridge, MA · Bessel & Alvan Graham Clark"
    },
    query: "Sirius B Bessel 1844 Alvan Graham Clark 1862 lens test white dwarf"
  },
  {
    id: "parsons-leviathan-spiral-nebula",
    year: "1845",
    tag: "cosmos",
    title: {
      zh: "愛爾蘭莊園裡的六呎金屬巨鏡，第一次描出星系的旋臂漩渦",
      en: "A Giant Metal Mirror Sketched the First Spiral Nebula Arms"
    },
    story: {
      zh: "羅斯勳爵在愛爾蘭泥炭莊園裡鑄造 72 吋金屬反光鏡「利維坦」，把鏡頭對準梅西耶 51 時，赫然畫出前所未見的雙旋臂渦狀結構，開啟了「旋渦星雲究竟是什麼」的百年辯論。",
      en: "Hoisting a 72-inch bronze-speculum mirror on his Irish estate, Lord Rosse sketched M51's striking pinwheel arms in 1845. That drawing launched decades of debate over whether 'spiral nebulae' lay inside or far outside the Milky Way."
    },
    source: {
      zh: "1845 · 愛爾蘭比爾城堡 · William Parsons (Lord Rosse)",
      en: "1845 · Birr Castle, Ireland · William Parsons (Lord Rosse)"
    },
    query: "Lord Rosse Leviathan of Parsonstown M51 spiral nebula sketch 1845"
  },
  {
    id: "maxwell-saturn-ring-stability",
    year: "1857",
    tag: "cosmos",
    title: {
      zh: "紙筆演算證明：土星環絕不可能是實心板，也不可能是液體",
      en: "Equations Proved Saturn's Rings Could Neither Be Solid Nor Liquid"
    },
    story: {
      zh: "面對劍橋亞當斯獎徵文，年輕的馬克士威算出任何固態或流體圓環都會在土星潮汐引力下撕裂崩塌；唯有無數各自獨立公轉的碎粒，才可能維持出望遠鏡裡那道平靜光環。",
      en: "Solving Cambridge's 1857 Adams Prize challenge, James Clerk Maxwell proved both solid and fluid rings would rip apart around Saturn. Only countless independent orbiting particles could maintain the serene band astronomers saw."
    },
    source: {
      zh: "1857 · 劍橋／亞伯丁 · James Clerk Maxwell",
      en: "1857 · Cambridge / Aberdeen · James Clerk Maxwell, Adams Prize essay"
    },
    query: "James Clerk Maxwell Saturn rings stability 1857 Adams Prize"
  },
  {
    id: "carrington-solar-flare-1859",
    year: "1859",
    tag: "cosmos",
    title: {
      zh: "素描太陽黑子撞見兩道白光閃焰，十七小時後全球電報站冒出火花",
      en: "Two White Solar Flashes Set Telegraph Lines Sparking Worldwide"
    },
    story: {
      zh: "理查·卡林頓繪製黑子群時意外目睹兩道持續五分鐘的耀眼白閃；約 17.6 小時後，史上最強地磁風暴席捲地球，赤道上空亮起極光，全球電報紙被電流點燃，揭開太陽風暴的威力。",
      en: "Sketching sunspots on September 1, 1859, Richard Carrington witnessed two blinding white flares lasting five minutes. About 17.6 hours later, the greatest recorded geomagnetic storm ignited telegraph paper and hung auroras near the tropics."
    },
    source: {
      zh: "1859 · 英國雷德希爾 · Richard Carrington",
      en: "1859 · Redhill, England · Richard Carrington"
    },
    query: "Carrington Event 1859 solar flare 17.6 hours telegraph geomagnetic storm"
  },
  {
    id: "mercury-perihelion-anomaly",
    year: "1859",
    tag: "cosmos",
    title: {
      zh: "每世紀偷跑 43 角秒的水星，逼出一顆根本不存在的「祝融星」",
      en: "Mercury's 43-Arcsecond Drift Sparked a Hunt for a Ghost Planet"
    },
    story: {
      zh: "剛算中海王星的勒維耶發現水星近日點每世紀莫名多進動了 43 角秒，遂斷言太陽內側必藏著未知行星「Vulcan」；苦尋半世紀落空，這絲微誤差直到 1915 年才由愛因斯坦彎曲時空圓滿解開。",
      en: "Fresh from predicting Neptune, Urbain Le Verrier found Mercury's perihelion advancing 43 arcseconds per century faster than Newtonian math allowed. His phantom inner planet 'Vulcan' never existed; the discrepancy awaited Einstein's curved spacetime."
    },
    source: {
      zh: "1859 · 巴黎天文台 · Urbain Le Verrier",
      en: "1859 · Paris Observatory · Urbain Le Verrier"
    },
    query: "Urbain Le Verrier 1859 Mercury perihelion 43 arcseconds Vulcan Einstein"
  },
  {
    id: "huggins-cat-eye-gaseous-nebula",
    year: "1864",
    tag: "cosmos",
    title: {
      zh: "貓眼星雲只吐出一條亮綠線，證明有些雲霧根本不是遠方星團",
      en: "A Single Bright Green Line Proved Some Nebulae Were Pure Gas"
    },
    story: {
      zh: "威廉·哈金斯把分光儀對準貓眼星雲，沒看到一般恆星該有的連續彩虹與暗線，反而只有孤伶伶的明亮發射線；那抹奇特綠光一度被誤認為新元素「氣星素」，後來證明是稀薄電離氧氣。",
      en: "Expecting a continuous stellar rainbow, William Huggins instead saw a lone bright green emission line from the Cat's Eye Nebula—proving some nebulae are glowing gas rather than distant unresolved star clusters."
    },
    source: {
      zh: "1864 · 倫敦塔爾斯山 · William Huggins",
      en: "1864 · Tulse Hill, London · William Huggins"
    },
    query: "William Huggins 1864 Cat's Eye Nebula emission line gaseous nebulium"
  },
  {
    id: "schiaparelli-mars-canali",
    year: "1877",
    tag: "cosmos",
    title: {
      zh: "一個被翻譯歪掉的義大利字「canali」，替火星蓋了半世紀的文明運河",
      en: "A Mistranslated Italian Word Built Imaginary Canals on Mars"
    },
    story: {
      zh: "斯夏帕雷利將火星表面的暗線稱作義大利文 canali（天然水道），英語世界卻順手譯作人工「canals（運河）」；這場語言走鐘點燃羅威爾的執念與全球對火星垂死文明的浪漫想像。",
      en: "Giovanni Schiaparelli labeled faint Martian streaks canali—Italian for natural 'channels.' Translated into English as artificial 'canals,' the slip ignited decades of feverish belief in thirsty Martian engineers."
    },
    source: {
      zh: "1877 · 米蘭布雷拉天文台 · Giovanni Schiaparelli",
      en: "1877 · Brera Observatory, Milan · Giovanni Schiaparelli"
    },
    query: "Giovanni Schiaparelli 1877 Mars canali canals mistranslation Percival Lowell"
  },
  {
    id: "asaph-hall-phobos-deimos",
    year: "1877",
    tag: "cosmos",
    title: {
      zh: "本來準備收工睡覺，太太勸他再看最後一夜，結果撞見火星雙衛星",
      en: "One Last Night at the Eyepiece Found Both Moons of Mars"
    },
    story: {
      zh: "阿薩夫·霍爾連夜搜尋火星衛星卻一無所獲，原本打算放棄收攤，在妻子安潔琳勸說下硬著頭皮再守一夜，隨即在一週內先後撈出火衛二與貼地飛馳的火衛一。",
      en: "Exhausted and ready to quit hunting Martian moons, Asaph Hall stayed for one more night at his wife Angeline's urging in August 1877. Within six days he discovered both Deimos and the low-skimming Phobos."
    },
    source: {
      zh: "1877 · 美國海軍天文台 · Asaph Hall & Angeline Stickney Hall",
      en: "1877 · U.S. Naval Observatory · Asaph Hall & Angeline Stickney Hall"
    },
    query: "Asaph Hall Angeline Stickney Phobos Deimos 1877 one more night"
  },
  {
    id: "harvard-computers-stellar-classes",
    year: "1890s",
    tag: "cosmos",
    title: {
      zh: "被壓低薪資聘來分類照相底片的女性團隊，寫下了宇宙光譜的母語",
      en: "Underpaid Plate Sorters Built the Universal Language of Starlight"
    },
    story: {
      zh: "哈佛天文台長皮克林聘僱一批女助理整理解析海量恆星光譜底片；弗萊明與坎農等人沒有停留在機械抄寫，反而重排混亂字母表，淬鍊出沿用至今的 OBAFGKM 恆星光譜分類。",
      en: "Hired cheaply to tabulate photographic glass plates, Harvard's women 'computers'—including Williamina Fleming and Annie Jump Cannon—reordered chaos into the OBAFGKM spectral sequence still used to classify every star."
    },
    source: {
      zh: "1890–1901 · 哈佛大學天文台 · Williamina Fleming & Annie Jump Cannon",
      en: "1890–1901 · Harvard College Observatory · Fleming & Annie Jump Cannon"
    },
    query: "Harvard Computers Annie Jump Cannon Williamina Fleming OBAFGKM spectral classification"
  },
  {
    id: "leavitt-cepheid-period-luminosity",
    year: "1908",
    tag: "cosmos",
    title: {
      zh: "小麥哲倫星雲裡眨得越慢的造父變星，本質居然越亮",
      en: "Slower-Pulsing Stars Forged the First Cosmic Yardstick"
    },
    story: {
      zh: "亨麗愛塔·勒維特盤點哈佛玻璃底片上的 1,777 顆變星時，發現同在麥哲倫星雲內的造父變星脈動週期與亮度呈現嚴密關係；人類第一次握有能跨越星系量距離的標準燭光。",
      en: "Cataloging 1,777 variable stars on Harvard glass plates, Henrietta Swan Leavitt noticed brighter Cepheids in the Small Magellanic Cloud pulsed slower. That crisp period-luminosity law handed astronomy a yardstick to cross the cosmos."
    },
    source: {
      zh: "1908 / 1912 · 哈佛大學天文台 · Henrietta Swan Leavitt",
      en: "1908 / 1912 · Harvard College Observatory · Henrietta Swan Leavitt"
    },
    query: "Henrietta Swan Leavitt Cepheid period luminosity 1908 1912 Small Magellanic Cloud"
  },
  {
    id: "hertzsprung-russell-diagram",
    year: "1911",
    tag: "cosmos",
    title: {
      zh: "把亮度與顏色畫成一張散佈圖，群星竟自動排成一條生命曲線",
      en: "Plotting Brightness Against Color Mapped Every Star's Life"
    },
    story: {
      zh: "丹麥的赫茨普龍與美國的羅素各自將恆星光譜色澤與絕對星等畫在同一張圖上，原本散亂的星點竟匯聚出斜貫中央的主序帶，讓天文學第一次能讀懂恆星的誕生與衰老。",
      en: "Independently plotting intrinsic star brightness against color, Ejnar Hertzsprung and Henry Norris Russell watched scattered stars snap onto a tight diagonal 'main sequence'—turning raw photometry into a roadmap of stellar evolution."
    },
    source: {
      zh: "1911–1913 · 波茨坦／普林斯頓 · Ejnar Hertzsprung & Henry Norris Russell",
      en: "1911–1913 · Potsdam / Princeton · Hertzsprung & Henry Norris Russell"
    },
    query: "Hertzsprung-Russell diagram 1911 1913 main sequence stellar evolution"
  },
  {
    id: "slipher-spiral-redshifts",
    year: "1912",
    tag: "cosmos",
    title: {
      zh: "原想測量旋渦星雲自轉，光譜卻顯示它們幾乎都在飛速遠離",
      en: "Measuring Spiral Nebulae Caught Almost All of Them Fleeing"
    },
    story: {
      zh: "羅威爾天文台的斯里弗熬上數十小時長曝光，本想替老闆尋找行星系統誕生線索，卻驚見仙女座等旋渦星雲的光譜出現破紀錄都卜勒位移，多數更以每秒數百至上千公里向外飛逃。",
      en: "Enduring multi-night exposures at Lowell Observatory to test planetary-formation lore, Vesto Slipher instead logged astonishing Doppler shifts in spiral nebulae—almost all racing away at hundreds to thousands of kilometers per second."
    },
    source: {
      zh: "1912–1917 · 亞利桑那羅威爾天文台 · Vesto Slipher",
      en: "1912–1917 · Lowell Observatory, Flagstaff · Vesto Slipher"
    },
    query: "Vesto Slipher 1912 spiral nebulae redshift Lowell Observatory"
  },
  {
    id: "barnards-star-fast-drift",
    year: "1916",
    tag: "cosmos",
    title: {
      zh: "疊比相隔 22 年的玻璃底片，抓出一顆橫越天幕最快的紅矮星",
      en: "Comparing 22-Year-Old Plates Caught the Fastest-Moving Star"
    },
    story: {
      zh: "愛德華·巴納德利用閃視比對儀重檢 1894 與 1916 年的星空底片，發現蛇夫座裡一顆黯淡紅矮星竟跑出每年 10.3 角秒的驚人自行速度，至今仍是已知相對太陽天球位移最快的恆星。",
      en: "Blinking glass photographic plates taken in 1894 and 1916, E. E. Barnard spotted a dim red dwarf streaking 10.3 arcseconds each year—still the largest known proper motion of any star relative to the Sun."
    },
    source: {
      zh: "1916 · 葉凱士天文台 · Edward Emerson Barnard",
      en: "1916 · Yerkes Observatory · Edward Emerson Barnard"
    },
    query: "Barnard's Star 1916 10.3 arcseconds proper motion photographic plates"
  },
  {
    id: "schwarzschild-trench-metric",
    year: "1916",
    tag: "cosmos",
    title: {
      zh: "在一次大戰砲火戰壕裡，算出了愛因斯坦重力場方程式的第一個精確解",
      en: "A Black Hole Horizon Derived Inside a World War I Trench"
    },
    story: {
      zh: "德國天體物理學家史瓦西在東線砲兵陣地服役期間，順手替愛因斯坦剛發表的廣義相對論求出首組精確球對稱解，意外定義出日後稱作黑洞「事件視界」的史瓦西半徑，數月後卻病逝前線。",
      en: "Serving on the Eastern Front in World War I, Karl Schwarzschild found the first exact solution to Einstein's field equations—unknowingly defining the critical boundary later known as a black hole's event horizon—just months before dying of illness."
    },
    source: {
      zh: "1916 · 第一次世界大戰東線 · Karl Schwarzschild",
      en: "1916 · Eastern Front, WWI · Karl Schwarzschild"
    },
    query: "Karl Schwarzschild 1916 exact solution Einstein equations WWI trench"
  },
  {
    id: "eddington-1919-eclipse",
    year: "1919",
    tag: "cosmos",
    title: {
      zh: "兩座熱帶島嶼上的幾分鐘日全食，讓愛因斯坦一夕變成全球家喻戶曉的名字",
      en: "A Few Minutes of Eclipse Darkness Bent Starlight and History"
    },
    story: {
      zh: "一戰剛歇，英國愛丁頓率隊遠赴普林西比島與巴西索布拉爾，趁日全食拍下太陽邊緣的星光位置；偏折幅度貼近廣義相對論預言的 1.75 角秒，報紙頭條宣告「牛頓的宇宙被改寫了」。",
      en: "Just after World War I, British expeditions led by Arthur Eddington photographed stars hugging the eclipsed Sun from Príncipe and Sobral. The measured bending matched Einstein's 1.75-arcsecond prediction, vaulting relativity onto global front pages."
    },
    source: {
      zh: "1919 · 普林西比島／索布拉爾 · Arthur Eddington & Frank Dyson",
      en: "1919 · Príncipe & Sobral · Arthur Eddington & Frank Dyson"
    },
    query: "1919 solar eclipse Eddington Einstein general relativity Sobral Principe"
  },
  {
    id: "friedmann-expanding-universe",
    year: "1922",
    tag: "cosmos",
    title: {
      zh: "被愛因斯坦先斥為「計算錯誤」的俄羅斯氣象學家論文",
      en: "A Russian Meteorologist Solved What Einstein Tried to Freeze"
    },
    story: {
      zh: "愛因斯坦曾硬加宇宙學常數只為維持靜止宇宙，氣象學者弗里德曼卻重解廣義相對論得出膨脹與收縮解；愛因斯坦起初公開斥責他算錯，翌年才不得不收回指控承認方程確實允許動態宇宙。",
      en: "While Einstein bolted on a cosmological constant to force a static sky, Russian mathematician Alexander Friedmann solved the unmodified equations and found expanding universes. Einstein first dismissed it as a math error before retracting his criticism."
    },
    source: {
      zh: "1922 · 聖彼得堡 · Alexander Friedmann, Zeitschrift für Physik",
      en: "1922 · Petrograd · Alexander Friedmann, Zeitschrift für Physik"
    },
    query: "Alexander Friedmann 1922 expanding universe Einstein retraction"
  },
  {
    id: "hubble-cepheid-m31-var",
    year: "1923",
    tag: "cosmos",
    title: {
      zh: "哈伯在底片上用紅筆劃掉「N」改寫「VAR!」，宇宙瞬間暴增無數倍",
      en: "Crossing Out 'N' for 'VAR!' Multiplied the Universe Overnight"
    },
    story: {
      zh: "1923 年秋在威爾遜山尋找仙女座新星時，哈伯從舊底片認出一顆依勒維特定律眨動的造父變星，激動地把標記改成紅字「VAR!」；一紙計算證明銀河系外還有數十億座獨立「島宇宙」。",
      en: "Hunting novae on Mount Wilson plates in October 1923, Edwin Hubble recognized a pulsing Cepheid variable inside Andromeda and inked a bold red 'VAR!' over his 'N.' Using Leavitt's rule, he proved Andromeda lay far beyond the Milky Way."
    },
    source: {
      zh: "1923 · 威爾遜山天文台 · Edwin Hubble, Plate H335H",
      en: "1923 · Mount Wilson Observatory · Edwin Hubble, Plate H335H"
    },
    query: "Edwin Hubble plate H335H VAR! Andromeda Cepheid 1923"
  },
  {
    id: "payne-cecilia-hydrogen-stars",
    year: "1925",
    tag: "cosmos",
    title: {
      zh: "被權威勸告「最好寫成可能是假象」的博士論文：太陽其實幾乎全是氫",
      en: "Told to Soften Her Finding: Stars Are Overwhelmingly Hydrogen"
    },
    story: {
      zh: "1925 年塞西莉亞·佩恩在博士論文算出恆星由絕大部分氫與氦構成，直接推翻「太陽與地球鐵岩比例相同」的共識；她在導師警告下被迫寫明結果「幾乎不可能真實」，幾年後連權威也得低頭認錯。",
      en: "Applying quantum ionization theory in her 1925 PhD thesis, Cecilia Payne calculated stars are vastly more hydrogen and helium than Earth-like rock. Urged by Henry Norris Russell to call the numbers 'spurious,' she was vindicated just four years later."
    },
    source: {
      zh: "1925 · 哈佛／拉德克利夫學院 · Cecilia Payne-Gaposchkin",
      en: "1925 · Harvard / Radcliffe College · Cecilia Payne-Gaposchkin"
    },
    query: "Cecilia Payne 1925 PhD thesis hydrogen helium stars Russell spurious"
  },
  {
    id: "hubble-lemaitre-expansion-law",
    year: "1929",
    tag: "cosmos",
    title: {
      zh: "星系距離越遠退得越快——不是它們在跑，是空間本身在伸展",
      en: "Farther Galaxies Recede Faster Because Space Itself Stretches"
    },
    story: {
      zh: "承接比利時神父勒梅特 1927 年的理論推導，哈伯把斯里弗的紅移數據與造父變星距離畫成直線；宇宙不再永恆靜止，而是連同時間與空間一起從過往持續膨脹。",
      en: "Building on Georges Lemaître's 1927 derivation, Edwin Hubble paired Vesto Slipher's redshifts with distance estimates in 1929 to reveal a stark linear law: the farther a galaxy sits, the faster expanding space sweeps it away."
    },
    source: {
      zh: "1927 / 1929 · 魯汶／威爾遜山 · Georges Lemaître & Edwin Hubble",
      en: "1927 / 1929 · Leuven / Mount Wilson · Georges Lemaître & Edwin Hubble"
    },
    query: "Hubble Lemaitre law 1927 1929 expanding universe redshift distance"
  },
  {
    id: "chandrasekhar-white-dwarf-limit",
    year: "1930",
    tag: "cosmos",
    title: {
      zh: "十九歲遠航英國的輪船上算出恆星塌縮上限，遭權威當眾嘲弄五十年",
      en: "A Shipboard Calculation Mocked for Decades Defined Stellar Collapse"
    },
    story: {
      zh: "從印度搭船前往劍橋留學途中，19 歲的錢德拉塞卡將狹義相對論代入白矮星，算出約 1.4 倍太陽質量的極限；愛丁頓在學會當眾撕毀並斥為荒謬，這道極限卻成了黑洞與超新星誕生的關鍵門檻。",
      en: "Aboard a steamer bound for Cambridge at age 19, Subrahmanyan Chandrasekhar combined relativity and quantum pressure to cap white dwarfs near 1.4 solar masses. Mocked publicly by Arthur Eddington, the limit later won the 1983 Nobel Prize."
    },
    source: {
      zh: "1930 · 印度洋輪船／劍橋 · Subrahmanyan Chandrasekhar",
      en: "1930 · Voyage to Cambridge · Subrahmanyan Chandrasekhar"
    },
    query: "Subrahmanyan Chandrasekhar limit 1930 white dwarf Eddington 1.4 solar masses"
  },
  {
    id: "jansky-radio-milky-way",
    year: "1933",
    tag: "cosmos",
    title: {
      zh: "追查跨大西洋電話雜訊，抓到每天早四分鐘響起的銀河中心低語",
      en: "Phone Static That Returned Four Minutes Earlier Each Night"
    },
    story: {
      zh: "貝爾實驗室工程師揚斯基奉命排除無線電話干擾，卻發現一道嘶嘶聲每隔 23 小時 56 分準時再現——那是恆星自轉週期而非太陽日；雜訊源頭竟指向人馬座的銀河系中心，意外開創了電波天文學。",
      en: "Hired by Bell Labs to diagnose transatlantic static, Karl Jansky isolated a faint hiss repeating every 23 hours and 56 minutes—one sidereal day. Tracking it to the Galactic Center in Sagittarius accidentally birthed radio astronomy."
    },
    source: {
      zh: "1933 · 紐澤西霍爾姆德爾 · Karl Guthe Jansky, Bell Labs",
      en: "1933 · Holmdel, New Jersey · Karl Guthe Jansky, Bell Labs"
    },
    query: "Karl Jansky 1933 Bell Labs 23 hours 56 minutes radio astronomy Milky Way"
  },
  {
    id: "zwicky-coma-missing-mass",
    year: "1933",
    tag: "cosmos",
    title: {
      zh: "后髮星系團飛得太快早該散架，茲威基順手寫下「暗物質」",
      en: "A Galaxy Cluster Moving Too Fast Earned the Name 'Dark Matter'"
    },
    story: {
      zh: "瑞士天文學家茲威基測算后髮星系團內星系的高速運動，算出光靠看得見的星光根本拉不住它們；他在德文論文寫下 dunkle Materie（暗物質），冷門了近四十年後才重新席捲宇宙學。",
      en: "Calculating speeds inside the Coma Cluster, Fritz Zwicky saw far too little visible starlight to prevent galaxies from flying apart. In 1933 he coined dunkle Materie ('dark matter')—an idea largely shelved for nearly four decades."
    },
    source: {
      zh: "1933 · 加州理工學院 · Fritz Zwicky, Helvetica Physica Acta",
      en: "1933 · Caltech · Fritz Zwicky, Helvetica Physica Acta"
    },
    query: "Fritz Zwicky 1933 Coma Cluster dunkle Materie dark matter"
  },
  {
    id: "reber-backyard-radio-dish",
    year: "1937",
    tag: "cosmos",
    title: {
      zh: "專業天文台無人理睬電波雜訊，工程師乾脆在自家後院蓋起天線",
      en: "When Observatories Ignored Jansky, an Engineer Built a Backyard Dish"
    },
    story: {
      zh: "見各大天文台都把揚斯基的銀河電波當成怪事擱置，無線電愛好者格羅特·雷伯自掏腰包在伊利諾伊州後院搭起 9 公尺拋物面碟型天線，熬了多年成為世上唯一的電波天文學家並繪出首幅銀河電波圖。",
      en: "After professional observatories shrugged off Jansky's static, Illinois radio engineer Grote Reber erected a 9-meter parabolic dish in his backyard. For years he was the world's sole radio astronomer, drawing the first radio map of the Milky Way."
    },
    source: {
      zh: "1937 · 伊利諾伊州惠頓後院 · Grote Reber",
      en: "1937 · Wheaton, Illinois · Grote Reber"
    },
    query: "Grote Reber 1937 backyard radio telescope Milky Way map"
  },
  {
    id: "bethe-carbon-fusion-cycle",
    year: "1939",
    tag: "cosmos",
    title: {
      zh: "一趟返程火車上的紙筆推演，算清了太陽燃燒數十億年的秘密",
      en: "Solving What Powers the Stars on the Train Ride Home"
    },
    story: {
      zh: "聽完一場追問「為何恆星能燒幾十億年」的學術會議後，漢斯·貝特在回程火車上推導出質子－質子鏈與碳氮氧循環核融合反應，替長達一世紀的太陽能源之謎畫下句點。",
      en: "After a 1938 conference asked why stars keep shining for billions of years, Hans Bethe worked out the CNO and proton-proton fusion pathways on the train ride back, explaining stellar energy and later winning the 1967 Nobel Prize."
    },
    source: {
      zh: "1939 · 康乃爾大學 · Hans Bethe, Physical Review",
      en: "1939 · Cornell University · Hans Bethe, Physical Review"
    },
    query: "Hans Bethe 1939 CNO cycle proton-proton chain train Physical Review"
  },
  {
    id: "baade-wartime-blackout-stars",
    year: "1944",
    tag: "cosmos",
    title: {
      zh: "二戰洛杉磯的燈火管制，意外替天文學家還原出一片純黑夜空",
      en: "Wartime Blackouts Over Los Angeles Doubled the Cosmos's Age"
    },
    story: {
      zh: "因二戰防空實施的洛杉磯全城宵禁，讓威爾遜山久違迎來極暗夜空；被當成敵國公民限制活動的德裔天文學家巴德趁機分辨出仙女座核心的紅色星群，進而揪出造父變星有兩型，將宇宙年齡估計一口氣加倍。",
      en: "Wartime blackouts dimmed Los Angeles beneath Mount Wilson, handing restricted German-born astronomer Walter Baade rare ink-black skies. Resolving Andromeda's core revealed two stellar populations—eventually doubling the estimated distance and age of the universe."
    },
    source: {
      zh: "1944 · 威爾遜山天文台 · Walter Baade",
      en: "1944 · Mount Wilson Observatory · Walter Baade"
    },
    query: "Walter Baade 1944 wartime blackout Los Angeles Population II Andromeda"
  },
  {
    id: "gamow-alpha-beta-gamma-paper",
    year: "1948",
    tag: "cosmos",
    title: {
      zh: "純粹為了湊個希臘字母雙關梗，拉上貝特署名的宇宙誕生名作",
      en: "A Greek-Alphabet Pun That Helped Launch Big Bang Cosmology"
    },
    story: {
      zh: "伽莫夫指導學生阿爾弗完成早期宇宙核合成論文時，嫌作者姓氏只缺一個「β」音，竟私下加上並未參與寫作的貝特湊成 α-β-γ 組合；該學派同年還率先算出今日無所不在的微波背景餘暉溫度。",
      en: "Publishing Ralph Alpher's Big Bang nucleosynthesis paper in 1948, advisor George Gamow mischievously added Hans Bethe's name to spell alpha-beta-gamma (αβγ). The same team soon predicted the faint thermal echo left by the early fireball."
    },
    source: {
      zh: "1948 · 喬治華盛頓大學 · Alpher, Bethe & Gamow, Physical Review",
      en: "1948 · George Washington University · Alpher, Bethe & Gamow"
    },
    query: "Alpher Bethe Gamow paper 1948 alpha beta gamma Big Bang nucleosynthesis"
  },
  {
    id: "hoyle-big-bang-insult",
    year: "1949",
    tag: "cosmos",
    title: {
      zh: "原本在 BBC 廣播裡挖苦對手學說，反倒替「大霹靂」取好了傳世名字",
      en: "A Sarcastic BBC Jibe Accidentally Named the 'Big Bang'"
    },
    story: {
      zh: "堅信穩態宇宙論的英國天文學家弗雷德·霍伊爾於 1949 年廣播中，嘲諷宇宙曾從單一點爆發誕生的想法就像「大霹靂（Big Bang）」；沒料到這個帶刺綽號比他的理論流傳得更廣。",
      en: "Advocating an eternal steady-state cosmos on a 1949 BBC radio broadcast, Fred Hoyle derided the rival cosmic-origin model as a 'Big Bang.' His mocking catchphrase stuck and became the name of the theory that eventually defeated his own."
    },
    source: {
      zh: "1949 · BBC 廣播節目 · Fred Hoyle",
      en: "1949 · BBC Third Programme · Fred Hoyle"
    },
    query: "Fred Hoyle 1949 BBC radio Big Bang steady state"
  },
  {
    id: "ewen-purcell-21cm-hydrogen",
    year: "1951",
    tag: "cosmos",
    title: {
      zh: "把三夾板角形天線伸出哈佛實驗室窗外，聽見銀河旋臂的 21 公分低頻呼吸",
      en: "A Plywood Horn Out a Lab Window Caught Neutral Hydrogen's Whisper"
    },
    story: {
      zh: "荷蘭學者曾預測星際冷氫原子會吐出波長 21 公分的微弱訊號，尤溫與珀塞爾用克難木製天線伸出哈佛窗外成功收聽到這道穿透塵埃的電波，從此得以描繪出肉眼被遮蔽的銀河系旋臂地圖。",
      en: "Sticking a humble plywood horn antenna out a Harvard laboratory window, Harold Ewen and Edward Purcell captured neutral hydrogen's faint 21-cm radio emission—piercing interstellar dust to map the Milky Way's hidden spiral arms."
    },
    source: {
      zh: "1951 · 哈佛大學物理樓 · Harold Ewen & Edward Purcell",
      en: "1951 · Harvard University · Harold Ewen & Edward Purcell"
    },
    query: "Harold Ewen Edward Purcell 1951 21 cm hydrogen line plywood horn"
  },
  {
    id: "hoyle-carbon-triple-alpha-state",
    year: "1953",
    tag: "cosmos",
    title: {
      zh: "「既然我們活在這裡」，他竟直接反推出碳原子核一個尚未發現的能階",
      en: "Predicting a Hidden Nuclear State Simply Because Carbon Exists"
    },
    story: {
      zh: "卡關在氦核極難合成碳核的瓶頸時，霍伊爾反向思考宇宙既有如此豐沛的碳與生命，便大膽預言碳-12 原子核必然藏有一個精準共振能階（約 7.65 MeV）；加州理工實驗室數日後果然當場測到。",
      en: "Baffled how stars fuse helium past an unstable bottleneck into carbon, Fred Hoyle argued carbon's sheer abundance demanded an undiscovered 7.65 MeV resonance state inside carbon-12. Caltech physicists found the exact state days later."
    },
    source: {
      zh: "1953 · 加州理工學院 · Fred Hoyle & Willy Fowler",
      en: "1953 · Caltech · Fred Hoyle & William Fowler"
    },
    query: "Hoyle state carbon-12 7.65 MeV 1953 triple-alpha process"
  },
  {
    id: "cygnus-a-radio-galaxy",
    year: "1953",
    tag: "cosmos",
    title: {
      zh: "天鵝座最強電波源竟不是單一恆星，而是夾住遙遠星系的兩座巨大能量瓣",
      en: "Twin Radio Lobes Flanking a Faint Distant Galaxy"
    },
    story: {
      zh: "詹尼森與達斯古普塔以電波干涉儀把天鵝座 A 解析成對稱雙瓣，隨後巴德與閔可夫斯基在光學望遠鏡對準中央暗斑，揭開由核心超大質量黑洞雙向噴流吹出的活躍電波星系時代。",
      en: "Using early radio interferometry in 1953, Roger Jennison and M. K. Das Gupta resolved Cygnus A into twin glowing lobes rather than one point. Optical IDs the next year exposed a powerhouse active galaxy driven by central relativistic jets."
    },
    source: {
      zh: "1953–1954 · 卓瑞爾河岸／帕洛馬山 · Jennison, Das Gupta / Baade & Minkowski",
      en: "1953–1954 · Jodrell Bank / Palomar · Jennison, Das Gupta / Baade & Minkowski"
    },
    query: "Cygnus A 1953 Jennison Das Gupta radio lobes Baade Minkowski 1954"
  },
  {
    id: "uhuru-cygnus-x1-black-hole",
    year: "1971",
    tag: "cosmos",
    title: {
      zh: "霍金與索恩立下雜誌打賭的那顆不可見怪獸：天鵝座 X-1",
      en: "The Flickering X-Ray Companion Behind Hawking's Famous Bet"
    },
    story: {
      zh: "烏呼魯 X 光衛星與光學團隊聯手將天鵝座 X-1 的劇烈閃爍，追蹤至一顆重達中子星上限數倍卻全無星光的緊密伴星，成為首顆獲學界廣泛承認的恆星級黑洞，也催生了霍金敗給索恩的一年份《閣樓》雜誌賭約。",
      en: "Satellite X-ray data from Uhuru paired with optical orbits pinned Cygnus X-1 to an unseen mass far heavier than any neutron star—the first widely accepted stellar-mass black hole and subject of Stephen Hawking's losing bet with Kip Thorne."
    },
    source: {
      zh: "1971 · 烏呼魯衛星 · Bolton, Webster & Murdin",
      en: "1971 · Uhuru satellite · Tom Bolton, Louise Webster & Paul Murdin"
    },
    query: "Cygnus X-1 1971 Uhuru first black hole Hawking Thorne bet"
  },
  {
    id: "hawking-radiation-surprise",
    year: "1974",
    tag: "cosmos",
    title: {
      zh: "本想證明黑洞絕不會縮小，卻意外算出它會緩慢發熱並最終蒸發",
      en: "Trying to Prove Black Holes Cannot Shrink Revealed They Glow"
    },
    story: {
      zh: "史蒂芬·霍金原本試圖駁倒貝肯斯坦的黑洞熵構想，把量子場論放上事件視界演算時卻大吃一驚：結果怎麼也消不掉一束持續外逸的熱輻射，宣告連只進不出的黑洞終究會緩慢蒸發消散。",
      en: "Setting out to refute Jacob Bekenstein's claim that black holes carry entropy, Stephen Hawking applied quantum fields near an event horizon in 1974—and couldn't eliminate an outgoing thermal glow. Even black holes slowly radiate and evaporate."
    },
    source: {
      zh: "1974 · 劍橋大學 · Stephen Hawking, Nature",
      en: "1974 · University of Cambridge · Stephen Hawking, Nature"
    },
    query: "Stephen Hawking 1974 Black hole explosions Nature Hawking radiation"
  },
  {
    id: "guth-cosmic-inflation-notebook",
    year: "1979",
    tag: "cosmos",
    title: {
      zh: "在失眠深夜的筆記本裡框起四個字：宇宙在誕生瞬間曾暴脹過",
      en: "One Sleepless Notebook Page Boxed a 'Spectacular Realization'"
    },
    story: {
      zh: "為了解開為何早期宇宙沒有遍布磁單極且平直得出奇，艾倫·古斯在 1979 年 12 月深夜於筆記本畫框寫下「SPECTACULAR REALIZATION」：極早期宇宙在眨眼前便以超光速膨脹了數十個數量級。",
      en: "Puzzling over missing magnetic monopoles and why space looks impossibly flat, Alan Guth wrote 'SPECTACULAR REALIZATION' boxed inside his 1979 diary—sketching cosmic inflation, a sub-instant exponential burst stretching tiny patches sky-wide."
    },
    source: {
      zh: "1979 · 史丹佛直線加速器中心 · Alan Guth",
      en: "1979 · SLAC, Stanford · Alan Guth"
    },
    query: "Alan Guth 1979 Spectacular Realization notebook cosmic inflation"
  },
  {
    id: "sn1987a-neutrino-burst",
    year: "1987",
    tag: "cosmos",
    title: {
      zh: "星光還在趕路，地底水箱先提早三小時接住來自另一星系的 24 顆微中子",
      en: "Three Hours Before Starlight Arrived, 24 Ghost Particles Hit Earth"
    },
    story: {
      zh: "1987 年大麥哲倫星雲超新星爆發，日本神岡、美國 IMB 與俄國巴克桑三座地底偵測器在可見光抵達地球的三小時前，同步截獲 24 顆來自十六萬光年外的微中子，拉開太陽系外微中子天文學序幕。",
      en: "Hours before supernova 1987A lit up the Large Magellanic Cloud, underground tanks in Japan, Ohio, and Russia caught 24 neutrinos from the collapsing core—opening extrasolar neutrino astronomy and confirming core-collapse physics."
    },
    source: {
      zh: "1987 · 神岡／IMB／巴克桑 · SN 1987A",
      en: "1987 · Kamiokande-II, IMB & Baksan · SN 1987A"
    },
    query: "SN 1987A 24 neutrinos three hours before light Kamiokande IMB Baksan"
  },
  {
    id: "cobe-baby-universe-ripples",
    year: "1992",
    tag: "cosmos",
    title: {
      zh: "宇宙微波背景裡十萬分之一的微弱溫差，就是所有星系長大的種子",
      en: "One-in-100,000 Temperature Ripples Seeded Every Galaxy Today"
    },
    story: {
      zh: "長年被譏為「找不到半點起伏」後，COBE 衛星終於在均勻得令人絕望的宇宙微波背景裡，抓出僅十萬分之幾度的微細漣漪；霍金盛讚這是「本世紀甚至史上最重要的發現」。",
      en: "After years fearing the cosmic microwave background might be featurelessly smooth, NASA's COBE satellite mapped temperature ripples of just one part in 100,000—the faint gravitational seeds that grew into every galaxy we see."
    },
    source: {
      zh: "1992 · NASA COBE 衛星 · George Smoot & John Mather",
      en: "1992 · NASA COBE mission · George Smoot & John Mather"
    },
    query: "COBE satellite 1992 CMB anisotropy ripples Smoot Mather"
  },
  {
    id: "wolszczan-pulsar-planets",
    year: "1992",
    tag: "cosmos",
    title: {
      zh: "比飛馬座 51b 還早三年：首批系外行星居然繞著一顆死掉的脈衝星打轉",
      en: "The First Confirmed Exoplanets Orbited a Dead Pulsar"
    },
    story: {
      zh: "在類太陽恆星周圍找到行星之前三年，沃爾斯贊與弗萊爾先從毫秒脈衝星 PSR B1257+12 的節拍微顫裡，揪出兩顆繞著超新星遺骸公轉的岩石級行星——徹底顛覆行星只能在溫和恆星旁誕生的直覺。",
      en: "Three years before 51 Pegasi b, Aleksander Wolszczan and Dale Frail noticed rhythmic glitches in millisecond pulsar PSR B1257+12—confirming the very first exoplanets orbiting not a living Sun, but the dense corpse of an exploded star."
    },
    source: {
      zh: "1992 · 波多黎各阿雷西博望遠鏡 · Aleksander Wolszczan & Dale Frail",
      en: "1992 · Arecibo Observatory · Aleksander Wolszczan & Dale Frail"
    },
    query: "PSR B1257+12 1992 Wolszczan Frail first confirmed pulsar exoplanets"
  },
  {
    id: "sgr-a-star-ghez-genzel",
    year: "2002",
    tag: "cosmos",
    title: {
      zh: "追蹤一顆以每秒七千六百公里甩過銀河中心的恆星，稱出四百萬倍太陽質量",
      en: "Watching a Star Whip Around Nothing Weighed Four Million Suns"
    },
    story: {
      zh: "各自帶領凱克與甚大望遠鏡團隊追拍十餘年，蓋茲與根澤拍到恆星 S2 在漆黑銀河中心人馬座 A* 身旁急轉彎並衝上每秒逾七千公里，硬是以軌道力學坐實那片虛空藏著超大質量黑洞。",
      en: "Over a decade tracking infrared stars at the Galactic Center, Andrea Ghez and Reinhard Genzel caught star S2 whipping past empty space at roughly 7,600 km/s—weighing an invisible compact monster four million times the Sun's mass."
    },
    source: {
      zh: "2002 · 凱克／ESO 甚大望遠鏡 · Andrea Ghez & Reinhard Genzel",
      en: "2002 · Keck & VLT · Andrea Ghez & Reinhard Genzel"
    },
    query: "Sagittarius A* S2 orbit 2002 Andrea Ghez Reinhard Genzel Nobel"
  },
  {
    id: "bullet-cluster-dark-matter",
    year: "2006",
    tag: "cosmos",
    title: {
      zh: "兩座星系團迎頭對撞，發光氣體卡在中間，隱形重力卻筆直穿過去了",
      en: "A Cosmic Collision Separated Gravity From Visible Gas"
    },
    story: {
      zh: "結合錢德拉 X 光與重力透鏡映像，天文學家在「子彈星系團」親眼看見碰撞後劇烈發熱的正常氣體滯留中央，絕大部分總質量卻跟著暗物質直衝出去，成為至今最直觀的暗物質存在證據之一。",
      en: "Combining Chandra X-ray images with gravitational lensing on the colliding Bullet Cluster, researchers saw hot ordinary gas braking in the middle while most mass sailed right through—vividly separating dark matter from normal matter."
    },
    source: {
      zh: "2006 · 錢德拉／哈伯 · Douglas Clowe et al.",
      en: "2006 · Chandra / Hubble · Douglas Clowe et al., ApJ Letters"
    },
    query: "Bullet Cluster 2006 Douglas Clowe direct empirical proof dark matter"
  },
  {
    id: "lorimer-fast-radio-burst",
    year: "2007",
    tag: "cosmos",
    title: {
      zh: "翻查六年前的舊磁帶資料，撈出一記來自銀河系外的五毫秒謎樣閃爆",
      en: "Six-Year-Old Archival Data Hid a Five-Millisecond Cosmic Blast"
    },
    story: {
      zh: "洛里默與學生重新檢視澳洲帕克斯望遠鏡 2001 年的舊脈衝星巡天紀錄，偶然抓到一記僅持續五毫秒、卻強烈到震爆紀錄器的銀河系外無線電爆；曾被懷疑是微波爐干擾，如今已知是每天上演數千次的快速電波爆發。",
      en: "Mining six-year-old Parkes pulsar recordings in 2007, Duncan Lorimer and student David Narkevic found a blazing five-millisecond burst originating far beyond the Milky Way—initially eyed as interference, now known as the first Fast Radio Burst."
    },
    source: {
      zh: "2007 · 澳洲帕克斯望遠鏡 · Duncan Lorimer & David Narkevic, Science",
      en: "2007 · Parkes Telescope · Duncan Lorimer & David Narkevic, Science"
    },
    query: "Lorimer burst 2007 first Fast Radio Burst Parkes archival 2001 data"
  },
  {
    id: "icecube-pev-neutrinos",
    year: "2013",
    tag: "cosmos",
    title: {
      zh: "埋在南極深冰裡的五千顆光球，用《芝麻街》角色替銀河外高能微中子取名",
      en: "Antarctic Ice Caught Cosmic Neutrinos Nicknamed Bert and Ernie"
    },
    story: {
      zh: "冰立方偵測器在南極厚冰層裡截獲能量突破 1 PeV 的破紀錄高能微中子，研究團隊幽默地暱稱為「伯特」與「厄尼」；這批毫無大氣來源的粒子首度打開超高能宇宙微中子窗口。",
      en: "Monitoring over 5,000 optical sensors buried deep in Antarctic ice, the IceCube observatory caught ultra-high-energy cosmic neutrinos above 1 PeV—playfully dubbed 'Bert' and 'Ernie'—confirming astrophysical messengers from outside our Solar System."
    },
    source: {
      zh: "2013 · 南極冰立方天文台 · IceCube Collaboration, Science",
      en: "2013 · IceCube South Pole · IceCube Collaboration, Science"
    },
    query: "IceCube 2013 Bert Ernie PeV astrophysical neutrinos Science"
  },
  {
    id: "gw170817-kilonova-gold",
    year: "2017",
    tag: "cosmos",
    title: {
      zh: "重力波與伽瑪射線差了 1.7 秒抵達，七十座望遠鏡現場直擊黃金與白金誕生",
      en: "A 1.7-Second Offset Let 70 Telescopes Watch Gold Being Forged"
    },
    story: {
      zh: "2017 年 8 月，兩顆中子星螺旋相撞，LIGO/Virgo 聽見時空震盪後僅 1.7 秒，費米衛星便捕獲短伽瑪爆；全球約七十座望遠鏡隨即捕捉到千新星餘暉，坐實宇宙中重元素如黃金與白金多源自此。",
      en: "When two neutron stars collided in August 2017, gamma rays trailed the gravitational wave signal by just 1.7 seconds. Roughly 70 observatories snapped the ensuing kilonova, witnessing heavy elements like gold and platinum forged live."
    },
    source: {
      zh: "2017 · LIGO／Virgo／Fermi · GW170817",
      en: "2017 · LIGO / Virgo / Fermi · GW170817 kilonova"
    },
    query: "GW170817 neutron star merger 1.7 seconds kilonova gold platinum"
  },
  {
    id: "eht-m87-black-hole-shadow",
    year: "2019",
    tag: "cosmos",
    title: {
      zh: "把八座電波望遠鏡連成地球一樣大的虛擬碟盤，拍出人類首張黑洞暗影",
      en: "Turning Earth Into One Dish Imaged a Black Hole's Shadow"
    },
    story: {
      zh: "事件視界望遠鏡團隊同步鎖定全球五大洲的八座望遠鏡，硬碟空運彙整後以超算還原出 5,500 萬光年外 M87* 的橘紅光環與中心黑影，首度用影像直接框住 65 億倍太陽質量的事件視界輪廓。",
      en: "Synchronizing eight radio observatories into an Earth-sized interferometer, the Event Horizon Telescope unveiled the glowing asymmetric ring encircling M87* in 2019—the first direct visual shadow of a 6.5-billion-solar-mass black hole."
    },
    source: {
      zh: "2019 · 事件視界望遠鏡 EHT · M87*",
      en: "2019 · Event Horizon Telescope Collaboration · M87*"
    },
    query: "Event Horizon Telescope 2019 M87* first black hole shadow image"
  },
  {
    id: "jwst-early-bright-galaxies",
    year: "2022",
    tag: "cosmos",
    title: {
      zh: "韋伯剛張開鍍金鏡面，就在宇宙嬰兒期撞見一堆亮得不合常理的早期星系",
      en: "JWST Uncovered Unusually Bright Galaxies in Cosmic Infancy"
    },
    story: {
      zh: "2022 年夏天詹姆斯·韋伯太空望遠鏡傳回首批深空影像，在距離大霹靂僅數億年的極早期時空裡，卻發現數量遠超模型預期的明亮星系，迫使學界重新檢視星系組裝與恆星誕生效率的上限。",
      en: "Months after unfolding its gold-coated mirrors, the James Webb Space Telescope spotted unexpectedly bright, massive-looking galaxies blazing just a few hundred million years after the Big Bang—testing models of how fast early galaxies assemble."
    },
    source: {
      zh: "2022 · NASA／ESA／CSA 韋伯太空望遠鏡 · JWST Early Release",
      en: "2022 · NASA / ESA / CSA · JWST Early Deep Field"
    },
    query: "JWST 2022 unexpectedly bright early galaxies cosmology high redshift"
  },
  {
    id: "nanograv-stochastic-gw-hum",
    year: "2023",
    tag: "cosmos",
    title: {
      zh: "把數十顆脈衝星當成星系級時鐘陣列，監聽十五年終於聽見宇宙深處的低頻嗡鳴",
      en: "Fifteen Years of Pulsar Timing Heard a Galactic Gravitational Hum"
    },
    story: {
      zh: "透過跨國聯手追蹤數十顆毫秒脈衝星長達十五年的抵達微差，NANOGrav 等合作團隊在 2023 年公布強有力證據，指向整個宇宙正浸在一片可能由成對超大質量黑洞攪動的低頻重力波背景裡。",
      en: "Timing dozens of millisecond pulsars for 15 years like a galaxy-scale clock network, NANOGrav and international partners found strong evidence in 2023 of a low-frequency gravitational-wave hum likely stirred by merging supermassive black holes."
    },
    source: {
      zh: "2023 · NANOGrav 15 年資料集 · 國際脈衝星計時陣列",
      en: "2023 · NANOGrav 15-Year Dataset · Pulsar Timing Arrays"
    },
    query: "NANOGrav 2023 15 year pulsar timing array gravitational wave background"
  },
  {
    id: "pluto-blink-comparator",
    year: "1930",
    tag: "cosmos",
    title: {
      zh: "追一顆其實算錯質量的「X 行星」，卻靠土法比對意外撈出冥王星",
      en: "Chasing a Phantom 'Planet X' Caught Pluto by Sheer Persistence"
    },
    story: {
      zh: "羅威爾基於高估海王星軌差而預測巨型 X 行星，24 歲的克萊德·湯博連月以閃視比對儀檢視數百萬星點，在 1930 年挑出一粒微動光點；後來證明冥王星質量太小不足以干擾海王星，純粹是執著換來的巧遇。",
      en: "Searching for a massive Planet X predicted from flawed Neptune math, 24-year-old Clyde Tombaugh blinked millions of star images and spotted tiny shifting Pluto in 1930—far too small to affect Neptune, found purely through relentless sweeping."
    },
    source: {
      zh: "1930 · 亞利桑那羅威爾天文台 · Clyde Tombaugh",
      en: "1930 · Lowell Observatory · Clyde Tombaugh"
    },
    query: "Clyde Tombaugh 1930 Pluto discovery blink comparator Planet X math"
  },
  {
    id: "oort-cloud-long-period-comets",
    year: "1950",
    tag: "cosmos",
    title: {
      zh: "長週期彗星全從同一道極遠邊界掉進來，逼出包裹太陽系的隱形冰殼",
      en: "Tracing Long-Period Comets Revealed an Icy Outer Shell"
    },
    story: {
      zh: "荷蘭天文學家歐特把十九顆軌道精確的長週期彗星往回推算，發現它們的遠日點幾乎全擠在距日數萬天文單位之外，就此推斷太陽系最外圍裹著一座含萬億冰核的巨大球形儲庫。",
      en: "Working backward through 19 well-measured long-period comet orbits in 1950, Jan Oort noticed almost all originated tens of thousands of AU out—inferring a vast spherical reservoir of icy debris enveloping the entire Solar System."
    },
    source: {
      zh: "1950 · 萊頓天文台 · Jan Oort",
      en: "1950 · Leiden Observatory · Jan Oort"
    },
    query: "Jan Oort 1950 Oort Cloud long-period comets 19 orbits"
  },
  {
    id: "van-allen-radiation-belts",
    year: "1958",
    tag: "cosmos",
    title: {
      zh: "蓋格計數器在高空突然掉到零，不是沒有輻射，而是強到直接當機了",
      en: "A Geiger Counter Dropped to Zero Because Radiation Jammed It"
    },
    story: {
      zh: "美國首枚衛星探險者 1 號升空後，蓋格計數器在高軌竟詭異歸零；范艾倫團隊發現那並非真空平靜，而是高能帶電粒子密集到令管線飽和癱瘓，就此揭開保護地球磁層的輻射帶。",
      en: "Aboard America's Explorer 1, James Van Allen's Geiger counter abruptly fell to zero at peak altitude. It wasn't safe silence—radiation was so fierce it saturated the tube, unveiling Earth's trapped magnetic radiation belts."
    },
    source: {
      zh: "1958 · NASA 探險者 1 號／愛荷華大學 · James Van Allen",
      en: "1958 · Explorer 1 / University of Iowa · James Van Allen"
    },
    query: "James Van Allen 1958 Explorer 1 Geiger counter zero radiation belts"
  },
  {
    id: "luna-3-lunar-far-side",
    year: "1959",
    tag: "cosmos",
    title: {
      zh: "在太空船內自動沖洗底片再掃描回傳，首度揭開月球背面截然不同的臉龐",
      en: "In-Space Film Development Revealed the Moon's Unexpected Far Side"
    },
    story: {
      zh: "蘇聯月球 3 號利用搶收來的耐輻射膠捲於太空就地顯影，再像傳真機般掃描發回地球；雖然畫質粗糙，卻震驚科學界——月球背面竟幾乎不見面向地球那一側遍布的暗色玄武岩月海。",
      en: "Developing heat-resistant film right inside the probe and scanning it like a fax, Soviet Luna 3 sent humanity's first grainy view of the lunar far side—strangely lacking the sprawling dark lava plains facing Earth."
    },
    source: {
      zh: "1959 · 蘇聯月球 3 號 · OKB-1",
      en: "1959 · Soviet Luna 3 mission · OKB-1"
    },
    query: "Luna 3 1959 far side of the Moon film scanning maria"
  },
  {
    id: "mariner-4-mars-craters",
    year: "1965",
    tag: "cosmos",
    title: {
      zh: "二十二張顆粒粗陋的黑白照，一個下午就粉碎了百年的火星運河幻想",
      en: "Twenty-Two Grainy Frames Erased a Century of Martian Canals"
    },
    story: {
      zh: "1965 年水手 4 號成為首艘成功掠過火星的太空船，逐像素傳回 22 張看似月球般滿是撞擊坑、大氣稀薄且嚴寒的荒蕪照片，讓科幻迷心目中的森林運河火星一夕瓦解。",
      en: "Streaming back 22 grainy black-and-white frames in July 1965, NASA's Mariner 4 revealed a cold, thin-aired, heavily cratered Mars—swiftly erasing a century of literary dreams about lush valleys and Martian canals."
    },
    source: {
      zh: "1965 · NASA 水手 4 號 · JPL",
      en: "1965 · NASA Mariner 4 · Jet Propulsion Laboratory"
    },
    query: "Mariner 4 1965 22 images Mars craters canals end"
  },
  {
    id: "apollo-8-earthrise",
    year: "1968",
    tag: "cosmos",
    title: {
      zh: "原本只為了探勘登月地形，卻從艙窗搶拍下一顆掛在灰暗地平線上的藍球",
      en: "An Unscripted Window Shot Reframed Earth as Fragile and Alone"
    },
    story: {
      zh: "阿波羅 8 號任務聚焦拍攝月球表面，太空人轉身看見地球自死寂月平線升起，急忙要隊友遞來彩色底片拍下《地出》；安德斯後來感慨：「我們大老遠跑來探索月球，結果最重要的發現是地球。」",
      en: "Sent merely to scout landing sites, Apollo 8's crew scrambled for color film when Earth rose above the gray lunar horizon. Bill Anders later summed it up: 'We came all this way to explore the Moon, and the most important thing is that we discovered the Earth.'"
    },
    source: {
      zh: "1968 · NASA 阿波羅 8 號 · William Anders / Frank Borman / James Lovell",
      en: "1968 · NASA Apollo 8 · William Anders"
    },
    query: "Apollo 8 Earthrise December 24 1968 Bill Anders color film"
  },
  {
    id: "murchison-meteorite-amino-acids",
    year: "1969",
    tag: "cosmos",
    title: {
      zh: "澳洲小鎮墜落的黑色石頭裡，竟藏著超過七十種非地球常見的胺基酸",
      en: "A Fallen Australian Rock Delivered Over 70 Spaceborne Amino Acids"
    },
    story: {
      zh: "1969 年 9 月默奇森隕石在澳洲維多利亞州爆散墜落，化學家迅速採樣化驗，找出逾 70 種胺基酸且多數不見於地球生物，還呈現近等量左右手鏡像，坐實生命磚塊原本就能在太空中合成。",
      en: "Days after fragments rained over an Australian town in September 1969, chemists extracted more than 70 amino acids from the Murchison meteorite—most unknown to terrestrial life and mixed evenly left- and right-handed—proving prebiotic chemistry operates in space."
    },
    source: {
      zh: "1969 · 澳洲維多利亞州默奇森 · Murchison meteorite",
      en: "1969 · Murchison, Victoria, Australia · Keith Kvenvolden et al."
    },
    query: "Murchison meteorite 1969 amino acids non-terrestrial racemic"
  },
  {
    id: "apollo-11-retroreflector",
    year: "1969",
    tag: "cosmos",
    title: {
      zh: "靜海表面留下的一箱角錐鏡面，至今仍在幫地球量出月球每年逃遠 3.8 公分",
      en: "A Suitcase of Mirrors Still Times the Moon Drifting Away"
    },
    story: {
      zh: "阿波羅 11 號太空人臨別前在月表擺下無須插電的雷射測距反射鏡；半世紀來地球天文台持續對它射出脈衝雷射，精準測出月球正以每年約 3.8 公分的步伐慢慢遠離我們。",
      en: "Left unplugged in Mare Tranquillitatis by Apollo 11, a suitcase-sized panel of corner-cube mirrors still bounces laser pulses from Earth—measuring the Moon receding roughly 3.8 centimeters every year."
    },
    source: {
      zh: "1969 · 月球靜海 · Apollo 11 LRRR",
      en: "1969 · Sea of Tranquility · Apollo 11 Laser Ranging Retroreflector"
    },
    query: "Apollo 11 laser ranging retroreflector 3.8 cm per year Moon recession"
  },
  {
    id: "mariner-10-mercury-core",
    year: "1974",
    tag: "cosmos",
    title: {
      zh: "史上首次借金星重力甩出去的探測器，揭開水星肚子裡塞著巨型鐵核",
      en: "Humanity's First Gravity Slingshot Exposed Mercury's Giant Iron Heart"
    },
    story: {
      zh: "水手 10 號首創行星重力彈弓技術飛抵水星，驚訝測得這顆小行星竟擁有微弱磁場與佔半徑超過八成的巨型鐵核，彷彿一顆被早期猛烈撞擊剝掉大部分岩石地函的金屬核心。",
      en: "Using Venus for humanity's first planetary gravity assist, Mariner 10 found Mercury hides an oversized iron core spanning roughly 85% of its radius—alongside an unexpected magnetic field on a supposedly dead little world."
    },
    source: {
      zh: "1974 · NASA 水手 10 號 · Giuseppe Colombo / JPL",
      en: "1974 · NASA Mariner 10 · Giuseppe Colombo / JPL"
    },
    query: "Mariner 10 1974 first gravity assist Mercury iron core magnetic field"
  },
  {
    id: "uranus-rings-occultation",
    year: "1977",
    tag: "cosmos",
    title: {
      zh: "搭改裝噴射機上萬公尺高空觀測掩星，意外看著背景恆星連眨五次",
      en: "Watching a Star Blink Five Times Revealed Uranus Has Rings"
    },
    story: {
      zh: "1977 年艾略特團隊搭古柏機載天文台飛越印度洋，原想趁天王星掩星測量其大氣厚度，沒料到恆星在主掩星前後各莫名熄滅五次——純屬意外地撞見太陽系第二個已知行星環系統。",
      en: "Flying above the Indian Ocean to probe Uranus's atmosphere during a stellar occultation, James Elliot's team watched the target star blink out five times before and after passing the planet—accidentally discovering Uranus's narrow rings."
    },
    source: {
      zh: "1977 · 古柏機載天文台 · James Elliot, Edward Dunham & Douglas Mink",
      en: "1977 · Kuiper Airborne Observatory · Elliot, Dunham & Mink"
    },
    query: "Uranus rings discovery 1977 Kuiper Airborne Observatory James Elliot blink"
  },
  {
    id: "charon-pluto-bump",
    year: "1978",
    tag: "cosmos",
    title: {
      zh: "以為照相底片印歪了多出一塊凸包，每 6.4 天轉一圈竟是冥王星的巨型夥伴",
      en: "A 'Defective' Elongated Smear Turned Out to Be Pluto's Giant Moon"
    },
    story: {
      zh: "詹姆斯·克里斯蒂檢視冥王星舊照時，起初以為拉長的凸起只是底片品質瑕疵，但翻查檔案發現那個鼓包準時隨冥王星自轉週期繞行，就此發現與母星體積比例懸殊最小的大衛星卡戎。",
      en: "Spotting a faint bump on Pluto's fuzzy plates in 1978, James Christy nearly dismissed it as a tracking defect. Checking archives showed the bulge cycled neatly every 6.4 days—unveiling Charon, a moon half Pluto's width."
    },
    source: {
      zh: "1978 · 美國海軍天文台 · James Christy",
      en: "1978 · U.S. Naval Observatory · James Christy"
    },
    query: "Charon discovery 1978 James Christy bulge Pluto defective plate 6.4 days"
  },
  {
    id: "voyager-1-io-volcanoes",
    year: "1979",
    tag: "cosmos",
    title: {
      zh: "導航工程師拉高一張背景測試圖亮度，瞥見地球以外的第一座活火山羽流",
      en: "Boosting a Navigation Test Photo Caught Space's First Active Volcano"
    },
    story: {
      zh: "1979 年 3 月琳達·莫拉比托檢視航海家 1 號用來定位的木衛一影像時，邊緣冒出一抹半圓形怪亮雲；排除故障與背景星後證實那是高達約 300 公里的火山噴發羽流，成為地球以外首見的活火山證據。",
      en: "Enhancing an optical navigation shot of Jupiter's moon Io in March 1979, JPL engineer Linda Morabito saw a bright umbrella arcing 300 km off its limb—the first active volcanism ever witnessed beyond Earth."
    },
    source: {
      zh: "1979 · NASA 航海家 1 號／JPL · Linda Morabito",
      en: "1979 · NASA Voyager 1 / JPL · Linda Morabito"
    },
    query: "Linda Morabito Voyager 1 1979 Io volcanic plume 300 km"
  },
  {
    id: "voyager-2-neptune-triton-geysers",
    year: "1989",
    tag: "cosmos",
    title: {
      zh: "離太陽 45 億公里的極寒世界，竟噴出高聳的氮氣黑煙間歇泉",
      en: "Nitrogen Geysers Erupted Across Neptune's Supposedly Frozen Moon"
    },
    story: {
      zh: "各界原以為太陽系邊陲的海王星與海衛一只是靜止死冰，航海家 2 號卻拍到海王星狂掃太陽系最強暴風，海衛一極區冰帽還噴出拉長黑影的活體氮氣噴泉，證明微弱日照也能驅動地質活動。",
      en: "Expecting lifeless ice 4.5 billion km from the Sun, Voyager 2 instead clocked the Solar System's fastest winds on Neptune and dark nitrogen geysers erupting across Triton's icy cap—rewriting ideas of outer-system activity."
    },
    source: {
      zh: "1989 · NASA 航海家 2 號 · JPL",
      en: "1989 · NASA Voyager 2 · Jet Propulsion Laboratory"
    },
    query: "Voyager 2 1989 Neptune winds Triton nitrogen geysers"
  },
  {
    id: "voyager-1-pale-blue-dot",
    year: "1990",
    tag: "cosmos",
    title: {
      zh: "關機前從 60 億公里外回眸一瞥，整個人類史全擠在 0.12 顆像素裡",
      en: "From Six Billion Kilometers Away, Home Was 0.12 of a Pixel"
    },
    story: {
      zh: "在卡爾·薩根多年遊說下，NASA 在航海家 1 號永久關閉相機前讓它轉身回拍地球；最終那張雜訊與散射陽光條紋裡，地球縮成僅佔 0.12 像素的淡藍小點，成為人類最著名的宇宙鏡照。",
      en: "Persuaded by Carl Sagan before permanently shutting down the cameras, NASA turned Voyager 1 backward on February 14, 1990. Six billion kilometers away, Earth appeared as a 0.12-pixel speck trapped in a sunbeam."
    },
    source: {
      zh: "1990 · NASA 航海家 1 號 · Carl Sagan",
      en: "1990 · NASA Voyager 1 · Carl Sagan"
    },
    query: "Voyager 1 Pale Blue Dot February 14 1990 Carl Sagan 0.12 pixel"
  },
  {
    id: "kuiper-belt-1992-qb1",
    year: "1992",
    tag: "cosmos",
    title: {
      zh: "連盯五年看似空無一物的外太陽系夜空，數位相機終於撈出冰封古柏帶",
      en: "Five Years Scanning Empty Outer Sky Opened the Kuiper Belt"
    },
    story: {
      zh: "自冥王星後六十多年來，外界總當海王星外空蕩一片；大衛·朱維特與劉麗杏耐住性子用早期 CCD 掃描五年，終於在 1992 年揪出緩緩蠕動的天體 1992 QB1，揭開擁有數十萬冰質小天體的古柏帶。",
      en: "For six decades after Pluto, textbooks pictured empty space beyond Neptune. After five patient years sweeping sky with early CCDs, David Jewitt and Jane Luu spotted slow-moving 1992 QB1—unlocking the vast icy Kuiper Belt."
    },
    source: {
      zh: "1992 · 夏威夷毛納基山 · David Jewitt & Jane Luu",
      en: "1992 · Mauna Kea, Hawaii · David Jewitt & Jane Luu"
    },
    query: "1992 QB1 Kuiper Belt discovery David Jewitt Jane Luu"
  },
  {
    id: "shoemaker-levy-9-jupiter",
    year: "1994",
    tag: "cosmos",
    title: {
      zh: "碎成 21 顆珍珠連環撞進木星，把如地球般大的黑疤印上全球電視螢幕",
      en: "Twenty-One Comet Shards Left Earth-Sized Scars on Jupiter"
    },
    story: {
      zh: "遭木星潮汐力扯碎的舒梅克－李維 9 號彗星於 1994 年夏天連六天撞入木星雲層，炸出直徑堪比地球的暗斑；人類首度親眼目睹太陽系大型撞擊直播，直接催生了全球近地天體巡天防護網。",
      en: "Torn into 21 glowing fragments by Jupiter's gravity, Comet Shoemaker-Levy 9 hammered the giant planet for six days in 1994. Seeing Earth-sized dark scars unfold live jolted governments into funding near-Earth asteroid surveys."
    },
    source: {
      zh: "1994 · 哈伯太空望遠鏡／木星 · Shoemaker-Levy 9",
      en: "1994 · Hubble Space Telescope / Jupiter · Shoemaker-Levy 9"
    },
    query: "Comet Shoemaker-Levy 9 Jupiter impact July 1994 21 fragments scars"
  },
  {
    id: "hubble-deep-field-empty-patch",
    year: "1995",
    tag: "cosmos",
    title: {
      zh: "頂著「浪費昂貴觀測時間」罵聲拍十天黑縫，竟倒出三千座遙遠星系",
      en: "Aiming Hubble at 'Nothing' for Ten Days Yielded 3,000 Galaxies"
    },
    story: {
      zh: "眾人勸阻別拿寶貴哈伯時間對準北斗七星旁那塊「完全空無一物」的針眼暗區，但羅伯特·威廉斯堅持連續曝光十天；結果顯影出的畫面擠滿約三千個跨數十億年的年輕星系，徹底重塑人類的深空尺度感。",
      en: "Critics warned aiming Hubble for ten days at a supposedly empty pinhole near the Big Dipper wasted priceless telescope time. Director Robert Williams pressed ahead anyway—and pulled roughly 3,000 distant galaxies out of the dark."
    },
    source: {
      zh: "1995 · NASA 哈伯太空望遠鏡 · Robert Williams, HDF",
      en: "1995 · Hubble Space Telescope · Robert Williams, Hubble Deep Field"
    },
    query: "Hubble Deep Field 1995 Robert Williams empty patch 3000 galaxies"
  },
  {
    id: "galileo-europa-ocean",
    year: "1997",
    tag: "cosmos",
    title: {
      zh: "磁場曲線悄悄歪了一絲，揭開木衛二裂冰底下藏著一座全球鹹水海",
      en: "A Subtle Magnetic Kink Hinting at Europa's Global Salt Ocean"
    },
    story: {
      zh: "伽利略號探測器低空掠過冰凍的木衛二時，磁力計錄得木星磁場在其附近出現異常感應折轉；唯有冰殼下藏著一層導電液體，才解釋得了這筆訊號——替太陽系外星海洋生命探索點亮最大希望。",
      en: "Flying low over Europa, NASA's Galileo spacecraft picked up subtle induced kinks in Jupiter's magnetic field. The cleanest explanation—an electrically conducting layer beneath cracked ice—pointed straight to a hidden global saltwater ocean."
    },
    source: {
      zh: "1997–1998 · NASA 伽利略號 · Margaret Kivelson et al.",
      en: "1997–1998 · NASA Galileo · Margaret Kivelson et al."
    },
    query: "Galileo spacecraft Europa magnetic field saltwater ocean Margaret Kivelson"
  },
  {
    id: "sojourner-mars-pathfinder",
    year: "1997",
    tag: "cosmos",
    title: {
      zh: "像包在巨型氣囊裡彈跳著陸，微波爐大小的「旅居者」開進火星亂石灘",
      en: "An Airbag-Bounced Toy-Sized Rover Opened Mobile Mars Exploration"
    },
    story: {
      zh: "僅微波爐大小、搭載舊款家用晶片改良電腦的旅居者號隨火星探路者號彈跳著陸，原訂只撐一週卻硬是工作近三個月並化驗多顆火星岩，證明低成本小型移動探測車真的能在另一顆行星跑起來。",
      en: "Tumbling onto Mars wrapped in giant airbags, microwave-oven-sized Sojourner ran for nearly three months instead of its planned seven days—proving compact, lower-cost rovers could roam and analyze alien terrain."
    },
    source: {
      zh: "1997 · NASA 火星探路者號 · Ares Vallis",
      en: "1997 · NASA Mars Pathfinder · Ares Vallis"
    },
    query: "Sojourner Mars Pathfinder 1997 airbag landing rover"
  },
  {
    id: "apophis-false-alarm-2029",
    year: "2004",
    tag: "cosmos",
    title: {
      zh: "一度算出 2029 年有 1/37 機率撞地球，翻出舊照片後逆轉成無害貼身飛掠",
      en: "A 1-in-37 Impact Scare Cleared by Archival 'Precovery' Photos"
    },
    story: {
      zh: "2004 年底剛發現的小行星阿波菲斯一度衝上都靈風險指數第 4 級、撞擊機率達 2.7%（約 1/37），創史上最高警報；幸好團隊迅速在舊巡天存檔找出「發現前影像」拉長軌跡弧線，當天便排除了 2029 年撞擊可能。",
      en: "In December 2004, asteroid Apophis peaked at a 2.7% (1-in-37) chance of hitting Earth in 2029—the highest Torino scale rating ever issued (4). Archival 'precovery' images found later that day swiftly extended its track and ruled out impact."
    },
    source: {
      zh: "2004 · NASA JPL / 基特峰 · 99942 Apophis",
      en: "2004 · NASA JPL / Kitt Peak · 99942 Apophis"
    },
    query: "99942 Apophis December 2004 Torino scale 4 precovery 1 in 37"
  },
  {
    id: "cassini-huygens-titan-lakes",
    year: "2005",
    tag: "cosmos",
    title: {
      zh: "鑽穿橘紅氮氣濃霧踩上冰卵石，看見用液態甲烷在下雨與流淌的世界",
      en: "Dropping Through Orange Haze Onto Liquid-Methane Shores"
    },
    story: {
      zh: "歐洲惠更斯號於 2005 年降落土衛六並踩在被液體沖圓的冰石上，搭配卡西尼號穿透濃霧的雷達掃描，首度展現地球以外唯一擁有降雨、河流與整片海洋的星球——只是流動的是零下 180°C 的液態甲烷。",
      en: "Parachuting through thick orange nitrogen haze in 2005, Europe's Huygens lander settled onto rounded ice pebbles while Cassini's radar mapped seas, rivers, and rain carved not by water, but frigid liquid methane."
    },
    source: {
      zh: "2005 · ESA 惠更斯號／NASA 卡西尼號 · Titan",
      en: "2005 · ESA Huygens / NASA Cassini · Titan"
    },
    query: "Huygens lander 2005 Cassini radar Titan liquid methane lakes"
  },
  {
    id: "cassini-enceladus-plumes",
    year: "2005",
    tag: "cosmos",
    title: {
      zh: "只因磁力線在土衛二旁莫名偏轉，卡西尼改道湊近抓到冰泉噴向太空",
      en: "A Magnetic Deflection Lured Cassini Straight to Ice Geysers"
    },
    story: {
      zh: "直徑僅約五百公里的土衛二照理早該凍死，但卡西尼號卻偵測到周邊磁場受某團氣體干擾而扭曲；冒險調低掠飛高度後，赫然拍到南極溫暖的「虎斑裂縫」正把水冰與有機分子羽流狂噴入土星 E 環。",
      en: "Small enough to have frozen solid eons ago, Saturn's moon Enceladus mysteriously deflected Cassini's magnetometer. Dropping lower on a follow-up flyby, the probe photographed giant water-ice geysers erupting from warm south-polar 'tiger stripes.'"
    },
    source: {
      zh: "2005 · NASA／ESA 卡西尼號 · Enceladus",
      en: "2005 · NASA / ESA Cassini · Enceladus"
    },
    query: "Cassini 2005 Enceladus magnetic deflection tiger stripes water plumes"
  },
  {
    id: "stardust-comet-wild-2-fire",
    year: "2006",
    tag: "cosmos",
    title: {
      zh: "去抓彗星以為能帶回冰冷星塵，切開氣膠卻滿是靠近太陽才燒出的礦物",
      en: "Catching 'Cold' Comet Dust Returned Fire-Forged Minerals Instead"
    },
    story: {
      zh: "星塵號用極輕透明的二氧化矽氣膠收集懷爾德 2 號彗星微粒並帶回地球，學者預期會看到純粹的低溫星際塵埃，結果卻驗出必須高溫鍛造的橄欖石等礦物，證明幼年太陽系曾發生大規模冷熱物質大搬風。",
      en: "Opening silica-aerogel collectors swept past Comet Wild 2 in 2006, scientists expected frigid interstellar soot. Instead they found high-temperature minerals like olivine—proving material forged near the infant Sun was flung outward into comet territory."
    },
    source: {
      zh: "2006 · NASA 星塵號 · Donald Brownlee / Comet Wild 2",
      en: "2006 · NASA Stardust · Donald Brownlee / Comet 81P/Wild"
    },
    query: "NASA Stardust 2006 Comet Wild 2 aerogel high temperature minerals olivine"
  },
  {
    id: "cassini-saturn-north-hexagon",
    year: "2006",
    tag: "cosmos",
    title: {
      zh: "紅外線穿透土星漫長極夜，證實北極掛著一道寬近三萬公里的六邊形噴射氣流",
      en: "Infrared Eyes Revealed a 29,000-km Hexagon Crowning Saturn"
    },
    story: {
      zh: "航海家曾在 1980 年代瞥見模糊稜角，直到卡西尼號在 2006 年靠紅外線撥開土星冬季極夜雲霧，才確認這座橫跨約 29,000 公里的完美六邊形氣流已穩定盤旋了數十年，在地球風暴中絕無僅有。",
      en: "First glimpsed faintly by Voyager, a crisp six-sided jet stream nearly 29,000 km wide emerged in Cassini's 2006 infrared views of Saturn's dark winter north pole—a geometric standing wave rotating steadily for decades."
    },
    source: {
      zh: "2006 · NASA／ESA 卡西尼號 · Saturn North Pole",
      en: "2006 · NASA / ESA Cassini · Saturn North Polar Hexagon"
    },
    query: "Cassini 2006 Saturn north polar hexagon infrared jet stream 29000 km"
  },
  {
    id: "pioneer-anomaly-thermal",
    year: "2012",
    tag: "cosmos",
    title: {
      zh: "被猜了十餘年是不是「牛頓引力失靈」，真兇居然是太空船自己發射的紅外線體溫",
      en: "A 'New Physics' Anomaly Turned Out to Be Spacecraft Body Heat"
    },
    story: {
      zh: "先鋒 10 與 11 號飛往深空時始終出現一道微小卻持續的向日減速，一度激發修改引力理論的熱議；2012 年 JPL 團隊找回泛黃遙測日誌重建熱輻射模型，證明那只是核電池餘熱不對稱散出產生的光子反作用力。",
      en: "Pioneer 10 and 11 decelerated slightly toward the Sun for decades, fueling speculation that gravity breaks down at large distances. In 2012, recovered telemetry proved the nudge was mundane thermal recoil—uneven infrared heat radiating from their own power sources."
    },
    source: {
      zh: "2012 · NASA JPL · Slava Turyshev et al., PRL",
      en: "2012 · NASA JPL · Slava Turyshev et al., Physical Review Letters"
    },
    query: "Pioneer anomaly 2012 Turyshev thermal recoil force PRL"
  },
  {
    id: "rosetta-philae-67p-duck",
    year: "2014",
    tag: "cosmos",
    title: {
      zh: "彗星長得像隻雙瓣橡皮鴨，著陸器連彈兩下摔進陰影仍挖回寶貴有機物",
      en: "A Rubber-Duck Comet and a Bouncing Lander Returned Organics"
    },
    story: {
      zh: "歐洲羅塞塔號逼近 67P 彗星時赫見它不是圓雪球，而是懸崖聳立的雙瓣「橡皮鴨」；菲萊號降落時魚叉失靈連彈兩次卡進峭壁暗縫，仍靠剩餘電力趕在斷線前發回珍貴的冰層有機分子數據。",
      en: "Approaching comet 67P, ESA's Rosetta found a jagged double-lobed 'rubber duck' venting dust jets. Its Philae lander's harpoons failed, bouncing twice into a shadowed crevice—yet it still radioed back crucial organic chemistry before going quiet."
    },
    source: {
      zh: "2014 · ESA 羅塞塔號／菲萊號 · 67P/Churyumov-Gerasimenko",
      en: "2014 · ESA Rosetta & Philae · 67P/Churyumov-Gerasimenko"
    },
    query: "Rosetta Philae 2014 comet 67P bounce harpoons rubber duck organics"
  },
  {
    id: "new-horizons-pluto-heart",
    year: "2015",
    tag: "cosmos",
    title: {
      zh: "原本預期會看到一顆死寂坑洞冰球，冥王星卻秀出一顆正在緩緩對流的心臟",
      en: "Expecting a Dead Cratered Relic, Pluto Showed a Beating Ice Heart"
    },
    story: {
      zh: "2015 年新視野號疾速飛掠太陽系邊陲，原預期冥王星佈滿古老隕石坑；然而回傳畫面裡竟躺著一片幾乎無坑、如熔岩燈般緩慢對流的氮冰心形平原「史波尼克平原」，旁邊還有水冰高聳山脈。",
      en: "Expecting an ancient crater-pocked relic at the outer rim, New Horizons photographed Sputnik Planitia—a smooth, churning heart of nitrogen ice flanked by towering water-ice mountains, proving small distant worlds stay geologically alive."
    },
    source: {
      zh: "2015 · NASA 新視野號 · Alan Stern / Pluto",
      en: "2015 · NASA New Horizons · Alan Stern / Pluto"
    },
    query: "New Horizons 2015 Pluto Sputnik Planitia nitrogen ice heart mountains"
  },
  {
    id: "kepler-tabbys-star-dip",
    year: "2015",
    tag: "cosmos",
    title: {
      zh: "亮度無預警暴跌 22% 的怪星，吵遍「外星戴森球」後原來是星塵惹的禍",
      en: "A Star Dimming by 22% Sparked Alien Rumors Before Dust Won"
    },
    story: {
      zh: "公民科學家在克卜勒太空望遠鏡資料裡挑出異常暗淡達 22% 的「塔比星」（KIC 8462852），一時引爆外星巨型結構戴森球的全球熱議；後續多波段觀測發現藍光被遮蔽得比紅光嚴重，顯示元兇更可能是細微星際塵埃。",
      en: "Citizen scientists mining Kepler data flagged KIC 8462852 dimming erratically by up to 22%, triggering alien-megastructure headlines worldwide. Later multi-wavelength dips blocked more blue light than red—classic behavior of drifting dust, not solid shields."
    },
    source: {
      zh: "2015 · 克卜勒望遠鏡／Planet Hunters · Tabetha Boyajian",
      en: "2015 · Kepler / Planet Hunters · Tabetha Boyajian"
    },
    query: "Tabby's star KIC 8462852 2015 22 percent dip dust Boyajian"
  },
  {
    id: "trappist-1-seven-earths",
    year: "2017",
    tag: "cosmos",
    title: {
      zh: "一顆僅比木星大一點的冷紅矮星旁，緊緊擠著七顆與地球大小相仿的行星",
      en: "Seven Earth-Sized Worlds Packed Around One Dim Red Dwarf"
    },
    story: {
      zh: "比利時團隊靠小型地面望遠鏡追蹤冷紅矮星 TRAPPIST-1，再結合 NASA 史匹哲望遠鏡接力觀測，於 2017 年一次揭曉七顆大小近地球的岩石行星——全數塞進比水星軌道更小的空間，其中三顆落在適居帶內。",
      en: "Pairing a modest Belgian telescope with NASA's Spitzer, astronomers unveiled seven tightly packed Earth-sized worlds hugging ultra-cool dwarf TRAPPIST-1 in 2017—all fitting inside Mercury's orbit, with three inside the temperate zone."
    },
    source: {
      zh: "2017 · TRAPPIST／史匹哲太空望遠鏡 · Michaël Gillon et al.",
      en: "2017 · TRAPPIST / Spitzer · Michaël Gillon et al., Nature"
    },
    query: "TRAPPIST-1 2017 seven Earth-sized planets Spitzer habitable zone Gillon"
  },
  {
    id: "oumuamua-interstellar-visitor",
    year: "2017",
    tag: "cosmos",
    title: {
      zh: "速度太快連太陽都拉不住：史上第一位從星際空間闖進太陽系的過客",
      en: "Moving Too Fast for the Sun to Hold: Our First Interstellar Visitor"
    },
    story: {
      zh: "2017 年 10 月夏威夷泛星巡天望遠鏡抓到一個反光週期劇烈起伏、軌跡明顯呈雙曲線的詭異翻滾天體「斥候星」；速度證實它來自遙遠恆星際空間，只在太陽身邊急轉一圈便永遠離去。",
      en: "Sweeping the sky in October 2017, Pan-STARRS caught a tumbling object streaking on a hyperbolic track too fast for solar gravity to bind. Named 'Oumuamua, it was humanity's first confirmed visitor from interstellar space."
    },
    source: {
      zh: "2017 · 夏威夷 Pan-STARRS1 · Robert Weryk / 1I/'Oumuamua",
      en: "2017 · Pan-STARRS1, Hawaii · Robert Weryk / 1I/'Oumuamua"
    },
    query: "1I Oumuamua October 2017 Pan-STARRS Robert Weryk interstellar"
  },
  {
    id: "borisov-interstellar-comet",
    year: "2019",
    tag: "cosmos",
    title: {
      zh: "業餘天文迷用自己手搓的 65 公分望遠鏡，第一個逮住外星際活躍彗星",
      en: "A Homemade 65-cm Telescope Spotted the First Interstellar Comet"
    },
    story: {
      zh: "在各國耗資億萬的巡天網之前，克里米亞業餘天文愛好者根納季·鮑里索夫竟憑自製的 65 公分望遠鏡掃描黎明低空，於 2019 年搶先揪出帶著模糊彗髮與彗尾的第二位星際訪客 2I/Borisov。",
      en: "Ahead of billion-dollar automated sky surveys, amateur observer Gennady Borisov built his own 65-cm telescope in Crimea and scanned the dawn horizon—catching humanity's first unmistakably active interstellar comet, 2I/Borisov, in 2019."
    },
    source: {
      zh: "2019 · 克里米亞 · Gennady Borisov / 2I/Borisov",
      en: "2019 · Nauchnyi, Crimea · Gennady Borisov / 2I/Borisov"
    },
    query: "2I Borisov 2019 Gennady Borisov homemade 65 cm telescope interstellar comet"
  },
  {
    id: "hayabusa2-ryugu-samples",
    year: "2020",
    tag: "cosmos",
    title: {
      zh: "帶回 5.4 克未受地球空氣污染的炭黑小碎石，裝著太陽系誕生時的有機配方",
      en: "5.4 Grams of Pristine Rubble Carried Early Solar System Organics"
    },
    story: {
      zh: "日本隼鳥 2 號遠赴小行星龍宮完成表面與人工撞擊坑內雙次採樣，2020 年將超出目標五十多倍的 5.4 克原始樣本送抵澳洲沙漠；化驗結果驗證富水黏土與複雜有機分子確實保存於遠古小行星之內。",
      en: "Returning 5.4 grams of dark rubble from surface and subsurface sites on asteroid Ryugu in 2020—over 50 times its target—JAXA's Hayabusa2 delivered pristine, airless grains rich in water-altered clays and organic molecules."
    },
    source: {
      zh: "2020 · JAXA 隼鳥 2 號 · Asteroid Ryugu",
      en: "2020 · JAXA Hayabusa2 · Asteroid 162173 Ryugu"
    },
    query: "Hayabusa2 Ryugu 2020 5.4 grams JAXA pristine organics"
  },
  {
    id: "ingenuity-mars-flight",
    year: "2021",
    tag: "cosmos",
    title: {
      zh: "原以為在 1% 稀薄大氣飛五趟就謝幕，結果火星直升機硬是飛滿了七十二次",
      en: "Built for Five Risky Flights in Thin Mars Air, It Flew Seventy-Two"
    },
    story: {
      zh: "在氣壓不到地球百分之一的火星空氣裡，「機智號」原本只是計畫 30 天飛五次的實驗品；然而這具輕盈旋翼機存活將近三年並完成 72 趟飛行，直到旋翼損傷才光榮退役，寫下地外動力飛行史。",
      en: "Designed as a 30-day, five-flight gamble inside Martian air less than 1% as dense as Earth's, NASA's Ingenuity helicopter survived nearly three years and logged 72 flights before rotor damage ended the first powered flights on another world."
    },
    source: {
      zh: "2021–2024 · NASA 機智號 · Jezero Crater, Mars",
      en: "2021–2024 · NASA Ingenuity · Jezero Crater, Mars"
    },
    query: "NASA Ingenuity Mars helicopter 72 flights 2021 2024"
  },
  {
    id: "parker-solar-probe-corona",
    year: "2021",
    tag: "cosmos",
    title: {
      zh: "衝進距太陽表面 1,300 萬公里的電漿大氣，人類太空船首度「觸碰」太陽",
      en: "Crossing the Magnetic Boundary to Fly Inside the Sun's Corona"
    },
    story: {
      zh: "2021 年 4 月，帕克太陽探測器在第八次掠日期間跨過阿爾文臨界表面（約 18.8 倍太陽半徑），成為史上首艘實際進入日冕內部直接採樣磁場與太陽風電漿的人造飛行器。",
      en: "On April 28, 2021, NASA's Parker Solar Probe crossed the Alfvén critical surface roughly 13 million km (18.8 solar radii) above the photosphere—becoming the first spacecraft to fly inside the Sun's magnetic corona."
    },
    source: {
      zh: "2021 · NASA 帕克太陽探測器 · JHU APL",
      en: "2021 · NASA Parker Solar Probe · JHU APL"
    },
    query: "Parker Solar Probe April 28 2021 Alfven critical surface corona 13 million km"
  },
  {
    id: "dart-dimorphos-deflection",
    year: "2022",
    tag: "cosmos",
    title: {
      zh: "以每秒 6.1 公里直撞小行星衛星，反沖碎石讓它一口氣提早了 33 分鐘",
      en: "Ramming an Asteroid Moonlet Shaved 33 Minutes Off Its Orbit"
    },
    story: {
      zh: "人類首次行星防禦實測 DART 於 2022 年刻意撞擊小行星衛星迪莫弗斯，原本預期最多僅縮短數分鐘，結果炸飛的龐大碎石流宛如額外火箭推力，直接將軌道週期大幅縮短約 33 分鐘。",
      en: "Slamming intentionally into asteroid moonlet Dimorphos at roughly 6.1 km/s in 2022, NASA's DART shortened its orbit by 33 minutes—far exceeding simple momentum math thanks to recoil from tons of ejected boulders and dust."
    },
    source: {
      zh: "2022 · NASA DART 任務 · Dimorphos / JHU APL",
      en: "2022 · NASA DART mission · Dimorphos / JHU APL"
    },
    query: "NASA DART Dimorphos 2022 33 minutes 6.1 km/s ejecta planetary defense"
  },
  {
    id: "osiris-rex-bennu-rubble",
    year: "2023",
    tag: "cosmos",
    title: {
      zh: "以為是堅硬礫石地，結果採樣臂像插進塑膠球池一樣裝滿 121.6 克古老碎屑",
      en: "Asteroid Bennu Swallowed the Sampler Arm Like a Ball Pit"
    },
    story: {
      zh: "歐西里斯號 2020 年輕觸小行星貝努時，原預期只彈起幾顆砂礫，未料鬆散的碎石堆竟讓採樣臂幾乎無阻力沉入半公尺並塞到蓋子關不上；最終在 2023 年空投回猶他沙漠的樣本高達 121.6 克，創人類小行星採樣紀錄。",
      en: "Expecting packed gravel, OSIRIS-REx sank effortlessly into asteroid Bennu's loose rubble pile like a ball pit—overfilling its sampler lid. Returning 121.6 grams to Utah in 2023, it more than doubled NASA's mission goal."
    },
    source: {
      zh: "2023 · NASA 歐西里斯號 · Asteroid Bennu / Utah",
      en: "2023 · NASA OSIRIS-REx · Asteroid Bennu / Utah"
    },
    query: "OSIRIS-REx Bennu 2023 121.6 grams ball pit rubble pile Utah"
  },
  {
    id: "archimedes-floating-bodies",
    year: "c. 250 BCE",
    tag: "physics",
    title: {
      zh: "泡進水裡的身體少了重量，寫下史上首部流體靜力學",
      en: "The Upward Push of Displaced Water"
    },
    story: {
      zh: "「裸身奔街喊尤里卡」的王冠逸事晚了兩百年才見於羅馬著作，但阿基米德確實在《論浮體》中以嚴謹幾何證明：浸入液體的物體承受的向上浮力，恰好等於它排開液體的重量。",
      en: "Though the naked-run golden crown legend appeared two centuries later in Roman writing, Archimedes rigorously proved in On Floating Bodies that a submerged object feels an upward force equal to the weight of the fluid it displaces."
    },
    source: {
      zh: "約公元前 250 年 · 敘拉古 · 阿基米德《論浮體》",
      en: "c. 250 BCE · Syracuse · Archimedes, On Floating Bodies"
    },
    query: "Archimedes On Floating Bodies 250 BCE buoyancy principle Vitruvius crown"
  },
  {
    id: "galileo-inclined-plane",
    year: "1604",
    tag: "physics",
    title: {
      zh: "用緩坡把自由落體「放慢」，才聽見時間平方的節拍",
      en: "Slowing Gravity Down on a Grooved Ramp"
    },
    story: {
      zh: "自由落體快到當時任何鐘錶都抓不住，伽利略改讓青銅球滾下挖槽木坡以稀釋重力，並藉水鐘與節拍比對，確認滾動距離與時間平方成正比，替近代運動學鋪出第一條量化軌道。",
      en: "Because free fall happened far too fast for early clocks, Galileo rolled bronze balls down a gently sloped, grooved plank to dilute gravity and showed that distance grows with the square of elapsed time."
    },
    source: {
      zh: "1604 年 · 帕多瓦 · 伽利略手稿與《兩門新科學》（1638）",
      en: "1604 · Padua · Galileo Galilei, MS 72 & Two New Sciences (1638)"
    },
    query: "Galileo inclined plane 1604 MS 72 distance time squared water clock"
  },
  {
    id: "torricelli-barometer-vacuum",
    year: "1644",
    tag: "physics",
    title: {
      zh: "倒插水銀管頂端那段空白，原來是大氣壓著的重量",
      en: "Living at the Bottom of an Ocean of Air"
    },
    story: {
      zh: "佛羅倫斯的托里拆利將注滿水銀的玻璃管倒置於水銀槽，柱面停在約七十六公分處，上方留下持續的真空。他在信中寫破「自然厭惡真空」的舊教條：我們其實住在空氣海洋的底部。",
      en: "Evangelista Torricelli inverted a mercury-filled glass tube into a basin and watched the column halt near 76 centimeters beneath an empty gap. In a 1644 letter he argued that the weight of an ocean of air—not nature's horror of a vacuum—held the metal aloft."
    },
    source: {
      zh: "1644 年 · 佛羅倫斯 · 托里拆利致里奇書信",
      en: "1644 · Florence · Evangelista Torricelli letter to Michelangelo Ricci"
    },
    query: "Torricelli 1644 mercury barometer vacuum letter Michelangelo Ricci"
  },
  {
    id: "pascal-puy-de-dome",
    year: "1648",
    tag: "physics",
    title: {
      zh: "把水銀氣壓計抬上山頂，柱面當場縮短八公分",
      en: "Carrying a Barometer Up a Volcano"
    },
    story: {
      zh: "為了一槌定音證明空氣有重量，帕斯卡請姊夫佩里埃帶著托里拆利水銀管登上多姆山。海拔越升，水銀柱穩穩下降約八公分，山下留守的對照管卻紋絲不動，無形大氣從此有了刻度。",
      en: "To prove air has weight, Blaise Pascal asked his brother-in-law Florin Périer to hike a mercury barometer up Puy de Dôme while leaving an identical control tube in town. At the summit the column stood roughly 8 centimeters lower, turning the invisible sky measurable."
    },
    source: {
      zh: "1648 年 · 法國奧弗涅多姆山 · 帕斯卡與佩里埃",
      en: "1648 · Puy de Dôme, France · Blaise Pascal & Florin Périer"
    },
    query: "Blaise Pascal Florin Perier 1648 Puy de Dome barometer experiment"
  },
  {
    id: "magdeburg-hemispheres-trial",
    year: "1654",
    tag: "physics",
    title: {
      zh: "抽空空氣的兩片銅半球，連十六匹馬都拉不開",
      en: "Two Hollow Hemispheres Horses Could Not Part"
    },
    story: {
      zh: "馬德堡市長蓋里克在雷根斯堡帝國議會前，將直徑約五十公分的兩片銅半球密合並抽成真空。左右各套馬匹全力拉扯依然緊扣，但只要擰開氣閥放回空氣，半球便輕易滑開。",
      en: "Before the Imperial Diet in Regensburg, Otto von Guericke joined two copper hemispheres about 50 centimeters wide and pumped out the air inside. Teams of horses pulling in opposite directions could not separate them—until a valve let ordinary air back in."
    },
    source: {
      zh: "1654 年 · 雷根斯堡 · 奧托·馮·蓋里克",
      en: "1654 · Regensburg · Otto von Guericke"
    },
    query: "Otto von Guericke 1654 Magdeburg hemispheres Regensburg vacuum pump"
  },
  {
    id: "boyle-j-tube-law",
    year: "1662",
    tag: "physics",
    title: {
      zh: "把空氣關進 J 形玻璃管，越擠壓它越乖乖等比例反彈",
      en: "Trapping the Spring of Air in a J-Shaped Tube"
    },
    story: {
      zh: "面對批評者否認空氣具彈性，波以耳在虎克協助下把水銀逐段倒入 J 形長玻璃管壓縮封閉空氣。定溫下壓力每加倍，空氣體積就恰好減半，「空氣彈簧」成了物理史最早的定量氣體定律之一。",
      en: "Challenged by critics who doubted air was elastic, Robert Boyle—with apparatus built by Robert Hooke—poured mercury into a J-shaped glass tube to squeeze a trapped air pocket. Doubling the pressure halved its volume, quantifying the spring of air."
    },
    source: {
      zh: "1662 年 · 牛津 · 羅伯特·波以耳與羅伯特·虎克",
      en: "1662 · Oxford · Robert Boyle & Robert Hooke"
    },
    query: "Robert Boyle 1662 J-tube law spring of air Hooke Linus"
  },
  {
    id: "hooke-spring-elasticity",
    year: "1676",
    tag: "physics",
    title: {
      zh: "先用拉丁字謎藏起來的彈簧定律：拉伸多少，就回拉多少",
      en: "An Elasticity Law Hidden Inside a Latin Anagram"
    },
    story: {
      zh: "深怕點子被同行搶走，虎克在 1676 年的書籍附註只留下一串看似亂碼的字母「ceiiinosssttuv」。兩年後他才揭曉謎底為拉丁文「ut tensio, sic vis」：形變越大，恢復力就成正比越大。",
      en: "To claim priority without revealing his formula, Robert Hooke tucked the cryptic string 'ceiiinosssttuv' at the end of a 1676 booklet. Two years later he decoded the anagram into 'ut tensio, sic vis': as the extension, so the force."
    },
    source: {
      zh: "1676 年 · 倫敦 · 羅伯特·虎克《日晷儀說明》附錄",
      en: "1676 · London · Robert Hooke, A Description of Helioscopes"
    },
    query: "Robert Hooke 1676 anagram ceiiinosssttuv ut tensio sic vis 1678"
  },
  {
    id: "newton-principia-halley-visit",
    year: "1684",
    tag: "physics",
    title: {
      zh: "一句「我好像把證明弄丟了」，催生出《自然哲學的數學原理》",
      en: "A Cambridge Visit That Uncovered a Mislaid Proof"
    },
    story: {
      zh: "摒除蘋果砸頭的後世穿鑿，真正點燃《原理》的火種是 1684 年 8 月哈雷的劍橋拜訪。哈雷問平方反比引力會走出何種軌道，牛頓脫口答「橢圓」並稱早年算過卻遺失手稿；幾個月後他寄出劃時代長論文。",
      en: "Far more concrete than the apple anecdote, Edmond Halley visited Cambridge in August 1684 to ask what curve an inverse-square force produces. Newton replied 'an ellipsis,' said he had mislaid the proof, and spent the next years turning his rework into the Principia."
    },
    source: {
      zh: "1684 年 · 劍橋 · 哈雷與牛頓（《自然哲學的數學原理》前身）",
      en: "1684 · Cambridge · Edmond Halley & Isaac Newton"
    },
    query: "Edmond Halley August 1684 Newton Cambridge ellipse De motu Principia"
  },
  {
    id: "bernoulli-hydrodynamica-flow",
    year: "1738",
    tag: "physics",
    title: {
      zh: "細管裡衝得越快的水流，對管壁推得反而越輕",
      en: "Where Water Races Faster, It Presses Lighter"
    },
    story: {
      zh: "丹尼爾·白努利在《流體力學》中追索管線截面積變化與流體動能的交換，揭示流速加快時內壓隨之降低的反直覺規律，日後也成為機翼升力分析與血管血流測量的理論起點。",
      en: "In Hydrodynamica, Daniel Bernoulli tracked energy exchange along narrowing pipes and showed that moving fluids drop in pressure where they speed up—a counterintuitive link later refined by Euler into a cornerstone of flight and hemodynamics."
    },
    source: {
      zh: "1738 年 · 史特拉斯堡 · 丹尼爾·白努利《流體力學》",
      en: "1738 · Strasbourg · Daniel Bernoulli, Hydrodynamica"
    },
    query: "Daniel Bernoulli 1738 Hydrodynamica fluid pressure velocity"
  },
  {
    id: "chladni-sand-resonance",
    year: "1787",
    tag: "physics",
    title: {
      zh: "小提琴弓劃過撒沙的黃銅板，看不見的聲波自己畫出幾何圖騰",
      en: "A Violin Bow Made Sound Waves Draw in Sand"
    },
    story: {
      zh: "業餘樂手兼物理學家克拉德尼把細沙撒在黃銅板上，用小提琴弓輕拉邊緣，沙粒瞬間逃離劇烈振動區，靜靜排成節線花紋。不同音高切換出截然不同的對稱紋理，讓聲學駐波第一次可供肉眼直讀。",
      en: "Ernst Chladni dusted thin brass plates with fine sand and drew a violin bow along their rims. As the metal rang, sand bounced away from vibrating zones and settled along silent nodal lines, rendering invisible standing waves sharply visible."
    },
    source: {
      zh: "1787 年 · 萊比錫 · 恩斯特·克拉德尼",
      en: "1787 · Leipzig · Ernst Chladni, Entdeckungen über die Theorie des Klanges"
    },
    query: "Ernst Chladni 1787 brass plate sand acoustic nodal patterns violin bow"
  },
  {
    id: "cavendish-weighing-earth",
    year: "1798",
    tag: "physics",
    title: {
      zh: "關在木屋裡靠望遠鏡偷看兩顆鉛球，替整顆地球秤出密度",
      en: "Weighing the Planet With Four Lead Spheres"
    },
    story: {
      zh: "怕自己體溫與氣流吹歪細絲，卡文迪許把扭秤和重達一百多公斤的鉛球鎖進獨立暗屋，自己躲在屋外隔窗用望遠鏡讀數。微小扭角測出地球平均密度約每立方公分 5.448 公克，與現代值誤差不到百分之一。",
      en: "To shield a delicate torsion wire from air currents and body heat, Henry Cavendish locked heavy lead spheres inside a shed and read their faint gravitational pull through telescopes outside. He deduced Earth's mean density near 5.448 g/cm³—within roughly 1 percent of today's value."
    },
    source: {
      zh: "1798 年 · 倫敦克拉珀姆 · 亨利·卡文迪許",
      en: "1798 · Clapham, London · Henry Cavendish, Phil. Trans."
    },
    query: "Henry Cavendish 1798 torsion balance lead spheres Earth density"
  },
  {
    id: "soliton-canal-horseback",
    year: "1834",
    tag: "physics",
    title: {
      zh: "駁船急停激起一團孤獨水包，他策馬追了三公里才看著它消散",
      en: "Chasing a Solitary Wave on Horseback Along a Canal"
    },
    story: {
      zh: "工程師羅素在蘇格蘭運河旁看見拖船急停，船頭竟脫離出一道圓潤光滑、不變形也不散開的單一水丘。他立刻騎馬沿河岸小徑狂追兩英里，首度記錄了日後橫跨光纖通訊與流體力學的「孤立子」。",
      en: "When a towed canal barge stopped abruptly near Edinburgh, John Scott Russell watched a single smooth heap of water detach and glide forward without losing shape. He chased it on horseback for nearly two miles, recording history's first recognized soliton."
    },
    source: {
      zh: "1834 年 · 蘇格蘭聯合運河 · 約翰·史考特·羅素",
      en: "1834 · Union Canal, Scotland · John Scott Russell"
    },
    query: "John Scott Russell 1834 Union Canal solitary wave soliton horseback"
  },
  {
    id: "stokes-viscous-drag",
    year: "1851",
    tag: "physics",
    title: {
      zh: "算出小球滑過濃稠液體的阻力，解開雲朵為何久久不肯落地",
      en: "The Slow-Motion Drag Formula That Keeps Clouds Aloft"
    },
    story: {
      zh: "為修正空氣對精密擺鐘的微小干擾，史托克斯推導出低速球體在黏滯流體中承受的線性阻力公式。這組簡潔關係隨後既能估算霧滴如何在天空懸浮，也幫密立根量出單顆電子的電荷。",
      en: "Working to correct delicate pendulum timing for air resistance, George Gabriel Stokes solved the viscous drag on a slow-moving sphere. The compact formula explained why microscopic cloud droplets sink scarcely at all—and later helped measure the electron's charge."
    },
    source: {
      zh: "1851 年 · 劍橋 · 喬治·加布里埃爾·史托克斯",
      en: "1851 · Cambridge · George Gabriel Stokes"
    },
    query: "George Gabriel Stokes 1851 viscous drag sphere pendulum clouds"
  },
  {
    id: "reynolds-dye-turbulence",
    year: "1883",
    tag: "physics",
    title: {
      zh: "透明水管裡那條筆直藍墨線，過了門檻瞬間炸成漩渦",
      en: "The Blue Ink Thread That Snapped Into Chaos"
    },
    story: {
      zh: "雷諾在曼徹斯特的玻璃水管中央注入細細墨線，原本平滑的絲帶一旦流速突破特定無因次比例，立刻捲曲翻湧成紊流。這個臨界數值至今仍是設計管路、潛艇與飛機翼型的共同語言。",
      en: "Injecting a fine ribbon of colored dye into clear water pipes in Manchester, Osborne Reynolds watched a calm straight streak suddenly unravel into rolling eddies once flow crossed a critical dimensionless ratio—the Reynolds number still used in modern engineering."
    },
    source: {
      zh: "1883 年 · 曼徹斯特歐文斯學院 · 奧斯本·雷諾",
      en: "1883 · Owens College, Manchester · Osborne Reynolds"
    },
    query: "Osborne Reynolds 1883 dye pipe experiment laminar turbulent transition"
  },
  {
    id: "mach-bullet-shockwave",
    year: "1887",
    tag: "physics",
    title: {
      zh: "用電火花在暗室偷拍飛行子彈，首度看見貼著彈頭的 V 形音爆錐",
      en: "Spark Photography Caught a Bullet Outrunning Sound"
    },
    story: {
      zh: "恩斯特·馬赫結合紋影光學與超短電火花閃光，拍下步槍子彈劃過空氣的瞬間密度變化。壓縮氣體在彈頭前方擠出清晰銳利的錐形波前，把「音爆」從耳朵的震撼變為可量測的夾角幾何。",
      en: "Pairing schlieren optics with a brief electric spark flash, Ernst Mach photographed a speeding rifle bullet compressing the air ahead of it into a razor-sharp V-shaped shock cone. The image turned acoustic booms into exact measurable geometry."
    },
    source: {
      zh: "1887 年 · 布拉格 · 恩斯特·馬赫與彼得·薩爾徹",
      en: "1887 · Prague · Ernst Mach & Peter Salcher"
    },
    query: "Ernst Mach Peter Salcher 1887 schlieren bullet shock wave photograph"
  },
  {
    id: "noether-symmetry-conservation",
    year: "1918",
    tag: "physics",
    title: {
      zh: "拿不到正式教職的她，證出物理學最深邃的對稱守恆定理",
      en: "A Theorem Linking Every Symmetry to a Conservation Law"
    },
    story: {
      zh: "因女性身分無法在哥廷根獲得正式教職，艾米·諾特在為廣義相對論釐清能量謎團時，證明自然界每一種連續對稱性都對應一條守恆律：時間不變生出能量守恆，空間不變生出動量守恆，成為現代物理的總鋼樑。",
      en: "Denied a regular professorship in Göttingen because she was a woman, Emmy Noether solved an energy puzzle in general relativity by proving that every continuous symmetry implies a conservation law—anchoring energy, momentum, and modern particle physics alike."
    },
    source: {
      zh: "1918 年 · 哥廷根 · 艾米·諾特《不變變分問題》",
      en: "1918 · Göttingen · Emmy Noether, Invariante Variationsprobleme"
    },
    query: "Emmy Noether 1918 theorem symmetry conservation laws Gottingen"
  },
  {
    id: "tacoma-bridge-flutter",
    year: "1940",
    tag: "physics",
    title: {
      zh: "吹垮塔科馬海峽大橋的並不是教科書愛說的簡單共振",
      en: "The Bridge Collapse That Corrected Simple Resonance Myths"
    },
    story: {
      zh: "這座吊橋在穩定時速約六十八公里的風勢下劇烈扭轉墜海，舊課本常簡化為「週期風力共振」。後續空氣動力學分析澄清主因其實是「氣動彈性顫振」：橋身與風場耦合形成負阻尼，自己不斷吞進能量放大扭擺。",
      en: "Dramatic film of the Tacoma Narrows Bridge twisting apart in a steady 42 mph wind long served as a textbook tale of simple forced resonance. Later aerodynamic studies clarified the real culprit was self-excited aeroelastic flutter, where twisting steel fed back with wind to pump in energy."
    },
    source: {
      zh: "1940 年 · 美國華盛頓州 · 塔科馬海峽大橋事故調查",
      en: "1940 · Washington State · Tacoma Narrows Bridge investigation"
    },
    query: "Tacoma Narrows Bridge 1940 aeroelastic flutter resonance misconception"
  },
  {
    id: "snell-unpublished-refraction",
    year: "1621",
    tag: "physics",
    title: {
      zh: "生前沒有發表的折射正弦律，差點只留下後人名字",
      en: "A Law of Bending Light Left Unpublished in a Desk"
    },
    story: {
      zh: "荷蘭數學家司乃耳於萊頓透過精細測量找出了光線斜射入水的正弦比值恆定規律，卻在離世前始終未曾付印。十六年後笛卡兒獨立發表相同數學式，史冊直到數十載後核對遺稿才補回司乃耳的名字。",
      en: "In Leiden, Willebrord Snellius discovered that the sines of incident and refracted angles stay in a fixed ratio whenever light crosses into water, yet died without publishing his notes. René Descartes published the law independently in 1637 before Snell's manuscript resurfaced."
    },
    source: {
      zh: "1621 年 · 荷蘭萊頓 · 威理博·司乃耳（手稿未刊）",
      en: "1621 · Leiden · Willebrord Snellius (unpublished manuscript)"
    },
    query: "Willebrord Snellius 1621 law of refraction unpublished manuscript Descartes"
  },
  {
    id: "newton-crucial-prism",
    year: "1666",
    tag: "physics",
    title: {
      zh: "第二塊稜鏡再怎麼折也分不開紅光，證明彩虹早已住在白光裡",
      en: "A Second Prism Proved Color Was Already in White Light"
    },
    story: {
      zh: "躲避鼠疫回到鄉下的牛頓在木窗板上鑿開小孔，讓日光通過三稜鏡散開，接著只挑出一束紅光再穿過第二塊稜鏡。紅光既不再變色也不再展開，否定了當時「玻璃染髒白光」的主流說法。",
      en: "Shutting light through a tiny shutter hole, Isaac Newton split sunlight with one prism, isolated a single red beam, and sent it through a second prism. Because the red beam refused to change color or spread further, Newton concluded prisms separate colors rather than paint them."
    },
    source: {
      zh: "1666 年 · 伍爾索普／劍橋 · 艾薩克·牛頓（1672 年發表）",
      en: "1666 · Woolsthorpe / Cambridge · Isaac Newton, Phil. Trans. (1672)"
    },
    query: "Isaac Newton 1666 experimentum crucis two prisms white light spectrum 1672"
  },
  {
    id: "iceland-spar-double-image",
    year: "1669",
    tag: "physics",
    title: {
      zh: "冰島帶回來的透明方解石，硬是把紙上每個字都拆成雙影",
      en: "A Clear Crystal From Iceland That Doubled Every Word"
    },
    story: {
      zh: "丹麥醫師巴托林把航海帶回的冰島方解石壓在書頁上，發現每個字都分裂成兩個清楚影像，旋轉晶體時其中一個還會繞著另一個打轉。這場「雙折射」驚奇揭開了光波偏振與晶體光學的第一道缺口。",
      en: "Placing a clear slab of Icelandic calcite over printed text, Rasmus Bartholin saw two crisp copies of every letter—and rotating the stone sent one image circling the other. Double refraction opened the first window onto optical polarization."
    },
    source: {
      zh: "1669 年 · 哥本哈根 · 拉斯穆斯·巴托林",
      en: "1669 · Copenhagen · Rasmus Bartholin"
    },
    query: "Rasmus Bartholin 1669 Iceland spar calcite double refraction birefringence"
  },
  {
    id: "huygens-wavelet-principle",
    year: "1690",
    tag: "physics",
    title: {
      zh: "把光想像成層層推擠的小漣漪，就連雙折射也能用幾何圓規畫出來",
      en: "Light as Tiny Ripples That Reconstruct Every Wavefront"
    },
    story: {
      zh: "與牛頓的微粒說針鋒相對，惠更斯在《光論》提出波前每一點都會發出新的球面次級子波，包絡面就是下一刻的光波所在。這套看似簡樸的幾何作圖法不僅推導出折射律，還成功解釋冰島方解石的雙影角度。",
      en: "Drafting his wave theory against Newton's particle view, Christiaan Huygens proposed in Traité de la Lumière that every point on a wavefront seeds tiny secondary wavelets whose outer envelope forms the new front—even reproducing Iceland spar's odd double refraction."
    },
    source: {
      zh: "1690 年 · 荷蘭萊頓 · 克里斯蒂安·惠更斯《光論》（1678 年初稿）",
      en: "1690 · Leiden · Christiaan Huygens, Traité de la Lumière (drafted 1678)"
    },
    query: "Christiaan Huygens 1690 Traite de la Lumiere secondary wavelets principle"
  },
  {
    id: "young-double-slit",
    year: "1801",
    tag: "physics",
    title: {
      zh: "一張薄卡片切開一束細日光，明暗條紋當場推翻純微粒光學",
      en: "A Thin Slip of Card Turned Sunlight Into Stripes"
    },
    story: {
      zh: "醫學博士湯瑪斯·楊將細窄日光投向厚紙卡片邊緣，觀察兩側繞射交會處浮現出明暗相間的條紋。如果光只是互相獨立的顆粒，陰影中央絕不會亮起彩帶——波的干涉讓光學史調轉了方向。",
      en: "Splitting a narrow sunbeam with a thin slip of card, Thomas Young saw alternating bright and dark bands appear where the separated rays overlapped. Independent particles could never add up to darkness, reviving the wave picture of light."
    },
    source: {
      zh: "1801 年 · 倫敦皇家學會 · 湯瑪斯·楊",
      en: "1801 · Royal Society, London · Thomas Young"
    },
    query: "Thomas Young 1801 interference card sunlight bright dark fringes"
  },
  {
    id: "malus-window-polarization",
    year: "1808",
    tag: "physics",
    title: {
      zh: "拿方解石對著盧森堡宮晚霞一轉，窗上反光竟然憑空消失一半",
      en: "Sunset Off Palace Windows Revealed Polarized Light"
    },
    story: {
      zh: "法國軍官馬呂斯在巴黎寓所隨手舉起冰島方解石，遙望夕陽照在盧森堡宮玻璃窗上的反光。他輕轉晶體，本來一分為二的窗影竟有一幅悄然熄滅，意外證明普通反射本身就會「偏振」光波。",
      en: "Holding a calcite crystal toward sunset glinting off the windows of Paris's Luxembourg Palace, Étienne-Louis Malus turned the stone and watched one of the two bright reflections vanish. Glare off ordinary glass, he realized, was polarized."
    },
    source: {
      zh: "1808 年 · 巴黎 · 艾蒂安-路易·馬呂斯",
      en: "1808 · Paris · Étienne-Louis Malus"
    },
    query: "Etienne-Louis Malus 1808 Luxembourg Palace sunset polarization calcite"
  },
  {
    id: "arago-spot-backfire",
    year: "1818",
    tag: "physics",
    title: {
      zh: "想用荒謬推論反殺波動說，結果實驗室真的在影子正中央亮起白點",
      en: "A Critic's Knockout Proof Backfired Into a Bright Spot"
    },
    story: {
      zh: "審查委員會裡的帕松不相信菲涅爾的光波動理論，拿他的積分算出荒誕推論：圓盤陰影的正中央應該亮著一個小光點。委員長阿拉戈乾脆進實驗室架起銅盤照下去，那個白點竟清清楚楚亮在那裡。",
      en: "Skeptical of Augustin-Jean Fresnel's wave math, Siméon Denis Poisson tried to refute it by proving a round disk's shadow ought to harbor a bright dot dead center. Commission chair François Arago ran the test—and found the absurd bright spot shining right where the math demanded."
    },
    source: {
      zh: "1818 年 · 巴黎法蘭西科學院 · 菲涅爾、帕松與阿拉戈",
      en: "1818 · French Academy of Sciences, Paris · Fresnel, Poisson & Arago"
    },
    query: "Poisson Arago spot 1818 Fresnel diffraction bright center shadow"
  },
  {
    id: "fizeau-cogwheel-lightspeed",
    year: "1849",
    tag: "physics",
    title: {
      zh: "在巴黎郊外架起七百二十齒旋轉齒輪，第一次於地球表面量到光速",
      en: "Timing Light Across Paris Rooftops With a Spinning Gear"
    },
    story: {
      zh: "過去只能借遙遠木衛食估算光速，菲佐改把光束射向八點六公里外的蒙馬特高地鏡面，途中穿過一枚高速旋轉齒輪。當轉速恰好讓回程光被下一齒擋住時，他算出約每秒三十一萬五千公里，宣告地表光速實測誕生。",
      en: "Sending a beam 8.6 kilometers between Suresnes and Montmartre through a 720-tooth spinning cogwheel, Armand Fizeau sped the wheel until returning flashes disappeared behind the next tooth. His estimate (~315,000 km/s) gave physics its first Earth-bound measurement of light speed."
    },
    source: {
      zh: "1849 年 · 巴黎 · 阿爾芒·菲佐",
      en: "1849 · Paris · Armand Fizeau"
    },
    query: "Armand Fizeau 1849 toothed wheel Montmartre speed of light"
  },
  {
    id: "kirchhoff-bunsen-spectroscopy",
    year: "1859",
    tag: "physics",
    title: {
      zh: "把本生燈的黃色焰光對準太陽光黑線，兩邊嚴絲合縫疊在一起",
      en: "A Burner Flame Matched the Sun's Dark Stripes"
    },
    story: {
      zh: "海德堡的克希荷夫與本生讓熾熱鈉鹽的明亮雙黃線穿過夫朗和斐光譜儀，驚覺它們恰好落進太陽光譜最顯眼的暗縫裡。這道對齊揭破了元素吸收與發射光譜的對應規則，讓化學分析一口氣跨出地球。",
      en: "In Heidelberg, Gustav Kirchhoff and Robert Bunsen compared glowing sodium vapor with sunlight and saw its bright yellow lines lock squarely onto Fraunhofer's dark D-lines. Pairing emission with absorption turned ordinary prism light into long-range chemistry."
    },
    source: {
      zh: "1859 年 · 海德堡 · 古斯塔夫·克希荷夫與羅伯特·本生",
      en: "1859 · Heidelberg · Gustav Kirchhoff & Robert Bunsen"
    },
    query: "Kirchhoff Bunsen 1859 sodium D-lines Fraunhofer spectroscopy Heidelberg"
  },
  {
    id: "rayleigh-blue-sky",
    year: "1871",
    tag: "physics",
    title: {
      zh: "短波藍光被散射的力道遠勝紅光，替晴空與晚霞寫下同一個答案",
      en: "Why One Fourth-Power Law Paints Skies Blue and Sunsets Red"
    },
    story: {
      zh: "瑞利爵士推導微粒散射強度與波長四次方成反比，意味著藍紫光在大氣中被往四面八方撥開的機率遠高於紅光。他起初懷疑懸浮塵埃為主因，晚年再確認光是空氣分子本身就足以染藍整片穹頂。",
      en: "Lord Rayleigh derived that scattering by tiny particles rises inversely as the fourth power of wavelength, flinging short blue waves sideways far more strongly than red. Later he confirmed that air molecules themselves—not just dust—turn midday skies blue and low sunlight fiery red."
    },
    source: {
      zh: "1871 年 · 劍橋 · 約翰·威廉·斯特拉特（瑞利爵士）",
      en: "1871 · Cambridge · John William Strutt (Lord Rayleigh)"
    },
    query: "Lord Rayleigh 1871 sky blue scattering wavelength fourth power 1899"
  },
  {
    id: "balmer-teacher-formula",
    year: "1885",
    tag: "physics",
    title: {
      zh: "六十歲中學老師盯著四條氫原子光譜數字，拼出一道簡潔分數密碼",
      en: "A Sixty-Year-Old Teacher Cracked Hydrogen's Color Code"
    },
    story: {
      zh: "巴塞爾女校數學老師巴爾末毫無實驗室資源，只憑朋友給的四個氫可見光譜波長反覆試算，竟找出一套整數平方比例式。連他自己都沒料到，這行像數字遊戲的公式會變成日後量子原子模型的試金石。",
      en: "Working purely from four measured hydrogen wavelengths handed to him by a colleague, 60-year-old Basel schoolteacher Johann Jakob Balmer spotted a startlingly simple fraction of squared integers. Though he couldn't explain why it held, his formula became the launchpad for quantum atoms."
    },
    source: {
      zh: "1885 年 · 瑞士巴塞爾 · 約翰·雅各布·巴爾末",
      en: "1885 · Basel · Johann Jakob Balmer"
    },
    query: "Johann Jakob Balmer 1885 Basel hydrogen spectral lines formula"
  },
  {
    id: "michelson-morley-ether",
    year: "1887",
    tag: "physics",
    title: {
      zh: "浮在水銀池上的厚重石板等著測出乙太風，卻帶回史上最著名的零結果",
      en: "Waiting for an Ether Wind That Refused to Blow"
    },
    story: {
      zh: "邁克生與莫利把精密干涉儀鎖在浮於水銀槽的砂岩板上，想抓出地球穿梭「光乙太」迎面吹來的微弱速度差。重複旋轉觀測後條紋位移幾乎歸零，這場「失敗」替二十世紀拋棄絕對靜止空間掃平道路。",
      en: "Floating a heavy sandstone optical table on liquid mercury in Cleveland, Albert Michelson and Edward Morley looked for a slight shift in interference fringes caused by Earth rushing through the 'luminiferous ether.' Their stubborn null result helped clear the stage for relativity."
    },
    source: {
      zh: "1887 年 · 克里夫蘭 · 阿爾伯特·邁克生與愛德華·莫利",
      en: "1887 · Cleveland · Albert A. Michelson & Edward W. Morley"
    },
    query: "Michelson Morley 1887 Cleveland mercury bath interferometer ether null"
  },
  {
    id: "zeeman-spectral-splitting",
    year: "1896",
    tag: "physics",
    title: {
      zh: "把火焰塞進強磁極之間，銳利光譜線竟自己分裂成多條",
      en: "A Magnet Caught Light Frequencies Splitting Inside a Flame"
    },
    story: {
      zh: "荷蘭物理學家塞曼刻意冒著違反導師建議的風險，把鈉火焰放進強力磁鐵間，竟見原本乾淨的譜線明顯增寬並分裂。勞倫茲隨即用振盪帶電微粒的理論算出其荷質比，趕在電子被單獨捕捉前先行洩露它的存在。",
      en: "Defying cautious advice, Pieter Zeeman slid a glowing sodium flame between strong electromagnet poles in Leiden and saw sharp spectral lines broaden and split. Hendrik Lorentz's electron math explained the shift immediately, hinting at subatomic charge before Thomson isolated the electron."
    },
    source: {
      zh: "1896 年 · 荷蘭萊頓 · 彼得·塞曼與亨德里克·勞倫茲",
      en: "1896 · Leiden · Pieter Zeeman & Hendrik Lorentz"
    },
    query: "Pieter Zeeman 1896 Leiden sodium flame magnetic splitting Lorentz"
  },
  {
    id: "laue-copper-sulfate-spots",
    year: "1912",
    tag: "physics",
    title: {
      zh: "把 X 光射進硫酸銅晶體，黑底片上綻開對稱幾何點陣",
      en: "Shooting X-Rays Through a Crystal Left Geometric Blossoms"
    },
    story: {
      zh: "猜想 X 光波長剛好與原子間距相當，勞厄說服弗里德里希與克尼平讓光束穿過硫酸銅晶體。底片沖洗出來浮現出工整的對稱斑點圖案，一舉同時證實兩件事：X 光是電磁波，而晶體內部真如棋盤般整齊。",
      en: "Betting that X-rays had wavelengths comparable to atomic spacing, Max von Laue persuaded Walter Friedrich and Paul Knipping to aim a beam through copper sulfate crystals. The symmetric ring of dark dots proved both X-rays were waves and crystal atoms formed ordered lattices."
    },
    source: {
      zh: "1912 年 · 慕尼黑 · 馬克斯·馮·勞厄、弗里德里希與克尼平",
      en: "1912 · Munich · Max von Laue, Walter Friedrich & Paul Knipping"
    },
    query: "Max von Laue 1912 Friedrich Knipping copper sulfate X-ray diffraction"
  },
  {
    id: "bragg-crystal-planes",
    year: "1912",
    tag: "physics",
    title: {
      zh: "沿著康河散步的一記靈光，把複雜晶體繞射化成一行反射夾角公式",
      en: "A Riverside Walk Simplified Crystal Maps Into One Equation"
    },
    story: {
      zh: "讀完勞厄的實驗結果後，年僅二十二歲的小布拉格在劍橋康河邊散步時突然悟出：X 光點陣可視為光線從一排排平行原子層鏡面反射後相互干涉的結果。簡潔的布拉格定律從此打開解碼鹽粒與蛋白質結構的鑰匙。",
      en: "Strolling along the River Cam after reading Laue's plates, 22-year-old Lawrence Bragg realized diffraction spots could be pictured simply as reflections off stacked planes of atoms. Bragg's law turned daunting crystal photography into the key for decoding solids and biomolecules."
    },
    source: {
      zh: "1912 年 · 劍橋 · 威廉·勞倫斯·布拉格",
      en: "1912 · Cambridge · William Lawrence Bragg"
    },
    query: "William Lawrence Bragg 1912 Cambridge River Cam crystal planes equation"
  },
  {
    id: "compton-x-ray-billiards",
    year: "1923",
    tag: "physics",
    title: {
      zh: "撞完石墨彈回來的 X 光波長拉長了，表現得像顆有動量的撞球",
      en: "X-Rays Bouncing Off Graphite Played Atomic Billiards"
    },
    story: {
      zh: "依古典波動論，光線散射後頻率不應改變，康普頓卻量到撞過石墨電子的 X 光多出一股波長更長的成分。唯有把單顆光子當成帶著動量、會撞飛電子的撞球計算，這道角度位移才分毫不差地吻合。",
      en: "Classical waves should keep their wavelength when scattered, yet Arthur Compton saw X-rays bouncing off graphite emerge slightly stretched. Treating light as particle-like bullets carrying momentum that collided cleanly with electrons matched every scattering angle."
    },
    source: {
      zh: "1923 年 · 聖路易華盛頓大學 · 亞瑟·康普頓",
      en: "1923 · Washington University, St. Louis · Arthur H. Compton"
    },
    query: "Arthur Compton 1923 X-ray graphite scattering photon momentum"
  },
  {
    id: "raman-inelastic-light",
    year: "1928",
    tag: "physics",
    title: {
      zh: "搭船望見地中海不尋常的深藍，帶出辨識分子指紋的拉曼散射",
      en: "Wondering Why the Sea Glowed Blue Unlocked Molecular Fingerprints"
    },
    story: {
      zh: "1921 年航行地中海時，拉曼懷疑深藍海水絕非只倒映天空，決心追查液體散射光的細節。七年後他在加爾各答以單色濾光鏡捕捉到極微弱的「變色散射光」，證實光子會與分子振動交換能量。",
      en: "On a 1921 voyage across the Mediterranean, C. V. Raman doubted the sea's vivid blue merely mirrored the sky. Seven years of experiments in Calcutta caught faint frequency-shifted scattered light, proving photons swap tiny bits of energy with vibrating molecules."
    },
    source: {
      zh: "1928 年 · 印度加爾各答 · 錢德拉塞卡拉·拉曼與克里希南",
      en: "1928 · Calcutta · C. V. Raman & K. S. Krishnan"
    },
    query: "C. V. Raman 1928 Mediterranean blue sea inelastic scattering Calcutta"
  },
  {
    id: "gabor-holography-tennis",
    year: "1947",
    tag: "physics",
    title: {
      zh: "等網球場空出的片刻靈感，先於雷射誕生十三年寫下全像攝影術",
      en: "A Tennis-Court Insight Dreamed Up Holography Before Lasers"
    },
    story: {
      zh: "為改善電子顯微鏡的模糊像差，丹尼斯·蓋博於英國拉格比等候網球場的間隙想到：若能靠參考波把光波的強度與相位一同印上底片，就能完整立體重現物體。他替它取名「全像」，靜候雷射問世才大放異彩。",
      en: "Trying to sharpen blurry electron microscope images while waiting for a tennis court in Rugby, Dennis Gabor realized interference with a reference beam could record both a wave's brightness and phase. Coining 'holography,' he invented the idea thirteen years before the laser brought it to life."
    },
    source: {
      zh: "1947 年 · 英國拉格比 · 丹尼斯·蓋博",
      en: "1947 · Rugby, England · Dennis Gabor"
    },
    query: "Dennis Gabor 1947 holography tennis court electron microscope phase"
  },
  {
    id: "rumford-cannon-friction",
    year: "1798",
    tag: "physics",
    title: {
      zh: "鈍鑽頭鑽黃銅砲管竟把水燒滾，磨破了「熱素液體」的百年信仰",
      en: "A Dull Cannon Drill Boiled Water Without Running Out of Heat"
    },
    story: {
      zh: "督造慕尼黑兵工廠的倫福德伯爵注意到，用鈍鐵鑽切削黃銅砲管時竟能源源不絕把周邊冷水煮沸，彷彿熱量取之不盡。如果熱真是藏在金屬裡的有限流體，它早該用光——摩擦生熱敲響了熱質說的喪鐘。",
      en: "Supervising cannon boring in Munich, Count Rumford watched a deliberately blunt drill generate enough heat from brass to boil cold water indefinitely. No finite 'caloric fluid' hidden inside metal could flow out forever, pointing instead to heat as motion."
    },
    source: {
      zh: "1798 年 · 慕尼黑 · 倫福德伯爵（班傑明·湯普森）",
      en: "1798 · Munich · Benjamin Thompson (Count Rumford)"
    },
    query: "Count Rumford 1798 Munich cannon boring boiling water caloric theory"
  },
  {
    id: "carnot-engine-booklet",
    year: "1824",
    tag: "physics",
    title: {
      zh: "二十八歲軍官自費印行的小冊子，劃出任何熱機都跨越不了的效率天花板",
      en: "A Slim Self-Published Booklet Found Heat's Speed Limit"
    },
    story: {
      zh: "薩迪·卡諾在《論火的動力》中將蒸汽機抽象為高溫與低溫熱源間的理想循環，指出最大效率只取決於兩端溫差，無關燃料或機械設計。這本起初幾乎乏人問津的薄書，日後成了熱力學第二定律的起點。",
      en: "At twenty-eight, French engineer Sadi Carnot self-published a brief monograph imagining an idealized steam cycle moving heat from hot to cold. Showing maximum efficiency depends strictly on the temperature gap, his overlooked booklet laid the foundation for the second law of thermodynamics."
    },
    source: {
      zh: "1824 年 · 巴黎 · 薩迪·卡諾《論火的動力》",
      en: "1824 · Paris · Sadi Carnot, Reflections on the Motive Power of Fire"
    },
    query: "Sadi Carnot 1824 Reflections on the Motive Power of Fire efficiency"
  },
  {
    id: "joule-paddle-wheel",
    year: "1845",
    tag: "physics",
    title: {
      zh: "落下重錘轉動水桶裡的黃銅葉輪，算出每一分機械功都能換成等量熱",
      en: "Falling Weights Stirred Water to Price Heat in Work"
    },
    story: {
      zh: "釀酒商之子焦耳用重錘牽動浸在絕緣水桶裡的黃銅攪拌葉輪，在誤差不到千分之幾度的溫度計上反覆記錄微幅升溫。無論改用電流還是攪拌摩擦，一定量的功永遠換出同樣的熱，把能量守恆落成硬數字。",
      en: "Using falling weights to spin a brass paddle wheel submerged in water, Manchester brewer James Prescott Joule tracked tiny fractions of a degree rise. Whether generated by friction or electric current, fixed mechanical work always yielded the same heat, quantifying conservation of energy."
    },
    source: {
      zh: "1845 年 · 英國曼徹斯特 · 詹姆斯·普雷斯科特·焦耳",
      en: "1845 · Manchester · James Prescott Joule"
    },
    query: "James Prescott Joule 1845 paddle wheel mechanical equivalent of heat"
  },
  {
    id: "kelvin-absolute-temperature",
    year: "1848",
    tag: "physics",
    title: {
      zh: "甩開水銀與酒精膨脹差異，替宇宙的「冷」訂下真正的地板零度",
      en: "A Temperature Scale With an Unbreakable Floor"
    },
    story: {
      zh: "年僅二十四歲的威廉·湯姆森（後來獲封克爾文男爵）從卡諾理想熱機著手，意識到可以打造一套完全不依賴任何特定測溫液體的絕對溫標，推算出零下約兩百七十三度便是熱運動靜止的絕對零度。",
      en: "Working from Carnot's ideal heat engine at age twenty-four, William Thomson (later Lord Kelvin) proposed an absolute temperature scale independent of mercury or alcohol properties, pointing toward a universal lower bound near −273 °C."
    },
    source: {
      zh: "1848 年 · 格拉斯哥 · 威廉·湯姆森（克爾文男爵）",
      en: "1848 · Glasgow · William Thomson (Lord Kelvin)"
    },
    query: "William Thomson Lord Kelvin 1848 absolute thermometric scale zero"
  },
  {
    id: "joule-thomson-gas-cooling",
    year: "1852",
    tag: "physics",
    title: {
      zh: "高壓空氣擠過一團棉塞後悄悄變冷，鋪出日後液化氮氣與氧氣的捷徑",
      en: "Compressed Air Turned Cooler Passing Through a Cotton Plug"
    },
    story: {
      zh: "焦耳與克爾文聯手把壓縮氣體緩慢逼過多孔棉塞進入低壓區，發現多數真實氣體無須向外推動活塞也會微幅降溫。這段由分子微弱引力引發的「節流冷卻」，成了日後液化空氣與超低溫物理的工程關鍵。",
      en: "Forcing pressurized air through a porous plug into a lower-pressure chamber, James Joule and William Thomson recorded a slight drop in temperature without external work. That tiny intermolecular cooling effect opened the engineering road to liquefying air and reaching cryogenics."
    },
    source: {
      zh: "1852 年 · 曼徹斯特 · 焦耳與威廉·湯姆森",
      en: "1852 · Manchester · James Joule & William Thomson"
    },
    query: "Joule Thomson effect 1852 porous plug gas cooling liquefaction"
  },
  {
    id: "clausius-entropy-coinage",
    year: "1865",
    tag: "physics",
    title: {
      zh: "從希臘文借來「熵」字，替宇宙不可逆的散亂畫下單行箭頭",
      en: "Coining a Name for the Universe's One-Way Arrow"
    },
    story: {
      zh: "魯道夫·克勞修斯刻意比照「能量」的字形構造新詞「entropy」（熵），用來量度孤立系統裡熱能流失為無法再做功的程度。一句冷靜的結論——宇宙的總熵傾向增加——替物理學刻下了時間方向。",
      en: "Modeling a Greek-rooted word to sit beside 'energy,' Rudolf Clausius coined 'entropy' to track energy turning unavailable for useful work. His stark summary—that the entropy of an isolated universe tends toward a maximum—stamped an irreversible arrow onto physics."
    },
    source: {
      zh: "1865 年 · 蘇黎世 · 魯道夫·克勞修斯",
      en: "1865 · Zurich · Rudolf Clausius"
    },
    query: "Rudolf Clausius 1865 entropy coinage second law thermodynamics"
  },
  {
    id: "maxwell-demon-thought",
    year: "1867",
    tag: "physics",
    title: {
      zh: "寫在私人信件裡的小門神，靠挑選快慢分子挑釁熱力學整整一世紀",
      en: "A Tiny Door-Keeper in a Letter Haunted Physics for a Century"
    },
    story: {
      zh: "馬克士威在寫給友人泰特的信中設想一隻視力過人的「有限存在」守住小門，只放快分子進右邊、慢分子進左邊，看似不花功就讓一邊滾燙一邊結冰。這場思想實驗逼迫物理學家把「資訊」正式拉進熱力學帳本。",
      en: "In an 1867 letter to Peter Guthrie Tait, James Clerk Maxwell imagined a sharp-eyed tiny being toggling a frictionless shutter to sort fast gas molecules from slow ones, apparently lowering entropy for free. That playful 'demon' forced physics to weigh information itself as physical."
    },
    source: {
      zh: "1867 年 · 劍橋 · 馬克士威致泰特書信",
      en: "1867 · Cambridge · James Clerk Maxwell letter to Peter Guthrie Tait"
    },
    query: "Maxwell demon 1867 letter Peter Guthrie Tait entropy sorting molecules"
  },
  {
    id: "gibbs-obscure-journal",
    year: "1876",
    tag: "physics",
    title: {
      zh: "藏身康乃狄克州冷門學報的長文，安靜改寫化學反應與材料相圖",
      en: "A Quiet Classic Buried in an Obscure Connecticut Journal"
    },
    story: {
      zh: "在耶魯低調執教的吉布斯把自由能、化學位能與相律全部寫進發行量極小的地方學會刊物。起初美國幾乎無人看懂，卻先獲大西洋彼岸的馬克士威激賞並親手製作石膏曲面模型相贈，日後成為現代化學工程的母法。",
      en: "Publishing in the obscure Transactions of the Connecticut Academy of Arts and Sciences, Yale theorist Josiah Willard Gibbs formulated free energy, chemical potential, and the phase rule. Largely ignored at home at first, his work caught Maxwell's eye in Britain and went on to govern chemistry and metallurgy."
    },
    source: {
      zh: "1876 年 · 美國紐黑文 · 約西亞·威拉德·吉布斯",
      en: "1876 · New Haven · Josiah Willard Gibbs"
    },
    query: "Josiah Willard Gibbs 1876 Connecticut Academy free energy phase rule"
  },
  {
    id: "boltzmann-statistical-entropy",
    year: "1877",
    tag: "physics",
    title: {
      zh: "把熵看成「排列組合的數量」，在舉世懷疑裡寫下墓碑上的等式",
      en: "Turning Disorder Into a Count of Microscopic Arrangements"
    },
    story: {
      zh: "面對當時仍否認原子真實存在的哲學權威，波茲曼大膽主張熱力學不可逆源自機率：空氣不會全部縮回牆角，只是均勻散開的微觀排列遠遠更多。他推導的 S = k log W 後來成為統計力學核心，也刻上他在維也納的墓石。",
      en: "Working while influential skeptics still doubted atoms were real, Ludwig Boltzmann argued entropy simply counts how many microscopic ways a state can occur—air fills a room because disordered arrangements vastly outnumber neat ones. His S = k log W later crowned statistical mechanics."
    },
    source: {
      zh: "1877 年 · 奧地利格拉茨／維也納 · 路德維希·波茲曼",
      en: "1877 · Graz / Vienna · Ludwig Boltzmann"
    },
    query: "Ludwig Boltzmann 1877 statistical entropy S k log W probability"
  },
  {
    id: "stefan-fourth-power-law",
    year: "1879",
    tag: "physics",
    title: {
      zh: "從實驗室金屬發光數據裡猜出四次方規律，五年後獲學生從熱力學完美證明",
      en: "Spotting a Fourth-Power Glow Rule Hidden in Old Metal Data"
    },
    story: {
      zh: "維也納物理學家史特凡翻檢他人量測白金加熱輻射的舊紀錄，憑敏銳直覺看出總輻射能量約與絕對溫度四次方成正比。雖然原數據誤差不小，他昔日的學生波茲曼仍在 1884 年以純熱力學推理證實這條定律精確成立。",
      en: "Analyzing earlier measurements of glowing platinum wire, Josef Stefan guessed total radiated heat rises as the fourth power of absolute temperature. Though the original dataset was noisy, his former student Ludwig Boltzmann derived the law exactly from thermodynamics five years later."
    },
    source: {
      zh: "1879 年 · 維也納 · 約瑟夫·史特凡（波茲曼 1884 年證實）",
      en: "1879 · Vienna · Josef Stefan (derived by Boltzmann, 1884)"
    },
    query: "Josef Stefan 1879 fourth power radiation law Boltzmann 1884"
  },
  {
    id: "wien-peak-wavelength",
    year: "1893",
    tag: "physics",
    title: {
      zh: "看懂熔爐顏色與溫度的反比鍵，不必伸手觸碰也能替恆星量體溫",
      en: "Reading a Furnace's Temperature Straight From Its Color"
    },
    story: {
      zh: "威廉·維恩結合熱力學與電磁輻射論證出：黑體發光最強的波長與絕對溫度恰好成反比。溫度越高，輝光便由暗紅一路滑向熾白與藍紫，讓物理學家與天文學家憑一道光色就能遠端讀取恆星與熔爐的熱度。",
      en: "Blending thermodynamics with electromagnetic waves, Wilhelm Wien proved that the brightest wavelength emitted by an ideal hot body shrinks in inverse proportion to its temperature—explaining the shift from red to blue-white and turning color into a cosmic thermometer."
    },
    source: {
      zh: "1893 年 · 柏林 · 威廉·維恩",
      en: "1893 · Berlin · Wilhelm Wien"
    },
    query: "Wilhelm Wien 1893 displacement law blackbody peak wavelength"
  },
  {
    id: "planck-act-of-desperation",
    year: "1900",
    tag: "physics",
    title: {
      zh: "自嘲是「絕望之舉」的數學補丁，竟把能量切成了最小一份一份",
      en: "An 'Act of Desperation' Cut Energy Into Tiny Packets"
    },
    story: {
      zh: "古典物理在計算高溫黑體高頻輻射時失控爆表，保守謹慎的普朗克為了硬湊實驗曲線，只好假設能量交換只能以 hν 為最小單位整份跳躍。他原以為只是暫時性數學詭計，卻不小心撬開了整個量子世紀。",
      en: "When classical theory blew up predicting ultraviolet glow inside a hot cavity, deeply conservative Max Planck forced the numbers to fit by allowing energy to be traded only in discrete lumps proportional to frequency. He later called the move an 'act of desperation' that birthed quantum physics."
    },
    source: {
      zh: "1900 年 · 柏林 · 馬克斯·普朗克（德國物理學會演講）",
      en: "1900 · Berlin · Max Planck, Deutsche Physikalische Gesellschaft"
    },
    query: "Max Planck 1900 blackbody radiation act of desperation energy quanta"
  },
  {
    id: "nernst-third-law-theorem",
    year: "1905",
    tag: "physics",
    title: {
      zh: "越逼近絕對零度，化學變化的熵差越淡去，順勢封死到達 0 K 的門",
      en: "Why Nature Keeps Absolute Zero Permanently Out of Reach"
    },
    story: {
      zh: "華爾特·能斯特研究低溫化學平衡時留意到，隨著溫度逼近絕對零度，反應前後的熵差似乎會同步收斂歸零。這個「熱力學第三定律」不僅補全熵的基準點，也宣告任何機器都無法用有限步驟將物體冷卻至真正的 0 K。",
      en: "Studying low-temperature chemical reactions, Walther Nernst observed that entropy differences vanish as temperature approaches absolute zero. That third law anchored entropy's baseline and meant no real cooling process can ever reach 0 K in a finite number of steps."
    },
    source: {
      zh: "1905 年 · 柏林 · 華爾特·能斯特",
      en: "1905 · Berlin · Walther Nernst"
    },
    query: "Walther Nernst 1905 heat theorem third law thermodynamics absolute zero"
  },
  {
    id: "landauer-bit-erasure",
    year: "1961",
    tag: "physics",
    title: {
      zh: "抹除電腦裡哪怕一個位元，都必須替宇宙付出一筆真實熱稅",
      en: "Erasing Even One Bit of Memory Must Release Real Heat"
    },
    story: {
      zh: "在 IBM 研究邏輯運算耗能的蘭道爾證明，真正的不可逆代價不在讀取或計算，而在「抹除資訊」——每清空一個位元，至少會釋放 kT ln 2 的熱量。這條熱力學帳目終於給馬克士威小門神開出了無可閃避的帳單。",
      en: "Analyzing the physical limits of computing at IBM, Rolf Landauer showed that logically erasing a single bit of memory inevitably dissipates at least kT ln 2 of heat into the environment. Checking the demon's ledger finally exorcised Maxwell's century-old paradox."
    },
    source: {
      zh: "1961 年 · 美國紐約 · 羅爾夫·蘭道爾（IBM 研發期刊）",
      en: "1961 · New York · Rolf Landauer, IBM Journal of R&D"
    },
    query: "Rolf Landauer 1961 IBM principle bit erasure heat kT ln 2"
  },
  {
    id: "gilbert-terrella-earth",
    year: "1600",
    tag: "physics",
    title: {
      zh: "把天然磁鐵磨成一顆小地球儀，證明讓指南針傾倒的是行星自己",
      en: "A Miniature Lodestone Globe Explained the Compass"
    },
    story: {
      zh: "英國御醫吉爾伯特拒絕「北極有座吸鐵山」或「北極星牽引磁針」的奇談，親手把天然磁鐵車成圓球「小地球」並逐點擺上細磁針。磁針隨緯度自然下傾的姿態與航海紀錄完全吻合，首度揭開地球本身就是巨大磁體。",
      en: "Rejecting tales of Arctic iron mountains or magnetic stars, English physician William Gilbert carved lodestone into a miniature sphere—a 'terrella'—and moved tiny needles across it. Matching sailors' compass dip angles, he showed Earth itself acts as one giant magnet."
    },
    source: {
      zh: "1600 年 · 倫敦 · 威廉·吉爾伯特《論磁石》",
      en: "1600 · London · William Gilbert, De Magnete"
    },
    query: "William Gilbert 1600 De Magnete terrella Earth giant magnet"
  },
  {
    id: "franklin-kite-storm-charge",
    year: "1752",
    tag: "physics",
    title: {
      zh: "在費城暴風雲下牽著乾絲帶引出火花，確認閃電與萊頓瓶是同一種電",
      en: "Drawing Storm Sparks Off a Key Proved Lightning Is Electric"
    },
    story: {
      zh: "有別於後世傳說「被閃電正面擊中」，富蘭克林若真遭直擊絕無生還可能。他在雷雲低垂時讓濕麻繩風箏吸收雲層靜電，自己握著乾絲帶保持絕緣，再見指關節對銅鑰匙跳出微小火花，實證天上閃電與實驗室摩擦電同源。",
      en: "Contrary to the myth of taking a direct lightning bolt, Benjamin Franklin survived because his kite's damp string drew ambient atmospheric charge while dry silk ribbon insulated his hand. Seeing a tiny spark jump from a brass key linked thunderclouds directly to lab electricity."
    },
    source: {
      zh: "1752 年 · 費城 · 班傑明·富蘭克林",
      en: "1752 · Philadelphia · Benjamin Franklin"
    },
    query: "Benjamin Franklin 1752 kite experiment key ambient charge myth"
  },
  {
    id: "coulomb-torsion-charge",
    year: "1785",
    tag: "physics",
    title: {
      zh: "把帶電小球吊在髮絲般細的銀線上，靜靜秤出電力的平方反比律",
      en: "A Hair-Thin Silver Wire Weighed the Invisible Force of Charge"
    },
    story: {
      zh: "庫侖設計出鎖在玻璃罩裡抗氣流干擾的扭秤，讓帶電小髓球推開彼此並測算銀線微小的扭轉角。儘管潮濕空氣不斷讓靜電洩漏，他仍準確抓住電力隨距離平方遞減的規律，替電磁學建立起牛頓引力般的力學架構。",
      en: "Suspending a tiny charged ball from a hair-thin silver filament inside a draft-proof glass drum, Charles-Augustin de Coulomb balanced electrostatic repulsion against faint wire twist. Despite humidity draining charge, he established the inverse-square law binding electricity to mechanics."
    },
    source: {
      zh: "1785 年 · 巴黎 · 夏爾-奧古斯丁·庫侖",
      en: "1785 · Paris · Charles-Augustin de Coulomb"
    },
    query: "Charles-Augustin de Coulomb 1785 torsion balance inverse square law"
  },
  {
    id: "ampere-current-forces",
    year: "1820",
    tag: "physics",
    title: {
      zh: "聽完厄斯特消息短短幾週，就證實兩條通電導線自己會相吸相斥",
      en: "Weeks After Ørsted, Two Plain Wires Pushed Each Other"
    },
    story: {
      zh: "厄斯特的指南針實驗傳抵巴黎後，安培立刻懷疑磁性根源就是流動的電。他在沒有任何天然磁鐵的桌面並排掛起兩條導線，同向通電即彼此吸引、反向則彈開，宣告「電動力學」就此誕生。",
      en: "Within weeks of hearing about Ørsted's twitching compass, André-Marie Ampère hung two ordinary wires side by side with no magnets anywhere near. Currents flowing the same way pulled the wires together; opposite currents pushed them apart—founding electrodynamics."
    },
    source: {
      zh: "1820 年 · 巴黎 · 安德烈-瑪麗·安培",
      en: "1820 · Paris · André-Marie Ampère"
    },
    query: "Andre-Marie Ampere 1820 parallel wires attract repel electrodynamics"
  },
  {
    id: "ohm-rejected-law",
    year: "1827",
    tag: "physics",
    title: {
      zh: "被教育官員罵作「不配教書」的中學教師，留下了 V = IR 鐵律",
      en: "A Mocked Schoolteacher Found Electricity's Simplest Ratio"
    },
    story: {
      zh: "科隆中學教師歐姆借來穩定熱電偶反覆比較不同長度與粗細銅線的電流，發表著名的電阻比例式。當時德國學界沉迷思辨哲學，斥其理論荒誕無稽，直到十多年後英國皇家學會頒獎，這行公式才真正翻身。",
      en: "Using a steady thermocouple to test wires of varying thickness and length, Cologne teacher Georg Simon Ohm published the neat proportionality between voltage, current, and resistance. German authorities initially derided his book as unscientific before international honors reversed his fate."
    },
    source: {
      zh: "1827 年 · 德國科隆 · 格奧爾格·西蒙·歐姆",
      en: "1827 · Cologne · Georg Simon Ohm"
    },
    query: "Georg Simon Ohm 1827 law thermocouple rejected Copley Medal"
  },
  {
    id: "faraday-transient-kick",
    year: "1831",
    tag: "physics",
    title: {
      zh: "口袋揣著磁鐵與線圈追了近十年，才抓到開關通斷那「一瞬之踢」",
      en: "Ten Years of Waiting Caught Electricity Only in Motion"
    },
    story: {
      zh: "法拉第多年來總盼著靜止磁鐵能在線圈裡變出電流，直到他在鐵環兩側繞滿導線，才察覺電流計指針只在「合上」與「拉開」開關的那一瞬猛然晃動。原來會催生電流的不是磁場本身，而是磁場的「變化」。",
      en: "For nearly a decade Michael Faraday looked for a steady magnet to coax steady current from a coil. Winding wire around an iron ring, he finally saw the needle kick only in the instant power switched on or off—changing magnetism, not stillness, made electricity."
    },
    source: {
      zh: "1831 年 · 倫敦皇家研究院 · 麥可·法拉第",
      en: "1831 · Royal Institution, London · Michael Faraday"
    },
    query: "Michael Faraday 1831 iron ring electromagnetic induction August"
  },
  {
    id: "henry-silk-inductance",
    year: "1831",
    tag: "physics",
    title: {
      zh: "把舊絲裙撕成絕緣布條纏滿鐵棒，在大西洋另一岸獨立揪出電磁感應",
      en: "Silk-Wrapped Coils Caught Induction Across the Atlantic"
    },
    story: {
      zh: "奧爾巴尼學院教師約瑟夫·亨利拿絲質布料絕緣導線繞成超強電磁鐵，不僅獨立觀測到電磁感應現象，還率先抓出線圈切斷瞬間蹦出大火花背後的「自感效應」。只因教學繁忙晚了一步發表，命名權歸了法拉第。",
      en: "Wrapping iron bars tightly with silk-insulated wire at the Albany Academy, Joseph Henry independently caught electromagnetic induction and was first to recognize self-inductance—the sharp spark when a coil breaks circuit. Delayed publication left Faraday the credit, though the inductance unit bears Henry's name."
    },
    source: {
      zh: "1831 年 · 美國奧爾巴尼 · 約瑟夫·亨利",
      en: "1831 · Albany Academy, New York · Joseph Henry"
    },
    query: "Joseph Henry 1831 Albany Academy electromagnetic induction self-inductance"
  },
  {
    id: "lenz-opposing-current",
    year: "1834",
    tag: "physics",
    title: {
      zh: "每一道被喚醒的感應電流，天生都在逆著造就它的改變推回去",
      en: "Every Induced Current Pushes Back Against Its Maker"
    },
    story: {
      zh: "聖彼得堡的冷次整理大量感應線圈實驗後歸納出一條簡明法則：感應電流產生的磁場永遠反抗原先磁通量的改變。若是順向助推，這座世界便會生出無窮加速的永動機——這條負號悄悄護住了能量守恆。",
      en: "Analyzing Faraday's observations in St. Petersburg, Heinrich Lenz formulated a clean rule: an induced current always creates a magnetic field opposing the change that summoned it. If it helped instead of resisted, coils would run away with free energy."
    },
    source: {
      zh: "1834 年 · 聖彼得堡 · 海因里希·冷次",
      en: "1834 · St. Petersburg · Heinrich Lenz"
    },
    query: "Heinrich Lenz 1834 Lenz law induced current opposing flux change"
  },
  {
    id: "maxwell-light-equations",
    year: "1865",
    tag: "physics",
    title: {
      zh: "替方程式補上缺漏的一項，數學竟自己吐出與光速吻合的波動",
      en: "One Missing Term Spat Out Waves Moving at Light Speed"
    },
    story: {
      zh: "馬克士威在 1861 至 1862 年間替電場變化補進「位移電流」以守住電荷守恆，意外發現交錯的電磁場波速恰好等於測得的光速。1865 年他以完整場論論文宣告：我們天天看見的光，原來就是電磁波。",
      en: "Adding a missing 'displacement current' term in 1861–1862 to keep charge conservation intact, James Clerk Maxwell realized electric and magnetic fields could ripple forward at almost exactly the measured speed of light. His 1865 field paper fused optics and electromagnetism into one force."
    },
    source: {
      zh: "1865 年 · 倫敦 · 詹姆斯·克拉克·馬克士威",
      en: "1865 · London · James Clerk Maxwell, A Dynamical Theory of the Electromagnetic Field"
    },
    query: "James Clerk Maxwell 1865 dynamical theory displacement current speed of light"
  },
  {
    id: "hall-gold-leaf-effect",
    year: "1879",
    tag: "physics",
    title: {
      zh: "不顧指導教授潑冷水把磁鐵壓上金箔，側面真的冒出微弱電壓",
      en: "A Skeptical Grad Student's Gold Leaf Caught Sideways Voltage"
    },
    story: {
      zh: "二十四歲博士生艾德溫·霍爾讀到馬克士威稱磁鐵只拉動導線不推擠內部電流，心生懷疑。他在極薄金箔上通電並垂直施壓強磁，硬是在兩側量出微小橫向電位差，日後成為量測半導體載子電性與磁場感測器的基石。",
      en: "Reading Maxwell's claim that magnets pull wires rather than the currents inside them, 24-year-old Edwin Hall pressed on despite advisor doubts. Applying a magnet perpendicular to current in whisper-thin gold leaf yielded a faint sideways voltage—now the heart of countless magnetic sensors."
    },
    source: {
      zh: "1879 年 · 約翰霍普金斯大學 · 艾德溫·霍爾",
      en: "1879 · Johns Hopkins University · Edwin H. Hall"
    },
    query: "Edwin Hall 1879 gold leaf Hall effect Johns Hopkins Maxwell"
  },
  {
    id: "hertz-spark-waves",
    year: "1887",
    tag: "physics",
    title: {
      zh: "跨過講台兩端無形的電火花跳躍，證實電磁波時他卻說「沒什麼用」",
      en: "Sparks Jumped Across a Dark Room—Called 'No Use Whatsoever'"
    },
    story: {
      zh: "赫茲在卡爾斯魯爾教室架起火花放電圈與銅環接收器，成功在空中證實馬克士威預測的電磁波會反射、折射與干涉。學生問這能做什麼，他坦白答稱只是證明前人計算無誤，沒想到幾年後卻點燃無線電世紀。",
      en: "Sending invisible electromagnetic bursts across a Karlsruhe lecture room from a spark gap to a wire loop, Heinrich Hertz showed Maxwell's waves reflect and refract just like light. Asked about applications, he remarked he saw no use whatsoever—shortly before radio swept the globe."
    },
    source: {
      zh: "1887 年 · 卡爾斯魯爾 · 海因里希·赫茲",
      en: "1887 · Karlsruhe · Heinrich Hertz"
    },
    query: "Heinrich Hertz 1887 Karlsruhe spark gap radio waves no use"
  },
  {
    id: "thomson-electron-vacuum",
    year: "1897",
    tag: "physics",
    title: {
      zh: "把玻璃管抽得更空一點，陰極射線終於乖乖拐彎洩出次原子真相",
      en: "A Better Vacuum Bent Cathode Rays Into the First Subatomic Particle"
    },
    story: {
      zh: "先前德國實驗因管內殘氣過多屏蔽了電場，使眾人以為陰極射線不是粒子。J·J·湯姆森換上更高真空泵浦成功偏轉光束，算出微粒質量不到氫原子千分之一，敲破了「原子不可再分割」兩千年信念。",
      en: "Earlier residual gas shielded cathode rays from electric plates, leading rivals to doubt they carried charge. Pumping his glass tube to a higher vacuum, J. J. Thomson bent the glowing beam and showed these 'corpuscles' were far lighter than hydrogen—cracking open the indivisible atom."
    },
    source: {
      zh: "1897 年 · 劍橋卡文迪許實驗室 · J·J·湯姆森",
      en: "1897 · Cavendish Laboratory, Cambridge · J. J. Thomson"
    },
    query: "J. J. Thomson 1897 cathode rays electron higher vacuum Cavendish"
  },
  {
    id: "marconi-three-dots-s",
    year: "1901",
    tag: "physics",
    title: {
      zh: "物理權威斷言電波會直射外太空，他卻在紐芬蘭耳機聽見三聲微弱「滴」",
      en: "Three Faint Dots Defied the Horizon Across the Atlantic"
    },
    story: {
      zh: "專家根據直線傳播理論警告無線電波只會沿地球切線飛入宇宙，越不過大西洋的圓弧。馬可尼仍在紐芬蘭升起風箏天線，於雜訊中聽到康瓦爾傳來的摩斯字母「S」三聲短音，逼物理學重新認識天空。",
      en: "Theorists warned radio waves would shoot straight off Earth's curvature into space rather than reach America. Yet from a kite-borne antenna in Newfoundland, Guglielmo Marconi reported hearing three faint Morse dots—the letter 'S'—sent from Cornwall, forcing science to explain how the sky bent them."
    },
    source: {
      zh: "1901 年 · 康瓦爾至紐芬蘭 · 古列爾莫·馬可尼",
      en: "1901 · Cornwall to Newfoundland · Guglielmo Marconi"
    },
    query: "Guglielmo Marconi 1901 transatlantic letter S Signal Hill Newfoundland"
  },
  {
    id: "heaviside-four-equations",
    year: "1902",
    tag: "physics",
    title: {
      zh: "自學成才的電報怪才，預測高空藏著一面能替電波轉彎的帶電鏡子",
      en: "A Self-Taught Recluse Predicted the Sky's Radio Mirror"
    },
    story: {
      zh: "曾把馬克士威二十條冗長方程壓縮成今日四行向量式的奧利弗·黑維賽，在馬可尼跨洋訊號引發騷動後冷靜指出：高層大氣必有一層導電離子層，像鏡子般把電波折回地球。二十年後無線電反射實驗證實了他的預言。",
      en: "Self-taught Oliver Heaviside—who had earlier pared Maxwell's twenty sprawling equations down to the compact four taught today—explained Marconi's curved Atlantic signal by predicting a conducting layer high in the sky reflecting radio waves earthward. Experiments confirmed the ionosphere two decades later."
    },
    source: {
      zh: "1902 年 · 英國德文郡 · 奧利弗·黑維賽",
      en: "1902 · Devon, England · Oliver Heaviside"
    },
    query: "Oliver Heaviside 1902 ionosphere layer radio reflection four equations"
  },
  {
    id: "einstein-zero-footnote-relativity",
    year: "1905",
    tag: "physics",
    title: {
      zh: "一篇連參考文獻都沒有的專利員論文，悄悄拆掉了宇宙共用的大時鐘",
      en: "A Paper With Zero Citations Retired Universal Time"
    },
    story: {
      zh: "在伯恩專利局審件的愛因斯坦把「光速恆定」當成公設而非麻煩，撰寫出〈論動體的電動力學〉，全文不附一條參考引註。只要放下「各地同時發生」的直覺執念，時間膨脹與質能互換便順著代數自己浮現。",
      en: "Working as a patent clerk in Bern, Albert Einstein elevated constant light speed from nuisance to postulate in a landmark paper devoid of footnotes. Letting go of absolute simultaneity allowed time dilation and length contraction to drop straight out of algebra."
    },
    source: {
      zh: "1905 年 · 瑞士伯恩 · 阿爾伯特·愛因斯坦《物理年鑑》",
      en: "1905 · Bern · Albert Einstein, Annalen der Physik"
    },
    query: "Albert Einstein 1905 Bern patent office special relativity zero citations"
  },
  {
    id: "mercury-43-arcseconds",
    year: "1915",
    tag: "physics",
    title: {
      zh: "算對水星軌道多出來的四十三角秒，讓他心悸激動了好幾天",
      en: "Forty-Three Stray Arcseconds Made Einstein's Heart Race"
    },
    story: {
      zh: "水星近日點每世紀總比牛頓引力預測多漂移四十三角秒，天文界為此苦尋「祝融星」半世紀毫無所獲。當愛因斯坦用剛成形的廣義相對論紙筆算出分毫不差的數字時，他在信中寫下激動到感覺心臟劇烈悸動。",
      en: "For half a century astronomers hunted an unseen planet to explain why Mercury's orbit drifted 43 arcseconds per century beyond Newton's predictions. When Einstein's newly drafted general relativity reproduced the exact figure without tuning, he wrote that palpitations gripped him for days."
    },
    source: {
      zh: "1915 年 · 柏林 · 阿爾伯特·愛因斯坦",
      en: "1915 · Berlin · Albert Einstein"
    },
    query: "Einstein November 1915 Mercury perihelion 43 arcseconds palpitations"
  },
  {
    id: "pound-rebka-tower",
    year: "1960",
    tag: "physics",
    title: {
      zh: "順著哈佛樓梯井射下二十二公尺伽馬射線，聽見引力改動光的音調",
      en: "Gamma Rays Down a Harvard Stairwell Weighed Gravity's Tug on Time"
    },
    story: {
      zh: "龐德與雷布卡利用極銳利的莫斯堡共振，在哈佛傑斐遜大樓二十二點五公尺高的階梯塔內上下收發伽馬射線。光線爬高些許就紅移、落低些許就藍移，把廣義相對論預測的 10¹⁵ 分之二級頻差硬是鎖進實驗室。",
      en: "Exploiting razor-sharp Mössbauer resonance inside a 22.5-meter Harvard stairwell shaft, Robert Pound and Glen Rebka measured gamma rays shifting slightly red climbing up and blue dropping down—catching gravity's tug on light at roughly two parts in 10¹⁵."
    },
    source: {
      zh: "1960 年 · 哈佛大學 · 羅伯特·龐德與格倫·雷布卡",
      en: "1960 · Harvard University · Robert Pound & Glen Rebka"
    },
    query: "Pound Rebka 1960 Harvard Jefferson tower gravitational redshift Mossbauer"
  },
  {
    id: "hafele-keating-atomic-flight",
    year: "1971",
    tag: "physics",
    title: {
      zh: "替四座銫原子鐘買下民航機票環球一圈，回來兩邊真的差了幾百奈秒",
      en: "Buying Airline Seats for Four Atomic Clocks Proved Time Stretches"
    },
    story: {
      zh: "黑費爾與基廷沒等太空船，乾脆替四座原子鐘訂購商務客機機位，先後朝東與朝西繞飛地球一圈，再對比地面留守時鐘。往東慢了五十九奈秒、往西快了兩百七十三奈秒，與狹義加上廣義相對論計算緊密重合。",
      en: "Rather than wait for spacecraft, Joseph Hafele and Richard Keating booked ordinary passenger flights carrying four cesium atomic clocks eastbound and westbound around the globe. Comparing them against stationary lab clocks confirmed relativistic time dilation to tens of nanoseconds."
    },
    source: {
      zh: "1971 年 · 美國海軍天文台／環球航班 · 約瑟夫·黑費爾與理查·基廷",
      en: "1971 · US Naval Observatory / Commercial Flights · Joseph Hafele & Richard Keating"
    },
    query: "Hafele Keating 1971 atomic clocks commercial flights time dilation"
  },
  {
    id: "hulse-taylor-decay",
    year: "1974",
    tag: "physics",
    title: {
      zh: "兩顆中子星越繞越緊，漏失的能量恰好等於無形重力波帶走的帳單",
      en: "Two Shrinking Star Orbits Paid the Bill for Gravitational Waves"
    },
    story: {
      zh: "研究生哈爾斯與指導教授泰勒在阿雷西博望遠鏡數據裡發現一對雙星脈衝星，隨後多年追蹤顯示兩者公轉週期正緩慢縮短。能量流失速率與廣義相對論預測的重力波輻射分毫不差，先一步遞上間接鐵證。",
      en: "Spotting a pulsar tightly paired with another neutron star in Arecibo data, Russell Hulse and Joseph Taylor tracked its orbital period gradually shrinking over the years. The missing energy matched general relativity's gravitational-wave emission to remarkable precision."
    },
    source: {
      zh: "1974 年 · 波多黎各阿雷西博天文台 · 拉塞爾·哈爾斯與約瑟夫·泰勒",
      en: "1974 · Arecibo Observatory · Russell Hulse & Joseph Taylor"
    },
    query: "Hulse Taylor 1974 PSR B1913+16 binary pulsar gravitational waves decay"
  },
  {
    id: "ligo-first-chirp",
    year: "2015",
    tag: "physics",
    title: {
      zh: "升級剛鎖定不過幾天，十三億光年外兩座黑洞併合的漣漪準時敲響四公里雷射臂",
      en: "A Cosmic Chirp Stretched Four-Kilometer Arms by Less Than a Proton"
    },
    story: {
      zh: "進階版 LIGO 才剛完成調校還未正式開機，路易斯安那與華盛頓兩座偵測器在七毫秒內先後收到同一道升頻微顫。這道由十三億光年外雙黑洞併合送出的時空漣漪，讓雷射臂長僅變動質子直徑的千分之一量級。",
      en: "Just days after Advanced LIGO locked into upgraded sensitivity, detectors 3,000 kilometers apart caught the same rising chirp 7 milliseconds apart. Sent by two black holes merging 1.3 billion light-years away, the spacetime ripple shifted 4-kilometer arms by a tiny fraction of a proton width."
    },
    source: {
      zh: "2015 年 · LIGO 團隊（2016 年公布）",
      en: "2015 · LIGO Scientific Collaboration & Virgo (announced Feb 2016)"
    },
    query: "LIGO GW150914 September 14 2015 gravitational wave black hole chirp"
  },
  {
    id: "einstein-photoelectric-packets",
    year: "1905",
    tag: "physics",
    title: {
      zh: "再亮的紅光都踢不出電子，暗淡的紫外光卻一下把它彈飛",
      en: "Dim Ultraviolet Beat Bright Red Light at Ejecting Electrons"
    },
    story: {
      zh: "連納德先發現光電效應裡電子動能只看光色不看亮度，完全撞牆於波動說。愛因斯坦乾脆採納普朗克的量子構想，認定光是成包的「光量子」撞擊金屬：單包能量不夠高，來再多顆紅光也無濟於事。",
      en: "Philipp Lenard noticed electron speeds in the photoelectric effect depended on light's color rather than brightness—baffling wave optics. Adopting Planck's packets boldly, Einstein pictured light as discrete quanta: red packets lacked the punch to knock electrons free no matter how many arrived."
    },
    source: {
      zh: "1905 年 · 瑞士伯恩 · 阿爾伯特·愛因斯坦（承接連納德 1902 年實驗）",
      en: "1905 · Bern · Albert Einstein (building on Philipp Lenard, 1902)"
    },
    query: "Albert Einstein 1905 photoelectric effect light quanta Philipp Lenard 1902"
  },
  {
    id: "rutherford-gold-foil",
    year: "1909",
    tag: "physics",
    title: {
      zh: "順口要大學生「也看看有沒有彈回來」，竟撞出像砲彈反彈衛生紙的原子核",
      en: "Checking Wide-Angle Bounces 'Just in Case' Revealed the Nucleus"
    },
    story: {
      zh: "拉塞福原本深信原子像葡萄乾布丁一樣均勻鬆軟，仍隨口要蓋革與大學生馬斯登在金箔同側擺螢光屏碰運氣。約八千顆 α 粒子竟有一顆猛然折返，逼出「原子幾乎全空、中央塞著極密硬核」的顛覆模型。",
      en: "Expecting soft atoms to barely deflect fast alpha particles, Ernest Rutherford casually asked Hans Geiger and undergrad Ernest Marsden to check for rare rebounds off gold foil. Roughly 1 in 8,000 bounced straight back—a shock Rutherford likened to an artillery shell rebounding off tissue paper."
    },
    source: {
      zh: "1909 年 · 曼徹斯特 · 拉塞福、蓋革與馬斯登（1911 年提出核模型）",
      en: "1909 · Manchester · Rutherford, Geiger & Marsden (nuclear model, 1911)"
    },
    query: "Rutherford Geiger Marsden 1909 gold foil alpha scattering nucleus 1911"
  },
  {
    id: "millikan-oil-drop",
    year: "1910",
    tag: "physics",
    title: {
      zh: "把容易蒸發的水珠換成鐘錶油，在顯微鏡下替單顆電子秤出電荷",
      en: "Trading Evaporating Water for Clock Oil Isolated One Electron's Charge"
    },
    story: {
      zh: "芝加哥實驗室起初用細小水滴浮在電場裡量基本電荷，卻因蒸發太快讀數亂跳。在研究生弗萊徹建議下改噴揮發極慢的鐘錶潤滑油，微小帶電油滴穩穩懸浮數分鐘，終於確認所有電荷都是同一最小單位的整數倍。",
      en: "Water droplets suspended between charged plates evaporated too fast for steady readings in Chicago. Following grad student Harvey Fletcher's suggestion to mist low-vapor watchmaker's oil instead, Robert Millikan held single drops suspended for minutes and nailed down charge's smallest discrete step."
    },
    source: {
      zh: "1910 年 · 芝加哥大學 · 羅伯特·密立根與哈維·弗萊徹",
      en: "1910 · University of Chicago · Robert Millikan & Harvey Fletcher"
    },
    query: "Robert Millikan Harvey Fletcher 1910 oil drop experiment elementary charge"
  },
  {
    id: "bohr-discrete-orbits",
    year: "1913",
    tag: "physics",
    title: {
      zh: "硬性規定電子只能站上特定階梯，反而讓氫原子的謎團瞬間對上巴爾末公式",
      en: "Forbidding In-Between Orbits Kept the Atom From Collapsing"
    },
    story: {
      zh: "按古典電磁論，繞核旋轉的電子會在瞬間耗盡能量墜入核心。尼爾斯·波耳大膽禁止連續軌道，只准電子停在特定量子化圓軌並躍遷放光，從第一原理直接推算出中學老師巴爾末猜出的氫光譜常數。",
      en: "Classically, orbiting electrons should radiate energy and spiral into the nucleus in a fraction of a second. Niels Bohr boldly confined them to fixed quantized rings, emitting light only while jumping—reproducing Balmer's unexplained hydrogen spectrum directly from constants."
    },
    source: {
      zh: "1913 年 · 哥本哈根 · 尼爾斯·波耳",
      en: "1913 · Copenhagen · Niels Bohr"
    },
    query: "Niels Bohr 1913 atomic model quantized orbits hydrogen Balmer"
  },
  {
    id: "moseley-element-numbers",
    year: "1913",
    tag: "physics",
    title: {
      zh: "二十六歲用 X 光譜替元素重新點名，揪出週期表裡真正排隊的是質子數",
      en: "X-Ray Fingerprints Sorted the Periodic Table by Charge, Not Weight"
    },
    story: {
      zh: "過去週期表仰賴原子量硬排，總遇上鈷鎳、氬鉀倒置等怪例。亨利·莫斯利系統量測各元素的特徵 X 光頻率，發現開根號後恰成工整等差階梯，證實決定化學身分的其實是原子核正電荷，並精準預留出四個空缺元素。",
      en: "Atomic weight left awkward reversals in the periodic table, such as cobalt and nickel. Measuring characteristic X-ray frequencies across dozens of elements, 26-year-old Henry Moseley found their square roots climbed in crisp unit steps—proving nuclear charge defines each element and pinpointing four missing slots."
    },
    source: {
      zh: "1913 年 · 曼徹斯特 · 亨利·莫斯利",
      en: "1913 · Manchester · Henry Moseley"
    },
    query: "Henry Moseley 1913 X-ray spectroscopy atomic number periodic table"
  },
  {
    id: "franck-hertz-dips",
    year: "1914",
    tag: "physics",
    title: {
      zh: "加速電壓每多 4.9 伏特，汞蒸氣裡的電流就乖乖跌進深谷",
      en: "Mercury Vapor Stole Electron Energy Only in 4.9-Volt Steps"
    },
    story: {
      zh: "法蘭克與赫茲起初甚至沒讀熟波耳模型，只是將電子穿過低壓汞蒸氣逐段升壓，卻驚訝地看見電流每逢 4.9 伏特倍數便陡然下滑。電子唯有攢足剛好的能量包才能撞醒原子，替量子能階遞上無須光譜的獨立證據。",
      en: "Sending electrons through mercury vapor at rising voltages, James Franck and Gustav Hertz watched current plunge sharply every 4.9 volts. Mercury atoms accepted energy only in discrete bites matching their ultraviolet glow—confirming quantized energy levels without reading spectra."
    },
    source: {
      zh: "1914 年 · 柏林 · 詹姆斯·法蘭克與古斯塔夫·赫茲",
      en: "1914 · Berlin · James Franck & Gustav Hertz"
    },
    query: "Franck Hertz 1914 mercury vapor 4.9 volts quantized energy levels"
  },
  {
    id: "stern-gerlach-two-spots",
    year: "1922",
    tag: "physics",
    title: {
      zh: "飛過磁場的銀原子沒有塗成連續長條，只冷冷分裂成上下兩片嘴唇",
      en: "Silver Atoms Split Into Two Sharp Spots Instead of a Smear"
    },
    story: {
      zh: "古典直覺預期隨機翻轉的微磁體會均勻灑成連續光帶，但史特恩與革拉赫讓銀原子束穿越不均勻磁鐵後，收集板上只落下截然分開的兩道痕跡（回憶錄常提及史特恩的便宜雪茄硫煙意外讓淡薄銀膜顯影）。這兩點揭示了空間量子化與內稟自旋。",
      en: "Classical physics expected randomly tumbling magnetic silver atoms to smear into one continuous band across a magnet gap. Instead, Otto Stern and Walther Gerlach found two starkly separated lip-shaped spots—later famously linked in recollection to cheap cigar smoke darkening the faint silver—revealing quantized spin."
    },
    source: {
      zh: "1922 年 · 法蘭克福 · 奧托·史特恩與瓦爾特·革拉赫",
      en: "1922 · Frankfurt · Otto Stern & Walther Gerlach"
    },
    query: "Stern Gerlach 1922 Frankfurt silver beam two spots spin quantization"
  },
  {
    id: "de-broglie-thesis",
    year: "1924",
    tag: "physics",
    title: {
      zh: "薄薄的博士論文異想天開問：如果光能像粒子，電子為何不能像波？",
      en: "A Slim Thesis Asked Whether Electrons Ride Their Own Waves"
    },
    story: {
      zh: "路易·德布羅意遞交的博士論文大膽提出所有物質微粒都自帶波長，審查教授覺得太過玄妙不知是否該給學位，便私下寄給愛因斯坦鑑定。愛因斯坦回信讚稱他「掀起了巨大帷幕的一角」，不久後鎳晶體繞射實驗就讓波紋現形。",
      en: "When Louis de Broglie submitted a short doctoral thesis proposing electrons travel with an associated wavelength, his uncertain jury sent a copy to Einstein. Einstein replied that the young Frenchman had lifted a corner of the great veil—and diffraction experiments proved him right soon after."
    },
    source: {
      zh: "1924 年 · 巴黎索邦大學 · 路易·德布羅意",
      en: "1924 · Sorbonne, Paris · Louis de Broglie"
    },
    query: "Louis de Broglie 1924 doctoral thesis matter waves Einstein veil"
  },
  {
    id: "pauli-exclusion-ban",
    year: "1925",
    tag: "physics",
    title: {
      zh: "替原子裡每顆電子立下「禁止同格」規則，整張元素週期表瞬間自己排隊",
      en: "One Quantum 'No Vacancy' Rule Built the Entire Periodic Table"
    },
    story: {
      zh: "苦惱於異常光譜線總對不齊，泡利在 1925 年寫下極端簡潔的不相容原理：任何兩顆同類電子不能擠進完全相同的量子態。只要多出這個第四個標籤禁令，電子被迫逐層向外填滿，化學週期律與物質體積從此有了理由。",
      en: "Wrestling with stubborn missing spectral lines, Wolfgang Pauli proposed a crisp exclusion rule: no two identical electrons can share the exact same quantum state. That simple ban forced electrons to stack into outer shells, explaining why chemistry repeats and why solid matter takes up space."
    },
    source: {
      zh: "1925 年 · 漢堡 · 沃爾夫岡·泡利",
      en: "1925 · Hamburg · Wolfgang Pauli"
    },
    query: "Wolfgang Pauli 1925 exclusion principle fourth quantum number periodic table"
  },
  {
    id: "heisenberg-helgoland-matrix",
    year: "1925",
    tag: "physics",
    title: {
      zh: "為躲嚴重花粉熱逃上無樹海島，二十三歲的他捨棄軌道寫出矩陣力學",
      en: "Fleeing Hay Fever on a Treeless Island Birthed Matrix Mechanics"
    },
    story: {
      zh: "海森堡因花粉過敏逃到北海無樹小島赫爾戈蘭休養，索性拋開「看不見的電子軌道」，只用可觀測的躍遷頻率與強度編排數表。熬夜驗證能量守恆沒漏掉一分後，他爬上岩石看著日出，成為量子矩陣力學誕生的凌晨。",
      en: "Driven to the treeless North Sea island of Helgoland by brutal hay fever, 23-year-old Werner Heisenberg scrapped unobservable electron orbits and built mechanics solely from transition tables. When energy conserved cleanly on a sleepless night, he climbed a rock to watch dawn break over a new physics."
    },
    source: {
      zh: "1925 年 · 德國赫爾戈蘭島 · 維爾納·海森堡",
      en: "1925 · Helgoland, Germany · Werner Heisenberg"
    },
    query: "Werner Heisenberg June 1925 Helgoland hay fever matrix mechanics"
  },
  {
    id: "schrodinger-arosa-equation",
    year: "1926",
    tag: "physics",
    title: {
      zh: "阿爾卑斯雪山度假後寫出的波動方程式，讓老派物理學家終於鬆了口氣",
      en: "A Winter Mountain Retreat Produced Quantum Theory's Iconic Wave"
    },
    story: {
      zh: "覺得海森堡的怪異數表令人窒息，薛丁格趁著瑞士阿羅薩雪山假期將德布羅意物質波化為偏微分方程式。他算出與氫光譜嚴絲合縫的結果，讓熟悉流體與聲波的物理界一度欣喜以為原子世界又回到了直覺懷抱。",
      en: "Unsettled by Heisenberg's unfamiliar matrices, Erwin Schrödinger spent a winter break in Alpine Arosa turning de Broglie's matter waves into a clean partial differential equation. Matching hydrogen's spectrum instantly, it handed physicists familiar wave math—even as its meaning sparked fresh debate."
    },
    source: {
      zh: "1926 年 · 蘇黎世／阿羅薩 · 埃爾溫·薛丁格",
      en: "1926 · Zurich / Arosa · Erwin Schrödinger"
    },
    query: "Erwin Schrodinger 1926 Arosa wave equation quantum mechanics"
  },
  {
    id: "born-probability-footnote",
    year: "1926",
    tag: "physics",
    title: {
      zh: "校對稿邊緣塞進的一則腳註，把電子波改寫成「出現機率的雲」",
      en: "A Last-Minute Footnote Turned Quantum Waves Into Probability"
    },
    story: {
      zh: "薛丁格原盼波函數是真實塗抹開來的電子本身，馬克斯·波恩卻在處理散射論文的校對腳註中點破關鍵：真正決定粒子在哪現身的，是振幅平方代表的機率。這行不起眼的補充徹底改寫了物理學對「確定」的理解。",
      en: "Where Schrödinger hoped his wave represented smeared physical matter, Max Born added a fateful clarification in proof—a footnote proposing the wave's squared amplitude gives only the probability of finding a particle. That quiet addendum upended classical certainty."
    },
    source: {
      zh: "1926 年 · 哥廷根 · 馬克斯·波恩",
      en: "1926 · Göttingen · Max Born"
    },
    query: "Max Born 1926 footnote probability interpretation wave function scattering"
  },
  {
    id: "dirac-negative-twin",
    year: "1928",
    tag: "physics",
    title: {
      zh: "為了把量子與相對論優雅縫在一起，方程式硬是逼出了反物質雙胞胎",
      en: "An Equation More Elegant Than Its Author Forced Antimatter Into View"
    },
    story: {
      zh: "狄拉克強迫相對論能量式與量子波動式在數學上同時漂亮成立，不料方程不僅自動長出電子自旋，還甩出一組難以抹除的負能量解。這份令他起初也猶豫的數學餘數，最終指向宇宙裡真實存在的反粒子世界。",
      en: "Insisting that quantum mechanics merge seamlessly with special relativity, Paul Dirac uncovered an equation that spit out electron spin effortlessly—alongside stubborn negative-energy solutions. Reluctant at first, he soon concluded those mirror states predicted an entire twin realm of antimatter."
    },
    source: {
      zh: "1928 年 · 劍橋 · 保羅·狄拉克",
      en: "1928 · Cambridge · Paul A. M. Dirac"
    },
    query: "Paul Dirac 1928 relativistic electron equation spin antimatter positron"
  },
  {
    id: "chadwick-neutron-ten-days",
    year: "1932",
    tag: "physics",
    title: {
      zh: "讀完巴黎同行困惑的石蠟結果，熬夜十天證出不帶電的核內兄弟中子",
      en: "Ten Sleepless Days Caught the Nucleus's Neutral Twin"
    },
    story: {
      zh: "約里奧-居禮夫婦發現鈹輻射撞飛石蠟裡的質子卻誤認是超高能伽馬射線。查德威克一眼看出能量帳對不上，在劍橋實驗室不眠不休趕工約十天，改用多種氣體靶逐一碰撞，證實真兇其實是與質子幾乎等重的中子。",
      en: "When Irène and Frédéric Joliot-Curie saw radiation from beryllium knock protons out of wax, they blamed exotic gamma rays. Spotting an impossible energy tally, James Chadwick worked roughly ten relentless days across gas targets in Cambridge to prove a neutral partner to the proton—the neutron."
    },
    source: {
      zh: "1932 年 · 劍橋卡文迪許實驗室 · 詹姆斯·查德威克",
      en: "1932 · Cavendish Laboratory, Cambridge · James Chadwick"
    },
    query: "James Chadwick February 1932 neutron ten days Joliot-Curie paraffin"
  },
  {
    id: "fission-swedish-snow",
    year: "1938",
    tag: "physics",
    title: {
      zh: "化學家寄信問「鈾怎麼變出了鋇」，流亡雪地裡的外甥與姨母劃破了核分裂謎底",
      en: "A Puzzle Letter From Berlin Solved on a Snowy Swedish Walk"
    },
    story: {
      zh: "柏林的哈恩與史特拉斯曼用中子轟擊鈾卻意外驗出重量輕一半的鋇，百思不得其解寫信求助流亡瑞典的邁特納。聖誕假期間她與外甥弗里施踏雪散步，在倒木上畫出搖晃分裂的水滴模型，算完當場驚見釋放的驚人能量。",
      en: "Baffled when neutron-bombarded uranium unexpectedly left traces of much lighter barium, Berlin chemists Otto Hahn and Fritz Strassmann wrote to exiled physicist Lise Meitner. Walking through Swedish snow at Christmas, Meitner and nephew Otto Frisch sketched a wobbling liquid drop splitting in two—revealing nuclear fission."
    },
    source: {
      zh: "1938 年 · 柏林與瑞典孔艾爾夫 · 邁特納、弗里施、哈恩與史特拉斯曼",
      en: "1938 · Berlin & Kungälv, Sweden · Meitner, Frisch, Hahn & Strassmann"
    },
    query: "Lise Meitner Otto Frisch December 1938 nuclear fission snow Sweden Hahn barium"
  },
  {
    id: "chicago-pile-squash-court",
    year: "1942",
    tag: "physics",
    title: {
      zh: "躲在美式足球場看台下的壁球場裡，人類悄悄點燃首座核連鎖反應",
      en: "Under a Stadium Squash Court, Chain Reaction Crossed One"
    },
    story: {
      zh: "費米率團隊在芝加哥大學廢棄看台下徒手疊起近四百噸石墨與鈾塊，毫無外接冷卻與厚重屏蔽，只派手握液體硼溶液的人隨時待命救火。控制棒逐段抽出，計數器終於跨過自持臨界線，人類從此踏入核能紀元。",
      en: "Stacking roughly 400 tons of graphite and uranium blocks by hand inside a squash court beneath Chicago's Stagg Field stands, Enrico Fermi pulled neutron-absorbing rods out step by step. When clicks rose exponentially without leveling off, humanity had achieved its first self-sustaining nuclear chain reaction."
    },
    source: {
      zh: "1942 年 · 芝加哥大學 · 恩里科·費米與 CP-1 團隊",
      en: "1942 · University of Chicago · Enrico Fermi & Chicago Pile-1 team"
    },
    query: "Chicago Pile-1 December 2 1942 Enrico Fermi squash court chain reaction"
  },
  {
    id: "lawrence-wax-cyclotron",
    year: "1931",
    tag: "physics",
    title: {
      zh: "讀不太懂德文論文的插圖靈光，用黃銅與封口蠟拼出第一座迴旋加速器",
      en: "A Brass-and-Wax Spiral Launched the Big-Accelerator Era"
    },
    story: {
      zh: "歐內斯特·勞倫斯翻閱一篇幾乎讀不懂的德文期刊時瞥見直線加速草圖，靈機一動把路徑捲成磁場裡的圓形螺旋。他與學生利文斯頓拿黃銅片、玻璃與紅封口蠟黏出直徑約十一公分的小爐子，就把質子加速到了八萬電子伏特。",
      en: "Catching a diagram inside a German paper he could scarcely read, Ernest Lawrence realized a magnet could curl an accelerator into a compact spiral. With grad student Stanley Livingston, he glued together a 4.5-inch brass, glass, and sealing-wax cyclotron that pushed protons to 80 keV."
    },
    source: {
      zh: "1931 年 · 加州大學柏克萊分校 · 歐內斯特·勞倫斯與利文斯頓",
      en: "1931 · UC Berkeley · Ernest O. Lawrence & M. Stanley Livingston"
    },
    query: "Ernest Lawrence Stanley Livingston 1931 4.5 inch brass wax cyclotron Berkeley"
  },
  {
    id: "anderson-wrong-way-track",
    year: "1932",
    tag: "physics",
    title: {
      zh: "雲霧室裡那條往「錯方向」彎曲的纖細水滴軌跡，抓到了第一顆反物質",
      en: "A Cosmic-Ray Track Curving the 'Wrong Way' Caught Antimatter"
    },
    story: {
      zh: "安德森在宇宙射線雲霧室中間插入鉛板，藉粒子穿板前後的曲率差判斷它從哪邊飛入。底片洗出一個質量如電子般輕盈、轉彎方向卻截然相反的弧線，成為人類親眼拍下的第一顆正子，印證了狄拉克的預言。",
      en: "Inserting a thin lead plate inside a cosmic-ray cloud chamber so curvature changes betrayed which way particles moved, Carl Anderson caught a crisp track matching an electron's mass yet bending the opposite direction in the magnetic field—the first confirmed positron."
    },
    source: {
      zh: "1932 年 · 加州理工學院 · 卡爾·安德森",
      en: "1932 · Caltech · Carl D. Anderson"
    },
    query: "Carl Anderson August 1932 cloud chamber lead plate positron track"
  },
  {
    id: "muon-who-ordered-that",
    year: "1936",
    tag: "physics",
    title: {
      zh: "沒人預期多出一顆重達兩百倍的「胖電子」，惹出那句「這誰點的餐？」",
      en: "An Uninvited Heavy Electron Drew the Quip 'Who Ordered That?'"
    },
    story: {
      zh: "安德森與內德邁耶追蹤宇宙射線穿過鉑片後，發現一種穿透力極強、質量介於電子與質子之間的新來客。眾人一度錯認是湯川介子，待證實它毫無強核作用後，拉比不禁苦笑吐槽：宇宙這盤菜究竟是誰點的？",
      en: "Carl Anderson and Seth Neddermeyer noticed cosmic-ray particles slicing right through heavy platinum far more easily than electrons or protons, weighing roughly 200 times an electron. Once proven distinct from the nuclear meson, physicist Isidor Rabi famously asked, 'Who ordered that?'"
    },
    source: {
      zh: "1936 年 · 加州理工學院 · 安德森與內德邁耶",
      en: "1936 · Caltech · Carl D. Anderson & Seth Neddermeyer"
    },
    query: "muon 1936 Anderson Neddermeyer platinum plate Rabi who ordered that"
  },
  {
    id: "lamb-shift-surplus-radar",
    year: "1947",
    tag: "physics",
    title: {
      zh: "拿戰後剩餘雷達微波照射氫原子，量出狄拉克說「應為零」的微妙裂縫",
      en: "Surplus Wartime Radar Caught a Crack in Dirac's Perfect Symmetry"
    },
    story: {
      zh: "蘭姆與雷瑟福拿戰後流出的微波器材探測氫原子能階，精準測得狄拉克方程預測完全重疊的兩條狀態間，竟然差著約 1,057 兆赫的小縫隙。這絲看似微不足道的破綻催生出史上最精準的理論：量子電動力學（QED）。",
      en: "Aiming wartime-surplus radar hardware at excited hydrogen atoms, Willis Lamb and Robert Retherford spotted a subtle 1,057 MHz gap between two levels Dirac's equation declared identical. Resolving that sliver birthed quantum electrodynamics—humanity's most accurately tested theory."
    },
    source: {
      zh: "1947 年 · 哥倫比亞大學 · 威利斯·蘭姆與羅伯特·雷瑟福",
      en: "1947 · Columbia University · Willis Lamb & Robert Retherford"
    },
    query: "Willis Lamb Robert Retherford 1947 Lamb shift surplus radar QED"
  },
  {
    id: "glaser-bubble-chamber",
    year: "1952",
    tag: "physics",
    title: {
      zh: "常被說成盯著啤酒泡想出的氣泡室，本人後來笑著闢謠：其實裝的是乙醚",
      en: "The Bubble Chamber Born of Ether—Not Beer—Froth"
    },
    story: {
      zh: "坊間愛傳葛拉澤喝啤酒盯著氣泡發明偵測高能粒子的氣泡室，但本人晚年總笑稱啤酒只是聚會玩笑，真正讓他看到細密氣泡軌跡的是過熱乙醚玻璃管。這座利器讓加速器的短命粒子再也無處遁形。",
      en: "Barroom lore credits beer foam for Donald Glaser's bubble chamber, though Glaser himself later waved the legend off as party banter. Using superheated diethyl ether in glass vials instead, he watched ionizing particles leave glowing pearl strings of tiny bubbles—unlocking accelerator catalogs."
    },
    source: {
      zh: "1952 年 · 密西根大學 · 唐納德·葛拉澤",
      en: "1952 · University of Michigan · Donald A. Glaser"
    },
    query: "Donald Glaser 1952 bubble chamber diethyl ether beer myth Michigan"
  },
  {
    id: "reines-cowan-poltergeist",
    year: "1956",
    tag: "physics",
    title: {
      zh: "曾想把偵測器架在核彈旁，最後改蹲核反應爐外才逮到「幽靈粒子」微中子",
      en: "Trading a Bomb Test for a Reactor Caught the 'Ghost' Neutrino"
    },
    story: {
      zh: "泡利提出微中子時曾懊惱承認自己預測了一顆「永遠測不到」的粒子。萊因斯與科恩起初打算去核爆現場埋伏，後來轉戰薩凡納河反應爐外用巨大液體閃爍槽守株待兔，二十多年後終於發出電報宣告抓獲鬼影。",
      en: "Wolfgang Pauli famously apologized for inventing a particle he feared could never be detected. Initially considering placing detectors beside a nuclear bomb blast, Frederick Reines and Clyde Cowan switched to the Savannah River reactor—and telegraphed Pauli in 1956 that his ghost neutrino was real."
    },
    source: {
      zh: "1956 年 · 薩凡納河核電廠 · 弗雷德里克·萊因斯與克萊德·科恩",
      en: "1956 · Savannah River Plant · Frederick Reines & Clyde Cowan"
    },
    query: "Reines Cowan 1956 Savannah River neutrino telegram Pauli poltergeist"
  },
  {
    id: "wu-parity-mirror-break",
    year: "1957",
    tag: "physics",
    title: {
      zh: "把鈷六十冷到逼近絕對零度，親手敲碎自然界左右對稱的信仰",
      en: "Chilling Cobalt-60 Shattered Nature's Mirror Symmetry"
    },
    story: {
      zh: "眾人理所當然以為物理定律分不清左右手，楊振寧與李政道大膽質疑弱交互作用或許無人檢查過。吳健雄攜手低溫組將鈷六十核冷卻至約 0.01 K 並用磁場對齊，結果電子明確偏好同一側噴出，震驚整個物理界。",
      en: "Physics long took mirror symmetry for granted until Chen-Ning Yang and Tsung-Dao Lee noted nobody had tested it in weak decay. Cooling cobalt-60 near 0.01 K to align its nuclei, Chien-Shiung Wu's team caught electrons streaming preferentially one way—proving nature tells left from right."
    },
    source: {
      zh: "1957 年 · 美國國家標準局／哥倫比亞大學 · 吳健雄團隊（李政道、楊振寧理論）",
      en: "1957 · NBS / Columbia · Chien-Shiung Wu et al. (Yang & Lee theory)"
    },
    query: "Chien-Shiung Wu 1957 cobalt-60 parity violation Yang Lee NBS"
  },
  {
    id: "quarks-fractional-puzzle",
    year: "1964",
    tag: "physics",
    title: {
      zh: "面對滿天飛舞的「粒子動物園」，兩人冒險提出分數電荷的夸克拼圖",
      en: "Taming a Particle Zoo With Unheard-Of Fractional Charges"
    },
    story: {
      zh: "加速器撞出數十種短命強子讓粒子清單膨脹成失控動物園。蓋爾曼與茲韋克分別提出只需更小的三種分數電荷單元便能拼出所有圖形，當時許多權威僅當成方便的帳冊符號，沒想到它們竟真是物質更深一層的積木。",
      en: "As accelerators spat out dozens of short-lived particles, Murray Gell-Mann and George Zweig independently proposed that fractional-charge building blocks—quarks, or 'aces'—arranged the chaos into tidy triangles. Dismissed at first as mere math tricks, quarks later proved stubbornly real."
    },
    source: {
      zh: "1964 年 · 加州理工學院／CERN · 默里·蓋爾曼與喬治·茲韋克",
      en: "1964 · Caltech / CERN · Murray Gell-Mann & George Zweig"
    },
    query: "Murray Gell-Mann George Zweig 1964 quarks aces fractional charge"
  },
  {
    id: "slac-proton-hearts",
    year: "1968",
    tag: "physics",
    title: {
      zh: "把電子衝過三公里長直線管撞進質子，猛烈反彈重演了拉塞福時刻",
      en: "Sharp Electron Rebounds Echoed Rutherford Inside Every Proton"
    },
    story: {
      zh: "如果質子內部像果凍般軟綿均勻，高速電子應該直接穿過去。但在史丹佛三公里直線加速器裡，弗里德曼、肯德爾與泰勒驚訝抓到大批大幅轉彎的回彈，宛如重演金箔實驗，證實質子裡面藏著堅硬的點狀夸克核心。",
      en: "Smooth, jelly-like protons should let high-energy electrons pass straight through. At Stanford's two-mile linear accelerator, Jerome Friedman, Henry Kendall, and Richard Taylor caught far too many sharp wide-angle rebounds—replaying Rutherford's gold foil shock inside the proton itself."
    },
    source: {
      zh: "1968 年 · 史丹佛直線加速器中心 · 弗里德曼、肯德爾與泰勒",
      en: "1968 · SLAC, Stanford · Friedman, Kendall & Taylor"
    },
    query: "SLAC 1968 deep inelastic scattering quarks Friedman Kendall Taylor"
  },
  {
    id: "j-psi-november-weekend",
    year: "1974",
    tag: "physics",
    title: {
      zh: "東西岸兩座實驗室在同一個週末，撞出壽命長得離譜的「雙名字」粒子",
      en: "One Weekend Gave Particle Physics a Double-Named Revolution"
    },
    story: {
      zh: "十一月革命就此展開：東岸布魯克黑文的丁肇中團隊秘密壓著驚人窄峰數據複查，同一週末西岸史丹佛的里克特也在對撞機撞見同一顆壽命異常長千倍的粒子。兩邊匆匆連夜對齊發表，聯手命名 J/ψ 確認魅夸克存在。",
      en: "During one electric November weekend, Samuel Ting's Brookhaven team and Burton Richter's SLAC collider crew independently announced the exact same unexpectedly long-lived particle. Lived roughly a thousand times longer than expected, the double-named J/ψ sealed the reality of quarks and charm."
    },
    source: {
      zh: "1974 年 · 布魯克黑文與 SLAC · 丁肇中團隊與伯頓·里克特團隊",
      en: "1974 · Brookhaven & SLAC · Samuel Ting & Burton Richter teams"
    },
    query: "November Revolution 1974 J psi meson Samuel Ting Burton Richter charm"
  },
  {
    id: "higgs-five-sigma-bump",
    year: "2012",
    tag: "physics",
    title: {
      zh: "等待四十八年的一小撮數據隆起，讓賦予萬物重量的場正式落袋",
      en: "A Tiny 125 GeV Bump Ended a Forty-Eight-Year Hunt for Mass"
    },
    story: {
      zh: "1964 年幾份極短論文為了解釋基本粒子為何有質量，設想宇宙彌漫著看不見的能量場。半世紀後歐洲核子研究組織大強子對撞機的兩組獨立偵測器 ATLAS 與 CMS 都在 125 GeV 處跳出五倍標準差隆起，讓希格斯玻色子現身。",
      en: "Nearly 48 years after brief 1964 papers proposed an invisible field giving elementary particles their mass, both ATLAS and CMS at CERN's Large Hadron Collider spotted the same clean five-sigma bump near 125 GeV—confirming the Higgs boson inside trillions of collisions."
    },
    source: {
      zh: "2012 年 · 瑞士日內瓦 CERN · ATLAS 與 CMS 合作團隊",
      en: "2012 · CERN, Geneva · ATLAS & CMS Collaborations"
    },
    query: "CERN Higgs boson July 4 2012 ATLAS CMS 125 GeV five sigma"
  },
  {
    id: "meissner-flux-expulsion",
    year: "1933",
    tag: "physics",
    title: {
      zh: "以為超導體只會凍結磁力線，沒想到它乾脆把整個磁場推出了體外",
      en: "Superconductors Didn't Trap Magnetism—They Kicked It Out"
    },
    story: {
      zh: "先前人人以為超導只是「零電阻」，降溫後應把原有磁場鎖死在金屬內部。但邁斯納與奧克森菲爾德在錫與鉛晶體降到臨界溫度時，竟見磁力線被徹底排擠而出，證明超導是一種主動抗磁的嶄新量子態。",
      en: "Zero resistance alone predicted a cooling superconductor should freeze an existing magnetic field inside. Instead, Walther Meissner and Robert Ochsenfeld watched tin and lead actively eject magnetic field lines upon cooling—proving superconductivity is a distinct thermodynamic quantum phase."
    },
    source: {
      zh: "1933 年 · 柏林帝國物理技術研究所 · 邁斯納與奧克森菲爾德",
      en: "1933 · PTR, Berlin · Walther Meissner & Robert Ochsenfeld"
    },
    query: "Meissner Ochsenfeld 1933 flux expulsion superconductor Berlin"
  },
  {
    id: "esaki-quantum-tunneling",
    year: "1957",
    tag: "physics",
    title: {
      zh: "追查高摻雜鍺二極體「往後漏電」的毛病，抓出穿牆而過的電子波",
      en: "Debugging a 'Leaky' Diode Caught Electrons Tunneling Through Walls"
    },
    story: {
      zh: "在東京索尼研究半導體瑕疵時，江崎玲於奈困惑地發現摻雜過濃的鍺二極體電流居然會隨升壓反常下滑。深入排查後確認這並非瑕疵，而是電子憑量子穿隧直接貫穿能障，讓他抱回史上少見從企業良率排錯奪得的諾貝爾獎。",
      en: "Investigating weirdly behaving heavily doped germanium diodes at Sony in Tokyo, Leo Esaki noticed current actually fell as forward voltage rose across a narrow window. The 'defect' proved to be direct quantum tunneling through a solid barrier—turning troubleshooting into a Nobel Prize."
    },
    source: {
      zh: "1957 年 · 東京索尼公司 · 江崎玲於奈",
      en: "1957 · Sony (Tokyo Tsushin Kogyo) · Leo Esaki"
    },
    query: "Leo Esaki 1957 Sony germanium tunnel diode negative resistance"
  },
  {
    id: "maiman-pink-ruby-laser",
    year: "1960",
    tag: "physics",
    title: {
      zh: "當競爭者都嫌粉紅紅寶石沒戲，他套上螺旋閃光燈點燃第一道雷射光",
      en: "A Tiny Pink Ruby Inside a Flashlamp Fired the First Laser"
    },
    story: {
      zh: "當大型實驗室押注氣體媒介並把人工紅寶石評為不可行時，梅曼在加州休斯實驗室細算能階壽命，把一小截紅寶石棒塞進攝影級螺旋閃光燈裡。1960 年 5 月 16 日，一束相干亮紅脈衝光劃破長空，開啟雷射時代。",
      en: "While well-funded rivals chased gas tubes and dismissed synthetic ruby as hopeless, Theodore Maiman recalculated its energy levels and slipped a small pink ruby cylinder inside a coiled flashlamp. On May 16, 1960, a crisp burst of coherent red light signaled the first working laser."
    },
    source: {
      zh: "1960 年 · 美國加州馬里布休斯實驗室 · 西奧多·梅曼",
      en: "1960 · Hughes Research Labs, Malibu · Theodore H. Maiman"
    },
    query: "Theodore Maiman May 16 1960 ruby flashlamp first working laser Hughes"
  },
  {
    id: "josephson-tunneling-debate",
    year: "1962",
    tag: "physics",
    title: {
      zh: "二十二歲研究生的零電壓超導穿隧，曾遭諾貝爾得主在會場當面反駁",
      en: "A Grad Student's Zero-Voltage Current Survived a Laureate's Challenge"
    },
    story: {
      zh: "劍橋研究生約瑟夫森算出成對電子能在毫無電壓的情況下穿過絕緣薄層流動。這番預測起初連電晶體與超導理論巨擘巴丁也在國際會議上公開搖頭否定，但短短數月後貝爾實驗室的測得訊號證實年輕人全對了。",
      en: "At twenty-two, Cambridge grad student Brian Josephson calculated that paired superconducting electrons could tunnel smoothly across a thin insulator with zero voltage drop. Nobel laureate John Bardeen publicly disputed the claim at a conference—only for experiments to confirm it within months."
    },
    source: {
      zh: "1962 年 · 劍橋 · 布萊恩·約瑟夫森",
      en: "1962 · Cambridge · Brian D. Josephson"
    },
    query: "Brian Josephson 1962 superconducting tunneling John Bardeen debate"
  },
  {
    id: "klitzing-flat-staircase",
    year: "1980",
    tag: "physics",
    title: {
      zh: "格勒諾布爾的深夜值班，看著電阻停在只由宇宙常數決定的死平台階上",
      en: "A Midnight Shift Froze Resistance Onto Universal Staircases"
    },
    story: {
      zh: "在法國格勒諾布爾高磁場實驗室深夜輪班時，克利青把矽晶片冷卻至液氦溫度並推至約十八特斯拉強磁場。霍爾電阻竟不再隨雜質起伏，反而死死卡在由普朗克常數與電子電荷唯一決定的平坦階梯上，改寫國際計量基準。",
      en: "During a late-night run in Grenoble, Klaus von Klitzing chilled a silicon MOSFET inside roughly 18-tesla fields and saw Hall resistance lock onto dead-flat plateaus oblivious to crystal dirt. Fixed purely by Planck's constant and electron charge, the effect redefined electrical standards."
    },
    source: {
      zh: "1980 年 · 法國格勒諾布爾 · 克勞斯·馮·克利青",
      en: "1980 · Grenoble, France · Klaus von Klitzing"
    },
    query: "Klaus von Klitzing February 1980 Grenoble quantum Hall effect plateau"
  },
  {
    id: "bednorz-muller-ceramic",
    year: "1986",
    tag: "physics",
    title: {
      zh: "繞開金屬轉攻冷門脆弱陶瓷氧化物，一舉撞破冰封十多年的 23 K 天花板",
      en: "Brittle Ceramic Oxides Shattered the Decades-Old Superconductor Ceiling"
    },
    story: {
      zh: "多年來物理界公認高溫超導只會藏在金屬合金裡，而且溫度難越 23 K。IBM 蘇黎世的貝德諾茲與繆勒冒冷門風險測試平日被當絕緣體的銅酸鹽陶瓷，竟迎來約 35 K 的電阻驟降，引爆遍及全球的陶瓷超導熱潮。",
      en: "Assuming superconductors had to be metallic, researchers spent over a decade stuck near 23 K. At IBM Zurich, Georg Bednorz and K. Alex Müller risked testing brittle copper-oxide ceramics more often treated as insulators—watching resistance plummet around 35 K and sparking a global race."
    },
    source: {
      zh: "1986 年 · IBM 蘇黎世研究實驗室 · 貝德諾茲與繆勒",
      en: "1986 · IBM Zurich Research Laboratory · J. Georg Bednorz & K. Alex Müller"
    },
    query: "Bednorz Muller 1986 IBM Zurich high-Tc ceramic oxide superconductor 35 K"
  },
  {
    id: "nakamura-gallium-nitride",
    year: "1993",
    tag: "physics",
    title: {
      zh: "頂著公司勒令停工的壓力改裝管爐，硬是在氮化鎵上點亮最後一顆藍光 LED",
      en: "Defying Company Orders Conquered the Missing Blue LED"
    },
    story: {
      zh: "紅光與綠光 LED 早早問世，唯獨合成白光必備的高亮度藍光卡關三十年。身處德島鄉間小廠的中村修二不顧上級通知停做，親自焊接改裝雙氣流反應爐攻克氮化鎵晶膜瑕疵，為全球照明省下龐大電力。",
      en: "Red and green LEDs existed for decades, yet bright blue—the final piece for energy-saving white light—resisted major labs worldwide. Ignoring company orders to stop, Shuji Nakamura rebuilt a two-flow reactor himself in Tokushima to tame gallium nitride crystals and unlock the blue LED."
    },
    source: {
      zh: "1993 年 · 日本德島日亞化學 · 中村修二",
      en: "1993 · Tokushima, Japan · Shuji Nakamura (Nichia)"
    },
    query: "Shuji Nakamura 1993 Nichia Tokushima gallium nitride blue LED two-flow"
  },
  {
    id: "bose-einstein-170nk",
    year: "1995",
    tag: "physics",
    title: {
      zh: "七十一年前從達卡寄出的信紙成真：兩千顆銣原子冷成一朵共同呼吸的巨波",
      en: "Chilling Atoms to 170 Nanokelvin Turned a 1924 Letter Into Matter"
    },
    story: {
      zh: "1924 年印度學者玻色將無人理會的統計論文寄給愛因斯坦，兩人推算出極低溫氣體會塌縮進同一量子態。七十一年後，康奈爾與威曼在科羅拉多將銣原子冷卻至 170 nK，親眼拍下這團宏觀物質波。",
      en: "Seventy-one years after Satyendra Nath Bose mailed an overlooked photon-counting paper from Dhaka to Einstein, Eric Cornell and Carl Wieman chilled roughly 2,000 rubidium atoms to 170 nanokelvin in Boulder—snapping the first image of atoms collapsing into a single giant quantum wave."
    },
    source: {
      zh: "1995 年 · 美國科羅拉多大學 JILA · 康奈爾與威曼團隊（源於 1924 年玻色—愛因斯坦預言）",
      en: "1995 · JILA, Boulder · Eric Cornell & Carl Wieman (predicted 1924 by Bose & Einstein)"
    },
    query: "Bose Einstein condensate June 1995 JILA Cornell Wieman 170 nanokelvin rubidium"
  },
  {
    id: "boyle-lichen-indicator",
    year: "1664",
    tag: "chemistry",
    title: {
      zh: "把紫羅蘭汁滴進試液，替酸與鹼畫出會變色的紅藍界線",
      en: "Violet Syrup Turned Acid-Base Testing Into a Color Signal"
    },
    story: {
      zh: "波以耳在《關於顏色的實驗與思考》中系統整理植物萃取液遇酸變紅、遇鹼變綠或變藍的現象，將石蕊與紫羅蘭汁變成標準檢驗紙，開啟化學分析最直覺的酸鹼指標工具。",
      en: "In Experiments and Considerations Touching Colours (1664), Robert Boyle systematically documented plant extracts such as violet syrup and litmus changing color in acids versus alkalis, standardizing the chemical indicator."
    },
    source: {
      zh: "1664 · 倫敦 · Robert Boyle《關於顏色的實驗與思考》",
      en: "1664 · London · Robert Boyle, Experiments and Considerations Touching Colours"
    },
    query: "Robert Boyle 1664 acid base indicator violet syrup litmus Colours"
  },
  {
    id: "prussian-blue-contaminated-potash",
    year: "1706",
    tag: "chemistry",
    title: {
      zh: "想調胭脂紅卻借來髒鉀鹼，整鍋意外翻成普魯士藍",
      en: "Borrowed Contaminated Potash Turned Red Cochineal Into Prussian Blue"
    },
    story: {
      zh: "柏林顏料師迪斯巴赫想做紅色胭脂蟲色澱，卻缺乾淨鉀鹼，轉向煉金師迪佩爾借來曾蒸餾動物血油的廢鉀鹼。混合鐵鹽後紅料沒現身，反倒沉澱出史上第一種現代合成顏料——普魯士藍。",
      en: "Berlin colormaker Johann Jacob Diesbach ran short of potash while making cochineal red lake and borrowed alkali tainted with animal oil from Johann Dippel. Mixed with iron sulfate, the batch yielded deep Prussian blue—the first modern synthetic pigment."
    },
    source: {
      zh: "1706 · 柏林 · Johann Jacob Diesbach & Johann Konrad Dippel",
      en: "1706 · Berlin · Johann Jacob Diesbach & Johann Konrad Dippel"
    },
    query: "Prussian blue 1704 1706 Johann Jacob Diesbach Dippel cochineal"
  },
  {
    id: "cobalt-goblin-ore",
    year: "1735",
    tag: "chemistry",
    title: {
      zh: "被礦工怪罪於地精的藍玻璃金屬：鈷",
      en: "The Goblin Ore That Turned Glass Blue: Cobalt"
    },
    story: {
      zh: "薩克森礦工常罵某種含砷礦石害人中毒又煉不出銀，稱其為「地精礦」（Kobold）。瑞典化學家布蘭特證明這種礦石含有全新的金屬鈷，正是讓玻璃與瓷釉泛藍的真正主角。",
      en: "Saxony miners blamed toxic arsenic-bearing ores on mischievous goblins called Kobolds when silver smelting failed. Swedish chemist Georg Brandt showed the ore contained a distinct metal, cobalt, responsible for deep blue glass."
    },
    source: {
      zh: "1735 · 斯德哥爾摩 · Georg Brandt",
      en: "1735 · Stockholm · Georg Brandt"
    },
    query: "Georg Brandt cobalt 1735 kobold goblin ore blue glass discovery"
  },
  {
    id: "platinum-little-silver",
    year: "1748",
    tag: "chemistry",
    title: {
      zh: "曾被倒進河裡防偽造的「小銀塊」：鉑",
      en: "The Heavy \"Little Silver\" Once Dumped Into Rivers: Platinum"
    },
    story: {
      zh: "南美金礦工人嫌一種極重、熔不掉的灰白金屬沒用，西班牙官員甚至曾下令丟棄以免拿去偽造金幣。烏略亞在 1748 年航海報告詳述這種「小銀」（platina），讓歐洲化學界認識到鉑。",
      en: "Spanish colonial miners dismissed an unmeltable heavy gray metal as a nuisance, and officials reportedly dumped it to prevent coin counterfeiting. Antonio de Ulloa published the first detailed European account of \"platina\" in 1748."
    },
    source: {
      zh: "1748 · 馬德里 · Antonio de Ulloa《南美紀行》",
      en: "1748 · Madrid · Antonio de Ulloa, Relación histórica"
    },
    query: "Antonio de Ulloa 1748 platinum platina discovery Spanish America"
  },
  {
    id: "nickel-devils-copper",
    year: "1751",
    tag: "chemistry",
    title: {
      zh: "煉不出銅的「魔鬼之銅」逼出新元素：鎳",
      en: "The \"Devil's Copper\" That Yielded Nickel"
    },
    story: {
      zh: "紅棕色的 Kupfernickel 礦看似銅礦卻怎麼也煉不出銅，被礦工怨為「魔鬼的銅」。瑞典礦物學家克隆斯特從中提煉出堅硬的銀白金屬，保留後半個詞命名為鎳。",
      en: "Reddish Kupfernickel ore fooled German miners into cursing it as \"devil's copper\" when it yielded no copper at all. Axel Fredrik Cronstedt extracted a hard white metal from it in 1751 and named it nickel."
    },
    source: {
      zh: "1751 · 瑞典 · Axel Fredrik Cronstedt",
      en: "1751 · Sweden · Axel Fredrik Cronstedt"
    },
    query: "Axel Fredrik Cronstedt nickel 1751 Kupfernickel discovery"
  },
  {
    id: "hydrogen-inflammable-air",
    year: "1766",
    tag: "chemistry",
    title: {
      zh: "鐵釘丟進酸液冒出的「可燃空氣」：氫",
      en: "Metal Dropped in Acid Released \"Inflammable Air\": Hydrogen"
    },
    story: {
      zh: "卡文迪什把鋅、鐵和錫丟進酸中，收集到一種極輕且一點即燃的氣體「可燃空氣」。十五年後他又證實這種氣體燃燒會生成水，徹底動搖水是基本元素的舊觀念。",
      en: "Henry Cavendish dissolved zinc, iron, and tin in acid to isolate an ultralight, explosive gas he called \"inflammable air.\" He later proved burning it produced water, overturning water's status as an indivisible element."
    },
    source: {
      zh: "1766 · 倫敦皇家學會 · Henry Cavendish《論人造空氣》",
      en: "1766 · Royal Society, London · Henry Cavendish, On Factitious Airs"
    },
    query: "Henry Cavendish 1766 hydrogen inflammable air water synthesis"
  },
  {
    id: "soda-water-brewery-vat",
    year: "1767",
    tag: "chemistry",
    title: {
      zh: "把一碗清水吊在啤酒發酵槽上方，接出了現代氣泡水",
      en: "Hanging Water Over a Brewery Vat Invented Soda Water"
    },
    story: {
      zh: "住得離里茲酒廠很近的普利斯特里，把一碗清水懸在翻滾發酵的麥芽槽上方，觀察到逸散的「固定空氣」（二氧化碳）溶進水裡，帶來微酸跳躍的氣泡感，替全球汽水產業開了先河。",
      en: "Living beside a Leeds brewery, Joseph Priestley suspended a bowl of water over fermenting malt vats and saw escaping \"fixed air\" (CO2) dissolve into tangy effervescence, laying the groundwork for carbonated drinks."
    },
    source: {
      zh: "1767 · 英國里茲 · Joseph Priestley",
      en: "1767 · Leeds, England · Joseph Priestley"
    },
    query: "Joseph Priestley 1767 carbonated soda water Leeds brewery fixed air"
  },
  {
    id: "nitrogen-noxious-air",
    year: "1772",
    tag: "chemistry",
    title: {
      zh: "老鼠耗光氧氣後留下的那瓶「窒息空氣」：氮",
      en: "The \"Noxious Air\" Left Behind in a Sealed Jar: Nitrogen"
    },
    story: {
      zh: "拉塞福把老鼠關進密閉空氣，再用苛性鉀吸掉二氧化碳，剩餘氣體立刻熄滅蠟燭並讓動物窒息。這個曾被當成廢氣的成分，其實佔據地球大氣近五分之四。",
      en: "Daniel Rutherford sealed a mouse in a jar, scrubbed out carbon dioxide with caustic potash, and found the leftover gas snuffed flames instantly. That \"noxious air\" turned out to be nitrogen, nearly four-fifths of Earth's atmosphere."
    },
    source: {
      zh: "1772 · 愛丁堡大學 · Daniel Rutherford 博士論文",
      en: "1772 · University of Edinburgh · Daniel Rutherford, MD thesis"
    },
    query: "Daniel Rutherford 1772 nitrogen noxious air Edinburgh discovery"
  },
  {
    id: "oxygen-burning-glass",
    year: "1774",
    tag: "chemistry",
    title: {
      zh: "放大鏡烤紅氧化汞，蠟燭燒出耀眼白光：氧",
      en: "Sunlight Focused on Mercuric Oxide Unleashed Oxygen"
    },
    story: {
      zh: "普利斯特里用聚光透鏡加熱氧化汞粉末，收集到讓燭焰暴亮、老鼠多活兩倍時間的氣體（舍勒稍早亦獨立製得）。他誤以為那是「去燃素空氣」，後來才由拉瓦節定名為氧。",
      en: "Joseph Priestley focused sunlight onto mercuric oxide and captured a gas that made candles flare fiercely and kept a mouse alive longer, unaware Carl Scheele had made it slightly earlier. Lavoisier later named it oxygen."
    },
    source: {
      zh: "1774 · 英國威爾特郡 · Joseph Priestley",
      en: "1774 · Calne, Wiltshire · Joseph Priestley"
    },
    query: "Joseph Priestley 1774 oxygen mercuric oxide burning glass Scheele"
  },
  {
    id: "chlorine-bleached-flowers",
    year: "1774",
    tag: "chemistry",
    title: {
      zh: "讓鮮花與綠葉一夜褪色的黃綠刺鼻氣體：氯",
      en: "The Yellow-Green Gas That Bleached Flowers White: Chlorine"
    },
    story: {
      zh: "舍勒將二氧化錳與鹽酸共熱，放出令人嗆咳的黃綠氣體，連放進瓶裡的鮮花都被漂成慘白。當時他以為那是含氧化合物，直到 1810 年戴維才確認它是獨立元素氯。",
      en: "Carl Wilhelm Scheele heated manganese dioxide with hydrochloric acid and released a choking yellow-green gas that bleached fresh flowers and green leaves pale. Humphry Davy finally recognized it as the element chlorine in 1810."
    },
    source: {
      zh: "1774 · 瑞典烏普薩拉 · Carl Wilhelm Scheele",
      en: "1774 · Uppsala, Sweden · Carl Wilhelm Scheele"
    },
    query: "Carl Wilhelm Scheele 1774 chlorine discovery manganese dioxide"
  },
  {
    id: "lavoisier-combustion-mass",
    year: "1774",
    tag: "chemistry",
    title: {
      zh: "密封加熱錫塊稱重，燒毀了百年「燃素說」",
      en: "Weighing Heated Tin in Sealed Glass Killed Phlogiston"
    },
    story: {
      zh: "拉瓦節把錫塊封進玻璃瓶煅燒並精準秤重：整瓶總重量絲毫未變，變重的金屬灰正好等於少掉的空氣。這場「算帳式」實驗推翻燃素說，確立質量守恆與現代燃燒觀。",
      en: "Antoine Lavoisier calcined tin inside sealed retorts and found total vessel weight unchanged, while the gain in calx mass matched air lost inside. That careful balance sheet ended phlogiston theory and grounded mass conservation."
    },
    source: {
      zh: "1774 · 巴黎 · Antoine Lavoisier",
      en: "1774 · Paris · Antoine Lavoisier"
    },
    query: "Antoine Lavoisier 1774 sealed vessel tin calcination conservation of mass"
  },
  {
    id: "tellurium-problematic-gold",
    year: "1782",
    tag: "chemistry",
    title: {
      zh: "外西凡尼亞的「問題金礦」藏著類金屬：碲",
      en: "Transylvania's \"Problematic Gold\" Hid Tellurium"
    },
    story: {
      zh: "一塊亮晶晶的礦石怎麼都提不出預期含金量，被奧地利礦監稱作「問題金」。穆勒反覆檢測五十餘次才確認內含陌生元素，1798 年克拉普羅特以其拉丁語「大地」命名為碲。",
      en: "A glittering Transylvanian ore refused to yield the gold assays promised, earning the nickname \"problematic gold.\" Franz-Joseph Müller von Reichenstein isolated an unknown element in 1782, later named tellurium by Martin Klaproth."
    },
    source: {
      zh: "1782 · 外西凡尼亞錫比烏 · Franz-Joseph Müller von Reichenstein",
      en: "1782 · Sibiu, Transylvania · Franz-Joseph Müller von Reichenstein"
    },
    query: "Franz-Joseph Muller von Reichenstein 1782 tellurium aurum problematicum"
  },
  {
    id: "tungsten-wolfs-foam",
    year: "1783",
    tag: "chemistry",
    title: {
      zh: "會「吞掉錫」的黑礦石，煉出最耐高溫的金屬：鎢",
      en: "The \"Wolf Ore\" That Swallowed Tin Yielded Tungsten"
    },
    story: {
      zh: "黑鎢礦常混在錫礦裡讓熔煉產量大減，德國礦工罵它像狼吞食錫般難纏。西班牙艾魯雅兄弟用木炭還原出極重且極難熔化的新金屬鎢，後來撐起了燈絲與穿甲彈芯。",
      en: "Dark wolframite ruined tin smelting by forming thick slag, earning a name meaning \"wolf's foam.\" Brothers Juan José and Fausto Elhuyar reduced it with charcoal in 1783, isolating ultra-high-melting tungsten."
    },
    source: {
      zh: "1783 · 西班牙貝爾加拉 · Juan José & Fausto Elhuyar",
      en: "1783 · Bergara, Spain · Juan José & Fausto Elhuyar"
    },
    query: "Elhuyar brothers 1783 tungsten wolframite discovery Bergara"
  },
  {
    id: "volta-pile-frog-legs",
    year: "1800",
    tag: "chemistry",
    title: {
      zh: "反駁青蛙腿「動物電」，疊出人類第一顆電池",
      en: "Disputing Twitching Frog Legs Built the First Battery"
    },
    story: {
      zh: "伏打不相信加爾瓦尼所說的「動物電」，斷言電流源於兩種異種金屬接觸電解液。他將鋅片、銅片與鹽水紙板層層堆疊，端出了能持續供電的伏打堆。",
      en: "Disagreeing with Luigi Galvani's \"animal electricity\" in twitching frog legs, Alessandro Volta argued dissimilar metals drove the current. He stacked alternating zinc and copper discs with brine-soaked cloth to invent the voltaic pile."
    },
    source: {
      zh: "1800 · 帕維亞大學 · Alessandro Volta 致皇家學會信函",
      en: "1800 · University of Pavia · Alessandro Volta letter to Royal Society"
    },
    query: "Alessandro Volta 1800 voltaic pile Galvani frog legs electrochemistry"
  },
  {
    id: "niobium-museum-rock",
    year: "1801",
    tag: "chemistry",
    title: {
      zh: "大英博物館抽屜裡的美國礦石，藏了 43 年才正名：鈮",
      en: "A Connecticut Rock in the British Museum Hid Niobium"
    },
    story: {
      zh: "哈契特化驗大英博物館收藏的一塊康乃狄克州礦石，宣布發現新元素「鈳」，但學界一度誤認它與鉭是同一種。直到 1844 年羅斯徹底釐清差異，並重命名為鈮。",
      en: "Charles Hatchett analyzed a Connecticut mineral tucked inside the British Museum and proposed a new element, columbium. Peers long confused it with tantalum until Heinrich Rose separated the two in 1844 and named it niobium."
    },
    source: {
      zh: "1801 · 倫敦大英博物館 · Charles Hatchett",
      en: "1801 · British Museum, London · Charles Hatchett"
    },
    query: "Charles Hatchett 1801 columbium niobium British Museum Heinrich Rose"
  },
  {
    id: "cobalt-blue-thenard",
    year: "1802",
    tag: "chemistry",
    title: {
      zh: "塞夫爾瓷窯裡燒出的耐曬礦物藍，點亮印象派的晴空",
      en: "Sèvres Porcelain Experiments Created Fadeproof Cobalt Blue"
    },
    story: {
      zh: "為尋找比青金石便宜又耐高溫的藍色瓷釉，泰納爾把氧化鈷與氧化鋁一起煆燒，調出極致純淨、歷經烈日都不褪色的鈷藍，很快就成了莫內與雷諾瓦畫布上的常客。",
      en: "Tasked with finding a heat-stable blue glaze cheaper than lapis lazuli for Sèvres porcelain, Louis Jacques Thénard calcined cobalt oxide with alumina in 1802, yielding vivid, lightfast cobalt blue prized by Impressionists."
    },
    source: {
      zh: "1802 · 巴黎塞夫爾瓷廠 · Louis Jacques Thénard",
      en: "1802 · Sèvres, Paris · Louis Jacques Thénard"
    },
    query: "Louis Jacques Thenard 1802 cobalt blue Sevres porcelain alumina"
  },
  {
    id: "dalton-whole-number-atoms",
    year: "1803",
    tag: "chemistry",
    title: {
      zh: "研究天氣與氣體溶解度，竟畫出第一張原子量表",
      en: "Studying Rain and Gas Solubility Produced the First Atomic Weights"
    },
    story: {
      zh: "道爾頓原是曼徹斯特的氣象迷，為了解釋為何不同氣體在水中溶解度差很大，他推論物質由質量固定、按簡單整數比結合的原子構成，寫下現代化學第一份原子量表。",
      en: "While investigating atmospheric moisture and why gases dissolve unevenly in water, John Dalton reasoned elements combine in small whole-number ratios of indivisible atoms. His 1803 notes introduced chemistry's first table of relative atomic weights."
    },
    source: {
      zh: "1803 · 曼徹斯特 · John Dalton 實驗室筆記",
      en: "1803 · Manchester · John Dalton laboratory notebook"
    },
    query: "John Dalton 1803 atomic theory relative atomic weights gas solubility"
  },
  {
    id: "sodium-potassium-electrolysis",
    year: "1807",
    tag: "chemistry",
    title: {
      zh: "用巨型電池電擊苛性鉀，跳出一顆在水上燃燒的銀球",
      en: "Electrocuting Potash Popped Out Metal That Burned on Water"
    },
    story: {
      zh: "戴維拿 250 對金屬板組成巨型伏打堆電擊微濕的苛性鉀，熔融處竟冒出光亮銀球，一碰水便四處竄逃並燃起紫火。幾天後他又用同法分離出鈉，把鹼金屬家族帶進實驗室。",
      en: "Humphry Davy wired a massive voltaic pile to damp potash and watched silvery globules skitter into lilac flame upon touching water. Days later he repeated the shock on caustic soda to isolate potassium and sodium."
    },
    source: {
      zh: "1807 · 倫敦皇家研究院 · Humphry Davy",
      en: "1807 · Royal Institution, London · Humphry Davy"
    },
    query: "Humphry Davy 1807 electrolysis potassium sodium Royal Institution"
  },
  {
    id: "alkaline-earth-amalgam",
    year: "1808",
    tag: "chemistry",
    title: {
      zh: "借來水銀當幫手，一年內連抓四種鹼土金屬",
      en: "A Mercury-Amalgam Trick Freed Four Metals in One Year"
    },
    story: {
      zh: "單靠電解難分離石灰與苦土，戴維採納貝采里烏斯的建議改用水銀陰極形成汞齊，蒸乾水銀後在 1808 年接連分離出鈣、鍶、鋇與鎂四種金屬元素。",
      en: "When direct electrolysis failed on lime and magnesia, Humphry Davy adopted Jöns Jacob Berzelius's mercury-cathode amalgam method. Distilling away the mercury let him isolate calcium, strontium, barium, and magnesium in a single year."
    },
    source: {
      zh: "1808 · 倫敦皇家研究院 · Humphry Davy",
      en: "1808 · Royal Institution, London · Humphry Davy"
    },
    query: "Humphry Davy 1808 calcium magnesium strontium barium mercury amalgam"
  },
  {
    id: "avogadro-ignored-hypothesis",
    year: "1811",
    tag: "chemistry",
    title: {
      zh: "遭冷落近五十年的氣體假說，一夕解開分子式混亂",
      en: "The Gas Hypothesis Ignored for Nearly Half a Century"
    },
    story: {
      zh: "亞佛加厥提出「同溫同壓同體積的氣體含相同數目分子」，卻因當時學界不區分原子與分子而乏人問津。直到 1860 年卡爾斯魯厄會議由坎尼札羅翻出來，才統一了整個歐洲的化學式。",
      en: "Amedeo Avogadro proposed that equal gas volumes hold equal numbers of molecules under identical temperature and pressure, but peers blurred atoms and molecules and sidelined it. Nearly 50 years later Stanislao Cannizzaro revived it to end formula chaos."
    },
    source: {
      zh: "1811 · 杜林 · Amedeo Avogadro《物理雜誌》",
      en: "1811 · Turin · Amedeo Avogadro, Journal de Physique"
    },
    query: "Amedeo Avogadro 1811 hypothesis molecules Cannizzaro 1860 Karlsruhe"
  },
  {
    id: "selenium-chamber-sludge",
    year: "1817",
    tag: "chemistry",
    title: {
      zh: "硫酸廠鉛室底部的爛蘿蔔臭紅泥：硒",
      en: "Radish-Smelling Red Sludge in a Sulfuric Acid Vat: Selenium"
    },
    story: {
      zh: "貝采里烏斯與甘恩化驗硫酸工廠鉛室沉積的紅色殘渣，本以為是已知的碲，卻聞到刺鼻的爛蘿蔔味且性質迥異。他們命名其為硒，半世紀後它竟成了最早的光電轉換材料。",
      en: "Jöns Jacob Berzelius and Johan Gottlieb Gahn tested red sludge from a sulfuric acid lead chamber expecting tellurium, only to smell rotten radishes and detect an unknown element. Named selenium, it later became the first photoelectric sensor material."
    },
    source: {
      zh: "1817 · 瑞典格里普斯霍爾姆 · Jöns Jacob Berzelius & Johan Gottlieb Gahn",
      en: "1817 · Gripsholm, Sweden · Jöns Jacob Berzelius & Johan Gottlieb Gahn"
    },
    query: "Berzelius Gahn 1817 selenium discovery sulfuric acid red sludge"
  },
  {
    id: "soap-saponification-chevreul",
    year: "1823",
    tag: "chemistry",
    title: {
      zh: "拆解一鍋煮了千年的肥皂水，才搞懂甘油與脂肪酸鹽",
      en: "Decoding a Millennium-Old Soap Pot Revealed Triglyceride Chemistry"
    },
    story: {
      zh: "人類雖會拿動物油加灰水熬肥皂幾千年，卻以為只是油鹼相混。謝弗勒爾系統分析反應產物，證明脂肪會裂解成甘油與脂肪酸鈉鹽，正式催生現代脂質與界面活性劑化學。",
      en: "People boiled fat with lye for millennia assuming they simply combined, until Michel Eugène Chevreul proved fats split into glycerol and fatty acid salts. His 1823 monograph launched modern lipid and surfactant chemistry."
    },
    source: {
      zh: "1823 · 巴黎 · Michel Eugène Chevreul《動物性油脂研究》",
      en: "1823 · Paris · Michel Eugène Chevreul"
    },
    query: "Michel Eugene Chevreul 1823 saponification soap glycerol fatty acids"
  },
  {
    id: "faraday-benzene-whale-oil",
    year: "1825",
    tag: "chemistry",
    title: {
      zh: "鯨油照明氣瓶底的油漬，裝著有機化學的芳香核心：苯",
      en: "Oily Residue in Whale-Oil Gas Cylinders Held Benzene"
    },
    story: {
      zh: "法拉第受邀檢驗壓縮鯨油照明氣瓶底部冷卻析出的油狀殘液，蒸餾出一種六碳六氫的透明液體。它就是日後席捲染料、藥品與塑膠工業的核心骨架——苯。",
      en: "Michael Faraday inspected an oily condensate settling inside compressed whale-oil illuminating gas cylinders used in London homes. Distilling it yielded a clear hydrocarbon with equal parts carbon and hydrogen—benzene."
    },
    source: {
      zh: "1825 · 倫敦皇家研究院 · Michael Faraday《哲學彙刊》",
      en: "1825 · Royal Institution, London · Michael Faraday, Philosophical Transactions"
    },
    query: "Michael Faraday 1825 benzene whale oil gas cylinder isolation"
  },
  {
    id: "bromine-salt-marsh-brine",
    year: "1826",
    tag: "chemistry",
    title: {
      zh: "海鹽滷水倒進氯水，冒出暗紅發臭的液體元素：溴",
      en: "Chlorine Poured Into Salt-Marsh Brine Released Liquid Bromine"
    },
    story: {
      zh: "年僅 23 歲的巴拉爾把氯水倒進蒙佩利爾鹽田的剩餘滷水，原本只為檢測碘，卻析出散發惡臭的暗紅液體。它是除水銀外室溫唯一呈液態的非金屬元素溴（勒維格稍早亦曾分離）。",
      en: "While testing Montpellier salt-marsh brine for iodine, 23-year-old Antoine Jérôme Balard added chlorine water and extracted a pungent dark-red liquid. Bromine proved to be the only nonmetal liquid at room temperature (Carl Löwig also isolated it independently)."
    },
    source: {
      zh: "1826 · 法國蒙佩利爾 · Antoine Jérôme Balard",
      en: "1826 · Montpellier, France · Antoine Jérôme Balard"
    },
    query: "Antoine Jerome Balard 1826 bromine discovery salt marsh brine"
  },
  {
    id: "ultramarine-soda-furnace",
    year: "1826",
    tag: "chemistry",
    title: {
      zh: "把貴過黃金的阿富汗青金石，用蘇打與陶土燒進窯爐",
      en: "Baking Clay and Soda Recreated Priceless Ultramarine Blue"
    },
    story: {
      zh: "天然群青得從阿富汗青金石研磨，價格一度堪比黃金。法國懸賞六千法郎後，吉梅拿陶土、純鹼、硫磺與木炭高溫焙燒出等價的合成群青，把最昂貴的天空藍解放到每本兒童畫冊。",
      en: "Natural ultramarine ground from Afghan lapis lazuli once rivaled gold in price. Answering a 6,000-franc French prize, Jean-Baptiste Guimet baked clay, soda ash, sulfur, and charcoal in 1826 to produce synthetic ultramarine."
    },
    source: {
      zh: "1826 · 法國土魯斯／里昂 · Jean-Baptiste Guimet",
      en: "1826 · Toulouse & Lyon · Jean-Baptiste Guimet"
    },
    query: "Jean-Baptiste Guimet 1826 synthetic ultramarine 6000 franc prize"
  },
  {
    id: "vanadium-rediscovery",
    year: "1830",
    tag: "chemistry",
    title: {
      zh: "被朋友一句話潑冷水埋沒 29 年的金屬：釩",
      en: "Dismissed by a Friend for 29 Years: Vanadium"
    },
    story: {
      zh: "西班牙裔礦物學家德爾里奧 1801 年已在墨西哥鉛礦找到新元素，卻遭同事誤判只是鉻而放棄主張。直到 1830 年塞夫斯特倫在瑞典鐵渣重新發現它，這才以北歐女神之名定為釩。",
      en: "Andrés Manuel del Río discovered element 23 in Mexican lead ore in 1801, yet backed down after a chemist mistakenly dismissed it as chromium. Nils Gabriel Sefström rediscovered it in Swedish iron ore in 1830, naming it vanadium."
    },
    source: {
      zh: "1830 · 瑞典斯德哥爾摩 · Nils Gabriel Sefström（源自 del Río 1801）",
      en: "1830 · Stockholm · Nils Gabriel Sefström (after del Río, 1801)"
    },
    query: "vanadium del Rio 1801 Sefstrom 1830 rediscovery Wohler"
  },
  {
    id: "contact-process-sulfuric",
    year: "1831",
    tag: "chemistry",
    title: {
      zh: "醋商遞出的白金觸媒專利，養出產量稱霸全球的工業硫酸",
      en: "A Vinegar Merchant's Platinum Patent Powered Modern Sulfuric Acid"
    },
    story: {
      zh: "布里斯托的醋商菲利普斯在 1831 年申請專利，主張將二氧化硫與空氣吹過灼熱白金絲就能氧化製硫酸。這套構想數十年後蛻變成接觸法，供應當今化肥與煉油最基礎的大宗酸品。",
      en: "Bristol vinegar merchant Peregrine Phillips patented passing sulfur dioxide and air over heated platinum wire in 1831. Refined decades later into the contact process, it supplies the world's highest-volume industrial acid."
    },
    source: {
      zh: "1831 · 英國布里斯托 · Peregrine Phillips 專利",
      en: "1831 · Bristol, England · Peregrine Phillips patent"
    },
    query: "Peregrine Phillips 1831 contact process sulfuric acid platinum patent"
  },
  {
    id: "daguerreotype-mercury-cupboard",
    year: "1835",
    tag: "chemistry",
    title: {
      zh: "忘在化學藥櫃裡的曝光銀版，據稱被碎水銀溫度計顯出影像",
      en: "Mercury Fumes in a Cupboard Reportedly Developed the First Photo"
    },
    story: {
      zh: "達蓋爾把一張曝光不足、看似空白的碘化銀銅版收進藥品櫃過夜，隔天赫然看見清晰畫面。據其事後敘述，竟是櫃內破裂溫度計逸出的汞蒸氣讓潛影現形，加速了銀版攝影術問世。",
      en: "When Louis Daguerre tucked an apparently blank underexposed iodized silver plate into a chemical cupboard overnight, a crisp image emerged by morning. He later credited mercury vapors from a broken thermometer for revealing the latent photograph."
    },
    source: {
      zh: "1835 · 巴黎 · Louis Daguerre",
      en: "1835 · Paris · Louis Daguerre"
    },
    query: "Louis Daguerre 1835 mercury thermometer cupboard latent image daguerreotype"
  },
  {
    id: "dry-ice-liquid-co2",
    year: "1835",
    tag: "chemistry",
    title: {
      zh: "打開高壓液態二氧化碳鋼瓶，噴出一陣零下 78 度的乾冰雪",
      en: "Opening a Liquid CO2 Cylinder Sprayed Solid \"Dry Ice\" Snow"
    },
    story: {
      zh: "法國發明家蒂洛里耶成功壓縮出液態二氧化碳，一扭開氣閥，驟然蒸發吸熱竟將剩餘液體瞬間凍成白色粉末狀固體（-78.5 °C），這就是不留水漬、直接昇華的乾冰。",
      en: "Adrien-Jean-Pierre Thilorier cracked open a pressurized cylinder of liquid carbon dioxide in 1835; rapid expansion froze the remaining stream into crisp white \"snow\" at -78.5 °C—dry ice that sublimes without melting."
    },
    source: {
      zh: "1835 · 巴黎 · Adrien-Jean-Pierre Thilorier",
      en: "1835 · Paris · Adrien-Jean-Pierre Thilorier"
    },
    query: "Adrien-Jean-Pierre Thilorier 1835 dry ice solid carbon dioxide"
  },
  {
    id: "galvanized-iron-zinc-bath",
    year: "1837",
    tag: "chemistry",
    title: {
      zh: "把鐵器浸進熔融鋅鍋，替鐵橋與屋頂穿上替死鎧甲",
      en: "Dipping Iron in Molten Zinc Invented Sacrificial Rust Armor"
    },
    story: {
      zh: "法國工程師索雷爾在巴黎取得熱浸鍍鋅專利，讓更活潑的鋅層搶在鐵之前氧化消耗。他借用義大利學者加爾瓦尼之名，讓今日護欄、水桶與鋼構得以長年對抗風雨。",
      en: "Stanislas Sorel patented hot-dip galvanizing in Paris, coating iron in molten zinc so the more reactive metal corrodes sacrificially first. Named in homage to Luigi Galvani, the process still shields roofs, guardrails, and steel towers."
    },
    source: {
      zh: "1837 · 巴黎 · Stanislas Sorel 專利",
      en: "1837 · Paris · Stanislas Sorel patent"
    },
    query: "Stanislas Sorel 1837 galvanization zinc coating iron patent"
  },
  {
    id: "cyanotype-blueprint-iron",
    year: "1842",
    tag: "chemistry",
    title: {
      zh: "只想輕鬆複印數學筆記，曬出一整世紀的工程「藍圖」",
      en: "Copying Math Notes Invented the Architectural Blueprint"
    },
    story: {
      zh: "天文學家約翰・赫雪爾為了大量抄錄計算表，將檸檬酸鐵銨與鐵氰化鉀塗在紙上曬太陽，水洗後竟浮現深邃的普魯士藍影像與白字。這種廉價穩定的氰版法從此定義了建築藍圖。",
      en: "Looking for a quick way to copy mathematical tables, John Herschel brushed ammonium iron(III) citrate and potassium ferricyanide onto paper in sunlight. Washing revealed crisp white lines on deep Prussian blue—the cyanotype blueprint."
    },
    source: {
      zh: "1842 · 英國科林伍德 · John Herschel",
      en: "1842 · Collingwood, England · John Herschel"
    },
    query: "John Herschel 1842 cyanotype blueprint iron citrate ferricyanide"
  },
  {
    id: "baking-powder-allergy-bread",
    year: "1843",
    tag: "chemistry",
    title: {
      zh: "太太對酵母嚴重過敏，藥師調小蘇打與酒石酸烤出泡打粉",
      en: "A Wife's Yeast Allergy Sparked Modern Baking Powder"
    },
    story: {
      zh: "英國藥師伯德的妻子對酵母過敏無法吃普通麵包。1843 年他乾脆把小蘇打（碳酸氫鈉）、塔塔粉（酸劑）與澱粉混勻，遇水產氣撐鬆麵團，無酵母泡打粉從此進駐全球烘焙台。",
      en: "Because his wife suffered severe allergies to yeast, Birmingham chemist Alfred Bird blended baking soda, cream of tartar, and starch in 1843 to leaven bread with chemical CO2 alone—inventing modern baking powder."
    },
    source: {
      zh: "1843 · 英國伯明罕 · Alfred Bird",
      en: "1843 · Birmingham, England · Alfred Bird"
    },
    query: "Alfred Bird 1843 baking powder yeast allergy wife cream of tartar"
  },
  {
    id: "fluorescent-quinine-tonic",
    year: "1845",
    tag: "chemistry",
    title: {
      zh: "陽光斜照無色奎寧水，竟漾出一層詭麗的電光藍：螢光",
      en: "Sunlight Turned Colorless Quinine Water Electric Blue"
    },
    story: {
      zh: "約翰・赫雪爾盯著裝滿硫酸奎寧溶液（通寧水主成分）的玻璃杯，驚奇發現液面在日光斜射下透出奇異的蔚藍輝光。七年後斯托克斯釐清短波吸光轉長波放光原理，命名為「螢光」。",
      en: "John Herschel marveled as clear quinine sulfate tonic water shimmered vivid sky blue across its surface in oblique sunlight. George Stokes explained the wavelength shift in 1852 and coined the term \"fluorescence.\""
    },
    source: {
      zh: "1845 · 倫敦皇家學會 · John Herschel《哲學彙刊》",
      en: "1845 · Royal Society, London · John Herschel"
    },
    query: "John Herschel 1845 quinine tonic water fluorescence George Stokes"
  },
  {
    id: "guncotton-nitrocellulose-flash",
    year: "1846",
    tag: "chemistry",
    title: {
      zh: "浸過濃酸的棉布烘乾瞬間無煙閃失，催生無煙火藥：硝化纖維",
      en: "Acid-Soaked Cotton Vanished in a Smokeless Flash: Guncotton"
    },
    story: {
      zh: "舍恩拜因在巴塞爾把棉花浸入硝酸與硫酸混合液（後世更傳說他拿妻子棉圍裙擦灑漏並掛爐烘乾），乾燥棉絮竟化作無煙火光瞬間燒盡。這項硝化纖維素替無煙火藥與賽璐珞鋪平道路。",
      en: "Christian Friedrich Schönbein treated cotton with mixed nitric and sulfuric acids in Basel (later romanticized as wiping a kitchen spill with his wife's apron); once dried, the fabric flashed cleanly without smoke—inventing guncotton (nitrocellulose)."
    },
    source: {
      zh: "1846 · 瑞士巴塞爾大學 · Christian Friedrich Schönbein",
      en: "1846 · University of Basel · Christian Friedrich Schönbein"
    },
    query: "Christian Friedrich Schonbein 1846 guncotton nitrocellulose Basel"
  },
  {
    id: "pasteur-tartaric-crystals",
    year: "1848",
    tag: "chemistry",
    title: {
      zh: "用鑷子挑出鏡像結晶，意外揭開分子的「左右手」",
      en: "Sorting Mirror-Image Crystals With Tweezers Revealed Chirality"
    },
    story: {
      zh: "25 歲的巴斯德盯著酒石酸鹽結晶，發現化學式完全相同的晶體竟分成左旋與右旋兩張鏡像臉。他一顆顆手工挑開溶於水後，兩種溶液真的把偏振光轉向相反方向，開創立體化學。",
      en: "At 25, Louis Pasteur noticed sodium ammonium tartrate crystals grew in left- and right-handed mirror shapes. Sorting them by hand with tweezers yielded two solutions that rotated polarized light in opposite directions, opening stereochemistry."
    },
    source: {
      zh: "1848 · 巴黎高等師範學院 · Louis Pasteur",
      en: "1848 · École Normale Supérieure, Paris · Louis Pasteur"
    },
    query: "Louis Pasteur 1848 tartaric acid crystals chirality tweezers stereochemistry"
  },
  {
    id: "safety-matches-red-phosphorus",
    year: "1855",
    tag: "chemistry",
    title: {
      zh: "把劇毒白磷挪到火柴盒側邊，改貼安全的紅磷：安全火柴",
      en: "Moving Red Phosphorus Off the Stick Created the Safety Match"
    },
    story: {
      zh: "早期白磷火柴劇毒又會在口袋自燃。在帕什構想與施勒特爾製出無毒紅磷的基礎上，瑞典倫斯特倫兄弟 1855 年把紅磷單獨塗在火柴盒砂紙條上，非擦對盒面點不著，終結無數火災與職業病。",
      en: "Building on Gustaf Pasch's idea and Anton Schrötter's discovery of stable red phosphorus, Swedish brothers Johan and Carl Lundström moved red phosphorus onto the box striking strip in 1855—creating matches that wouldn't ignite inside pockets."
    },
    source: {
      zh: "1855 · 瑞典延雪平 · Johan & Carl Lundström",
      en: "1855 · Jönköping, Sweden · Johan & Carl Lundström"
    },
    query: "Lundstrom brothers 1855 safety match red phosphorus Pasch Schrotter"
  },
  {
    id: "bessemer-air-blast-steel",
    year: "1856",
    tag: "chemistry",
    title: {
      zh: "往熔鐵吹冷風本怕涼掉，卻燒出把煉鋼縮短到二十分鐘的烈焰",
      en: "Blowing Cold Air Through Molten Iron Forged Cheap Steel"
    },
    story: {
      zh: "貝塞麥為了改良大砲鋼材，試著往熔融生鐵裡猛吹冷空氣去除碳雜質。氧氣劇烈氧化反而釋放高熱令鐵水滾沸，把原本耗時數日的煉鋼縮短為約二十分鐘，推開鐵路與摩天樓時代。",
      en: "Henry Bessemer blew cold air through molten pig iron to burn away impurities for stronger cannons. Oxidation heated the bath rather than cooling it, slashing steelmaking from days to roughly 20 minutes and powering modern cities."
    },
    source: {
      zh: "1856 · 倫敦聖潘克拉斯 · Henry Bessemer",
      en: "1856 · St Pancras, London · Henry Bessemer"
    },
    query: "Henry Bessemer 1856 converter air blast molten iron steel"
  },
  {
    id: "lead-acid-battery-plante",
    year: "1859",
    tag: "chemistry",
    title: {
      zh: "兩片捲進橡膠條的鉛箔，啟動人類汽車引擎一百六十餘年",
      en: "Two Coiled Lead Sheets Created the First Rechargeable Battery"
    },
    story: {
      zh: "普朗泰把兩片薄鉛板隔著橡膠條捲成螺旋，泡進稀硫酸後反覆充電放電，打造出史上第一顆可充電蓄電池。這套笨重卻極度可靠的化學反應，至今仍負責發動全球多數汽車。",
      en: "Gaston Planté spiraled two thin lead sheets separated by rubber strips inside dilute sulfuric acid to build the first rechargeable battery. Despite low energy density, the rugged lead-acid chemistry still cranks cars worldwide."
    },
    source: {
      zh: "1859 · 巴黎 · Gaston Planté",
      en: "1859 · Paris · Gaston Planté"
    },
    query: "Gaston Plante 1859 lead acid rechargeable battery sulfuric acid"
  },
  {
    id: "rubidium-cesium-spectroscope",
    year: "1860",
    tag: "chemistry",
    title: {
      zh: "燒乾 44 公噸礦泉水，只為捕捉火焰裡兩道天藍光線",
      en: "Boiling 44 Tons of Mineral Water to Catch Two Sky-Blue Lines"
    },
    story: {
      zh: "本生與克希荷夫把礦泉水放進新發明的本生燈與分光鏡前，在光譜中驚見前所未知的天藍雙線。他們熬乾 44 公噸泉水提煉出少量化合物命名為銫，隔年又用同法揪出深紅光譜的銣。",
      en: "Robert Bunsen and Gustav Kirchhoff aimed their new spectroscope at heated mineral water and caught unknown sky-blue emission lines. Boiling down 44 metric tons of Bad Dürkheim brine yielded cesium, followed by deep-red rubidium months later."
    },
    source: {
      zh: "1860 · 海德堡大學 · Robert Bunsen & Gustav Kirchhoff",
      en: "1860 · Heidelberg University · Robert Bunsen & Gustav Kirchhoff"
    },
    query: "Bunsen Kirchhoff 1860 cesium 1861 rubidium spectroscope 44 tons mineral water"
  },
  {
    id: "thallium-green-line",
    year: "1861",
    tag: "chemistry",
    title: {
      zh: "找碲找不到，煙囪灰裡卻跳出一道翠綠光譜線：鉈",
      en: "Searching for Tellurium Turned Up a Vivid Green Line: Thallium"
    },
    story: {
      zh: "克魯克斯拿硫酸廠煙道灰化驗想找出殘留的碲，卻在分光鏡裡看見一道刺眼嫩綠的孤立亮線。這個以希臘語「嫩芽」命名的新金屬，後來成了惡名昭彰的劇毒與光學玻璃原料。",
      en: "William Crookes checked flue dust from a sulfuric acid plant looking for tellurium, only to spot an unexpected brilliant green spectral line. Named thallium after the Greek for \"green shoot,\" the metal proved both toxic and useful in specialty optics."
    },
    source: {
      zh: "1861 · 倫敦 · William Crookes《化學新聞》",
      en: "1861 · London · William Crookes, Chemical News"
    },
    query: "William Crookes 1861 thallium green spectral line flue dust"
  },
  {
    id: "solvay-soda-ash-tower",
    year: "1861",
    tag: "chemistry",
    title: {
      zh: "鹽水塔裡冒起氨氣泡，取代百年污染重鎮供應玻璃純鹼",
      en: "Bubbling Ammonia Through Brine Replaced Polluting Soda Works"
    },
    story: {
      zh: "舊式勒布朗法製純鹼會噴吐惡臭毒煙並堆滿廢渣。索爾維改用高塔讓氨氣與二氧化碳穿過食鹽水，循環回收副產物幾乎零廢氣，把玻璃、肥皂與造紙離不開的純鹼價格腰斬。",
      en: "The polluting Leblanc soda process choked Victorian towns in acid fumes and sulfide waste. Ernest Solvay bubbled ammonia and CO2 through brine in a closed carbonation tower, recycling reagents to deliver cheap, clean soda ash."
    },
    source: {
      zh: "1861 · 比利時庫埃 · Ernest Solvay 專利",
      en: "1861 · Couillet, Belgium · Ernest Solvay patent"
    },
    query: "Ernest Solvay 1861 ammonia soda process carbonation tower patent"
  },
  {
    id: "kekule-benzene-ring",
    year: "1865",
    tag: "chemistry",
    title: {
      zh: "六顆碳排成閉合圓環，解開了苯為何如此穩定",
      en: "Closing Six Carbons Into a Ring Solved Benzene's Stability"
    },
    story: {
      zh: "苯明明缺氫卻不似普通雙鍵分子那般活潑，困擾化學界數十年。凱庫勒 1865 年提出六碳環狀結構解圍，晚年演講更回憶靈感彷彿源自夢中咬尾自轉的蛇。",
      en: "Benzene had far fewer hydrogens than expected yet resisted reactions typical of alkenes. In 1865 August Kekulé proposed a six-carbon closed ring—a leap he famously recalled decades later as inspired by a daydream of a snake biting its tail."
    },
    source: {
      zh: "1865 · 根特／波昂 · August Kekulé《巴黎化學會通報》",
      en: "1865 · Ghent · August Kekulé, Bull. Soc. Chim. Paris"
    },
    query: "August Kekule 1865 benzene ring structure ouroboros dream 1890"
  },
  {
    id: "alizarin-coal-tar-madder",
    year: "1868",
    tag: "chemistry",
    title: {
      zh: "從黑煤焦油造出茜草紅，數年內讓歐洲整片茜草農田荒蕪",
      en: "Synthesizing Madder Red From Coal Tar Wiped Out European Farms"
    },
    story: {
      zh: "格雷貝與利伯曼在柏林成功拆解茜素結構並自煤焦油蒽合成這款經典紅染料（隨後與巴斯夫及珀金競逐量產）。這是人類首度複製複雜天然植物色素，法國茜草農業隨即在十年內崩盤。",
      en: "Carl Graebe and Carl Liebermann decoded and synthesized alizarin red from coal-tar anthracene in Berlin—the first exact lab copy of a complex plant dye. Cheap industrial production collapsed Europe's madder-root farms within a decade."
    },
    source: {
      zh: "1868 · 柏林工業學院（阿道夫・拜耳實驗室） · Carl Graebe & Carl Liebermann",
      en: "1868 · Berlin (Adolf von Baeyer's lab) · Carl Graebe & Carl Liebermann"
    },
    query: "Carl Graebe Carl Liebermann 1868 alizarin synthesis coal tar madder"
  },
  {
    id: "mendeleev-periodic-table",
    year: "1869",
    tag: "chemistry",
    title: {
      zh: "像排接龍一樣擺元素卡片，故意留下的空格成了預言",
      en: "Arranging Element Cards Like Solitaire Left Spaces That Predicted Nature"
    },
    story: {
      zh: "門得列夫寫教科書時把 63 種已知元素寫在卡片上反覆排比，察覺性質呈週期重複。他大膽替未知元素留出空格並寫下預測性質，隨後 15 年內鎵、鈧、鍺竟接連填空。",
      en: "While drafting a textbook, Dmitri Mendeleev shuffled cards for 63 elements by atomic weight and chemical habit until a repeating pattern emerged. Leaving deliberate gaps, he predicted missing elements later filled by gallium, scandium, and germanium."
    },
    source: {
      zh: "1869 · 聖彼得堡大學 · Dmitri Mendeleev",
      en: "1869 · St. Petersburg University · Dmitri Mendeleev"
    },
    query: "Dmitri Mendeleev 1869 periodic table cards predictions eka-silicon"
  },
  {
    id: "oleomargarine-tallow-prize",
    year: "1869",
    tag: "chemistry",
    title: {
      zh: "拿破崙三世懸賞廉價奶油替代品，牛油乳化造出人造奶油",
      en: "A French Imperial Prize Spurred Chemically Split Margarine"
    },
    story: {
      zh: "面對城市人口激增與奶油缺貨，法國化學家梅熱-穆里耶把牛脂切碎、加熱並以胃蛋白酶處理，濾出低熔點油分再與牛奶乳化，拿下獎金並發明了以珍珠光澤為名的人造奶油（margarine）。",
      en: "Responding to Napoleon III's prize for a cheap butter substitute, Hippolyte Mège-Mouriès digested beef tallow with pepsin, pressed out the softer oleo fraction, and churned it with milk—naming the pearly emulsion oleomargarine."
    },
    source: {
      zh: "1869 · 巴黎 · Hippolyte Mège-Mouriès",
      en: "1869 · Paris · Hippolyte Mège-Mouriès"
    },
    query: "Hippolyte Mege-Mouries 1869 margarine Napoleon III beef tallow prize"
  },
  {
    id: "celluloid-ivory-billiards",
    year: "1869",
    tag: "chemistry",
    title: {
      zh: "懸賞一萬美元替撞球找象牙替身，搓出早期電影膠片：賽璐珞",
      en: "Hunting Ivory-Free Billiard Balls Created Movie Film: Celluloid"
    },
    story: {
      zh: "撞球商懸賞一萬美元急尋象牙替代品，美國印刷工海厄特將硝化纖維素混和樟腦塑形，雖撞球碰撞偶有爆響，但製成的堅韌「賽璐珞」很快撐起了梳子、假象牙與早期有聲電影膠捲。",
      en: "Chasing a $10,000 prize to replace dwindling ivory in billiard balls, John Wesley Hyatt plasticized nitrocellulose with camphor in 1869. Even if early balls sometimes popped on impact, celluloid soon became combs, collars, and cinema film."
    },
    source: {
      zh: "1869 · 紐約州奧巴尼 · John Wesley Hyatt",
      en: "1869 · Albany, New York · John Wesley Hyatt"
    },
    query: "John Wesley Hyatt 1869 celluloid ivory billiard balls camphor"
  },
  {
    id: "gallium-density-correction",
    year: "1875",
    tag: "chemistry",
    title: {
      zh: "遠在俄國的門得列夫寫信吐槽：你新元素的密度量錯了",
      en: "Mendeleev Wrote From Russia: Your New Metal's Density Is Wrong"
    },
    story: {
      zh: "布瓦博德朗從閃鋅礦發現兩道紫光線分離出鎵，初測密度為 4.7。未見過樣品的門得列夫竟依週期表來信斷言應近 5.9；重測純化鎵液後果真是 5.96，週期表從此聲名大噪。",
      en: "After Paul-Émile Lecoq de Boisbaudran isolated gallium from zinc blende and reported its density as 4.7, Dmitri Mendeleev wrote insisting it had to be near 5.9. Repurifying the metal yielded 5.96—proving the periodic table's predictive force."
    },
    source: {
      zh: "1875 · 巴黎 · Paul-Émile Lecoq de Boisbaudran",
      en: "1875 · Paris · Paul-Émile Lecoq de Boisbaudran"
    },
    query: "gallium 1875 Lecoq de Boisbaudran Mendeleev density 4.7 5.96"
  },
  {
    id: "kjeldahl-nitrogen-brewery",
    year: "1883",
    tag: "chemistry",
    title: {
      zh: "嘉士伯酒廠想測大麥蛋白質，寫下百年食品檢測金標準",
      en: "A Brewery Grain Test Became the World's Protein Benchmark"
    },
    story: {
      zh: "丹麥化學家克爾達爾在嘉士伯啤酒實驗室煩惱麥芽蛋白質含量太難精準測定，於是設計用熱濃硫酸消解樣品再滴定釋出氨氣的流程。此法準確又省時，至今仍是全球檢驗食物與土壤氮含量的標準。",
      en: "Working at Copenhagen's Carlsberg Laboratory to monitor barley protein for brewing, Johan Kjeldahl devised a sulfuric-acid digestion and ammonia titration test. His method remains the global benchmark for nitrogen in food and soil."
    },
    source: {
      zh: "1883 · 哥本哈根嘉士伯實驗室 · Johan Kjeldahl",
      en: "1883 · Carlsberg Laboratory, Copenhagen · Johan Kjeldahl"
    },
    query: "Johan Kjeldahl 1883 nitrogen determination Carlsberg brewery protein"
  },
  {
    id: "arrhenius-ionic-dissociation",
    year: "1884",
    tag: "chemistry",
    title: {
      zh: "勉強低空飛過的博士論文，十九年後抱回諾貝爾獎",
      en: "A Barely Passing Thesis Won the Nobel Prize 19 Years Later"
    },
    story: {
      zh: "阿瑞尼士主張食鹽等電解質溶於水會自發解離成帶電離子，被保守的審查委員嫌棄太過離經叛道，僅給出最低及格等第。這套理論卻奠定現代電化學，在 1903 年獲頒諾貝爾化學獎。",
      en: "Svante Arrhenius proposed that salts split spontaneously into charged ions when dissolved in water, baffling Uppsala examiners who gave his dissertation the lowest passing grade. The theory transformed solution chemistry and won the 1903 Nobel Prize."
    },
    source: {
      zh: "1884 · 烏普薩拉大學 · Svante Arrhenius 博士論文",
      en: "1884 · Uppsala University · Svante Arrhenius dissertation"
    },
    query: "Svante Arrhenius 1884 electrolytic dissociation thesis lowest grade Nobel 1903"
  },
  {
    id: "chardonnet-artificial-silk",
    year: "1884",
    tag: "chemistry",
    title: {
      zh: "模仿蠶吐絲的硝酸纖維素噴絲，織出第一批人造絲",
      en: "Imitating Silkworms With Nitrocellulose Spun Artificial Silk"
    },
    story: {
      zh: "法國爆發蠶病後，夏爾多內長年研究如何把硝化纖維素溶解在醇醚（火棉膠）中，從玻璃微孔壓出絲線。1884 年他取得人造絲專利，雖易燃風險高，卻正式點燃合成纖維產業。",
      en: "After silkworm blight hit France, Hilaire de Chardonnet spent years extruding dissolved nitrocellulose (collodion) through fine glass capillaries. Patented in 1884, his lustrous yet flammable artificial silk launched the man-made fiber industry."
    },
    source: {
      zh: "1884 · 法國貝桑松 · Hilaire de Chardonnet",
      en: "1884 · Besançon, France · Hilaire de Chardonnet"
    },
    query: "Hilaire de Chardonnet 1884 artificial silk nitrocellulose collodion patent"
  },
  {
    id: "hall-heroult-aluminum",
    year: "1886",
    tag: "chemistry",
    title: {
      zh: "把比黃金還貴的宮廷金屬，煮進冰晶石變成廚房鋁箔",
      en: "Molten Cryolite Turned a Royal Metal Into Kitchen Foil"
    },
    story: {
      zh: "鋁曾昂貴到法國皇室只拿來當貴賓餐具。1886 年，美國的霍爾在自家木棚與法國的埃魯各自想到將氧化鋁溶於熔融冰晶石再通電，一舉將鋁價打落千倍，徹底改寫航空與包裝。",
      en: "Aluminum was once pricier than silver and reserved for imperial banquets. In 1886 Charles Martin Hall in Ohio and Paul Héroult in France independently dissolved alumina in molten cryolite and electrolyzed it, crashing aluminum's price overnight."
    },
    source: {
      zh: "1886 · 俄亥俄歐柏林／巴黎 · Charles Martin Hall & Paul Héroult",
      en: "1886 · Oberlin, Ohio & Paris · Charles Martin Hall & Paul Héroult"
    },
    query: "Hall-Heroult process 1886 aluminum cryolite electrolysis discovery"
  },
  {
    id: "fluorine-moissan-electrolysis",
    year: "1886",
    tag: "chemistry",
    title: {
      zh: "讓前輩連番中毒受傷的化學野獸，終被冷凍白金管馴服：氟",
      en: "Chilled Platinum Tamed Chemistry's Fiercest Element: Fluorine"
    },
    story: {
      zh: "氟活性強到能點燃玻璃與水，奪去或毀掉無數前輩的健康，人稱「氟殉道者」。莫瓦桑改在 -23 °C 以鉑銥 U 型管電解含氟化氫鉀的無水氟化氫，1886 年首度成功鎖住這股淡黃氣體。",
      en: "So fiercely reactive it corroded glass and poisoned generations of \"fluorine martyrs,\" elemental fluorine resisted isolation for decades. Henri Moissan finally captured it in 1886 by electrolyzing KHF2 in anhydrous HF inside a platinum-iridium tube chilled to -23 °C."
    },
    source: {
      zh: "1886 · 巴黎藥學院 · Henri Moissan",
      en: "1886 · École de Pharmacie, Paris · Henri Moissan"
    },
    query: "Henri Moissan 1886 fluorine isolation platinum iridium electrolysis"
  },
  {
    id: "germanium-eka-silicon",
    year: "1886",
    tag: "chemistry",
    title: {
      zh: "銀礦裡少掉的 7% 未知重量，長出電晶體時代的前驅：鍺",
      en: "A Missing 7% in Silver Ore Revealed Germanium"
    },
    story: {
      zh: "溫克勒化驗薩克森新銀礦怎麼加都差了 7% 質量，反覆追查後分離出灰白類金屬鍺。它與門得列夫 15 年前預測的「類矽」幾乎分毫不差，半世紀後更催生人類第一顆電晶體。",
      en: "When Clemens Winkler's analysis of Freiberg argyrodite silver ore repeatedly fell 7% short of 100%, he hunted down the missing mass and isolated germanium. Its properties matched Mendeleev's \"eka-silicon\" with uncanny precision, and it later powered early transistors."
    },
    source: {
      zh: "1886 · 德國弗萊堡礦業學院 · Clemens Winkler",
      en: "1886 · Mining Academy, Freiberg · Clemens Winkler"
    },
    query: "Clemens Winkler 1886 germanium argyrodite missing 7 percent eka-silicon"
  },
  {
    id: "liquid-crystal-carrot",
    year: "1888",
    tag: "chemistry",
    title: {
      zh: "紅蘿蔔萃出膽固醇晶體，竟出現兩個奇異的「熔點」：液晶",
      en: "Carrot Cholesterol Extracts Had Two Melting Points: Liquid Crystals"
    },
    story: {
      zh: "植物學家賴尼策爾加熱來自胡蘿蔔的苯甲酸膽固醇酯，驚見它在 145.5 °C 變成混濁流動液體，直到 178.5 °C 才徹底澄清。這種既流動又具秩序的物態，正是今日液晶螢幕的祖師爺。",
      en: "Botanist Friedrich Reinitzer heated cholesteryl benzoate extracted from carrots and saw it melt into a cloudy fluid at 145.5 °C before clearing abruptly at 178.5 °C. That dual-behavior phase became the foundation of modern LCD displays."
    },
    source: {
      zh: "1888 · 布拉格德國大學 · Friedrich Reinitzer",
      en: "1888 · German University, Prague · Friedrich Reinitzer"
    },
    query: "Friedrich Reinitzer 1888 liquid crystal cholesteryl benzoate carrot"
  },
  {
    id: "fischer-projection-sugars",
    year: "1891",
    tag: "chemistry",
    title: {
      zh: "沒有 X 光晶體學的年代，靠邏輯推出十六種葡萄糖立體結構",
      en: "Mapping 16 Sugar Isomers Before X-Ray Crystallography Existed"
    },
    story: {
      zh: "在根本看不到原子的十九世紀末，艾米爾・費雪憑著化學反應轉化與簡單的十字紙面投影，逐一排出十六種己醛糖的三維立體位置，精準程度數十年後遭 X 光繞射原封不動證實。",
      en: "Decades before X-ray crystallography could image atoms, Emil Fischer used logical reaction chains and flat cross-diagrams to determine the 3D arrangement of all 16 aldohexose sugars—later confirmed down to absolute configuration."
    },
    source: {
      zh: "1891 · 符茲堡大學 · Emil Fischer",
      en: "1891 · University of Würzburg · Emil Fischer"
    },
    query: "Emil Fischer 1891 Fischer projection glucose 16 stereoisomers"
  },
  {
    id: "viscose-rayon-cellulose",
    year: "1892",
    tag: "chemistry",
    title: {
      zh: "木漿拌入苛性鈉與二硫化碳，造出不易爆炸的黏膠嫘縈",
      en: "Dissolving Wood Pulp Safely Launched Modern Viscose Rayon"
    },
    story: {
      zh: "早期硝化纖維人造絲太容易著火。英國化學家克羅斯、貝凡與比德爾改用鹼與二硫化碳溶解木材纖維素，得到金黃濃稠的「黏膠液」，擠入酸浴再生為安全的嫘縈絲線。",
      en: "To sidestep the flammability of nitrocellulose silk, Charles Cross, Edward Bevan, and Clayton Beadle dissolved wood pulp using caustic soda and carbon disulfide. Regenerating the treacly \"viscose\" in acid gave rise to modern rayon."
    },
    source: {
      zh: "1892 · 倫敦 · Charles Cross, Edward Bevan & Clayton Beadle",
      en: "1892 · London · Charles Cross, Edward Bevan & Clayton Beadle"
    },
    query: "Cross Bevan Beadle 1892 viscose rayon wood pulp patent"
  },
  {
    id: "indigo-broken-thermometer",
    year: "1893",
    tag: "chemistry",
    title: {
      zh: "戳破在水銀溫度計裡的一根玻璃管，打通便宜合成靛藍之路",
      en: "A Broken Mercury Thermometer Unlocked Cheap Synthetic Indigo"
    },
    story: {
      zh: "BASF 化學家薩珀在氧化萘製備鄰苯二甲酸酐時反應慢如龜速，順手拿溫度計攪拌卻不慎摔破，流出的水銀與硫酸反應成強力催化劑硫酸汞，產率暴衝，助合成靛藍於 1897 年徹底取代印度藍草。",
      en: "While oxidizing naphthalene sluggishly at BASF, Eugen Sapper broke a mercury thermometer inside the hot sulfuric acid batch. Mercury sulfate catalyzed the reaction dramatically, slashing costs and launching synthetic indigo in 1897."
    },
    source: {
      zh: "1893 · 德國路德維希港 BASF · Eugen Sapper",
      en: "1893 · BASF, Ludwigshafen · Eugen Sapper"
    },
    query: "Eugen Sapper 1893 BASF broken mercury thermometer synthetic indigo phthalic"
  },
  {
    id: "argon-nitrogen-density",
    year: "1894",
    tag: "chemistry",
    title: {
      zh: "只多出 0.5% 的神秘重量，敲開惰性氣體一整族的大門：氬",
      en: "A 0.5% Weight Discrepancy Opened the Noble Gases: Argon"
    },
    story: {
      zh: "瑞利勳爵注意到從空氣取出的氮氣總比化學合成的氮氣重了 0.5%，這個微瑕沒有被抹平，而是交由拉姆齊聯手追查，結果揪出佔大氣近 1%、極度懶惰的全新氣體——氬。",
      en: "Lord Rayleigh noticed atmospheric nitrogen was consistently 0.5% heavier than chemically prepared nitrogen. Rather than dismissing the gap, he and William Ramsay removed the nitrogen and uncovered argon, an inert gas making up nearly 1% of air."
    },
    source: {
      zh: "1894 · 倫敦大學學院 · Lord Rayleigh & William Ramsay",
      en: "1894 · University College London · Lord Rayleigh & William Ramsay"
    },
    query: "Lord Rayleigh William Ramsay 1894 argon discovery nitrogen density 0.5%"
  },
  {
    id: "corn-flakes-stale-wheat",
    year: "1894",
    tag: "chemistry",
    title: {
      zh: "忘了煮熟放在外面的隔夜麥糊，軋壓烘烤竟碎成早餐脆片",
      en: "Forgotten Boiled Wheat Rolled Into Breakfast Flakes"
    },
    story: {
      zh: "凱洛格兄弟在密西根療養院不小心把煮過的麥粒放了好幾天，發酵乾燥後拿滾輪去壓原本想做麵皮，卻碎裂成一片片薄脆。烘乾後的香脆口感大受歡迎，四年後更改良出全球熱賣的玉米片。",
      en: "When Will and John Harvey Kellogg left boiled wheat sitting out too long at the Battle Creek Sanitarium, rolling the tempered dough shattered it into thin flakes instead of sheets. Toasting produced hit wheat flakes—and corn flakes in 1898."
    },
    source: {
      zh: "1894 · 密西根巴特爾克里克療養院 · Will & John Harvey Kellogg",
      en: "1894 · Battle Creek Sanitarium, Michigan · Will & John Harvey Kellogg"
    },
    query: "Kellogg brothers 1894 stale wheat flakes corn flakes 1898 Battle Creek"
  },
  {
    id: "neon-krypton-xenon-cryo",
    year: "1898",
    tag: "chemistry",
    title: {
      zh: "一口氣蒸餾液態空氣，數週內點亮氪、氖、氙霓虹紅光",
      en: "Boiling Liquid Air Revealed Krypton, Neon, and Xenon in Weeks"
    },
    story: {
      zh: "拉姆齊與特拉弗斯靠週期表斷定氬旁邊還藏著夥伴，遂反覆蒸餾液態空氣。短短六週內，放電管先後亮起氪、像節慶焰火般奪目的氖紅光，以及藍紫色的氙。",
      en: "Guided by empty slots next to argon, William Ramsay and Morris Travers fractionally distilled liquid air in 1898. Within weeks, glowing discharge tubes unveiled krypton, vivid crimson neon, and blue-glowing xenon."
    },
    source: {
      zh: "1898 · 倫敦大學學院 · William Ramsay & Morris Travers",
      en: "1898 · University College London · William Ramsay & Morris Travers"
    },
    query: "William Ramsay Morris Travers 1898 krypton neon xenon liquid air"
  },
  {
    id: "radium-polonium-pitchblende",
    year: "1898",
    tag: "chemistry",
    title: {
      zh: "漏雨棚屋裡熬煮數公噸礦渣，撈出幽暗微光：釙與鐳",
      en: "Tons of Uranium Tailings Boiled in a Leaky Shed Yielded Radium"
    },
    story: {
      zh: "瑪麗與皮埃爾・居禮發現瀝青鈾礦的放射性竟遠超純鈾，推測內含更強元素。夫婦倆在通風簡陋的舊棚屋手工處理數公噸礦渣，於 1898 年相繼提煉出釙與會自發螢光的鐳。",
      en: "Finding pitchblende far more radioactive than pure uranium, Marie and Pierre Curie suspected hidden elements inside. Processing tons of discarded ore residue in a drafty Paris shed, they announced polonium and radium in 1898."
    },
    source: {
      zh: "1898 · 巴黎物理與化學工業學校 · Marie & Pierre Curie",
      en: "1898 · ESPCI Paris · Marie & Pierre Curie"
    },
    query: "Marie Pierre Curie 1898 polonium radium pitchblende discovery"
  },
  {
    id: "ostwald-nitric-acid-gauze",
    year: "1902",
    tag: "chemistry",
    title: {
      zh: "幾層燒紅的白金紗網，讓氨氣瞬間變成硝酸擺脫智利硝石",
      en: "Glowing Platinum Gauze Freed Nitric Acid From Chilean Mines"
    },
    story: {
      zh: "奧斯特瓦爾德證實只要讓氨氣混著空氣吹過紅熱白金絲網，便能在極短接觸時間內高效率轉化為硝酸。這條工藝與稍後的哈伯法合流，切斷了世界對智利天然硝石礦的百年依賴。",
      en: "Wilhelm Ostwald showed that rushing ammonia and air over red-hot platinum gauze efficiently converted it into nitric acid. Paired soon after with Haber's ammonia, it ended industrial reliance on Chilean saltpeter beds."
    },
    source: {
      zh: "1902 · 德國萊比錫 · Wilhelm Ostwald",
      en: "1902 · Leipzig, Germany · Wilhelm Ostwald"
    },
    query: "Wilhelm Ostwald 1902 Ostwald process nitric acid platinum gauze"
  },
  {
    id: "chromatography-chalk-column",
    year: "1903",
    tag: "chemistry",
    title: {
      zh: "把搗碎的綠葉汁倒進粉筆柱，刷開層層色帶：層析法",
      en: "Leaf Extract Poured Through Chalk Separated Color Bands"
    },
    story: {
      zh: "俄國植物學家茨維特想拆解葉綠素成分，將溶劑與植物萃取液倒進填滿碳酸鈣粉的玻璃管，不同色素竟依吸附力拉開成綠、黃、橙清晰色環。他取名「層析」（寫色法），開啟現代分離分析術。",
      en: "Botanist Mikhail Tsvet poured mashed green-leaf extracts down a glass column packed with calcium carbonate chalk, watching pigments separate into crisp green, yellow, and orange bands. He called the separation \"chromatography.\""
    },
    source: {
      zh: "1903 · 華沙大學 · Mikhail Tsvet",
      en: "1903 · University of Warsaw · Mikhail Tsvet"
    },
    query: "Mikhail Tsvet 1903 chromatography calcium carbonate chlorophyll bands"
  },
  {
    id: "silicone-uninviting-glues",
    year: "1904",
    tag: "chemistry",
    title: {
      zh: "被發明者嫌成「惹人厭黏膠」的矽酮，反而撐起現代矽膠世界",
      en: "Dismissed as \"Uninviting Glues,\" Silicones Reshaped Modern Life"
    },
    story: {
      zh: "基平原本想合成含矽版的碳酮，結果燒瓶裡老冒出清不掉的黏糊樹脂，他在晚年甚至懷疑這類物質難有商機。未料這些耐高溫又防水的矽氧烷聚合物，日後成了密封膠、烤模與醫材主角。",
      en: "Frederic Kipping hunted silicon analogs of carbon ketones and mostly ended up with messy, \"uninviting glues\" he doubted would prove commercial. Those stubborn siloxanes became silicone sealants, bakeware, and medical implants."
    },
    source: {
      zh: "1904 · 諾丁罕大學 · Frederic Stanley Kipping",
      en: "1904 · University of Nottingham · Frederic Stanley Kipping"
    },
    query: "Frederic Kipping 1904 silicone uninviting glues Nottingham"
  },
  {
    id: "duralumin-weekend-aging",
    year: "1906",
    tag: "chemistry",
    title: {
      zh: "週六測試太軟丟著不管，週一鋁合金自己變硬了：杜拉鋁",
      en: "A Soft Aluminum Alloy Mysteriously Hardened Over the Weekend"
    },
    story: {
      zh: "威爾姆在德國測試淬火後的鋁銅鎂合金，週六發現硬度差強人意只好放回桌面。週一複測時卻驚覺強度暴增，意外發現室溫析出硬化效應——杜拉鋁從此撐起早期飛船與全金屬飛機。",
      en: "Alfred Wilm quenched an aluminum-copper-magnesium alloy in Germany, found it disappointingly soft on Saturday, and left it sitting until Monday. Retesting revealed a dramatic jump in hardness, discovering precipitation hardening and enabling duralumin aircraft."
    },
    source: {
      zh: "1906 · 柏林近郊諾伊巴貝爾斯堡 · Alfred Wilm",
      en: "1906 · Neubabelsberg, Germany · Alfred Wilm"
    },
    query: "Alfred Wilm 1906 duralumin age hardening weekend discovery"
  },
  {
    id: "haber-bosch-ammonia",
    year: "1909",
    tag: "chemistry",
    title: {
      zh: "把空氣捏成麵包也捏成炸藥：高壓合成氨改變世界人口",
      en: "Pulling Fertilizer From Thin Air: The Haber-Bosch Breakthrough"
    },
    story: {
      zh: "哈伯在卡爾斯魯厄用兩百大氣壓與鋨觸媒把氮氣與氫氣強行壓出液氨，再由博施於巴斯夫改用廉價鐵觸媒放大量產。它既餵飽今日全球半數人口，也在一戰中源源供給致命炸藥。",
      en: "Fritz Haber squeezed nitrogen and hydrogen at 200 atmospheres over osmium to synthesize ammonia in 1909; Carl Bosch scaled it with iron catalysts at BASF. The reaction feeds billions via fertilizer yet also fueled wartime explosives."
    },
    source: {
      zh: "1909 · 德國卡爾斯魯厄 · Fritz Haber & Carl Bosch",
      en: "1909 · Karlsruhe, Germany · Fritz Haber & Carl Bosch"
    },
    query: "Fritz Haber 1909 Carl Bosch ammonia synthesis osmium 200 atm"
  },
  {
    id: "ph-scale-carlsberg",
    year: "1909",
    tag: "chemistry",
    title: {
      zh: "同樣為了釀好一杯啤酒，嘉士伯寫出了 0 到 14 的 pH 標尺",
      en: "Brewing Better Beer Produced the Simple 0–14 pH Scale"
    },
    story: {
      zh: "索倫森在哥本哈根嘉士伯實驗室監控啤酒酵母與酵素酸鹼度，受夠了抄寫小數點後七個零的氫離子濃度，改採負對數簡寫為 pH 值。這個便利數字很快統治土壤、泳池與驗血報告。",
      en: "Tired of tracking enzyme acidity with tiny decimals like 0.0000001 molar at Carlsberg Laboratory, Søren Sørensen introduced the logarithmic pH scale in 1909—now printed everywhere from soil kits to swimming pools."
    },
    source: {
      zh: "1909 · 哥本哈根嘉士伯實驗室 · Søren P. L. Sørensen",
      en: "1909 · Carlsberg Laboratory, Copenhagen · Søren P. L. Sørensen"
    },
    query: "Soren Sorensen 1909 pH scale Carlsberg Laboratory brewing"
  },
  {
    id: "tyrian-purple-12000-snails",
    year: "1909",
    tag: "chemistry",
    title: {
      zh: "搾乾一萬兩千隻海螺只得 1.4 克，揭破帝王紫竟只是含溴靛藍",
      en: "12,000 Sea Snails Yielded 1.4 Grams to Decode Imperial Purple"
    },
    story: {
      zh: "古羅馬只有皇帝穿得起的推羅紫價格勝過黃金。弗里德蘭德在 1909 年收集 12,000 隻骨螺僅榨出 1.4 克染料，化驗後驚訝發現它居然只是普通靛藍分子掛上兩顆溴原子而已。",
      en: "Pricier than gold in ancient Rome, Tyrian purple remained a chemical mystery until Paul Friedländer milked 12,000 Murex sea snails in 1909 for just 1.4 grams—discovering it was simply indigo carrying two extra bromine atoms."
    },
    source: {
      zh: "1909 · 維也納／達姆施塔特 · Paul Friedländer",
      en: "1909 · Vienna · Paul Friedländer"
    },
    query: "Paul Friedlander 1909 Tyrian purple 12000 Murex snails 1.4 grams"
  },
  {
    id: "maillard-browning-peptides",
    year: "1912",
    tag: "chemistry",
    title: {
      zh: "模擬合成蛋白質卻烤焦燒瓶，反倒解開咖啡與牛排的焦香秘密",
      en: "A Failed Protein Synthesis Explained Toasted Bread and Coffee"
    },
    story: {
      zh: "法國醫生兼化學家梅納把胺基酸混進糖裡加熱想仿造生物蛋白質合成，未料溶液沒變胜肽卻泛黃轉褐還散發誘人香氣。這就是讓麵包皮、煎牛排與烘焙咖啡豆令人口水直流的梅納反應。",
      en: "Louis-Camille Maillard heated amino acids with sugars hoping to mimic biological protein synthesis. Instead of peptides, the flask browned and released savory aromas—explaining bread crust, seared steak, and roasted coffee."
    },
    source: {
      zh: "1912 · 巴黎大學 · Louis-Camille Maillard",
      en: "1912 · University of Paris · Louis-Camille Maillard"
    },
    query: "Louis-Camille Maillard 1912 Maillard reaction browning amino acids sugars"
  },
  {
    id: "pyrex-cake-battery-jar",
    year: "1915",
    tag: "chemistry",
    title: {
      zh: "老婆拿鋸開的鐵路電池罐烤海綿蛋糕，烤出了康寧硼矽玻璃",
      en: "A Sponge Cake Baked in a Sawed-Off Battery Jar Birthed Pyrex"
    },
    story: {
      zh: "康寧工程師利特爾頓家的砂鍋炸裂，太太貝茜乾脆借用老公鋸矮的耐震硼矽玻璃鐵路電池罐來烤海綿蛋糕，出爐竟毫髮無傷。這款抗熱震玻璃很快改寫實驗室燒杯與家常廚房。",
      en: "When Bessie Littleton's casserole cracked, her Corning engineer husband brought home the sawed-off bottom of a borosilicate railway battery jar. It baked a sponge cake cleanly without shattering, launching Pyrex bakeware and lab glass."
    },
    source: {
      zh: "1915 · 紐約州康寧 · Jesse & Bessie Littleton",
      en: "1915 · Corning, New York · Jesse & Bessie Littleton"
    },
    query: "Pyrex 1915 Bessie Jesse Littleton sponge cake battery jar Corning"
  },
  {
    id: "titanium-white-ilmenite",
    year: "1916",
    tag: "chemistry",
    title: {
      zh: "黑如墨炭的鈦鐵砂，煉出取代有毒鉛白的亮眼鈦白粉",
      en: "Black Ilmenite Sand Replaced Toxic Lead White Paint"
    },
    story: {
      zh: "過往白漆長期依賴劇毒的鉛白。挪威的法魯普與傑布森從烏黑鈦鐵礦提煉出折光率極高、遮蓋力驚人的二氧化鈦白粉，在 1916 年啟動量產，陸續進駐油漆、牙膏、糖霜與防曬乳。",
      en: "White paint long meant toxic lead carbonate until Norwegian researchers Peder Farup and Gustav Jebsen refined black ilmenite ore into brilliant titanium dioxide in 1916. Today TiO2 brightens house paint, toothpaste, and mineral sunscreen."
    },
    source: {
      zh: "1916 · 挪威奧斯陸 · Peder Farup & Gustav Jebsen",
      en: "1916 · Oslo, Norway · Peder Farup & Gustav Jebsen"
    },
    query: "Peder Farup Gustav Jebsen 1916 titanium dioxide white pigment ilmenite"
  },
  {
    id: "detergent-hard-water-nekal",
    year: "1917",
    tag: "chemistry",
    title: {
      zh: "戰時封鎖買不到做肥皂的油脂，逼出史上第一款合成洗潔劑",
      en: "Wartime Fat Shortages Forced the First Synthetic Detergent"
    },
    story: {
      zh: "一戰盟軍封鎖讓德國極度缺乏動植物油脂製皂。BASF 化學家岡特爾轉而利用煤焦油衍生物合成烷基萘磺酸鈉（後來商用名 Nekal），即使在硬水裡也照樣起泡去污，正式催生合成洗潔劑。",
      en: "With Allied blockades starving Germany of soap-making fats during World War I, BASF chemist Fritz Günther synthesized alkyl naphthalene sulfonate (later sold as Nekal) from coal-tar feedstocks—the first synthetic detergent unaffected by hard water."
    },
    source: {
      zh: "1917 · 德國路德維希港 BASF · Fritz Günther",
      en: "1917 · BASF, Ludwigshafen · Fritz Günther"
    },
    query: "Fritz Gunther 1916 1917 Nekal BASF first synthetic detergent"
  },
  {
    id: "hafnium-bohr-copenhagen",
    year: "1923",
    tag: "chemistry",
    title: {
      zh: "別再去稀土堆裡找 72 號元素，它躲在鋯礦裡：鉿",
      en: "Stop Checking Rare Earths: Element 72 Hid in Zirconium Ore"
    },
    story: {
      zh: "學界原本認定 72 號元素必屬稀土家族，結果白找數十年。波耳依電子層結構推算它其實長得像鋯，科斯特與赫維西立刻在哥本哈根用 X 光譜從鋯礦中揪出了鉿。",
      en: "For years chemists searched rare-earth minerals in vain for element 72. After Niels Bohr's quantum shell model predicted it belonged beside zirconium instead, Dirk Coster and George de Hevesy found hafnium in Norwegian zircon via X-ray spectra."
    },
    source: {
      zh: "1923 · 哥本哈根大學 · Dirk Coster & George de Hevesy",
      en: "1923 · University of Copenhagen · Dirk Coster & George de Hevesy"
    },
    query: "Coster Hevesy 1923 hafnium discovery Bohr zirconium X-ray"
  },
  {
    id: "rhenium-last-stable-element",
    year: "1925",
    tag: "chemistry",
    title: {
      zh: "從 660 公斤輝鉬礦刮出 1 克，最後一個穩定天然元素：錸",
      en: "One Gram From 660 Kilograms of Ore: The Last Stable Element"
    },
    story: {
      zh: "諾達克夫婦與貝格在 1925 年靠 X 光譜線找到 75 號元素錸，三年後更耗費 660 公斤輝鉬礦提煉出 1 克實物。它成了人類在自然界發現的最後一個穩定元素。",
      en: "Walter Noddack, Ida Tacke, and Otto Berg detected element 75 via X-ray spectroscopy in 1925, then spent years processing 660 kg of molybdenite to isolate a single gram. Rhenium remains the last stable naturally occurring element ever discovered."
    },
    source: {
      zh: "1925 · 柏林 · Walter Noddack, Ida Tacke & Otto Berg",
      en: "1925 · Berlin · Walter Noddack, Ida Tacke & Otto Berg"
    },
    query: "rhenium 1925 Noddack Tacke Berg molybdenite last stable element"
  },
  {
    id: "fischer-tropsch-coal-fuel",
    year: "1925",
    tag: "chemistry",
    title: {
      zh: "把黑煤氣化再接回鐵觸媒，流出了能驅動引擎的人造汽油",
      en: "Iron Catalysts Turned Coal Gas Into Synthetic Liquid Fuel"
    },
    story: {
      zh: "煤礦大國德國極度缺油，費雪與特羅普施在 1925 年證實將煤炭氣化所得的一氧化碳與氫氣吹過鐵或鈷觸媒，能重組為液態烴類燃料。這套合成油技術從戰時一直沿用至今日氣轉液工廠。",
      en: "Franz Fischer and Hans Tropsch catalyzed coal-derived carbon monoxide and hydrogen over iron and cobalt catalysts in 1925 to build liquid hydrocarbons. Their process powered wartime engines and underpins modern gas-to-liquids plants."
    },
    source: {
      zh: "1925 · 德國米爾海姆煤炭研究所 · Franz Fischer & Hans Tropsch",
      en: "1925 · Mülheim an der Ruhr · Franz Fischer & Hans Tropsch"
    },
    query: "Fischer-Tropsch process 1925 coal liquid fuel cobalt iron catalyst"
  },
  {
    id: "pvc-plasticized-waldo-semon",
    year: "1926",
    tag: "chemistry",
    title: {
      zh: "日曬燒瓶裡沒人要的硬白粉，煮成柔韌的聚氯乙烯",
      en: "Cooking Unwanted Rigid PVC Turned It Into Flexible Vinyl"
    },
    story: {
      zh: "鮑曼早在 1872 年就把氯乙烯瓶忘在窗邊曬出白色固體聚氯乙烯，卻硬脆難用。1926 年西蒙想研發黏合金屬與橡膠的膠水，試著在高沸點溶劑煮軟這堆廢料，意外造出防水柔韌的現代 PVC。",
      en: "Eugen Baumann found white rigid PVC lining a sunlit flask back in 1872, but it resisted processing. In 1926 Waldo Semon tried turning PVC into rubber-to-metal glue in a hot solvent, accidentally creating flexible plasticized vinyl."
    },
    source: {
      zh: "1926 · 美國俄亥俄阿克倫 · Waldo Semon（BFGoodrich）",
      en: "1926 · Akron, Ohio · Waldo Semon, BFGoodrich"
    },
    query: "Waldo Semon 1926 plasticized PVC BFGoodrich Baumann 1872"
  },
  {
    id: "phthalocyanine-cracked-enamel",
    year: "1928",
    tag: "chemistry",
    title: {
      zh: "搪瓷內襯裂開滲出的藍色污垢，成了印刷與塗料最強的藍顏料",
      en: "A Cracked Enamel Reactor Leaked Ultra-Vivid Phthalo Blue"
    },
    story: {
      zh: "蘇格蘭染料公司在鐵製反應釜生產鄰苯二甲醯亞胺時，內層搪瓷意外破裂，暴露的鐵壁竟催化生成一坨清不掉的深藍雜質。這個副產物即酞菁藍，耐曬鮮豔度改寫了現代四色印刷油墨與汽車烤漆。",
      en: "At Scottish Dyes Ltd. in 1928, a reactor's enamel lining cracked during phthalimide production, letting exposed iron catalyze a dark blue impurity. Identified as phthalocyanine blue, it became the fiercely lightfast cyan backbone of modern inks and paints."
    },
    source: {
      zh: "1928 · 蘇格蘭格蘭奇茅斯 · Scottish Dyes Ltd.（A. G. Dandridge）",
      en: "1928 · Grangemouth, Scotland · Scottish Dyes Ltd. (A. G. Dandridge)"
    },
    query: "Scottish Dyes 1928 phthalocyanine blue cracked enamel Dandridge GB322169"
  },
  {
    id: "neoprene-weekend-rubber",
    year: "1930",
    tag: "chemistry",
    title: {
      zh: "放過週末的惡臭副產物瓶，凝結成耐油抗老化的氯丁橡膠",
      en: "A Foul Byproduct Left Over the Weekend Solidified Into Neoprene"
    },
    story: {
      zh: "杜邦團隊成員柯林斯蒸餾乙炔反應的副產物，將一瓶臭液體忘在實驗室過完週末，週一卻發現它凝固成能彈跳、還耐機油侵蝕的人造橡膠——氯丁橡膠（潛水衣與汽車皮帶的骨幹）。",
      en: "DuPont chemist Arnold Collins distilled a pungent byproduct of Julius Nieuwland's acetylene reactions and left a vial standing over a weekend. By Monday it had cured into an oil-resistant bouncing elastomer—neoprene."
    },
    source: {
      zh: "1930 · 美國威爾明頓 · Arnold Collins（DuPont）",
      en: "1930 · Wilmington, Delaware · Arnold Collins, DuPont"
    },
    query: "Arnold Collins 1930 neoprene DuPont Carothers Nieuwland weekend"
  },
  {
    id: "aerogel-jelly-bet",
    year: "1931",
    tag: "chemistry",
    title: {
      zh: "一場「把果凍水分抽乾但不縮水」的打賭，做出冷凍煙霧：氣凝膠",
      en: "A Bet Over Drying Jelly Without Shrinking Created Aerogel"
    },
    story: {
      zh: "基斯特勒跟同事打賭能換掉果凍裡的液體而不讓凝膠塌陷。他藉高溫高壓的超臨界乾燥移除溶劑，保留了滿佈奈米孔隙的輕盈骨架，做出密度逼近空氣的二氧化矽氣凝膠。",
      en: "Samuel Kistler bet a colleague he could replace the liquid inside jelly without collapsing its solid structure. Using supercritical drying to bypass surface tension, he created silica aerogel—an ultralight insulator nicknamed \"frozen smoke.\""
    },
    source: {
      zh: "1931 · 美國太平洋學院 · Samuel Kistler《自然》",
      en: "1931 · College of the Pacific · Samuel Kistler, Nature"
    },
    query: "Samuel Kistler 1931 aerogel jelly bet supercritical drying Nature"
  },
  {
    id: "polyethylene-leaky-autoclave",
    year: "1933",
    tag: "chemistry",
    title: {
      zh: "漏進微量氧氣的高壓釜，結出一層白蠟狀塑膠膜：聚乙烯",
      en: "A Leaky Autoclave Left a Waxy White Solid: Polyethylene"
    },
    story: {
      zh: "英國 ICI 的福賽特與吉布森把乙烯與苯甲醛送進極高壓釜反應，卻因封口微漏混進痕量氧氣。拆開後器壁多出層白蠟狀固體，成了當今全球產量最大的塑膠袋與奶瓶原料。",
      en: "Eric Fawcett and Reginald Gibson pressurized ethylene and benzaldehyde inside an ICI autoclave that accidentally leaked trace oxygen. Opening the vessel revealed a waxy white solid—polyethylene, now the world's most common plastic."
    },
    source: {
      zh: "1933 · 英國諾斯維奇 · Eric Fawcett & Reginald Gibson（ICI）",
      en: "1933 · Northwich, UK · Eric Fawcett & Reginald Gibson, ICI"
    },
    query: "Fawcett Gibson 1933 ICI polyethylene leaky autoclave oxygen"
  },
  {
    id: "plexiglas-unsticking-glue",
    year: "1933",
    tag: "chemistry",
    title: {
      zh: "沒把兩片玻璃黏在一起，反長出晶瑩防碎的有機玻璃：壓克力",
      en: "A Failed Glass Glue Turned Into Crystal-Clear Acrylic"
    },
    story: {
      zh: "德國化學家羅姆想拿甲基丙烯酸甲酯當兩片玻璃間的安全黏著劑，它卻不肯貼緊玻璃，反倒自行聚合成透明、輕巧又耐撞的硬板。1933 年「壓克力」（Plexiglas）問世，走進戰機座艙與水族館。",
      en: "Otto Röhm tried bonding two glass panes with methyl methacrylate, only to see it refuse to stick and polymerize into a clear, shatter-resistant sheet instead. Trademarked Plexiglas in 1933, acrylic quickly outfitted aircraft canopies and aquariums."
    },
    source: {
      zh: "1933 · 德國達姆施塔特 · Otto Röhm（Röhm & Haas）",
      en: "1933 · Darmstadt, Germany · Otto Röhm, Röhm & Haas"
    },
    query: "Otto Rohm 1933 Plexiglas PMMA acrylic discovery Darmstadt"
  },
  {
    id: "saran-wrap-green-vial",
    year: "1933",
    tag: "chemistry",
    title: {
      zh: "洗不掉的綠色油膩瓶垢，褪色去味後變身廚房保鮮膜",
      en: "Unwashable Green Vial Residue Became Saran Wrap"
    },
    story: {
      zh: "陶氏化學實驗員懷利怎麼刷都洗不掉試管裡的怪異殘膜，檢驗發現是聚偏二氯乙烯。它起初又綠又臭，在二戰被拿來包裹戰機防海鹽鏽蝕，戰後除色去味才成為家家戶戶的保鮮膜。",
      en: "Dow Chemical lab worker Ralph Wiley found a stubborn oily residue lining a vial that refused every scrubbing effort. Initially a dark, smelly wartime coating shielding fighter planes from salt spray, deodorized PVDC later became Saran Wrap."
    },
    source: {
      zh: "1933 · 密西根米德蘭 · Ralph Wiley（Dow Chemical）",
      en: "1933 · Midland, Michigan · Ralph Wiley, Dow Chemical"
    },
    query: "Ralph Wiley 1933 Saran PVDC Dow Chemical vial green film"
  },
  {
    id: "nylon-hallway-pull",
    year: "1935",
    tag: "chemistry",
    title: {
      zh: "抽絲拉過實驗室走廊的靈感，催生了合成纖維之王：尼龍",
      en: "A Hallway String-Pulling Game Paved the Way for Nylon"
    },
    story: {
      zh: "1930 年卡羅瑟斯的助理希爾趁老闆外出，拿玻棒沾熔融聚酯一路拉成堅韌細絲。這份冷拉增強的發現指引杜邦轉攻耐熱耐洗的聚醯胺，在 1935 年合成 Nylon 6,6，震撼牙刷與絲襪市場。",
      en: "While Wallace Carothers stepped out in 1930, assistant Julian Hill playfully drew molten polyester into strong glossy fibers down a hallway. That cold-drawing breakthrough guided DuPont to synthesize Nylon 6,6 in 1935."
    },
    source: {
      zh: "1935 · 美國威爾明頓 · Wallace Carothers 團隊（DuPont）",
      en: "1935 · Wilmington, Delaware · Wallace Carothers team, DuPont"
    },
    query: "Wallace Carothers Julian Hill 1935 nylon 66 DuPont cold drawing"
  },
  {
    id: "edta-citric-acid-substitute",
    year: "1935",
    tag: "chemistry",
    title: {
      zh: "替紡織廠找檸檬酸廉價替身，造出六隻手抓死重金屬的 EDTA",
      en: "Seeking a Citric Acid Substitute Created Six-Armed EDTA"
    },
    story: {
      zh: "德國依賴進口檸檬酸軟化紡織染整用水，奧地利化學家明茨在 1935 年設計出多胺多羧酸分子 EDTA。它像六指鐵爪般緊緊螯合鈣與重金屬離子，如今護守著採血試管抗凝、洗劑與解毒療法。",
      en: "Tasked with replacing costly imported citric acid to soften textile dyeing water, Austrian chemist Ferdinand Münz synthesized EDTA in 1935. The six-clawed chelator now grips metals in blood tubes, detergents, and heavy-metal poisoning therapy."
    },
    source: {
      zh: "1935 · 德國 IG Farben · Ferdinand Münz",
      en: "1935 · IG Farben, Germany · Ferdinand Münz"
    },
    query: "Ferdinand Munz 1935 EDTA IG Farben citric acid chelator"
  },
  {
    id: "technetium-cyclotron-foil",
    year: "1937",
    tag: "chemistry",
    title: {
      zh: "寄去義大利的報廢迴旋加速器鉬箔，藏著首位人造元素：鎝",
      en: "A Discarded Cyclotron Foil Held the First Synthetic Element: Technetium"
    },
    story: {
      zh: "長期空缺的 43 號元素遲遲沒在地球礦石裡現身。佩里耶與塞格雷檢驗一塊從柏克萊迴旋加速器寄來的報廢鉬導向箔片，果真發現被氘核撞出來的人造元素鎝。",
      en: "Missing element 43 resisted every mineral hunt until Carlo Perrier and Emilio Segrè analyzed a discarded molybdenum foil mailed from Berkeley's cyclotron. Deuteron bombardment had forged technetium, the first artificially produced element."
    },
    source: {
      zh: "1937 · 巴勒莫大學 · Carlo Perrier & Emilio Segrè",
      en: "1937 · University of Palermo · Carlo Perrier & Emilio Segrè"
    },
    query: "technetium 1937 Perrier Segre Berkeley cyclotron molybdenum foil"
  },
  {
    id: "polyurethane-swiss-cheese",
    year: "1937",
    tag: "chemistry",
    title: {
      zh: "想繞開尼龍專利的失敗氣泡，膨脹成沙發與隔熱泡棉",
      en: "Flawed Bubbles in a Nylon Workaround Became Polyurethane Foam"
    },
    story: {
      zh: "德國拜耳集團的奧托・拜耳為了避開杜邦的尼龍專利，將二異氰酸酯與多元醇聚合，不料副產的二氧化碳把塊材撐得像瑞士乳酪般滿是氣孔。這個瑕疵反而催生了床墊、沙發泡棉與隔熱板。",
      en: "Seeking to sidestep DuPont's nylon patents, Otto Bayer reacted diisocyanates with polyols, only to have stray CO2 bubbles turn early castings into \"Swiss cheese.\" That flaw evolved into modern polyurethane cushions and building insulation."
    },
    source: {
      zh: "1937 · 德國勒沃庫森 · Otto Bayer（IG Farben）",
      en: "1937 · Leverkusen, Germany · Otto Bayer, IG Farben"
    },
    query: "Otto Bayer 1937 polyurethane foam Swiss cheese IG Farben"
  },
  {
    id: "cyclamate-cigarette-sweet",
    year: "1937",
    tag: "chemistry",
    title: {
      zh: "隨手把香菸擱在實驗桌上，抽回嘴邊竟甜得像沾糖：甜精",
      en: "A Cigarette Set on the Lab Bench Turned Sweet: Cyclamate"
    },
    story: {
      zh: "伊利諾大學博士生斯韋達研究退燒藥時，把抽到一半的香菸擱在實驗台上，再叼起時菸嘴意外泛起強烈的甘甜。追查桌上沾到的氨基磺酸鹽粉塵，便催生了比蔗糖甜三十倍的代糖甜精。",
      en: "Graduate student Michael Sveda laid his cigarette on a University of Illinois lab bench while testing fever-reducing drugs. Putting it back to his lips revealed a shockingly sweet residue—launching sodium cyclamate, 30 times sweeter than sugar."
    },
    source: {
      zh: "1937 · 美國伊利諾大學 · Michael Sveda",
      en: "1937 · University of Illinois · Michael Sveda"
    },
    query: "Michael Sveda 1937 cyclamate cigarette University of Illinois"
  },
  {
    id: "epoxy-denture-resin",
    year: "1938",
    tag: "chemistry",
    title: {
      zh: "原本想用來做假牙的新樹脂，轉身成為工業萬用環氧膠",
      en: "A Disappointing Denture Resin Became Epoxy Super-Adhesive"
    },
    story: {
      zh: "瑞士化學家卡斯坦在 1938 年合成出低收縮的環氧樹脂，滿心盼望能做出更耐用的假牙基底。雖然牙科表現不如預期，它極強的黏著力與耐腐蝕性卻成為航太、電路板與塗料的命脈。",
      en: "Pierre Castan synthesized an epoxide resin in 1938 hoping to craft durable, tight-fitting dental prosthetics. Unsuited for dentures, its ferocious bonding strength and chemical stability quickly turned epoxy into an industrial mainstay."
    },
    source: {
      zh: "1938 · 瑞士蘇黎世 · Pierre Castan（De Trey Frères）",
      en: "1938 · Zurich, Switzerland · Pierre Castan, De Trey Frères"
    },
    query: "Pierre Castan 1938 epoxy resin denture patent Switzerland"
  },
  {
    id: "polypropylene-clogged-pipe",
    year: "1951",
    tag: "chemistry",
    title: {
      zh: "想把煉油副產氣變成高辛烷汽油，結果塑膠塞爆反應管",
      en: "Chasing High-Octane Fuel Clogged Pipes With Polypropylene"
    },
    story: {
      zh: "菲利普斯石油的霍根與班克斯拿鉻觸媒處理丙烯氣體，打算提升汽油產率，不料管線竟被白色結晶固體徹底堵死。這個意外「管垢」正是今日餐盒、保險桿與瓶蓋常見的聚丙烯。",
      en: "J. Paul Hogan and Robert Banks ran propylene over a chromium catalyst hoping to upgrade refinery fuel into high-octane gasoline. Instead, a white crystalline solid clogged their pipe—discovering polypropylene and HDPE."
    },
    source: {
      zh: "1951 · 美國奧克拉荷馬巴特爾斯維爾 · J. Paul Hogan & Robert Banks",
      en: "1951 · Bartlesville, Oklahoma · J. Paul Hogan & Robert Banks"
    },
    query: "Paul Hogan Robert Banks 1951 polypropylene Phillips Petroleum gasoline"
  },
  {
    id: "corningware-overheated-kiln",
    year: "1953",
    tag: "chemistry",
    title: {
      zh: "溫控失靈飆上 900 °C，玻璃沒融化反而摔在地上彈起來",
      en: "A Runaway 900 °C Furnace Turned Glass Into Bouncing Ceramic"
    },
    story: {
      zh: "斯托基將感光玻璃送進預定 600 °C 的電窯，控溫器故障卻讓爐溫衝到 900 °C。以為打開會見到一灘廢液，未料出現的乳白硬板失手掉地竟然彈起如鐵，康寧玻璃陶瓷與飛彈鼻錐由此誕生。",
      en: "When a malfunctioning kiln overheated Donald Stookey's photosensitive glass from 600 °C to 900 °C, he braced for a melted puddle. Instead he pulled out an opaque sheet that bounced off concrete like steel—Pyroceram glass-ceramic (CorningWare)."
    },
    source: {
      zh: "1953 · 紐約州康寧 · S. Donald Stookey（Corning）",
      en: "1953 · Corning, New York · S. Donald Stookey, Corning Glass Works"
    },
    query: "Donald Stookey 1953 Pyroceram 900 C furnace CorningWare"
  },
  {
    id: "polycarbonate-stuck-rod",
    year: "1953",
    tag: "chemistry",
    title: {
      zh: "把攪拌棒死死焊進燒杯的硬透明怪膠：聚碳酸酯",
      en: "A Resin That Permanently Trapped a Stirring Rod: Polycarbonate"
    },
    story: {
      zh: "1953 年拜耳的施內爾與奇異的福克斯各自合成聚碳酸酯。福克斯的樣品冷卻後硬如岩石，不但死死黏住玻璃攪拌棒，連猛砸重擊都不碎裂，日後成為防彈玻璃、光碟與鏡片材料。",
      en: "In 1953 Hermann Schnell at Bayer and Daniel Fox at General Electric independently synthesized polycarbonate. Fox's batch hardened into an almost unbreakable amber lump encasing his glass stirring rod—a toughness later exploited in lenses, CDs, and shields."
    },
    source: {
      zh: "1953 · 德國烏丁根／美國皮茨菲爾德 · Hermann Schnell & Daniel Fox",
      en: "1953 · Uerdingen & Pittsfield · Hermann Schnell & Daniel Fox"
    },
    query: "Daniel Fox Hermann Schnell 1953 polycarbonate Lexan stirring rod"
  },
  {
    id: "scotchgard-spilled-shoe",
    year: "1953",
    tag: "chemistry",
    title: {
      zh: "滴在助理帆布鞋上的含氟液體，怎麼洗都洗不掉髒也沾不上",
      en: "Spilled Fluorochemical Refused to Stain a Canvas Sneaker"
    },
    story: {
      zh: "3M 化學家雪曼實驗時灑了幾滴新型氟橡膠在助理的帆布鞋上，肥皂、酒精全擦不掉，但那小塊布竟連油污和水也滲不進去。這雙怪鞋催生出防潑水抗污塗料 Scotchgard。",
      en: "When a drop of experimental fluorochemical synthetic rubber splashed onto a lab assistant's canvas shoe at 3M, Patsy Sherman noticed it resisted soap, alcohol, and water yet repelled oil and dirt. That accidental patch spawned Scotchgard."
    },
    source: {
      zh: "1953 · 美國聖保羅 · Patsy Sherman & Sam Smith（3M）",
      en: "1953 · St. Paul, Minnesota · Patsy Sherman & Sam Smith, 3M"
    },
    query: "Patsy Sherman Sam Smith 1953 Scotchgard 3M spilled canvas shoe"
  },
  {
    id: "ziegler-natta-nickel-effect",
    year: "1953",
    tag: "chemistry",
    title: {
      zh: "酸洗釜內殘留的微量鎳誤殺長鏈，反指引出低壓聚乙烯革命",
      en: "Trace Nickel Contamination Led Straight to Low-Pressure Plastics"
    },
    story: {
      zh: "齊格勒實驗室的乙烯聚合突然老是停在短短的丁烯，查明是高壓釜經酸洗後滲出痕量鎳所致。他順著這股「鎳效應」普查其他過渡金屬，於 1953 年找到鋯與鈦觸媒，讓塑膠能在常壓下順暢成形。",
      en: "When Karl Ziegler's ethylene reactions suddenly stalled at short butene dimers, he traced the snag to trace nickel etched from an acid-washed autoclave. Scanning transition metals led to titanium catalysts in 1953, enabling low-pressure HDPE."
    },
    source: {
      zh: "1953 · 德國米爾海姆煤炭研究所 · Karl Ziegler 團隊",
      en: "1953 · Max Planck Institute for Coal Research, Mülheim · Karl Ziegler"
    },
    query: "Karl Ziegler 1953 nickel effect autoclave titanium HDPE catalyst"
  },
  {
    id: "tyvek-fluffy-extrusion",
    year: "1955",
    tag: "chemistry",
    title: {
      zh: "實驗管線噴出的白色棉花絮，壓成撕不破的信封紙：Tyvek",
      en: "White Polyethylene Fluff From a Test Pipe Became Tear-Proof Tyvek"
    },
    story: {
      zh: "杜邦研究員懷特發現實驗室聚乙烯管口噴出一團細密雪白的纖維絮。團隊將它經閃蒸紡絲熱壓成似紙非紙的強韌薄片，成就今日極難撕破的快遞信封、防水屋膜與防護衣。",
      en: "DuPont researcher Jim White noticed a web of white polyethylene fluff shooting from an experimental pipe. Flash-spun and bonded under heat, those microscopic strands became paper-like yet tear-proof Tyvek envelopes and housewrap."
    },
    source: {
      zh: "1955 · 美國威爾明頓 · Jim White（DuPont）",
      en: "1955 · Wilmington, Delaware · Jim White, DuPont"
    },
    query: "Jim White 1955 Tyvek DuPont polyethylene fluff discovery"
  },
  {
    id: "lycra-spandex-rubber",
    year: "1958",
    tag: "chemistry",
    title: {
      zh: "歷時近十年取代束腹橡膠絲，拉長五倍仍能回彈：萊卡",
      en: "Replacing Rubber in Corsets Yielded 500%-Stretch Spandex"
    },
    story: {
      zh: "杜邦化學家希弗斯費時近十年替塑身衣尋找不會老化斷裂的橡膠替代品，最終合成出由聚氨酯軟硬鏈段組成的彈性纖維。它能拉長超過五倍再瞬即復原，從此重塑運動服與泳裝。",
      en: "Joseph Shivers spent nearly a decade at DuPont searching for a synthetic substitute for fragile rubber in corsets. His segmented polyurethane fiber stretched over 500% and snapped cleanly back, becoming Lycra (spandex)."
    },
    source: {
      zh: "1958 · 美國維吉尼亞韋恩斯伯勒 · Joseph Shivers（DuPont）",
      en: "1958 · Waynesboro, Virginia · Joseph Shivers, DuPont"
    },
    query: "Joseph Shivers 1958 Lycra spandex DuPont Fiber K"
  },
  {
    id: "alkaline-battery-toy-car",
    year: "1959",
    tag: "chemistry",
    title: {
      zh: "員工餐廳的兩台玩具車賽跑，贏下了現代鹼性電池的量產門票",
      en: "A Cafeteria Toy-Car Race Sold the Alkaline Battery"
    },
    story: {
      zh: "永備工程師尤里改用鋅粉與氫氧化鉀電解液設計出超長效電池，但高層看報告仍半信半疑。他乾脆去買兩輛同款玩具車在員工餐廳地板對決，新電池跑完一圈又一圈直到主管看膩點頭。",
      en: "Eveready engineer Lewis Urry replaced zinc-carbon paste with powdered zinc and alkaline KOH, then proved its edge by racing two identical toy cars across the company cafeteria. The alkaline car lapped the room long after its rival died, winning production funding in 1959."
    },
    source: {
      zh: "1959 · 美國克里夫蘭 · Lewis Urry（Eveready）",
      en: "1959 · Cleveland, Ohio · Lewis Urry, Eveready"
    },
    query: "Lewis Urry 1959 alkaline battery toy car cafeteria Eveready"
  },
  {
    id: "carbon-fiber-pan-osaka",
    year: "1959",
    tag: "chemistry",
    title: {
      zh: "把壓克力纖維拿去高溫炭化，燒出改寫飛機與單車的碳纖維",
      en: "Baking Acrylic Thread Forged High-Strength Carbon Fiber"
    },
    story: {
      zh: "日本工業技術試驗所的進藤昭男在研究聚丙烯腈（PAN）纖維碳化過程時，燒製出強度與模數遠超預期的新型碳纖維。這項工藝經後續拉升改良，成為現代客機機翼與頂級跑車骨幹。",
      en: "While studying the pyrolysis of polyacrylonitrile (PAN) yarn in Osaka, Akio Shindo fabricated carbon fibers with dramatically improved stiffness. Subsequent tension-heating refinements turned PAN carbon fiber into the backbone of modern jets and bikes."
    },
    source: {
      zh: "1959 · 日本大阪工業技術試驗所 · 進藤昭男",
      en: "1959 · Government Industrial Research Institute, Osaka · Akio Shindo"
    },
    query: "Akio Shindo 1959 polyacrylonitrile PAN carbon fiber Osaka"
  },
  {
    id: "nitinol-pipe-lighter",
    year: "1961",
    tag: "chemistry",
    title: {
      zh: "會議室裡一支菸斗打火機，讓揉皺的金屬條當場彈回原形",
      en: "A Pipe Lighter Flame Snapped Crumpled Nitinol Straight"
    },
    story: {
      zh: "比勒 1959 年在美國海軍實驗室煉出鎳鈦合金（Nitinol），1961 年進度會上傳閱摺成手風琴的樣品。主管穆齊隨手拿菸斗打火機一烤，冷縮的金屬瞬間猛力拉直，揭開形狀記憶合金時代。",
      en: "William Buehler created nickel-titanium alloy Nitinol in 1959, and an accordion-folded strip circulated at a 1961 review meeting. When director David Muzzey held his pipe lighter beneath it, the crumpled metal snapped straight, unveiling shape-memory alloys."
    },
    source: {
      zh: "1961 · 美國海軍軍械實驗室 · William Buehler & David Muzzey",
      en: "1961 · U.S. Naval Ordnance Laboratory · William Buehler & David Muzzey"
    },
    query: "William Buehler David Muzzey 1961 nitinol pipe lighter shape memory"
  },
  {
    id: "kevlar-cloudy-solution",
    year: "1965",
    tag: "chemistry",
    title: {
      zh: "差點被倒掉的那桶混濁稀湯，抽出了能擋子彈的克維拉",
      en: "A Cloudy Watery Brew Spun Into Bullet-Stopping Kevlar"
    },
    story: {
      zh: "杜邦的克沃勒克調出一批看起來像混濁牛奶般的低黏度溶液，技術員嫌它不像蜜糖般濃稠還怕塞住噴頭而拒紡。她堅持試紡後，成品纖維竟比同重量鋼材強韌五倍，成就防彈背心克維拉。",
      en: "Stephanie Kwolek mixed a cloudy, watery opalescent solution that DuPont technicians expected would clog the spinneret. Persuading them to spin it anyway yielded fibers five times stronger than steel by weight—Kevlar."
    },
    source: {
      zh: "1965 · 美國威爾明頓 · Stephanie Kwolek（DuPont）",
      en: "1965 · Wilmington, Delaware · Stephanie Kwolek, DuPont"
    },
    query: "Stephanie Kwolek 1965 Kevlar cloudy solution DuPont spinneret"
  },
  {
    id: "memory-foam-nasa-crash",
    year: "1966",
    tag: "chemistry",
    title: {
      zh: "為飛機墜毀吸收衝擊設計的慢回彈泡棉，後來托起無數睡眠",
      en: "NASA Crash-Cushion Foam Migrated Into Everyday Mattresses"
    },
    story: {
      zh: "約斯特與窪川千春替 NASA 艾姆斯中心開發出開孔黏彈性聚氨酯泡棉，專門用來在飛機迫降時貼合並分散乘客身體壓力。這套「慢回彈」配方後來走下艙門，成為風靡全球的記憶床墊。",
      en: "Charles Yost and Chiharu Kubokawa engineered open-cell viscoelastic polyurethane foam under a NASA Ames contract to absorb crash loads in aircraft seats. Released commercially decades later, it reshaped pillows and memory-foam mattresses."
    },
    source: {
      zh: "1966 · 美國 NASA 艾姆斯研究中心 · Charles Yost & Chiharu Kubokawa",
      en: "1966 · NASA Ames Research Center · Charles Yost & Chiharu Kubokawa"
    },
    query: "Charles Yost Chiharu Kubokawa 1966 NASA memory foam temper foam"
  },
  {
    id: "conductive-polymer-1000x",
    year: "1967",
    tag: "chemistry",
    title: {
      zh: "把催化劑誤加一千倍，黑色廢粉閃成能導電的銀亮塑膠膜",
      en: "Adding 1,000x Too Much Catalyst Turned Plastic Into a Conductor"
    },
    story: {
      zh: "白川英樹實驗室的訪問研究員邊亨植疑因單位誤讀，將聚乙炔催化劑錯加一千倍，本該產出黑粉卻長出銀亮薄膜。十年後摻入碘蒸氣竟讓它像金屬般導電，摘下 2000 年諾貝爾化學獎。",
      en: "In Hideki Shirakawa's Tokyo lab, visiting researcher Hyung Chick Pyun mistakenly added roughly 1,000 times too much catalyst to acetylene, turning expected black powder into shiny silvery film. Iodine doping in 1977 made it conduct like metal, winning the 2000 Nobel Prize."
    },
    source: {
      zh: "1967 · 東京工業大學 · 白川英樹 & 邊亨植",
      en: "1967 · Tokyo Institute of Technology · Hideki Shirakawa & Hyung Chick Pyun"
    },
    query: "Hideki Shirakawa 1967 Hyung Chick Pyun polyacetylene 1000 times catalyst"
  },
  {
    id: "gore-tex-angry-yank",
    year: "1969",
    tag: "chemistry",
    title: {
      zh: "怎麼慢拉都扯斷，氣急敗壞猛拽一把卻撕出防水透氣膜",
      en: "An Impatient Yank Stretched PTFE Into Breathable Gore-Tex"
    },
    story: {
      zh: "鮑勃・高爾反覆加熱鐵氟龍棒想慢慢拉成止洩帶卻一扯就斷。就在氣惱失控時他用力猛拉一根熱棒，材料竟驟然拉長十倍還滿佈微孔，誕生阻擋雨水又排出汗氣的 Gore-Tex。",
      en: "Bob Gore repeatedly snapped heated PTFE rods while trying to stretch them slowly into plumber's tape. Out of sheer frustration he gave a hot rod a sharp violent yank—it expanded dramatically into a porous, waterproof-breathable membrane: Gore-Tex."
    },
    source: {
      zh: "1969 · 美國德拉瓦州紐瓦克 · Robert W. Gore",
      en: "1969 · Newark, Delaware · Robert W. Gore"
    },
    query: "Bob Gore 1969 Gore-Tex ePTFE frustrated yank rod"
  },
  {
    id: "superabsorbent-super-slurper",
    year: "1974",
    tag: "chemistry",
    title: {
      zh: "原想幫農田鎖水的「超級吸星粉」，改寫了嬰兒尿布的重量",
      en: "Drought-Fighting \"Super Slurper\" Powder Transformed Diapers"
    },
    story: {
      zh: "美國農業部實驗室為保住乾旱農田水分，接枝出能狂吸自身數百倍重液體的高吸水聚合物「Super Slurper」。農業成本太高，卻迅速被商業化導入拋棄式嬰兒尿布與衛生用品。",
      en: "USDA researchers engineered a starch-grafted polymer called \"Super Slurper\" to hold rainwater inside dry soil, absorbing hundreds of times its weight in water. Too costly for farms, the thirsty powder quickly revolutionized disposable diapers."
    },
    source: {
      zh: "1974 · 美國農業部伊利諾皮奧里亞實驗室 · USDA NRRL",
      en: "1974 · USDA Northern Regional Research Lab, Peoria"
    },
    query: "USDA 1974 Super Slurper superabsorbent polymer diaper Peoria"
  },
  {
    id: "sucralose-test-taste",
    year: "1976",
    tag: "chemistry",
    title: {
      zh: "一句「去測一下」（test）聽成「去嚐一下」（taste）：三氯蔗糖",
      en: "Mishearing \"Test\" as \"Taste\" Discovered Sucralose"
    },
    story: {
      zh: "倫敦伊莉莎白女王學院想把蔗糖改造成工業原料，教授霍夫要研究員法德尼斯「test」新的含氯糖衍生物，卻被聽成「taste」。他直接沾上舌尖後甜到震驚，發現甜度達蔗糖六百倍的三氯蔗糖。",
      en: "Working on industrial chlorinated sugars in London, professor Leslie Hough asked researcher Shashikant Phadnis to \"test\" a new compound. Phadnis misheard \"taste,\" touched it to his tongue, and discovered sucralose—600 times sweeter than table sugar."
    },
    source: {
      zh: "1976 · 倫敦伊莉莎白女王學院 · Leslie Hough & Shashikant Phadnis",
      en: "1976 · Queen Elizabeth College, London · Leslie Hough & Shashikant Phadnis"
    },
    query: "Shashikant Phadnis Leslie Hough 1976 sucralose test taste Splenda"
  },
  {
    id: "lithium-ion-cobalt-oxide",
    year: "1980",
    tag: "chemistry",
    title: {
      zh: "換掉易燃金屬鋰改用鈷酸鋰，把口袋裡的電池電壓直接翻倍",
      en: "Swapping In Cobalt Oxide Doubled Battery Voltage for Mobile Life"
    },
    story: {
      zh: "早期可充鋰電池採金屬鋰極板容易短路起火。古迪納夫團隊在牛津改用層狀鈷酸鋰作為正極，不只大幅提高安全性還把輸出電壓翻倍至 4 伏特，替智慧型手機與電動車鋪平能源心臟。",
      en: "Early rechargeable lithium designs using metallic lithium risked short circuits and fire. John Goodenough's Oxford team switched the cathode to layered lithium cobalt oxide in 1980, doubling cell voltage to 4 volts and enabling smartphones and EVs."
    },
    source: {
      zh: "1980 · 牛津大學無機化學實驗室 · John Goodenough 團隊",
      en: "1980 · University of Oxford · John Goodenough group"
    },
    query: "John Goodenough 1980 lithium cobalt oxide LiCoO2 cathode Oxford"
  },
  {
    id: "carbon-nanotubes-tem",
    year: "1991",
    tag: "chemistry",
    title: {
      zh: "在電弧碳煙陰極結塊裡，窺見一層層捲起的奈米碳管",
      en: "Arc-Discharge Soot Revealed Nested Hollow Carbon Nanotubes"
    },
    story: {
      zh: "飯島澄男在筑波用高解析電子顯微鏡檢視富勒烯電弧爐陰極長出的黑色碳煙，意外看見由石墨片層捲成的同軸中空細管，直徑僅數奈米，掀起全球奈米材料與強韌複合纖維熱潮。",
      en: "Inspecting soot deposited on the cathode of an arc-discharge fullerene chamber in Tsukuba, Sumio Iijima resolved hollow coaxial tubes rolled from graphene sheets just nanometers wide, igniting modern carbon nanotube research."
    },
    source: {
      zh: "1991 · 日本筑波 NEC 基礎研究所 · 飯島澄男《自然》",
      en: "1991 · NEC Fundamental Research Lab, Tsukuba · Sumio Iijima, Nature"
    },
    query: "Sumio Iijima 1991 carbon nanotubes Nature arc discharge TEM"
  },
  {
    id: "yinmn-blue-furnace",
    year: "2009",
    tag: "chemistry",
    title: {
      zh: "想烤新電子材料卻拖出兩百年來第一種全新藍顏料：YInMn 藍",
      en: "Testing Electronics Oxides Pulled a Brand-New Blue From the Kiln"
    },
    story: {
      zh: "奧勒岡州立大學蘇布拉馬尼安團隊將釔、銦與錳氧化物送進 1,093 °C 爐膛尋找磁性電子材料，開爐卻看見耀眼無比的鮮藍結晶。它耐酸耐熱又會反射紅外線，成了兩百年來首個全新無機藍顏料。",
      en: "Mas Subramanian's Oregon State team baked yttrium, indium, and manganese oxides at 1,093 °C chasing new electronics materials—and pulled out a dazzling blue powder. Acid-proof and heat-reflecting, YInMn became the first new blue pigment in two centuries."
    },
    source: {
      zh: "2009 · 奧勒岡州立大學 · Mas Subramanian 團隊",
      en: "2009 · Oregon State University · Mas Subramanian group"
    },
    query: "Mas Subramanian 2009 YInMn blue Oregon State pigment furnace"
  },
  {
    id: "hooke-cork-cells",
    year: "1665",
    tag: "biology",
    title: {
      zh: "軟木塞薄片裡像修道院小室的空孔，催生「細胞」一詞",
      en: "Empty Cork Chambers Named After Monastery Cells"
    },
    story: {
      zh: "羅伯特・虎克用自製複式顯微鏡觀察橡木軟木塞切片，看見整齊排列的蜂巢狀空腔，聯想到修道士起居的單人小室（cell）。他其實只看到死去植物細胞留下的細胞壁，卻替整個生命科學留下了最基礎的名字。",
      en: "Robert Hooke sliced oak cork beneath his compound microscope and saw neat honeycomb cavities resembling monks’ austere cells. He was looking only at dead plant cell walls, yet he gave biology its foundational unit and name."
    },
    source: {
      zh: "1665 · 倫敦皇家學會 · 羅伯特・虎克《微物圖誌》",
      en: "1665 · Royal Society, London · Robert Hooke, Micrographia"
    },
    query: "Robert Hooke 1665 Micrographia cork cells monastery"
  },
  {
    id: "redi-meat-jars-flies",
    year: "1668",
    tag: "biology",
    title: {
      zh: "替一半腐肉罐蒙上細紗布，終結「腐肉生蛆」舊說",
      en: "Gauze Over Rotting Meat Disproved Spontaneous Maggots"
    },
    story: {
      zh: "弗朗切斯科・雷迪把腐肉分裝進密封、覆紗布與敞開的玻璃罐，結果只有蒼蠅進得去的罐子長出蛆，紗布上則留滿蟲卵。這場設計俐落的對照實驗，第一次正面動搖了流傳兩千年的自然發生說。",
      en: "Francesco Redi placed rotting meat in open, gauze-covered, and sealed jars; maggots appeared only where flies could reach, while eggs piled atop the gauze. That crisp controlled setup delivered the first major blow to spontaneous generation."
    },
    source: {
      zh: "1668 · 佛羅倫斯 · 弗朗切斯科・雷迪《昆蟲生成實驗》",
      en: "1668 · Florence · Francesco Redi, Experiments on the Generation of Insects"
    },
    query: "Francesco Redi 1668 rotting meat gauze jars spontaneous generation"
  },
  {
    id: "leeuwenhoek-tooth-scrapings",
    year: "1683",
    tag: "biology",
    title: {
      zh: "從自己牙垢刮下的白泥裡，遊動著比王國人口還多的微物",
      en: "More Living Creatures in Tooth Plaque Than a Kingdom"
    },
    story: {
      zh: "沒有受過大學訓練的荷蘭布商雷文霍克，磨出比同行清晰許多的單透鏡，把自己的牙垢加水放上載玻片，竟看見無數會旋轉衝刺的桿狀與球狀小生命。他在寄往英國皇家學會的信裡驚呼，自己嘴裡的「小動物」比整個聯合省的人口還多，那是人類史上首度目擊細菌。",
      en: "Dutch cloth merchant Antonie van Leeuwenhoek mixed plaque scraped from his own teeth with rainwater beneath his hand-ground single lens and watched darting rods and spheres. In a 1683 letter to the Royal Society, he remarked that his mouth held more living 'animalcules' than people in the United Netherlands — the first documented sighting of bacteria."
    },
    source: {
      zh: "1683 · 荷蘭台夫特 · 安東尼・范・雷文霍克致皇家學會信函",
      en: "1683 · Delft · Antonie van Leeuwenhoek, Royal Society Letter"
    },
    query: "Antonie van Leeuwenhoek 1683 dental plaque bacteria animalcules letter"
  },
  {
    id: "trembley-hydra-regeneration",
    year: "1740",
    tag: "biology",
    title: {
      zh: "以為撈到水生植物而對半剪開，結果兩半都長成完整水螅",
      en: "Cutting a Suspected Plant in Half Grew Two Animals"
    },
    story: {
      zh: "亞伯拉罕・特朗布萊在池塘撈起會擺動觸手的綠色小生物，猜想它大概是植物，於是拿剪刀橫切驗證。沒想到兩截短短數日便各長出新的頭部與足部並繼續捕食，意外揭開水螅驚人的全身再生能力。",
      en: "Abraham Trembley snipped a tiny green pond polyp in half to test whether it was a plant, expecting it to regrow like branches. Within days both halves regenerated complete moving animals that hunted prey, exposing Hydra’s extraordinary regeneration."
    },
    source: {
      zh: "1740 · 荷蘭海牙 · 亞伯拉罕・特朗布萊水螅實驗",
      en: "1740 · The Hague · Abraham Trembley, Hydra Experiments"
    },
    query: "Abraham Trembley 1740 hydra regeneration cut in half"
  },
  {
    id: "linnaeus-whales-mammals",
    year: "1758",
    tag: "biology",
    title: {
      zh: "把鯨魚從魚類名單硬生生抽走，改列進哺乳動物",
      en: "Moving Whales Out of Fish and Into Mammals"
    },
    story: {
      zh: "卡爾・林奈在《自然系統》第十版裡，不顧幾千年來「游在水裡像魚就是魚」的直覺，依據溫血、肺呼吸與哺乳特徵，正式把鯨與海豚劃入哺乳綱。這項震撼當時讀者的改判，也確立了生物學二名法與現代分類基礎。",
      en: "In the 10th edition of Systema Naturae, Carl Linnaeus overruled centuries of folk intuition by pulling whales and dolphins out of fish and grouping them with mammals based on lungs, warm blood, and milk. The move startled contemporaries and anchored modern taxonomy."
    },
    source: {
      zh: "1758 · 瑞典烏普薩拉 · 卡爾・林奈《自然系統》第十版",
      en: "1758 · Uppsala · Carl Linnaeus, Systema Naturae (10th ed.)"
    },
    query: "Carl Linnaeus 1758 Systema Naturae 10th edition whales mammals"
  },
  {
    id: "ingenhousz-submerged-leaves",
    year: "1779",
    tag: "biology",
    title: {
      zh: "把樹葉沉進水裡分曬太陽與陰影，只有陽光照得到的葉面狂冒氧氣泡",
      en: "Submerged Leaves Bubbled Oxygen Only in Sunlight"
    },
    story: {
      zh: "荷蘭醫生揚・英根豪斯將數百片植物葉子浸入清水玻璃瓶，對照陽光與陰暗處後發現，只有綠葉在日光照射下才會釋出能助燃的氧氣，入夜則反過來排出二氧化碳。光合作用「靠光而非靠土」的關鍵機制就此浮現。",
      en: "Dutch physician Jan Ingenhousz submerged plant leaves in jars of water and found that only green parts exposed to sunlight released streams of oxygen bubbles, whereas leaves in darkness gave off carbon dioxide. His work pinpointed light—not soil—as the engine behind plant air renewal."
    },
    source: {
      zh: "1779 · 倫敦 · 揚・英根豪斯《植物實驗》",
      en: "1779 · London · Jan Ingenhousz, Experiments upon Vegetables"
    },
    query: "Jan Ingenhousz 1779 Experiments upon Vegetables sunlight oxygen bubbles"
  },
  {
    id: "spallanzani-bat-earplugs",
    year: "1793",
    tag: "biology",
    title: {
      zh: "失明的蝙蝠仍避開暗室細線，塞住耳朵才撞上牆壁",
      en: "Blinded Bats Dodged Threads Until Their Ears Were Plugged"
    },
    story: {
      zh: "拉扎羅・斯帕蘭扎尼讓蒙眼甚至失明的蝙蝠在拉滿絲線的漆黑房間飛行，發現牠們毫髮無傷；隔年瑞士博物學家路易・朱林改用蠟塞住蝙蝠耳朵，牠們立刻不斷撞牆。斯帕蘭扎尼重複驗證後確認蝙蝠靠聽覺「看見」黑暗，替回聲定位埋下伏筆。",
      en: "Lazzaro Spallanzani found blinded bats could weave cleanly through pitch-dark rooms strung with threads, while Swiss naturalist Louis Jurine showed in 1794 that plugging their ears sent them crashing into walls. Spallanzani confirmed the result, uncovering a puzzle solved a century and a half later as echolocation."
    },
    source: {
      zh: "1793–1794 · 帕維亞與日內瓦 · 斯帕蘭扎尼與路易・朱林",
      en: "1793–1794 · Pavia & Geneva · Lazzaro Spallanzani & Louis Jurine"
    },
    query: "Lazzaro Spallanzani 1793 bats Louis Jurine 1794 plugged ears echolocation"
  },
  {
    id: "wallace-line-bali-lombok",
    year: "1856",
    tag: "biology",
    title: {
      zh: "峇里島與龍目島只隔窄海峽，島上鳥獸卻像分屬兩顆星球",
      en: "Two Neighboring Islands Divided Distinct Evolutionary Worlds"
    },
    story: {
      zh: "阿爾弗雷德・羅素・華萊士橫渡僅約數十公里寬的龍目海峽時驚訝發現，西側峇里島滿是啄木鳥與亞洲系鳥獸，東側龍目島卻驟然換成鳳頭鸚鵡等澳洲系物種。這條被後世稱為「華萊士線」的隱形界線，揭開了深海溝與板塊分隔如何雕刻地球物種版圖。",
      en: "Crossing the narrow strait from Bali to Lombok, Alfred Russel Wallace noticed Asian birds like woodpeckers vanish abruptly, replaced by Australasian cockatoos and honeyeaters just miles away. Later named the Wallace Line, the invisible barrier revealed how deep-water trenches separate evolutionary histories."
    },
    source: {
      zh: "1856 · 印尼峇里島與龍目島 · 阿爾弗雷德・羅素・華萊士（1859 年發表）",
      en: "1856 · Bali & Lombok · Alfred Russel Wallace (articulated 1859)"
    },
    query: "Alfred Russel Wallace 1856 Bali Lombok strait Wallace Line"
  },
  {
    id: "bates-amazon-butterfly-mimicry",
    year: "1861",
    tag: "biology",
    title: {
      zh: "無毒蝴蝶抄襲有毒同行的翅紋，在亞馬遜騙倒捕食鳥類",
      en: "Edible Butterflies Copying Toxic Wings Across the Amazon"
    },
    story: {
      zh: "亨利・沃爾特・貝茲在亞馬遜採集十一年後，整理標本發現明明分屬不同科的無毒粉蝶，竟長得跟難吃的綃蝶一模一樣。這套後來稱為「貝氏擬態」的騙局，成為達爾文演化論最早期也最直觀的野外實證。",
      en: "After eleven years in the Amazon, Henry Walter Bates found edible butterflies evolving near-identical wing markings to unrelated toxic species to deter birds. Presented to the Linnean Society, Batesian mimicry became one of the earliest field proofs of natural selection."
    },
    source: {
      zh: "1861 · 倫敦林奈學會 · 亨利・沃爾特・貝茲（1862 年刊載）",
      en: "1861 · Linnean Society, London · Henry Walter Bates (published 1862)"
    },
    query: "Henry Walter Bates 1861 Linnean Society Amazon butterfly mimicry"
  },
  {
    id: "pasteur-swan-neck-flask",
    year: "1861",
    tag: "biology",
    title: {
      zh: "把燒瓶頸拉成天鵝 S 型，放進空氣仍能讓肉湯清澈不腐",
      en: "S-Shaped Flask Necks Kept Boiled Broth Sterile in Open Air"
    },
    story: {
      zh: "路易・巴斯德把裝著煮沸肉湯的玻璃瓶頸彎成 S 型，讓空氣自由進出、卻將灰塵與孢子卡在彎管低處。只要瓶頸不斷裂，肉湯數月不長細菌；一折斷瓶頸立刻發臭，就此徹底宣告自然發生說退場。",
      en: "Louis Pasteur bent glass flask necks into S-curves that admitted fresh air while trapping falling dust and spores in the lower bend. Boiled broth stayed clear until he snapped the neck open, finally putting spontaneous generation to rest."
    },
    source: {
      zh: "1861 · 巴黎高等師範學院 · 路易・巴斯德",
      en: "1861 · École Normale Supérieure, Paris · Louis Pasteur"
    },
    query: "Louis Pasteur 1861 swan neck flask broth spontaneous generation"
  },
  {
    id: "darwin-orchid-moth-prediction",
    year: "1862",
    tag: "biology",
    title: {
      zh: "看著長達三十公分的蘭花花距，達爾文預言必有一隻巨蛾存在",
      en: "A 30-Centimeter Orchid Spur Predicted an Unseen Giant Moth"
    },
    story: {
      zh: "收到馬達加斯加彗星蘭標本後，查爾斯・達爾文盯著深達約 30 公分的花距大膽斷言：島上必然棲息著口器同樣長度的飛蛾負責授粉。當時不少昆蟲學家覺得荒謬，直到 41 年後的 1903 年，這種巨型天蛾真的被採集命名。",
      en: "Inspecting a Madagascar star orchid with a foot-long nectar spur, Charles Darwin predicted an undiscovered moth with a matching proboscis must pollinate it. Skeptics laughed until 1903—41 years later—when Xanthopan morganii praedicta was finally caught."
    },
    source: {
      zh: "1862 · 英國肯特郡 · 查爾斯・達爾文《蘭花授粉機制》",
      en: "1862 · Down House, Kent · Charles Darwin, Fertilisation of Orchids"
    },
    query: "Charles Darwin 1862 Angraecum sesquipedale Madagascar orchid moth 1903"
  },
  {
    id: "mendel-pea-ratios",
    year: "1865",
    tag: "biology",
    title: {
      zh: "在修道院菜園數了兩萬八千株豌豆，被冷落三十五年的 3 比 1 比例",
      en: "Counting 28,000 Pea Plants Uncovered Ratios Ignored for 35 Years"
    },
    story: {
      zh: "奧古斯丁會修士格雷戈爾・孟德爾花八年紀錄豌豆高低、圓皺與花色，算出穩定的 3:1 分離比例，推論遺傳不是混合稀釋而是獨立顆粒。他的演講在當時幾乎無人理會，直到 1900 年才被三位植物學家各自重新發現。",
      en: "Augustinian friar Gregor Mendel tallied traits across roughly 28,000 pea plants over eight years and found crisp 3:1 inheritance ratios proving traits stay discrete rather than blending. Ignored in his lifetime, the paper waited 35 years to be rediscovered in 1900."
    },
    source: {
      zh: "1865 · 奧匈帝國布爾諾 · 格雷戈爾・孟德爾（1866 年刊載）",
      en: "1865 · Brno, Moravia · Gregor Mendel (published 1866)"
    },
    query: "Gregor Mendel 1865 1866 pea plants inheritance ratios Brno"
  },
  {
    id: "miescher-pus-bandages-dna",
    year: "1869",
    tag: "biology",
    title: {
      zh: "從醫院丟棄的化膿繃帶裡，洗出第一個 DNA 化學物質",
      en: "Isolating DNA From Used Surgical Pus Bandages"
    },
    story: {
      zh: "年輕的瑞士化學家弗里德里希・米歇爾每週收集杜賓根醫院換下的化膿繃帶，洗出白血球細胞核後，驚訝分離出一種富含磷、不含硫的未知酸性物質。他將之命名為「核素」（nuclein），比人類明白它就是遺傳密碼 DNA 早了七十多年。",
      en: "Swiss biochemist Friedrich Miescher collected pus-soaked bandages from a nearby Tübingen clinic to harvest white blood cells, extracting a strange phosphorus-rich, sulfur-free substance from their nuclei. He named it 'nuclein'—discovering DNA more than seven decades before its genetic role was known."
    },
    source: {
      zh: "1869 · 德國杜賓根大學 · 弗里德里希・米歇爾",
      en: "1869 · University of Tübingen · Friedrich Miescher"
    },
    query: "Friedrich Miescher 1869 nuclein pus bandages DNA Tubingen"
  },
  {
    id: "flemming-mitosis-aniline-dye",
    year: "1879",
    tag: "biology",
    title: {
      zh: "拿新發明的合成染劑染蠑螈細胞，看見絲線整齊一分為二",
      en: "Synthetic Aniline Dyes Revealed Chromosomes Splitting in Two"
    },
    story: {
      zh: "華爾特・弗萊明借用染料工廠剛上市的苯胺紫染劑處理蠑螈幼體細胞，清晰看見原本散亂的絲狀「染色質」排成一列並精準平分進兩個子細胞。他將這場細胞分裂之舞命名為「有絲分裂」（mitosis），替染色體遺傳奠基。",
      en: "Using newly manufactured aniline dyes on salamander tissue, Walther Flemming watched dark thread-like 'chromatin' gather, split evenly, and pull into two daughter cells. He named the sequence mitosis, laying visual groundwork for chromosome heredity."
    },
    source: {
      zh: "1879 · 德國基爾大學 · 華爾特・弗萊明（1882 年出版專書）",
      en: "1879 · University of Kiel · Walther Flemming (book published 1882)"
    },
    query: "Walther Flemming 1879 mitosis aniline dye salamander chromatin"
  },
  {
    id: "laveran-blood-malaria-parasite",
    year: "1880",
    tag: "biology",
    title: {
      zh: "在未染色的發燒士兵血液裡，看見鞭毛從紅血球狂甩而出",
      en: "Live Parasites Thrashing Inside a Soldier’s Unstained Blood"
    },
    story: {
      zh: "法國軍醫夏爾・阿方斯・拉韋朗駐紮阿爾及利亞時，在顯微鏡下盯著一名瘧疾士兵的新鮮血液，突然看到幾條透明細絲從黑色素顆粒旁猛烈抽動甩出。這證明瘧疾不是「沼澤毒氣」作祟，而是活生生的單細胞原生動物寄生蟲。",
      en: "Examining fresh, unstained blood from a feverish soldier in Algeria, French army doctor Alphonse Laveran spotted dark pigmented bodies abruptly lash out moving filaments. That startling motion proved malaria came from a living protozoan parasite rather than bad swamp air."
    },
    source: {
      zh: "1880 · 阿爾及利亞君士坦丁 · 夏爾・阿方斯・拉韋朗",
      en: "1880 · Constantine, Algeria · Charles Louis Alphonse Laveran"
    },
    query: "Alphonse Laveran 1880 malaria parasite blood exflagellation Algeria"
  },
  {
    id: "engelmann-alga-oxygen-spectrum",
    year: "1882",
    tag: "biology",
    title: {
      zh: "把微小彩虹打在絲藻上，嗜氧細菌自動排成光合作用曲線",
      en: "Bacteria Mapped Photosynthesis Across a Microscopic Rainbow"
    },
    story: {
      zh: "德國生理學家泰奧多爾・恩格爾曼用稜鏡將白光拆成微型彩虹照進水綿等絲狀綠藻，再放入需要氧氣的活動細菌。細菌迅速大量聚集在紅光與藍光段，綠光段則冷清一片，直接用活細菌畫出史上第一張光合作用作用光譜。",
      en: "Theodor Wilhelm Engelmann projected a tiny prism spectrum across filamentous green algae bathed in oxygen-seeking bacteria. The microbes swarmed densely onto red and blue bands while avoiding green, plotting biology’s first photosynthetic action spectrum through a lens."
    },
    source: {
      zh: "1882 · 烏特勒支與柏林 · 泰奧多爾・威廉・恩格爾曼",
      en: "1882 · Utrecht · Theodor Wilhelm Engelmann, Spirogyra Experiment"
    },
    query: "Theodor Wilhelm Engelmann 1882 Spirogyra prism oxygen bacteria action spectrum"
  },
  {
    id: "petri-flat-culture-dish",
    year: "1887",
    tag: "biology",
    title: {
      zh: "厭倦笨重玻璃鐘罩，助理疊起兩個淺盤催生培養皿",
      en: "Two Stacked Shallow Glass Dishes Replaced Clunky Bell Jars"
    },
    story: {
      zh: "科赫實驗室早期得把塗滿洋菜的平玻璃板罩進笨重鐘罩防塵，檢查菌落還得冒著汙染風險掀蓋。助理尤利烏斯・里夏德・佩特里只是把兩個略微錯開尺寸的圓形淺盤互套，讓培養皿就此成為全世界實驗室最不起眼卻離不開的器具。",
      en: "Tired of shielding flat agar plates beneath bulky glass bell jars in Robert Koch’s lab, assistant Julius Richard Petri nested one slightly wider shallow glass dish over another. The minimal modification became the ubiquitous Petri dish."
    },
    source: {
      zh: "1887 · 柏林帝國衛生局 · 尤利烏斯・里夏德・佩特里",
      en: "1887 · Imperial Health Office, Berlin · Julius Richard Petri"
    },
    query: "Julius Richard Petri 1887 Petri dish Robert Koch Berlin"
  },
  {
    id: "cajal-golgi-silver-stain",
    year: "1887",
    tag: "biology",
    title: {
      zh: "借用對手難以捉摸的銀染法，看穿大腦並非連成一張網",
      en: "A Capricious Silver Stain Showed Neurons Are Separate Cells"
    },
    story: {
      zh: "卡米洛・高爾基發明的重鉻酸銀染法只會隨機染黑極少數腦細胞，他本人卻認為神經彼此融合成一張連續大網。聖地牙哥・拉蒙・卡哈爾把這套染劑改用在胚胎腦組織上，驚見每條神經元都有明確起點與終點，一舉奠定「神經元學說」。",
      en: "Camillo Golgi invented a fickle silver stain that blackened only scattered brain cells, yet he believed nerves fused into one continuous web. Applying Golgi’s own stain to embryonic tissue, Santiago Ramón y Cajal saw individual neurons ending freely, founding the neuron doctrine."
    },
    source: {
      zh: "1887 · 巴塞隆納 · 聖地牙哥・拉蒙・卡哈爾",
      en: "1887 · Barcelona · Santiago Ramón y Cajal"
    },
    query: "Santiago Ramon y Cajal 1887 Golgi silver stain neuron doctrine"
  },
  {
    id: "winogradsky-chemosynthesis-sulfur",
    year: "1887",
    tag: "biology",
    title: {
      zh: "不靠陽光也不吃有機物，池泥裡的硫磺細菌只靠礦物活著",
      en: "Pond-Sludge Bacteria That Fed on Sulfur Instead of Sunlight"
    },
    story: {
      zh: "俄國微生物學家謝爾蓋・維諾格拉茨基在顯微鏡下追蹤硫磺泉裡的無色細菌，發現牠們既不進行光合作用也不攝取有機養分，而是靠氧化硫化氫取得能量來固定二氧化碳。這項「化學合成」發現，打破了地球一切生命最終都仰賴陽光的定見。",
      en: "Studying colorless bacteria from sulfur springs, Sergei Winogradsky discovered microbes that burned hydrogen sulfide rather than sunlight or organic food to fix carbon dioxide. Chemosynthesis broke the dogma that every food web begins with solar energy."
    },
    source: {
      zh: "1887 · 史特拉斯堡 · 謝爾蓋・維諾格拉茨基",
      en: "1887 · Strasbourg · Sergei Winogradsky"
    },
    query: "Sergei Winogradsky 1887 Beggiatoa sulfur bacteria chemosynthesis"
  },
  {
    id: "driesch-shaken-sea-urchin",
    year: "1891",
    tag: "biology",
    title: {
      zh: "把二細胞期海膽卵用力搖散，竟各自長成兩隻完整小海膽",
      en: "Shaking a Two-Cell Sea Urchin Embryo Grew Two Whole Larvae"
    },
    story: {
      zh: "漢斯・杜里舒原想驗證「每個細胞一分裂就鎖死一半命運」，於是將剛分裂一次的海膽受精卵裝管劇烈搖散，預期會長出兩個半邊怪物。沒想到每顆獨立細胞都重新調整，發育成完整但體型嬌小的海膽幼體，首次揭示胚胎的調節發育潛能。",
      en: "Expecting half-embryos when he shook two-cell sea urchin eggs apart in seawater, Hans Driesch instead watched each isolated cell reorganize into a smaller, fully formed larva. That surprise overturned rigid mosaic development and revealed embryonic plasticity."
    },
    source: {
      zh: "1891 · 義大利拿坡里動物站 · 漢斯・杜里舒",
      en: "1891 · Stazione Zoologica, Naples · Hans Driesch"
    },
    query: "Hans Driesch 1891 sea urchin two-cell embryo shaken regulation"
  },
  {
    id: "sherrington-synapse-gap",
    year: "1897",
    tag: "biology",
    title: {
      zh: "脊髓反射多出一絲微小遲滯，暴露出神經之間的隱形縫隙",
      en: "A Tiny Reflex Delay Exposed the Gap Named the Synapse"
    },
    story: {
      zh: "查爾斯・謝靈頓反覆測量脊髓反射弧的速度後，發現訊號傳遞總比單純沿神經纖維跑完該花的時間慢上一點點。他推論神經末梢之間並不直接相連，而是隔著一道需跨過去的微細空隙，並為此創造了「突觸」（synapse）一詞。",
      en: "Timing spinal reflex arcs carefully, Charles Sherrington found signals always arrived slightly slower than pure nerve-fiber conduction could explain. Concluding neurons must pass signals across a microscopic gap, he coined the term 'synapse.'"
    },
    source: {
      zh: "1897 · 英國利物浦大學 · 查爾斯・謝靈頓",
      en: "1897 · University of Liverpool · Charles Scott Sherrington"
    },
    query: "Charles Sherrington 1897 synapse reflex arc delay"
  },
  {
    id: "beijerinck-tobacco-filter-virus",
    year: "1898",
    tag: "biology",
    title: {
      zh: "過濾掉所有細菌的菸草汁液依然會傳染，催生「病毒」概念",
      en: "Filtered Tobacco Sap Kept Infecting Leaves After Trapping Bacteria"
    },
    story: {
      zh: "荷蘭微生物學家馬丁努斯・拜耶林克把罹患花葉病的菸草汁液通過連細菌都過不去的細瓷濾器，結果濾液仍能一再感染健康菸草並自行增殖。他排除細菌與普通毒素，稱這股未知的活體感染液為「濾過性病毒」（virus）。",
      en: "Martinus Beijerinck pressed sap from diseased tobacco leaves through porcelain filters fine enough to block every bacterium, yet the filtrate kept infecting healthy plants across serial transfers. Concluding it was a replicating pathogen smaller than cells, he revived the word 'virus.'"
    },
    source: {
      zh: "1898 · 荷蘭台夫特理工 · 馬丁努斯・拜耶林克",
      en: "1898 · Delft Polytechnic · Martinus Beijerinck"
    },
    query: "Martinus Beijerinck 1898 tobacco mosaic virus filterable agent"
  },
  {
    id: "de-vries-evening-primrose-mutation",
    year: "1901",
    tag: "biology",
    title: {
      zh: "荒地裡突然冒出巨型月見草，讓植物學家寫下「突變」一詞",
      en: "Wild Evening Primroses Sparked the Concept of Mutation"
    },
    story: {
      zh: "荷蘭植物學家雨果・德・弗里斯在阿姆斯特丹郊外廢棄馬鈴薯田採集月見草，驚見後代中會毫無預警跳出高大或矮小的異型植株。他為這些不連續的遺傳跳躍命名為「突變」（mutation），後來雖得知月見草個案源自染色體重排，這個詞卻成為演化遺傳學核心。",
      en: "Collecting wild evening primroses from an abandoned potato field near Amsterdam, Hugo de Vries watched abrupt new forms appear without intermediates and coined the term 'mutation.' Though those plants actually underwent chromosome rearrangements, the concept became central to genetics."
    },
    source: {
      zh: "1901 · 阿姆斯特丹大學 · 雨果・德・弗里斯《突變論》",
      en: "1901 · University of Amsterdam · Hugo de Vries, Die Mutationstheorie"
    },
    query: "Hugo de Vries 1901 evening primrose Oenothera mutation theory"
  },
  {
    id: "boveri-sea-urchin-chromosomes",
    year: "1902",
    tag: "biology",
    title: {
      zh: "讓兩條精子同時闖進海膽卵，混亂的染色體組揭開各自職責",
      en: "Double-Fertilized Sea Urchin Eggs Proved Chromosomes Differ"
    },
    story: {
      zh: "德國生物學家泰奧多爾・波維里誘導海膽卵同時受精於兩條精子，使染色體被隨機撕成不完整組合，結果只有湊齊一整套不同染色體的幼體能正常存活。他由此推翻「染色體內容彼此重複」的猜想，證實每條染色體都背負獨特的遺傳指令。",
      en: "Theodor Boveri allowed two sperm to fertilize a single sea urchin egg, scrambling chromosomes unevenly among dividing cells. Only embryos retaining at least one complete set developed normally, proving individual chromosomes carry distinct hereditary instructions."
    },
    source: {
      zh: "1902 · 德國符茲堡大學與拿坡里 · 泰奧多爾・波維里",
      en: "1902 · University of Würzburg / Naples · Theodor Boveri"
    },
    query: "Theodor Boveri 1902 dispermic sea urchin eggs individual chromosomes"
  },
  {
    id: "garrod-black-urine-genes",
    year: "1902",
    tag: "biology",
    title: {
      zh: "接觸空氣就變黑的嬰兒尿布，指引人類看見首個遺傳代謝病",
      en: "Black-Stained Diapers Linked a Missing Enzyme to Heredity"
    },
    story: {
      zh: "英國醫師阿奇博爾德・加羅德追蹤尿液接觸空氣會變墨黑的「黑尿症」患者，發現他們多來自近親通婚家庭且符合孟德爾隱性比例。他大膽推測患者先天少了一種代謝酵素，比「一個基因一個酵素」正式確立足足早了近四十年。",
      en: "Tracing patients whose urine turned ink-black in open air, London physician Archibald Garrod saw alkaptonuria clustered in consanguineous families following Mendel’s recessive ratio. He deduced an inherited enzyme block—anticipating the one-gene, one-enzyme idea nearly four decades early."
    },
    source: {
      zh: "1902 · 倫敦聖巴塞洛繆醫院 · 阿奇博爾德・加羅德",
      en: "1902 · St Bartholomew’s Hospital, London · Archibald Garrod"
    },
    query: "Archibald Garrod 1902 alkaptonuria inborn errors of metabolism"
  },
  {
    id: "morgan-white-eyed-fly",
    year: "1910",
    tag: "biology",
    title: {
      zh: "牛奶瓶果蠅群裡冒出一隻白眼雄蠅，把基因釘死在染色體上",
      en: "One White-Eyed Male Fly Pinned a Gene to the X Chromosome"
    },
    story: {
      zh: "原本對孟德爾與染色體學說抱持懷疑的湯瑪斯・亨特・摩根，在哥倫比亞大學滿屋子回收牛奶瓶裡繁殖紅眼果蠅，意外發現一隻孤零零的白眼雄蠅。交叉交配後他看到白眼幾乎只出現在雄蠅身上，當場證明基因就坐在實體的 X 染色體上。",
      en: "Skeptical of Mendelism, Thomas Hunt Morgan raised thousands of red-eyed fruit flies in recycled milk bottles until a single white-eyed male appeared. Breeding crosses tied the mutant eye trait tightly to sex, pinning a gene directly onto the X chromosome."
    },
    source: {
      zh: "1910 · 紐約哥倫比亞大學「果蠅室」 · 湯瑪斯・亨特・摩根",
      en: "1910 · Columbia University Fly Room · Thomas Hunt Morgan"
    },
    query: "Thomas Hunt Morgan 1910 white-eyed Drosophila milk bottles X chromosome"
  },
  {
    id: "sturtevant-first-genetic-map",
    year: "1913",
    tag: "biology",
    title: {
      zh: "大學生翹掉作業熬夜一個晚上，畫出史上第一張染色體基因圖譜",
      en: "An Undergrad Skipped Homework to Draw the First Gene Map"
    },
    story: {
      zh: "仍在讀大學的阿爾弗雷德・斯特蒂文特把摩根實驗室的果蠅互換數據帶回家，靈機一動將互換頻率當成彼此距離。他撇下隔天作業熬夜計算，天亮前就把六個性聯基因精準排成一條直線，開啟基因體定位時代。",
      en: "Taking raw fruit-fly crossover counts home, undergraduate Alfred Sturtevant realized recombination frequency could measure physical spacing along a chromosome. Setting aside his homework for one sleepless night, he arranged six genes into a crisp linear map."
    },
    source: {
      zh: "1913 · 紐約哥倫比亞大學 · 阿爾弗雷德・斯特蒂文特",
      en: "1913 · Columbia University · Alfred H. Sturtevant"
    },
    query: "Alfred Sturtevant 1913 first genetic linkage map Drosophila homework"
  },
  {
    id: "twort-dherelle-bacteriophage",
    year: "1915",
    tag: "biology",
    title: {
      zh: "細菌培養盤冒出透明空洞，原來有專吃細菌的迷你病毒",
      en: "Clear Holes in Bacterial Lawns Exposed Bacteria-Eating Viruses"
    },
    story: {
      zh: "英國醫師弗雷德里克・特沃特在 1915 年看見葡萄球菌菌落莫名變成透明玻璃斑，兩年後法國學者費利克斯・德雷爾也在痢疾桿菌平盤上發現圓形清空「噬菌斑」。這些專殺細菌的「噬菌體」，日後成為分子生物學解開 DNA 秘密的頭號功臣。",
      en: "Frederick Twort saw bacterial colonies dissolve into glassy spots in 1915, and Félix d’Hérelle independently spotted circular clear zones across dysentery lawns in 1917. Their discovery of bacteriophages—viruses that prey on bacteria—later armed molecular biology to crack DNA."
    },
    source: {
      zh: "1915–1917 · 倫敦與巴黎巴斯德研究所 · 特沃特與德雷爾",
      en: "1915–1917 · London & Pasteur Institute, Paris · Twort & d’Hérelle"
    },
    query: "Frederick Twort 1915 Felix d'Herelle 1917 bacteriophage plaques"
  },
  {
    id: "loewi-vagusstoff-dream",
    year: "1921",
    tag: "biology",
    title: {
      zh: "半夜夢醒記下來的青蛙雙心實驗，證實神經靠化學訊號對話",
      en: "A Dreamed Dual-Frog-Heart Experiment Proved Chemical Synapses"
    },
    story: {
      zh: "奧托・洛伊在夢中想出設計後急忙抄下，隔天卻看不懂自己的字；第二晚再度夢見時他乾脆直接衝進實驗室。他刺激第一顆青蛙心的迷走神經讓它變慢，再將浸泡液流進第二顆沒被刺激的心臟，第二顆也隨之減速，證實了乙醯膽鹼等神經傳導物質的存在。",
      en: "After waking with an indecipherable note from a dream, Otto Loewi dreamed the setup again and rushed to his lab at 3 a.m. He slowed one frog heart via its vagus nerve and piped its bathing saline into an unstimulated second heart—which slowed too, proving chemical neurotransmission."
    },
    source: {
      zh: "1921 · 奧地利格拉茨大學 · 奧托・洛伊",
      en: "1921 · University of Graz · Otto Loewi, Vagusstoff Experiment"
    },
    query: "Otto Loewi 1921 frog heart dream vagusstoff acetylcholine"
  },
  {
    id: "frisch-honeybee-waggle-dance",
    year: "1923",
    tag: "biology",
    title: {
      zh: "在蜜蜂背上點彩漆觀察玻璃蜂箱，破譯出指向花蜜的八字搖擺舞",
      en: "Paint-Dotted Honeybees Revealed an Eight-Shaped Navigation Dance"
    },
    story: {
      zh: "奧地利動物行為學家卡爾・馮・弗里施給外出採蜜的工蜂點上色斑，隔著透明蜂箱追蹤牠們返巢後的動作。他在 1923 年記錄到圓舞與搖擺舞，並於 1945 年徹底解碼：蜜蜂用擺動軸線與重力的夾角代表太陽方位，用舞步長短標示距離。",
      en: "Marking foraging bees with tiny paint dots behind glass observation hives, Karl von Frisch documented honeybee dances in 1923 and cracked their full code by 1945. The waggle dance’s angle relative to vertical encodes nectar direction against the Sun, while its duration marks distance."
    },
    source: {
      zh: "1923 · 慕尼黑與奧地利布倫溫克爾 · 卡爾・馮・弗里施",
      en: "1923 · Munich & Brunnwinkl · Karl von Frisch"
    },
    query: "Karl von Frisch 1923 1946 honeybee waggle dance language"
  },
  {
    id: "spemann-mangold-organizer",
    year: "1924",
    tag: "biology",
    title: {
      zh: "移植一小塊胚胎「指揮官」組織，竟然誘導出第二條完整身體軸線",
      en: "A Tiny Tissue Graft Induced a Second Complete Twin Body Axis"
    },
    story: {
      zh: "研究生希爾德・曼戈爾德在漢斯・斯佩曼指導下，把淺色蠑螈胚胎的微小胚孔背唇切下來，移植到深色胚胎的腹側。結果宿主腹側竟自行啟動發育指令，長出一隻連頭帶尾的連體雙胞蠑螈，這塊「組織者」成為發育生物學經典。",
      en: "Under Hans Spemann, graduate student Hilde Mangold grafted a microscopic lip of tissue from a pale newt embryo onto the belly side of a dark host embryo. That tiny patch hijacked surrounding host cells to build an entire second head-to-tail body axis—the 'organizer.'"
    },
    source: {
      zh: "1924 · 德國弗萊堡大學 · 希爾德・曼戈爾德與漢斯・斯佩曼",
      en: "1924 · University of Freiburg · Hilde Mangold & Hans Spemann"
    },
    query: "Spemann Mangold 1924 organizer newt embryo transplant"
  },
  {
    id: "went-oat-tip-auxin",
    year: "1926",
    tag: "biology",
    title: {
      zh: "把剪下的燕麥芽尖擺在洋菜塊上，讓沒有芽尖的幼苗照樣彎向陽光",
      en: "Agar Blocks Caught the Invisible Hormone Bending Oats to Light"
    },
    story: {
      zh: "荷蘭植物生理學家弗里茲・溫特切掉燕麥幼苗最頂端，把它們擱在小塊洋菜上吸收擴散物，再將洋菜塊偏置到去頂芽的斷面一側。沒有頂端的莖竟重新朝另一邊彎曲，成功將史上第一種植物荷爾蒙「生長素」（auxin）從活體分離進洋菜裡。",
      en: "Frits Went clipped the growing tips off sprouting oat seedlings, rested them on tiny agar blocks, and placed those blocks off-center on decapitated stems. The headless stems bent away from the block, capturing plant biology’s first identified hormone—auxin."
    },
    source: {
      zh: "1926 · 荷蘭烏特勒支大學 · 弗里茲・溫特",
      en: "1926 · Utrecht University · Frits Warmolt Went"
    },
    query: "Frits Went 1926 oat coleoptile agar block auxin"
  },
  {
    id: "griffith-dead-bacteria-transform",
    year: "1928",
    tag: "biology",
    title: {
      zh: "加熱殺死的致命肺炎菌，竟隔空把「殺人武器」轉交給無害活菌",
      en: "Dead Deadly Bacteria Passed Their Virulence to Harmless Survivors"
    },
    story: {
      zh: "英國醫師弗雷德里克・格里菲斯將無害的活肺炎鏈球菌與加熱殺死的致病菌混合注射給小鼠，原以為小鼠應該無事，沒想到牠們竟然病死，體內更分離出帶著莢膜的活致病菌。這項詭異的「轉化現象」，揭開後來確認 DNA 為遺傳物質的序幕。",
      en: "Injecting mice with harmless live pneumonia bacteria mixed with heat-killed virulent ones, Frederick Griffith expected survival—yet the mice died teeming with live armored bacteria. Dead microbes had somehow transferred a heritable trait to the living, setting the stage for DNA."
    },
    source: {
      zh: "1928 · 倫敦衛生部實驗室 · 弗雷德里克・格里菲斯",
      en: "1928 · Ministry of Health, London · Frederick Griffith"
    },
    query: "Frederick Griffith 1928 transformation experiment Streptococcus pneumoniae"
  },
  {
    id: "beadle-tatum-bread-mold",
    year: "1941",
    tag: "biology",
    title: {
      zh: "拿 X 光照射粉紅色麵包黴，用「挑食突變株」證實基因管酵素",
      en: "X-Rayed Bread Mold Proved Each Gene Directs a Specific Enzyme"
    },
    story: {
      zh: "喬治・比德爾與愛德華・塔圖姆用 X 光轟擊粗糙脈孢菌（麵包黴），再逐一測試數千株孢子哪些無法在簡易培養液長大，必須額外餵某種維生素或胺基酸才能活。這場耐心的篩選首度把「基因」和細胞內的單一化學步驟對上號。",
      en: "George Beadle and Edward Tatum irradiated pink bread mold (Neurospora crassa) and screened thousands of cultures for strains that could only survive when fed one missing vitamin or amino acid. The work tied single genes cleanly to single metabolic enzymes."
    },
    source: {
      zh: "1941 · 美國史丹佛大學 · 喬治・比德爾與愛德華・塔圖姆",
      en: "1941 · Stanford University · George Beadle & Edward Tatum"
    },
    query: "Beadle Tatum 1941 Neurospora crassa one gene one enzyme Stanford"
  },
  {
    id: "luria-delbruck-slot-machine",
    year: "1943",
    tag: "biology",
    title: {
      zh: "舞會旁看著同事拉吃角子老虎機，想出證實細菌隨機突變的統計法",
      en: "A Slot Machine Sparked the Proof of Random Bacterial Mutations"
    },
    story: {
      zh: "薩爾瓦多・盧里亞在一場鄉村俱樂部舞會上，盯著同事連拉吃角子老虎機時偶爾噴出大獎，靈光一閃聯想到細菌抗藥性變異。他與馬克斯・德爾布呂克據此設計著名的「波動測驗」，證實抗藥突變在遇到噬菌體前就已隨機出現，而非受刺激才學會。",
      en: "Watching a colleague hit uneven jackpots on a slot machine during a dance, Salvador Luria realized rare early mutations would trigger similar variance across separate bacterial tubes. With Max Delbrück, his fluctuation test proved resistance arises randomly beforehand, not by adapting on demand."
    },
    source: {
      zh: "1943 · 印第安納大學與冷泉港 · 盧里亞與德爾布呂克",
      en: "1943 · Indiana University & Cold Spring Harbor · Luria & Delbrück"
    },
    query: "Luria Delbruck 1943 fluctuation test slot machine mutation"
  },
  {
    id: "avery-macleod-mccarty-dna",
    year: "1944",
    tag: "biology",
    title: {
      zh: "把蛋白質與 RNA 全都摧毀還照樣轉化，兇手只剩下被冷落的 DNA",
      en: "Destroying Protein Left Transformation Intact—Only DNase Stopped It"
    },
    story: {
      zh: "當時多數生物學家深信複雜的蛋白質才是遺傳物質，而 DNA 不過是無聊的重複骨架。奧斯瓦德・艾弗里團隊接續格里菲斯的實驗，逐一用酵素分解萃取液裡的蛋白質、脂質與 RNA 都無法阻斷細菌轉化，唯有加入分解 DNA 的酵素才立刻失效，首度端出 DNA 攜帶遺傳訊息的鐵證。",
      en: "Most scientists assumed proteins carried heredity because DNA looked too monotonous. Oswald Avery’s team treated Griffith’s transforming extract with enzymes erasing protein, lipid, and RNA—yet transformation only stopped when DNase destroyed DNA."
    },
    source: {
      zh: "1944 · 紐約洛克菲勒醫學研究所 · 艾弗里、麥克勞德與麥卡蒂",
      en: "1944 · Rockefeller Institute, New York · Avery, MacLeod & McCarty"
    },
    query: "Avery MacLeod McCarty 1944 DNA transforming principle Rockefeller"
  },
  {
    id: "chargaff-dna-base-ratios",
    year: "1950",
    tag: "biology",
    title: {
      zh: "不管牛、人類或酵母菌，DNA 裡的 A 永遠等於 T、G 永遠等於 C",
      en: "Across Every Species Measured, DNA’s A Matched T and G Matched C"
    },
    story: {
      zh: "奧地利裔生化學家歐文・查加夫用紙層析法精密分析酵母菌、牛脾臟與人類等多種生物的 DNA，打破了「四種鹼基等比例重複」的舊教條。他更發現一條神祕規律：不同物種鹼基總比例差很多，但 A 與 T、G 與 C 的含量永遠幾乎相等，替三年後的雙螺旋配對送上最後鑰匙。",
      en: "Using paper chromatography on DNA from yeast, cattle, and humans, Erwin Chargaff broke the tetranucleotide myth and noticed a striking rule: base totals varied widely by species, yet adenine always equaled thymine and guanine equaled cytosine—the crucial clue for double-helix pairing."
    },
    source: {
      zh: "1950 · 紐約哥倫比亞大學 · 歐文・查加夫",
      en: "1950 · Columbia University · Erwin Chargaff"
    },
    query: "Erwin Chargaff 1950 base ratios A=T G=C paper chromatography"
  },
  {
    id: "mcclintock-jumping-genes-corn",
    year: "1950",
    tag: "biology",
    title: {
      zh: "花斑玉米粒背後會自己搬家的基因，被冷落三十年才獲頒諾獎",
      en: "Jumping Genes in Speckled Corn Waited Three Decades for Acceptance"
    },
    story: {
      zh: "芭芭拉・麥克林托克長年盯着紫色與斑點交錯的印第安玉米穗，發現染色體上某些基因竟會主動剪下並跳進新位置，開關鄰近的色素基因。1951 年她公開演說時遭主流遺傳學界報以沉默與懷疑，直到 1970 年代在細菌找到轉座子後，這項突破才在 1983 年抱回獨得諾貝爾獎。",
      en: "Studying speckled Indian corn kernels at Cold Spring Harbor, Barbara McClintock realized genetic elements could physically leap between chromosomal sites to toggle pigment genes on and off. Met with stunned silence when presented in 1951, transposons won her an unshared Nobel Prize in 1983."
    },
    source: {
      zh: "1950 · 紐約冷泉港實驗室 · 芭芭拉・麥克林托克",
      en: "1950 · Cold Spring Harbor Laboratory · Barbara McClintock"
    },
    query: "Barbara McClintock 1950 1951 jumping genes transposons corn Cold Spring Harbor"
  },
  {
    id: "hershey-chase-kitchen-blender",
    year: "1952",
    tag: "biology",
    title: {
      zh: "拿廚房果汁機打散噬菌體外殼，讓 DNA 坐實遺傳主角寶座",
      en: "A Waring Kitchen Blender Sealed DNA’s Role as Genetic Script"
    },
    story: {
      zh: "阿爾弗雷德・赫希與瑪莎・蔡斯分別用放射性硫標記噬菌體蛋白質外殼、用放射性磷標記 DNA，等牠感染細菌後直接倒進一台普通的韋林（Waring）廚房果汁機攪拌震落空殼。離心檢測發現留在細菌體內的是磷而非硫，徹底折服了仍懷疑蛋白質才是基因的學界。",
      en: "Alfred Hershey and Martha Chase tagged phage protein coats with radioactive sulfur and DNA with radioactive phosphorus, then sheared the empty shells off infected bacteria inside an ordinary Waring kitchen blender. Only the phosphorus-labeled DNA entered cells, convincing skeptics once and for all."
    },
    source: {
      zh: "1952 · 紐約冷泉港實驗室 · 赫希與蔡斯",
      en: "1952 · Cold Spring Harbor Laboratory · Alfred Hershey & Martha Chase"
    },
    query: "Hershey Chase 1952 Waring blender experiment bacteriophage DNA"
  },
  {
    id: "palade-microsomal-ribosomes",
    year: "1955",
    tag: "biology",
    title: {
      zh: "電子顯微鏡解析度再往前推一步，看見細胞裡無數造蛋白的黑點",
      en: "Tiny Dense Specks Under Electron Microscopes Revealed Ribosomes"
    },
    story: {
      zh: "羅馬尼亞裔細胞學家喬治・帕拉德優化細胞切片固定技術後，在電子顯微鏡下清楚看見密密麻麻貼滿內質網膜的小圓顆粒。這些當時還叫「帕拉德顆粒」的微型機器就是核糖體，所有地球生命都要靠它們把 RNA 指令翻譯成蛋白質。",
      en: "Refining electron-microscopy fixation techniques, George Palade resolved clusters of tiny dense granules studding cellular membranes. Initially dubbed Palade particles, those specks turned out to be ribosomes—the protein-building factories inside every living cell."
    },
    source: {
      zh: "1955 · 紐約洛克菲勒研究所 · 喬治・帕拉德",
      en: "1955 · Rockefeller Institute, New York · George Emil Palade"
    },
    query: "George Palade 1955 ribosomes electron microscopy Rockefeller"
  },
  {
    id: "de-duve-lysosome-cold-centrifuge",
    year: "1955",
    tag: "biology",
    title: {
      zh: "忘在冰箱裡五天的鼠肝樣本，酵素活性竟離奇暴增十倍",
      en: "Five Days in a Cold Fridge Made a Liver Enzyme Spike Tenfold"
    },
    story: {
      zh: "克里斯蒂安・德・杜夫原本只想研究胰島素與肝臟酵素，卻偶然發現冰在冷藏室五天後的鼠肝萃取液，酸性磷酸酶活性不減反增到近十倍。追查原因才曉得酵素平時被包在膜囊裡防止誤傷細胞，低溫破裂後才傾巢而出——人類就此發現細胞的回收處理廠「溶體」。",
      en: "Checking rat-liver extracts left in a refrigerator for five days, Christian de Duve noticed acid phosphatase activity mysteriously jumped nearly tenfold compared with fresh samples. The enzyme had been trapped inside protective membrane bags that ruptured over time—revealing lysosomes."
    },
    source: {
      zh: "1955 · 比利時魯汶大學 · 克里斯蒂安・德・杜夫",
      en: "1955 · Catholic University of Louvain · Christian de Duve"
    },
    query: "Christian de Duve 1955 lysosome refrigerator liver extract acid phosphatase"
  },
  {
    id: "meselson-stahl-heavy-nitrogen",
    year: "1958",
    tag: "biology",
    title: {
      zh: "替大腸桿菌換吃輕重兩種氮元素，在離心管裡拍出最美雙螺旋複製",
      en: "Heavy and Light Nitrogen Bands Proved Semiconservative DNA"
    },
    story: {
      zh: "馬修・梅塞爾森與富蘭克林・史達爾先用重氮養大腸桿菌，再突然切回普通輕氮並逐代抽驗 DNA，置入氯化銫梯度超高速離心。第一代只出現一條介於輕重之間的「混血帶」，完美驗證每條子 DNA 都各保留一半舊鏈，被譽為生物學史上最優雅的實驗。",
      en: "Growing E. coli in heavy nitrogen before shifting to light nitrogen, Matthew Meselson and Franklin Stahl spun extracted DNA in cesium chloride density gradients. A single intermediate band after one division proved each daughter DNA keeps one old strand and builds one new one."
    },
    source: {
      zh: "1958 · 美國加州理工學院 · 梅塞爾森與史達爾",
      en: "1958 · Caltech · Matthew Meselson & Franklin Stahl"
    },
    query: "Meselson Stahl 1958 semiconservative replication cesium chloride Caltech"
  },
  {
    id: "kendrew-myoglobin-first-3d",
    year: "1958",
    tag: "biology",
    title: {
      zh: "解開第一顆蛋白質 3D 結構，竟然不像幾何晶體而像揉亂的香腸",
      en: "The First 3D Protein Structure Looked Surprisingly Knotty"
    },
    story: {
      zh: "約翰・肯德魯耗費多年破解抹香鯨肌紅蛋白的 X 光繞射斑點，滿心期待會看見像教科書般對稱工整的幾何構造。1958 年拼出的第一張低解析度立體模型卻醜得出人意料，像條扭曲盤繞的雜亂管線，讓人類首度見識蛋白質演化摺疊的真實面貌。",
      en: "After years solving X-ray diffraction patterns of sperm whale myoglobin, John Kendrew expected neat crystalline symmetry. Instead, the 1958 three-dimensional model revealed an irregular, folded tangle—biology’s first atomic-scale portrait of a protein."
    },
    source: {
      zh: "1958 · 英國劍橋醫學研究委員會 · 約翰・肯德魯",
      en: "1958 · MRC Unit, Cambridge · John Kendrew"
    },
    query: "John Kendrew 1958 sperm whale myoglobin first 3D protein structure"
  },
  {
    id: "jacob-monod-lac-operon",
    year: "1961",
    tag: "biology",
    title: {
      zh: "大腸桿菌一遇到乳糖才開燈造酵素，揭露基因組內建邏輯開關",
      en: "Bacteria Switching Sugar Diets Exposed Built-In Genetic Switches"
    },
    story: {
      zh: "弗朗索瓦・賈克伯與雅克・莫諾研究大腸桿菌為何只在沒有葡萄糖、只剩乳糖時才猛烈合成消化酵素，推理出染色體上除了製造蛋白質的基因，還藏著負責上鎖與解鎖的「操縱子」調控開關。這讓遺傳學首度理解細胞如何用同一套 DNA 做出不同反應。",
      en: "Tracing how E. coli rapidly builds lactose-digesting enzymes only when glucose runs dry, François Jacob and Jacques Monod realized DNA carries built-in regulatory locks and switches alongside coding genes—the lac operon model of gene control."
    },
    source: {
      zh: "1961 · 巴黎巴斯德研究所 · 賈克伯與莫諾",
      en: "1961 · Pasteur Institute, Paris · François Jacob & Jacques Monod"
    },
    query: "Jacob Monod 1961 lac operon gene regulation Pasteur Institute"
  },
  {
    id: "nirenberg-matthaei-poly-u",
    year: "1961",
    tag: "biology",
    title: {
      zh: "倒進一串全由 U 組成的人工 RNA，一夜破譯遺傳密碼的第一個單字",
      en: "A Monotonous String of Us Cracked the First Genetic Code Word"
    },
    story: {
      zh: "名不見經傳的馬歇爾・尼倫伯格與海因里希・馬太在無細胞萃取液裡，加入只含尿嘧啶（U）的單調人工 RNA，結果試管瞬間造出一條全由苯丙胺酸組成的純蛋白質鏈。就這樣，遺傳密碼的第一個字典條目 UUU = 苯丙胺酸在一個清晨被徹底揭曉。",
      en: "Dropping a monotonous synthetic RNA made purely of uracil (poly-U) into a cell-free bacterial extract, Marshall Nirenberg and Heinrich Matthaei synthesized a pure chain of phenylalanine. Overnight they had decoded the very first word of life’s genetic code: UUU."
    },
    source: {
      zh: "1961 · 美國國家衛生研究院 · 尼倫伯格與馬太",
      en: "1961 · NIH, Bethesda · Marshall Nirenberg & Heinrich Matthaei"
    },
    query: "Nirenberg Matthaei 1961 poly-U genetic code phenylalanine NIH"
  },
  {
    id: "gurdon-frog-gut-clone",
    year: "1962",
    tag: "biology",
    title: {
      zh: "把蝌蚪腸道細胞的核塞進空蛙卵，竟重新游出一隻活青蛙",
      en: "A Tadpole Gut-Cell Nucleus Grew Into a Complete Adult Frog"
    },
    story: {
      zh: "約翰・格登用紫外線摧毀非洲爪蟾卵子原本的細胞核，再把已經特化負責消化的蝌蚪腸上皮細胞核移植進去，竟然有一部分成功發育成正常進食的蝌蚪與成蛙。這項突破推翻了「成體細胞會丟失多餘基因」的推測，證明分化細胞仍藏著整本生命藍圖。",
      en: "John Gurdon replaced UV-destroyed frog egg nuclei with nuclei taken from specialized intestinal cells of feeding tadpoles—and watched some develop into normal adult frogs. The experiment proved specialized cells retain the entire genetic manual needed to rebuild a body."
    },
    source: {
      zh: "1962 · 英國牛津大學 · 約翰・格登",
      en: "1962 · University of Oxford · John B. Gurdon"
    },
    query: "John Gurdon 1962 Xenopus intestinal cell cloning frog Oxford"
  },
  {
    id: "smith-hindii-restriction-enzyme",
    year: "1970",
    tag: "biology",
    title: {
      zh: "細菌用來剪碎外來病毒的防身武器，變成基因工程第一把分子剪刀",
      en: "A Bacterium’s Viral Defense Became DNA’s First Precision Scissors"
    },
    story: {
      zh: "接續維爾納・亞伯對細菌抗噬菌體機制的推論，漢密爾頓・史密斯在流感嗜血桿菌裡純化出一種名為 HindII 的酵素，發現它總能認得同一段六個鹼基密碼才精準下刀。這種「限制酶」加上丹尼爾・納桑斯的應用，讓人類第一次能把龐大 DNA 切出固定拼圖。",
      en: "Following Werner Arber’s insight into phage resistance, Hamilton Smith purified HindII from Haemophilus influenzae and found it snipped foreign DNA at one exact six-base sequence. Together with Daniel Nathans’s mapping work, bacterial defense enzymes became precision molecular scissors."
    },
    source: {
      zh: "1970 · 約翰・霍普金斯大學 · 漢密爾頓・史密斯（與亞伯、納桑斯）",
      en: "1970 · Johns Hopkins University · Hamilton Smith (with Arber & Nathans)"
    },
    query: "Hamilton Smith 1970 HindII restriction enzyme Haemophilus influenzae"
  },
  {
    id: "temin-baltimore-reverse-transcriptase",
    year: "1970",
    tag: "biology",
    title: {
      zh: "違背「中心法則」的病毒酵素，居然能把 RNA 倒寫回 DNA",
      en: "An Enzyme That Flipped the Central Dogma From RNA Back to DNA"
    },
    story: {
      zh: "分子生物學當時奉行資訊只會從 DNA 單向流向 RNA 再造蛋白。霍華德・特敏與大衛・巴爾的摩卻在致癌 RNA 病毒裡獨立發現「反轉錄酶」，能硬是把病毒 RNA 抄寫回 DNA 塞進宿主基因組，徹底改寫人類對反轉錄病毒與愛滋病毒的認識。",
      en: "Defying the rule that genetic flow runs strictly DNA to RNA, Howard Temin and David Baltimore independently found an enzyme inside tumor RNA viruses that copies RNA backward into DNA. Reverse transcriptase reshaped virology and later enabled HIV treatment and cDNA biotech."
    },
    source: {
      zh: "1970 · 威斯康辛大學與麻省理工學院 · 特敏與巴爾的摩",
      en: "1970 · University of Wisconsin & MIT · Howard Temin & David Baltimore"
    },
    query: "Howard Temin David Baltimore 1970 reverse transcriptase retrovirus"
  },
  {
    id: "berg-first-recombinant-dna",
    year: "1972",
    tag: "biology",
    title: {
      zh: "把猴病毒與噬菌體 DNA 黏成一條，順手點燃全球生技安全大辯論",
      en: "Stitching Monkey-Virus and Phage DNA Sparked Global Biosafety Rules"
    },
    story: {
      zh: "保羅・柏格團隊首度把 SV40 猴病毒基因片段與細菌病毒及大腸桿菌基因縫進同一個環狀 DNA 分子，誕生史上第一份人工重組 DNA。還沒等細菌真的吞進這份分子，柏格便主動煞車並號召 1975 年阿西洛馬會議，催生現代生物安全自律框架。",
      en: "Paul Berg’s lab stitched DNA from the monkey virus SV40 together with bacteriophage and E. coli genes to build the first recombinant DNA molecule. Recognizing unknown cancer risks before inserting it into live bacteria, Berg led the pause that produced the 1975 Asilomar biosafety guidelines."
    },
    source: {
      zh: "1972 · 美國史丹佛大學 · 保羅・柏格",
      en: "1972 · Stanford University · Paul Berg"
    },
    query: "Paul Berg 1972 first recombinant DNA SV40 Asilomar"
  },
  {
    id: "cohen-boyer-deli-plasmid",
    year: "1972",
    tag: "biology",
    title: {
      zh: "威基基海灘熟食店裡邊吃三明治邊畫草稿，生技產業就這麼誕生",
      en: "A Corned-Beef Deli Lunch Sketched the First Cloned Plasmid"
    },
    story: {
      zh: "參加夏威夷質體研討會的史丹利・科恩與赫伯特・博耶，深夜走進威基基一家猶太熟食店邊吃牛肉三明治配啤酒，突然意識到把博耶的限制酶「黏性末端」和科恩的質體搬運技術合體，就能把任何物種基因剪貼進細菌大量影印。隔年實驗成功，直接催生現代基因工程與胰島素量產。",
      en: "During a plasmid conference break in Honolulu, Stanley Cohen and Herbert Boyer met over corned-beef sandwiches at a Waikiki deli and realized Boyer’s sticky-end restriction enzymes could splice genes right into Cohen’s transferable plasmids. Their successful 1973 follow-up launched modern genetic engineering."
    },
    source: {
      zh: "1972 · 夏威夷檀香山（1973 年發表） · 史丹利・科恩與赫伯特・博耶",
      en: "1972 · Honolulu, Hawaii (published 1973) · Stanley Cohen & Herbert Boyer"
    },
    query: "Stanley Cohen Herbert Boyer 1972 Waikiki deli plasmid recombinant DNA"
  },
  {
    id: "southern-gel-blotting-towels",
    year: "1975",
    tag: "biology",
    title: {
      zh: "疊起一摞擦手紙巾把 DNA 吸上薄膜，催生偵探辦案的北方與南方墨點",
      en: "A Stack of Paper Towels Invented the Classic Southern Blot"
    },
    story: {
      zh: "愛德文・索森苦惱於脆裂的洋菜膠體不讓 DNA 探針鑽進去，索性利用毛細作用在凝膠上方疊起硝化纖維膜與一疊紙巾，讓緩衝液把電泳分離後的 DNA 原封不動吸印上膜。這招後來成為鑑識與診斷基石，還衍生出故意諧音命名的一連串「北方」「西方」墨點法。",
      en: "When fragile agarose gels refused to let radioactive probes penetrate DNA bands, Edwin Southern stacked nitrocellulose film beneath paper towels to wick the DNA neatly upward by capillary flow. The Southern blot became a lab staple and inspired punning spin-offs like Northern and Western blots."
    },
    source: {
      zh: "1975 · 英國愛丁堡大學 · 愛德文・索森",
      en: "1975 · University of Edinburgh · Edwin Southern"
    },
    query: "Edwin Southern 1975 Southern blot paper towels Edinburgh"
  },
  {
    id: "sanger-dideoxy-dna-sequencing",
    year: "1977",
    tag: "biology",
    title: {
      zh: "故意混進會「踩煞車」的假字母，逐字讀完史上首個 DNA 基因體",
      en: "Chain-Terminating Letters Read the First Full DNA Genome"
    },
    story: {
      zh: "兩度拿諾貝爾化學獎的弗雷德・桑格在複製 DNA 的試管裡偷偷混進少量「雙去氧核苷酸」，只要酵素接上這種缺氧零件就會當場煞車。把不同長度的殘片排進凝膠就能像唸書般讀出鹼基順序，1977 年便一口氣拼出噬菌體 phiX174 的 5,386 個字母，沿用至人類基因體計畫。",
      en: "Fred Sanger slipped tiny doses of chain-terminating dideoxy bases into DNA-copying reactions so synthesis stopped at every letter position along a strand. Sorting the stopped fragments by size let him read the full 5,386-base genome of phage phiX174—powering sequencing for decades."
    },
    source: {
      zh: "1977 · 英國劍橋醫學研究委員會 · 弗雷德里克・桑格",
      en: "1977 · MRC Laboratory, Cambridge · Frederick Sanger"
    },
    query: "Frederick Sanger 1977 dideoxy DNA sequencing phiX174 Cambridge"
  },
  {
    id: "roberts-sharp-rna-splicing",
    year: "1977",
    tag: "biology",
    title: {
      zh: "拿成熟 mRNA 去貼原始病毒 DNA，多出來一圈圈沒用到的環",
      en: "Unexpected DNA Loops Exposed Genes Split Into Piecemeal Code"
    },
    story: {
      zh: "理查・羅伯茨與菲利普・夏普分別將腺病毒的成熟 mRNA 與原版 DNA 雜合後放上電子顯微鏡，驚見配對鏈中間居然鼓起好幾個對不上的單股大圈。這證明真核與腺病毒的基因並非一整條連續句子，而是夾雜大量會被剪掉的「內含子」，顛覆教科書。",
      en: "Matching mature adenovirus mRNA back against parent DNA under electron microscopes, Richard Roberts and Phillip Sharp spotted big unmatched DNA loops bulging out. Complex genes were not unbroken sentences—cells routinely snip out introns and splice the exons together."
    },
    source: {
      zh: "1977 · 冷泉港實驗室與麻省理工學院 · 羅伯茨與夏普",
      en: "1977 · Cold Spring Harbor & MIT · Richard Roberts & Phillip Sharp"
    },
    query: "Richard Roberts Phillip Sharp 1977 RNA splicing introns adenovirus"
  },
  {
    id: "woese-archaea-third-domain",
    year: "1977",
    tag: "biology",
    title: {
      zh: "把產甲烷微生物的核糖體指紋排出來，生命樹硬生生多出第三大支",
      en: "Methane Microbes Shattered Biology’s Two-Kingdom Tree of Life"
    },
    story: {
      zh: "卡爾・沃斯拿核糖體 RNA 片段當分子碼錶比較細菌演化距離，結果送來的產甲烷菌樣本怎麼看都不像細菌，分子指紋與細菌的差異甚至跟與人類一樣遠。他大膽宣告地球存在未被認出的第三生命域「古菌」（Archaea），起初飽受嘲諷，數年後終於重寫所有生物課本。",
      en: "Comparing ribosomal RNA fingerprints as an evolutionary clock, Carl Woese realized methane-producing microbes differed as starkly from bacteria as they did from humans. Over fierce pushback, he proposed a hidden third domain of life—Archaea—permanently redrawing the tree of life."
    },
    source: {
      zh: "1977 · 美國伊利諾大學 · 卡爾・沃斯與喬治・福克斯",
      en: "1977 · University of Illinois · Carl Woese & George Fox"
    },
    query: "Carl Woese 1977 Archaea third domain of life methanogens 16S rRNA"
  },
  {
    id: "nusslein-volhard-wieschaus-fly-embryo",
    year: "1980",
    tag: "biology",
    title: {
      zh: "兩個人擠一台雙頭顯微鏡看數萬隻果蠅幼蟲，解開動物體節施工圖",
      en: "Two Biologists at One Dual Microscope Cracked the Animal Body Plan"
    },
    story: {
      zh: "克里斯蒂安・紐斯林-福爾哈德與艾瑞克・威斯豪斯在海德堡守著一台雙目共視顯微鏡，挨個檢視數以萬計化學誘變果蠅胚胎，篩出缺頭、少尾、體節每隔一格消失的怪異幼蟲。這場系統性地毯搜索揪出雕刻所有動物從頭到腳身體結構的核心基因組。",
      en: "Crowded over a single dual-headed microscope in Heidelberg, Christiane Nüsslein-Volhard and Eric Wieschaus examined thousands of mutant fruit-fly larvae missing heads, tails, or alternating segments. Their screen uncovered the conserved master genes sculpting animal bodies across evolution."
    },
    source: {
      zh: "1980 · 德國海德堡歐洲分子生物學實驗室 · 紐斯林-福爾哈德與威斯豪斯",
      en: "1980 · EMBL Heidelberg · Christiane Nüsslein-Volhard & Eric Wieschaus"
    },
    query: "Nusslein-Volhard Wieschaus 1980 Drosophila segmentation EMBL Heidelberg"
  },
  {
    id: "cech-self-splicing-ribozyme",
    year: "1982",
    tag: "biology",
    title: {
      zh: "把所有蛋白質酵素都洗乾淨了，那段 RNA 竟然自己把自己剪開",
      en: "With Zero Protein Left, an RNA Strand Sliced Itself Apart"
    },
    story: {
      zh: "湯瑪斯・切赫本來只想純化幫忙剪接四膜蟲 RNA 的蛋白質酵素，卻在連蛋白質痕跡都沒有的「空白對照組」裡驚見 RNA 依然俐落自切。這項結果打破「只有蛋白質能當催化酵素」的鐵律，證實 RNA 既能儲存資訊又能動手施工，催生生命起源的「RNA 世界假說」。",
      en: "Trying to purify the protein cutting Tetrahymena RNA, Thomas Cech was stunned when his protein-free control tube kept slicing itself cleanly. Ribozymes broke the dogma that only proteins act as enzymes, fueling the RNA World hypothesis for life’s origin."
    },
    source: {
      zh: "1982 · 美國科羅拉多大學波德分校 · 湯瑪斯・切赫（與席德尼・奧爾特曼）",
      en: "1982 · University of Colorado Boulder · Thomas Cech (with Sidney Altman)"
    },
    query: "Thomas Cech 1982 self-splicing ribozyme Tetrahymena RNA world"
  },
  {
    id: "blackburn-greider-telomerase",
    year: "1984",
    tag: "biology",
    title: {
      zh: "聖誕節當天獨自沖出 X 光片，捕獲替染色體末端補鞋帶頭的長壽酵素",
      en: "A Christmas Day Film Caught the Enzyme Rebuilding Chromosome Caps"
    },
    story: {
      zh: "經歷九個月反覆挫敗後，23 歲博士生卡蘿・格蕾德在 1984 年聖誕節獨自走進加州大學柏克萊分校實驗室檢查四膜蟲萃取液，竟在 X 光片上看見如階梯般整齊延伸的放射條帶。這個被命名為「端粒酶」的酵素，解答了染色體每分裂一次為何不立刻磨短消失，也連起老化與癌細胞永生機制。",
      en: "After nine months of dead ends, 23-year-old grad student Carol Greider walked into Elizabeth Blackburn’s UC Berkeley lab on Christmas Day 1984 and developed an X-ray film displaying an evenly spaced ladder. Telomerase solved how cells preserve chromosome ends—linking aging directly with cancer."
    },
    source: {
      zh: "1984 · 加州大學柏克萊分校 · 卡蘿・格蕾德與伊麗莎白・布萊克本",
      en: "1984 · UC Berkeley · Carol Greider & Elizabeth Blackburn"
    },
    query: "Carol Greider Elizabeth Blackburn 1984 Christmas Day telomerase Tetrahymena"
  },
  {
    id: "jeffreys-dna-fingerprinting",
    year: "1984",
    tag: "biology",
    title: {
      zh: "週一早上從暗房抽出一張模糊膠片，瞬間改寫人類辦案與親子鑑定史",
      en: "A Blurry Monday-Morning Film Invented DNA Fingerprinting"
    },
    story: {
      zh: "英國遺傳學家亞歷克・傑佛瑞斯原本只想研究基因演化中的重複序列，1984 年 9 月一個週一早晨在萊斯特大學暗房顯影出技術員一家三口的 X 光片，頓時驚呆：每個人身上都帶著宛如超市條碼般的獨特帶型，且孩子條帶恰好一半來自父親、一半來自母親。DNA 指紋辨識就此誕生。",
      en: "Developing a test film on a Monday morning in Leicester to study genetic repeats, Alec Jeffreys gasped at crisp barcode-like bands unique to his technician, her mother, and her father—with the daughter’s bands neatly combining both parents. DNA fingerprinting transformed forensics overnight."
    },
    source: {
      zh: "1984 · 英國萊斯特大學 · 亞歷克・傑佛瑞斯",
      en: "1984 · University of Leicester · Alec Jeffreys"
    },
    query: "Alec Jeffreys 1984 DNA fingerprinting Leicester Monday morning"
  },
  {
    id: "jorgensen-petunia-cosuppression",
    year: "1990",
    tag: "biology",
    title: {
      zh: "想讓矮牽牛開出更深的紫色，多塞一個色素基因卻變成慘白花瓣",
      en: "Adding Extra Purple Genes Turned Petunias Stark White"
    },
    story: {
      zh: "理查・約根森團隊將額外一份花青素合成基因轉殖進紫色矮牽牛，滿心期待花朵會變得更豔紫奪目，溫室開出來的卻是一大片純白與紫白相間的斑駁花。原來過量基因觸發植物把外來與原本的色素基因一併「消音」，這場「共抑制」烏龍正是多年後 RNAi 干擾機制的先聲。",
      en: "Richard Jorgensen’s team inserted an extra pigment gene hoping to breed ultra-purple petunias, only for greenhouses to bloom stark white and variegated. Extra gene copies had accidentally silenced both foreign and native pigment genes—an early glimpse of RNA interference."
    },
    source: {
      zh: "1990 · 加州奧克蘭植物科技公司 · 理查・約根森、納波里與勒米厄",
      en: "1990 · DNA Plant Technology, Oakland · Richard Jorgensen et al."
    },
    query: "Richard Jorgensen 1990 petunia cosuppression purple white chalcone synthase"
  },
  {
    id: "ambros-ruvkun-microrna",
    year: "1993",
    tag: "biology",
    title: {
      zh: "線蟲體內那段 22 字母的「廢料小碎片」，竟能精準指揮其他基因閉嘴",
      en: "A Tiny 22-Letter RNA Snippet Turned Out to Regulate Development"
    },
    story: {
      zh: "維克多・安布羅斯與蓋瑞・魯夫昆追蹤秀麗隱桿線蟲幼蟲脫皮遲緩突變時，原以為目標基因 lin-4 會做出某種蛋白質，結果一查卻只吐出一段短短 22 個核苷酸、根本不造蛋白的微 RNA（microRNA）。它靠黏附其他基因的 mRNA 踩下煞車，起初被當作線蟲特例，如今卻已知人類上千基因全受這類小管家調控。",
      en: "Tracking a timing mutant in C. elegans worms, Victor Ambros and Gary Ruvkun expected lin-4 to encode a protein—instead finding a minuscule 22-nucleotide RNA that directly silenced another gene’s message. Dismissed for years as a worm quirk, microRNAs turned out to govern genomes across animals."
    },
    source: {
      zh: "1993 · 哈佛大學與麻州總醫院 · 維克多・安布羅斯與蓋瑞・魯夫昆",
      en: "1993 · Harvard & MGH · Victor Ambros & Gary Ruvkun"
    },
    query: "Victor Ambros Gary Ruvkun 1993 microRNA lin-4 C elegans"
  },
  {
    id: "venter-haemophilus-first-genome",
    year: "1995",
    tag: "biology",
    title: {
      zh: "把整副細菌基因體直接炸碎再靠演算法拼回，改寫人類解碼速度",
      en: "Shredding an Entire Genome at Once Cracked the First Free-Living Organism"
    },
    story: {
      zh: "主流基因體學家當時斷言「全基因體散彈槍測序」會變成無法復原的碎紙拼圖。克雷格・凡特與漢密爾頓・史密斯不信邪，直接把流感嗜血桿菌的 183 萬個鹼基全部隨機打碎、平行讀完再用超級電腦比對拼回，搶下史上首個完整自由生活生物基因體紀錄。",
      en: "Experts warned whole-genome shotgun sequencing would create an unsolvable jigsaw puzzle. Defying consensus, Craig Venter and Hamilton Smith randomly shredded all 1.83 million letters of Haemophilus influenzae, read the pieces in parallel, and reassembled life’s first complete free-living genome."
    },
    source: {
      zh: "1995 · 美國馬里蘭州基因組研究所 · 克雷格・凡特與漢密爾頓・史密斯",
      en: "1995 · TIGR, Rockville · Craig Venter & Hamilton Smith"
    },
    query: "Craig Venter Hamilton Smith 1995 Haemophilus influenzae whole genome shotgun"
  },
  {
    id: "dolly-somatic-cell-cloning",
    year: "1996",
    tag: "biology",
    title: {
      zh: "讓成年母羊乳腺細胞「餓肚子休眠」，第 277 次嘗試誕生桃莉羊",
      en: "Starving Adult Udder Cells Helped Create Dolly on Try 277"
    },
    story: {
      zh: "多數科學家曾以為哺乳動物成年細胞一旦分化就再也無法重來。蘇格蘭羅斯林研究所的伊恩・威爾穆特與基斯・坎貝爾先用缺乏養分的培養液讓六歲芬蘭多塞特母羊乳腺細胞進入靜止期，再融合進抽空核的卵子；熬過 277 次失敗後，終於迎來全球第一隻複製哺乳動物桃莉。",
      en: "Believing adult mammalian differentiation was irreversible, Ian Wilmut and Keith Campbell starved adult sheep udder cells into cell-cycle quiescence before fusing them with empty eggs. After 277 attempts, Dolly was born—the first mammal cloned from an adult somatic cell."
    },
    source: {
      zh: "1996 · 蘇格蘭愛丁堡羅斯林研究所 · 伊恩・威爾穆特與基斯・坎貝爾",
      en: "1996 · Roslin Institute, Scotland · Ian Wilmut & Keith Campbell"
    },
    query: "Dolly the sheep 1996 Roslin Institute 277 quiescence Wilmut Campbell"
  },
  {
    id: "fire-mello-rnai-silencing",
    year: "1998",
    tag: "biology",
    title: {
      zh: "把兩股對照組 RNA 混在一起打進線蟲，意外讓目標基因澈底啞火",
      en: "Mixing 'Control' Strands Together Triggered Total Gene Silencing"
    },
    story: {
      zh: "過去學界總拿單股反義 RNA 去試圖擋住基因表現，效果卻總不穩定。安德魯・法爾與克雷格・梅洛把「正義」與「反義」兩股 RNA 混成雙股分子注射進線蟲，原以為會彼此抵銷，沒想到竟觸發猛烈又精準的基因靜默效應——這正是細胞防禦病毒的 RNA 干擾（RNAi）開關。",
      en: "Injecting single-stranded antisense RNA gave spotty gene blocking, yet when Andrew Fire and Craig Mello combined sense and antisense strands as controls inside C. elegans, the target gene shut down completely. Double-stranded RNA had awakened RNA interference—an ancient antiviral silencing system."
    },
    source: {
      zh: "1998 · 卡內基研究所與麻州大學 · 安德魯・法爾與克雷格・梅洛",
      en: "1998 · Carnegie Institution & UMass · Andrew Fire & Craig Mello"
    },
    query: "Andrew Fire Craig Mello 1998 RNAi double-stranded RNA C elegans"
  },
  {
    id: "c-elegans-first-animal-genome",
    year: "1998",
    tag: "biology",
    title: {
      zh: "押注一條只有 959 個細胞的透明小蟲，寫出首份完整動物基因體",
      en: "A Bet on a 959-Cell Transparent Worm Yielded the First Animal Genome"
    },
    story: {
      zh: "雪梨・布倫納在 1963 年力排眾議選中身長僅一毫米的秀麗隱桿線蟲做實驗動物，因為牠全身透明、成體體細胞固定只有 959 個。經過數十年逐格繪製細胞命運與神經連線圖譜後，國際團隊於 1998 年率先讀完牠將近一億個鹼基，成為人類史上第一座完整多細胞動物基因藍圖。",
      en: "Starting from Sydney Brenner’s 1963 gamble on a millimeter-long worm with exactly 959 somatic cells, biologists traced every division and neural connection before sequencing all ~97 million DNA letters in 1998—the first complete genome of a multicellular animal."
    },
    source: {
      zh: "1998 · 劍橋桑格中心與聖路易華盛頓大學 · 國際線蟲基因體聯盟",
      en: "1998 · Sanger Centre & WashU · C. elegans Sequencing Consortium"
    },
    query: "C elegans 1998 first multicellular animal genome Sydney Brenner John Sulston"
  },
  {
    id: "yamanaka-four-factor-ipsc",
    year: "2006",
    tag: "biology",
    title: {
      zh: "從 24 個候選基因篩到只剩 4 個，就把成年皮膚細胞倒轉回胚胎狀態",
      en: "Just Four Genes Rewound Adult Skin Cells Back to Stem Cells"
    },
    story: {
      zh: "山中伸彌團隊挑出 24 個疑似維持幹細胞特性的基因一起打進成年鼠皮膚細胞，結果真的長出了宛如胚胎幹細胞的菌落。隨後他們像拆解開關般一次拔掉一個測試，驚訝發現只要留下 Oct4、Sox2、Klf4 與 c-Myc 四個因子，就能把已定型的成體細胞撥回萬能起點。",
      en: "Inserting 24 embryonic candidate genes into adult mouse skin cells produced stem-like colonies; removing them one by one narrowed the cocktail down to just four transcription factors. Shinya Yamanaka’s induced pluripotent stem cells proved adult cellular fate can be reprogrammed without embryos."
    },
    source: {
      zh: "2006 · 日本京都大學 · 山中伸彌與高橋和利",
      en: "2006 · Kyoto University · Shinya Yamanaka & Kazutoshi Takahashi"
    },
    query: "Shinya Yamanaka 2006 four factors iPSC Kyoto skin cells"
  },
  {
    id: "jcvi-syn1-synthetic-genome",
    year: "2010",
    tag: "biology",
    title: {
      zh: "用化學藥瓶從頭印出百萬字母基因體，塞進空殼細菌還藏進浮水印名言",
      en: "A Chemically Printed Million-Letter Genome Booted Up a Living Cell"
    },
    story: {
      zh: "克雷格・凡特團隊依據數位檔案，直接拿四種化學核苷酸瓶子拼裝出 108 萬個鹼基的蕈狀支原體全基因體，再植入抽空自身 DNA 的近親細胞裡成功開機繁殖。團隊甚至在非編碼區偷偷寫進喬伊斯與費曼的句子當 DNA 浮水印，開啟合成生命新篇章。",
      en: "Working strictly from digital sequence files and chemical reagent bottles, J. Craig Venter’s institute assembled a 1.08-million-base bacterial genome and booted it inside a hollowed-out cousin species. They even encoded hidden literary quotes in the DNA as watermarks."
    },
    source: {
      zh: "2010 · 美國 J・克雷格・凡特研究所 · 丹尼爾・吉布森與克雷格・凡特",
      en: "2010 · J. Craig Venter Institute · Daniel Gibson & J. Craig Venter"
    },
    query: "JCVI-syn1.0 2010 Synthia synthetic bacterial genome watermarks Venter"
  },
  {
    id: "alphafold2-protein-folding",
    year: "2020",
    tag: "biology",
    title: {
      zh: "困擾結構生物學五十年的摺疊難題，在蛋白質預測大賽一夜逼近原子精度",
      en: "A 50-Year Protein-Folding Puzzle Cracked to Near-Atomic Precision"
    },
    story: {
      zh: "從胺基酸直線序列算出蛋白質三維摺疊形狀，長達半世紀必須仰賴數月甚至數年的 X 光晶體學實驗。在 2020 年第 14 屆 CASP 蛋白質結構預測盲測裡，DeepMind 的 AlphaFold2 交出與實驗室實測幾乎重疊的原子級模型，隨後更一口氣公開逾兩億種蛋白質預測結構。",
      en: "Determining a protein’s 3D shape from its amino-acid sequence took months or years of delicate crystallography for half a century. In the 2020 CASP14 blind benchmark, DeepMind’s AlphaFold2 delivered structures matching lab accuracy—later releasing predictions for over 200 million proteins."
    },
    source: {
      zh: "2020 · 倫敦 DeepMind 與 CASP14 盲測 · 德米斯・哈薩比斯與約翰・江珀",
      en: "2020 · DeepMind, London / CASP14 · Demis Hassabis & John Jumper"
    },
    query: "AlphaFold2 CASP14 2020 protein folding problem Hassabis Jumper"
  },
  {
    id: "platypus-british-museum-hoax",
    year: "1799",
    tag: "biology",
    title: {
      zh: "動物學家拿剪刀找縫線，不相信真有長著鴨嘴還會下蛋的毛獸",
      en: "A Curator Scissored a Platypus Skin Looking for Fake Stitches"
    },
    story: {
      zh: "第一具來自澳洲的乾燥鴨嘴獸毛皮運抵倫敦大英博物館時，動物學家喬治・蕭第一反應是有人把鴨嘴硬縫在水獺或海狸身體上惡作劇。他拿著剪刀細細檢查皮毛交界處找不到半根針腳，演化史上最反直覺的卵生有毒哺乳動物才被迫寫進歐洲自然史。",
      en: "When the first dried platypus pelt reached London from Australia, naturalist George Shaw grabbed scissors searching for stitching where a duck’s bill met beaver-like fur. Finding zero seam forced European zoology to accept a venomous, egg-laying mammal."
    },
    source: {
      zh: "1799 · 倫敦大英博物館 · 喬治・蕭",
      en: "1799 · British Museum, London · George Shaw"
    },
    query: "George Shaw 1799 platypus scissors hoax stitches British Museum"
  },
  {
    id: "axolotl-paris-neoteny",
    year: "1864",
    tag: "biology",
    title: {
      zh: "永遠保留幼體鰓冠也能產卵的六角恐龍，顛覆兩棲類長大規則",
      en: "A Mexican Salamander That Bred Without Ever Growing Up"
    },
    story: {
      zh: "三十幾隻墨西哥鈍口螈（六角恐龍）運抵巴黎植物園後，科學家等了好久牠們都不上岸變態成蠑螈，反而頂著水生外鰓直接交配產卵。這才揭開「幼態延續」現象：演化有時會踩住發育煞車，直到日後實驗人員加入甲狀腺荷爾蒙才逼出牠們隱藏的陸生變身。",
      en: "Shipped from Mexico to Paris, dozens of axolotls refused to shed their feathery gills yet bred happily underwater—exposing neoteny, where evolution arrests development in juvenile form. Later experiments using thyroid hormone finally unlocked their hidden land-dwelling metamorphosis."
    },
    source: {
      zh: "1864 · 巴黎植物園自然史博物館 · 奧古斯特・杜梅里爾",
      en: "1864 · Jardin des Plantes, Paris · Auguste Duméril"
    },
    query: "axolotl 1864 Paris Auguste Dumeril neoteny metamorphosis"
  },
  {
    id: "lorenz-gosling-imprinting",
    year: "1935",
    tag: "biology",
    title: {
      zh: "剛破殼的灰雁幼鳥第一眼看見他，一輩子便把他當成鵝媽媽",
      en: "Hatched Goslings Followed a Bearded Zoologist as Their Mother"
    },
    story: {
      zh: "奧地利動物學家康拉德・勞倫茲在自家草地陪著人工孵化的灰雁雛鳥破殼，沒想到牠們盯上第一個會移動的大物體後便形影不離地跟著他下水、過路。這場經典觀察揭示了動物幼年短暫窗口期內不可逆的學習機制——「銘印作用」（imprinting）。",
      en: "Standing nearby as artificially incubated greylag goslings broke out of their shells, Konrad Lorenz accidentally became the first moving object they saw—and their permanent mother figure. His observation defined imprinting, a rapid, irreversible learning window early in life."
    },
    source: {
      zh: "1935 · 奧地利阿爾滕貝格 · 康拉德・勞倫茲",
      en: "1935 · Altenberg, Austria · Konrad Lorenz"
    },
    query: "Konrad Lorenz 1935 greylag goslings imprinting Altenberg"
  },
  {
    id: "coelacanth-fish-market",
    year: "1938",
    tag: "biology",
    title: {
      zh: "耶誕節前的南非魚獲堆裡，翻出被宣判滅絕六千六百萬年的藍色怪魚",
      en: "A Blue Lobed-Fin Fish Turned Up in a South African Trawler’s Catch"
    },
    story: {
      zh: "南非東倫敦小博物館館長瑪喬麗・寇特妮-拉蒂默在耶誕前夕去碼頭挑拖網漁船的奇特副漁獲，一眼盯上條泛著淡藍金屬光、長著像四肢肉柄魚鰭的大魚。經魚類學家 J・L・B・史密斯鑑定，牠居然是被認為早已隨恐龍滅絕 6,600 萬年的「腔棘魚」活化石。",
      en: "Sorting through a holiday trawler catch on a South African dock, curator Marjorie Courtenay-Latimer spotted a pale-blue fish sporting limb-like fleshy fins. Ichthyologist J. L. B. Smith identified it as a living coelacanth—a lineage thought extinct for 66 million years."
    },
    source: {
      zh: "1938 · 南非東倫敦港 · 瑪喬麗・寇特妮-拉蒂默與史密斯",
      en: "1938 · East London, South Africa · Marjorie Courtenay-Latimer & J. L. B. Smith"
    },
    query: "coelacanth 1938 Marjorie Courtenay-Latimer East London South Africa"
  },
  {
    id: "hodgkin-huxley-squid-axon",
    year: "1939",
    tag: "biology",
    title: {
      zh: "把細玻璃電極插進魷魚粗大的神經軸突，首度錄下腦中電脈衝波形",
      en: "Glass Microelectrodes Inside a Squid Axon Recorded the Nerve Spike"
    },
    story: {
      zh: "哺乳類神經細到無法插進早期電極，艾倫・霍奇金與安德魯・赫胥黎於是轉向大西洋長鰭魷魚用來急速逃命的巨型神經軸突（直徑可逼近 1 毫米）。他們首度從細胞內部量到神經動作電位翻轉瞬間，並在 1952 年寫出神經電生理至今沿用的數學方程式。",
      en: "Because mammalian nerves were too fine for 1930s glass probes, Alan Hodgkin and Andrew Huxley threaded electrodes down the thick giant axon powering squid escape jets. They captured the first intracellular action-potential spike and published the landmark equations in 1952."
    },
    source: {
      zh: "1939 · 英國普利茅斯海洋生物實驗室 · 霍奇金與赫胥黎",
      en: "1939 · Marine Biological Association, Plymouth · Hodgkin & Huxley"
    },
    query: "Hodgkin Huxley 1939 1952 squid giant axon action potential Plymouth"
  },
  {
    id: "hm-patient-memory-split",
    year: "1953",
    tag: "biology",
    title: {
      zh: "切掉海馬迴後永遠記不住新見面的人，鏡中畫星的手卻越練越熟",
      en: "After Losing New Memories, Patient H.M. Still Learned Motor Skills"
    },
    story: {
      zh: "27 歲的亨利・莫萊森（病人 H.M.）接受腦部手術切除雙側海馬迴治療重度癲癇後，從此再也無法留下新的長期記憶，見過幾十次的研究者每天對他而言都像陌生人。但心理學家布蘭達・米爾納讓他在鏡子裡學描五角星，他的雙手一天比一天熟練，一舉證明「事實記憶」與「動作技能記憶」分住不同腦區。",
      en: "Surgery removing both hippocampi relieved Henry Molaison’s severe epilepsy yet left him unable to store new facts or recognize returning doctors. Even so, Brenda Milner found he steadily improved at mirror-tracing a star—splitting declarative memory from procedural skill in the brain."
    },
    source: {
      zh: "1953 · 康乃狄克州哈特福 · 病人 H.M. 與布蘭達・米爾納（1957 年報告）",
      en: "1953 · Hartford, Connecticut · Patient H.M. & Brenda Milner (reported 1957)"
    },
    query: "Henry Molaison HM 1953 hippocampus mirror drawing Brenda Milner memory"
  },
  {
    id: "sickle-cell-malaria-shield",
    year: "1954",
    tag: "biology",
    title: {
      zh: "東非高發的致命鐮刀型貧血基因，竟是演化用來擋瘧疾的雙面盾牌",
      en: "A Deadly Blood-Cell Mutation Doubled as a Shield Against Malaria"
    },
    story: {
      zh: "科學家一度想不通為什麼會讓人短命的鐮刀型貧血基因沒被天擇淘汰。南非裔醫師安東尼・艾利森在烏干達調查血樣時，赫然發現該基因的高盛行區與惡性瘧疾肆虐區幾乎完全重疊：只帶一份突變基因的人不會重病，反而能大幅降低死於瘧疾的機率。",
      en: "Wondering why a fatal blood-cell mutation stayed common in parts of Africa, Anthony Allison mapped sickle-cell carriers across Uganda and saw them mirror lethal malaria zones. Inheriting a single copy acted as protective armor against severe malaria—classic balancing selection."
    },
    source: {
      zh: "1954 · 烏干達坎帕拉 · 安東尼・克利福德・艾利森",
      en: "1954 · Uganda / East Africa · Anthony Clifford Allison"
    },
    query: "Anthony Allison 1954 sickle cell trait malaria heterozygote advantage Uganda"
  },
  {
    id: "kettlewell-peppered-moth-soot",
    year: "1955",
    tag: "biology",
    title: {
      zh: "放飛深淺兩種樺尺蛾對比黑樹與綠樹，把天擇現場拍進紀錄片",
      en: "Dark and Pale Moths Tested Evolution Against Industrial Soot"
    },
    story: {
      zh: "工業革命煤煙燻黑了英國伯明罕樹幹後，深色樺尺蛾取代淺色種成為多數。伯納德・凱特維爾在燻黑工業區與乾淨多塞特林地同步釋放數百隻標記蛾並架攝影機拍攝，親眼記錄鳥類總是先啄食「顏色顯眼」的一方，留下工業黑化演化的經典野外驗證。",
      en: "After coal soot darkened tree trunks around Birmingham, Bernard Kettlewell released marked pale and dark peppered moths in polluted woods versus clean Dorset forests and filmed birds hunting them. Predators consistently picked whichever shade stood out, demonstrating rapid natural selection."
    },
    source: {
      zh: "1955 · 英國伯明罕與多塞特 · 伯納德・凱特維爾",
      en: "1955 · Birmingham & Dorset, UK · Bernard Kettlewell"
    },
    query: "Bernard Kettlewell 1955 peppered moth industrial melanism Birmingham"
  },
  {
    id: "deinococcus-canned-meat-radiation",
    year: "1956",
    tag: "biology",
    title: {
      zh: "用超高劑量伽瑪射線滅菌罐頭絞肉，打開卻發現一隻依然活蹦亂跳的細菌",
      en: "A Spoiled Irradiated Meat Can Exposed a Radiation-Proof Microbe"
    },
    story: {
      zh: "奧勒岡農業實驗站的亞瑟・安德森想測試伽瑪射線能否永久保存軍糧絞肉罐頭，照理足以殲滅一切生命的劑量結束後，有一罐肉居然還是腐壞了。他從裡頭分離出耐輻射奇異球菌（Deinococcus radiodurans），牠能在基因體被炸成數百碎片後幾小時內自行完美拼回。",
      en: "Testing whether gamma rays could sterilize canned ground meat, Arthur Anderson was baffled when one heavily irradiated tin still spoiled. Inside thrived Deinococcus radiodurans—nicknamed Conan the Bacterium—capable of stitching shattered genomes back together within hours."
    },
    source: {
      zh: "1956 · 美國奧勒岡農業實驗站 · 亞瑟・W・安德森",
      en: "1956 · Oregon Agricultural Experiment Station · Arthur W. Anderson"
    },
    query: "Arthur Anderson 1956 Deinococcus radiodurans canned meat gamma radiation"
  },
  {
    id: "bristlecone-methuselah-tree",
    year: "1957",
    tag: "biology",
    title: {
      zh: "在荒涼酷寒的貧瘠高山鑽取樹芯，找到超過四千七百歲的活著古松",
      en: "Harsh Desert Peaks Sheltered a Living Pine Over 4,700 Years Old"
    },
    story: {
      zh: "樹木年輪學家艾德蒙・舒爾曼原本直覺大樹應該活得更久，沒想到在加州白山海拔三千公尺、狂風乾旱且幾乎沒土壤的岩坡上，那些樹身半枯扭曲的大盆地狐尾松竟藏著超過 4,700 圈緻密年輪。這棵名為「瑪土撒拉」的古樹證明，逆境慢長有時才是地球最長壽的策略。",
      en: "Coring gnarled, wind-scoured bristlecone pines clinging to barren, arid slopes high in California’s White Mountains, Edmund Schulman counted more than 4,700 razor-thin growth rings inside one living tree. Named Methuselah, it proved extreme adversity—not lush comfort—fosters millennial longevity."
    },
    source: {
      zh: "1957 · 加州白山（茵約國家森林） · 艾德蒙・舒爾曼",
      en: "1957 · White Mountains, California · Edmund Schulman"
    },
    query: "Edmund Schulman 1957 Methuselah bristlecone pine White Mountains"
  },
  {
    id: "goodall-chimpanzee-termite-twigs",
    year: "1960",
    tag: "biology",
    title: {
      zh: "黑猩猩拔光嫩枝葉子釣白蟻，一句話改寫「只有人類能製工具」定義",
      en: "A Chimpanzee Stripping Twigs for Termites Shattered 'Man the Toolmaker'"
    },
    story: {
      zh: "珍・古德在坦尚尼亞貢貝溪叢林拿著望遠鏡記錄到，名叫「大衛灰鬍子」的野生黑猩猩不僅會折細草探入白蟻丘釣食，還會刻意捋光樹枝上的葉片「加工」成工具。恩師路易斯・李奇接到電報後寫下名言：「現在我們要嘛重新定義工具，要嘛重新定義人，要嘛把黑猩猩也算成人。」",
      en: "Watching wild chimpanzees at Gombe Stream through binoculars, Jane Goodall saw David Greybeard strip leaves from twigs to fish termites out of mounds. Mentor Louis Leakey famously replied that science must now redefine tools, redefine humans, or accept chimpanzees as human."
    },
    source: {
      zh: "1960 · 坦尚尼亞貢貝溪 · 珍・古德",
      en: "1960 · Gombe Stream, Tanzania · Jane Goodall"
    },
    query: "Jane Goodall 1960 Gombe David Greybeard termite twig toolmaking"
  },
  {
    id: "shark-ampullae-lorenzini-em",
    year: "1962",
    tag: "biology",
    title: {
      zh: "困擾動物學家近三百年的鯊魚吻部果凍孔，原來是微型生物電雷達",
      en: "Jelly-Filled Shark Snout Pores Turned Out to Sense Hidden Bioelectricity"
    },
    story: {
      zh: "早在 1678 年就被洛倫齊尼記錄的鯊魚頭頂膠狀小孔，功能謎團懸了近三百年。1962 至 1963 年荷蘭學者迪克赫拉夫與阿德里安・卡爾明證實蒙眼鯊魚能對海水裡極微弱電場起反應，卡爾明更在 1971 年完整證實鯊魚靠這些「勞倫氏壺腹」偵測埋在沙裡比目魚微弱的心跳與呼吸電場。",
      en: "Catalogued as mysterious jelly-filled snout pores in 1678, the ampullae of Lorenzini puzzled biologists for centuries. In 1962–1963 Sven Dijkgraaf and A. J. Kalmijn showed blindfolded sharks detect minute electric fields via those pores, and Kalmijn proved in 1971 they locate buried prey strictly by bioelectricity."
    },
    source: {
      zh: "1962–1971 · 荷蘭烏特勒支大學 · 迪克赫拉夫與卡爾明",
      en: "1962–1971 · Utrecht University · Sven Dijkgraaf & A. J. Kalmijn"
    },
    query: "Dijkgraaf Kalmijn 1962 1971 ampullae of Lorenzini shark electroreception"
  },
  {
    id: "elysia-solar-sea-slug",
    year: "1965",
    tag: "biology",
    title: {
      zh: "吸完綠藻不把葉綠體消化掉，把太陽能工廠偷進體內當移動廚房",
      en: "Sea Slugs That Steal Live Algal Chloroplasts to Run on Sunlight"
    },
    story: {
      zh: "日本岡山大學的川口四郎與彌益輝文在電子顯微鏡下檢查翠綠色海蛞蝓（Elysia 屬）消化腺時，驚見裡頭排滿完好無損、甚至來源明顯是外部綠藻的葉綠體。這些「太陽能海蛞蝓」把植物葉綠體搶回自家細胞繼續光合作用好幾個月，後來這套跨界偷竊本領被稱為「竊體現象」。",
      en: "Under electron microscopes in Okayama, Siro Kawaguti and Terufumi Yamasu spotted intact green-algal chloroplasts thriving inside the digestive cells of Elysia sea slugs. Rather than digesting their meals completely, these 'solar-powered' animals retain stolen chloroplasts for months—a feat called kleptoplasty."
    },
    source: {
      zh: "1965 · 日本岡山大學 · 川口四郎與彌益輝文",
      en: "1965 · Okayama University · Siro Kawaguti & Terufumi Yamasu"
    },
    query: "Kawaguti Yamasu 1965 Elysia chloroplast kleptoplasty Okayama"
  },
  {
    id: "paine-starfish-keystone-species",
    year: "1966",
    tag: "biology",
    title: {
      zh: "只把紫海星一隻隻丟回深海，潮間帶十五種生物瞬間崩成單一貽貝牆",
      en: "Tossing Starfish Off One Tidal Strip Collapsed 15 Species Into 1"
    },
    story: {
      zh: "生態學家羅伯特・佩恩在華盛頓州岩岸挑了一塊實驗區，每次退潮就親手撬掉所有吃貽貝的紫色海星扔進海裡。短短一年多，缺乏天敵制衡的貽貝瘋狂佔滿所有礁岩，把原本 15 種藤壺、藻類與螺類擠得只剩自己，一舉催生生態學「關鍵種」（keystone species）概念。",
      en: "Simply prying predatory purple sea stars off a rocky intertidal strip in Washington State let unchecked mussels smother every other resident, dropping local diversity from 15 species to a monoculture. Robert Paine’s simple field removal coined 'keystone species.'"
    },
    source: {
      zh: "1966 · 美國華盛頓州穆卡灣 · 羅伯特・T・佩恩",
      en: "1966 · Mukkaw Bay, Washington · Robert T. Paine"
    },
    query: "Robert Paine 1966 Pisaster starfish keystone species Mukkaw Bay"
  },
  {
    id: "o-keefe-hippocampus-place-cells",
    year: "1971",
    tag: "biology",
    title: {
      zh: "大鼠只有踏進籠子某個角落才響一聲，揭開大腦內建 GPS 地圖細胞",
      en: "Brain Cells That Fired Only in One Corner Revealed an Inner GPS"
    },
    story: {
      zh: "倫敦大學學院的約翰・歐基夫將微電極放進大鼠海馬迴，原本想觀察日常活動如何觸發神經放電，卻聽見揚聲器竟只在大鼠走到籠中特定角落時才「劈啪」狂響。這些「位置細胞」畫出腦中的空間地圖，數十年後與網格細胞聯手解開哺乳類如何不靠路標認得回家路。",
      en: "Listening to single hippocampal neurons as rats freely explored an enclosure, John O’Keefe noticed certain cells burst to life strictly when the animal stood in one specific spot. Those 'place cells' launched the discovery of the brain’s built-in GPS mapping system."
    },
    source: {
      zh: "1971 · 倫敦大學學院 · 約翰・歐基夫與喬納森・多斯托夫斯基",
      en: "1971 · University College London · John O’Keefe & Jonathan Dostrovsky"
    },
    query: "John O'Keefe 1971 hippocampus place cells UCL brain GPS"
  },
  {
    id: "robins-inclination-compass",
    year: "1972",
    tag: "biology",
    title: {
      zh: "把知更鳥關進反轉磁線圈裡，發現牠讀的不是南北極而是磁力線傾角",
      en: "Robins Read Earth’s Magnetic Dip Angle—Not North Versus South"
    },
    story: {
      zh: "繼 1966 年首度證明候鳥歐洲知更鳥能感應地磁後，沃爾夫岡與羅斯維塔・威爾奇科夫婦在人工磁場實驗裡反轉垂直分量，結果鳥兒居然調頭飛往相反方向。原來牠們體內的羅盤不像人類指南針看 N、S 極性，而是判斷磁力線插向地面的「傾角」，分出哪邊往極區、哪邊往赤道。",
      en: "Building on 1966 evidence of bird magnetoreception, Wolfgang and Roswitha Wiltschko inverted the vertical component of an artificial magnetic field—and caged European robins flipped their migration headings. Unlike a pocket compass tracking polarity, birds read the inclination angle between field lines and gravity."
    },
    source: {
      zh: "1972 · 德國法蘭克福大學 · 沃爾夫岡與羅斯維塔・威爾奇科",
      en: "1972 · University of Frankfurt · Wolfgang & Roswitha Wiltschko"
    },
    query: "Wolfgang Roswitha Wiltschko 1972 Science European robin inclination compass"
  },
  {
    id: "sea-otter-kelp-urchin-cascade",
    year: "1974",
    tag: "biology",
    title: {
      zh: "有海獺的島嶼是水下巨藻森林，沒有海獺的鄰島卻變海膽光頭荒漠",
      en: "Otter-Free Islands Turned Underwater Kelp Forests Into Urchin Barrens"
    },
    story: {
      zh: "潛入阿拉斯加阿留申群島冰冷海域比較後，詹姆斯・埃斯特斯與約翰・帕爾米薩諾看見極端對比：有海獺巡邏的島岸長滿茂密巨藻並庇護大量魚群，而海獺因皮草獵捕絕跡的島嶼則鋪滿紫海膽，把整座森林啃成寸草不生的海底荒漠。這把食物鏈從頂端一路連動到底層的「營養級聯」效應寫進生態學核心。",
      en: "Diving along Alaska’s Aleutian Islands, James Estes and John Palmisano documented a stark divide: islands inhabited by sea otters boasted lush kelp forests, while otter-free islands lay stripped bare by exploding sea-urchin herds. The finding cemented trophic cascades across entire ecosystems."
    },
    source: {
      zh: "1974 · 阿拉斯加阿留申群島 · 埃斯特斯與帕爾米薩諾",
      en: "1974 · Aleutian Islands, Alaska · James Estes & John Palmisano"
    },
    query: "Estes Palmisano 1974 sea otters kelp forests sea urchins Aleutian"
  },
  {
    id: "galapagos-finches-beak-drought",
    year: "1977",
    tag: "biology",
    title: {
      zh: "一場大旱淘汰掉八成雀鳥，下一代鳥喙竟在一年內硬生生厚了 4%",
      en: "A Single Drought Thickened Galápagos Finch Beaks by 4 Percent"
    },
    story: {
      zh: "達爾文曾以為天擇緩慢到肉眼無法即時察覺，但彼得與蘿絲瑪麗・格蘭特夫婦在達芙妮梅傑小島逐一幫每隻中型地雀套環量喙。1977 年大旱耗光細軟小種子，只有嘴喙厚實、啃得動硬刺果的個體熬了下來，導致下一代鳥喙平均深度立刻暴增約 4%，讓演化在一個季節內攤在眾人眼前。",
      en: "Darwin assumed natural selection acted too slowly to watch live, yet Peter and Rosemary Grant measured every medium ground finch on Daphne Major through a severe 1977 drought. After small soft seeds vanished, big-beaked survivors pushed offspring beak depth roughly 4% thicker in a single generation."
    },
    source: {
      zh: "1977 · 加拉巴哥達芙妮梅傑島 · 彼得與蘿絲瑪麗・格蘭特",
      en: "1977 · Daphne Major, Galápagos · Peter & Rosemary Grant"
    },
    query: "Peter Rosemary Grant 1977 Daphne Major finch beak depth 4 percent drought"
  },
  {
    id: "prochlorococcus-ocean-oxygen",
    year: "1988",
    tag: "biology",
    title: {
      zh: "把測血球的儀器搬上研究船，意外揪出地球最多的隱形產氧冠軍",
      en: "A Shipboard Blood Analyzer Exposed Earth’s Most Abundant Photosynthesizer"
    },
    story: {
      zh: "麻省理工學院的莎莉・奇澤姆把原本用於醫院數血球的流式細胞儀架在船艙，調整雷射靈敏度後突然測出一大群發微弱紅光、小到傳統顯微鏡與濾網根本抓不住的海藻般細菌。這就是原綠球藻（Prochlorococcus）——直到 1988 年才被發現，卻可能貢獻了地球相當可觀比例的氧氣。",
      en: "Taking a flow cytometer normally built for counting blood cells out to sea, Sallie Chisholm detected swarms of dim red-fluorescing specks too tiny for standard nets or microscopes. Undiscovered until 1988, Prochlorococcus proved to be the most abundant photosynthetic organism on Earth."
    },
    source: {
      zh: "1988 · 北大西洋馬尾藻海 · 莎莉・奇澤姆與羅伯特・歐森",
      en: "1988 · Sargasso Sea / MIT · Sallie W. Chisholm & Robert Olson"
    },
    query: "Sallie Chisholm 1988 Prochlorococcus flow cytometer Sargasso Sea"
  },
  {
    id: "wollemia-canyon-pines",
    year: "1994",
    tag: "biology",
    title: {
      zh: "在距離雪梨不到兩百公里的幽谷垂降，撞見兩億年前的活化石松樹",
      en: "Weekend Hikers Found a 'Dinosaur-Age' Pine Near Sydney"
    },
    story: {
      zh: "澳洲國家公園巡護員大衛・諾布爾趁週末垂降進入雪梨西方僅約 150 公里的偏僻砂岩峽谷，瞥見幾棵樹皮像冒泡巧克力的怪異針葉樹並順手剪了枝葉帶回。植物學家一看當場愣住——那是過去只在兩億年前恐龍時代化石裡見過的「瓦勒邁杉」，居然還偷偷活在大城市後山。",
      en: "Abseiling into an unexplored sandstone canyon roughly 150 kilometers west of Sydney, park officer David Noble snipped a twig from peculiar conifers with bubbly bark. Botanists confirmed they were Wollemia pines—previously known only from fossils dating back to the age of dinosaurs."
    },
    source: {
      zh: "1994 · 澳洲瓦勒邁國家公園 · 大衛・諾布爾",
      en: "1994 · Wollemi National Park, Australia · David Noble"
    },
    query: "David Noble 1994 Wollemi pine canyon Sydney living fossil"
  },
  {
    id: "shinkansen-kingfisher-beak",
    year: "1994",
    tag: "biology",
    title: {
      zh: "愛賞鳥的高鐵工程師看著翠鳥扎進水面，替新幹線消掉了隧道音爆",
      en: "A Birdwatching Engineer Modeled a Bullet Train on a Diving Kingfisher"
    },
    story: {
      zh: "日本 500 系新幹線提速到 300 公里時，進隧道擠出的壓縮空氣會在出口炸出 400 公尺外都聽得到的巨大音爆。喜歡賞鳥的 JR 西日本總工程師仲津英治，聯想到翠鳥從空氣扎進水裡捕魚卻幾乎不起水花，便照著翠鳥流線尖喙重塑長達 15 公尺的車鼻，不僅消音還省下約 15% 電力。",
      en: "When Japan’s high-speed trains created thunderous tunnel booms, avid birdwatcher and engineer Eiji Nakatsu remembered how diving kingfishers slip from air into water with barely a splash. Reshaping the 500 Series Shinkansen nose after the kingfisher’s wedge beak silenced the boom and cut electricity use roughly 15%."
    },
    source: {
      zh: "1994 · 日本西日本旅客鐵道（1997 年商轉） · 仲津英治",
      en: "1994 · JR West, Japan (service 1997) · Eiji Nakatsu"
    },
    query: "Eiji Nakatsu 1994 1997 kingfisher Shinkansen 500 series tunnel boom"
  },
  {
    id: "mycorrhizal-wood-wide-web",
    year: "1997",
    tag: "biology",
    title: {
      zh: "給樺樹苗標記碳同位素，竟在遮陰的冷杉苗體內測到轉帳來的糖",
      en: "Carbon Tracers Showed Forest Fungi Shuttling Sugars Between Trees"
    },
    story: {
      zh: "加拿大森林生態學家蘇珊・西瑪德替樺樹與花旗松幼苗灌入不同的碳同位素（C-14 與 C-13）並把不同樹種包進遮陽布。檢測發現陽光充足的樺樹製出的糖分，確實透過地下共生的菌根真菌絲網流進陰暗受困的花旗松裡，讓學界開始以地下交換網絡視角重新看待森林生態。",
      en: "Using carbon-14 and carbon-13 isotope tracers in British Columbia forests, Suzanne Simard showed shaded Douglas-fir seedlings received carbon transferred from sunlit birch neighbors via shared underground mycorrhizal fungi. The finding sparked intensive study of belowground fungal nutrient exchange."
    },
    source: {
      zh: "1997 · 加拿大卑詩省森林 · 蘇珊・西瑪德（Nature）",
      en: "1997 · British Columbia, Canada · Suzanne Simard (Nature)"
    },
    query: "Suzanne Simard 1997 Nature mycorrhizal carbon transfer birch Douglas-fir"
  },
  {
    id: "lotus-effect-self-cleaning",
    year: "1997",
    tag: "biology",
    title: {
      zh: "電子顯微鏡下那一片「髒到拍不出好照片」的蓮葉，揭開自潔塗層原理",
      en: "Microscopic Waxy Bumps Explained How Lotus Leaves Wash Themselves"
    },
    story: {
      zh: "植物學家威爾海姆・巴特洛特早年研究葉面時困惑於某些泡在泥塘裡的葉片總能保持潔淨，直到掃描式電子顯微鏡揭開謎底：蓮葉表面布滿奈米級蠟質凸起，讓水珠無法攤平只能滾成圓球順道黏走灰塵。1997 年這篇《Planta》經典論文讓「蓮花效應」走進防水外牆塗料與紡織工業。",
      en: "Scanning pond-dwelling lotus leaves under electron microscopes, Wilhelm Barthlott and Christoph Neinhuis found microscopic waxy bumps that prevented water droplets from flattening, forcing them to roll off carrying dirt away. Their 1997 Planta paper launched self-cleaning 'Lotus Effect' coatings."
    },
    source: {
      zh: "1997 · 德國波昂大學 · 威爾海姆・巴特洛特與克里斯托夫・奈因豪斯",
      en: "1997 · University of Bonn · Wilhelm Barthlott & Christoph Neinhuis"
    },
    query: "Wilhelm Barthlott Christoph Neinhuis 1997 Planta lotus effect"
  },
  {
    id: "gecko-van-der-waals-feet",
    year: "2000",
    tag: "biology",
    title: {
      zh: "單獨量測一根守宮腳毛的吸力，既無黏液也沒有吸盤，全靠微弱分子力",
      en: "Measuring One Gecko Hair Proved Weak Quantum Forces Defy Gravity"
    },
    story: {
      zh: "壁虎與守宮為何能在平滑玻璃上飛簷走壁卻毫無殘膠？凱勒・奧特姆團隊切下單根僅幾微米寬的大守宮剛毛精密測力，發現它既非靠真空吸盤也不是分泌膠水，而是仰賴數百萬根分岔奈米墊片貼近表面時加總出的「凡得瓦力」，讓乾式壁虎仿生膠帶成為現實。",
      en: "Testing the pulling force of a single microscopic seta plucked from a tokay gecko toe, Kellar Autumn’s team ruled out suction cups and glue alike. Instead, billions of split nano-tips add up weak van der Waals molecular attractions—inspiring dry, residue-free gecko adhesives."
    },
    source: {
      zh: "2000 · 加州柏克萊大學與劉易斯與克拉克學院 · 凱勒・奧特姆團隊",
      en: "2000 · UC Berkeley / Lewis & Clark College · Kellar Autumn et al."
    },
    query: "Kellar Autumn 2000 Nature gecko seta van der Waals force"
  },
  {
    id: "toxoplasma-brave-rats",
    year: "2000",
    tag: "biology",
    title: {
      zh: "被弓形蟲寄生的老鼠不再怕貓尿，反而像被催眠般自己走進貓口",
      en: "A Brain Parasite Rewired Rats to Chase the Smell of Cat Urine"
    },
    story: {
      zh: "牛津大學的曼紐爾・貝爾多伊測試老鼠嗅聞貓尿時的恐懼反應，發現天生避之唯恐不及的健康鼠會遠離貓味，但腦內躲著弓形蟲的感染鼠不僅失去恐懼，還反而被貓尿氣味吸引。因為弓形蟲只能在貓科動物腸道完成繁殖，這套精準的行為劫持堪稱演化最冷酷的操盤手。",
      en: "Testing rodent instincts around feline scent, Oxford’s Manuel Berdoy found rats infected with Toxoplasma gondii didn’t just stop fearing cat urine—some actively preferred it. Because the parasite can only reproduce sexually inside cats, rewiring prey behavior boosts its odds of getting eaten."
    },
    source: {
      zh: "2000 · 英國牛津大學 · 曼紐爾・貝爾多伊團隊",
      en: "2000 · University of Oxford · Manuel Berdoy, Joanne Webster & David Macdonald"
    },
    query: "Manuel Berdoy 2000 Toxoplasma gondii fatal feline attraction rats Oxford"
  },
  {
    id: "mimivirus-giant-amoeba-virus",
    year: "2003",
    tag: "biology",
    title: {
      zh: "在冰箱裡被當成怪細菌擺了十年，顯微鏡放大才發現竟是史上巨無霸病毒",
      en: "A 'Bacterium' Stored in a Freezer Turned Out to Be a Giant Virus"
    },
    story: {
      zh: "1992 年英國布拉福水塔爆發不明肺炎時，科學家採出一個能被革蘭氏染色著色的小球體，認定它是變形蟲體內的怪細菌並凍進冰箱。直到 2003 年法國馬賽團隊上機電顯拍照，才驚覺這傢伙竟然是沒有核糖體的二十面體巨型病毒 Mimivirus，體型與基因數都比不少真細菌還龐大。",
      en: "Isolated from a British cooling tower in 1992 and shelved as a strange Gram-positive bacterium for a decade, the microbe stunned Marseille electron microscopists in 2003. It was Mimivirus—a colossal icosahedral virus bigger than many bacteria and packed with roughly a thousand genes."
    },
    source: {
      zh: "2003 · 法國馬賽地中海大學 · 迪迪埃・拉烏爾與伯納德・拉・斯柯拉",
      en: "2003 · Marseille, France · Didier Raoult & Bernard La Scola"
    },
    query: "Mimivirus 2003 Bradford cooling tower Didier Raoult giant virus"
  },
  {
    id: "giant-squid-ogasawara-photos",
    year: "2004",
    tag: "biology",
    title: {
      zh: "盯著抹香鯨潛水路線放餌九百公尺深，首度拍到活生生的大王烏賊",
      en: "First Live Giant Squid Photos Caught 900 Meters Below Japan"
    },
    story: {
      zh: "幾個世紀以來人類只看過沖上沙灘的死屍或鯨魚胃裡的嘴喙，許多人以為大王烏賊是懶洋洋漂浮的巨獸。日本國立科學博物館的窪寺恆己與森恭一追蹤抹香鯨覓食座標，在小笠原外海 900 公尺放餌架設遙控相機，成功拍下長約 8 公尺活體猛撲釣餌並扯斷 5.5 公尺觸腕逃生的驚人畫面。",
      en: "After centuries relying only on dead strandings and whale stomachs, Tsunemi Kubodera and Kyoichi Mori dropped a baited remote camera 900 meters deep into sperm-whale hunting grounds off Japan’s Ogasawara Islands. An estimated 8-meter live giant squid attacked the lure—leaving a 5.5-meter tentacle behind—ending myths of a sluggish drifter."
    },
    source: {
      zh: "2004 · 日本小笠原群島外海 · 窪寺恆己與森恭一",
      en: "2004 · Ogasawara Islands, Japan · Tsunemi Kubodera & Kyoichi Mori"
    },
    query: "Tsunemi Kubodera Kyoichi Mori 2004 giant squid photos Ogasawara 900m"
  },
  {
    id: "mantis-shrimp-circular-polarization",
    year: "2008",
    tag: "biology",
    title: {
      zh: "全球首種能看穿「圓偏振光」的眼睛，藏在海底拳王蝦蛄體內",
      en: "Mantis Shrimp Eyes See a Spiral Light Channel Hidden From Other Animals"
    },
    story: {
      zh: "由台灣學者邱慈暉領銜、馬里蘭大學巴爾的摩分校與澳洲昆士蘭大學賈斯汀・馬歇爾等組成的團隊發現，蝦蛄（螳螂蝦）複眼裡長著生物版「四分之一波片」，竟能分辨向左或向右旋轉的圓偏振光。這是動物界首度證實的視覺通道，讓牠們能用掠食者完全看不見的加密光號溝通。",
      en: "Led by Tsyr-Huei Chiou with Justin Marshall and colleagues across UMBC and the University of Queensland, researchers revealed mantis shrimp possess biological quarter-wave plates in their eyes that detect left- and right-handed circularly polarized light—a private visual channel unknown anywhere else in animals."
    },
    source: {
      zh: "2008 · 馬里蘭大學巴爾的摩分校與澳洲昆士蘭大學 · 邱慈暉與賈斯汀・馬歇爾（Current Biology）",
      en: "2008 · UMBC & University of Queensland · Tsyr-Huei Chiou & Justin Marshall (Current Biology)"
    },
    query: "Tsyr-Huei Chiou Justin Marshall 2008 Current Biology mantis shrimp circular polarization"
  },
  {
    id: "octopus-coconut-armor-tool",
    year: "2009",
    tag: "biology",
    title: {
      zh: "兩半丟棄的椰子殼被章魚當成隨身裝甲搬著走，寫下首例無脊椎工具使用",
      en: "Octopuses Hauling Coconut Shells Marked Invertebrate Tool Use"
    },
    story: {
      zh: "在印尼蘇拉威西島淺海潛水十年後，澳洲生物學家朱利安・芬恩與馬克・諾曼拍到靜脈章魚把人類丟進海裡的椰子殼半片堆疊起來，再夾在觸手間像「高蹺」般在光禿沙地上笨拙趕路，遇敵便立刻蓋上殼變身移動碉堡。這被正式認定為無脊椎動物首度確認的攜帶型工具使用。",
      en: "Diving in Indonesia’s Lembeh Strait, Julian Finn and Mark Norman filmed veined octopuses digging up discarded coconut-shell halves, stacking them under their arms to stilt-walk clumsily across open sand, and assembling them into armored shelters—the first documented tool use in invertebrates."
    },
    source: {
      zh: "2009 · 印尼北蘇拉威西藍碧海峽 · 朱利安・芬恩與馬克・諾曼",
      en: "2009 · Lembeh Strait, Indonesia · Julian Finn & Mark Norman"
    },
    query: "Julian Finn Mark Norman 2009 coconut octopus Lembeh Strait tool use"
  },
  {
    id: "lokiarchaeota-asgard-microbes",
    year: "2015",
    tag: "biology",
    title: {
      zh: "北極海底深泥裡的無名古菌，居然藏著本該只屬複雜細胞的骨架基因",
      en: "Arctic Vent Mud Held Microbes Bridging Simple Life and Complex Cells"
    },
    story: {
      zh: "瑞典烏普薩拉大學提斯・埃特瑪團隊在北極大洋中脊「洛基城堡」熱泉附近撈起深海泥進行宏基因體定序，意外拼出一群此前沒見過的「洛基古菌」（Lokiarchaeota）。牠們身形仍是簡單原核生物，基因組卻滿是原本認為只有動物與植物等真核細胞才擁有的細胞骨架與膜重塑蛋白。",
      en: "Sequencing Arctic deep-sea mud near Loki’s Castle hydrothermal vent, Thijs Ettema’s team pieced together Lokiarchaeota—tiny archaea carrying genes for cytoskeleton and membrane-remodeling machinery once thought exclusive to complex eukaryotic cells."
    },
    source: {
      zh: "2015 · 北極洛基城堡與烏普薩拉大學 · 提斯・埃特瑪團隊",
      en: "2015 · Loki’s Castle / Uppsala University · Thijs Ettema et al."
    },
    query: "Lokiarchaeota 2015 Thijs Ettema Nature Loki's Castle eukaryotes"
  },
  {
    id: "ideonella-plastic-eating-bacteria",
    year: "2016",
    tag: "biology",
    title: {
      zh: "寶特瓶回收廠門口的泥土裡，已經演化出專門啃塑膠的細菌",
      en: "Bacteria Outside a Recycling Plant Evolved to Digest Plastic Bottles"
    },
    story: {
      zh: "日本京都工藝纖維大學與慶應大學團隊從大阪府堺市寶特瓶回收廠外挖回泥土、廢水與塑膠碎屑，竟分離出能以兩套特殊酵素把 PET 塑膠徹底分解成食物的堺市伊氏菌（Ideonella sakaiensis）。距離人類量產寶特瓶還不到幾十年，演化就已悄悄端出新的拆解方案。",
      en: "Sampling sludge and soil outside a bottle-recycling plant in Sakai, Japan, researchers isolated Ideonella sakaiensis—a bacterium using two dedicated enzymes to chew through tough PET plastic for carbon and energy, evolving a new niche within decades of plastics appearing."
    },
    source: {
      zh: "2016 · 日本大阪府堺市（Science） · 吉田昭介團隊",
      en: "2016 · Sakai, Japan (Science) · Shosuke Yoshida et al."
    },
    query: "Ideonella sakaiensis 2016 Science PET plastic eating bacteria Sakai Yoshida"
  },
  {
    id: "aspirin-salicylic-acid",
    year: "1897",
    tag: "medicine",
    title: {
      zh: "替父親改良刺胃柳樹皮成分，合成出百年阿斯匹靈",
      en: "Softening Willow Bark Acid for a Father's Rheumatism"
    },
    story: {
      zh: "天然水楊酸雖能鎮痛退燒卻劇烈刺激胃壁。1897 年拜耳化學家霍夫曼在艾興格林指導下完成乙醯化，把刺胃化合物改造成溫和的乙醯水楊酸，催生全球最普及的日常止痛與抗血小板藥。",
      en: "Salicylic acid from willow bark relieved pain but severely irritated the stomach. In 1897, Bayer chemists Felix Hoffmann and Arthur Eichengrün acetylated it into acetylsalicylic acid, creating Aspirin."
    },
    source: {
      zh: "1897 · 德國埃爾伯費爾德拜耳實驗室 · 費利克斯·霍夫曼／亞瑟·艾興格林",
      en: "1897 · Bayer laboratory, Elberfeld · Felix Hoffmann / Arthur Eichengrün"
    },
    query: "Felix Hoffmann Arthur Eichengrun aspirin 1897 acetylsalicylic acid Bayer Elberfeld"
  },
  {
    id: "artemisinin-cold-extraction",
    year: "1971",
    tag: "medicine",
    title: {
      zh: "古方一句「絞取汁」，讓青蒿素避開高溫破壞",
      en: "A Fourth-Century Cold-Press Clue Unlocked Artemisinin"
    },
    story: {
      zh: "523 專案團隊以傳統熱水煎煮黃花蒿屢遭失敗。屠呦呦重讀葛洪《肘後備急方》「青蒿一握，以水二升漬，絞取汁」，改採低溫乙醚萃取，於 1971 年取得抗瘧疾活性達 100% 的萃取物。",
      en: "Hot-water decoctions of sweet wormwood kept failing against malaria. Revisiting Ge Hong’s 4th-century instruction to soak and wring the plant cold, Tu Youyou switched to low-temperature ether extraction in 1971, yielding potent artemisinin."
    },
    source: {
      zh: "1971 · 北京中醫研究院 · 屠呦呦團隊",
      en: "1971 · Academy of Traditional Chinese Medicine, Beijing · Tu Youyou team"
    },
    query: "Tu Youyou artemisinin 1971 Ge Hong Zhouhou Beiji Fang ether extraction malaria"
  },
  {
    id: "ivermectin-golf-course",
    year: "1974",
    tag: "medicine",
    title: {
      zh: "靜岡海濱高爾夫球場旁挖回的一袋泥土",
      en: "A Pocket Bag of Soil From a Japanese Golf Course"
    },
    story: {
      zh: "微生物學家大村智習慣隨身帶塑膠袋採樣，1974 年在靜岡縣伊東市海濱球場旁挖回土樣，分離出阿維鏈黴菌並寄往美國默克實驗室，與坎貝爾合作衍生出終結河盲症危機的伊維菌素。",
      en: "Satoshi Ōmura carried plastic bags in his pocket to sample earth wherever he went. In 1974, soil beside a seaside golf course in Ito yielded Streptomyces avermitilis, leading with William Campbell at Merck to ivermectin against river blindness."
    },
    source: {
      zh: "1974 · 日本靜岡伊東與東京北里研究所 · 大村智／威廉·坎貝爾",
      en: "1974 · Ito & Kitasato Institute, Japan · Satoshi Ōmura / William C. Campbell"
    },
    query: "Satoshi Omura golf course soil 1974 Streptomyces avermitilis ivermectin William Campbell"
  },
  {
    id: "statin-blue-mold-rice",
    year: "1973",
    tag: "medicine",
    title: {
      zh: "京都米店藍黴裡藏著降膽固醇的第一把鑰匙",
      en: "Blue Mold on Kyoto Rice Yielded the First Statin"
    },
    story: {
      zh: "受盤尼西林啟發，三共製藥的遠藤章推測某些真菌會分泌抑制膽固醇合成的防禦物質。篩選約六千種菌株後，1973 年他從京都米店的橘青黴分離出 ML-236B（美伐他汀），開啟史他汀時代。",
      en: "Inspired by penicillin, Akira Endo reasoned some fungi make chemicals that block cholesterol synthesis. After screening roughly 6,000 fungal broths, in 1973 he isolated ML-236B (compactin) from Penicillium citrinum found on Kyoto rice."
    },
    source: {
      zh: "1973 · 東京三共製藥研究所 · 遠藤章",
      en: "1973 · Sankyo Research Laboratories, Tokyo · Akira Endo"
    },
    query: "Akira Endo compactin mevastatin 1973 Penicillium citrinum Kyoto rice statin"
  },
  {
    id: "taxol-pacific-yew",
    year: "1962",
    tag: "medicine",
    title: {
      zh: "森林裡隨手採下的太平洋紅豆杉樹皮",
      en: "Pacific Yew Bark Sampled in a Routine Forest Sweep"
    },
    story: {
      zh: "1962 年植物學家巴克利在華盛頓州吉福德·平肖國家森林例行採集太平洋紅豆杉樹皮送交美國國家癌症研究所篩檢。九年後沃爾與瓦尼從中純化出紫杉醇，成為抗擊卵巢癌與乳癌的關鍵藥物。",
      en: "In August 1962, botanist Arthur Barclay routinely collected bark from a Pacific yew in Washington’s Gifford Pinchot National Forest for an NCI plant screen. Nine years later, Monroe Wall and Mansukh Wani isolated paclitaxel (Taxol) from it."
    },
    source: {
      zh: "1962 · 美國華盛頓州國家森林 · 亞瑟·巴克利／門羅·沃爾／曼蘇克·瓦尼",
      en: "1962 · Gifford Pinchot National Forest · Arthur Barclay / Monroe Wall / Mansukh Wani"
    },
    query: "Arthur Barclay Pacific yew August 1962 Gifford Pinchot paclitaxel Taxol Wani Wall 1971"
  },
  {
    id: "minoxidil-baldness",
    year: "1971",
    tag: "medicine",
    title: {
      zh: "原本失敗的胃潰瘍藥，讓高血壓受試者全身長毛",
      en: "A Blood-Pressure Drug Triggered Unexpected Hair Growth"
    },
    story: {
      zh: "米諾地爾最初針對胃潰瘍開發失敗，轉作降血壓臨床試驗後，受試者卻在臉部、手臂與頭皮冒出濃密毛髮。查爾斯·奇德西與皮膚科醫師察覺這個副作用，催生出全球首款外用生髮藥。",
      en: "Minoxidil failed as an ulcer drug and pivoted to severe hypertension trials, where patients unexpectedly sprouted thick hair across their faces, backs, and scalps. In 1971, Charles Chidsey and dermatologists sparked its patent as a topical hair-loss treatment."
    },
    source: {
      zh: "1971 · 美國科羅拉多大學醫學院與普強藥廠 · 查爾斯·奇德西",
      en: "1971 · University of Colorado / Upjohn · Charles Chidsey"
    },
    query: "minoxidil hypertrichosis 1971 Charles Chidsey Upjohn Rogaine hypertension trial"
  },
  {
    id: "botox-frown-lines",
    year: "1987",
    tag: "medicine",
    title: {
      zh: "治療眼瞼痙攣時，病患抱怨「怎麼沒替我除皺」",
      en: "A Blepharospasm Patient Noticed Her Frown Lines Vanish"
    },
    story: {
      zh: "眼科醫師艾倫·史考特先以極微量肉毒桿菌素治療斜視與眼瞼痙攣。1987 年溫哥華一名病患回診時指著眉間，意外點出該區皺紋竟徹底撫平，讓珍·卡拉瑟斯夫婦開啟肉毒醫美革命。",
      en: "Building on Alan Scott’s eye-spasm injections, Vancouver ophthalmologist Jean Carruthers treated a woman for blepharospasm in 1987. The patient asked why her frown lines had disappeared—sparking Jean and Alastair Carruthers’ cosmetic Botox trials."
    },
    source: {
      zh: "1987 · 加拿大溫哥華 · 珍·卡拉瑟斯／阿拉斯泰爾·卡拉瑟斯",
      en: "1987 · Vancouver, Canada · Jean Carruthers / Alastair Carruthers"
    },
    query: "Jean Alastair Carruthers 1987 botulinum toxin frown lines blepharospasm Vancouver"
  },
  {
    id: "thalidomide-myeloma",
    year: "1998",
    tag: "medicine",
    title: {
      zh: "惡名昭彰的致畸禁藥，轉身對抗多發性骨髓瘤",
      en: "A Banned Sedative Repurposed Against Multiple Myeloma"
    },
    story: {
      zh: "沙利竇邁曾造成嚴重海豹肢畸形而遭禁，後來既用於痲瘋結節性紅斑，又被福克曼實驗室證實能抑制血管新生。1997 至 1998 年在家屬貝絲·沃爾默奔走下，巴洛吉團隊證實它對難治型多發性骨髓瘤有效。",
      en: "Banned after causing devastating birth defects, thalidomide was found by Judah Folkman’s lab to block blood-vessel growth. Urged by patient spouse Beth Wolmer, Bart Barlogie ran a 1997–1998 trial showing it shrank refractory multiple myeloma."
    },
    source: {
      zh: "1998 · 美國阿肯色大學骨髓瘤研究所 · 巴特·巴洛吉／貝絲·沃爾默",
      en: "1998 · University of Arkansas Myeloma Institute · Bart Barlogie / Beth Wolmer"
    },
    query: "Bart Barlogie thalidomide multiple myeloma 1998 Beth Wolmer Judah Folkman NEJM"
  },
  {
    id: "lidocaine-tongue-taste",
    year: "1943",
    tag: "medicine",
    title: {
      zh: "舔了一口合成試劑，讓化學家舌頭徹底麻木",
      en: "Tasting a Lab Compound Numbed Two Chemists' Tongues"
    },
    story: {
      zh: "瑞典化學家洛夫格倫與倫德奎斯特原想仿製蘆葦中的苦味生物鹼，在試吃編號 LL30 的新化合物時意外感到舌頭持久發麻卻無劇烈刺激，誕生安全性遠勝可卡因的局部麻醉藥利多卡因。",
      en: "Swedish chemists Nils Löfgren and Bengt Lundqvist were probing compounds related to a bitter reed alkaloid in 1943. Tasting sample LL30 left their tongues deeply numb without severe irritation, giving medicine lidocaine."
    },
    source: {
      zh: "1943 · 瑞典斯德哥爾摩大學 · 尼爾斯·洛夫格倫／本特·倫德奎斯特",
      en: "1943 · Stockholm University · Nils Löfgren / Bengt Lundqvist"
    },
    query: "Nils Lofgren Bengt Lundqvist lidocaine 1943 LL30 Xylocaine local anesthetic tongue"
  },
  {
    id: "chlorpromazine-surgical-shock",
    year: "1951",
    tag: "medicine",
    title: {
      zh: "想壓制手術休克的抗組織胺，卻讓病房安靜了下來",
      en: "An Anti-Shock Cocktail Produced Eerie Calmness"
    },
    story: {
      zh: "法國海軍外科醫師拉博里特測試抗組織胺化合物 RP-4560 以預防術中休克，卻注意到病患意識清醒但異常安詳淡定。他建議精神科團隊試用後，氯丙嗪於 1952 年成為史上首款抗精神病藥。",
      en: "Searching for an antihistamine to prevent surgical shock, French surgeon Henri Laborit tested RP-4560 in 1951 and noticed patients entered an alert yet remarkably calm state. His tip led psychiatrists to chlorpromazine, the first antipsychotic."
    },
    source: {
      zh: "1951 · 巴黎瓦爾德格拉斯醫院 · 亨利·拉博里特",
      en: "1951 · Val-de-Grâce Hospital, Paris · Henri Laborit"
    },
    query: "Henri Laborit chlorpromazine 1951 RP-4560 surgical shock euphoric quietude psychiatry"
  },
  {
    id: "valproate-solvent-accident",
    year: "1962",
    tag: "medicine",
    title: {
      zh: "所有實驗藥都有效，真正抗癲癇的竟是裝藥溶劑",
      en: "Every Test Drug Worked Because of the Solvent"
    },
    story: {
      zh: "法國研究員埃馬爾篩選一系列難溶於水的化合物以尋找抗癲癇藥，結果所有藥物在動物身上都出現同樣的防抽搐效果。檢查對照組後才發現，真正起作用的是拿來溶解藥物、被當成惰性液體的丙戊酸。",
      en: "Testing water-insoluble compounds for anticonvulsant activity in Lyon in 1962, Pierre Eymard saw every sample prevent seizures in rats. Controls revealed the real hero was the supposedly inert organic solvent itself: valproic acid."
    },
    source: {
      zh: "1962 · 法國里昂大學 · 皮埃爾·埃馬爾",
      en: "1962 · University of Lyon · Pierre Eymard"
    },
    query: "Pierre Eymard sodium valproate 1962 1963 Lyon solvent anticonvulsant khellin"
  },
  {
    id: "disulfiram-cocktail-test",
    year: "1947",
    tag: "medicine",
    title: {
      zh: "自願試吃驅蟲藥後參加派對，兩杯酒讓研究員大吐一場",
      en: "A Worm-Drug Self-Test Ruined Two Scientists' Cocktails"
    },
    story: {
      zh: "丹麥藥理學家雅各布森與哈爾德拿自己測試橡膠工業化學物雙硫侖的驅蟲效果，幾天後在聚會上飲酒卻瞬間臉紅嘔吐、心跳狂飆。他們把這場狼狽反應轉化成戒酒嫌惡療法 Antabuse。",
      en: "Danish researchers Erik Jacobsen and Jens Hald tested disulfiram on themselves as a possible parasite cure in 1947. After drinks at a party made them violently sick and flushed, they pivoted the rubber-industry chemical into the alcoholism drug Antabuse."
    },
    source: {
      zh: "1947 · 丹麥哥本哈根 · 埃里克·雅各布森／延斯·哈爾德",
      en: "1947 · Copenhagen, Denmark · Erik Jacobsen / Jens Hald"
    },
    query: "Erik Jacobsen Jens Hald disulfiram Antabuse 1947 alcohol cocktail Denmark"
  },
  {
    id: "streptomycin-chicken-throat",
    year: "1943",
    tag: "medicine",
    title: {
      zh: "病雞喉嚨拭子與堆肥土壤，帶來結核病首道解藥",
      en: "A Sick Chicken's Throat Yielded the First TB Antibiotic"
    },
    story: {
      zh: "盤尼西林對結核桿菌無效。1943 年博士生沙茨在紐澤西州羅格斯大學瓦克斯曼實驗室裡，從重施肥農土與一隻病雞喉嚨拭子分離出灰色鏈黴菌，純化出首款能擊敗肺結核的抗生素鏈黴素。",
      en: "Penicillin could not touch tuberculosis. Working in Selman Waksman’s basement lab at Rutgers in 1943, graduate student Albert Schatz isolated Streptomyces griseus from manured soil and a sick chicken’s throat swab, uncovering streptomycin."
    },
    source: {
      zh: "1943 · 美國紐澤西州羅格斯大學 · 阿爾伯特·沙茨／塞爾曼·瓦克斯曼",
      en: "1943 · Rutgers University, New Jersey · Albert Schatz / Selman Waksman"
    },
    query: "Albert Schatz Selman Waksman streptomycin 1943 sick chicken throat Streptomyces griseus"
  },
  {
    id: "diphtheria-antitoxin-serum",
    year: "1890",
    tag: "medicine",
    title: {
      zh: "抽出免疫動物的血清，跨體中和致命白喉毒素",
      en: "Cell-Free Serum Transferred Immunity Against Diphtheria"
    },
    story: {
      zh: "1890 年貝林與北里柴三郎在柏林發現，將感染白喉或破傷風後康復動物的無細胞血清注射進健康動物體內，竟能直接中和致命細菌毒素，開啟抗毒素療法與體液免疫學時代。",
      en: "In 1890 in Berlin, Emil von Behring and Kitasato Shibasaburō showed cell-free serum from animals immunized against diphtheria or tetanus neutralized deadly toxins in new hosts—launching passive serum therapy and humoral immunology."
    },
    source: {
      zh: "1890 · 柏林衛生研究所 · 埃米爾·貝林／北里柴三郎",
      en: "1890 · Hygiene Institute, Berlin · Emil von Behring / Kitasato Shibasaburō"
    },
    query: "Emil von Behring Kitasato Shibasaburo 1890 diphtheria tetanus antitoxin serum"
  },
  {
    id: "mrna-pseudouridine-switch",
    year: "2005",
    tag: "medicine",
    title: {
      zh: "替換一個核糖鹼基，關掉合成 mRNA 的免疫警報",
      en: "Swapping One RNA Base Silenced the Immune Alarm"
    },
    story: {
      zh: "體外合成 mRNA 注入體內常引發劇烈發炎並迅速降解。卡里科與魏斯曼比對不同 RNA 後於 2005 年發現，將尿苷替換為假尿苷即可騙過類鐸受體警報，奠定 mRNA 疫苗關鍵技術基石。",
      en: "Synthetic mRNA triggered fierce inflammation that killed its clinical promise. Comparing cellular RNAs in 2005, Katalin Karikó and Drew Weissman found replacing uridine with pseudouridine muted Toll-like receptor alarms, unlocking mRNA vaccines."
    },
    source: {
      zh: "2005 · 美國賓夕法尼亞大學 · 卡塔林·卡里科／德魯·魏斯曼",
      en: "2005 · University of Pennsylvania · Katalin Karikó / Drew Weissman"
    },
    query: "Katalin Kariko Drew Weissman 2005 pseudouridine mRNA Toll-like receptor Immunity"
  },
  {
    id: "iproniazid-dancing-tb",
    year: "1951",
    tag: "medicine",
    title: {
      zh: "肺結核重症病房裡，受試者卻突然在走道上跳起舞",
      en: "Tuberculosis Patients Started Dancing in the Wards"
    },
    story: {
      zh: "1951 年史泰登島海景醫院測試抗結核新藥異丙菸肼時，原本臥床枯槁的患者竟食慾大開、精神亢奮，甚至被拍到在病房跳舞。雖然該藥傷肝退出抗結核舞台，卻催生史上首款單胺氧化酶抑制劑抗憂鬱藥。",
      en: "Patients dying of tuberculosis at Sea View Hospital were given experimental iproniazid in 1951—and stunned staff by singing and dancing in the wards. Though toxic for TB, the side effect launched the first MAOI antidepressant."
    },
    source: {
      zh: "1951 · 紐約史泰登島海景醫院 · 愛德華·羅比策克／歐文·塞利科夫",
      en: "1951 · Sea View Hospital, Staten Island · Edward Robitzek / Irving Selikoff"
    },
    query: "iproniazid Sea View Hospital 1951 dancing tuberculosis patients first antidepressant MAOI"
  },
  {
    id: "azt-shelved-cancer-drug",
    year: "1985",
    tag: "medicine",
    title: {
      zh: "在藥櫃吃灰二十年的失敗抗癌藥，成為對抗愛滋首戰",
      en: "A Failed Cancer Drug Pulled From Storage to Fight HIV"
    },
    story: {
      zh: "霍維茨於 1964 年合成 AZT 企圖餓死癌細胞，卻在小鼠白血病試驗失敗而被擱置。二十一年後滿屋裕明與布羅德於 1985 年重測這批舊化合物，發現它能攔截 HIV 反轉錄酶，成為首款獲准抗愛滋藥。",
      en: "Synthesized in 1964 as a cancer drug, AZT failed animal tests and sat shelved for two decades. In 1985, Hiroaki Mitsuya and Samuel Broder pulled it from screening libraries and proved it blocked HIV replication."
    },
    source: {
      zh: "1985 · 美國國家癌症研究所 · 滿屋裕明／山繆·布羅德／傑羅姆·霍維茨",
      en: "1985 · National Cancer Institute · Hiroaki Mitsuya / Samuel Broder / Jerome Horwitz"
    },
    query: "AZT zidovudine 1985 Hiroaki Mitsuya Samuel Broder Jerome Horwitz 1964 cancer HIV"
  },
  {
    id: "tamoxifen-failed-contraceptive",
    year: "1962",
    tag: "medicine",
    title: {
      zh: "原本要做避孕藥卻反促排卵，險遭銷毀後拯救乳癌病患",
      en: "A Failed Contraceptive Reborn as a Breast Cancer Pillar"
    },
    story: {
      zh: "1962 年英國 ICI 團隊合成 ICI 46,474 作為事後避孕藥，在老鼠身上避孕成功，進入人體卻反而刺激排卵。差點遭公司喊卡之際，研究者轉向測試雌激素受體陽性乳癌，意外成就數十年的標準療法。",
      en: "ICI chemists synthesized ICI 46,474 in 1962 as a morning-after contraceptive. It prevented pregnancy in rats yet stimulated ovulation in women; nearly scrapped, it pivoted to blocking estrogen receptors and became tamoxifen for breast cancer."
    },
    source: {
      zh: "1962 · 英國奧爾德利帕克 ICI 實驗室 · 亞瑟·沃波爾／多拉·理查森",
      en: "1962 · ICI Alderley Park, UK · Arthur Walpole / Dora Richardson"
    },
    query: "tamoxifen ICI 46474 1962 Arthur Walpole Dora Richardson failed contraceptive breast cancer"
  },
  {
    id: "mustard-gas-lymphoma",
    year: "1942",
    tag: "medicine",
    title: {
      zh: "化武毒氣解剖線索，在最高機密病歷寫下「物質 X」",
      en: "Chemical Warfare Autopsies Sparked the First Chemotherapy"
    },
    story: {
      zh: "一戰芥子氣受害者解剖顯示骨髓與淋巴細胞大幅萎縮。1942 年 8 月耶魯藥理學家古德曼與吉爾曼秘密以氮芥替淋巴癌末期患者「J.D.」注射，病歷只寫「物質 X」，腫瘤短暫消融，開啟現代化學治療。",
      en: "WWI autopsies showed mustard gas wiped out white blood cells. In August 1942, Yale’s Louis Goodman and Alfred Gilman secretly gave nitrogen mustard—logged only as “Substance X”—to lymphoma patient J.D., launching modern chemotherapy."
    },
    source: {
      zh: "1942 · 美國耶魯紐黑文醫院 · 路易斯·古德曼／阿爾弗雷德·吉爾曼",
      en: "1942 · Yale-New Haven Hospital · Louis Goodman / Alfred Gilman"
    },
    query: "nitrogen mustard 1942 August patient JD Yale Goodman Gilman Substance X chemotherapy"
  },
  {
    id: "nitroglycerin-dynamite-headache",
    year: "1879",
    tag: "medicine",
    title: {
      zh: "炸藥工廠的「週一頭痛」，指引出心絞痛舌下救命藥",
      en: "Dynamite Workers' Monday Headaches Guided Angina Relief"
    },
    story: {
      zh: "硝酸甘油工廠工人週一開工總劇烈頭痛、週末卻好轉，顯示該化學物具強大血管擴張作用。1879 年倫敦醫師穆雷爾親自嘗試極微稀釋液後證實，舌下含服硝酸甘油能迅速緩解致命心絞痛發作。",
      en: "Workers handling nitroglycerin suffered throbbing “Monday headaches” that faded over weekends, exposing its vasodilating power. In 1879, London physician William Murrell diluted tiny doses and proved they quickly relieved severe angina pain."
    },
    source: {
      zh: "1879 · 英國倫敦西敏醫院 · 威廉·穆雷爾",
      en: "1879 · Westminster Hospital, London · William Murrell"
    },
    query: "William Murrell nitroglycerin 1879 angina Lancet dynamite Monday headache"
  },
  {
    id: "propranolol-hemangioma",
    year: "2008",
    tag: "medicine",
    title: {
      zh: "替嬰兒控制心律失常，臉上巨大血管瘤竟一夜褪去",
      en: "A Heart Beta-Blocker Melted Away an Infant's Birthmark"
    },
    story: {
      zh: "2008 年波爾多兒童醫院醫師萊歐特-拉布雷茲替一名患嚴重血管瘤的嬰兒開立 β 阻斷劑普萘洛爾治療類固醇引發的心臟病變，隔天驚見原本紅腫隆起的血管瘤快速軟化褪色，改寫全球小兒血管瘤一線療法。",
      en: "In Bordeaux in 2008, dermatologist Christine Léauté-Labrèze gave an infant propranolol for a steroid-induced heart issue. Overnight, the baby’s massive facial hemangioma began softening and fading, instantly transforming first-line pediatric care."
    },
    source: {
      zh: "2008 · 法國波爾多兒童醫院 · 克莉絲汀·萊歐特-拉布雷茲",
      en: "2008 · Children's Hospital of Bordeaux · Christine Léauté-Labrèze"
    },
    query: "Christine Leaute-Labreze 2008 propranolol infantile hemangioma Bordeaux NEJM"
  },
  {
    id: "rapamycin-home-freezer",
    year: "1982",
    tag: "medicine",
    title: {
      zh: "藥廠下令銷毀樣本，研究員偷藏進自家冷凍庫",
      en: "A Chemist Hid Doomed Easter Island Soil Vials in His Freezer"
    },
    story: {
      zh: "1964 年復活節島土樣分離出的雷帕黴素具抗黴與免疫抑制力，卻在 1982 年遭艾耶斯特藥廠關閉實驗室並勒令銷毀。塞赫加爾不甘心，偷偷將菌株帶回家冷凍保存，多年後才得以問世成為移植與老化研究重鎮。",
      en: "Isolated from 1964 Easter Island soil, rapamycin looked doomed when Ayerst shut down its Montreal lab in 1982 and ordered everything destroyed. Suren Sehgal quietly smuggled vials into his home freezer, saving a landmark transplant and biology drug."
    },
    source: {
      zh: "1982 · 加拿大蒙特婁艾耶斯特實驗室 · 蘇倫·塞赫加爾",
      en: "1982 · Ayerst Laboratories, Montreal · Suren Sehgal"
    },
    query: "Suren Sehgal rapamycin 1982 home freezer Easter Island Ayerst sirolimus"
  },
  {
    id: "metformin-french-lilac",
    year: "1957",
    tag: "medicine",
    title: {
      zh: "中世紀草藥法國丁香的後代，被冷落數十年才成糖尿病首選",
      en: "A Medieval Herb's Cousin Waited Decades to Treat Diabetes"
    },
    story: {
      zh: "衍生自山羊豆（法國丁香）的二甲雙胍，1957 年由法國醫師斯特恩命名為「噬糖劑」發表臨床報告，卻長年遭同類藥苯乙雙胍壓制；直到後者因乳酸中毒退市，二甲雙胍才重返成為全球第二型糖尿病一線用藥。",
      en: "Derived from medieval goat’s rue (French lilac), metformin was clinically launched by Jean Sterne in 1957 as “Glucophage.” Overshadowed for decades by toxic phenformin, it eventually re-emerged as the world’s first-line type 2 diabetes pill."
    },
    source: {
      zh: "1957 · 法國巴黎 · 尚·斯特恩",
      en: "1957 · Paris, France · Jean Sterne"
    },
    query: "Jean Sterne metformin 1957 Glucophage Galega officinalis French lilac diabetes"
  },
  {
    id: "digitalis-foxglove-dropsy",
    year: "1775",
    tag: "medicine",
    title: {
      zh: "從民間草藥老婦的二十味配方裡，單獨揪出毛地黃",
      en: "Isolating Foxglove From a Folk Healer's Twenty-Herb Tea"
    },
    story: {
      zh: "英國醫師威瑟靈見一名醫師束手無策的水腫患者喝下鄉間草藥婦的秘密茶湯後竟奇蹟消腫。1775 年他買下並逐一比對二十多種草藥，認定紫花毛地黃才是強心消水腫主效，奠定洋地黃臨床定量基礎。",
      en: "When a Shropshire healer’s secret tea cured a dropsy patient doctors had written off, William Withering investigated the 20-herb brew in 1775. He pinpointed purple foxglove as the active agent, establishing careful clinical dosing of digitalis."
    },
    source: {
      zh: "1775 · 英國伯明罕與什羅普郡 · 威廉·威瑟靈",
      en: "1775 · Birmingham & Shropshire, UK · William Withering"
    },
    query: "William Withering 1775 digitalis foxglove dropsy Shropshire herbalist 1785"
  },
  {
    id: "morphine-opium-alkaloid",
    year: "1804",
    tag: "medicine",
    title: {
      zh: "21 歲藥房學徒在實驗桌旁，從鴉片分離人類首種生物鹼",
      en: "A Young Apothecary Isolated Plant Chemistry's First Alkaloid"
    },
    story: {
      zh: "生鴉片藥效飄忽常致誤殺。1804 年德國藥房學徒瑟圖納獨力萃取出白色結晶，並親身與三名青年服試確認強效鎮痛催眠作用，他以夢神命名「嗎啡」，首度證明植物藥效來自單一純化化學分子。",
      en: "Raw opium’s wildly shifting potency made dosing deadly. In 1804, 21-year-old apprentice Friedrich Sertürner crystallized its active ingredient—testing it on himself and three friends—and isolated morphine, the first pure plant alkaloid."
    },
    source: {
      zh: "1804 · 德國帕德博恩藥房 · 弗里德里希·瑟圖納",
      en: "1804 · Paderborn apothecary, Germany · Friedrich Sertürner"
    },
    query: "Friedrich Serturner 1804 morphine Paderborn opium first alkaloid"
  },
  {
    id: "salvarsan-compound-606",
    year: "1909",
    tag: "medicine",
    title: {
      zh: "被舊助手判了死刑的 606 號試管，重測後擊敗梅毒",
      en: "Discarded Compound 606 Returned to Cure Syphilis"
    },
    story: {
      zh: "艾爾利希實驗室原先淘汰第 606 號砷化物，認定它毫無殺菌效果。1909 年日本細菌學家秦佐八郎加入後堅持從頭複驗梅毒家兔模型，讓 606 號重見天日，化身為史上首枚靶向化學治療藥「灑爾佛散」。",
      en: "Compound 606 was originally shelved as ineffective in Paul Ehrlich’s Frankfurt lab. In 1909, newcomer Sahachiro Hata methodically re-tested it on syphilis-infected rabbits—resurrecting Salvarsan, the first targeted antimicrobial drug."
    },
    source: {
      zh: "1909 · 德國法蘭克福 · 保羅·艾爾利希／秦佐八郎",
      en: "1909 · Frankfurt, Germany · Paul Ehrlich / Sahachiro Hata"
    },
    query: "Paul Ehrlich Sahachiro Hata Salvarsan 1909 compound 606 syphilis magic bullet"
  },
  {
    id: "prontosil-red-dye",
    year: "1932",
    tag: "medicine",
    title: {
      zh: "試管裡毫無殺菌力的紅染料，卻在活體裡救回女兒",
      en: "A Red Dye Useless in Dishes Saved a Scientist's Daughter"
    },
    story: {
      zh: "拜耳病理學家多馬克發現偶氮紅染料百浪多息在培養皿殺不死細菌，注射進感染鏈球菌的活小鼠體內卻奇蹟保命——原來它需經人體代謝才釋放磺胺。1935 年他用這瓶紅藥水救下染上敗血症的女兒。",
      en: "Bayer’s Gerhard Domagk noticed red dye Prontosil failed in petri dishes yet cured deadly strep infections in live mice in 1932, because the body cleaved it into active sulfanilamide. In 1935, it saved his own dying daughter Hildegard."
    },
    source: {
      zh: "1932 · 德國烏帕塔拜耳實驗室 · 格哈德·多馬克",
      en: "1932 · Bayer, Wuppertal · Gerhard Domagk"
    },
    query: "Gerhard Domagk Prontosil 1932 sulfonamide red dye daughter Hildegard 1935"
  },
  {
    id: "phenobarbital-seizure-sleep",
    year: "1912",
    tag: "medicine",
    title: {
      zh: "只是想讓躁動癲癇病患安靜入睡，竟意外停住日間發作",
      en: "A Sleeping Pill Given for Quiet Nights Stopped Daytime Seizures"
    },
    story: {
      zh: "1912 年德國年輕醫師豪普特曼被夜間發作撞床聲困擾，便替病房癲癇患者開立新問世的助眠藥苯巴比妥。他驚訝發現這群患者不只一夜好眠，白天的痙攣發作次數與強度也大幅減少。",
      en: "Annoyed by nighttime seizures rattling beds in his Freiburg ward in 1912, resident Alfred Hauptmann handed out the new sedative phenobarbital. Unexpectedly, patients’ daytime epileptic attacks plummeted, launching modern anticonvulsant therapy."
    },
    source: {
      zh: "1912 · 德國弗萊堡大學醫院 · 阿爾弗雷德·豪普特曼",
      en: "1912 · University of Freiburg clinic · Alfred Hauptmann"
    },
    query: "Alfred Hauptmann phenobarbital 1912 Freiburg epilepsy sedative anticonvulsant"
  },
  {
    id: "imipramine-depression-flip",
    year: "1957",
    tag: "medicine",
    title: {
      zh: "原本仿製抗精神病藥卻失敗，反而治好了重度憂鬱",
      en: "A Failed Schizophrenia Drug Lifted Severe Depression"
    },
    story: {
      zh: "瑞士醫師庫恩於 1957 年測試蓋基藥廠的 G22355 化合物，原本期待它能像氯丙嗪壓制思覺失調症躁動，不料患者妄想反而惡化；但同一藥物用在重度憂鬱患者身上卻展現驚人復原力，催生三環類抗憂鬱藥。",
      en: "Swiss psychiatrist Roland Kuhn tested Geigy’s G22355 in 1957 hoping for another chlorpromazine. It worsened agitation in schizophrenia yet dramatically lifted profound melancholic depression, introducing imipramine and tricyclic antidepressants."
    },
    source: {
      zh: "1957 · 瑞士明斯特林根精神病院 · 羅蘭·庫恩",
      en: "1957 · Münsterlingen asylum, Switzerland · Roland Kuhn"
    },
    query: "Roland Kuhn imipramine 1957 Geigy G22355 depression tricyclic antidepressant"
  },
  {
    id: "clonidine-secretary-sleep",
    year: "1962",
    tag: "medicine",
    title: {
      zh: "測試通鼻滴劑的秘書，竟一口氣沉睡二十四小時",
      en: "Nasal-Drop Testing Put a Lab Secretary to Sleep for a Day"
    },
    story: {
      zh: "德國百靈佳殷格翰化學家施特勒於 1962 年合成打算作通鼻噴劑的新分子。據醫史記載，感冒的秘書試用濃縮滴劑後竟陷入長達 24 小時深睡且血壓與心跳驟降，催生出強效降血壓與鎮靜藥可樂定。",
      en: "At Boehringer Ingelheim around 1962, Helmut Stähle synthesized a candidate nasal decongestant. Tested for a cold, a company secretary promptly fell into a 24-hour sleep with plummeting blood pressure and pulse—pivoting clonidine into hypertension medicine."
    },
    source: {
      zh: "1962 · 德國百靈佳殷格翰 · 赫爾穆特·施特勒",
      en: "1962 · Boehringer Ingelheim, Germany · Helmut Stähle"
    },
    query: "Helmut Stahle clonidine 1962 nasal decongestant secretary blood pressure Boehringer Ingelheim"
  },
  {
    id: "finasteride-guevedoces",
    year: "1974",
    tag: "medicine",
    title: {
      zh: "多明尼加村莊的青春期變身現象，啟發攝護腺與禿頭用藥",
      en: "A Rural Dominican Trait Inspired Finasteride"
    },
    story: {
      zh: "1974 年內分泌學家英佩拉托-麥金莉研究多明尼加部分出生像女童、青春期卻長出男性特徵的「12 歲長蛋」兒童，發現他們缺乏 5α-還原酶，終生攝護腺極小且不禿頭，直接促成非那雄胺研發。",
      en: "Studying Dominican children born appearing female who masculinized at puberty in 1974, Julianne Imperato-McGinley uncovered 5-alpha-reductase deficiency. Noting those adults kept tiny prostates and full hairlines led Merck to create finasteride."
    },
    source: {
      zh: "1974 · 多明尼加拉斯薩利納斯 · 茱莉安·英佩拉托-麥金莉 · 《科學》",
      en: "1974 · Las Salinas, Dominican Republic · Julianne Imperato-McGinley · Science"
    },
    query: "Julianne Imperato-McGinley 1974 guevedoces Dominican Republic finasteride Science"
  },
  {
    id: "glp1-gila-monster-venom",
    year: "1992",
    tag: "medicine",
    title: {
      zh: "一年只吃幾頓飯的毒蜥蜴口水，掀開 GLP-1 減重藥序幕",
      en: "Gila Monster Venom Unlocked Long-Acting GLP-1 Drugs"
    },
    story: {
      zh: "美國退伍軍人醫院醫師約翰·恩格分析美洲毒蜥的毒液，於 1992 年分離出類似人體 GLP-1 卻不易分解的腸泌素分子 Exendin-4。這個能維持數小時效力的毒蜥勝肽，開啟艾塞那肽與現代 GLP-1 降糖減重療法。",
      en: "Screening venom from the desert Gila monster in 1992, VA endocrinologist John Eng isolated exendin-4—a hormone mimic far longer-lasting than human GLP-1. That lizard saliva molecule helped spark modern GLP-1 diabetes and weight-loss drugs."
    },
    source: {
      zh: "1992 · 紐約布朗克斯退伍軍人醫學中心 · 約翰·恩格",
      en: "1992 · Bronx VA Medical Center, New York · John Eng"
    },
    query: "John Eng 1992 Gila monster exendin-4 GLP-1 diabetes Bronx VA"
  },
  {
    id: "ketamine-dissociative-anesthesia",
    year: "1964",
    tag: "medicine",
    title: {
      zh: "想改良烈性致幻麻醉劑，卻造出不會壓制呼吸的「解離術」",
      en: "Taming PCP Produced Anesthesia That Spared Breathing"
    },
    story: {
      zh: "派克戴維斯藥廠為取代副作用過強的 PCP 合成 CI-581（氯胺酮）。1964 年多米諾首度進行人體試驗時，受試者彷彿與身體脫鉤卻仍自主呼吸穩定，誕生越戰戰場與急診常用的解離型麻醉藥。",
      en: "Synthesized to replace harsh anesthetic PCP, CI-581 (ketamine) entered its first human tests under Edward Domino in 1964. Patients felt detached from their bodies yet kept breathing on their own—coining “dissociative anesthesia.”"
    },
    source: {
      zh: "1964 · 美國密西根州傑克遜監獄臨床試驗 · 愛德華·多米諾／卡爾文·史蒂文斯",
      en: "1964 · Michigan clinical trial · Edward Domino / Calvin Stevens"
    },
    query: "Edward Domino ketamine CI-581 1964 Calvin Stevens dissociative anesthesia"
  },
  {
    id: "librium-bench-cleanup",
    year: "1957",
    tag: "medicine",
    title: {
      zh: "春季大掃除翻出的廢棄藥瓶，催生第一代鎮靜劑利眠寧",
      en: "A Lab Spring Cleanup Rescued the First Benzodiazepine"
    },
    story: {
      zh: "1957 年羅氏藥廠清理凌亂實驗桌時，助理里德建議把兩年前擱置未測的舊結晶 Ro 5-0690 送驗。沒料到這批化合物竟具強力抗焦慮效果，事後才發現它重排成了全新苯二氮平類結構，成為首款明星藥 Librium。",
      en: "During a 1957 lab cleanup at Hoffmann-La Roche, assistant Earl Reeder urged Leo Sternbach to send one forgotten vial—Ro 5-0690, shelved since 1955—for testing. It showed striking calming effects and revealed a new class: Librium, the first benzodiazepine."
    },
    source: {
      zh: "1957 · 美國紐澤西州羅氏藥廠 · 利奧·斯特恩巴赫／厄爾·里德",
      en: "1957 · Hoffmann-La Roche, Nutley · Leo Sternbach / Earl Reeder"
    },
    query: "Leo Sternbach Earl Reeder 1957 Librium Ro 5-0690 Roche benzodiazepine cleanup"
  },
  {
    id: "allopurinol-uric-acid",
    year: "1956",
    tag: "medicine",
    title: {
      zh: "原本只打算當抗癌藥的「護衛」，卻意外壓低了痛風尿酸",
      en: "A Decoy Meant to Shield a Cancer Drug Cured Gout"
    },
    story: {
      zh: "艾莉昂與希欽斯設計別嘌呤醇的初衷，是阻止酵素過快分解白血病藥物 6-MP；然而試驗中同時觀察到動物與患者的血中尿酸大幅驟降。這個「護衛」副反應就此扶正，成為數十年治療痛風的基石藥物。",
      en: "Gertrude Elion and George Hitchings designed allopurinol simply as a decoy to stop enzymes from degrading leukemia drug 6-MP. Testing revealed it slashed serum uric acid levels, turning a sidekick compound into the mainstay gout treatment."
    },
    source: {
      zh: "1956 · 美國威康實驗室 · 格特魯德·艾莉昂／喬治·希欽斯",
      en: "1956 · Burroughs Wellcome, Tuckahoe · Gertrude Elion / George Hitchings"
    },
    query: "Gertrude Elion George Hitchings allopurinol 1956 6-MP xanthine oxidase gout"
  },
  {
    id: "methotrexate-folate-paradox",
    year: "1947",
    tag: "medicine",
    title: {
      zh: "補葉酸竟讓白血病惡化，逆向思維換來首次緩解",
      en: "Folic Acid Sped Up Leukemia—So Blocking It Pushed Back"
    },
    story: {
      zh: "波士頓病理學家法伯給白血病童注射葉酸原盼改善貧血，卻驚見骨髓癌細胞瘋狂加速。他逆轉方向，委託蘇巴羅合成「葉酸拮抗劑」胺基蝶呤與甲氨蝶呤，於 1947 年年底達成小兒白血病史上首次暫時緩解。",
      en: "Sidney Farber tried giving folic acid to leukemic children in 1947 and was alarmed to watch the cancer accelerate. Reversing course, he tested folate antagonists supplied by Yellapragada Subbarow—achieving the first temporary remissions in childhood leukemia."
    },
    source: {
      zh: "1947 · 波士頓兒童醫院 · 西德尼·法伯／耶拉普拉加達·蘇巴羅",
      en: "1947 · Children's Hospital Boston · Sidney Farber / Yellapragada Subbarow"
    },
    query: "Sidney Farber 1947 Yellapragada Subbarow aminopterin methotrexate folic acid leukemia"
  },
  {
    id: "amantadine-parkinson-flu",
    year: "1968",
    tag: "medicine",
    title: {
      zh: "吃流感藥防病毒，竟讓帕金森氏症僵硬大幅緩解",
      en: "An Antiviral Flu Pill Unfroze a Parkinson's Patient"
    },
    story: {
      zh: "1968 年一名 58 歲帕金森氏症女患者為預防 A 型流感服用金剛烷胺，未料原本僵硬遲緩的動作竟明顯鬆開；停藥後症狀又迅速回復。施瓦布與英格蘭隨即展開試驗並於 1969 年發表在《美國醫學會雜誌》。",
      en: "In 1968, a 58-year-old woman with Parkinson’s took amantadine to ward off the flu and noticed her rigidity and tremor remarkably eased—returning once she stopped. Robert Schwab and A.C. England confirmed the lead in JAMA in 1969."
    },
    source: {
      zh: "1968 · 美國麻省總醫院 · 羅伯特·施瓦布／A.C. 英格蘭 · JAMA (1969)",
      en: "1968 · Massachusetts General Hospital · Robert Schwab / A.C. England · JAMA (1969)"
    },
    query: "amantadine Parkinson 1968 1969 Robert Schwab England JAMA 58 year old woman flu"
  },
  {
    id: "pasteur-chicken-cholera-vacation",
    year: "1879",
    tag: "medicine",
    title: {
      zh: "度假前忘記打針的雞霍亂菌液，意外變成減毒疫苗",
      en: "A Forgotten Holiday Culture Created the First Lab Vaccine"
    },
    story: {
      zh: "1879 年夏季巴斯德吩咐助理商貝蘭為雞隻接種雞霍亂菌，助理卻忘記並拖到度假返程後才打。老化削弱的菌液沒殺死雞隻，反而讓牠們日後面對致命活菌仍安然無恙，開啟人工減毒疫苗設計法則。",
      en: "Ordered to inject chickens with fowl cholera before Pasteur’s 1879 summer break, Charles Chamberland forgot until weeks later. The weakened old culture spared the birds and shielded them against a lethal fresh dose—launching lab-made attenuated vaccines."
    },
    source: {
      zh: "1879 · 巴黎高等師範學院 · 路易·巴斯德／查爾斯·商貝蘭",
      en: "1879 · École Normale Supérieure, Paris · Louis Pasteur / Charles Chamberland"
    },
    query: "Louis Pasteur Charles Chamberland 1879 chicken cholera vacation attenuated vaccine"
  },
  {
    id: "pasteur-rabies-joseph-meister",
    year: "1885",
    tag: "medicine",
    title: {
      zh: "曬乾的兔脊髓遞增注射，救下被瘋狗咬十四口的九歲男孩",
      en: "Dried Rabbit Spinal Cords Saved a Boy Bitten 14 Times"
    },
    story: {
      zh: "巴斯德團隊將感染狂犬病的兔脊髓逐日風乾減毒。1885 年 7 月，身受十四處咬傷的九歲男孩梅斯特被送抵巴黎；沒有醫師執照的巴斯德決定冒險由弱至強注射十三針，男孩奇蹟存活，見證人類狂犬病疫苗誕生。",
      en: "Pasteur attenuated rabies by gradually drying infected rabbit spinal cords. In July 1885, 9-year-old Joseph Meister arrived with 14 bites from a rabid dog; 13 escalating injections saved his life and launched post-exposure rabies vaccination."
    },
    source: {
      zh: "1885 · 巴黎烏爾姆街實驗室 · 路易·巴斯德／喬瑟夫·梅斯特",
      en: "1885 · Rue d'Ulm laboratory, Paris · Louis Pasteur / Joseph Meister"
    },
    query: "Louis Pasteur 1885 rabies vaccine Joseph Meister dried rabbit spinal cord"
  },
  {
    id: "polio-salk-killed-vaccine",
    year: "1955",
    tag: "medicine",
    title: {
      zh: "180 萬學童寫下史上最大試驗，索爾克放棄申請專利",
      en: "1.8 Million Children Proved a Killed Polio Vaccine—Patent-Free"
    },
    story: {
      zh: "面對多數專家主張「只有活疫苗有效」的壓力，索爾克堅持以福馬林去活性的小兒麻痺病毒製備疫苗。1955 年 4 月 12 日 180 萬名兒童雙盲試驗宣告成功，他當場反問記者：「難道你能替太陽申請專利？」",
      en: "Defying dogma that only live viruses conferred lasting immunity, Jonas Salk formulated a formalin-killed polio vaccine. On April 12, 1955, after a 1.8-million-child trial declared it safe and potent, Salk declined to patent it, asking: “Could you patent the sun?”"
    },
    source: {
      zh: "1955 · 美國匹茲堡大學與密西根大學評估中心 · 喬納斯·索爾克／湯瑪斯·法蘭西斯",
      en: "1955 · University of Pittsburgh / Michigan · Jonas Salk / Thomas Francis"
    },
    query: "Jonas Salk 1955 polio vaccine Francis Field Trial 1.8 million children patent sun"
  },
  {
    id: "polio-sabin-sugar-cube",
    year: "1959",
    tag: "medicine",
    title: {
      zh: "冷戰鐵幕兩端聯手，把口服疫苗滴上一方小方糖",
      en: "Cold War Rivals Tested Oral Polio Vaccine on Sugar Cubes"
    },
    story: {
      zh: "由於美國已普及索爾克針劑，阿爾伯特·沙賓難以在國內大規模驗證他的口服減毒活疫苗。1959 年他與蘇聯病毒學家丘馬科夫跨海合作，替超過一千萬名蘇聯兒童滴下糖塊疫苗，一舉推動全球腸道免疫消滅戰。",
      en: "With Salk’s shot already dominant in the US, Albert Sabin struggled to run giant trials for his oral attenuated vaccine. In 1959 he partnered with Soviet virologist Mikhail Chumakov to vaccinate over 10 million Soviet children—often dropped on sugar cubes."
    },
    source: {
      zh: "1959 · 美國辛辛那提與蘇聯莫斯科 · 阿爾伯特·沙賓／米哈伊爾·丘馬科夫",
      en: "1959 · Cincinnati & Moscow · Albert Sabin / Mikhail Chumakov"
    },
    query: "Albert Sabin Mikhail Chumakov 1959 oral polio vaccine sugar cube Soviet children"
  },
  {
    id: "monoclonal-antibodies-milstein",
    year: "1975",
    tag: "medicine",
    title: {
      zh: "把短命抗體細胞與不死癌細胞融合，英國機構卻拒絕申請專利",
      en: "Hybrid Cells Yielded Unlimited Antibodies—and Went Unpatented"
    },
    story: {
      zh: "1975 年科勒與米爾斯坦在劍橋將能製造單一抗體的 B 細胞與可無限分裂的骨髓瘤細胞融合，誕生「雜交瘤」單株抗體技術。英國國家研究開發公司當時評估缺乏商業價值而放棄專利，意外加速全球生技爆發。",
      en: "In 1975 in Cambridge, Georges Köhler and César Milstein fused short-lived antibody-making B cells with immortal myeloma cells to yield monoclonal antibodies. Britain’s NRDC declined to patent it, leaving a pillar of modern cancer and autoimmune medicine open."
    },
    source: {
      zh: "1975 · 英國劍橋醫學研究委員會分子生物學實驗室 · 喬治·科勒／塞薩爾·米爾斯坦",
      en: "1975 · MRC Laboratory of Molecular Biology, Cambridge · Georges Köhler / César Milstein"
    },
    query: "Kohler Milstein 1975 monoclonal antibodies hybridoma Nature NRDC patent Cambridge"
  },
  {
    id: "abo-blood-groups-landsteiner",
    year: "1900",
    tag: "medicine",
    title: {
      zh: "將同事與自己的血清交叉混合，解開千年輸血致命謎團",
      en: "Mixing Colleagues' Blood Revealed Why Transfusions Killed"
    },
    story: {
      zh: "過去輸血常因不明凝集反應致死。1900 年維也納醫師蘭德施泰納把自身與五位同事的紅血球和血清兩兩混合，觀察到固定相容與凝集規律，劃分出 A、B、O 三型（1902 年補上 AB 型），讓安全輸血成為可能。",
      en: "Random blood transfusions had killed patients for centuries. In 1900, Karl Landsteiner cross-mixed red cells and serum from himself and five Vienna colleagues, spotting distinct clumping patterns that defined the ABO blood group system."
    },
    source: {
      zh: "1900 · 奧地利維也納病理研究所 · 卡爾·蘭德施泰納",
      en: "1900 · Institute of Pathology, Vienna · Karl Landsteiner"
    },
    query: "Karl Landsteiner 1900 ABO blood groups Vienna colleagues transfusion clumping"
  },
  {
    id: "rh-factor-stillbirth-serum",
    year: "1939",
    tag: "medicine",
    title: {
      zh: "一名產下死胎婦女的異常抗體，與恆河猴實驗拼出 Rh 血型",
      en: "A Stillbirth Case and Rhesus Monkey Serum Solved Rh Disease"
    },
    story: {
      zh: "1939 年萊文與斯特森發現一名產下死胎後接受丈夫輸血竟休克的母親體內帶有未知抗體；幾乎同時，蘭德施泰納與維納利用恆河猴紅血球免疫兔子也發現相同反應。兩條線索合流揭開 Rh 血型與新生兒溶血謎題。",
      en: "In 1939, Philip Levine found unexplained blood clumping in a mother who suffered transfusion shock after delivering a stillborn baby. Together with Karl Landsteiner and Alexander Wiener’s rhesus monkey serum work, this unveiled the Rh factor."
    },
    source: {
      zh: "1939 · 美國紐約洛克菲勒研究所與紐澤西 · 菲利普·萊文／卡爾·蘭德施泰納／亞歷山大·維納",
      en: "1939 · Rockefeller Institute, New York · Philip Levine / Karl Landsteiner / Alexander Wiener"
    },
    query: "Philip Levine 1939 Karl Landsteiner Alexander Wiener Rh factor rhesus stillbirth"
  },
  {
    id: "wu-lien-teh-plague-mask",
    year: "1910",
    tag: "medicine",
    title: {
      zh: "哈爾濱肺鼠疫肆虐之際，層層紗布棉芯造出 N95 鼻祖",
      en: "A Gauze-and-Cotton Mask Fought the Manchurian Pneumonic Plague"
    },
    story: {
      zh: "1910 年東北肺鼠疫大爆發，多國專家原誤判僅靠跳蚤傳播。哈爾濱防疫負責人伍連德透過解剖證實飛沫人傳人，隨即改良多層紗布夾棉花並綁緊雙帶的「伍氏口罩」，壓制死亡率並催生現代防護口罩原型。",
      en: "When pneumonic plague swept Manchuria in 1910, many doctors assumed only fleas spread it. Wu Lien-teh proved airborne human transmission in Harbin and devised a layered cotton-and-gauze mask tied tightly to the face—an ancestor of the N95."
    },
    source: {
      zh: "1910 · 哈爾濱北滿防疫處 · 伍連德",
      en: "1910 · Harbin, Manchuria · Wu Lien-teh"
    },
    query: "Wu Lien-teh 1910 1911 Harbin Manchurian pneumonic plague mask N95"
  },
  {
    id: "malaria-mosquito-ross",
    year: "1897",
    tag: "medicine",
    title: {
      zh: "印度酷熱解剖數百隻蚊子，在斑翅按蚊胃壁看見瘧疾色素",
      en: "Pigmented Cysts Inside One Anopheles Stomach Cracked Malaria"
    },
    story: {
      zh: "在幾乎要放棄之際，英國軍醫羅納德·羅斯於 1897 年 8 月 20 日（「蚊子日」）解剖最後一批飽吸瘧疾患者血的斑翅按蚊，在胃壁組織裡發現帶有黑色素的圓形寄生體，首度證實蚊子傳播人類瘧疾。",
      en: "After years of futile dissections in Indian heat, Ronald Ross opened a dappled-wing Anopheles mosquito on August 20, 1897. Spotting pigmented malaria parasites lodged in its stomach wall cracked a riddle that had puzzled medicine for millennia."
    },
    source: {
      zh: "1897 · 印度塞康德拉巴德軍醫院 · 羅納德·羅斯",
      en: "1897 · Secunderabad, India · Ronald Ross"
    },
    query: "Ronald Ross August 20 1897 Mosquito Day Anopheles malaria Secunderabad"
  },
  {
    id: "yellow-fever-mosquito-reed",
    year: "1900",
    tag: "medicine",
    title: {
      zh: "志願者睡在沾滿吐血的舊床單旁無恙，咬一口蚊子卻發病",
      en: "Sleepless Nights in Soiled Sheets Cleared Clothing—Blaming Mosquitoes"
    },
    story: {
      zh: "承接古巴醫師芬萊 1881 年被嘲笑的假說，華特·里德團隊在 1900 年進行震撼人心的隔離實驗：睡在死者汙染被單中的志願者全員健康，而遭埃及斑蚊叮咬的組別（含犧牲的拉齊爾醫師）則確診黃熱病。",
      en: "Testing Carlos Finlay’s dismissed 1881 theory in Cuba, Walter Reed’s 1900 commission put volunteers in filthy bedding from yellow fever victims—none fell ill. Those bitten by Aedes aegypti mosquitoes, including colleague Jesse Lazear, caught the disease."
    },
    source: {
      zh: "1900 · 古巴哈瓦那拉齊爾營 · 華特·里德／卡洛斯·芬萊／傑西·拉齊爾",
      en: "1900 · Camp Lazear, Cuba · Walter Reed / Carlos Finlay / Jesse Lazear"
    },
    query: "Walter Reed 1900 yellow fever Cuba Jesse Lazear Carlos Finlay Aedes aegypti"
  },
  {
    id: "schistosoma-japonicum-katsurada",
    year: "1904",
    tag: "medicine",
    title: {
      zh: "解剖山梨縣流行區的病貓，揪出困擾百年的血吸蟲真兇",
      en: "A Cat Autopsy Exposed the Parasite Behind Katayama Fever"
    },
    story: {
      zh: "日本山梨縣甲府盆地長年流行令農民腹大如鼓的「地方病」。1904 年桂田富士郎聽聞當地貓隻也會發病，剖開兩隻病貓的門靜脈找到成蟲與蟲卵，完全吻合患者糞便，確認日本血吸蟲為禍首（後來更查出螺類中間宿主）。",
      en: "Farmers in Japan’s Kofu Basin suffered swollen abdomens for generations from a mystery illness. Hearing local cats got it too, Fujiro Katsurada autopsied infected cats in 1904 and discovered Schistosoma japonicum worms matching eggs found in human patients."
    },
    source: {
      zh: "1904 · 日本山梨縣甲府盆地與岡山醫學專門學校 · 桂田富士郎",
      en: "1904 · Kofu Basin & Okayama, Japan · Fujiro Katsurada"
    },
    query: "Fujiro Katsurada 1904 Schistosoma japonicum cat autopsy Kofu Basin Katayama"
  },
  {
    id: "gram-stain-lung-slides",
    year: "1884",
    tag: "medicine",
    title: {
      zh: "想讓肺炎球菌從肺組織顯影，乙醇一沖卻分出兩大細菌陣營",
      en: "Alcohol Rinsed One Lung Stain Away—Splitting Bacteria in Two"
    },
    story: {
      zh: "丹麥醫師革蘭 1884 年在柏林嘗試幫肺部切片染出清晰的肺炎細菌，以結晶紫與碘液著色後用乙醇脫色，卻意外發現有的細菌鎖住深紫、有的迅速褪成無色，成為沿用至今的革蘭氏陽性／陰性分類基石。",
      en: "Trying to highlight bacteria inside human lung tissue in Berlin in 1884, Hans Christian Gram stained slides with crystal violet and iodine before washing with ethanol. Some bacteria kept the purple dye while others washed clear—inventing the Gram stain."
    },
    source: {
      zh: "1884 · 德國柏林市立醫院 · 漢斯·克里斯蒂安·革蘭",
      en: "1884 · Berlin City Hospital · Hans Christian Gram"
    },
    query: "Hans Christian Gram 1884 Gram stain lung tissue crystal violet Berlin"
  },
  {
    id: "agar-fanny-hesse-kitchen",
    year: "1881",
    tag: "medicine",
    title: {
      zh: "廚房裡凝固布丁的洋菜，拯救了融化成泥湯的細菌培養基",
      en: "A Kitchen Pudding Thickener Replaced Melting Gelatin in Labs"
    },
    story: {
      zh: "早期培養細菌使用明膠，只要加熱到人體溫 37°C 就融化，還常被細菌吃光。1881 年科赫實驗室成員沃爾特·海斯的妻子范妮建議改用她做果凍布丁的印尼海藻洋菜（瓊脂），微生物學才得以穩定分離純菌種。",
      en: "Early bacterial cultures used gelatin, which melted at body temperature and got digested by microbes. In 1881, Fanny Hesse suggested her husband Walther—working in Robert Koch’s lab—try agar-agar from her kitchen pudding recipes, revolutionizing microbiology."
    },
    source: {
      zh: "1881 · 德國柏林衛生局科赫實驗室 · 范妮·海斯／沃爾特·海斯",
      en: "1881 · Koch laboratory, Berlin · Fanny Hesse / Walther Hesse"
    },
    query: "Fanny Hesse 1881 agar Robert Koch gelatin pudding microbiology"
  },
  {
    id: "tuberculosis-koch-stain",
    year: "1882",
    tag: "medicine",
    title: {
      zh: "失敗 271 次染色後，一瓶放久發鹼的藍染液揪出結核桿菌",
      en: "An Aged Alkaline Blue Stain Exposed the Hidden TB Bacillus"
    },
    story: {
      zh: "結核桿菌裹著蠟質外殼極難著色。科赫連試 271 次皆無果後，偶然發現靜置微鹼化（摻入氫氧化鉀）的亞甲藍加上對比色，終於在碎裂結核組織裡看見纖細藍色棒狀菌，揭穿奪去全球七分之一人命的真兇。",
      en: "Waxy tuberculosis bacteria repelled standard stains. After 271 failed attempts, Robert Koch added potassium hydroxide to alkaline methylene blue in 1882 and finally saw thin blue rods inside tubercles—identifying the killer behind one in seven deaths."
    },
    source: {
      zh: "1882 · 德國柏林生理學會演講 · 羅伯特·科赫",
      en: "1882 · Berlin Physiological Society · Robert Koch"
    },
    query: "Robert Koch 1882 Mycobacterium tuberculosis 271 staining methylene blue Berlin"
  },
  {
    id: "oral-rehydration-dhaka",
    year: "1968",
    tag: "medicine",
    title: {
      zh: "一撮鹽、一點糖與乾淨水，壓低霍亂致死率勝過高價點滴",
      en: "Salt, Sugar, and Water Slashed Cholera Mortality Without IVs"
    },
    story: {
      zh: "1968 年達卡研究確認即使霍亂引發劇烈腹瀉，腸道的「鈉—葡萄糖共轉運」仍能吸收水分；1971 年難民營欠缺點滴，馬哈拉納比斯大膽改發口服補液鹽水，把霍亂死亡率由約三成驟降至百分之四以下。",
      en: "Researchers in Dhaka showed in 1968 that sodium-glucose cotransport stayed intact even during severe cholera. When IV fluids ran out in a 1971 refugee camp, Dilip Mahalanabis handed out simple salt-sugar water, cutting fatality from ~30% to under 4%."
    },
    source: {
      zh: "1968 · 東巴基斯坦達卡與印度西孟加拉 · 羅伯特·菲利普斯／迪利普·馬哈拉納比斯",
      en: "1968 · Dhaka & West Bengal · Robert Phillips / Dilip Mahalanabis"
    },
    query: "oral rehydration therapy 1968 Dhaka cholera Dilip Mahalanabis 1971 Lancet"
  },
  {
    id: "soper-typhoid-mary",
    year: "1907",
    tag: "medicine",
    title: {
      zh: "健康卻走過七戶人家就冒出傷寒的廚娘，揭開無症狀帶原者",
      en: "A Healthy Cook Traced Seven Typhoid Outbreaks in New York"
    },
    story: {
      zh: "1907 年紐約衛生工程師索珀調查豪宅群聚傷寒，排除水源與牛奶後，將時間軸對準唯一共同點：剛離職的愛爾蘭裔廚娘瑪麗·馬龍。她自身毫無症狀卻持續排菌，迫使醫學正視「健康帶原者」的公衛難題。",
      en: "Investigating puzzling typhoid clusters in wealthy New York homes in 1907, sanitary engineer George Soper ruled out water and milk before linking every outbreak to one healthy cook, Mary Mallon—introducing the concept of the asymptomatic carrier."
    },
    source: {
      zh: "1907 · 美國紐約長島與衛生局 · 喬治·索珀／瑪麗·馬龍",
      en: "1907 · Long Island & New York City · George Soper / Mary Mallon"
    },
    query: "George Soper 1907 Typhoid Mary Mallon asymptomatic carrier New York"
  },
  {
    id: "yellow-fever-17d-theiler",
    year: "1937",
    tag: "medicine",
    title: {
      zh: "傳代到第 176 次的突變病毒株，寫下史上最安全活疫苗傳奇",
      en: "Passage 176 Mutated Into One of the Safest Vaccines Ever Made"
    },
    story: {
      zh: "南非病毒學家泰勒原本逐次將黃熱病毒在小鼠與雞胚組織培養，卻在前兩百多次傳代屢次失敗。直到編號 17D 的支系於第 176 次偶然突變，同時喪失致病力與嗜神經性，成為效力長達終身的經典疫苗。",
      en: "Working with monkey and chick-embryo tissue at the Rockefeller Foundation, Max Theiler watched line after line stay too dangerous. Around passage 176 in 1937, strain 17D randomly mutated—losing virulence while preserving near-lifelong yellow fever immunity."
    },
    source: {
      zh: "1937 · 紐約洛克菲勒基金會 · 馬克斯·泰勒",
      en: "1937 · Rockefeller Foundation, New York · Max Theiler"
    },
    query: "Max Theiler 1937 yellow fever 17D vaccine passage 176 Rockefeller Nobel"
  },
  {
    id: "anthrax-pouilly-le-fort",
    year: "1881",
    tag: "medicine",
    title: {
      zh: "巴黎郊外的公開農場豪賭：25 隻疫苗羊全活，對照組幾乎全滅",
      en: "A Public Farm Bet Proved Anthrax Vaccination Before Crowds"
    },
    story: {
      zh: "獸醫界公開質疑疫苗效果，巴斯德於 1881 年在普伊勒福爾農場接受挑戰，替半數綿羊施打減毒炭疽疫苗（實則悄悄採用商貝蘭的重鉻酸鉀化學法）。兩日後接種組全員存活，對照組橫屍遍地，震撼全歐洲醫界。",
      en: "Challenged by skeptical veterinarians in 1881, Pasteur vaccinated 25 sheep at Pouilly-le-Fort using a potassium dichromate formula Chamberland helped perfect. When lethal anthrax struck, every vaccinated sheep lived while nearly all controls died before reporters."
    },
    source: {
      zh: "1881 · 法國普伊勒福爾農場 · 路易·巴斯德／查爾斯·商貝蘭／埃米爾·魯",
      en: "1881 · Pouilly-le-Fort farm, France · Louis Pasteur / Charles Chamberland / Émile Roux"
    },
    query: "Pouilly-le-Fort 1881 Pasteur anthrax vaccine sheep potassium dichromate Chamberland"
  },
  {
    id: "bcg-ox-bile-subculture",
    year: "1921",
    tag: "medicine",
    title: {
      zh: "為防止結核菌抱團才加牛膽汁，13 年傳代 230 次磨出卡介苗",
      en: "Ox Bile Added to Unclump TB Slowly Tamed It Into BCG"
    },
    story: {
      zh: "卡爾梅特與介蘭原本只想加進甘油與牛膽汁打散結塊的牛型結核桿菌好方便計數，卻驚覺膽汁意外削弱了菌株毒性。歷經一戰戰火與 13 年共 230 次繼代培養後，終於於 1921 年在巴黎給首名嬰兒接種卡介苗。",
      en: "Albert Calmette and Camille Guérin added ox bile simply to break up clumps of bovine TB bacteria for counting—and noticed it gradually dulled virulence. After 230 subcultures over 13 years, including WWI occupation, they gave the first BCG dose in 1921."
    },
    source: {
      zh: "1921 · 法國里爾與巴黎巴斯德研究所 · 阿爾伯特·卡爾梅特／卡米耶·介蘭",
      en: "1921 · Pasteur Institute, Lille & Paris · Albert Calmette / Camille Guérin"
    },
    query: "Calmette Guerin 1921 BCG vaccine ox bile 230 subcultures tuberculosis"
  },
  {
    id: "prions-scrapie-uv",
    year: "1967",
    tag: "medicine",
    title: {
      zh: "足以炸毀所有 DNA 的紫外線，卻打不死羊搔癢症病原體",
      en: "DNA-Shredding Radiation Failed to Kill the Scrapie Agent"
    },
    story: {
      zh: "1967 年放射生物學家阿爾珀用足以摧毀核酸的極高劑量紫外線照射羊搔癢症檢體，感染力竟然絲毫未減，挑戰「生命必含基因」鐵律。十五年後普魯西納進一步確認並命名了只由變性蛋白質組成的「普利昂」。",
      en: "In 1967, radiobiologist Tikvah Alper blasted scrapie samples with UV radiation strong enough to shatter DNA and RNA—yet infectivity survived. Building on that anomaly, Stanley Prusiner later purified and named infectious misfolded proteins “prions.”"
    },
    source: {
      zh: "1967 · 英國倫敦哈默史密斯醫院 · 提克瓦·阿爾珀／史坦利·普魯西納 (1982)",
      en: "1967 · Hammersmith Hospital, London · Tikvah Alper / Stanley Prusiner (1982)"
    },
    query: "Tikvah Alper 1967 scrapie UV radiation prion Stanley Prusiner 1982"
  },
  {
    id: "lyme-disease-mothers",
    year: "1975",
    tag: "medicine",
    title: {
      zh: "兩位不服氣的媽媽自己抄起電話統計，揪出壁蝨傳播萊姆病",
      en: "Two Mothers Refused a Rare Diagnosis and Uncovered Lyme Disease"
    },
    story: {
      zh: "康乃狄克州萊姆鎮多名孩童同時出現紅斑與關節炎，醫師皆斷定為罕見幼年風濕關節炎。兩位母親莫瑞與門希於 1975 年挨家挨戶統計上報，迫使耶魯團隊追查並於 1981 年確認蜱蟲叮咬的伯氏疏螺旋體真兇。",
      en: "When kids across Lyme, Connecticut, developed rashes and swollen joints, doctors blamed rare juvenile arthritis. In 1975, mothers Polly Murray and Judith Mensch logged dozens of local cases and pushed Yale to investigate, revealing tick-borne Lyme disease."
    },
    source: {
      zh: "1975 · 美國康乃狄克州萊姆鎮與耶魯醫學院 · 波莉·莫瑞／艾倫·史蒂爾",
      en: "1975 · Lyme, Connecticut & Yale · Polly Murray / Judith Mensch / Allen Steere"
    },
    query: "Polly Murray Judith Mensch 1975 Lyme disease Connecticut Allen Steere Borrelia"
  },
  {
    id: "legionnaires-hotel-ac",
    year: "1976",
    tag: "medicine",
    title: {
      zh: "翻出數月前棄置的天竺鼠塗片，破獲美國退伍軍人怪病",
      en: "Revisiting Overlooked Smears Solved Legionnaires' Disease"
    },
    story: {
      zh: "1976 年費城一場退伍軍人大會後 182 人染上致命肺炎，眾人瘋狂搜尋病毒與毒藥卻一無所獲。聖誕假期 CDC 研究員麥克達德重檢早先忽略的天竺鼠脾臟塗片，赫然看見空調冷卻塔滋生的嗜肺退伍軍人菌。",
      en: "After 182 attendees fell ill with mystery pneumonia at a 1976 Philadelphia hotel convention, virus hunts stalled for months. Over Christmas, CDC’s Joseph McDade re-examined overlooked guinea-pig spleen smears and spotted Legionella pneumophila."
    },
    source: {
      zh: "1976 · 美國費城與疾病管制中心 · 約瑟夫·麥克達德",
      en: "1976 · Philadelphia & CDC, Atlanta · Joseph McDade"
    },
    query: "Joseph McDade 1976 Legionnaires disease Philadelphia guinea pig smears Legionella"
  },
  {
    id: "pellagra-goldberger-diet",
    year: "1914",
    tag: "medicine",
    title: {
      zh: "吞下病患皮屑證明不具傳染性，用監獄飲食揭穿糙皮病真因",
      en: "Swallowing Skin Scales Helped Prove Pellagra Wasn't Contagious"
    },
    story: {
      zh: "當時醫界深信美國南方橫行的糙皮病源於細菌感染。1914 年後戈德伯格觀察到孤兒院與監獄照顧員工從不發病，遂改進膳食消除疾病，甚至舉辦「污穢派對」吞食皮屑體液自證不傳染，奠定維生素 B3 缺乏論。",
      en: "Doctors insisted pellagra was an infection, yet Joseph Goldberger noticed well-fed staff in southern asylums never caught it. After prison diet trials in 1914–1915—and infamous “filth parties” swallowing patients’ scales—he proved it stemmed from niacin deficiency."
    },
    source: {
      zh: "1914 · 美國密西西比州監獄與公衛署 · 約瑟夫·戈德伯格",
      en: "1914 · Mississippi prisons & US Public Health Service · Joseph Goldberger"
    },
    query: "Joseph Goldberger 1914 1916 pellagra filth parties prison diet niacin"
  },
  {
    id: "beriberi-eijkman-chickens",
    year: "1889",
    tag: "medicine",
    title: {
      zh: "新廚子斷掉軍官剩飯改餵糙米，治好了實驗室癱瘓雞群",
      en: "Switching Chickens Back to Brown Rice Cured Lab Paralysis"
    },
    story: {
      zh: "荷蘭軍醫艾克曼原赴爪哇尋找腳氣病細菌，實驗室裡的雞群卻莫名癱瘓如人類患者，數週後又全員奇蹟康復。追查才知前任廚子拿精白米剩飯餵雞，新廚子拒絕「浪費軍官糧食」改回糙米，誤撞維生素 B1 的發現。",
      en: "Hunting a beriberi germ in Java around 1889, Christiaan Eijkman saw his lab chickens grow paralyzed—then abruptly recover. He traced the twist to a cook change: leftover polished white officer rice was replaced with cheap brown rice, uncovering thiamine deficiency."
    },
    source: {
      zh: "1889 · 荷屬東印度巴達維亞 · 克里斯蒂安·艾克曼",
      en: "1889 · Batavia, Dutch East Indies · Christiaan Eijkman"
    },
    query: "Christiaan Eijkman 1889 beriberi Batavia chickens white rice brown rice thiamine"
  },
  {
    id: "iodized-salt-goiter",
    year: "1917",
    tag: "medicine",
    title: {
      zh: "兩週小劑量碘化鉀糖漿，讓美國「大脖子病帶」甲狀腺腫大暴跌",
      en: "Two Drops of Iodide Ended America's Goiter Belt Crisis"
    },
    story: {
      zh: "美國五大湖區曾被稱為「甲狀腺腫帶」。1917 年馬林與金博爾在俄亥俄州阿克倫針對兩千多名女童試服極微量碘化鉀，發病率由兩成一驟降至千分之二，直接催生 1924 年全球廣泛推行的加碘食鹽公衛政策。",
      en: "Goiter plagued schoolkids around America’s Great Lakes. In 1917, David Marine and Oliver Kimball gave tiny doses of potassium iodide to Akron, Ohio schoolgirls, plummeting rates from 21% to 0.2%—paving the way for iodized salt in 1924."
    },
    source: {
      zh: "1917 · 美國俄亥俄州阿克倫 · 大衛·馬林／奧利佛·金博爾",
      en: "1917 · Akron, Ohio · David Marine / Oliver Kimball"
    },
    query: "David Marine Oliver Kimball 1917 Akron Ohio goiter potassium iodide iodized salt"
  },
  {
    id: "chlorinated-water-jersey-city",
    year: "1908",
    tag: "medicine",
    title: {
      zh: "頂著「在水庫下毒」控告，夜裡加氯讓傷寒死亡率驟跌",
      en: "A Secret Chlorine Drip Triggered a Court Trial—and Safe Tap Water"
    },
    story: {
      zh: "1908 年美國醫師約翰·利爾為解決澤西市高居不下的傷寒，大膽在市政水庫導入極微量漂白粉（氯氣消毒），險遭市府以「下毒」撤約起訴。隨後法院採信細菌驟減與健康指標數據判他勝訴，開啟現代自來水加氯消毒時代。",
      en: "In 1908, John L. Leal began dosing Jersey City’s Boonton reservoir with tiny amounts of chloride of lime, triggering a furious lawsuit alleging he was poisoning drinking water. His decisive court victory launched continuous municipal water chlorination."
    },
    source: {
      zh: "1908 · 美國紐澤西州澤西市布恩頓水庫 · 約翰·利爾／喬治·富勒",
      en: "1908 · Boonton Reservoir, Jersey City · John L. Leal / George Fuller"
    },
    query: "John L Leal 1908 Jersey City Boonton reservoir water chlorination trial"
  },
  {
    id: "smallpox-ring-vaccination",
    year: "1967",
    tag: "medicine",
    title: {
      zh: "奈及利亞戰火下疫苗短缺，迫出終結天花的「環狀圍堵戰術」",
      en: "Vaccine Shortages in Nigeria Forced Smallpox's Winning Strategy"
    },
    story: {
      zh: "原先全球消滅天花策略主張普及 80% 人口，但 1967 年奈及利亞東部爆發疫情遇上疫苗嚴重短缺。福格改為精準追蹤確診者並封鎖接種其周遭接觸圈，僅接種極少比例人口就截斷傳播鏈，成為 1980 年根除天花藍本。",
      en: "Facing a vaccine shortage in eastern Nigeria in 1967, CDC epidemiologist William Foege abandoned mass sweeps and shifted to surveillance and ring vaccination around each case. It broke the outbreak with a fraction of supplies, guiding global smallpox eradication."
    },
    source: {
      zh: "1967 · 奈及利亞東部與世界衛生組織 · 威廉·福格",
      en: "1967 · Eastern Nigeria & WHO · William Foege"
    },
    query: "William Foege 1967 Nigeria smallpox ring vaccination surveillance containment"
  },
  {
    id: "hepatitis-b-australia-antigen",
    year: "1963",
    tag: "medicine",
    title: {
      zh: "研究族群遺傳血蛋白多型性，意外撈出 B 型肝炎病毒外殼",
      en: "Hunting Blood Genetics Turned Up the Hepatitis B Virus"
    },
    story: {
      zh: "布倫伯格原意只在比對不同民族的血液脂蛋白差異，1963 年卻在一份澳洲原住民血清裡撞見陌生的沉澱線，暫稱「澳洲抗原」。後來證實它竟是 B 型肝炎病毒表面抗原，直接促成檢測與首款預防肝癌的 B 肝疫苗。",
      en: "Baruch Blumberg wasn’t looking for viruses—he was mapping inherited blood protein differences in 1963 when an Indigenous Australian serum showed a mystery band. That “Australia antigen” turned out to be hepatitis B, enabling screening and the first anti-cancer vaccine."
    },
    source: {
      zh: "1963 · 美國費城福克斯蔡斯癌症中心 · 巴魯克·布倫伯格",
      en: "1963 · NIH / Fox Chase Cancer Center · Baruch Blumberg"
    },
    query: "Baruch Blumberg 1963 1965 Australia antigen hepatitis B blood polymorphism"
  },
  {
    id: "rotavirus-bishop-wheel",
    year: "1973",
    tag: "medicine",
    title: {
      zh: "在電子顯微鏡下看見「小車輪」，揭開嬰兒致命冬季腹瀉元兇",
      en: "Tiny Wheel Shapes Under a Scope Explained Infant Winter Diarrhea"
    },
    story: {
      zh: "長年來嬰幼兒嚴重脫水腹瀉多半找不到致病細菌。1973 年澳洲病毒學家畢曉普與夥伴透過電子顯微鏡檢視墨爾本病童十二指腸切片，看見成群形如車輪的病毒粒子，命名輪狀病毒並推動口服疫苗大幅降低幼童死亡。",
      en: "Most severe infant gastroenteritis had no known bacterial culprit. Examining duodenal biopsies under an electron microscope in Melbourne in 1973, Ruth Bishop’s team spotted wheel-shaped particles—discovering rotavirus and paving the way for oral vaccines."
    },
    source: {
      zh: "1973 · 澳洲墨爾本皇家兒童醫院 · 露絲·畢曉普團隊",
      en: "1973 · Royal Children's Hospital, Melbourne · Ruth Bishop team"
    },
    query: "Ruth Bishop 1973 rotavirus Melbourne electron microscope duodenal biopsy Lancet"
  },
  {
    id: "ebola-blue-thermos-1976",
    year: "1976",
    tag: "medicine",
    title: {
      zh: "裝在藍色保溫瓶的碎裂檢體，現出巨型蟲狀伊波拉病毒",
      en: "A Blue Thermos From Zaire Held the First Ebola Virus"
    },
    story: {
      zh: "1976 年薩伊（今剛果民主共和國）楊布庫爆發高致死出血熱，比利時實驗室收到塞在藍色保溫瓶內寄來的血樣（一半已打破）。皮奧特團隊原以為是黃熱病，上電鏡卻看見一條巨大彎曲如蠕蟲的未知絲狀病毒。",
      en: "In 1976, Belgian researchers including Peter Piot received blood vials from a deadly Zaire outbreak packed inside a shiny blue thermos. Hunting yellow fever, they instead saw a giant worm-like filovirus under the microscope—the newly named Ebola virus."
    },
    source: {
      zh: "1976 · 比利時安特衛普熱帶醫學研究所 · 彼得·皮奧特團隊",
      en: "1976 · Institute of Tropical Medicine, Antwerp · Peter Piot team"
    },
    query: "Peter Piot 1976 Ebola blue thermos Antwerp Yambuku Zaire filovirus"
  },
  {
    id: "hiv-lymph-node-culture",
    year: "1983",
    tag: "medicine",
    title: {
      zh: "改從早期腫大淋巴結採樣，搶在細胞死光前捕捉到 HIV",
      en: "Sampling an Early Lymph Node Caught HIV Before Cells Died"
    },
    story: {
      zh: "早期研究愛滋病多從重症末期患者血液抽樣，細胞早已耗盡。1983 年巴爾-西諾西與蒙塔尼耶轉而培養一名早期發病者的腫大淋巴結，並即時測出反轉錄酶訊號，搶在病毒摧毀宿主前首次分離出 HIV-1。",
      en: "Most teams hunted the AIDS culprit in late-stage blood, where host T cells were already dying off. In 1983, Françoise Barré-Sinoussi and Luc Montagnier cultured an early-stage patient’s swollen lymph node and caught HIV-1’s reverse transcriptase signal in time."
    },
    source: {
      zh: "1983 · 巴黎巴斯德研究所 · 弗朗索瓦絲·巴爾-西諾西／呂克·蒙塔尼耶",
      en: "1983 · Pasteur Institute, Paris · Françoise Barré-Sinoussi / Luc Montagnier"
    },
    query: "Barre-Sinoussi Montagnier 1983 HIV lymph node biopsy Pasteur Institute Science"
  },
  {
    id: "phagocytosis-starfish-thorn",
    year: "1882",
    tag: "medicine",
    title: {
      zh: "把玫瑰刺插進透明海星幼體，隔日看見成群細胞將刺包圍",
      en: "A Rose Thorn Inside a Starfish Larva Unveiled Innate Immunity"
    },
    story: {
      zh: "1882 年旅居義大利西西里的梅契尼科夫從花園折下幾根玫瑰刺，刺進透明的海星幼體。隔天早晨他在顯微鏡下看見無數遊走細胞蜂擁聚集包裹異物，首度證明多細胞生物擁有主動吞噬敵人的先鋒免疫防線。",
      en: "While in Messina in 1882, Élie Metchnikoff poked rose thorns from his garden into transparent starfish larvae. The next morning he watched mobile cells swarming around each splinter—discovering phagocytosis and innate cellular immunity."
    },
    source: {
      zh: "1882 · 義大利梅西納 · 伊利亞·梅契尼科夫",
      en: "1882 · Messina, Sicily · Élie Metchnikoff"
    },
    query: "Elie Metchnikoff 1882 Messina rose thorn starfish larva phagocytosis"
  },
  {
    id: "complement-heated-serum",
    year: "1894",
    tag: "medicine",
    title: {
      zh: "加熱失效的免疫血清，補進幾滴普通血清竟然恢復殺菌力",
      en: "Fresh Non-Immune Serum Restored Heat-Killed Bacterial Defense"
    },
    story: {
      zh: "比利時學者博爾代在 1894 年發現免疫血清加熱至 56°C 便喪失溶解細菌的能力；然而當他滴入一點未加熱的「普通未免疫」血清，殺菌力竟瞬間回歸。這揭露出體液內還有不具專一性的輔助殺手：補體系統。",
      en: "Heating immune serum to 56°C stripped its power to burst bacteria. Yet in 1894 Jules Bordet showed adding a dash of fresh, unheated non-immune serum restored killing—revealing the nonspecific ally now known as the complement system."
    },
    source: {
      zh: "1894 · 巴黎巴斯德研究所 · 朱爾·博爾代",
      en: "1894 · Pasteur Institute, Paris · Jules Bordet"
    },
    query: "Jules Bordet 1894 complement system alexin heated serum Pasteur Institute"
  },
  {
    id: "anaphylaxis-yacht-venom",
    year: "1902",
    tag: "medicine",
    title: {
      zh: "想在遊艇上訓練犬隻耐受水母毒，第二針卻讓牠更快暴斃",
      en: "Trying to Immunize Dogs Against Venom Triggered Shock Instead"
    },
    story: {
      zh: "里歇與波蒂埃應摩納哥親王之邀登船研究僧帽水母與海葵毒素，原期望微劑量重複注射能讓犬隻產生免疫保護，沒想到數週後再補打更低劑量竟引發急性休克致死，因此造詞「過敏性休克（逆保護）」。",
      en: "Aboard Prince Albert I of Monaco’s yacht and back in Paris, Charles Richet and Paul Portier tried immunizing dogs with tiny doses of marine tentacle venom. Instead, a smaller second shot killed them rapidly—leading Richet in 1902 to coin “anaphylaxis.”"
    },
    source: {
      zh: "1902 · 摩納哥艾麗絲公主號與巴黎大學 · 查爾斯·里歇／保羅·波蒂埃",
      en: "1902 · Princesse Alice II & Paris · Charles Richet / Paul Portier"
    },
    query: "Charles Richet Paul Portier 1902 anaphylaxis Princesse Alice Portuguese man-of-war"
  },
  {
    id: "harvey-blood-circulation",
    year: "1628",
    tag: "medicine",
    title: {
      zh: "一小時泵出的血量比體重還重，算術推翻千餘年蓋倫學說",
      en: "Simple Pump Arithmetic Ended 1,400 Years of Galen's Blood Myth"
    },
    story: {
      zh: "古典醫學主張血液由肝臟不斷新生並被身體消耗。1628 年英國醫師威廉·哈維測量心室容積乘上心率，算出心臟一小時泵出的血液遠超體重，證實血液在封閉血管中單向循環，開啟現代生理學。",
      en: "Medicine taught for 1,400 years that the liver endlessly manufactured fresh blood consumed by tissues. In 1628, William Harvey multiplied heart volume by pulse rate—proving far too much blood moved to be made anew, demonstrating closed circulation."
    },
    source: {
      zh: "1628 · 英國倫敦與德國法蘭克福出版 · 威廉·哈維《心血運動論》",
      en: "1628 · London / Frankfurt · William Harvey, De Motu Cordis"
    },
    query: "William Harvey 1628 De Motu Cordis blood circulation arithmetic Galen"
  },
  {
    id: "st-martin-gastric-fistula",
    year: "1822",
    tag: "medicine",
    title: {
      zh: "散彈槍轟開胃壁卻沒死，留下一扇直播消化的活體窗口",
      en: "A Shotgun Wound Left a Living Window Into Human Digestion"
    },
    story: {
      zh: "1822 年皮草商聖馬丁意外中彈，癒合後腹部竟然留下一條直通胃袋的永久瘻管。軍醫博蒙特拿絲線綁著肉塊與蔬果放進胃裡計時取出觀察，首度證實胃酸化學消化而非純粹磨碎食物。",
      en: "In 1822, fur trader Alexis St. Martin survived a shotgun blast that left a permanent open fistula into his stomach. Army surgeon William Beaumont dangled foods inside on silk threads, proving gastric acid chemically digested meals."
    },
    source: {
      zh: "1822 · 美國密西根州麥基諾島 · 威廉·博蒙特／亞歷克西斯·聖馬丁",
      en: "1822 · Mackinac Island, Michigan · William Beaumont / Alexis St. Martin"
    },
    query: "William Beaumont Alexis St Martin 1822 gastric fistula digestion Mackinac"
  },
  {
    id: "stethoscope-rolled-paper",
    year: "1816",
    tag: "medicine",
    title: {
      zh: "不好意思貼耳聽年輕女病患胸口，24 張捲紙誕生第一支聽診器",
      en: "Embarrassment Rolled 24 Sheets of Paper Into the Stethoscope"
    },
    story: {
      zh: "1816 年巴黎醫師雷奈克面對一名心悸的年輕女患者，顧忌將耳朵直接貼在對方胸前，想起孩童在木頭兩端刮擦傳聲的遊戲，便把二十四張紙緊捲成筒抵住心口，未料聽到的心跳聲比耳貼胸膛清晰許多。",
      en: "Uncomfortable pressing his ear against a young woman’s chest in Paris in 1816, René Laennec remembered kids scratching pins across timber beams. He rolled 24 sheets of paper tightly into a cylinder and heard her heartbeat far clearer than before."
    },
    source: {
      zh: "1816 · 巴黎內克爾醫院 · 勒內·雷奈克",
      en: "1816 · Necker Hospital, Paris · René Laennec"
    },
    query: "Rene Laennec 1816 rolled paper stethoscope Necker Hospital Paris"
  },
  {
    id: "sphygmomanometer-riva-rocci",
    year: "1896",
    tag: "medicine",
    title: {
      zh: "一條腳踏車內胎橡膠帶配水銀柱，讓血壓讀數走出實驗室",
      en: "A Bicycle Inner Tube Brought Blood Pressure to the Bedside"
    },
    story: {
      zh: "早年測量動脈壓須直接刺穿血管。1896 年義大利醫師里瓦-羅奇將橡膠內胎縫進帆布纏繞上臂並接上水銀壓力計，加壓至手腕摸不到脈搏，首度實現無痛且實用的收縮壓量測，由庫欣引入美國手術室。",
      en: "Measuring blood pressure once meant puncturing arteries. In 1896, Italian physician Scipione Riva-Rocci wrapped a bicycle-tube cuff around the upper arm wired to a mercury column, creating the first practical noninvasive sphygmomanometer."
    },
    source: {
      zh: "1896 · 義大利都靈 · 西皮奧內·里瓦-羅奇",
      en: "1896 · Turin, Italy · Scipione Riva-Rocci"
    },
    query: "Scipione Riva-Rocci 1896 sphygmomanometer mercury cuff bicycle tube Turin"
  },
  {
    id: "korotkoff-sounds-artery",
    year: "1905",
    tag: "medicine",
    title: {
      zh: "在壓脈帶底下塞進聽診器，聽見收縮壓與舒張壓的敲擊節拍",
      en: "Listening Beneath a Cuff Unlocked Both Blood Pressure Numbers"
    },
    story: {
      zh: "單靠摸脈搏只能測收縮壓。1905 年俄國軍醫科洛特科夫在放鬆的充氣壓脈帶下方擺入聽診器，記錄下水流過窄動脈時敲響與消失的聲音，讓醫師首次能無創同時掌握收縮壓與舒張壓。",
      en: "Feeling the pulse only gave the upper blood pressure number. In 1905, Russian military surgeon Nikolai Korotkoff tucked a stethoscope below the deflating cuff, mapping tapping and vanishing arterial sounds to measure both systolic and diastolic pressure."
    },
    source: {
      zh: "1905 · 聖彼得堡帝國軍事醫學院 · 尼古拉·科洛特科夫",
      en: "1905 · Imperial Military Medical Academy, St. Petersburg · Nikolai Korotkoff"
    },
    query: "Nikolai Korotkoff 1905 Korotkoff sounds sphygmomanometer systolic diastolic"
  },
  {
    id: "ecg-einthoven-salt-buckets",
    year: "1901",
    tag: "medicine",
    title: {
      zh: "重達 270 公斤還得手腳泡鹽水桶，記錄出史上第一張心電圖",
      en: "Salt-Water Buckets and a 270-kg Machine Drew the First EKG"
    },
    story: {
      zh: "心臟微弱電訊號向來極難捕捉。荷蘭生理學家艾因托芬於 1901 年改良出重約 270 公斤的弦線電流計，讓受試者將手腳浸入鹽水桶當電極，繪出 P-Q-R-S-T 標準波形，開啟現代心律失常診斷學。",
      en: "Heart currents were too faint for ordinary meters. In 1901, Willem Einthoven built a 270-kilogram string galvanometer requiring patients to dip limbs into buckets of salt water—recording the diagnostic P-Q-R-S-T waves of the modern ECG."
    },
    source: {
      zh: "1901 · 荷蘭萊頓大學 · 威廉·艾因托芬",
      en: "1901 · Leiden University, Netherlands · Willem Einthoven"
    },
    query: "Willem Einthoven 1901 string galvanometer electrocardiogram salt water buckets Leiden"
  },
  {
    id: "ct-scanner-beatles-emi",
    year: "1971",
    tag: "medicine",
    title: {
      zh: "披頭四唱片盈餘撐起工程夢，電腦斷層首度透視活人腦瘤",
      en: "Beatles Record Profits Helped Fund the First Brain CT Scan"
    },
    story: {
      zh: "英國 EMI 唱片公司靠著披頭四熱賣手頭寬裕，讓工程師豪恩斯菲爾德得以持續研發電腦斷層數學重建演算法。1971 年 10 月倫敦一名女性接受首次臨床頭部掃描，黑白截面圖清清楚楚現出一顆額葉囊腫。",
      en: "Flush with cash from Beatles records, Britain’s EMI backed engineer Godfrey Hounsfield’s X-ray math project. On October 1, 1971, the first clinical CT scan in London exposed a crisp dark brain cyst—replacing blind guesswork with cross-sectional vision."
    },
    source: {
      zh: "1971 · 英國倫敦阿特金森莫利醫院 · 戈弗雷·豪恩斯菲爾德／艾倫·科馬克",
      en: "1971 · Atkinson Morley Hospital, London · Godfrey Hounsfield / Allan Cormack"
    },
    query: "Godfrey Hounsfield 1971 CT scanner EMI Beatles Atkinson Morley first brain scan"
  },
  {
    id: "mri-damadian-lauterbur",
    year: "1973",
    tag: "medicine",
    title: {
      zh: "把磁場加上坡度，把化學核磁雜訊變成無輻射人體地圖",
      en: "Tilting a Magnetic Field Turned Lab NMR Into 3D MRI"
    },
    story: {
      zh: "核磁共振原只是化學家分析分子的工具。達馬迪安 1971 年發現腫瘤訊號異常，保羅·勞特伯則於 1973 年想出施加空間梯度磁場的主意，將無定位的電磁訊號重組成免用 X 光的立體軟組織影像 MRI。",
      en: "NMR was strictly a chemistry tube tool until Raymond Damadian noted tumor signals differed in 1971. In 1973, Paul Lauterbur realized adding slight magnetic field gradients encoded position—turning radio waves into radiation-free MRI scans."
    },
    source: {
      zh: "1973 · 美國紐約州立大學石溪分校 · 保羅·勞特伯／彼得·曼斯菲爾德",
      en: "1973 · Stony Brook University, New York · Paul Lauterbur / Peter Mansfield"
    },
    query: "Paul Lauterbur 1973 MRI zeugmatography Nature magnetic gradient Damadian"
  },
  {
    id: "lister-antiseptic-sewage",
    year: "1865",
    tag: "medicine",
    title: {
      zh: "拿去污水廠除臭的石炭酸，把開放性骨折死亡率砍掉三分之二",
      en: "A Sewage Deodorizer Slashed Surgical Amputation Deaths"
    },
    story: {
      zh: "開放性骨折在 19 世紀幾乎等同截肢與死亡。1865 年利斯特讀了巴斯德發酵論文後，借用卡萊爾處理惡臭下水道的水溶性石炭酸消毒紗布與器械，短短數年間讓格拉斯哥病房截肢死亡率從 46% 驟降至 15%。",
      en: "Compound fractures often ended in fatal infection. Reading Pasteur’s fermentation studies in 1865, Joseph Lister soaked dressings in carbolic acid—borrowed from smelly Carlisle sewage treatment—cutting Glasgow ward mortality from 46% to 15%."
    },
    source: {
      zh: "1865 · 蘇格蘭格拉斯哥皇家醫院 · 約瑟夫·利斯特",
      en: "1865 · Glasgow Royal Infirmary · Joseph Lister"
    },
    query: "Joseph Lister 1865 carbolic acid sewage Glasgow antiseptic surgery compound fracture"
  },
  {
    id: "autoclave-chamberland-pressure",
    year: "1879",
    tag: "medicine",
    title: {
      zh: "改良廚房高壓悶煮鍋，用 121°C 蒸氣剿滅頑強芽孢",
      en: "A Pressure-Cooker Hack Created the Medical Autoclave"
    },
    story: {
      zh: "煮沸清水無法消滅耐熱細菌芽孢，導致手術器械屢次引發敗血症。1879 年巴斯德的得力助手商貝蘭把帕潘早年發明的燉骨壓力鍋改造為高壓滅菌釜，以密閉高壓蒸氣徹底殺菌，奠定現代無菌手術門檻。",
      en: "Boiling water couldn’t destroy stubborn bacterial spores. In 1879, Pasteur’s collaborator Charles Chamberland adapted Denis Papin’s pressure-cooker digester to trap pressurized steam past boiling—inventing the autoclave that sterilized modern medicine."
    },
    source: {
      zh: "1879 · 法國巴黎 · 查爾斯·商貝蘭",
      en: "1879 · Paris, France · Charles Chamberland"
    },
    query: "Charles Chamberland 1879 autoclave steam sterilization Papin digester Pasteur"
  },
  {
    id: "citrate-blood-storage",
    year: "1914",
    tag: "medicine",
    title: {
      zh: "加進微量檸檬酸鈉防止凝固，讓輸血不必再將兩人血管縫在一起",
      en: "A Pinch of Sodium Citrate Made Blood Banks Possible"
    },
    story: {
      zh: "早期輸血必須冒險把捐血者與受血者血管直接縫合，否則數分鐘內就會結塊。1914 年哈斯廷、阿戈特與路易森先後證實加入極低濃度無毒檸檬酸鈉即可維持液態抗凝，迅速支撐起一戰前線輸血與現代血庫。",
      en: "Early transfusions had to stitch donor and patient blood vessels directly together before clotting struck. In 1914, Albert Hustin, Luis Agote, and Richard Lewisohn independently proved tiny doses of sodium citrate kept blood liquid, enabling modern blood banks."
    },
    source: {
      zh: "1914 · 比利時、阿根廷與美國紐約 · 阿爾伯特·哈斯廷／路易斯·阿戈特／理查·路易森",
      en: "1914 · Brussels, Buenos Aires & New York · Hustin / Agote / Lewisohn"
    },
    query: "sodium citrate blood transfusion 1914 Albert Hustin Luis Agote Richard Lewisohn"
  },
  {
    id: "pulse-oximeter-aoyagi-noise",
    year: "1974",
    tag: "medicine",
    title: {
      zh: "原本想濾掉惱人的脈搏雜訊，反倒算出動脈血氧飽和度",
      en: "Trying to Cancel Pulse Noise Invented the Pulse Oximeter"
    },
    story: {
      zh: "1974 年日本光電工程師青柳卓雄研究染料稀釋法測心輸出量時，被每次心跳造成的紅外線訊號波動煩透了。就在試圖以演算法抵消「雜訊」時，他猛然悟出這組紅光／紅外線脈動比值恰好精準對應動脈血氧，催生脈搏血氧儀。",
      en: "Working on dye-dilution heart tests at Nihon Kohden in 1974, engineer Takuo Aoyagi tried to mathematically cancel annoying heartbeat fluctuations. He suddenly realized that “noise” itself encoded arterial blood oxygen—inventing the pulse oximeter."
    },
    source: {
      zh: "1974 · 日本東京日本光電工業 · 青柳卓雄",
      en: "1974 · Nihon Kohden, Tokyo · Takuo Aoyagi"
    },
    query: "Takuo Aoyagi 1974 pulse oximeter Nihon Kohden dye dilution pulse noise"
  },
  {
    id: "intraocular-lens-ridley-cockpit",
    year: "1949",
    tag: "medicine",
    title: {
      zh: "飛行員眼中留著座艙碎裂壓克力不發炎，催生白內障人工水晶體",
      en: "Fighter Pilots' Shattered Canopies Inspired Cataract Lenses"
    },
    story: {
      zh: "二戰時英國眼科醫師里德利救治遭擊中的皇家空軍飛行員，驚訝發現射入眼球的壓克力（PMMA）座艙碎片竟不會引發免疫排斥。1949 年他大膽將壓克力打磨植入白內障患者眼中，終結術後必戴厚重酒瓶眼鏡的年代。",
      en: "Treating RAF pilots wounded in dogfights, Harold Ridley noticed splinters of shattered Perspex cockpit canopies sat quietly inside eyes without rejection. In 1949, he implanted the first acrylic intraocular lens, transforming cataract surgery worldwide."
    },
    source: {
      zh: "1949 · 英國倫敦聖湯瑪斯醫院 · 哈羅德·里德利",
      en: "1949 · St Thomas' Hospital, London · Harold Ridley"
    },
    query: "Harold Ridley 1949 intraocular lens Perspex RAF fighter pilot cataract"
  },
  {
    id: "hemodialysis-sausage-casing",
    year: "1943",
    tag: "medicine",
    title: {
      zh: "納粹佔領下拿香腸腸衣與果汁罐，拼裝世界首台洗腎機",
      en: "Sausage Casings and Juice Cans Built the First Artificial Kidney"
    },
    story: {
      zh: "1943 年荷蘭被佔領、物資枯竭，年輕醫師科爾夫在坎彭醫院秘密以二十公尺長的玻璃紙香腸腸衣繞住木滾筒，搭配柳橙汁鐵罐與舊汽車洗衣機零件造出旋轉洗腎機，並於 1945 年首度成功救活急性腎衰竭患者。",
      en: "Under Nazi occupation in Kampen in 1943, Dutch physician Willem Kolff improvised the first rotating-drum artificial kidney from cellophane sausage casings, orange juice cans, and salvaged motor parts—saving his first patient’s life in 1945."
    },
    source: {
      zh: "1943 · 荷蘭坎彭市立醫院 · 威廉·科爾夫",
      en: "1943 · Municipal Hospital, Kampen · Willem Kolff"
    },
    query: "Willem Kolff 1943 artificial kidney sausage casing orange juice cans Kampen"
  },
  {
    id: "surgical-gloves-halsted-love",
    year: "1890",
    tag: "medicine",
    title: {
      zh: "為了替愛人的雙手擋住毒消毒水，訂製出全球第一副手術手套",
      en: "Protecting a Nurse's Hands Sparked Surgical Rubber Gloves"
    },
    story: {
      zh: "約翰霍普金斯醫院首席手術室護理師漢普頓雙手因長期浸泡氯化汞消毒液而潰瘍發炎。1890 年外科主任哈爾斯特（同年與她結婚）特別請固特異橡膠量手訂製極薄橡膠手套，未料同時大幅拉低術後感染率而普及全球。",
      en: "Mercuric chloride disinfectant blistered Johns Hopkins head nurse Caroline Hampton’s hands. In 1890, surgeon William Halsted—who married her that year—asked Goodyear to mold thin custom rubber gloves, accidentally launching a pillar of sterile surgery."
    },
    source: {
      zh: "1890 · 美國約翰霍普金斯醫院 · 威廉·哈爾斯特／卡洛琳·漢普頓",
      en: "1890 · Johns Hopkins Hospital · William Halsted / Caroline Hampton"
    },
    query: "William Halsted 1890 Caroline Hampton Goodyear surgical gloves Johns Hopkins"
  },
  {
    id: "percussion-auenbrugger-wine",
    year: "1761",
    tag: "medicine",
    title: {
      zh: "想起父親敲木酒桶估酒位，創立沿用至今的胸部叩診術",
      en: "Tapping Austrian Wine Barrels Inspired Chest Percussion"
    },
    story: {
      zh: "奧地利醫師奧恩布魯格自小看經營旅店的父親用指尖敲擊酒桶聲判斷剩餘酒量。1761 年他將這套直覺搬上活人胸膛，靠清脆或低沉回響找出肺部積水與病變，儘管生前備受冷落，半世紀後終成醫師基本功。",
      en: "Recalling how his innkeeper father tapped wine casks to gauge liquid levels, Vienna physician Leopold Auenbrugger began tapping patients’ chests in 1761 to detect fluid and lung disease—publishing the basis of clinical percussion."
    },
    source: {
      zh: "1761 · 奧地利維也納西班牙醫院 · 利奧波德·奧恩布魯格",
      en: "1761 · Spanish Hospital, Vienna · Leopold Auenbrugger"
    },
    query: "Leopold Auenbrugger 1761 percussion wine barrels Vienna Inventum Novum"
  },
  {
    id: "clinical-thermometer-allbutt",
    year: "1866",
    tag: "medicine",
    title: {
      zh: "把一呎長得等 20 分鐘的笨重體溫計，縮成五分鐘口袋尺",
      en: "Shrinking a Foot-Long Tube Into a Five-Minute Pocket Thermometer"
    },
    story: {
      zh: "早年醫用溫度計長達三十公分，須夾腋下 20 分鐘且一拿出來水銀就縮回去。1866 年英國醫師奧爾巴特設計出僅六吋長、管頸具縮口能鎖住最高溫的臨床體溫計，五分鐘內即讀出精準發燒數據。",
      en: "Early medical thermometers were foot-long glass tubes requiring 20 minutes under the arm while staying pressed inside to read. In 1866, Thomas Clifford Allbutt shrank one to six inches with a mercury constriction that read fever in five minutes."
    },
    source: {
      zh: "1866 · 英國里茲總醫院 · 湯瑪斯·克利福德·奧爾巴特",
      en: "1866 · Leeds General Infirmary, UK · Thomas Clifford Allbutt"
    },
    query: "Thomas Clifford Allbutt 1866 clinical pocket thermometer Leeds five minutes"
  },
  {
    id: "ophthalmoscope-helmholtz",
    year: "1851",
    tag: "medicine",
    title: {
      zh: "幾片顯微鏡玻片加一盞燭火，首度看進活人的視網膜血管",
      en: "Stacked Glass Slides and a Candle Illuminated the Living Retina"
    },
    story: {
      zh: "醫師從未在活著的患者身上看過眼底視網膜。1851 年赫姆霍茲用幾片薄玻片把燭光折進瞳孔並透過同一玻璃回看，誕生史上首具眼底鏡，從此不必開刀就能直接觀察血管硬化與腦壓徵象。",
      en: "Living retinas had always stayed hidden behind a dark pupil. In 1851, Hermann von Helmholtz stacked thin glass slides to bounce candlelight straight into the eye while peering through them—inventing the ophthalmoscope to view live vessels directly."
    },
    source: {
      zh: "1851 · 德國柯尼斯堡大學 · 赫爾曼·馮·赫姆霍茲",
      en: "1851 · University of Königsberg · Hermann von Helmholtz"
    },
    query: "Hermann von Helmholtz 1851 ophthalmoscope candle retina Konigsberg"
  },
  {
    id: "heart-catheter-forssmann",
    year: "1929",
    tag: "medicine",
    title: {
      zh: "違抗主任命令，25 歲實習醫師把導管自己推進心臟照 X 光",
      en: "A Defiant Intern Threaded a Catheter Into His Own Heart"
    },
    story: {
      zh: "醫界普遍認為觸碰活人心臟內部必死無疑。1929 年德國實習醫師福斯曼瞞著主任騙取護理師配合，把一條 65 公分導尿管由自己左肘靜脈一路推進右心房，接著自己走下地下室拍下 X 光存證（遭解僱後卻獲諾獎）。",
      en: "Defying hospital orders and medical dogma in 1929, 25-year-old Werner Forssmann slid a 65-cm urinary catheter up his own arm vein straight into his heart—then walked downstairs to X-ray it. Fired soon after, he later shared the 1956 Nobel Prize."
    },
    source: {
      zh: "1929 · 德國埃伯斯瓦爾德醫院 · 維爾納·福斯曼",
      en: "1929 · Eberswalde hospital, Germany · Werner Forssmann"
    },
    query: "Werner Forssmann 1929 self heart catheterization Eberswalde X-ray Nobel"
  },
  {
    id: "defibrillator-chest-compression",
    year: "1933",
    tag: "medicine",
    title: {
      zh: "研究電擊線工為何能生還，銅電極重壓意外按出血壓脈搏",
      en: "Heavy Copper Paddles Revealed Closed-Chest Heart Restart"
    },
    story: {
      zh: "約翰霍普金斯電機教授庫溫霍文奉電力公司委託研究電擊致死與電擊復律。先是發現交流電脈衝能重啟停跳狗心；後來助手克尼克博克注意到重壓銅電極在胸口會短暫擠出血壓波形，最終催生體外去顫與現代 CPR。",
      en: "Studying how power-line workers died from shocks, William Kouwenhoven’s Hopkins team developed closed-chest defibrillation. Later noticing heavy copper paddles pressed onto a dog’s chest spiked arterial blood pressure sparked modern external CPR."
    },
    source: {
      zh: "1933 · 美國約翰霍普金斯大學 · 威廉·庫溫霍文／蓋伊·克尼克博克 (1960)",
      en: "1933 · Johns Hopkins University · William Kouwenhoven / Guy Knickerbocker (1960)"
    },
    query: "William Kouwenhoven Guy Knickerbocker 1933 1960 defibrillator closed chest CPR"
  },
  {
    id: "coronary-angiography-sones",
    year: "1958",
    tag: "medicine",
    title: {
      zh: "顯影劑意外灌進右冠狀動脈，醫師大喊「快咳！」救命並拍下首張血管圖",
      en: "An Accidental Dye Injection Yielded the First Coronary Film"
    },
    story: {
      zh: "當時醫界深信把顯影劑直接打進冠狀動脈必瞬間心停致死。1958 年克里夫蘭醫學中心的索尼茲不慎讓導管滑入右冠狀動脈灌入大劑量顯影劑，患者心跳停擺時他吼著「咳嗽！咳嗽！」救回一命，卻獲得史上最清晰的活體冠狀動脈影像。",
      en: "Injecting contrast dye straight into coronary arteries was considered lethal. In 1958, Mason Sones’ catheter accidentally slipped into a patient’s right coronary artery; shouting “COUGH!” restarted the stalled heart—and yielded the first clear moving map of living coronary vessels."
    },
    source: {
      zh: "1958 · 美國克里夫蘭醫學中心 · 梅森·索尼茲",
      en: "1958 · Cleveland Clinic · F. Mason Sones Jr."
    },
    query: "Mason Sones October 1958 Cleveland Clinic accidental right coronary artery cough"
  },
  {
    id: "pap-smear-papanicolaou",
    year: "1928",
    tag: "medicine",
    title: {
      zh: "原本在看天竺鼠發情週期，抹片裡卻浮現人類早期癌細胞",
      en: "Guinea-Pig Fertility Smears Turned Into Cervical Cancer Screening"
    },
    story: {
      zh: "帕帕尼古拉烏原以陰道抹片追蹤天竺鼠生殖週期，1928 年轉看人類檢體時意外認出早於症狀出現的異常癌細胞。報告冷落十餘年後獲婦產科醫師特勞特證實，讓子宮頸癌從無聲殺手變成可高度預防疾病。",
      en: "Tracking guinea-pig estrus cycles via vaginal smears led George Papanicolaou to human samples, where in 1928 he spotted hidden cancer cells before symptoms struck. Validated with Herbert Traut in 1941, the Pap smear slashed cervical cancer deaths."
    },
    source: {
      zh: "1928 · 美國康乃爾大學醫學院 · 喬治·帕帕尼古拉烏／赫伯特·特勞特",
      en: "1928 · Cornell University Medical College · George Papanicolaou / Herbert Traut"
    },
    query: "George Papanicolaou 1928 Pap smear guinea pig cervical cancer Herbert Traut"
  },
  {
    id: "ultrasound-donald-shipyard",
    year: "1956",
    tag: "medicine",
    title: {
      zh: "向造船廠借用金屬探傷儀，首度隔著肚皮看見活胎兒",
      en: "A Shipyard Metal-Flaw Detector Imaged the First Living Fetus"
    },
    story: {
      zh: "格拉斯哥產科醫師伊恩·唐納德苦於難以分辨腹水與巨大卵巢腫瘤，1956 年跨界向鍋爐造船廠借來超音波金屬探傷機，掃描病理標本後轉向懷孕病患，開創免於 X 光輻射風險的現代產科超音波診斷。",
      en: "Struggling to tell cysts from fluid in Glasgow, obstetrician Ian Donald borrowed an industrial metal-flaw ultrasonic detector from a boiler firm in 1956. Testing it on tumors and soon pregnant patients birthed radiation-free prenatal ultrasound."
    },
    source: {
      zh: "1956 · 蘇格蘭格拉斯哥與巴布科克-威爾科克斯工廠 · 伊恩·唐納德",
      en: "1956 · Glasgow & Babcock & Wilcox · Ian Donald"
    },
    query: "Ian Donald 1956 Glasgow ultrasound shipyard metal flaw detector fetus Lancet"
  },
  {
    id: "heimlich-maneuver-beagles",
    year: "1974",
    tag: "medicine",
    title: {
      zh: "質疑「拍背救噎」反而把異物震更深，用向上推腹氣流衝出食道",
      en: "Questioning Back Slaps Created the Choking Rescue Thrust"
    },
    story: {
      zh: "1974 年前美國急救手冊規定噎到要大力拍背。胸腔外科醫師亨利·海姆立克懷疑拍背反而會塞得更深，在麻醉米格魯犬身上驗證向上壓迫橫膈膜產生的肺部氣流能瞬間衝出異物，隨即在真實餐廳裡連連救命。",
      en: "Prevailing first aid urged back slaps for choking. In 1974, surgeon Henry Heimlich suspected slaps drove food deeper; using anesthetized beagles, he proved upward thrusts beneath the diaphragm popped blocked airway objects straight out."
    },
    source: {
      zh: "1974 · 美國辛辛那提猶太醫院 · 亨利·海姆立克",
      en: "1974 · Jewish Hospital, Cincinnati · Henry Heimlich"
    },
    query: "Henry Heimlich 1974 maneuver beagles choking Emergency Medicine"
  },
  {
    id: "incubator-coney-island-couney",
    year: "1896",
    tag: "medicine",
    title: {
      zh: "醫院放棄救治早產兒，他卻靠遊樂園賣門票救活約六千五百人",
      en: "Coney Island Carnival Tickets Saved 6,500 Premature Babies"
    },
    story: {
      zh: "19 世紀末多數醫院將早產兒視為無法挽救的弱者。馬丁·庫尼在柏林博覽會與紐約康尼島遊樂園搭建玻璃保溫箱展館，向遊客收門票籌募高昂醫療費並拒向父母收錢，累計成功養活約 6,500 名嬰兒，倒逼醫院引進保溫箱。",
      en: "When mainstream hospitals wrote off premature babies, Martin Couney exhibited infants in glass incubators as paid fairground attractions from Berlin (1896) to Coney Island. Ticket money—not parents’ fees—saved roughly 6,500 babies and changed neonatology."
    },
    source: {
      zh: "1896 · 柏林工業博覽會與紐約康尼島 · 馬丁·庫尼",
      en: "1896 · Berlin & Coney Island, New York · Martin Couney"
    },
    query: "Martin Couney 1896 Coney Island incubator babies premature 6500"
  },
  {
    id: "apgar-score-breakfast",
    year: "1952",
    tag: "medicine",
    title: {
      zh: "醫院餐廳吃早餐被學生一問，隨手寫下守護新生兒的五項清單",
      en: "A Cafeteria Breakfast Question Produced Newborn Medicine's Checklist"
    },
    story: {
      zh: "1952 年一名醫學生在哥倫比亞長老會醫院餐廳吃早餐時問麻醉醫師維吉尼亞·阿普加：「到底怎麼判斷新生兒狀態？」她隨手抓過便條紙寫下心率、呼吸、肌張力、反應與膚色五項滿分十分，成為全球產房必測標準。",
      en: "Over hospital cafeteria breakfast in 1952, a medical student asked anesthesiologist Virginia Apgar how to quickly grade newborns. She jotted five simple 0–2 criteria on a scrap—creating the universal one-minute Apgar score."
    },
    source: {
      zh: "1952 · 紐約哥倫比亞長老會醫院 · 維吉尼亞·阿普加",
      en: "1952 · Columbia-Presbyterian Hospital, New York · Virginia Apgar"
    },
    query: "Virginia Apgar 1952 cafeteria breakfast score newborn five signs"
  },
  {
    id: "endoscope-bozzini-candle",
    year: "1806",
    tag: "medicine",
    title: {
      zh: "被維也納醫界嘲笑成「魔法燈籠」，錫管燭火點燃內視鏡先驅",
      en: "Mocked as a Magic Lantern, a Candle Tube Pioneered Endoscopy"
    },
    story: {
      zh: "1806 年德裔醫師博齊尼打造名為「導光器」的錫筒，藉鏡面將燭光導入耳道、膀胱等體腔。維也納醫學院斥責它只不過是「戲法燈籠」予以封殺；然而這道折光概念領先光纖內視鏡整整一世紀以上。",
      en: "In 1806, Philipp Bozzini built the Lichtleiter, bouncing candlelight through mirrors and tin tubes to peek inside body cavities. Vienna’s medical elite mocked it as a “magic lantern,” decades before modern endoscopy vindicated his idea."
    },
    source: {
      zh: "1806 · 德國法蘭克福與維也納醫學院 · 菲利普·博齊尼",
      en: "1806 · Frankfurt & Vienna · Philipp Bozzini"
    },
    query: "Philipp Bozzini 1806 Lichtleiter endoscope magic lantern Vienna candle"
  },
  {
    id: "eeg-berger-telepathy",
    year: "1924",
    tag: "medicine",
    title: {
      zh: "為了解開妹妹感應到墜馬的謎題，竟錄下人類第一道腦電波",
      en: "Searching for Telepathy Recorded the First Human Brain Waves"
    },
    story: {
      zh: "軍旅墜馬差點喪命那天，遠方妹妹竟突然寄電報關心平安，令漢斯·柏格畢生執著尋找「心靈能量」。1924 年他在耶拿悄悄把銀箔電極貼上患者頭皮，意外在無傷口條件下錄出人類 α 腦波，創立腦電圖學（EEG）。",
      en: "After his sister sensed his near-fatal cavalry accident from miles away, Hans Berger spent years hunting “psychic energy.” In 1924 in Jena, he recorded faint alpha oscillations through an intact human skull—inventing the electroencephalogram (EEG)."
    },
    source: {
      zh: "1924 · 德國耶拿大學精神科 · 漢斯·柏格",
      en: "1924 · University of Jena · Hans Berger"
    },
    query: "Hans Berger 1924 EEG alpha wave telepathy sister accident Jena"
  },
  {
    id: "fmri-ogawa-blood-magnet",
    year: "1990",
    tag: "medicine",
    title: {
      zh: "缺氧血液扭曲磁場的「小瑕疵」，變身觀察大腦思考的窗口",
      en: "Oxygen-Poor Blood Distorted Scans—Inventing Functional MRI"
    },
    story: {
      zh: "1990 年貝爾實驗室研究員小川誠二掃描吸入不同氧氣濃度的小鼠大腦，發現缺氧血紅素會改變局部 MRI 訊號強度。他將這項血氧依賴效應轉化為 BOLD 造影，讓神經科學首次能不注射顯影劑即時觀看大腦活動。",
      en: "Scanning mice breathing varied oxygen levels at Bell Labs in 1990, Seiji Ogawa noticed deoxyhemoglobin subtly distorted MRI magnetic fields. Turning that artifact into BOLD contrast launched noninvasive fMRI brain-activity mapping."
    },
    source: {
      zh: "1990 · 美國貝爾實驗室 · 小川誠二",
      en: "1990 · AT&T Bell Laboratories, New Jersey · Seiji Ogawa"
    },
    query: "Seiji Ogawa 1990 BOLD fMRI Bell Labs oxygen blood magnetic PNAS"
  },
  {
    id: "cochlear-implant-djourno-eyries",
    year: "1957",
    tag: "medicine",
    title: {
      zh: "在全聾患者耳神經旁通入感應電線，他第一次聽見了「蟋蟀聲」",
      en: "A Tiny Induction Coil Let a Deaf Man Hear Crickets Again"
    },
    story: {
      zh: "1957 年巴黎外科醫師埃里耶斯與物理學家朱爾諾為一名完全失聰患者動手術，嘗試把線圈接在聽神經附近送出電脈衝。術後患者雖聽不懂語句，卻首次感知蟋蟀叫聲與節奏，點燃現代人工電子耳希望。",
      en: "During ear surgery on a totally deaf man in Paris in 1957, Charles Eyriès and André Djourno placed an induction wire near his auditory nerve. The patient couldn’t parse speech, yet heard “crickets” and rhythm—igniting the bionic cochlear implant."
    },
    source: {
      zh: "1957 · 法國巴黎 · 查爾斯·埃里耶斯／安德烈·朱爾諾",
      en: "1957 · Paris, France · Charles Eyriès / André Djourno"
    },
    query: "Andre Djourno Charles Eyries 1957 cochlear implant crickets Paris auditory nerve"
  },
  {
    id: "heart-lung-machine-gibbon",
    year: "1953",
    tag: "medicine",
    title: {
      zh: "守著肺栓塞女病患整夜無力回天，耗費 22 年造出人工心肺機",
      en: "One Lost Night Patient Inspired 22 Years Building Heart-Lung Bypass"
    },
    story: {
      zh: "1931 年一位年輕病患在吉本眼前死於致命肺栓塞，逼他發誓要繞過心肺爭取開刀時間。與妻子瑪莉苦熬 22 年並在 IBM 工程支援下，1953 年他在費城藉人工心肺機替 18 歲少女完成史上首例成功開心手術。",
      en: "Haunted by watching a young woman die of pulmonary embolism in 1931, John Gibbon spent 22 years—alongside his wife Maly—building a mechanical bypass. On May 6, 1953, in Philadelphia, his heart-lung machine enabled the first successful open-heart repair."
    },
    source: {
      zh: "1953 · 美國費城傑佛遜醫院 · 約翰·吉本／瑪莉·吉本",
      en: "1953 · Jefferson Medical College Hospital, Philadelphia · John & Maly Gibbon"
    },
    query: "John Gibbon 1953 heart lung machine Cecelia Bavolek Philadelphia 1931"
  },
  {
    id: "balloon-angioplasty-gruentzig",
    year: "1977",
    tag: "medicine",
    title: {
      zh: "在廚房餐桌膠合迷你 PVC 氣球，不開胸即打通堵塞心動脈",
      en: "Kitchen-Table Balloon Catheters Opened a Blocked Heart Artery"
    },
    story: {
      zh: "德國醫師格倫齊格拒絕接受只能鋸開胸骨做繞道手術。他在蘇黎世廚房餐桌上將硬質 PVC 微型氣球黏上導管，1977 年 9 月在患者完全清醒狀態下推進左冠狀動脈充氣擴張，一舉開創微創氣球血管成形術。",
      en: "Working at his Zurich kitchen table with PVC sausage-like balloons glued to catheters, Andreas Grüntzig pushed past skepticism about bursting arteries. In September 1977 he inflated one inside an awake patient’s coronary blockage, launching angioplasty."
    },
    source: {
      zh: "1977 · 瑞士蘇黎世大學醫院 · 安德烈亞斯·格倫齊格",
      en: "1977 · University Hospital Zurich · Andreas Grüntzig"
    },
    query: "Andreas Gruntzig September 1977 Zurich kitchen table balloon angioplasty"
  },
  {
    id: "vesalius-fabrica-galen",
    year: "1543",
    tag: "medicine",
    title: {
      zh: "28 歲教授親自執刀解剖人體，一次修正蓋倫兩百多項舊錯",
      en: "Hands-On Dissections Corrected Over 200 Ancient Anatomy Errors"
    },
    story: {
      zh: "中世紀醫學教授高坐講台唸書、只由理髮師動刀。帕多瓦大學 28 歲的維薩留斯堅持親手解剖人類屍體，發現蓋倫千年前其實多憑猴子與狗推測，於 1543 年出版《人體構造》一次校正逾兩百項解剖謬誤。",
      en: "Traditional professors read Galen aloud while barber-surgeons cut bodies. Stepping down from the lectern, 28-year-old Andreas Vesalius dissected humans himself—correcting over 200 errors rooted in Galen’s animal studies in his 1543 Fabrica."
    },
    source: {
      zh: "1543 · 義大利帕多瓦與巴塞爾出版 · 安德烈亞斯·維薩留斯《人體構造》",
      en: "1543 · Padua / Basel · Andreas Vesalius, De Humani Corporis Fabrica"
    },
    query: "Andreas Vesalius 1543 De Humani Corporis Fabrica Galen 200 errors Padua"
  },
  {
    id: "stents-palmaz-scaffolding",
    year: "1985",
    tag: "medicine",
    title: {
      zh: "受工業擴張鐵絲網啟發，發明撐開脆弱血管的金屬支架",
      en: "Expanded Metal Mesh Inspired the Balloon-Expandable Stent"
    },
    story: {
      zh: "氣球擴張血管後常在數週內彈性回縮再度堵塞。阿根廷放射科醫師帕爾瑪斯借鏡建築用擴張金屬網板概念，改良出可由氣球撐開而不縮短的開槽不鏽鋼網管支架，1985 年提出專利申請，開啟血管支架時代。",
      en: "Angioplasty opened arteries, yet vessels often recoiled shut. Drawing on diamond-slotted industrial metal mesh, Julio Palmaz crafted a balloon-expandable stainless-steel vascular stent that kept its length—filing the landmark patent in 1985."
    },
    source: {
      zh: "1985 · 美國德州大學聖安東尼奧醫學中心 · 胡利奧·帕爾瑪斯",
      en: "1985 · UT Health San Antonio · Julio Palmaz"
    },
    query: "Julio Palmaz 1985 vascular stent expandable metal mesh patent San Antonio"
  },
  {
    id: "pascaline-tax-collector",
    year: "1642",
    tag: "computing",
    title: {
      zh: "為了幫父親少算一點稅，十九歲少年造出機械加法器",
      en: "A Mechanical Adder Built to Spare a Tax Collector"
    },
    story: {
      zh: "布萊茲・巴斯卡見父親每晚為了魯昂地區繁複的舊制稅務進位算到精疲力竭，著手打造以齒輪進位的「巴斯卡加法器」。這台原本為省力而生的銅殼箱，成為早期可實際運作的機械計算原型。",
      en: "Watching his father exhaust himself over Rouen's tangled tax accounts, nineteen-year-old Blaise Pascal built a geared adding machine with automatic carry. What began as relief from tedious bookkeeping became an early working milestone of mechanical computation."
    },
    source: {
      zh: "1642 · 法國魯昂 · 布萊茲・巴斯卡 / Pascaline",
      en: "1642 · Rouen, France · Blaise Pascal / Pascaline"
    },
    query: "Blaise Pascal 1642 Pascaline mechanical calculator Rouen tax collector"
  },
  {
    id: "leibniz-binary-hexagram",
    year: "1703",
    tag: "computing",
    title: {
      zh: "在《易經》六十四卦中看見 0 與 1 的二進位算術",
      en: "Seeing 0 and 1 Reflected in I Ching Hexagrams"
    },
    story: {
      zh: "萊布尼茲早已構思僅用 0 與 1 運算的二進位系統；收到傳教士白晉寄來邵雍《易經》卦圖後，他驚覺陰陽爻與二進位序列高度契合，隨即於 1703 年正式發表論文，替日後所有數位電路奠下數制語言。",
      en: "After missionary Joachim Bouvet sent him Shao Yong's I Ching hexagram chart, Gottfried Leibniz saw broken and solid lines mirroring his own base-two arithmetic. In 1703 he published the foundational paper on binary numbers that underpins modern digital logic."
    },
    source: {
      zh: "1703 · 德國／法國科學院 · 哥特佛萊德・萊布尼茲",
      en: "1703 · French Academy of Sciences · Gottfried Wilhelm Leibniz"
    },
    query: "Leibniz 1703 binary arithmetic Explication I Ching Bouvet"
  },
  {
    id: "boole-laws-of-thought",
    year: "1854",
    tag: "computing",
    title: {
      zh: "把人類推理壓縮成 0 與 1 代數的冷門哲學著作",
      en: "Reducing Human Logic to an Algebra of 0 and 1"
    },
    story: {
      zh: "自學成才的英國數學家喬治・布林出版《思維法則》，將真與假、且與或改寫為符號代數運算。這套在十九世紀看似純粹抽象的數學遊戲，近一世紀後成為所有邏輯閘與搜尋條件的骨幹。",
      en: "Self-taught mathematician George Boole published An Investigation of the Laws of Thought, encoding true, false, and deduction as algebraic equations. Seemingly abstract in 1854, Boolean algebra became the silent grammar behind logic gates and search queries."
    },
    source: {
      zh: "1854 · 愛爾蘭科克大學 · 喬治・布林",
      en: "1854 · Queen's College Cork · George Boole"
    },
    query: "George Boole 1854 Laws of Thought Boolean algebra"
  },
  {
    id: "hollerith-census-tabulator",
    year: "1890",
    tag: "computing",
    title: {
      zh: "電氣探針讀穿紙卡，把美國人口普查從八年縮成一年",
      en: "Electrical Pins Cutting the U.S. Census From Eight Years to One"
    },
    story: {
      zh: "面對 1880 年普查花費近八年仍難消化的人口資料，赫爾曼・霍勒里斯改用彈簧金屬針偵測打孔紙卡並驅動計數錶盤。這套機電統計機讓 1890 年普查初步統計在數週內出爐，他創立的公司日後併入 IBM。",
      en: "With the 1880 U.S. census taking nearly eight years to hand-tally, Herman Hollerith built an electromechanical tabulator using spring-loaded pins to read punched cards into clock-like dials. It delivered the 1890 headcount in weeks, launching the firm that evolved into IBM."
    },
    source: {
      zh: "1890 · 美國人口普查局 · 赫爾曼・霍勒里斯",
      en: "1890 · U.S. Census Office · Herman Hollerith"
    },
    query: "Herman Hollerith 1890 US census tabulating machine punched cards"
  },
  {
    id: "godel-incompleteness-theorem",
    year: "1931",
    tag: "computing",
    title: {
      zh: "用質數替公式編號，證明數學系統永遠存在盲區",
      en: "Prime-Number Encoding Proved Formal Math Has Limits"
    },
    story: {
      zh: "庫爾特・哥德爾巧用質因數分解，把每個邏輯命題編譯成唯一整數（「哥德爾數」），讓算術系統得以談論自身。他證明任何足夠強大且一致的公理系統，都必然存在無法在系統內證明的真命題。",
      en: "Kurt Gödel mapped formal statements to unique integers via prime factorization, allowing arithmetic to refer to itself. His 1931 incompleteness theorems proved that no consistent system rich enough for arithmetic can prove every truth within it."
    },
    source: {
      zh: "1931 · 奧地利維也納大學 · 庫爾特・哥德爾",
      en: "1931 · University of Vienna · Kurt Gödel"
    },
    query: "Kurt Godel 1931 incompleteness theorems Godel numbering"
  },
  {
    id: "church-lambda-calculus",
    year: "1936",
    tag: "computing",
    title: {
      zh: "只靠匿名函式替換，就寫下整座可計算世界的文法",
      en: "Building All of Computation From Anonymous Functions"
    },
    story: {
      zh: "阿隆佐・邱奇試圖重塑數學邏輯基礎時提出「λ 演算」，僅憑函式定義與變數套用便能表達所有有效運算。這套純紙面符號系統，日後成為函數式程式語言與現代編譯器理論的源頭。",
      en: "While reworking logical foundations at Princeton, Alonzo Church introduced the lambda calculus, expressing every computable process through function abstraction and substitution alone. That spare notation became the theoretical bedrock of functional programming languages."
    },
    source: {
      zh: "1936 · 美國普林斯頓大學 · 阿隆佐・邱奇",
      en: "1936 · Princeton University · Alonzo Church"
    },
    query: "Alonzo Church 1936 lambda calculus Entscheidungsproblem"
  },
  {
    id: "turing-universal-machine",
    year: "1936",
    tag: "computing",
    title: {
      zh: "為了解答數學判定難題，順手在紙上造出萬用電腦",
      en: "Solving a Logic Puzzle Invented the Universal Computer"
    },
    story: {
      zh: "為了否定希爾伯特的「判定問題」，艾倫・圖靈設想出一台只靠紙帶與讀寫頭運作的抽象機器，並證明只要把規則也寫上紙帶，同一台機器就能模擬任何演算法。通用儲存程式電腦的靈魂就此誕生。",
      en: "To disprove David Hilbert's Entscheidungsproblem, Alan Turing imagined a simple tape-reading machine—and realized one universal version could simulate any other by reading its rules as data. His paper defined the blueprint for general-purpose programmable computers."
    },
    source: {
      zh: "1936 · 英國劍橋大學 · 艾倫・圖靈",
      en: "1936 · University of Cambridge · Alan Turing"
    },
    query: "Alan Turing 1936 On Computable Numbers universal Turing machine"
  },
  {
    id: "atanasoff-roadhouse-draft",
    year: "1937",
    tag: "computing",
    title: {
      zh: "冬季狂飆三百公里，在州界小酒館餐巾紙上草擬電子電腦",
      en: "Sketching Electronic Binary Computing at a Roadside Bar"
    },
    story: {
      zh: "約翰・阿塔納索夫苦於線性聯立方程耗時，寒冬夜裡一口氣開了三百多公里跨過密西西比河，在路邊酒館的雞尾酒餐巾上寫下四條原則：電子元件、二進位、電容更新記憶體與直接邏輯運算。這催生了早期電子計算機 ABC。",
      en: "Frustrated by slow linear-equation solvers, John Atanasoff drove nearly 200 miles one winter night into Illinois and jotted four ideas on a roadhouse napkin: electronics, binary digits, refreshed capacitor memory, and direct logic. Those notes led to the Atanasoff-Berry Computer."
    },
    source: {
      zh: "1937 · 美國愛荷華州立學院 · 約翰・阿塔納索夫",
      en: "1937 · Iowa State College · John Vincent Atanasoff"
    },
    query: "John Atanasoff 1937 roadhouse napkin ABC computer binary"
  },
  {
    id: "zuse-z3-film-strip",
    year: "1941",
    tag: "computing",
    title: {
      zh: "戰時買不到打孔卡，只好把程式打洞在廢棄電影膠捲上",
      en: "Punching Programs Onto Discarded 35mm Movie Film"
    },
    story: {
      zh: "德國工程師康拉德・楚澤於戰時缺乏紙卡耗材，靈機一動回收 35 毫米電影底片打孔儲存指令，打造出以兩千多顆繼電器運作的 Z3。它成為史上第一台可程式化、具備完整二進位浮點運算的實用機電電腦。",
      en: "Short on punched-card stock in wartime Berlin, Konrad Zuse perforated discarded 35mm celluloid film to feed instructions into his relay-based Z3. Completed in 1941, it became the first working programmable electromechanical binary floating-point computer."
    },
    source: {
      zh: "1941 · 德國柏林 · 康拉德・楚澤 / Z3",
      en: "1941 · Berlin, Germany · Konrad Zuse / Z3"
    },
    query: "Konrad Zuse 1941 Z3 35mm film programmable computer"
  },
  {
    id: "colossus-bletchley-park",
    year: "1943",
    tag: "computing",
    title: {
      zh: "把一千五百支真空管「不關機」，造出破譯密碼的巨像機",
      en: "Keeping 1,500 Vacuum Tubes Powered On Broke Lorenz Ciphers"
    },
    story: {
      zh: "郵局工程師湯米・弗勞爾斯面對高層擔憂真空管易燒毀，點破故障主因其實是反覆開關機的熱衝擊，甚至自掏腰包採購零件打造 Colossus。全天候通電的電子巨機將原本耗時數週的德軍勞倫茲密碼破譯壓縮到數小時。",
      en: "When officials balked at using over a thousand fragile vacuum tubes, Post Office engineer Tommy Flowers argued that thermal cycling—not operation—killed tubes, and helped fund parts himself. Left powered continuously, Colossus slashed Lorenz cipher cracking from weeks to hours."
    },
    source: {
      zh: "1943 · 英國布萊切利園 · 湯米・弗勞爾斯 / Colossus",
      en: "1943 · Bletchley Park, UK · Tommy Flowers / Colossus"
    },
    query: "Tommy Flowers 1943 Colossus Bletchley Park Lorenz vacuum tubes"
  },
  {
    id: "von-neumann-edvac-draft",
    year: "1945",
    tag: "computing",
    title: {
      zh: "一份未定稿的技術草案，讓程式與資料住進同一片記憶體",
      en: "An Unfinished Draft Put Code and Data in One Memory"
    },
    story: {
      zh: "在 ENIAC 團隊仍靠人工插拔電線換程式之際，約翰・馮紐曼執筆流出《EDVAC 報告初稿》，清楚整理出「儲存程式」架構：指令與數值共用記憶體，由運算單元依序讀取。此架構主導電腦設計逾七十年。",
      en: "While ENIAC still had to be rewired manually for each job, John von Neumann circulated the unfinished First Draft of a Report on the EDVAC outlining a shared memory for both data and instructions. That stored-program design still shapes nearly every computer today."
    },
    source: {
      zh: "1945 · 美國摩爾電機學院 · 約翰・馮紐曼與 EDVAC 團隊",
      en: "1945 · Moore School of Electrical Engineering · John von Neumann / EDVAC"
    },
    query: "John von Neumann 1945 First Draft of a Report on the EDVAC stored program"
  },
  {
    id: "transistor-bell-labs",
    year: "1947",
    tag: "computing",
    title: {
      zh: "場效放大實驗屢次失敗，改用金箔與鍺晶體擦出電晶體",
      en: "A Failed Amplifier Experiment Yielded the First Transistor"
    },
    story: {
      zh: "貝爾實驗室的巴丁與布拉頓原本想做出矽場效放大器卻受表面狀態阻礙，改用削尖塑膠楔子把兩片極近的金箔壓上鍺晶體表面，意外實現顯著訊號放大。這個粗糙原型迅速取代易碎燙手的真空管。",
      en: "Blocked by surface-charge effects in a proposed field-effect amplifier, John Bardeen and Walter Brattain pressed two closely spaced gold-foil strips against a germanium slab using a plastic wedge. The makeshift point-contact transistor amplified signals cleanly, launching solid-state electronics."
    },
    source: {
      zh: "1947 · 美國貝爾實驗室 · 巴丁、布拉頓與蕭克利",
      en: "1947 · Bell Labs · Bardeen, Brattain & Shockley"
    },
    query: "Bardeen Brattain 1947 point-contact transistor germanium Bell Labs"
  },
  {
    id: "shannon-information-theory",
    year: "1948",
    tag: "computing",
    title: {
      zh: "把文字、聲音與雜訊通通折算成「位元」的通訊聖經",
      en: "Turning Words, Sound, and Noise Into Measurable Bits"
    },
    story: {
      zh: "克勞德・香農發表《通訊的數學理論》，採用同事杜基提議的縮寫「bit」作為資訊單位，並算出雜訊通道的傳輸極限。這篇論文證明只要善加編碼，所有訊息都能以 0 與 1 無失真地跨越地球與深空。",
      en: "In his 1948 paper A Mathematical Theory of Communication, Claude Shannon popularized John Tukey's term 'bit' and derived the exact capacity limit of noisy channels. It showed that text, voice, and images could all be digitized and transmitted reliably."
    },
    source: {
      zh: "1948 · 美國貝爾實驗室 · 克勞德・香農",
      en: "1948 · Bell Labs · Claude Shannon"
    },
    query: "Claude Shannon 1948 Mathematical Theory of Communication bit entropy"
  },
  {
    id: "manchester-baby-crt",
    year: "1948",
    tag: "computing",
    title: {
      zh: "借用雷達陰極射線管的殘影，跑起史上第一支記憶體程式",
      en: "Radar Screen Afterglow Ran the First Stored Program"
    },
    story: {
      zh: "弗雷迪・威廉斯與湯姆・基爾本把雷達用陰極射線管當成靜電記憶體（威廉斯管），讓螢幕光點暫存 0 與 1。1948 年 6 月，曼徹斯特「Baby」實驗機成功自記憶體執行 17 行因數程式，耗時 52 分鐘算出答案。",
      en: "Freddie Williams and Tom Kilburn repurposed radar cathode-ray tubes to hold bits as glowing electrostatic dots. On June 21, 1948, the Manchester Baby executed a 17-instruction factoring program directly from memory—the first electronic stored-program run."
    },
    source: {
      zh: "1948 · 英國曼徹斯特大學 · 威廉斯、基爾本 / Manchester Baby",
      en: "1948 · University of Manchester · Williams, Kilburn / Manchester Baby"
    },
    query: "Manchester Baby 1948 Williams tube first stored program computer"
  },
  {
    id: "ferrite-core-memory",
    year: "1949",
    tag: "computing",
    title: {
      zh: "用銅線串起數萬顆迷你鐵氧體甜甜圈，撐起二十年主記憶體",
      en: "Threading Tiny Magnetic Donuts Built Early Random-Access Memory"
    },
    story: {
      zh: "為解決電腦記憶體脆弱且慢速的瓶頸，王安於 1949 年提出脈衝磁性儲存構想，麻省理工的傑・福雷斯特隨後織出三維交叉導線的「磁芯記憶體」陣列。這套斷電不失憶的金屬網格，主宰了電腦主記憶體約二十年。",
      en: "Seeking reliable fast memory, An Wang patented magnetic pulse-transfer storage in 1949, and MIT's Jay Forrester wove tiny ferrite rings into a 3D grid of intersecting wires. Non-volatile magnetic core memory dominated computer RAM for roughly two decades."
    },
    source: {
      zh: "1949 · 美國哈佛／麻省理工 · 王安與傑・福雷斯特",
      en: "1949 · Harvard & MIT · An Wang / Jay Forrester"
    },
    query: "magnetic core memory 1949 An Wang 1951 Jay Forrester Whirlwind"
  },
  {
    id: "hamming-error-correcting-code",
    year: "1950",
    tag: "computing",
    title: {
      zh: "受夠週末機器因單一位元出錯停擺，工程師寫出自我修復碼",
      en: "Weekend Computer Crashes Inspired Self-Correcting Codes"
    },
    story: {
      zh: "理查・漢明常在週五把程式丟進貝爾實驗室的繼電器電腦，卻總在週一發現機器一偵測到單一位元錯誤就立刻停機。惱火的他反問：「既然機器知道錯了，為何不順便找出位置修好？」漢明碼由此誕生。",
      en: "Annoyed when Bell Labs' relay computer halted all weekend over a single bit error, Richard Hamming wondered why a machine able to detect an error couldn't also locate and fix it. His 1950 Hamming code enabled data to repair itself on the fly."
    },
    source: {
      zh: "1950 · 美國貝爾實驗室 · 理查・漢明",
      en: "1950 · Bell Labs · Richard Hamming"
    },
    query: "Richard Hamming 1950 error correcting code Bell Labs"
  },
  {
    id: "huffman-coding-exam",
    year: "1952",
    tag: "computing",
    title: {
      zh: "為了逃避一場資訊理論期末考，學生順手證明最優壓縮法",
      en: "Dodging a Tough Final Exam Yielded Optimal Compression"
    },
    story: {
      zh: "麻省理工教授法諾讓學生二選一：考難度極高的期末考，或解出「最短二進位編碼」懸案。大衛・霍夫曼苦思數月一度放棄，準備回頭背書時靈光乍現改從最低頻字元由底向上建樹，解出連教授都沒能證明的最優編碼。",
      en: "MIT professor Robert Fano offered students a choice: sit a brutal final exam or solve the optimal binary-code problem. Nearly ready to give up and cram, David Huffman reversed direction—building the tree bottom-up from the rarest symbols—and discovered Huffman coding."
    },
    source: {
      zh: "1952 · 美國麻省理工學院 · 大衛・霍夫曼",
      en: "1952 · MIT · David A. Huffman"
    },
    query: "David Huffman 1952 Huffman coding MIT Fano final exam"
  },
  {
    id: "hard-disk-drive-ramac",
    year: "1956",
    tag: "computing",
    title: {
      zh: "五十片兩呎寬磁碟重達一噸，只為了儲存不到 4 MB 資料",
      en: "One Ton of Spinning Platters Held Under 4 Megabytes"
    },
    story: {
      zh: "IBM 聖荷西實驗室為了取代慢速磁帶，打造出由五十片 24 吋鋁盤組成、靠氣墊讀寫頭隨機存取的 RAMAC 硬碟。這台得靠貨機吊運的一噸巨物僅容納 3.75 MB，卻開啟了現代資料儲存產業。",
      en: "To beat linear tape delays, IBM San Jose engineers built the 350 RAMAC drive with fifty spinning 24-inch platters and a floating read-write head. Weighing over a ton and loaded onto planes by forklift, its 3.75 MB launched the modern hard-drive era."
    },
    source: {
      zh: "1956 · 美國聖荷西 · IBM 350 RAMAC",
      en: "1956 · San Jose, California · IBM 350 RAMAC"
    },
    query: "IBM 350 RAMAC 1956 first hard disk drive 50 platters"
  },
  {
    id: "kilby-summer-vacation-ic",
    year: "1958",
    tag: "computing",
    title: {
      zh: "全公司放暑假獨自留守的新員工，用鍺片焊出積體電路",
      en: "Alone During Summer Break, a New Hire Built the Microchip"
    },
    story: {
      zh: "剛進德州儀器的傑克・基爾比尚未享有特休假，在空蕩蕩的實驗室裡想到把電晶體、電阻與電容全刻進同一塊半導體。他的鍺片原型拖著飛線略顯粗糙，隔年羅伯特・諾伊斯補上平面矽製程，讓現代晶片正式量產。",
      en: "Without enough seniority for Texas Instruments' company-wide summer vacation, newcomer Jack Kilby stayed in an empty lab and integrated transistors, resistors, and capacitors onto one germanium slice. Robert Noyce's planar silicon design in 1959 made mass-produced microchips possible."
    },
    source: {
      zh: "1958 · 美國達拉斯／矽谷 · 傑克・基爾比與羅伯特・諾伊斯",
      en: "1958 · Texas Instruments & Fairchild · Jack Kilby / Robert Noyce"
    },
    query: "Jack Kilby 1958 integrated circuit summer vacation Robert Noyce"
  },
  {
    id: "magstripe-ironing-board",
    year: "1960",
    tag: "computing",
    title: {
      zh: "磁帶怎麼都黏不上塑膠證件，最後靠家裡的熨斗燙平成功",
      en: "A Household Clothes Iron Fixed the First Magnetic Stripe Card"
    },
    story: {
      zh: "IBM 工程師佛瑞斯特・帕里受託將磁帶貼進中情局識別卡，試了各式膠水卻一再脫落或扭曲。回家抱怨時，太太桃樂絲直接把磁帶放上燙衣板用熨斗一壓，平順熔合進塑膠卡面，催生了全球通用的信用卡磁條。",
      en: "IBM engineer Forrest Parry failed repeatedly to glue magnetic tape cleanly onto plastic ID cards for a CIA project. When he complained at home, his wife Dorothea grabbed a household clothes iron and pressed the strip flush into the plastic—birthing the magnetic stripe card."
    },
    source: {
      zh: "1960 · 美國 IBM · 佛瑞斯特與桃樂絲・帕里",
      en: "1960 · IBM · Forrest & Dorothea Parry"
    },
    query: "Forrest Parry 1960 magnetic stripe card wife iron IBM"
  },
  {
    id: "apollo-guidance-rope-memory",
    year: "1966",
    tag: "computing",
    title: {
      zh: "把登月軟體一針一線「編織」進銅線磁環裡的唯讀記憶體",
      en: "Textile Workers Literally Wove Apollo's Flight Software"
    },
    story: {
      zh: "為了確保阿波羅導航電腦在劇烈震動與輻射下絕不漏失位元，麻省理工團隊採用「核心繩索記憶體」：銅線穿過磁芯代表 1、繞過代表 0。熟練紡織女工手工編織的這套韌體（暱稱 LOL 記憶體），把人類安全送上月球。",
      en: "To survive launch vibration and space radiation, MIT's Apollo Guidance Computer stored code in core rope memory, where copper wire threaded through a magnetic ring meant 1 and bypassed it meant 0. Skilled textile workers hand-wove the software nicknamed 'LOL memory' that guided Apollo 11."
    },
    source: {
      zh: "1966 · 美國麻省理工／雷神 · 阿波羅導航電腦團隊",
      en: "1966 · MIT Instrumentation Lab & Raytheon · Apollo Guidance Computer"
    },
    query: "Apollo Guidance Computer 1966 core rope memory LOL memory weavers"
  },
  {
    id: "dennard-single-transistor-dram",
    year: "1966",
    tag: "computing",
    title: {
      zh: "一顆電晶體配一顆小電容，把笨重磁芯換成高密度 DRAM",
      en: "One Transistor and a Capacitor Replaced Bulky Core Memory"
    },
    story: {
      zh: "IBM 研究員羅伯特・丹納德構思出極簡記憶單元：僅用一顆電晶體控制一顆微電容，靠週期性「補電」保住資料。這套動態隨機存取記憶體（DRAM）將記憶體體積壓縮數千倍，成為個人電腦與伺服器的標準配置。",
      en: "IBM researcher Robert Dennard realized a single transistor paired with a tiny capacitor could store a bit as charge—if refreshed periodically before leaking away. DRAM shrank memory size and cost dramatically, becoming the mainstay of modern RAM."
    },
    source: {
      zh: "1966 · 美國紐約州約克鎮 · 羅伯特・丹納德 / IBM",
      en: "1966 · IBM Research · Robert Dennard"
    },
    query: "Robert Dennard 1966 DRAM single transistor capacitor IBM"
  },
  {
    id: "ccd-sensor-bubble-memory",
    year: "1969",
    tag: "computing",
    title: {
      zh: "一小時黑板腦力激盪想做記憶體，卻造出數位相機的心臟",
      en: "Chasing New Memory on a Chalkboard Yielded the Digital Camera Eye"
    },
    story: {
      zh: "貝爾實驗室要求威拉德・波義耳與喬治・史密斯在一小時內想出能抗衡磁泡記憶體的新概念。兩人隨手畫出靠電荷轉移運作的 CCD 元件；它沒取代磁泡記憶體，卻因對光子極度靈敏而革命了數位攝影與哈伯太空望遠鏡。",
      en: "Asked to rival magnetic bubble memory, Bell Labs physicists Willard Boyle and George Smith sketched the charge-coupled device (CCD) in roughly an hour on a chalkboard. Rather than replacing memory chips, its sensitivity to light powered digital photography and the Hubble telescope."
    },
    source: {
      zh: "1969 · 美國貝爾實驗室 · 波義耳與史密斯",
      en: "1969 · Bell Labs · Willard Boyle & George Smith"
    },
    query: "Willard Boyle George Smith 1969 CCD invention Bell Labs chalkboard"
  },
  {
    id: "laser-printer-xerox-ears",
    year: "1969",
    tag: "computing",
    title: {
      zh: "主管不看好改裝影印機，工程師暗中架起雷射轉鏡做出列印革命",
      en: "Bootlegging a Laser Inside a Photocopier Invented Crisp Printing"
    },
    story: {
      zh: "全錄工程師蓋瑞・史塔克韋瑟覺得光纖影印太慢，提議直接用雷射光束掃過旋轉多面鏡繪製感光鼓。即便計畫曾遭主管勸退，他在暗地與轉赴 PARC 後持續驗證，催生出改變辦公室出版業的雷射印表機。",
      en: "Finding optical copying too slow, Xerox engineer Gary Starkweather proposed scanning a laser off a spinning mirror drum straight onto a copier's photosensitive surface. After transferring to Xerox PARC, his stubborn side project became the first laser printer."
    },
    source: {
      zh: "1969 · 美國全錄 / PARC · 蓋瑞・史塔克韋瑟",
      en: "1969 · Xerox & PARC · Gary Starkweather"
    },
    query: "Gary Starkweather 1969 Xerox laser printer EARS PARC"
  },
  {
    id: "intel-4004-calculator",
    year: "1971",
    tag: "computing",
    title: {
      zh: "日本廠商訂做十二顆計算機晶片，卻濃縮出史上首款通用微處理器",
      en: "A Custom Calculator Order Condensed Into the First Microprocessor"
    },
    story: {
      zh: "日本 Busicom 公司原委託英特爾設計十二顆專用桌機晶片；泰德・霍夫、史坦・梅佐、費德里科・法金與島正敏將邏輯濃縮為單顆可程式化的 4 位元晶片，並回購外部銷售權，Intel 4004 悄悄開啟個人運算年代。",
      en: "Japan's Busicom commissioned twelve bespoke calculator chips from Intel. Ted Hoff, Stan Mazor, Federico Faggin, and Busicom's Masatoshi Shima collapsed the design into one programmable 4-bit chip—the Intel 4004—igniting the microprocessor era."
    },
    source: {
      zh: "1971 · 美國加州聖塔克拉拉 · Intel / Busicom 4004",
      en: "1971 · Santa Clara, California · Intel / Busicom 4004"
    },
    query: "Intel 4004 1971 Busicom Faggin Hoff Shima microprocessor"
  },
  {
    id: "floppy-disk-ibm-microcode",
    year: "1971",
    tag: "computing",
    title: {
      zh: "原本只為了替大型主機載入診斷微碼，意外催生可攜式磁片",
      en: "A Read-Only Boot Disk Became Personal Storage's First Icon"
    },
    story: {
      zh: "IBM 為了解決 System/370 大型主機斷電後須重載控制微碼的麻煩，艾倫・舒加特團隊造出可寄送的 8 吋唯讀軟碟。很快工程師將其升級為可讀寫媒介，軟碟圖示至今仍高掛在「儲存」按鈕上。",
      en: "Seeking a cheap way to mail diagnostic microcode for IBM System/370 mainframes, Alan Shugart's team created an 8-inch read-only flexible disk. Quickly made writable, the floppy disk gave early users portable storage and left its silhouette on save buttons worldwide."
    },
    source: {
      zh: "1971 · 美國加州聖荷西 · IBM / 艾倫・舒加特團隊",
      en: "1971 · San Jose, California · IBM / Alan Shugart Team"
    },
    query: "IBM 1971 8-inch floppy disk System 370 microcode Alan Shugart"
  },
  {
    id: "ethernet-alohanet-memo",
    year: "1973",
    tag: "computing",
    title: {
      zh: "借鑑夏威夷無線電的撞車禮讓法，用同軸電纜織出乙太網路",
      en: "Borrowing Hawaiian Radio Rules Wired the Modern Office"
    },
    story: {
      zh: "鮑勃・梅特卡夫為串連 PARC 辦公室數百台電腦，把夏威夷島際無線網路 ALOHAnet 的「偵測碰撞後隨機退避」演算法套進同一條同軸電纜，並取名「乙太」。這份手繪草圖奠定了數十億個區域網路埠口的通訊基礎。",
      en: "Tasked with linking hundreds of Xerox PARC machines, Bob Metcalfe adapted the collision-and-backoff trick from Hawaii's wireless ALOHAnet onto a shared coaxial cable he named Ethernet. His hand-drawn 1973 memo still anchors local-area networking."
    },
    source: {
      zh: "1973 · 美國全錄 PARC · 鮑勃・梅特卡夫與大衛・波格斯",
      en: "1973 · Xerox PARC · Bob Metcalfe & David Boggs"
    },
    query: "Bob Metcalfe 1973 Ethernet memo ALOHAnet Xerox PARC"
  },
  {
    id: "xerox-alto-forgotten-gem",
    year: "1973",
    tag: "computing",
    title: {
      zh: "領先時代十年的工作站，卻被總部當成展示品錯失個人電腦霸權",
      en: "A Workstation Decade Ahead, Missed by Its Own Corporate Parent"
    },
    story: {
      zh: "全錄 PARC 在 1973 年就組裝出兼具滑鼠、點陣直立螢幕、乙太網路與視窗介面的 Alto，甚至成為日後麥金塔與 Windows 的靈感泉源。但擅長影印機租賃的全錄高層始終未能把這批「未來樣機」轉化為大眾商品。",
      en: "In 1973 Xerox PARC built the Alto—complete with a bitmapped display, mouse, Ethernet, and early graphical windows. Though it inspired both Macintosh and Windows after famous 1979 demos, Xerox executives geared toward copier leases never seized the mass-market shift."
    },
    source: {
      zh: "1973 · 美國加州帕羅奧圖 · Xerox PARC / Alto",
      en: "1973 · Palo Alto, California · Xerox PARC / Alto"
    },
    query: "Xerox Alto 1973 PARC GUI personal computer missed opportunity"
  },
  {
    id: "flash-memory-masuoka",
    year: "1980",
    tag: "computing",
    title: {
      zh: "自願加班研發的浮閘記憶晶片，因清除像相機閃光燈得名 Flash",
      en: "A Side-Project Memory Chip Named After a Camera Flash"
    },
    story: {
      zh: "東芝工程師舛岡富士雄未受上層大力支持仍堅持投入非揮發性記憶體，在 1980 年發明可整區塊電氣抹除的浮閘架構（1984 年公開）。同事有泉庄司覺得一口氣清空資料如同相機閃光，隨口建議命名為「Flash」。",
      en: "Working with limited backing at Toshiba, Fujio Masuoka invented floating-gate memory in 1980 (unveiled 1984) that erased entire blocks electronically without losing power. Colleague Shoji Ariizumi likened the instant erase to a camera flash, coining the term flash memory."
    },
    source: {
      zh: "1980 · 日本川崎 · 東芝 / 舛岡富士雄",
      en: "1980 · Kawasaki, Japan · Toshiba / Fujio Masuoka"
    },
    query: "Fujio Masuoka 1980 flash memory Toshiba Shoji Ariizumi"
  },
  {
    id: "risc-reduced-instructions",
    year: "1981",
    tag: "computing",
    title: {
      zh: "反其道砍掉複雜指令，證明極簡處理器反而跑得更快更省電",
      en: "Trimming Complex Instructions Made Processors Run Faster"
    },
    story: {
      zh: "當主流晶片廠競相塞進數百條肥大微指令時，柏克萊大衛・派特森與史丹佛約翰・軒尼詩卻發現編譯器幾乎只用到其中少數簡單操作。這套簡化指令集（RISC）理念反向重塑晶片設計，成為今日手機與雲端架構的靈魂。",
      en: "While chipmakers piled hundreds of elaborate instructions onto CPUs, David Patterson at Berkeley and John Hennessy at Stanford noted compilers rarely used most of them. Stripping back to fast, uniform instructions launched RISC—and shaped modern mobile and cloud silicon."
    },
    source: {
      zh: "1981 · 美國柏克萊與史丹佛 · 派特森與軒尼詩",
      en: "1981 · UC Berkeley & Stanford · Patterson & Hennessy"
    },
    query: "David Patterson John Hennessy 1981 RISC architecture Berkeley Stanford"
  },
  {
    id: "arm-acorn-ceramic-power",
    year: "1985",
    tag: "computing",
    title: {
      zh: "忘記接通電源線，這顆極簡 RISC 晶片竟靠訊號漏電開機運作",
      en: "A Tiny RISC Chip Booted Without Its Power Pin Connected"
    },
    story: {
      zh: "英國 Acorn 團隊蘇菲・威爾森與史蒂夫・佛伯測試首顆 ARM1 晶片時，驚訝發現電流錶竟然顯示「零安培」卻照常執行 BASIC。拆檢才知電源接腳根本未接通，全晶片單靠邏輯腳位洩漏的微弱電流就跑起來，極致省電名聲就此傳開。",
      en: "Testing the first ARM1 chip in 1985, Acorn engineers Sophie Wilson and Steve Furber stared at an ammeter reading zero amps—yet the processor calmly ran BASIC. A wiring flaw had left power disconnected; the design was so frugal it booted purely on leakage current from signal pins."
    },
    source: {
      zh: "1985 · 英國劍橋 · Acorn / 威爾森與佛伯",
      en: "1985 · Cambridge, UK · Acorn / Wilson & Furber"
    },
    query: "ARM1 1985 Acorn Steve Furber Sophie Wilson zero power leakage current"
  },
  {
    id: "ssd-nand-consumer-shift",
    year: "1991",
    tag: "computing",
    title: {
      zh: "賣給 IBM 的 20 MB 固態硬碟要價千美元，拉開無轉盤儲存序幕",
      en: "A $1,000 20-Megabyte Flash Drive Launched the SSD Shift"
    },
    story: {
      zh: "SanDisk（當時仍稱 SunDisk）於 1991 年出貨一顆 20 MB、2.5 吋快閃固態硬碟給 IBM ThinkPad，單價約一千美元。雖然初期昂貴脆弱，這顆沒有任何旋轉馬達與磁頭的矽片盒，逐步改寫了筆電與伺服器的存取速度。",
      en: "In 1991 SanDisk (then SunDisk) shipped a 20-megabyte 2.5-inch flash SSD to IBM for roughly $1,000 to slot into early ThinkPads. Costly at first, that motor-free slab of silicon started the long replacement of spinning hard disks."
    },
    source: {
      zh: "1991 · 美國加州 · SanDisk / IBM ThinkPad",
      en: "1991 · California · SanDisk / IBM ThinkPad"
    },
    query: "SanDisk SunDisk 1991 20MB flash SSD IBM 1000 dollars"
  },
  {
    id: "wifi-csiro-black-holes",
    year: "1992",
    tag: "computing",
    title: {
      zh: "找尋蒸發黑洞的電波演算法，意外解決了室內 Wi-Fi 多重反射",
      en: "Hunting Evaporating Black Holes Solved Indoor Wi-Fi Echoes"
    },
    story: {
      zh: "澳洲聯邦科學與工業研究組織（CSIRO）約翰・歐沙利文原本以快速傅立葉轉換尋找微小黑洞爆炸訊號，沒找到黑洞，卻意外獲得清除電波牆壁反射干擾的利器。這套技術隨後成為 IEEE 802.11 Wi-Fi 高速傳輸關鍵。",
      en: "Australian radio astronomer John O'Sullivan never caught the exploding mini-black holes his Fourier math was built to spot. Instead, his team realized the same signal-cleanup technique tamed indoor radio echoes bouncing off walls, powering high-speed 802.11 Wi-Fi."
    },
    source: {
      zh: "1992 · 澳洲雪梨 · CSIRO / 約翰・歐沙利文團隊",
      en: "1992 · Sydney, Australia · CSIRO / John O'Sullivan Team"
    },
    query: "CSIRO John O'Sullivan 1992 Wi-Fi black holes multipath FFT"
  },
  {
    id: "bluetooth-viking-king",
    year: "1994",
    tag: "computing",
    title: {
      zh: "讀歷史小說隨口取的臨時專案代號，竟讓維京國王成為無線標準名",
      en: "A Placeholder From a Viking Novel Named Bluetooth Forever"
    },
    story: {
      zh: "英特爾工程師吉姆・卡達赫推動短距無線聯盟時，剛好讀完記載丹麥國王「藍牙哈拉爾」統一敵對部落的小說，便隨手用「Bluetooth」當作暫時代號。沒料到正式命名審核來不及通過，這個臨時名字就此沿用全球。",
      en: "Reading a historical novel about King Harald Bluetooth uniting rival Danish tribes, Intel's Jim Kardach suggested 'Bluetooth' as a stopgap codename for unifying PC and phone radio links. Marketing never locked in a replacement in time, so the Viking king stayed on billions of devices."
    },
    source: {
      zh: "1994 · 瑞典愛立信與美國英特爾 · 吉姆・卡達赫",
      en: "1994 · Ericsson & Intel · Jim Kardach"
    },
    query: "Jim Kardach Bluetooth Harald Bluetooth Viking temporary codename 1994 1997"
  },
  {
    id: "rfid-espionage-great-seal",
    year: "1945",
    tag: "computing",
    title: {
      zh: "藏在美國國徽木雕裡的無電池竊聽器，預演了被動式 RFID 原理",
      en: "A Battery-Free Embassy Bug Previewed Passive RFID"
    },
    story: {
      zh: "蘇聯發明家李昂・特雷門在贈給美國駐莫斯科大使的木製國徽內埋入「The Thing」共振器：沒有電池也不發射訊號，只在外部無線電波照射時被動反射室內人聲。七年後才被拆穿的間諜巧思，成為被動式 RFID 的先驅概念。",
      en: "Soviet inventor Léon Theremin hid a tiny passive cavity resonator inside a wooden Great Seal gifted to the U.S. Ambassador in Moscow. Containing no battery, 'The Thing' stayed silent until bathed in external radio waves—an espionage precursor to modern passive RFID tags."
    },
    source: {
      zh: "1945 · 蘇聯莫斯科 · 李昂・特雷門 / The Thing",
      en: "1945 · Moscow · Léon Theremin / The Thing"
    },
    query: "Leon Theremin 1945 The Thing Great Seal bug passive RFID"
  },
  {
    id: "e-ink-electrophoretic-capsule",
    year: "1997",
    tag: "computing",
    title: {
      zh: "把黑白帶電顏料封進微膠囊，讓電子螢幕像紙一樣不發光也清晰",
      en: "Charged Pigment Microcapsules Made Screens Read Like Ink on Paper"
    },
    story: {
      zh: "麻省理工媒體實驗室的約瑟夫・賈可布森團隊不甘電子閱讀器依賴刺眼背光，將帶相反電荷的黑白顏料顆粒封入微米級液體膠囊，以電場翻轉顯字且斷電定格。這項電泳顯示技術催生了 Kindle 與低耗電電子標籤。",
      en: "Seeking a display that didn't glare like a monitor, Joseph Jacobson's MIT Media Lab team suspended oppositely charged black and white pigment particles inside microscopic capsules shifted by electric fields. Once flipped, images stay put with zero power—creating E Ink."
    },
    source: {
      zh: "1997 · 美國麻省理工媒體實驗室 · E Ink 團隊",
      en: "1997 · MIT Media Lab · Joseph Jacobson / E Ink"
    },
    query: "E Ink 1997 Joseph Jacobson electrophoretic microcapsules MIT Media Lab"
  },
  {
    id: "nvidia-geforce-256-gpu",
    year: "1999",
    tag: "computing",
    title: {
      zh: "把 3D 運算卸載給平行顯示晶片，意外備妥日後 AI 狂潮的引擎",
      en: "Offloading 3D Game Math Built the Engine for Modern AI"
    },
    story: {
      zh: "NVIDIA 推出 GeForce 256，將座標轉換與光照計算從 CPU 搬進單晶片高度平行的硬體管線，並正式打響「GPU」這個名詞。當時只為讓電腦遊戲流暢畫出多邊形的矩陣怪獸，十餘年後成為深度學習不可或缺的算力心臟。",
      en: "NVIDIA's GeForce 256 offloaded 3D transform and lighting calculations onto a massively parallel chip and popularized the term GPU. Built to draw sharper game polygons faster, its matrix-crunching architecture unexpectedly became the powerhouse behind modern deep learning."
    },
    source: {
      zh: "1999 · 美國加州聖塔克拉拉 · NVIDIA GeForce 256",
      en: "1999 · Santa Clara, California · NVIDIA GeForce 256"
    },
    query: "NVIDIA GeForce 256 1999 first GPU transform and lighting"
  },
  {
    id: "grace-hopper-compiler",
    year: "1952",
    tag: "computing",
    title: {
      zh: "旁人堅稱電腦只會算數，她卻寫出第一套幫機器翻譯符號的連結工具",
      en: "Defying Doubters to Make Computers Translate Their Own Code"
    },
    story: {
      zh: "當同行認定電腦「只能做加減乘除、無法自行寫程式」時，葛麗絲・霍普打造出 A-0 系統，讓機器把人類符號自動組裝並連結成二進位碼。這個常被視為編譯器先驅的工具，拉開高階程式語言解放人類的序幕。",
      en: "When colleagues insisted computers could only crunch arithmetic, Grace Hopper built the A-0 system to automatically look up and assemble symbolic routines into machine code. Widely viewed as a compiler and linker pioneer, it opened the path to human-readable programming."
    },
    source: {
      zh: "1952 · 美國雷明頓蘭德 / UNIVAC · 葛麗絲・霍普",
      en: "1952 · Remington Rand / UNIVAC · Grace Hopper"
    },
    query: "Grace Hopper 1952 A-0 System compiler UNIVAC"
  },
  {
    id: "fortran-backus-laziness",
    year: "1957",
    tag: "computing",
    title: {
      zh: "受夠手寫組合語言太折磨，IBM 團隊造出讓高階語言比肩人工效率的編譯器",
      en: "Hating Hand-Coded Assembly Produced the First Optimizing Compiler"
    },
    story: {
      zh: "約翰・巴克斯自承因為「太懶得手寫繁瑣的機器碼」，率領小團隊花近三年開發 Fortran。當時學界普遍懷疑編譯器產出的程式太慢，巴克斯將大量精力押在最佳化上，使科學家願意放下組合語言、改用數學公式寫程式。",
      en: "Admitting he disliked the drudgery of hand-coding machine instructions, John Backus led a small IBM team to build Fortran. Skeptics expected compiled code to crawl, so the team focused relentlessly on optimization—persuading scientists to trade assembly for formulas."
    },
    source: {
      zh: "1957 · 美國紐約 · IBM / 約翰・巴克斯團隊",
      en: "1957 · New York · IBM / John Backus Team"
    },
    query: "John Backus 1957 Fortran optimizing compiler IBM"
  },
  {
    id: "lisp-mccarthy-paper",
    year: "1958",
    tag: "computing",
    title: {
      zh: "紙上寫下一個純理論的萬用函數，學生竟直接手譯成活生生的語言",
      en: "A Theoretical eval Function Hand-Compiled Into Living Lisp"
    },
    story: {
      zh: "約翰・麥卡錫在黑板與論文裡推導出精簡的 eval 定義，原只打算當作證明計算表達力的數學符號。研究生史蒂夫・羅素卻在教授不知情下直接把它譯成 IBM 704 機器碼，意外啟動了影響數十年的 Lisp 語言。",
      en: "John McCarthy wrote down Lisp's compact eval function purely as a mathematical model of computation. Without waiting for a formal compiler project, graduate student Steve Russell hand-translated eval into IBM 704 machine code—astonishing McCarthy by bringing Lisp alive."
    },
    source: {
      zh: "1958 · 美國麻省理工學院 · 麥卡錫與羅素",
      en: "1958 · MIT · John McCarthy & Steve Russell"
    },
    query: "John McCarthy 1958 Lisp Steve Russell eval IBM 704"
  },
  {
    id: "cobol-short-range-committee",
    year: "1959",
    tag: "computing",
    title: {
      zh: "臨時委員會拼湊的英語式商業語言，默默撐起全球銀行帳本六十年",
      en: "A Temporary Committee's Business Language Still Runs Banks"
    },
    story: {
      zh: "為讓不同廠牌主機都能執行同一套帳務程式，由美國國防部促成的「短期委員會」在 1959 年緊急設計出語句接近英文的 COBOL。這套最初以為只能撐幾年的過渡語言，至今仍靜靜在幕後結算無數薪資與跨行轉帳。",
      en: "Formed to make business software portable across rival mainframes, a Pentagon-backed Short Range Committee drafted English-like COBOL in 1959 as a temporary fix. Decades later, billions of lines still quietly settle payrolls and bank ledgers."
    },
    source: {
      zh: "1959 · 美國五角大廈 / CODASYL · COBOL 委員會",
      en: "1959 · Pentagon / CODASYL · COBOL Short Range Committee"
    },
    query: "COBOL 1959 Short Range Committee CODASYL Grace Hopper"
  },
  {
    id: "unix-space-travel-game",
    year: "1969",
    tag: "computing",
    title: {
      zh: "只為了找台便宜機器繼續玩《星際旅行》，他在三週內寫出 Unix 雛形",
      en: "Hunting a Cheap Host for Space Travel Spawned Unix"
    },
    story: {
      zh: "貝爾實驗室退出昂貴的 Multics 計畫後，肯・湯普森想繼續跑自己寫的太陽系飛行遊戲《Space Travel》，便撿起角落閒置的 PDP-7 小電腦移植。為了更順手寫程式，他花約三週順手寫下作業系統核心——那就是 Unix 的起點。",
      en: "After Bell Labs pulled out of Multics, Ken Thompson wanted to keep running his Space Travel simulation on a spare, slow PDP-7 minicomputer. While building tools to port the game, he wrote a simple filesystem and shell in roughly three weeks—the birth of Unix."
    },
    source: {
      zh: "1969 · 美國貝爾實驗室 · 肯・湯普森 / PDP-7",
      en: "1969 · Bell Labs · Ken Thompson / PDP-7"
    },
    query: "Ken Thompson 1969 Unix Space Travel PDP-7 Bell Labs"
  },
  {
    id: "c-language-dennis-ritchie",
    year: "1972",
    tag: "computing",
    title: {
      zh: "把 B 語言添上資料型別，只為了讓 Unix 擺脫單一硬體的束縛",
      en: "Adding Types to B Freed Unix From Single-Machine Assembly"
    },
    story: {
      zh: "早期 Unix 幾乎以組合語言撰寫，每換一款電腦就得全部重來。丹尼斯・里奇把簡化的 B 語言改造成具備位元組與指標型別的 C 語言，隨後幾乎整個 Unix 核心得以改寫移植，形塑了作業系統與網路堆疊的共通語言。",
      en: "Because early Unix was tied to PDP-11 assembly, Dennis Ritchie evolved B into C by introducing data types and structured access to hardware memory. Rewriting Unix in C made operating systems portable across machines and shaped decades of systems programming."
    },
    source: {
      zh: "1972 · 美國貝爾實驗室 · 丹尼斯・里奇",
      en: "1972 · Bell Labs · Dennis Ritchie"
    },
    query: "Dennis Ritchie 1972 C programming language Unix Bell Labs"
  },
  {
    id: "regex-nerve-cell-models",
    year: "1951",
    tag: "computing",
    title: {
      zh: "原本用來描述腦神經放電的模型，成了程式設計師搜尋文字的利器",
      en: "A Model of Nerve Cells Became Regular Expressions"
    },
    story: {
      zh: "數學家史蒂芬・克萊尼為了形式化麥卡洛克與皮茨的神經網路模型，在 1951 年發明「正規集合」表示法。十餘年後肯・湯普森把這套規則塞進 QED 與 Unix 工具裡，成為無數文字編輯器與程式驗證仰賴的正規表達式。",
      en: "To formalize McCulloch-Pitts neural-network models, mathematician Stephen Kleene introduced regular-set notation in 1951. Years later Ken Thompson wired Kleene's notation into text editors like QED and ed, giving programmers regular expressions."
    },
    source: {
      zh: "1951 · 美國蘭德公司 / 威斯康辛大學 · 史蒂芬・克萊尼",
      en: "1951 · RAND Corporation · Stephen Cole Kleene"
    },
    query: "Stephen Kleene 1951 regular expressions McCulloch-Pitts RAND"
  },
  {
    id: "sed-grep-night-hack",
    year: "1973",
    tag: "computing",
    title: {
      zh: "熬夜從編輯器拆出單一指令，因 g/re/p 得名的 grep 風靡五十年",
      en: "A One-Night Tool Carved From ed Was Named After g/re/p"
    },
    story: {
      zh: "貝爾實驗室同事李・麥克馬洪想從《聯邦論》文字檔中找出特定詞句，卻嫌開完整編輯器太笨重。肯・湯普森熬夜把 ed 的搜尋功能獨立拆出，直接取編輯器指令 g/re/p 命名為 grep，演變為工程師日常反射動作。",
      en: "When colleague Lee McMahon needed to search digitized Federalist Papers without loading huge files into an editor, Ken Thompson spent one night stripping regular-expression search out of ed. Named after the command g/re/p, grep became an enduring Unix reflex."
    },
    source: {
      zh: "1973 · 美國貝爾實驗室 · 肯・湯普森與李・麥克馬洪",
      en: "1973 · Bell Labs · Ken Thompson & Lee McMahon"
    },
    query: "Ken Thompson 1973 grep Federalist Papers Lee McMahon Bell Labs"
  },
  {
    id: "smalltalk-dynabook-oop",
    year: "1972",
    tag: "computing",
    title: {
      zh: "替兒童構想的未來平板課本，順便定義了物件導向與重疊視窗",
      en: "Designing a Tablet for Kids Defined Objects and Windows"
    },
    story: {
      zh: "艾倫・凱受教育理念啟發而描繪出「Dynabook」平板概念，在全錄 PARC 率隊打造出把萬物皆視為傳訊息物件的 Smalltalk。它不僅確立了物件導向程式設計典範，連帶催生出如今電腦桌面上熟悉的彈出選單與重疊視窗。",
      en: "Envisioning an educational tablet called the Dynabook, Alan Kay's Xerox PARC team built Smalltalk—a language where every element is an object passing messages. Alongside object-oriented programming, it pioneered overlapping windows and pop-up menus."
    },
    source: {
      zh: "1972 · 美國全錄 PARC · 艾倫・凱與丹・英格斯",
      en: "1972 · Xerox PARC · Alan Kay & Dan Ingalls"
    },
    query: "Alan Kay 1972 Smalltalk Dynabook object-oriented Xerox PARC"
  },
  {
    id: "sql-system-r-sequel",
    year: "1974",
    tag: "computing",
    title: {
      zh: "因撞名英國飛機公司被迫刪掉母音，SEQUEL 變成全球資料庫語言 SQL",
      en: "An Aircraft Trademark Shortened SEQUEL Into Ubiquitous SQL"
    },
    story: {
      zh: "承襲艾德格・科德 1970 年的關聯式表格理論，IBM 研究員張伯林與鮑伊斯在 1974 年設計出接近英語句法的查詢語言 SEQUEL。只因英國飛機製造商霍克・西德利已註冊同名商標，它不得不刪減母音改名 SQL，從此稱霸資料庫世界。",
      en: "Building on Edgar Codd's 1970 relational model, IBM's Donald Chamberlin and Raymond Boyce created SEQUEL in 1974 for querying tabular data. Forced to drop vowels after a trademark clash with UK aircraft maker Hawker Siddeley, SQL became the lingua franca of databases."
    },
    source: {
      zh: "1974 · 美國加州聖荷西 · IBM / 張伯林與鮑伊斯",
      en: "1974 · San Jose, California · IBM / Chamberlin & Boyce"
    },
    query: "SQL SEQUEL 1974 Chamberlin Boyce IBM Hawker Siddeley trademark"
  },
  {
    id: "emacs-teco-macros",
    year: "1976",
    tag: "computing",
    title: {
      zh: "受不了每個人各改一套編輯器巨集，理查・斯托曼整合成傳奇 Emacs",
      en: "Unifying Messy Editor Macros Birthed Extensible Emacs"
    },
    story: {
      zh: "麻省理工人工智慧實驗室裡，眾人把晦澀的 TECO 文字編輯器改寫出五花八門的私人巨集，互不相通。理查・斯托曼與蓋・史蒂爾將其整合成可邊用邊改寫的「Editor MACroS」，意外開啟日後自由軟體運動的火種。",
      en: "At MIT's AI Lab, everyone maintained incompatible macro sets on top of the cryptic TECO editor. In 1976 Richard Stallman and Guy Steele unified them into extensible EMACS ('Editor MACroS')—creating a hackable workspace that also helped ignite the free-software movement."
    },
    source: {
      zh: "1976 · 美國麻省理工學院 · 理查・斯托曼與蓋・史蒂爾",
      en: "1976 · MIT AI Lab · Richard Stallman & Guy Steele"
    },
    query: "Emacs 1976 TECO macros Richard Stallman Guy Steele MIT"
  },
  {
    id: "tex-ugly-proofs",
    year: "1977",
    tag: "computing",
    title: {
      zh: "嫌新版教科書排版太醜停筆半年修補，一修就是近十年寫出 TeX",
      en: "A Six-Month Fix for Ugly Math Proofs Took Nearly Ten Years"
    },
    story: {
      zh: "高德納收到《電腦程式設計藝術》再版校樣時，受不了新型照相排版把數學公式印得歪斜失衡，發願停筆「半年」自造排版系統。結果他花了近十年打磨出精準控距的 TeX，從此讓數學與物理論文擁有如鉛字印刷般的美感。",
      en: "Appalled by the ugly phototypeset proofs of his book The Art of Computer Programming, Donald Knuth paused writing for what he figured would be a six-month typesetting project. Nearly a decade later, TeX emerged—becoming the precision standard for scientific publishing."
    },
    source: {
      zh: "1977 · 美國史丹佛大學 · 高德納 / TeX",
      en: "1977 · Stanford University · Donald Knuth / TeX"
    },
    query: "Donald Knuth 1977 TeX typesetting ugly proofs Stanford"
  },
  {
    id: "visicalc-spreadsheet-harvard",
    year: "1979",
    tag: "computing",
    title: {
      zh: "哈佛商學院黑板擦掉重算太煩人，激發出史上第一款殺手級試算表",
      en: "Chalkboard Erasures at Harvard Inspired the First Killer App"
    },
    story: {
      zh: "丹・布里克林上財務個案課時，看著教授每改一個假設數字就得把整面黑板擦掉重算，腦海閃出會自動連動的網格表格。他與鮑伯・法蘭克斯頓寫出 VisiCalc，讓原本被視作玩具的 Apple II 一夕變身財務辦公室必備工具。",
      en: "Watching a Harvard Business School professor erase and recompute whole chalkboard columns whenever one assumption changed, Dan Bricklin imagined a self-updating grid. Built with Bob Frankston, VisiCalc turned the hobbyist Apple II into a serious business machine overnight."
    },
    source: {
      zh: "1979 · 美國麻州 · 丹・布里克林與鮑伯・法蘭克斯頓 / VisiCalc",
      en: "1979 · Cambridge, Massachusetts · Bricklin & Frankston / VisiCalc"
    },
    query: "VisiCalc 1979 Dan Bricklin Bob Frankston Harvard Business School spreadsheet"
  },
  {
    id: "python-christmas-hobby",
    year: "1989",
    tag: "computing",
    title: {
      zh: "聖誕長假辦公室關門太無聊，他寫出以英國喜劇團命名的 Python",
      en: "A Quiet Christmas Break Launched a Language Named After Comedy"
    },
    story: {
      zh: "1989 年底阿姆斯特丹聖誕假期期間，荷蘭研究員吉多・范羅蘇姆不想虛度一週空檔，便在家動手打造兼具可讀性與擴充力的腳本語言。為替這項消遣取個略帶調皮的名字，他直接借用愛看的喜劇團《蒙提・派森》。",
      en: "With his Amsterdam office closed for Christmas week in 1989, Guido van Rossum started writing a clean, readable scripting language simply to stay busy. In a lighthearted mood, he named it after the British comedy troupe Monty Python."
    },
    source: {
      zh: "1989 · 荷蘭阿姆斯特丹 CWI · 吉多・范羅蘇姆",
      en: "1989 · CWI, Amsterdam · Guido van Rossum"
    },
    query: "Guido van Rossum 1989 Python Christmas hobby Monty Python CWI"
  },
  {
    id: "linux-just-a-hobby",
    year: "1991",
    tag: "computing",
    title: {
      zh: "貼文寫著「純屬興趣，不會變成大計畫」，卻改寫全球伺服器版圖",
      en: "A Post Calling It 'Just a Hobby' Rebuilt Global Computing"
    },
    story: {
      zh: "赫爾辛基大學生林納斯・托瓦茲在 Usenet 公告自己正寫一套免費作業系統核心，還謙虛補上一句「不會像 GNU 那麼大且專業」。靠著開放原始碼協作，這個名為 Linux 的課餘習作最終驅動了雲端叢集、超級電腦與手機核心。",
      en: "In an August 1991 Usenet post, Finnish student Linus Torvalds introduced his free OS kernel as 'just a hobby, won't be big and professional like gnu.' Powered by global open-source collaboration, Linux grew to run cloud servers, supercomputers, and billions of phones."
    },
    source: {
      zh: "1991 · 芬蘭赫爾辛基大學 · 林納斯・托瓦茲",
      en: "1991 · University of Helsinki · Linus Torvalds"
    },
    query: "Linus Torvalds 1991 Usenet just a hobby Linux kernel"
  },
  {
    id: "pdf-camelot-project",
    year: "1991",
    tag: "computing",
    title: {
      zh: "一份名為「卡美洛」的內部備忘錄，終結了換台電腦就跑版的夢魘",
      en: "Project Camelot Ended Documents Breaking on Other Screens"
    },
    story: {
      zh: "Adobe 共同創辦人約翰・沃諾克在 1991 年寫下「Camelot 計畫」構想：延伸既有排版技術，做出一種無論哪套作業系統、螢幕或印表機都能原樣呈現的檔案。這套可攜式文件格式便是兩年後問世的 PDF。",
      en: "In 1991 Adobe co-founder John Warnock drafted the Camelot memo proposing a universal digital format that looked identical regardless of machine, OS, or printer. Evolved from PostScript, it shipped two years later as PDF."
    },
    source: {
      zh: "1991 · 美國加州山景城 · Adobe / 約翰・沃諾克",
      en: "1991 · Mountain View, California · Adobe / John Warnock"
    },
    query: "John Warnock 1991 Camelot memo PDF Adobe"
  },
  {
    id: "wiki-honolulu-shuttle",
    year: "1995",
    tag: "computing",
    title: {
      zh: "借用檀香山機場的「快快」接駁巴士名，催生萬人協作的 Wiki 百科",
      en: "An Airport Shuttle Bus Named the Web's Collaborative Engine"
    },
    story: {
      zh: "沃德・坎寧安架設史上第一個人人可隨手編修的資料庫網站，為強調「快速編輯」特性，想起在夏威夷機場搭過叫「Wiki Wiki（快快）」的接駁巴士，遂定名 WikiWikiWeb。六年後的維基百科便站在這條點子上長成巨樹。",
      en: "When Ward Cunningham built the first website anyone could edit right inside a browser, he named it WikiWikiWeb after the quick 'Wiki Wiki' shuttle bus at Honolulu Airport. Six years later, Wikipedia scaled that simple idea into a global encyclopedia."
    },
    source: {
      zh: "1995 · 美國奧勒岡州 · 沃德・坎寧安 / WikiWikiWeb",
      en: "1995 · Oregon · Ward Cunningham / WikiWikiWeb"
    },
    query: "Ward Cunningham 1995 WikiWikiWeb Honolulu shuttle bus wiki"
  },
  {
    id: "javascript-ten-days",
    year: "1995",
    tag: "computing",
    title: {
      zh: "被高層逼著十天內生出原型，卻意外寫就支配瀏覽器三十年的語言",
      en: "A Ten-Day Prototype Became the Web's Dominant Language"
    },
    story: {
      zh: "網景為了在瀏覽器搶搭網頁腳本風潮，找來布蘭登・艾克緊急趕工，要求交出語法近似 Java、卻更輕巧的「膠水語言」。他只花十天就寫出 Mocha 原型並隨後借名改稱 JavaScript，匆促留下的怪癖與彈性至今仍驅動全球網頁。",
      en: "Pressed to ship a lightweight scripting language inside Netscape Navigator alongside Java, Brendan Eich hammered out the first prototype (codenamed Mocha) in just ten days in May 1995. Renamed JavaScript for marketing synergy, its quirks still power virtually every website."
    },
    source: {
      zh: "1995 · 美國加州 · Netscape / 布蘭登・艾克",
      en: "1995 · Mountain View, California · Netscape / Brendan Eich"
    },
    query: "Brendan Eich 1995 JavaScript ten days Mocha Netscape"
  },
  {
    id: "markdown-plain-text-email",
    year: "2004",
    tag: "computing",
    title: {
      zh: "讓純文字電子郵件的排版習慣，一鍵變身乾淨利落的網頁結構",
      en: "Plain-Text Email Habits Became the Writing Syntax of Tech"
    },
    story: {
      zh: "約翰・格魯伯厭倦直接手寫繁瑣的 HTML 標籤，與亞倫・斯沃茨合作定出 Markdown，將早年純文字郵件裡用 #、*、- 做重點的習慣正式化。就算未經轉檔也清朗好讀的設計，迅速席捲文件、筆記與程式碼倉庫。",
      en: "Tired of typing verbose HTML tags by hand, John Gruber collaborated with Aaron Swartz on Markdown, formalizing plain-text email conventions like asterisks, hyphens, and hashes. Designed to stay readable even as raw text, it became the universal shorthand for docs and notes."
    },
    source: {
      zh: "2004 · 美國 · 約翰・格魯伯與亞倫・斯沃茨",
      en: "2004 · United States · John Gruber & Aaron Swartz"
    },
    query: "John Gruber Aaron Swartz 2004 Markdown plain text HTML"
  },
  {
    id: "git-ten-days-bitkeeper",
    year: "2005",
    tag: "computing",
    title: {
      zh: "免費版控授權突遭收回，他在約十天內怒寫出分散式神器 Git",
      en: "A Revoked License Triggered a Ten-Day Sprint That Built Git"
    },
    story: {
      zh: "商業版控工具 BitKeeper 於 2005 年收回 Linux 核心團隊的免費授權，林納斯・托瓦茲轉頭閉關約十天，以內容雜湊快照寫出可離線高速運作的 Git 雛形。他笑稱自己取名一向愛自嘲，這個工具卻徹底統治現代軟體協作。",
      en: "When BitKeeper revoked free access for Linux kernel developers in April 2005, Linus Torvalds spent roughly ten days building a fast, decentralized snapshot system he self-deprecatingly named Git. It went on to dominate global software collaboration."
    },
    source: {
      zh: "2005 · 美國奧勒岡州 · 林納斯・托瓦茲 / Git",
      en: "2005 · Portland, Oregon · Linus Torvalds / Git"
    },
    query: "Linus Torvalds 2005 Git BitKeeper ten days Linux kernel"
  },
  {
    id: "arpanet-first-message-lo",
    year: "1969",
    tag: "computing",
    title: {
      zh: "想傳送「LOGIN」，遠端主機打完兩個字母就當機，留下史上第一句「LO」",
      en: "The Internet's First Word Was 'LO'—Because the Computer Crashed"
    },
    story: {
      zh: "1969 年 10 月 29 日晚間，UCLA 學生查理・克萊恩透過電話線連線至史丹佛研究所主機，鍵入「L」、「O」後系統便徹底當機。這場意外截斷讓「LO（看哪！）」成為網際網路史料裡極具預言色彩的首則訊息。",
      en: "Late on October 29, 1969, UCLA student Charley Kline dialed into a host at SRI to type 'LOGIN.' The remote machine crashed right after the second letter—accidentally making 'LO' (as in 'lo and behold') the first message ever sent across ARPANET."
    },
    source: {
      zh: "1969 · 美國 UCLA 與 SRI · 克萊恩與克萊因羅克",
      en: "1969 · UCLA & SRI · Charley Kline / Leonard Kleinrock"
    },
    query: "ARPANET 1969 first message LO crash UCLA SRI Charley Kline"
  },
  {
    id: "email-at-symbol-tomlinson",
    year: "1971",
    tag: "computing",
    title: {
      zh: "掃過電傳打字機鍵盤挑中最冷門的符號，讓「@」成為數位住址門牌",
      en: "Picking an Idle Keyboard Key Gave Email Its '@' Address"
    },
    story: {
      zh: "BBN 工程師雷・湯姆林森把本機寄信與跨機傳檔兩套程式拼在一起時，需要一個不會撞上人名的分隔符號。他瞥見 Model 33 電傳打字機上幾乎沒人用的 @，決定用它隔開帳號與主機，意外誕生全球通訊的共通門牌。",
      en: "Merging a local mail tool with a network file-transfer utility, BBN engineer Ray Tomlinson needed a separator unlikely to appear in usernames. Scanning his Model 33 Teletype, he picked the neglected '@' key to link user and host—giving email its iconic address format."
    },
    source: {
      zh: "1971 · 美國麻州劍橋 · BBN / 雷・湯姆林森",
      en: "1971 · Cambridge, Massachusetts · BBN / Ray Tomlinson"
    },
    query: "Ray Tomlinson 1971 first email at symbol BBN ARPANET"
  },
  {
    id: "diffie-hellman-key-exchange",
    year: "1976",
    tag: "computing",
    title: {
      zh: "兩個陌生人在竊聽者面前互丟算式，竟能生出彼此才知道的密鑰",
      en: "Agreeing on a Secret Key While Eavesdroppers Listen In"
    },
    story: {
      zh: "威特菲爾德・迪菲與馬丁・赫爾曼於 1976 年公開發表金鑰交換法，打破「寄密信必先私下見面給鑰匙」的千年鐵律（英國 GCHQ 此前曾秘密得出類似構想但列為機密）。這套數學調色術如今護衛著無數加密連線。",
      en: "In 1976 Whitfield Diffie and Martin Hellman publicly shattered the ancient assumption that spies must meet beforehand to share keys, letting strangers derive a joint secret across an open wire (mirroring earlier classified UK GCHQ work). It still secures everyday internet traffic."
    },
    source: {
      zh: "1976 · 美國史丹佛大學 · 迪菲與赫爾曼",
      en: "1976 · Stanford University · Whitfield Diffie & Martin Hellman"
    },
    query: "Diffie Hellman 1976 key exchange public key cryptography Stanford"
  },
  {
    id: "spam-first-arpanet-ad",
    year: "1978",
    tag: "computing",
    title: {
      zh: "一場向四百位研究員群發的電腦促銷信，正式打開垃圾信的潘朵拉盒",
      en: "A Single Sales Pitch to 400 Hosts Invented Email Spam"
    },
    story: {
      zh: "迪吉多公司行銷人員蓋瑞・圖爾克把新機發表邀請一次群發給美西近四百位 ARPANET 用戶，不顧通訊錄截斷還塞進了冗長名單。憤怒的研究員隨即湧入抗議，這封「成功帶來數筆銷量」的信，揭開了網路廣告垃圾信的漫長戰史。",
      en: "In May 1978, DEC marketer Gary Thuerk blasted a product pitch to roughly 400 West Coast ARPANET users, angering researchers whose inboxes were treated like billboards. Despite the backlash, it reportedly sparked sales—and launched the era of unsolicited spam."
    },
    source: {
      zh: "1978 · 美國 · DEC / 蓋瑞・圖爾克",
      en: "1978 · United States · DEC / Gary Thuerk"
    },
    query: "Gary Thuerk 1978 first email spam ARPANET DEC"
  },
  {
    id: "emoticon-sideways-joke",
    year: "1982",
    tag: "computing",
    title: {
      zh: "電梯墜落玩笑引發留言板虛驚，教授建議用側看笑臉標記語氣",
      en: "A Misread Elevator Joke Led to the Sideways Emoticon"
    },
    story: {
      zh: "卡內基美隆大學討論版上，有人開玩笑稱電梯受汞污染失靈，卻因純文字缺乏表情害眾人信以為真。電腦科學家史考特・法爾曼隨即發文提議，往後開玩笑就加上歪頭看的「:-)」，認真討論則用「:-(」，改寫人類的文字語氣。",
      en: "After a sarcastic post about a mercury spill inside a university elevator sparked real concern on a CMU message board, Scott Fahlman proposed a quick fix on September 19, 1982: mark jokes with ':-)' and serious notes with ':-('. Digital tone gained a face."
    },
    source: {
      zh: "1982 · 美國卡內基美隆大學 · 史考特・法爾曼",
      en: "1982 · Carnegie Mellon University · Scott Fahlman"
    },
    query: "Scott Fahlman 1982 emoticon smiley face CMU elevator joke"
  },
  {
    id: "tcp-ip-flag-day",
    year: "1983",
    tag: "computing",
    title: {
      zh: "元旦這天全面斷開舊協定，把零散軍學網路接成同一個 Internet",
      en: "One January Switchover Turned Isolated Nets Into the Internet"
    },
    story: {
      zh: "1983 年 1 月 1 日被稱作 ARPANET「旗幟日」，所有主機必須由舊有 NCP 強制切換到文頓・瑟夫與鮑勃・卡恩設計的 TCP/IP。這場痛快的硬切換讓無線電、衛星與乙太網路無縫互通，正式定型現代網際網路的共同骨架。",
      en: "On January 1, 1983—dubbed 'Flag Day'—ARPANET mandated a hard cutover from NCP to Vint Cerf and Bob Kahn's TCP/IP suite. That single coordinated leap allowed radio, satellite, and wired networks to merge seamlessly as the modern internet."
    },
    source: {
      zh: "1983 · 美國 ARPANET · 瑟夫與卡恩 / TCP/IP 旗幟日",
      en: "1983 · ARPANET · Vint Cerf & Bob Kahn / Flag Day"
    },
    query: "TCP/IP Flag Day January 1 1983 ARPANET Vint Cerf Bob Kahn"
  },
  {
    id: "dns-hosts-txt-scaling",
    year: "1983",
    tag: "computing",
    title: {
      zh: "手工維護的單一網址文字檔終於撐爆，階層式 DNS 電話簿應運而生",
      en: "A Single Overloaded Text File Forced the Birth of DNS"
    },
    story: {
      zh: "早期網際網路所有電腦名稱與位址，全靠人工登記在史丹佛研究所維護的一份 HOSTS.TXT 檔案裡，主機暴增後幾乎每天撞檔。保羅・莫卡派崔斯在 1983 年設計出分散階層式網域名稱系統（DNS），讓億萬網址得以各自管理並瞬間查詢。",
      en: "Early ARPANET tracked every machine name inside one manually updated text file, HOSTS.TXT, kept at SRI. As hosts multiplied past breaking point, Paul Mockapetris designed the distributed Domain Name System in 1983—creating the scalable phonebook of the web."
    },
    source: {
      zh: "1983 · 美國南加大 ISI · 保羅・莫卡派崔斯 / DNS",
      en: "1983 · USC Information Sciences Institute · Paul Mockapetris / DNS"
    },
    query: "Paul Mockapetris 1983 DNS HOSTS.TXT SRI"
  },
  {
    id: "irc-summer-thesis-chat",
    year: "1988",
    tag: "computing",
    title: {
      zh: "原本只為替校園佈告欄添聊天室，竟在政變封鎖時成為全球現場窗口",
      en: "A BBS Chat Side Project Broadcast Cold War History Live"
    },
    story: {
      zh: "芬蘭研究員亞爾科・奧伊卡里寧在 1988 年暑期寫出多人即時群聊協定 IRC，只想替當地 BBS 增加討論樂趣。三年後蘇聯八一九政變中斷傳統新聞傳播時，莫斯科網友卻透過 IRC 頻道向外即時轉播街頭畫面。",
      en: "Jarkko Oikarinen coded Internet Relay Chat in Finland during the summer of 1988 just to add real-time chat to a local bulletin board. Three years later, during the 1991 Soviet coup blackout, eyewitnesses inside Moscow streamed live updates out to the world over IRC."
    },
    source: {
      zh: "1988 · 芬蘭奧盧大學 · 亞爾科・奧伊卡里寧 / IRC",
      en: "1988 · University of Oulu, Finland · Jarkko Oikarinen / IRC"
    },
    query: "Jarkko Oikarinen 1988 IRC Internet Relay Chat 1991 Soviet coup"
  },
  {
    id: "pgp-book-export-loophole",
    year: "1991",
    tag: "computing",
    title: {
      zh: "強加密軟體被歸類為軍火禁運，志工把原始碼印成實體書合法寄出國",
      en: "Printing Encryption Code as a Book Bypassed Munitions Export Rules"
    },
    story: {
      zh: "菲爾・齊默曼免費釋出加密工具 PGP 後，遭美國政府依軍火出口管制法規調查，禁止數位檔案外流。1995 年麻省理工出版社乾脆將整份 C 原始碼印成厚書出版，藉言論自由條款合法運往海外，讓國外工程師掃描辨識重組使用。",
      en: "After Phil Zimmermann released free PGP encryption in 1991, U.S. authorities investigated him under export rules treating strong crypto as munitions. MIT Press famously sidestepped the digital ban by publishing the entire source code as a physical book in 1995, protected as speech for overseas OCR scanning."
    },
    source: {
      zh: "1991 · 美國 · 菲爾・齊默曼 / PGP 與麻省理工出版社",
      en: "1991 · United States · Phil Zimmermann / PGP & MIT Press"
    },
    query: "Phil Zimmermann 1991 PGP 1995 MIT Press source code book ITAR export"
  },
  {
    id: "http-404-not-found",
    year: "1992",
    tag: "computing",
    title: {
      zh: "流傳多年的「404 號機房」其實不存在，這只是冷靜的協定編號",
      en: "No Room 404 Existed—It Was Just a Clean HTTP Code"
    },
    story: {
      zh: "「找不到網頁」常見的 404 錯誤，坊間愛編織為歐洲核子研究組織 404 室伺服器當機的軼事。共同開發者羅伯特・卡約已親自闢謠：早期 HTTP 規格僅規畫 4xx 區段代表用戶端錯誤，404 單純依序配給「查無此頁」。",
      en: "Internet folklore claims HTTP 404 came from CERN's Room 404 housing the original web database. Co-creator Robert Cailliau debunked the tale: early HTTP specifications simply reserved the 4xx block for client errors and assigned 404 to 'Not Found.'"
    },
    source: {
      zh: "1992 · 瑞士 CERN · HTTP 規格團隊 / 羅伯特・卡約",
      en: "1992 · CERN, Switzerland · HTTP Spec / Robert Cailliau"
    },
    query: "HTTP 404 not found 1992 CERN myth Robert Cailliau"
  },
  {
    id: "utf8-diner-placemat",
    year: "1992",
    tag: "computing",
    title: {
      zh: "紐澤西小餐館餐墊紙上的草圖，讓 Unicode 無痛相容舊有英文世界",
      en: "A Diner Placemat Sketch Made Unicode Backward-Compatible"
    },
    story: {
      zh: "Unicode 雖替全球文字統一編號，但固定寬度編碼會衝撞既有的 ASCII 軟體與字串結尾零位元。1992 年肯・湯普森與羅伯・派克在紐澤西餐館吃飯時，順手在餐墊紙上草擬出變動長度的 UTF-8，使今日逾九成網頁都能無亂碼共存。",
      en: "Fixed-width Unicode broke legacy ASCII text handling everywhere. Over dinner at a New Jersey diner in September 1992, Ken Thompson and Rob Pike sketched variable-length UTF-8 on a paper placemat—preserving full ASCII compatibility and powering most modern web pages."
    },
    source: {
      zh: "1992 · 美國紐澤西 · 貝爾實驗室 / 湯普森與派克",
      en: "1992 · New Jersey · Bell Labs / Thompson & Pike"
    },
    query: "Ken Thompson Rob Pike 1992 UTF-8 diner placemat Plan 9"
  },
  {
    id: "web-cookie-montulli",
    year: "1994",
    tag: "computing",
    title: {
      zh: "為了讓網購車不會翻頁就清空，工程師端出了瀏覽器「餅乾」",
      en: "Keeping a Shopping Cart Full Spawned the Browser Cookie"
    },
    story: {
      zh: "早期 HTTP 每次點擊都忘記訪客是誰，網景替電信公司打造線上商店時陷入「結帳車留不住商品」的窘境。盧・蒙圖利借用 Unix 詞彙「magic cookie」設計出小型瀏覽器憑證，意外開啟了登入狀態、個人化與廣告追蹤的世紀。",
      en: "Because stateless HTTP forgot visitors after every click, Netscape struggled to build a persistent shopping cart for MCI in 1994. Lou Montulli borrowed the Unix phrase 'magic cookie' for tiny state tokens stored by browsers—enabling logins as well as modern ad tracking."
    },
    source: {
      zh: "1994 · 美國加州 · Netscape / 盧・蒙圖利",
      en: "1994 · Mountain View, California · Netscape / Lou Montulli"
    },
    query: "Lou Montulli 1994 browser cookie magic cookie Netscape MCI shopping cart"
  },
  {
    id: "ssl-https-secure-web",
    year: "1994",
    tag: "computing",
    title: {
      zh: "在原本赤裸傳輸的網頁上加把鎖，SSL 讓信用卡敢走上網際網路",
      en: "Putting a Padlock on Open HTTP Built Online Commerce"
    },
    story: {
      zh: "HTTP 誕生時所有資料皆明文奔跑，任何中繼節點都能一覽無遺。網景在 1994 年推出 SSL 加密層（後演進為 TLS），把公開金鑰握手與對稱加密塞進瀏覽器底層，一顆靜靜亮起的小鎖頭撐起了全球電商與雲端服務的信任。",
      en: "Early web traffic traveled in plain text readable along every hop. Netscape developed SSL in 1994 (later standardized as TLS) to layer public-key handshakes and encryption directly beneath HTTP, turning the browser padlock into the backbone of online commerce."
    },
    source: {
      zh: "1994 · 美國加州 · Netscape / SSL 協定團隊",
      en: "1994 · Mountain View, California · Netscape / SSL Team"
    },
    query: "Netscape 1994 SSL Taher Elgamal HTTPS TLS origin"
  },
  {
    id: "png-unisys-gif-tax",
    year: "1995",
    tag: "computing",
    title: {
      zh: "GIF 突遭徵收演算法授權費，網路志工數週內合力造出免專利的 PNG",
      en: "Royalty Demands on GIF Sparked Community-Built PNG"
    },
    story: {
      zh: "1994 年底 Unisys 宣布對 GIF 採用的 LZW 壓縮專利收費，震撼早期網頁社群。數十位開發者在討論群組緊急串連，僅數週便端出無損、支援透明度且避開專利的替代格式 PNG——遞迴縮寫還故意調侃為「PNG 不是 GIF」。",
      en: "When Unisys asserted patent royalties over GIF's LZW compression late in 1994, web developers recoiled. Coordinating on Usenet, volunteers drafted a royalty-free, lossless replacement supporting transparency within weeks—cheekily naming PNG 'PNG's Not GIF.'"
    },
    source: {
      zh: "1995 · Usenet 跨國開源社群 · 湯瑪斯・布泰爾與 PNG 團隊",
      en: "1995 · Usenet · Thomas Boutell & PNG Working Group"
    },
    query: "PNG 1995 Unisys GIF LZW patent Thomas Boutell"
  },
  {
    id: "emoji-kurita-176-pixels",
    year: "1999",
    tag: "computing",
    title: {
      zh: "受限於 12×12 像素方格，176 枚迷你小圖示悄然補全了數位情緒",
      en: "176 Tiny 12x12 Icons Filled the Emotional Gap in Mobile Text"
    },
    story: {
      zh: "為讓日本 NTT DoCoMo 的早期行動網頁 i-mode 在極小螢幕與嚴格字數下傳遞天氣與語氣，栗田穰崇參考漫畫符號與交通標誌，繪製出 176 枚 12×12 點陣 Emoji。這批不起眼的小方塊日後納入 Unicode，成為跨語言的共同表情。",
      en: "Designing for tiny screens and strict character caps on NTT DoCoMo's i-mode service, Shigetaka Kurita drew 176 crisp 12×12 icons—hearts, umbrellas, traffic signs—inspired by manga cues. Those modest Japanese bitmaps later entered Unicode as global visual punctuation."
    },
    source: {
      zh: "1999 · 日本東京 · NTT DoCoMo / 栗田穰崇",
      en: "1999 · Tokyo, Japan · NTT DoCoMo / Shigetaka Kurita"
    },
    query: "Shigetaka Kurita 1999 emoji 176 pixels NTT DoCoMo i-mode"
  },
  {
    id: "captcha-yahoo-books",
    year: "2000",
    tag: "computing",
    title: {
      zh: "順手把防機器人的扭曲文字謎題，變成數億人次免費協助古書數位化",
      en: "Turning Anti-Bot Puzzles Into Crowdsourced Book Digitization"
    },
    story: {
      zh: "卡內基美隆學者路易斯・馮・安先協助雅虎打造擋住濫發帳號的扭曲文字驗證 CAPTCHA；七年後他進一步發想 reCAPTCHA，把光學辨識失敗的《紐約時報》與舊書字詞塞進驗證框，讓全球網民順手完成了龐大的文獻數位化。",
      en: "After helping Yahoo thwart spam bots with distorted-text CAPTCHAs in 2000, CMU's Luis von Ahn realized millions of daily human seconds were being wasted. His reCAPTCHA follow-up paired security checks with illegible scans from old books and The New York Times, digitizing vast archives."
    },
    source: {
      zh: "2000 · 美國卡內基美隆大學 · 路易斯・馮・安團隊",
      en: "2000 · Carnegie Mellon University · Luis von Ahn Team"
    },
    query: "Luis von Ahn 2000 CAPTCHA Yahoo 2007 reCAPTCHA digitization"
  },
  {
    id: "bittorrent-swarm-sharing",
    year: "2001",
    tag: "computing",
    title: {
      zh: "讓下載的人同時當上傳者，化解單一伺服器塞爆的「蟻群」協定",
      en: "Making Downloaders Upload Turned Bottlenecks Into Swarms"
    },
    story: {
      zh: "布拉姆・科恩發現越熱門的檔案越會癱瘓中心伺服器，便在 2001 年離職寫出 BitTorrent：把大檔切成無數小塊，讓每位正在抓檔的用戶同時彼此交換已得片段。這套越多人搶越順暢的機制，徹底改寫大規模檔案分發思維。",
      en: "Seeing popular downloads routinely crush central servers, Bram Cohen quit his job in 2001 to write BitTorrent. Splitting files into chunks traded among peers simultaneously meant extra demand sped transfers up—reshaping distributed file delivery."
    },
    source: {
      zh: "2001 · 美國舊金山 · 布拉姆・科恩 / BitTorrent",
      en: "2001 · San Francisco · Bram Cohen / BitTorrent"
    },
    query: "Bram Cohen 2001 BitTorrent peer-to-peer swarm protocol"
  },
  {
    id: "spacewar-pdp1-demo",
    year: "1962",
    tag: "computing",
    title: {
      zh: "新電腦擺在走廊不知怎麼展示，學生寫出《太空大戰》引爆電玩史",
      en: "A Hallway Computer Demo Sparked Shared Digital Gaming"
    },
    story: {
      zh: "麻省理工收到嶄新的 PDP-1 電腦，史蒂夫・羅素與同好希望有個比枯燥算術更炫的展示程式，便在圓形示波器螢幕上寫出雙人引力對決遊戲《Spacewar!》。程式隨機器自由流傳，連玩家嫌按鈕難按都自己焊出了早期遊戲手把。",
      en: "Wanting a lively demo for MIT's new PDP-1 minicomputer, Steve Russell and fellow hackers built the two-player gravity duel Spacewar! on its circular display in 1962. Shared freely across campuses, it even pushed tired players to solder makeshift early game controllers."
    },
    source: {
      zh: "1962 · 美國麻省理工學院 · 史蒂夫・羅素 / PDP-1",
      en: "1962 · MIT · Steve Russell / PDP-1"
    },
    query: "Steve Russell 1962 Spacewar PDP-1 MIT video game"
  },
  {
    id: "pong-coin-box-overflow",
    year: "1972",
    tag: "computing",
    title: {
      zh: "街邊酒館的《Pong》原型機突然故障，拆開一看竟然是硬幣塞爆了",
      en: "The First Pong Machine Broke Because It Filled With Quarters"
    },
    story: {
      zh: "雅達利把艾倫・艾爾孔打造的《Pong》原型搬進桑尼維爾小酒館測試，才過幾天老闆就來電報修。艾爾孔趕去撬開機殼，發現線路一切正常，唯一故障原因竟是當作零錢箱的塑膠牛奶罐塞滿 25 分硬幣、卡死了投幣口。",
      en: "Days after Atari placed Allan Alcorn's Pong prototype in a Sunnyvale tavern, the owner called to report it dead. Opening the cabinet, Alcorn found zero electrical faults—only a makeshift milk-carton coin box stuffed so tight with quarters that it jammed the chute."
    },
    source: {
      zh: "1972 · 美國加州桑尼維爾 · Atari / 艾倫・艾爾孔",
      en: "1972 · Sunnyvale, California · Atari / Allan Alcorn"
    },
    query: "Pong 1972 Andy Capp's Tavern Allan Alcorn overflowing quarters milk carton"
  },
  {
    id: "cut-copy-paste-tesler",
    year: "1973",
    tag: "computing",
    title: {
      zh: "痛恨讓人誤刪文字的「編輯模式」，催生剪下、複製與貼上三重奏",
      en: "Hating Confusing Editor Modes Gave Us Cut, Copy, and Paste"
    },
    story: {
      zh: "早期文書軟體常區分「命令模式」與「輸入模式」，打字前忘記切換就會刪掉整段文字。全錄 PARC 的賴瑞・泰斯勒發誓消滅模式，在 Gypsy 系統中完善了所選即操作的無模式「剪下、複製、貼上」，成為日常文書編輯反射動作。",
      en: "Early editors forced users to toggle between command and typing modes, inviting accidental deletions. Xerox PARC's Larry Tesler campaigned against modes—even putting 'No Modes' on his license plate—and formalized modeless Cut, Copy, and Paste in the Gypsy editor."
    },
    source: {
      zh: "1973 · 美國全錄 PARC · 賴瑞・泰斯勒與提姆・莫特",
      en: "1973 · Xerox PARC · Larry Tesler & Tim Mott"
    },
    query: "Larry Tesler 1973 cut copy paste modeless Gypsy Xerox PARC"
  },
  {
    id: "undo-command-safety-net",
    year: "1974",
    tag: "computing",
    title: {
      zh: "多出一顆「復原」安全網，讓普通人終於敢放心探索電腦按鈕",
      en: "Adding an Undo Safety Net Freed People to Explore Software"
    },
    story: {
      zh: "早期電腦操作往往「按錯不可逆」，非技術用戶面對鍵盤常小心翼翼。1974 年全錄 Bravo 編輯器率先導入「Undo」功能，將每一次修改留存反悔機會；這條看似微小的安全網徹底改變了人機心理，使試錯成為學習介面的一部分。",
      en: "When early computer commands were irreversible, newcomers approached keyboards with hesitation. Xerox's 1974 Bravo text editor introduced a practical Undo button—turning mistakes from disasters into harmless detours and reshaping how humans explore software."
    },
    source: {
      zh: "1974 · 美國全錄 PARC · 查爾斯・西蒙尼 / Bravo 編輯器",
      en: "1974 · Xerox PARC · Charles Simonyi / Bravo"
    },
    query: "Xerox Bravo 1974 undo command Charles Simonyi Butler Lampson"
  },
  {
    id: "adventure-cave-dad",
    year: "1975",
    tag: "computing",
    title: {
      zh: "離婚工程師寫給女兒的地下洞穴文字遊戲，開啟互動敘事大門",
      en: "A Father's Cave Simulation for His Daughters Birthed Text Games"
    },
    story: {
      zh: "洞穴探險迷威爾・克勞瑟在離婚後想找方式與兩位年幼女兒親近，便把自己測繪過的肯塔基猛瑪洞穴轉寫成純文字遊戲《Colossal Cave Adventure》。這個夾雜矮人與魔法的電子地圖經朋友擴寫傳遍 ARPANET，孕育出互動小說類型。",
      en: "After a divorce, caver and programmer Will Crowther translated his real maps of Kentucky's Mammoth Cave into a text game to share with his young daughters. Expanded by Don Woods and spread across ARPANET, Colossal Cave Adventure founded interactive fiction."
    },
    source: {
      zh: "1975 · 美國麻州 · 威爾・克勞瑟 / Colossal Cave Adventure",
      en: "1975 · Massachusetts · Will Crowther / Colossal Cave Adventure"
    },
    query: "Will Crowther 1975 Colossal Cave Adventure Mammoth Cave daughters"
  },
  {
    id: "pacman-missing-pizza",
    year: "1980",
    tag: "computing",
    title: {
      zh: "拿掉射擊與暴力、替鬼魂寫出個性，《小精靈》把遊戲廳帶進日常文化",
      en: "A Missing Slice and Four Distinct Ghosts Welcomed New Players"
    },
    story: {
      zh: "見街機充斥射殺外星人，岩谷徹特意以「吃」作為核心，據其訪談靈感揉合了缺一角披薩與圓化「口」字，並賦予四隻鬼魂截然不同的追逐邏輯。《小精靈》打破單一玩家族群藩籬，成了辨識度極高的流行符號。",
      en: "Looking to draw players turned off by shoot-'em-ups, Toru Iwatani built a gentle game around eating—recalling both a pizza missing one slice and a rounded kanji mouth character—while giving four ghosts distinct chase algorithms. Pac-Man turned arcades into mainstream culture."
    },
    source: {
      zh: "1980 · 日本東京 · Namco / 岩谷徹",
      en: "1980 · Tokyo, Japan · Namco / Toru Iwatani"
    },
    query: "Toru Iwatani 1980 Pac-Man pizza slice ghost AI Namco"
  },
  {
    id: "easter-egg-atari-adventure",
    year: "1980",
    tag: "computing",
    title: {
      zh: "廠商不准設計師署名，他在遊戲角落藏下史上最有名的秘密彩蛋房",
      en: "Denied Credit, a Designer Hid Gaming's First Famous Easter Egg"
    },
    story: {
      zh: "雅達利當時禁止遊戲人員掛名以免被挖角，華倫・羅比內特遂在《Adventure》裡藏了一顆肉眼難察的灰點，撿進指定房間才會顯現「Created by Warren Robinett」。十五歲玩家寫信回報後，高層索性把這種秘密驚喜稱作「復活節彩蛋」。",
      en: "When Atari refused to credit designers, Warren Robinett slipped a hidden pixel into Adventure that unlocked a secret room reading 'Created by Warren Robinett.' After a 15-year-old player found it and wrote in, executive Steve Wright embraced the term 'Easter egg.'"
    },
    source: {
      zh: "1980 · 美國加州 · Atari / 華倫・羅比內特",
      en: "1980 · Sunnyvale, California · Atari / Warren Robinett"
    },
    query: "Warren Robinett 1980 Atari Adventure Easter egg Steve Wright"
  },
  {
    id: "ctrl-alt-del-five-minutes",
    year: "1981",
    tag: "computing",
    title: {
      zh: "「我花五分鐘寫下重開機捷徑，但真正讓它家喻戶曉的是微軟」",
      en: "A Five-Minute Reboot Shortcut That Became a Cultural Reflex"
    },
    story: {
      zh: "開發首代 IBM PC 時，每次當機都得關機重開跑完漫長記憶體檢測，大衛・布萊德利於是設了一組單手絕不會誤按的三鍵組合 Ctrl+Alt+Del 做軟重開。多年後他當著比爾・蓋茲面笑說：「也許是我發明的，但成名靠的是你。」",
      en: "Tired of waiting through full memory checks after every crash while building the IBM PC, David Bradley coded Ctrl+Alt+Del—deliberately hard to hit by accident—for quick warm reboots. Years later he quipped to Bill Gates: 'I may have invented it, but Bill made it famous.'"
    },
    source: {
      zh: "1981 · 美國佛州博卡拉頓 · IBM / 大衛・布萊德利",
      en: "1981 · Boca Raton, Florida · IBM / David Bradley"
    },
    query: "David Bradley 1981 Ctrl Alt Del IBM PC Bill Gates quote"
  },
  {
    id: "trash-can-desktop-metaphor",
    year: "1981",
    tag: "computing",
    title: {
      zh: "把冰冷目錄換成辦公室資料夾與垃圾桶，讓一般人看懂檔案系統",
      en: "Folders and a Trash Can Made File Systems Intuitively Human"
    },
    story: {
      zh: "1981 年 Xerox Star（以及隨後的 Apple Lisa 與 Macintosh）將指令列路徑改畫成螢幕上的紙張、資料夾與垃圾桶，拖曳丟棄即刪除。這套辦公桌隱喻把抽象樹狀儲存翻譯成日常直覺，延續至今仍統治桌面與行動螢幕。",
      en: "Starting with the 1981 Xerox Star and popularized by Apple's Lisa and Macintosh, abstract directory paths were redrawn as recognizable folders, papers, and a trash can. That office-desk metaphor opened personal computing to millions of non-programmers."
    },
    source: {
      zh: "1981 · 美國加州 · Xerox Star / 大衛・坎菲爾德・史密斯",
      en: "1981 · Palo Alto, California · Xerox Star / David Canfield Smith"
    },
    query: "Xerox Star 1981 desktop metaphor icons trash can David Canfield Smith"
  },
  {
    id: "tetris-soviet-elektronika",
    year: "1984",
    tag: "computing",
    title: {
      zh: "在沒有圖像螢幕的蘇聯舊電腦上寫方塊，意外點燃冷戰版權大戰",
      en: "Bracket Blocks on a Soviet Terminal Sparked a Global Hit"
    },
    story: {
      zh: "莫斯科研究員阿列克謝・帕基特諾夫拿課餘時間在只有純文字的 Elektronika 60 上，以一對方括號 [ ] 拼湊出俄式方塊《Tetris》。遊戲透過磁片悄然流往匈牙利與西方，竟引發跨國廠商與蘇聯官方長達數年的授權拉鋸。",
      en: "Working on a text-only Soviet Elektronika 60 computer in 1984, Alexey Pajitnov drew falling Tetris blocks using plain square brackets. Copied quietly onto floppies out of Moscow, it touched off a fierce Cold War licensing battle before conquering handheld consoles."
    },
    source: {
      zh: "1984 · 蘇聯莫斯科科學院 · 阿列克謝・帕基特諾夫",
      en: "1984 · Soviet Academy of Sciences, Moscow · Alexey Pajitnov"
    },
    query: "Alexey Pajitnov 1984 Tetris Elektronika 60 Soviet licensing"
  },
  {
    id: "konami-code-cheat",
    year: "1986",
    tag: "computing",
    title: {
      zh: "移植遊戲太難連自己都破不了關，忘記刪除的測試作弊碼成了經典暗語",
      en: "A Test Cheat Left Inside Because the Port Was Too Hard"
    },
    story: {
      zh: "橋本周久把大型街機《宇宙巡航艦》移植到紅白機時，覺得難度過高根本沒法順利測試，遂塞進「上上下下左右左右BA」解鎖全裝備。發售前因擔心刪改引發新錯便乾脆保留，讓這串按鍵成為跨世代的流行文化密碼。",
      en: "Finding his own NES port of Gradius too punishing to playtest, Kazuhisa Hashimoto slipped in an input sequence—Up, Up, Down, Down, Left, Right, Left, Right, B, A—for full power-ups. Left in to avoid last-minute bugs, the Konami Code became pop-culture shorthand."
    },
    source: {
      zh: "1986 · 日本 · Konami / 橋本周久",
      en: "1986 · Japan · Konami / Kazuhisa Hashimoto"
    },
    query: "Kazuhisa Hashimoto 1986 Konami Code Gradius NES playtest"
  },
  {
    id: "hypercard-bill-atkinson",
    year: "1987",
    tag: "computing",
    title: {
      zh: "萬維網尚未誕生之前，一套麥金塔「疊疊樂卡片」先教會大家點連結",
      en: "Clickable Card Stacks Previewed the Web Before HTML"
    },
    story: {
      zh: "蘋果工程師比爾・阿特金森在 1987 年造出 HyperCard，讓人免寫複雜底層也能自由連結文字卡片、按鈕與圖像。在公開全球資訊網普及前，這套簡易超媒體工具不但孕育了《神秘島》等名作，也啟發早年瀏覽器與 Wiki 構想。",
      en: "Before the public web arrived, Apple's Bill Atkinson built HyperCard in 1987, letting everyday Mac users stitch together clickable stacks of cards, images, and simple scripts. It powered hits like Myst and inspired early hypertext and wiki pioneers."
    },
    source: {
      zh: "1987 · 美國加州 · Apple / 比爾・阿特金森",
      en: "1987 · Cupertino, California · Apple / Bill Atkinson"
    },
    query: "Bill Atkinson 1987 HyperCard Apple hypertext Myst wiki"
  },
  {
    id: "doom-bsp-trees-speed",
    year: "1993",
    tag: "computing",
    title: {
      zh: "借用二十年前飛行模擬器幾何法，在老 486 電腦上飆出流暢 3D 走廊",
      en: "Flight-Sim Tree Math Made 3D Corridors Fly on Humble PCs"
    },
    story: {
      zh: "約翰・卡馬克開發《Doom》時發現即時排序場景多邊形會壓垮個人電腦，轉頭翻出源自 1969 年飛模研究、1980 年論文完善的「二元空間分割樹（BSP）」預先算好遮蔽順序。這個巧思令快節奏 3D 射擊遊戲正式成為 PC 標配。",
      en: "When real-time polygon sorting choked consumer PCs, John Carmack adapted Binary Space Partitioning (BSP) trees—rooted in 1969 flight-sim work and 1980 graphics papers—to precompute wall visibility. That geometric shortcut turned Doom into a watershed for 3D PC gaming."
    },
    source: {
      zh: "1993 · 美國德州 · id Software / 約翰・卡馬克",
      en: "1993 · Mesquite, Texas · id Software / John Carmack"
    },
    query: "John Carmack 1993 Doom BSP tree binary space partitioning"
  },
  {
    id: "scroll-wheel-mouse-patent",
    year: "1995",
    tag: "computing",
    title: {
      zh: "在滑鼠左右鍵之間塞進一枚刻度滾輪，解救瀏覽長網頁的食指",
      en: "Slipping a Notched Wheel Between Buttons Tamed Long Pages"
    },
    story: {
      zh: "隨著長篇試算表與網頁暴增，反覆拖曳細窄捲軸讓人焦躁。1995 年台灣昆盈（Genius）率先推出 EasyScroll 滾輪鼠，翌年微軟推出由艾瑞克・麥克爾曼推動的 IntelliMouse 並獲廣泛支援，從此滑動滾輪成為人人必備的手指習慣。",
      en: "As spreadsheets and web pages grew longer, grabbing skinny scrollbars became tedious. Genius shipped the EasyScroll wheel mouse in 1995, and Microsoft's IntelliMouse—championed by Eric Michelman in 1996—cemented notched-wheel scrolling as a universal desktop habit."
    },
    source: {
      zh: "1995 · 台灣昆盈與美國微軟 · EasyScroll / IntelliMouse",
      en: "1995 · Genius & Microsoft · EasyScroll / IntelliMouse"
    },
    query: "1995 Genius EasyScroll mouse wheel 1996 Microsoft IntelliMouse Eric Michelman"
  },
  {
    id: "minecraft-infiniminer-pivot",
    year: "2009",
    tag: "computing",
    title: {
      zh: "週末受啟發拼湊出的粗糙方塊洞穴，意外長成最暢銷數位沙盒",
      en: "A Weekend Block-Mining Prototype Grew Into the Best-Selling Game"
    },
    story: {
      zh: "瑞典獨立開發者馬庫斯・佩爾松（Notch）在 2009 年週末見獨立遊戲《Infiniminer》的方塊採礦機制有趣，便混合《矮人要塞》精神隨手寫出《Cave Game》原型。這個沒有劇情目標、畫質像積木的小品日後改名 Minecraft，席捲全球創意課堂。",
      en: "Inspired over a May 2009 weekend by the indie block-mining game Infiniminer and Dwarf Fortress, Marcus 'Notch' Persson coded a barebones prototype called Cave Game. With no scripted plot and chunky textures, Minecraft evolved into the best-selling video game in history."
    },
    source: {
      zh: "2009 · 瑞典斯德哥爾摩 · 馬庫斯・佩爾松 / Minecraft",
      en: "2009 · Stockholm, Sweden · Markus Persson / Minecraft"
    },
    query: "Markus Persson Notch 2009 Minecraft Infiniminer Cave Game"
  },
  {
    id: "therac-25-race-condition",
    year: "1985",
    tag: "computing",
    title: {
      zh: "撤除實體硬體連鎖只靠軟體把關，競態條件敲響安全關鍵工程警鐘",
      en: "Removing Hardware Interlocks Made Software Races Fatal"
    },
    story: {
      zh: "1985 至 1987 年間，Therac-25 放射治療機拿掉了前代實體防護開關，全權交由未充分驗證的多工軟體控制，操作員快速修正輸入時觸發罕見競態條件而導致致命過量輻射。這起慘劇促使安全關鍵系統將冗餘硬體與正式驗證列為鐵律。",
      en: "Between 1985 and 1987, the Therac-25 radiation machine replaced physical safety interlocks with under-tested concurrent software, triggering massive overdoses when operators typed corrections quickly. The tragedy reshaped curricula on race conditions and safety-critical engineering."
    },
    source: {
      zh: "1985 · 加拿大與美國 · AECL / Therac-25 事故調查",
      en: "1985 · Canada & United States · AECL / Therac-25"
    },
    query: "Therac-25 1985 1987 race condition radiation overdose Nancy Leveson"
  },
  {
    id: "morris-worm-first-panic",
    year: "1988",
    tag: "computing",
    title: {
      zh: "想寫隻小程式「順便量一下網路有多大」，重複感染臭蟲卻癱瘓一成主機",
      en: "A Program Built to Measure the Internet Crippled 10% of It"
    },
    story: {
      zh: "康乃爾研究生羅伯特・莫里斯於 1988 年釋出自我複製蠕蟲，原意只在測量當時網際網路規模，卻因設計漏洞讓同一台主機反覆感染而塞爆算力。約六千台伺服器離線的震撼促成了首支資安緊急應變中心 CERT 成立。",
      en: "Cornell graduate student Robert Tappan Morris released a self-replicating worm in November 1988 supposedly to gauge the internet's size. A flaw causing hosts to be reinfected repeatedly knocked roughly 10% of connected machines offline, prompting the creation of CERT."
    },
    source: {
      zh: "1988 · 美國康乃爾／麻省理工 · 羅伯特・莫里斯 / Morris Worm",
      en: "1988 · Cornell & MIT · Robert Tappan Morris / Morris Worm"
    },
    query: "Morris worm 1988 Robert Tappan Morris CERT internet"
  },
  {
    id: "pentium-fdiv-lookup-bug",
    year: "1994",
    tag: "computing",
    title: {
      zh: "除法查表漏填五個數字，算質數倒數的教授意外抓出英特爾晶片缺陷",
      en: "Five Missing Lookup Entries Caught an Intel Division Flaw"
    },
    story: {
      zh: "數學教授湯瑪斯・奈斯利研究攣生質數倒數和時，察覺 Pentium 處理器的除法結果總在極少數區間失準。追查發現硬體 SRT 查表 1,066 個條目裡居然漏填了 5 個數字；這場公關風暴迫使英特爾耗資約 4.75 億美元全面換貨。",
      en: "Computing sums of twin-prime reciprocals in 1994, math professor Thomas Nicely spotted rare division errors on Intel's new Pentium chip. Five missing values in a 1,066-entry hardware lookup table forced a recall costing Intel roughly $475 million."
    },
    source: {
      zh: "1994 · 美國維吉尼亞 · 湯瑪斯・奈斯利 / Intel Pentium FDIV",
      en: "1994 · Lynchburg College · Thomas Nicely / Intel Pentium FDIV"
    },
    query: "Pentium FDIV bug 1994 Thomas Nicely twin primes lookup table Intel"
  },
  {
    id: "ariane-5-integer-overflow",
    year: "1996",
    tag: "computing",
    title: {
      zh: "直接沿用舊火箭軟體忘了重測，64 位元塞爆 16 位元讓火箭 37 秒解體",
      en: "Unverified Code Reuse Destroyed a $370M Rocket in 37 Seconds"
    },
    story: {
      zh: "亞利安 5 號首飛未重新驗證就直接沿用前代慣性導引模組。加速遠快於舊型的彈道讓 64 位元浮點數溢出 16 位元有號整數上限，備援系統讀到同樣錯誤後雙雙當機並誤扳噴嘴，價值 3.7 億美元的火箭在升空 37 秒後自毀。",
      en: "Ariane 5's maiden flight reused inertial software from slower Ariane 4 without re-testing its assumptions. Converting a larger 64-bit horizontal velocity float into a 16-bit signed integer overflowed both main and backup units, destroying the $370 million launch 37 seconds after liftoff."
    },
    source: {
      zh: "1996 · 法屬圭亞那庫魯 · ESA / Ariane 5 Flight 501",
      en: "1996 · Kourou, French Guiana · ESA / Ariane 5 Flight 501"
    },
    query: "Ariane 5 Flight 501 1996 integer overflow 64-bit float 16-bit"
  },
  {
    id: "mars-climate-orbiter-units",
    year: "1999",
    tag: "computing",
    title: {
      zh: "一邊吐出磅力秒、一邊照收牛頓秒，單位沒對齊讓火星探測器化作流星",
      en: "A Unit Mismatch Turned a Mars Orbiter Into Atmospheric Ash"
    },
    story: {
      zh: "火星氣候探測器耗資逾億卻在進入軌道時低空焚毀。調查揭示癥結極度日常：洛克希德・馬丁地面程式輸出的推進力單位是英制「磅力・秒」，NASA 導航軟體卻預期公制「牛頓・秒」，相差 4.45 倍的微小偏差逐日累積釀災。",
      en: "NASA's Mars Climate Orbiter burned up entering the Martian atmosphere in 1999 after a mundane interface slip: Lockheed Martin's ground software emitted thrust in imperial pound-force seconds while NASA's navigation code expected metric newton-seconds—off by a factor of 4.45."
    },
    source: {
      zh: "1999 · 美國 JPL / 火星軌道 · NASA Mars Climate Orbiter",
      en: "1999 · JPL / Mars Orbit · NASA Mars Climate Orbiter"
    },
    query: "Mars Climate Orbiter 1999 unit mismatch pound-force seconds newton-seconds"
  },
  {
    id: "y2k-two-digit-thrift",
    year: "1999",
    tag: "computing",
    title: {
      zh: "為省打孔卡兩格欄位只存年份後兩碼，逼出跨世紀全球程式體檢",
      en: "Saving Two Bytes on Punched Cards Triggered a Global Audit"
    },
    story: {
      zh: "1960 年代記憶體與紙卡欄位寸土寸金，許多系統乾脆把 1975 簡寫成「75」，埋下千禧年倒退為 1900 的隱患。正因跨國工程師在 1999 年前投入龐大預算搶修測試，跨年鐘響當晚才風平浪靜，反讓外界誤以為從未有過危機。",
      en: "Early programmers omitted the '19' from years to save precious bytes on punched cards and costly memory. The quiet uneventful arrival of 2000 wasn't proof of hype—it reflected vast global remediation that audited and patched legacy software before midnight."
    },
    source: {
      zh: "1999 · 全球資訊基礎設施 · Y2K 千禧蟲檢修潮",
      en: "1999 · Global Infrastructure · Y2K Remediation"
    },
    query: "Y2K bug 1999 two-digit year punched cards global remediation"
  },
  {
    id: "knight-capital-dead-flag",
    year: "2012",
    tag: "computing",
    title: {
      zh: "重複使用廢棄設定旗標加上漏更新一台伺服器，45 分鐘蒸發 4.4 億美元",
      en: "One Unpatched Server and a Reused Flag Lost $440M in 45 Minutes"
    },
    story: {
      zh: "2012 年騎士資本部署新交易程式時，工程師不慎漏掉八台伺服器中的一台，還重複挪用了八年前舊測試模組「Power Peg」的廢棄開關。開盤後該機誤將舊碼全面喚醒狂送買賣單，短短 45 分鐘慘賠約 4.4 億美元並瀕臨瓦解。",
      en: "During an August 2012 rollout, Knight Capital updated seven of eight trading servers while reusing a retired deployment flag. On the lone unpatched machine, that flag resurrected defunct 'Power Peg' test code—firing erroneous orders that wiped out $440 million in 45 minutes."
    },
    source: {
      zh: "2012 · 美國紐約證交所 · Knight Capital 交易事故",
      en: "2012 · NYSE, New York · Knight Capital Group"
    },
    query: "Knight Capital 2012 Power Peg dead flag 440 million 45 minutes"
  },
  {
    id: "heartbleed-missing-bounds",
    year: "2014",
    tag: "computing",
    title: {
      zh: "少寫一行長度檢查，讓 OpenSSL 靜默洩漏伺服器記憶體長達兩年",
      en: "One Missing Length Check Leaked Server Memory for Two Years"
    },
    story: {
      zh: "開源加密函式庫 OpenSSL 在 2012 年加入 TLS 心跳保活延伸時，漏掉驗證對方宣稱的回傳長度是否與實際資料相符。這個單行疏失讓任何人都能合法套出伺服器高達 64 KB 的鄰近記憶體片段，直到兩年後才被安全團隊揭露修補。",
      en: "When OpenSSL added the TLS heartbeat extension, it forgot to verify that the claimed payload length matched the bytes actually sent. That single missing bounds check let callers silently siphon 64 KB chunks of server memory for two years until disclosed in 2014."
    },
    source: {
      zh: "2014 · 全球網路 / 芬蘭 Codenomicon 與 Google · Heartbleed",
      en: "2014 · Codenomicon & Google Security · OpenSSL Heartbleed"
    },
    query: "Heartbleed 2014 OpenSSL missing bounds check TLS heartbeat"
  },
  {
    id: "dijkstra-cafe-twenty-minutes",
    year: "1956",
    tag: "computing",
    title: {
      zh: "咖啡館露台坐了二十分鐘，沒用紙筆就構思出導航軟體核心演算法",
      en: "A Shortest-Path Algorithm Conceived in 20 Minutes Over Coffee"
    },
    story: {
      zh: "艾茲格・戴克斯特拉想替荷蘭新電腦設計展示程式，算清楚鹿特丹到格羅寧根的最短鐵路距離。陪未婚妻逛街後坐進阿姆斯特丹咖啡館，他在沒動筆的情況下花了約二十分鐘構想出經典最短路徑演算法，如今指引著全球地圖與封包路由。",
      en: "Needing a demo to find the shortest rail route between Rotterdam and Groningen on a new Dutch computer, Edsger Dijkstra sat on an Amsterdam café terrace with his fiancée in 1956. Without pencil or paper, he solved Dijkstra's shortest-path algorithm in roughly twenty minutes."
    },
    source: {
      zh: "1956 · 荷蘭阿姆斯特丹 · 艾茲格・戴克斯特拉",
      en: "1956 · Amsterdam, Netherlands · Edsger W. Dijkstra"
    },
    query: "Edsger Dijkstra 1956 shortest path algorithm Amsterdam cafe 20 minutes"
  },
  {
    id: "perceptron-navy-hype",
    year: "1958",
    tag: "computing",
    title: {
      zh: "類比電位器接成早期神經網路，過度吹噓卻引爆了首場 AI 寒冬",
      en: "Overhyped Analog Neurons Triggered the First AI Winter"
    },
    story: {
      zh: "法蘭克・羅森布拉特用成排可調電位器組出學習分類圖案的 Mark I 感知器，媒體競相報導「電腦即將能走路說話與自我意識」。直到 1969 年明斯基與派珀特指出單層感知器連簡單 XOR 都解不開，資金迅速退潮開啟首場 AI 寒冬。",
      en: "Frank Rosenblatt wired potentiometers into the Mark I Perceptron to classify simple shapes, sparking bold headlines promising conscious machines. When Minsky and Papert highlighted single-layer XOR limits in 1969, funding evaporated into the first AI winter."
    },
    source: {
      zh: "1958 · 美國康乃爾航空實驗室 · 法蘭克・羅森布拉特",
      en: "1958 · Cornell Aeronautical Laboratory · Frank Rosenblatt"
    },
    query: "Frank Rosenblatt 1958 Perceptron New York Times Minsky Papert XOR"
  },
  {
    id: "quicksort-russian-dict",
    year: "1959",
    tag: "computing",
    title: {
      zh: "在莫斯科幫俄英機器翻譯整理磁帶詞典，順手發明最快的排序演算法之一",
      en: "Sorting Russian Dictionary Tape Inspired Quicksort"
    },
    story: {
      zh: "英國學者東尼・霍爾在莫斯科參與俄英翻譯研究時，想幫整批句子依字母順序重排好查詢磁帶詞典。原以為氣泡排序太慢，他靈機一動先選樞軸把字詞對半切開遞迴處理，順手寫下日後無數函式庫內建的 Quicksort。",
      en: "Working on Russian-to-English machine translation in Moscow, Tony Hoare needed to sort words rapidly to scan a dictionary on magnetic tape. Rejecting sluggish methods, he partitioned items around a pivot recursively—inventing Quicksort, still a staple of standard libraries."
    },
    source: {
      zh: "1959 · 蘇聯莫斯科大學 · 東尼・霍爾",
      en: "1959 · Moscow State University · Tony Hoare"
    },
    query: "Tony Hoare 1959 Quicksort Moscow Russian English machine translation"
  },
  {
    id: "fft-cooley-tukey-nuclear",
    year: "1965",
    tag: "computing",
    title: {
      zh: "為從地震波偵測秘密核試爆，重新發現被高斯藏進手稿的快速傅立葉轉換",
      en: "Detecting Secret Nuclear Tests Revived the Fast Fourier Transform"
    },
    story: {
      zh: "約翰・圖基在評估如何從長串地震數據揪出蘇聯地下核試時，構思出大幅縮減運算量的分治頻譜演算法，並與詹姆斯・庫利於 1965 年聯名發表（事後才知高斯早於 1805 年寫過雛形）。FFT 讓音訊、影像壓縮與無線通訊成為可能。",
      en: "Discussing how to catch covert Soviet nuclear blasts inside seismic records, John Tukey sketched a divide-and-conquer spectral shortcut that James Cooley implemented and co-published in 1965—unaware Gauss had scribbled a version in 1805. The FFT underpins modern audio, imaging, and wireless tech."
    },
    source: {
      zh: "1965 · 美國 IBM 與普林斯頓 · 庫利與圖基",
      en: "1965 · IBM & Princeton · James Cooley & John Tukey"
    },
    query: "Cooley Tukey 1965 FFT nuclear test detection seismic Gauss 1805"
  },
  {
    id: "eliza-therapist-illusion",
    year: "1966",
    tag: "computing",
    title: {
      zh: "寫出幾行關鍵字反問句想戳破 AI 神話，秘書竟請他出去以便單獨傾訴",
      en: "A Script Meant to Expose Shallow AI Fooled Its Creator's Office"
    },
    story: {
      zh: "麻省理工學者約瑟夫・魏澤鮑姆用極簡句型替換寫了仿心理師對話程式 ELIZA，原本只想證明電腦根本「不懂」人類情感。不料連他自己親手看程式寫成的秘書，聊著聊著竟認真請他離開房間，以便和終端機「私下談話」。",
      en: "MIT's Joseph Weizenbaum wrote the simple pattern-matching script ELIZA in 1966 to show how easily people project meaning onto shallow software. He was shaken when his own secretary—who had watched him build it—asked him to leave the room so she could converse with it privately."
    },
    source: {
      zh: "1966 · 美國麻省理工學院 · 約瑟夫・魏澤鮑姆 / ELIZA",
      en: "1966 · MIT · Joseph Weizenbaum / ELIZA"
    },
    query: "Joseph Weizenbaum 1966 ELIZA secretary leave the room MIT"
  },
  {
    id: "astar-shakey-robot",
    year: "1968",
    tag: "computing",
    title: {
      zh: "為了讓會晃動的機器人繞開房裡木箱，史丹佛團隊定出 A* 尋路演算法",
      en: "Helping Shakey the Robot Dodge Boxes Yielded A* Search"
    },
    story: {
      zh: "史丹佛研究所打造首台能自行規劃路線的輪式機器人「Shakey」時，需要它又快又準繞過房間裡的障礙物。彼得・哈特、尼爾斯・尼爾森與伯特蘭・拉斐爾結合實走成本與距離估計，寫出如今無數電玩與地圖仰賴的 A* 搜尋法。",
      en: "To help SRI's pioneering wheeled robot Shakey navigate around scattered boxes efficiently, Peter Hart, Nils Nilsson, and Bertram Raphael combined actual travel cost with goal-distance estimates. Their 1968 A* algorithm remains the go-to pathfinder for games and robotics."
    },
    source: {
      zh: "1968 · 美國史丹佛研究所 · 哈特、尼爾森與拉斐爾",
      en: "1968 · Stanford Research Institute · Hart, Nilsson & Raphael"
    },
    query: "1968 A* algorithm Shakey robot SRI Hart Nilsson Raphael"
  },
  {
    id: "bloom-filter-hyphenation",
    year: "1970",
    tag: "computing",
    title: {
      zh: "把五十萬個英文斷字規則擠進迷你記憶體，偶爾「誤判」反而換來百倍省空間",
      en: "Allowing Tiny False Positives Fit Half a Million Words in RAM"
    },
    story: {
      zh: "1970 年記憶體極度昂貴，伯頓・布隆為了替五十萬個英文單字的斷字例外表節省空間，想出用多個雜湊值與位元陣列記錄存在與否——從不漏報、僅允許極低誤報率。布隆過濾器如今靜靜守護著資料庫索引與瀏覽器惡意網址篩查。",
      en: "With memory scarce in 1970, Burton Bloom wanted to check a 500,000-word hyphenation list without storing full words. By hashing entries into a tiny bit array that guarantees no false negatives while accepting rare false positives, Bloom filters now accelerate databases and safe-browsing checks."
    },
    source: {
      zh: "1970 · 美國麻州 · 伯頓・布隆 / Bloom Filter",
      en: "1970 · Massachusetts · Burton Howard Bloom"
    },
    query: "Burton Howard Bloom 1970 Bloom filter hyphenation CACM"
  },
  {
    id: "merkle-hash-tree",
    year: "1979",
    tag: "computing",
    title: {
      zh: "層層雜湊疊成的「防竄改金字塔」，默默撐起 Git 版本庫與區塊鏈驗證",
      en: "A Pyramid of Hashes Later Secured Git and Blockchains"
    },
    story: {
      zh: "拉爾夫・默克爾於 1979 年取得雜湊樹專利，讓大量資料逐層壓縮成單一根雜湊值：哪怕只改動底層一個位元，頂端指紋立刻劇變且能對數級速查位置。這棵樹後來成為 Git 快照驗證、憑證透明度與區塊鏈不可或缺的骨骼。",
      en: "Patented by Ralph Merkle in 1979, a hash tree compresses vast datasets into one root fingerprint so any single flipped bit invalidates the top while letting differences be pinpointed quickly. Merkle trees later became foundational for Git integrity checks and blockchains."
    },
    source: {
      zh: "1979 · 美國史丹佛大學 · 拉爾夫・默克爾",
      en: "1979 · Stanford University · Ralph Merkle"
    },
    query: "Ralph Merkle 1979 Merkle tree patent hash tree cryptography"
  },
  {
    id: "backpropagation-revival",
    year: "1986",
    tag: "computing",
    title: {
      zh: "把誤差逐層倒推回去微調權重，讓沈睡已久的多層神經網路重新甦醒",
      en: "Sending Errors Backward Awoke Multi-Layer Neural Networks"
    },
    story: {
      zh: "承接林奈馬與沃博斯更早期的反向微分概念，魯梅爾哈特、辛頓與威廉斯於 1986 年在《自然》闡明反向傳播訓練法如何突破單層網路限制。它讓多層類神經網路得以學習複雜特徵，埋下日後深度學習大爆發的種子。",
      en: "Building on earlier reverse-mode differentiation ideas from Linnainmaa and Werbos, Rumelhart, Hinton, and Williams demonstrated in 1986 how backpropagation could efficiently train multi-layer neural networks—laying the mathematical fuse for deep learning."
    },
    source: {
      zh: "1986 · 美國與英國 · 魯梅爾哈特、辛頓與威廉斯",
      en: "1986 · UCSD & Carnegie Mellon · Rumelhart, Hinton & Williams"
    },
    query: "Rumelhart Hinton Williams 1986 backpropagation Nature neural networks"
  },
  {
    id: "pagerank-backrub-links",
    year: "1996",
    tag: "computing",
    title: {
      zh: "借鑑學術論文引用次數替網頁排座次，BackRub 蛻變成搜尋帝國",
      en: "Academic Citation Math Turned 'BackRub' Into Ranked Search"
    },
    story: {
      zh: "面對滿是雜訊與關鍵字堆砌的早期入口網站，史丹佛博士生賴利・佩吉與謝爾蓋・布林反過來追蹤誰連結向某個網頁，把每個超連結視作一場學術投票。這個最初名為 BackRub 的排名演算法 PageRank，徹底改變人類檢索知識的方式。",
      en: "Tired of spammy early search directories, Stanford doctoral students Larry Page and Sergey Brin borrowed academic citation counting to score webpages by their incoming links. Starting under the name BackRub, PageRank turned chaotic web links into ranked answers."
    },
    source: {
      zh: "1996 · 美國史丹佛大學 · 佩吉與布林 / PageRank",
      en: "1996 · Stanford University · Larry Page & Sergey Brin"
    },
    query: "Larry Page Sergey Brin 1996 BackRub PageRank Stanford"
  },
  {
    id: "deep-blue-kasparov-glitch",
    year: "1997",
    tag: "computing",
    title: {
      zh: "系統當機前隨手吐出的怪異一步棋，反讓棋王卡斯帕洛夫懷疑機器藏有靈魂",
      en: "A Fallback Glitch Unsettled Garry Kasparov Into Seeing Genius"
    },
    story: {
      zh: "1997 年 IBM 深藍與西洋棋王卡斯帕洛夫重賽首局尾聲，程式罕見觸發臭蟲，被迫啟動最後備援丟出看似毫無章法的一步。賽後才證實這只是故障，卻令卡斯帕洛夫疑心機器擁有超越人類的深算，進而在次局心神不寧落入下風。",
      en: "Late in Game 1 of the 1997 rematch, a bug stopped IBM's Deep Blue from choosing normally and forced a random-like fallback move. Revealed years later as a glitch, that eerie move rattled Garry Kasparov into overestimating the machine's depth heading into Game 2."
    },
    source: {
      zh: "1997 · 美國紐約 · IBM Deep Blue / 卡斯帕洛夫",
      en: "1997 · New York · IBM Deep Blue / Garry Kasparov"
    },
    query: "Deep Blue 1997 Kasparov Game 1 bug move 44 random fallback"
  },
  {
    id: "alexnet-gpu-imagenet",
    year: "2012",
    tag: "computing",
    title: {
      zh: "臥室裡兩張電玩顯示卡跑出驚人辨識率，一夕引爆現代深度學習浪潮",
      en: "Two Bedroom Gaming GPUs Ignited the Deep-Learning Boom"
    },
    story: {
      zh: "亞歷克斯・克里熱夫斯基在臥室裡用兩張消費級 NVIDIA 顯示卡，與伊利亞・蘇茨克維、傑佛瑞・辛頓訓練出卷積神經網路 AlexNet。在 2012 年 ImageNet 競賽中，它將辨識錯誤率一口氣從約 26% 砍至 15%，宣告人工智慧典範劇變。",
      en: "Training a deep convolutional network on two consumer gaming GPUs in his bedroom, Alex Krizhevsky—with Ilya Sutskever and Geoffrey Hinton—entered AlexNet into the 2012 ImageNet challenge. Slashing top-5 error from roughly 26% to 15% triggered the modern AI boom."
    },
    source: {
      zh: "2012 · 加拿大多倫多大學 · AlexNet 團隊",
      en: "2012 · University of Toronto · Krizhevsky, Sutskever & Hinton"
    },
    query: "AlexNet 2012 ImageNet two GTX 580 GPUs Krizhevsky Hinton"
  },
  {
    id: "alphago-move-37",
    year: "2016",
    tag: "computing",
    title: {
      zh: "圍棋 AI 落下人類萬中無一的「第 37 手」，重寫數千年定式直覺",
      en: "AlphaGo's 1-in-10,000 Move 37 Rewrote Millennia of Go Intuition"
    },
    story: {
      zh: "2016 年 AlphaGo 與棋王李世乭第二局中，機器落下一記被職業解說當成失誤的五路肩衝「第 37 手」——模型自評人類會下出的機率僅約萬分之一。這步奇著最終鎖定勝局，也迫使圍棋界重新審視流傳千年的人類棋理。",
      en: "In Game 2 against Lee Sedol, DeepMind's AlphaGo played a fifth-line shoulder hit—Move 37—that commentators initially mistook for a blunder; the system estimated only a 1-in-10,000 chance a human would play it. It turned the game and permanently broadened Go theory."
    },
    source: {
      zh: "2016 · 韓國首爾 · DeepMind AlphaGo / 李世乭",
      en: "2016 · Seoul, South Korea · DeepMind AlphaGo / Lee Sedol"
    },
    query: "AlphaGo 2016 Move 37 Lee Sedol Game 2 1 in 10000"
  },
  {
    id: "transformer-attention-paper",
    year: "2017",
    tag: "computing",
    title: {
      zh: "果斷拋棄逐字循環，八位研究員用「自我注意力」打開大型語言模型紀元",
      en: "Dropping Recurrence for Self-Attention Launched the LLM Era"
    },
    story: {
      zh: "在自然語言處理還仰賴慢慢逐字閱讀的循環網路時，Google 八位研究員於 2017 年發表《Attention Is All You Need》，證明只靠平行運算的自我注意力機制即可掌握長距語意。Transformer 架構就此點燃生成式 AI 的爆炸成長。",
      en: "While language models still crept word-by-word through recurrent networks, eight Google researchers published 'Attention Is All You Need' in 2017, replacing recurrence with parallel self-attention. The Transformer architecture powered the explosive rise of modern LLMs."
    },
    source: {
      zh: "2017 · 美國 Google Brain / Research · Transformer 團隊",
      en: "2017 · Google Brain / Research · Vaswani et al."
    },
    query: "Attention Is All You Need 2017 Transformer Google Vaswani"
  },
  {
    id: "steno-tongue-stones-strata",
    year: "1669",
    tag: "earth",
    title: {
      zh: "被當成「舌石」的鯊魚牙齒，寫下地層疊置三原則",
      en: "Fossil Shark Teeth Revealed the Laws of Stratigraphy"
    },
    story: {
      zh: "丹麥解剖學家史丹諾受命解剖一條巨鯊時，發現牠的牙齒竟與地中海岩壁常見的「舌石」完全一致。他據此推論岩石曾經是軟泥沉積，並提出地層「下老上新」、原始水平與側向連續原則，替地質學立下第一把讀層尺。",
      en: "While dissecting a giant shark in Tuscany, Danish anatomist Nicolas Steno matched its teeth to stone \"tongue stones\" long embedded in inland cliffs. Recognizing fossils as remains of ancient life in former seabed mud, he formulated the foundational principles of superposition and original horizontality."
    },
    source: {
      zh: "1669 · 義大利托斯卡納 · 尼古拉斯·史丹諾《固體論序言》",
      en: "1669 · Tuscany, Italy · Nicolas Steno, De solido intra solidum"
    },
    query: "Nicolas Steno 1669 glossopetrae shark teeth stratigraphy De solido"
  },
  {
    id: "hutton-siccar-point-deep-time",
    year: "1788",
    tag: "earth",
    title: {
      zh: "海岬斷崖上直立撞上平躺的岩層，掀開地球的深邃時間",
      en: "Tilted Rock Under Flat Beds Opened Deep Time at Siccar Point"
    },
    story: {
      zh: "蘇格蘭學者哈頓搭小船停靠西卡角，指著底下近乎垂直的灰砂岩與上方平緩覆蓋的紅砂岩，算出中間橫跨了造山、侵蝕、沉海與再堆積的漫長循環。同行者普萊費爾後來寫道，望進這道不整合面，彷彿看見「沒有開端痕跡，也無終結之期」。",
      en: "Landing by boat at Siccar Point in Scotland, James Hutton pointed to nearly vertical gray sandstone truncated beneath gently sloping red beds—proof of vast cycles of uplift, erosion, and burial. Companion John Playfair later wrote that the view left the mind giddy looking \"no vestige of a beginning, no prospect of an end.\""
    },
    source: {
      zh: "1788 · 蘇格蘭西卡角 · 詹姆斯·哈頓與約翰·普萊費爾",
      en: "1788 · Siccar Point, Scotland · James Hutton & John Playfair"
    },
    query: "James Hutton 1788 Siccar Point angular unconformity deep time"
  },
  {
    id: "william-smith-strata-map",
    year: "1815",
    tag: "earth",
    title: {
      zh: "挖運河的測量師靠貝殼化石，畫出世上首幅全國地質圖",
      en: "A Canal Surveyor Drew the First National Geological Map"
    },
    story: {
      zh: "英國運河工程師威廉·史密斯在礦坑與溝渠間注意到，特定化石總是穩穩待在同一地層順序中，即使相隔數百公里也不出差錯。憑藉雙腳丈量與手繪上色，他在 1815 年完成英格蘭與威爾斯地層圖，讓地底岩層第一次能被「按圖索驥」。",
      en: "Surveying canals and coal pits across Britain, William Smith noticed that distinct fossil assemblages always appeared in the same vertical order. By 1815 he published the first nationwide, hand-colored geological map of England and Wales, turning fossils into reliable markers for tracking buried rock strata."
    },
    source: {
      zh: "1815 · 英國倫敦 · 威廉·史密斯《英格蘭與威爾斯地層圖》",
      en: "1815 · London, England · William Smith, Geological Map of England and Wales"
    },
    query: "William Smith 1815 geological map England Wales index fossils"
  },
  {
    id: "lyell-serapis-uniformitarianism",
    year: "1830",
    tag: "earth",
    title: {
      zh: "神殿石柱上的海生鑽孔貝痕，替「現在是過去的鑰匙」作證",
      en: "Clam Borings on Roman Columns Backed Gradual Geology"
    },
    story: {
      zh: "萊爾在《地質學原理》開篇放上義大利塞拉皮斯神殿的三根大理石柱：柱身中段布滿海生石蟶鑽出的密孔，證明整座海岸在過去兩千年間曾沉入海底又緩慢抬升。他主張今日細水長流的營力，乘上足夠長的時間，就足以雕塑山脈與峽谷。",
      en: "Charles Lyell featured the Roman columns at Pozzuoli on the frontispiece of Principles of Geology, their mid-sections riddled with marine clam borings proving the coast had sunk beneath the sea and risen again within historic times. The image anchored uniformitarianism: slow present-day forces, given immense time, shape entire landscapes."
    },
    source: {
      zh: "1830 · 義大利波佐利 · 查爾斯·萊爾《地質學原理》",
      en: "1830 · Pozzuoli, Italy · Charles Lyell, Principles of Geology"
    },
    query: "Charles Lyell 1830 Temple of Serapis Pozzuoli Principles of Geology"
  },
  {
    id: "mohs-scratch-hardness-scale",
    year: "1812",
    tag: "earth",
    title: {
      zh: "不用儀器只靠彼此刮擦，排定礦物世界十階硬度尺",
      en: "Ten Minerals Scratching Each Other Built Geology's Hardness Scale"
    },
    story: {
      zh: "奧地利礦物學家摩斯放棄只看外型或化學成分，改用「誰能刮傷誰」的野戰方法，依序選出滑石、石膏、方解石到剛玉與鑽石十種標準礦物。這把非線性卻極實用的相對硬度尺，至今仍躺在每位地質學徒的背包裡。",
      en: "Rather than relying solely on crystal shape or chemistry, mineralogist Friedrich Mohs ranked ten reference minerals—from talc (1) to diamond (10)—by which could visibly scratch another. Though non-linear in absolute hardness, the simple field test became a universal bedrock tool."
    },
    source: {
      zh: "1812 · 奧地利格拉茨 · 弗里德里希·摩斯",
      en: "1812 · Graz, Austria · Friedrich Mohs, Versuche einer Elementarmethode"
    },
    query: "Friedrich Mohs 1812 mineral hardness scale Graz talc diamond"
  },
  {
    id: "oldham-earths-core-waves",
    year: "1906",
    tag: "earth",
    title: {
      zh: "對蹠地遲到的地震波，第一次證實地球內部藏著核心",
      en: "Delayed Seismic Waves Proved Earth Has a Central Core"
    },
    story: {
      zh: "愛爾蘭地質學家奧爾德姆彙整多起大地震在全球地震儀上的抵達時刻，發現震央另一側約 120 度以外的 P 波集體遲到。他推斷地球並非均質實心球，中央必定藏著一顆讓地震波驟然減速折射的核心。",
      en: "Compiling global arrival times from major earthquakes, Irish geologist Richard Dixon Oldham noticed that compressional P-waves turned up systematically late on the far side of the planet. He deduced that Earth is not uniform rock inside, but contains a distinct central core that slows and bends seismic waves."
    },
    source: {
      zh: "1906 · 英國倫敦地質學會 · 理查·迪克森·奧爾德姆",
      en: "1906 · Geological Society of London · Richard Dixon Oldham"
    },
    query: "Richard Dixon Oldham 1906 Earth core seismic P-wave delay"
  },
  {
    id: "moho-crust-mantle-boundary",
    year: "1909",
    tag: "earth",
    title: {
      zh: "一場庫帕山谷地震的兩組波訊，劃出地殼與地函的界線",
      en: "Double Seismic Arrivals Marked the Crust–Mantle Boundary"
    },
    story: {
      zh: "1909 年克羅埃西亞發生規模 5.6 地震後，薩格勒布台長莫霍羅維奇向歐洲各測站索取紀錄，驚見部分地震波竟以兩組速度分批抵達。唯一的解釋是地底數十公里處存在一道密度陡升的介面，讓折射波反超直達波——後世稱為「莫氏不連續面」。",
      en: "Collecting European seismograms after the 1909 Kupa Valley earthquake in Croatia, Andrija Mohorovičić spotted two distinct sets of P- and S-waves arriving from a single quake. The faster set had refracted along denser rock beneath a sharp boundary—now known as the Moho separating crust from mantle."
    },
    source: {
      zh: "1909 · 克羅埃西亞薩格勒布 · 安德里亞·莫霍羅維奇",
      en: "1909 · Zagreb, Croatia · Andrija Mohorovičić, Kupa Valley earthquake"
    },
    query: "Andrija Mohorovicic 1909 Kupa Valley earthquake Moho discontinuity"
  },
  {
    id: "gutenberg-core-mantle-2900km",
    year: "1914",
    tag: "earth",
    title: {
      zh: "橫波在 103 度後全面失聲，算出地核深埋 2,900 公里",
      en: "A Silent Zone Placed the Core–Mantle Boundary at 2,900 km"
    },
    story: {
      zh: "德國地震學家古騰堡在哥廷根系統分析全球震波走時曲線，精準定位出 P 波驟然降速、S 波徹底消失的「影帶」。他在 1914 年算出地函與地核的介面深度約為 2,900 公里，與現代衛星及震波層析數值誤差不到 15 公里。",
      en: "Analyzing global earthquake travel-time curves at Göttingen, Beno Gutenberg pinpointed the shadow zone where P-waves sharply slow and S-waves vanish entirely. His 1914 calculation placed the core–mantle boundary about 2,900 km beneath the surface—remarkably close to modern measurements."
    },
    source: {
      zh: "1914 · 德國哥廷根 · 班諾·古騰堡《論地震波 VII A》",
      en: "1914 · Göttingen, Germany · Beno Gutenberg, Über Erdbebenwellen VII A"
    },
    query: "Beno Gutenberg 1914 2900 km core-mantle boundary Erdbebenwellen"
  },
  {
    id: "boltwood-radiometric-rock-dating",
    year: "1907",
    tag: "earth",
    title: {
      zh: "把礦物裡的鈾鉛比例當沙漏，地球年齡一口氣跳上億年",
      en: "Uranium-to-Lead Ratios Turned Rocks Into Atomic Hourglasses"
    },
    story: {
      zh: "耶魯化學家博爾特伍德採納盧瑟福的建議，將礦物中穩定增加的鉛視為鈾衰變的終產物，測量各國古岩中的鉛鈾比值。他算出的樣本年代落在 4.1 億至 22 億年之間，徹底擊碎當時物理學家推估地球僅數千萬歲的上限。",
      en: "Following Ernest Rutherford's hint that radioactive decay could serve as a clock, Yale chemist Bertram Boltwood measured lead-to-uranium ratios in mineral crystals from different geological eras. His ages ranged from 410 million to 2.2 billion years, shattering prevailing estimates of a young Earth."
    },
    source: {
      zh: "1907 · 美國耶魯大學 · 伯特倫·博爾特伍德",
      en: "1907 · Yale University, USA · Bertram Boltwood, American Journal of Science"
    },
    query: "Bertram Boltwood 1907 radiometric dating uranium lead rocks"
  },
  {
    id: "holmes-geological-timescale",
    year: "1913",
    tag: "earth",
    title: {
      zh: "替化石年代表填上絕對數字，並早早寫下地函對流假說",
      en: "First Quantitative Radiometric Timescale Anchored Earth History"
    },
    story: {
      zh: "英國地質學家亞瑟·霍姆斯在 23 歲時出版《地球的年齡》，首度用放射定年資料校準整個顯生宙與前寒武紀年表，推估地球至少 16 億歲。他後來更在 1928 年超前時代提出「地函熱對流」機制，替漂移的大陸找到了消失已久的引擎。",
      en: "At age 23, British geologist Arthur Holmes published The Age of the Earth, anchoring classic fossil eras with radiometric dates and estimating a planet at least 1.6 billion years old. By 1928 he also sketched mantle convection as a thermal engine capable of driving drifting continents."
    },
    source: {
      zh: "1913 · 英國倫敦 · 亞瑟·霍姆斯《地球的年齡》",
      en: "1913 · London, England · Arthur Holmes, The Age of the Earth"
    },
    query: "Arthur Holmes 1913 The Age of the Earth radiometric timescale mantle convection"
  },
  {
    id: "san-andreas-elastic-rebound",
    year: "1906",
    tag: "earth",
    title: {
      zh: "被剪斷挪移數公尺的牧場圍欄，揭開地震的「彈性回彈」",
      en: "Offset Fence Lines Revealed How Faults Snap Back in Earthquakes"
    },
    story: {
      zh: "1906 年舊金山大地震後，地質學家沿聖安地列斯斷層實地勘查，記錄到數公尺水平錯移的柵欄、道路與三角測量點。里德比較震前震後的測網位移，在 1910 年提出彈性回彈理論：岩層先緩慢累積彎曲應變，直到超過摩擦力瞬間彈開釋放能量。",
      en: "Surveying ruptured roads and split ranch fences along the San Andreas Fault after the 1906 San Francisco earthquake, geologists mapped meters of horizontal slip. Comparing triangulation surveys before and after the quake, Harry Fielding Reid formulated elastic rebound theory: rock bends slowly under stress until it snaps."
    },
    source: {
      zh: "1906 · 美國加州聖安地列斯斷層 · 安德魯·勞森與哈里·里德",
      en: "1906 · San Andreas Fault, California · Andrew Lawson & Harry Fielding Reid"
    },
    query: "1906 San Francisco earthquake San Andreas fault elastic rebound Reid Lawson"
  },
  {
    id: "wadati-benioff-subduction-zone",
    year: "1928",
    tag: "earth",
    title: {
      zh: "從海溝往陸地斜插數百公里的震源帶，畫出板塊俯衝的輪廓",
      en: "Inclined Deep Earthquakes Traced Plunging Tectonic Slabs"
    },
    story: {
      zh: "日本氣象學家和達清夫在 1928 年確認數百公里地底確實會發生深源地震，隨後更發現從日本海溝往大陸方向，震源越排越深。美國地震學家班尼奧夫在 1949 年於環太平洋驗證同樣斜面，這道「和達－班尼奧夫帶」成為大洋板塊俯衝插進地函的鐵證。",
      en: "In 1928 Japanese seismologist Kiyoo Wadati confirmed earthquakes occur hundreds of kilometers underground along a plane dipping from the ocean trench beneath Japan. Hugo Benioff documented similar tilted zones across the Pacific in 1949, revealing the cold, rigid ocean slabs plunging into the mantle."
    },
    source: {
      zh: "1928 · 日本 · 和達清夫（1949 年班尼奧夫獨立推廣）",
      en: "1928 · Japan · Kiyoo Wadati (generalized by Hugo Benioff, 1949)"
    },
    query: "Kiyoo Wadati 1928 Hugo Benioff deep-focus earthquakes subduction zone"
  },
  {
    id: "hess-seafloor-spreading-guyots",
    year: "1962",
    tag: "earth",
    title: {
      zh: "二戰艦長順手開著聲納，畫出平頂海山並催生海底擴張說",
      en: "Wartime Sonar Surveys Led to Seafloor Spreading"
    },
    story: {
      zh: "二戰期間指揮運輸艦的普林斯頓地質學家哈里·赫斯，在橫渡太平洋時常駐開啟回聲測深儀，意外描繪出許多頂部被海浪削平卻深沉海底的「平頂海山」。戰後他將這些古火山移動軌跡串連中洋脊，在 1962 年發表「地史詩」假說：新地殼不斷在中洋脊湧出，如輸送帶般推開大洋。",
      en: "Keeping his Navy transport's echo sounder running across the Pacific during World War II, geologist Harry Hess mapped mysterious flat-topped drowned volcanoes he called guyots. Putting those moving peaks together with mid-ocean ridges, he published his 1962 \"geopoetry\" paper proposing that new oceanic crust constantly spreads outward like a conveyor belt."
    },
    source: {
      zh: "1962 · 美國普林斯頓大學 · 哈里·赫斯《海洋盆地史》",
      en: "1962 · Princeton University · Harry Hess, History of Ocean Basins"
    },
    query: "Harry Hess 1962 History of Ocean Basins seafloor spreading guyots sonar"
  },
  {
    id: "wilson-hawaii-hotspots",
    year: "1963",
    tag: "earth",
    title: {
      zh: "排成一串越遠越老的夏威夷島鏈，揭露板塊正滑過固定熱點",
      en: "Aging Island Chains Exposed Plates Gliding Over Hotspots"
    },
    story: {
      zh: "加拿大地球物理學家威爾遜觀察到，太平洋底的夏威夷－皇帝海山鏈像輸送帶上的一串腳印，從仍噴發的大島一路往西北變老、變低、變沉。他在 1963 年提出：地函深處有座位置相對固定的熱點，上方移動的太平洋板塊便被依序燙出一排火山島。",
      en: "Noticing that volcanoes along the Hawaiian–Emperor chain grow progressively older and more eroded away from the active Big Island, Canadian geophysicist J. Tuzo Wilson proposed in 1963 that a stationary mantle hotspot burns through a moving tectonic plate, stamping out a line of islands."
    },
    source: {
      zh: "1963 · 加拿大多倫多大學 · 約翰·圖佐·威爾遜",
      en: "1963 · University of Toronto · J. Tuzo Wilson, Canadian Journal of Physics"
    },
    query: "J Tuzo Wilson 1963 Hawaiian Islands hotspot mantle plume plate tectonics"
  },
  {
    id: "gregory-east-african-rift",
    year: "1896",
    tag: "earth",
    title: {
      zh: "走進肯亞陡峭峽谷群，蘇格蘭地質學家替「裂谷」命了名",
      en: "Walking Kenya's Fault Scarps Gave Geology the \"Rift Valley\""
    },
    story: {
      zh: "英國探險地質學家格雷戈里在 1892–93 年橫越肯亞火山與湖泊帶，發現兩側高聳峭壁筆直平行、宛如整條大地被拉開下陷的巨槽。他於 1896 年出版《大裂谷》，首度提出「rift valley」一詞；現代衛星測繪確認，這裡至今仍以每年數公釐速度緩緩撕開非洲。",
      en: "After traversing Kenya's lake-filled troughs in 1892–93, geologist John Walter Gregory argued the steep opposing cliffs formed where Earth's crust had pulled apart and dropped between parallel faults. His 1896 book coined the term \"rift valley\" for the active tectonic scar still slowly splitting East Africa."
    },
    source: {
      zh: "1896 · 肯亞東非大裂谷 · 約翰·沃爾特·格雷戈里",
      en: "1896 · Kenya, East Africa · John Walter Gregory, The Great Rift Valley"
    },
    query: "John Walter Gregory 1896 Great Rift Valley Kenya geology"
  },
  {
    id: "oklo-natural-nuclear-reactor",
    year: "1972",
    tag: "earth",
    title: {
      zh: "少掉 0.003% 的鈾 235，揪出 17 億年前運轉的天然核反應爐",
      en: "Missing Uranium-235 Revealed a 1.7-Billion-Year-Old Natural Reactor"
    },
    story: {
      zh: "1972 年法國皮埃爾拉特核燃料廠的例行質譜檢測，發現一批來自加彭奧克洛礦區的鈾礦，鈾 235 含量竟只有 0.717%（全球天然值固定約 0.720%）。順線追查後驚覺那不是遭竊，而是約 17 億年前富集鈾礦遇上地下水調節中子，在岩層裡自然進行了數十萬年核分裂。",
      en: "Routine mass spectrometry at France's Pierrelatte plant in 1972 flagged uranium ore from Oklo, Gabon with 0.717% U-235 instead of the universal 0.720%. Investigators ruled out theft and proved that 1.7 billion years ago—when U-235 was far more abundant—groundwater moderated natural, self-sustaining fission reactors underground."
    },
    source: {
      zh: "1972 · 法國皮埃爾拉特與加彭奧克洛 · 法國原子能署（Francis Perrin 等）",
      en: "1972 · Pierrelatte, France & Oklo, Gabon · French CEA (Francis Perrin et al.)"
    },
    query: "Oklo 1972 natural nuclear fission reactor 0.717 Francis Perrin Gabon"
  },
  {
    id: "jack-hills-44-billion-zircon",
    year: "2001",
    tag: "earth",
    title: {
      zh: "砂礫裡一粒肉眼難辨的鋯石，保存了 44 億年前地球的液態水線索",
      en: "A Tiny Australian Zircon Preserved Clues of Early Oceans 4.4 Billion Years Ago"
    },
    story: {
      zh: "科學家在西澳傑克山的古沉積岩中淘出微米級鋯石晶體，透過鈾鉛定年測得其中一顆結晶於 44.04 億年前——距離月球大碰撞僅約一億年。更驚人的是其氧同位素比值顯示母岩形成時已有低溫液態水參與，改寫早期地球只有滾燙岩漿海的想像。",
      en: "Using ion microprobes on microscopic zircon crystals eroded into ancient Western Australian sandstone, researchers dated one grain to 4.404 billion years old. Its oxygen isotopes hinted that cool liquid water already interacted with early crust—hundreds of millions of years before the \"hellish\" Hadean was thought habitable."
    },
    source: {
      zh: "2001 · 西澳傑克山 · Simon Wilde 等《Nature》",
      en: "2001 · Jack Hills, Western Australia · Simon Wilde et al., Nature"
    },
    query: "Jack Hills zircon 2001 4.404 billion years Simon Wilde Nature"
  },
  {
    id: "shoemaker-meteor-crater-coesite",
    year: "1960",
    tag: "earth",
    title: {
      zh: "亞利桑那大坑裡的「高壓石英」，平反了被嘲笑半世紀的隕石說",
      en: "Shocked Silica Proved Arizona's Giant Pit Came From Space"
    },
    story: {
      zh: "巴林傑早於 1903 年便斷言亞利桑那的巨型碗狀坑是鐵隕石撞擊而成，但地質學界堅持那只是蒸氣火山爆裂口。直到 1960 年，蘇梅克與趙景德在坑底岩層檢出唯有極端高壓衝擊才能合成的礦物「柯石英」，才首度替地球鎖定一座真正的天外撞擊坑。",
      en: "Daniel Barringer argued from 1903 that Arizona's vast bowl-shaped crater was forged by an iron meteorite, yet geologists dismissed it as a volcanic steam vent. In 1960 Eugene Shoemaker and Edward Chao discovered coesite—a dense silica mineral formed only under extreme shock pressure—confirming cosmic impact geology on Earth."
    },
    source: {
      zh: "1960 · 美國亞利桑那州巴林傑隕石坑 · 尤金·蘇梅克與趙景德",
      en: "1960 · Meteor Crater, Arizona · Eugene Shoemaker & Edward Chao"
    },
    query: "Eugene Shoemaker Edward Chao 1960 coesite Barringer Meteor Crater"
  },
  {
    id: "zhang-heng-seismoscope",
    year: "132 CE",
    tag: "earth",
    title: {
      zh: "漢代史書記載的「候風地動儀」，嘗試用銅球標記遠方地震方位",
      en: "An Eastern Han Instrument Reportedly Sensed Distant Earthquake Directions"
    },
    story: {
      zh: "東漢科學家張衡在洛陽製作青銅酒樽形「候風地動儀」，《後漢書》記載某日西側龍口吐球、京城無感，數日後果有隴西驛報地震傳來。唯原器早已失傳、內部擺桿結構在史籍僅留隻字片語，現代學界至今仍在爭論複原方案是否真能區分遠震與雜訊。",
      en: "Eastern Han polymath Zhang Heng built a bronze vessel called the Houfeng Didong Yi in Luoyang; the Book of the Later Han reports that a ball dropped from its west-facing dragon before word arrived of a quake in Longxi. Because the original vanished and surviving texts are terse, modern engineers still debate its exact internal mechanism."
    },
    source: {
      zh: "132 年 · 東漢洛陽 · 張衡（據《後漢書·張衡傳》謹慎記述）",
      en: "132 CE · Luoyang, Eastern Han China · Zhang Heng (Book of the Later Han)"
    },
    query: "Zhang Heng 132 CE Houfeng Didong Yi seismoscope Book of the Later Han"
  },
  {
    id: "lisbon-1755-pombal-survey",
    year: "1755",
    tag: "earth",
    title: {
      zh: "一場震毀里斯本的大災難，催生史上第一份地震問卷普查",
      en: "Post-Disaster Questionnaires After Lisbon Launched Modern Seismology"
    },
    story: {
      zh: "1755 年諸聖節大地震、海嘯與大火重創里斯本後，首相蓬巴爾侯爵並未止步於神罰爭論，反而向全國教區寄發 13 道標準問卷：幾點搖晃？持續多久？潮水先退還是先漲？他將自然災難轉成可比對的空間資料，開創系統性地震調查的先河。",
      en: "Following the catastrophic November 1, 1755 Lisbon earthquake, tsunami, and fire, the Marquis of Pombal dispatched standardized questionnaires to every parish asking exact shaking times, durations, and sea movements. Collecting empirical data turned calamity into the earliest systematic seismic survey."
    },
    source: {
      zh: "1755 · 葡萄牙里斯本 · 蓬巴爾侯爵",
      en: "1755 · Lisbon, Portugal · Marquis of Pombal"
    },
    query: "1755 Lisbon earthquake Marquis of Pombal questionnaire seismology"
  },
  {
    id: "richter-magnitude-scale",
    year: "1935",
    tag: "earth",
    title: {
      zh: "拿對數尺壓扁千倍振幅差距，地震從此有了統一量級",
      en: "A Logarithmic Yardstick Standardized Earthquake Size"
    },
    story: {
      zh: "在加州理工整理南加州地震紀錄時，芮克特苦於大小地震的紙捲振幅相差百萬倍，便借用天文學星等概念，在古騰堡建議下採用以 10 為底的對數尺度。從此不同距離與台站的震波幅度，終於能折算成同一把可比較的「規模」。",
      en: "Struggling to compare tiny tremors and violent California quakes whose needle swings differed by a millionfold, Charles Richter—advised by Beno Gutenberg—adopted a base-10 logarithmic scale inspired by star magnitudes. Overnight, seismology gained a common yardstick for earthquake strength."
    },
    source: {
      zh: "1935 · 美國加州理工學院 · 查爾斯·芮克特",
      en: "1935 · Caltech, California · Charles F. Richter, BSSA"
    },
    query: "Charles Richter 1935 magnitude scale Caltech Gutenberg California"
  },
  {
    id: "valdivia-1960-earth-rings",
    year: "1960",
    tag: "earth",
    title: {
      zh: "規模 9.5 智利強震敲響行星，整顆地球像大鐘般嗡嗡震盪數日",
      en: "The 1960 Valdivia Quake Made the Whole Planet Ring Like a Bell"
    },
    story: {
      zh: "1960 年 5 月 22 日智利瓦爾迪維亞發生有紀錄以來最強地震（Mw 9.5），除了引發橫跨太平洋的海嘯，全球高靈敏應變儀與重力儀還錄下週期數十分鐘的微小長波。這些自由振盪完全吻合數學家對「整顆地球彈性球體」的共振預測，讓地球結構研究跨入新維度。",
      en: "The Mw 9.5 Valdivia earthquake of May 22, 1960 was so immense that gravimeters and strainmeters worldwide recorded Earth vibrating in whole-planet normal modes for days. Measuring the planet ringing like a struck bell confirmed decades of theoretical geophysics and opened normal-mode seismology."
    },
    source: {
      zh: "1960 · 智利瓦爾迪維亞 · 全球長週期地震與重力測網",
      en: "1960 · Valdivia, Chile · Global strainmeter & gravimeter networks"
    },
    query: "1960 Valdivia earthquake free oscillations Earth rings like a bell"
  },
  {
    id: "alaska-1964-megathrust-proof",
    year: "1964",
    tag: "earth",
    title: {
      zh: "被一夜淹沒的雲杉林與隆起海床，讓隱沒帶大逆衝說拍板定案",
      en: "Sunken Forests and Uplifted Shores Confirmed Megathrust Quakes"
    },
    story: {
      zh: "1964 年耶穌受難日阿拉斯加發生規模 9.2 地震後，美國地質調查所的普拉夫克逐一測繪數萬平方公里海岸：內陸整片森林沉入海水變「鬼林」，外海島嶼藤壺礁岩卻被抬高數公尺。這種非對稱升降波形只有低角度巨型逆衝斷層——即大洋板塊壓入大陸底部——才能完美重現。",
      en: "Mapping tens of thousands of square kilometers after Alaska's 1964 Mw 9.2 earthquake, USGS geologist George Plafker documented coastal spruce forests drowned into \"ghost forests\" while offshore islands rose meters above tide. Only a shallow megathrust fault—an ocean plate sliding beneath the continent—matched the pattern."
    },
    source: {
      zh: "1964 · 美國阿拉斯加威廉王子灣 · 喬治·普拉夫克（USGS）",
      en: "1964 · Prince William Sound, Alaska · George Plafker, USGS"
    },
    query: "George Plafker 1964 Alaska earthquake megathrust ghost forests subduction"
  },
  {
    id: "naica-cave-of-crystals",
    year: "2000",
    tag: "earth",
    title: {
      zh: "銀礦坑道深處鑽破石壁，撞見 11 公尺巨型透明石膏晶柱",
      en: "Drillers Broke Into a Sweltering Cavern of 11-Meter Crystals"
    },
    story: {
      zh: "2000 年 4 月，墨西哥奈卡礦區的桑切斯兄弟在地下 300 公尺開挖通風隧道，一鑽打通了酷熱潮濕（最高達 58°C）的天然晶洞。洞內橫七豎八躺著最長達 11.4 公尺的透石膏巨晶，是在富含硫酸鈣的熱水裡恆溫緩長數十萬年的地質慢動作傑作。",
      en: "Drilling 300 meters beneath Mexico's Naica mine in April 2000, brothers Juan and Pedro Sánchez breached a blistering cavern up to 58 °C holding translucent selenite gypsum beams up to 11.4 meters long. Sealed in stable mineral-rich groundwater, the crystals grew uninterrupted over hundreds of thousands of years."
    },
    source: {
      zh: "2000 · 墨西哥奇瓦瓦州奈卡礦區 · 胡安與佩德羅·桑切斯兄弟",
      en: "2000 · Naica, Chihuahua, Mexico · Juan & Pedro Sánchez"
    },
    query: "Naica Cave of the Crystals 2000 Juan Pedro Sanchez 11.4 m selenite"
  },
  {
    id: "greenland-hiawatha-crater",
    year: "2018",
    tag: "earth",
    title: {
      zh: "穿冰雷達掃過格陵蘭西北，揪出藏在公里厚冰下的 31 公里隕石坑",
      en: "Ice-Penetrating Radar Revealed a 31-km Crater Under Greenland"
    },
    story: {
      zh: "丹麥與國際團隊整合 NASA 機載穿冰雷達資料，2018 年在海華沙冰川近一公里深的冰蓋底下，清晰描繪出一座直徑 31 公里的圓形凹盆與隆起外緣。2022 年氬定年確認這場鐵隕石撞擊發生在約 5,800 萬年前，證明厚重冰蓋能替地球藏住遠古傷痕。",
      en: "Analyzing NASA airborne ice-penetrating radar over northwest Greenland, Kurt Kjær and colleagues reported in 2018 a 31-km circular bedrock crater buried under nearly a kilometer of Hiawatha Glacier. Later argon dating in 2022 placed the iron-meteorite impact about 58 million years ago, showing ice sheets can preserve ancient scars."
    },
    source: {
      zh: "2018 · 格陵蘭西北 · 庫爾特·凱爾等《Science Advances》",
      en: "2018 · Northwest Greenland · Kurt H. Kjær et al., Science Advances"
    },
    query: "Hiawatha Glacier impact crater 2018 Kurt Kjaer 31 km radar Greenland"
  },
  {
    id: "greenland-subglacial-mega-canyon",
    year: "2013",
    tag: "earth",
    title: {
      zh: "把數十年的雷達飛行紀錄拼起來，冰蓋底下竟躺著一條 750 公里大峽谷",
      en: "Radar Archives Uncovered a 750-km Canyon Sealed Beneath Greenland"
    },
    story: {
      zh: "英國布里斯托大學的班伯團隊把數十年來不同國家累積的格陵蘭冰下雷達測線拼接整合，2013 年驚見一條從島心一路通往北岸峽灣的巨型古河谷——全長超過 750 公里、最深約 800 公尺。它既見證了結冰前的河流地貌，如今也悄悄充當冰底融水排入北極海的暗渠。",
      en: "Stitching together decades of airborne radar flights over Greenland, Jonathan Bamber's team mapped a continuous bedrock canyon running at least 750 km long and up to 800 m deep beneath the ice. Formed by ancient rivers before glaciation, it now funnels basal meltwater invisibly toward the Arctic coast."
    },
    source: {
      zh: "2013 · 格陵蘭冰蓋下方 · 喬納森·班伯等《Science》",
      en: "2013 · Greenland subglacial bed · Jonathan L. Bamber et al., Science"
    },
    query: "Greenland subglacial mega-canyon 2013 Jonathan Bamber 750 km Science"
  },
  {
    id: "powell-grand-canyon-expedition",
    year: "1869",
    tag: "earth",
    title: {
      zh: "獨臂老兵划木船衝進科羅拉多大峽谷，讀懂十億年的切面史書",
      en: "Four Wooden Boats Read a Billion-Year Cross-Section in the Grand Canyon"
    },
    story: {
      zh: "美國南北戰爭斷臂的包威爾於 1869 年率領九名隊員與四艘木船，冒著斷糧與急流翻覆風險首度完整漂流格林河與科羅拉多河。沿途層層疊疊的岩壁讓他明白：大峽谷並非單一地裂撕開，而是河流在高原緩慢抬升的同時，一路向下雕刻出的深邃時間切片。",
      en: "In 1869 Civil War veteran John Wesley Powell led four wooden boats through unmapped rapids of the Green and Colorado Rivers, completing the first recorded passage of the Grand Canyon. His geological notes framed the chasm not as a sudden crack, but as a river carving downward into a slowly rising plateau."
    },
    source: {
      zh: "1869 · 美國亞利桑那州大峽谷 · 約翰·衛斯理·包威爾",
      en: "1869 · Grand Canyon, Arizona · John Wesley Powell"
    },
    query: "John Wesley Powell 1869 Grand Canyon Colorado River expedition geology"
  },
  {
    id: "suess-gondwana-glossopteris",
    year: "1885",
    tag: "earth",
    title: {
      zh: "印度、非洲與澳洲挖出同一種羊齒化石，逼出「岡瓦納古陸」概念",
      en: "Identical Ancient Ferns Across Southern Continents Named Gondwanaland"
    },
    story: {
      zh: "奧地利地質學家修斯比對全球地質調查報告，發現寬大葉脈的舌羊齒（Glossopteris）化石竟橫跨印度、南非、澳洲與南美同齡煤層，且緊鄰相似的冰磧岩。他在 1885 年據此將這些遠隔重洋的陸塊合稱為「岡瓦納古陸」，為後來大陸漂移埋下最強伏筆。",
      en: "Comparing rock columns from India, Africa, Australia, and South America, Austrian geologist Eduard Suess noticed identical Glossopteris seed-fern fossils embedded atop matching glacial deposits. In 1885 he united those separated regions under the name \"Gondwanaland,\" setting up one of plate tectonics' strongest clues."
    },
    source: {
      zh: "1885 · 奧地利維也納 · 愛德華·修斯《地球的面貌》",
      en: "1885 · Vienna, Austria · Eduard Suess, Das Antlitz der Erde"
    },
    query: "Eduard Suess 1885 Gondwanaland Glossopteris Das Antlitz der Erde"
  },
  {
    id: "brunhes-magnetic-reversal-clay",
    year: "1906",
    tag: "earth",
    title: {
      zh: "火山熔岩烤紅的黏土層，指北針竟指向完全相反的南方",
      en: "Baked Clay Beneath French Lava Pointed Compasses South"
    },
    story: {
      zh: "法國物理學家布律內採集奧弗涅地區被古熔岩烘烤過的磚紅黏土，原以為只是普通磁化礦物，卻測出它的剩磁方向與今日地球磁場幾乎顛倒 180 度。這是最早指出地磁極會翻轉的物證，隨後松山基範在 1929 年繪出全球時間對比，成為日後海底磁條解碼的鑰匙。",
      en: "Testing red clay baked beneath an ancient lava flow in France's Auvergne region, Bernard Brunhes found its locked-in magnetism pointed nearly opposite to today's compass north. His 1906 discovery—later expanded globally by Motonori Matuyama in 1929—gave geology its first proof that Earth's magnetic poles flip."
    },
    source: {
      zh: "1906 · 法國奧弗涅 · 貝爾納·布律內（1929 年松山基範拓展）",
      en: "1906 · Auvergne, France · Bernard Brunhes (Motonori Matuyama, 1929)"
    },
    query: "Bernard Brunhes 1906 Pontfarein baked clay geomagnetic reversal Matuyama"
  },
  {
    id: "mercator-rhumb-line-projection",
    year: "1569",
    tag: "earth",
    title: {
      zh: "把極地緯線刻意拉長，麥卡托讓水手用一把直尺就能定航向",
      en: "Stretching the Poles Turned Curved Sea Courses Into Straight Lines"
    },
    story: {
      zh: "法蘭德斯製圖師麥卡托意識到遠洋船隻若保持固定羅盤方位航行，在地球儀上其實畫出螺旋曲線。1569 年他推出正形圓柱投影世界地圖，刻意越往高緯越拉寬緯線間距，犧牲面積真實性以換取「直線即定航向」——這張圖的幾何魔術至今仍是網頁地圖的預設底圖。",
      en: "Knowing a ship holding one compass bearing actually spirals across a globe, Flemish cartographer Gerardus Mercator published a 1569 map spacing latitudes farther apart toward the poles. Distorting polar areas preserved local angles so navigators could plot constant-bearing rhumb lines with a straightedge."
    },
    source: {
      zh: "1569 · 德國杜伊斯堡 · 傑拉杜斯·麥卡托《供航海使用的世界新圖》",
      en: "1569 · Duisburg, Germany · Gerardus Mercator, Nova et Aucta Orbis Terrae Descriptio"
    },
    query: "Gerardus Mercator 1569 map projection rhumb lines navigation"
  },
  {
    id: "everest-peak-xv-sikdar",
    year: "1852",
    tag: "earth",
    title: {
      zh: "從未見過雪山的印度數學家，靠三角公式算出世界最高峰",
      en: "A Calculator Who Never Saw the Summit Measured Peak XV"
    },
    story: {
      zh: "英國主持的印度大三角測量局把六個遠方觀測站仰角寄回加爾各答計算室，孟加拉數學家西克達反覆扣除大氣折射與地球曲率，在 1852 年得出「第十五號峰」高約 29,002 英尺（8,840 公尺）。他雖終生未親眼登臨喜馬拉雅，卻是第一個在數字上看見聖母峰封頂的人。",
      en: "Analyzing angles shot from six distant Indian stations without ever visiting the Himalayas, Bengali mathematician Radhanath Sikdar corrected for Earth's curvature and atmospheric refraction in Kolkata. In 1852 his calculations placed \"Peak XV\" at 29,002 ft (8,840 m)—the highest summit yet measured on Earth."
    },
    source: {
      zh: "1852 · 印度加爾各答 · 拉達納特·西克達（大三角測量局）",
      en: "1852 · Kolkata, India · Radhanath Sikdar, Great Trigonometrical Survey"
    },
    query: "Radhanath Sikdar 1852 Peak XV Everest Great Trigonometrical Survey 29002"
  },
  {
    id: "airy-isostasy-mountain-roots",
    year: "1855",
    tag: "earth",
    title: {
      zh: "喜馬拉雅拉不動鉛垂線，迫使地球物理發現山脈底下藏著「浮根」",
      en: "Missing Himalayan Gravity Revealed Low-Density Mountain Roots"
    },
    story: {
      zh: "印度大三角測量出現怪事：龐大的喜馬拉雅山脈對測量鉛垂線的引力拉偏，遠比計算值微弱許多。英國皇家天文學家艾里在 1855 年大膽推論，山脈就像漂浮水面的冰山，較輕的地殼底下必須向下伸出深厚「山根」，才能解釋引力缺口——即「地殼均衡」。",
      en: "Surveyors in northern India found that the towering Himalayas pulled plumb bobs far less strongly than their sheer rock mass predicted. In 1855 Astronomer Royal George Biddell Airy explained the deficit by proposing that mountain ranges float like icebergs, supported by deep, buoyant roots of lighter crust extending into denser mantle."
    },
    source: {
      zh: "1855 · 英國格林威治與印度 · 喬治·比德爾·艾里",
      en: "1855 · Greenwich & India · George Biddell Airy, Philosophical Transactions"
    },
    query: "George Biddell Airy 1855 isostasy Himalayas plumb bob mountain roots"
  },
  {
    id: "glarus-alpine-nappe-thrust",
    year: "1884",
    tag: "earth",
    title: {
      zh: "阿爾卑斯山老岩層整片壓在嫩岩層上，逼出巨型「逆衝推覆體」概念",
      en: "Old Rock Lying Directly Atop Young Rock Unmasked Alpine Thrust Sheets"
    },
    story: {
      zh: "瑞士格拉魯斯阿爾卑斯的山壁出現違背常理的奇觀：二疊紀老岩層筆直蓋在年幼的第三紀頁岩頭頂，綿延數十公里。法國地質學家貝特朗在 1884 年推翻巨大的「雙重倒轉褶皺」舊說，指出這其實是一整片厚重岩板沿低角度斷層被推擠滑行了數十公里，改寫造山運動學。",
      en: "In Switzerland's Glarus Alps, older Permian rock rests seamlessly across much younger Tertiary slate for dozens of kilometers. In 1884 French geologist Marcel Bertrand overturned contorted double-fold models, showing instead that whole slabs of rock had sheared horizontally along low-angle thrust faults—launching nappe tectonics."
    },
    source: {
      zh: "1884 · 瑞士格拉魯斯阿爾卑斯 · 馬塞爾·貝特朗",
      en: "1884 · Glarus Alps, Switzerland · Marcel Bertrand"
    },
    query: "Marcel Bertrand 1884 Glarus thrust nappe Alps geology"
  },
  {
    id: "kimberlite-diamond-mantle-pipes",
    year: "1870s",
    tag: "earth",
    title: {
      zh: "南非礦坑的「藍土柱」，是從 150 公里地函高速直送鑽石的電梯",
      en: "South Africa's Blue Ground Revealed Volcanic Elevators From the Mantle"
    },
    story: {
      zh: "1870 年代礦工在南非金伯利挖穿表面風化黃土後，撞進一根筆直向下延伸的青灰色火成岩柱——即後來命名的金伯利岩管。地質學家由此解謎：鑽石唯有在地下逾 150 公里高壓處形成，還得搭乘超音速般急升的揮發性岩漿噴管，才來不及在半途燒回普通石墨。",
      en: "Digging through weathered yellow soil at Kimberley in the 1870s, prospectors hit vertical pipes of blue-gray volcanic rock later named kimberlite. Geologists realized these rare explosive conduits erupt swiftly from over 150 km deep in the mantle—carrying diamonds up so fast they never convert to graphite."
    },
    source: {
      zh: "1870 年代 · 南非金伯利 · 亨利·卡維爾·路易斯（1887 年命名）",
      en: "1870s · Kimberley, South Africa · Henry Carvill Lewis (named 1887)"
    },
    query: "Kimberley 1870s blue ground kimberlite pipe diamond mantle geology"
  },
  {
    id: "marie-tharp-mid-atlantic-rift",
    year: "1953",
    tag: "earth",
    title: {
      zh: "手繪六條橫渡大西洋聲納剖面，她畫出連男人都不敢信的海底大裂谷",
      en: "Six Hand-Plotted Sonar Profiles Exposed the Mid-Atlantic Rift Valley"
    },
    story: {
      zh: "受限於女性不得登船出海的潛規則，瑪麗·塔普留在拉蒙特實驗室逐點手繪六條北大西洋聲納測深線，赫然發現每一條中洋脊頂端都切著一道深邃 V 型裂谷。搭檔希曾最初嗤笑那是「女生閒聊（girl talk）」，直到與海底地震震央疊合才震驚改口，完成改變地球觀的海洋全景圖。",
      en: "Barred from sailing on research vessels, Marie Tharp hand-drafted six transatlantic sonar profiles at Lamont and spotted a sharp V-shaped rift valley slicing down the Mid-Atlantic Ridge on every line. Partner Bruce Heezen initially dismissed it as \"girl talk\" until earthquake epicenters plotted straight down the rift, confirming a global spreading seam."
    },
    source: {
      zh: "1953 · 美國哥倫比亞大學拉蒙特觀測所 · 瑪麗·塔普與布魯斯·希曾",
      en: "1953 · Lamont Geological Observatory, New York · Marie Tharp & Bruce Heezen"
    },
    query: "Marie Tharp 1953 Mid-Atlantic Ridge rift valley Bruce Heezen girl talk"
  },
  {
    id: "kola-superdeep-borehole",
    year: "1989",
    tag: "earth",
    title: {
      zh: "往地球鑽出 12,262 公尺最深孔，沒挖到玄武岩卻遇上 180 度岩層與水",
      en: "The Deepest Hole Ever Drilled Found Hot Rock and Water Where Models Said None"
    },
    story: {
      zh: "蘇聯在北極圈科拉半島耗時近二十年向下鑽探，於 1989 年創下 12,262 公尺人工鑽孔紀錄，但仍只搔到大陸地殼不到三分之一。岩心粉碎了舊震波推測：預期出現的玄武岩層並不存在，反而出現溫度高達 180°C 的破碎花崗岩、微體化石與被高壓鎖在深處的礦化水。",
      en: "After nearly two decades on Russia's Kola Peninsula, Soviet drillers reached 12,262 meters in 1989—still barely a third through continental crust. Cores refuted old seismic predictions: instead of a basalt layer, they struck 180 °C fractured rock saturated with trapped deep mineral water and microscopic fossils."
    },
    source: {
      zh: "1989 · 蘇聯科拉半島 SG-3 超深鑽井 · 蘇聯地質部",
      en: "1989 · Kola Peninsula, USSR · SG-3 Superdeep Borehole"
    },
    query: "Kola Superdeep Borehole 1989 12262 m 180 C basalt water SG-3"
  },
  {
    id: "mount-st-helens-lateral-blast",
    year: "1980",
    tag: "earth",
    title: {
      zh: "整座北坡像拔軟木塞般垮落，讓火山學認識「橫向暴衝」新災型",
      en: "A Collapsing Mountain Flank Uncorked a Sideways Volcanic Blast"
    },
    story: {
      zh: "1980 年 5 月 18 日清晨，聖海倫斯火山鼓脹已久的北側山體發生史上最大陸上山崩，瞬間減壓讓內部岩漿水氣沿水平方向炸出一記超音速火山碎屑暴風，夷平數百平方公里森林。這場「側向噴發」重寫全球火山防災地圖，讓學界不再只緊盯火山口上方。",
      en: "On May 18, 1980, Mount St. Helens's bulging north flank gave way in history's largest observed landslide, abruptly depressurizing magma and unleashing a supersonic sideways blast that leveled forests for kilometers. Sector collapse and lateral blasts immediately reshaped volcanic hazard mapping worldwide."
    },
    source: {
      zh: "1980 · 美國華盛頓州聖海倫斯火山 · 美國地質調查所（David Johnston 等）",
      en: "1980 · Mount St. Helens, Washington · USGS (David Johnston et al.)"
    },
    query: "Mount St Helens 1980 lateral blast landslide sector collapse volcanology"
  },
  {
    id: "tambora-year-without-summer",
    year: "1815",
    tag: "earth",
    title: {
      zh: "印尼一記火山噴發，把隔年的歐洲與北美拖進「無夏之年」",
      en: "An Indonesian Eruption Triggered 1816's Year Without a Summer"
    },
    story: {
      zh: "1815 年 4 月印尼坦博拉火山爆發（VEI 7），將巨量硫酸鹽氣膠射進平流層，遮暗全球日照超過一年。隔年北美六月降雪、歐洲連月陰雨歉收，困在日內瓦湖畔冷雨屋內的瑪麗·雪萊寫出《科學怪人》，連近代糧價與氣候連動史都因此留下鮮明刻痕。",
      en: "Mount Tambora's April 1815 VEI-7 eruption lofted sulfate aerosols into the stratosphere, dimming sunlight across the Northern Hemisphere. In 1816 June snow fell in New England and rains ruined European harvests—trapping Mary Shelley indoors by Lake Geneva, where she drafted Frankenstein."
    },
    source: {
      zh: "1815 · 印尼松巴哇島坦博拉火山 · 跨半球氣壓與農作紀錄",
      en: "1815 · Mount Tambora, Sumbawa · Global climate & harvest records (1816)"
    },
    query: "Mount Tambora 1815 eruption 1816 year without a summer sulfate aerosols"
  },
  {
    id: "krakatoa-barometric-shockwave",
    year: "1883",
    tag: "earth",
    title: {
      zh: "喀拉喀托崩炸的氣壓波，繞著整顆地球來回跑了三圈半",
      en: "Krakatoa's Pressure Wave Circled the Globe Multiple Times"
    },
    story: {
      zh: "1883 年 8 月 27 日印尼喀拉喀托火山爆發，巨響在 4,800 公里外的羅德里格斯島依然清晰可聞。全球各地氣壓計同步記錄到那道空氣衝擊波往返折返共七次（約繞行地球三圈半），平流層細灰更替歐美黃昏塗滿持續數年的深紅暮光。",
      en: "When Krakatoa blew apart on August 27, 1883, the boom was heard 4,800 km away on Rodrigues Island. Barographs worldwide logged the air-pressure shockwave passing seven times—roughly three and a half laps around Earth—while volcanic haze painted vivid crimson sunsets across the globe for years."
    },
    source: {
      zh: "1883 · 印尼巽他海峽喀拉喀托 · 皇家學會喀拉喀托委員會報告",
      en: "1883 · Krakatoa, Sunda Strait · Royal Society Krakatoa Committee (1888)"
    },
    query: "Krakatoa 1883 barometric pressure wave seven times Rodrigues sunset"
  },
  {
    id: "mount-pelee-pyroclastic-surge",
    year: "1902",
    tag: "earth",
    title: {
      zh: "貼地奔襲的赤紅煙雲，兩分鐘吞沒聖皮耶城並命名火山碎屑流",
      en: "A Ground-Hugging Incandescent Cloud Defined Pyroclastic Flows"
    },
    story: {
      zh: "1902 年加勒比海培雷火山沒有只朝天噴灰，反而順山坡吐出一團高溫、重逾空氣的「熾熱雲（nuée ardente）」，兩分鐘內摧毀整座聖皮耶港市，僅地窖囚犯等極少數人倖存。這場慘劇讓火山學正視貼地奔馳的火山碎屑密度流，遠比緩慢熔岩致命千倍。",
      en: "In May 1902 Martinique's Mount Pelée unleashed a dense, superheated cloud—nuée ardente—that raced downslope at hurricane speed and obliterated Saint-Pierre in minutes, sparing almost no one. Alfred Lacroix's field studies turned pyroclastic density currents into a central concept of volcanic hazard science."
    },
    source: {
      zh: "1902 · 法屬馬丁尼克聖皮耶 · 阿爾弗雷德·拉克魯瓦",
      en: "1902 · Saint-Pierre, Martinique · Alfred Lacroix"
    },
    query: "Mount Pelee 1902 Saint-Pierre nuee ardente pyroclastic flow Lacroix"
  },
  {
    id: "pinatubo-stratospheric-cooling",
    year: "1991",
    tag: "earth",
    title: {
      zh: "皮納圖博噴進高空的兩千萬噸二氧化硫，替氣候模型上了一堂天然實測",
      en: "Pinatubo's Sulfur Cloud Validated Global Climate Cooling Models"
    },
    story: {
      zh: "1991 年 6 月菲律賓皮納圖博火山爆發，衛星首次全程追蹤約兩千萬噸二氧化硫在數週內鋪滿平流層、凝結成反光硫酸霧滴。接下來一年半全球平均地表氣溫精準下降約 0.5°C，與氣候模型事先預測的降幅近乎一致，成為大氣輻射強迫的教科書級驗證。",
      en: "Satellites watched Mount Pinatubo's June 1991 eruption inject roughly 20 million tons of sulfur dioxide into the stratosphere, spreading a reflective aerosol veil worldwide. Global surface temperatures dropped by about 0.5 °C over the following year—closely matching climate-model predictions in a natural planetary test."
    },
    source: {
      zh: "1991 · 菲律賓呂宋島皮納圖博火山 · NASA 衛星與詹姆斯·漢森等模型",
      en: "1991 · Mount Pinatubo, Philippines · NASA TOMS/SAGE & climate models"
    },
    query: "Mount Pinatubo 1991 20 million tons SO2 0.5 C cooling climate model"
  },
  {
    id: "laki-1783-franklin-dry-fog",
    year: "1783",
    tag: "earth",
    title: {
      zh: "巴黎揮之不去的怪異乾霧，讓富蘭克林把冰島裂縫連上嚴寒冬天",
      en: "Benjamin Franklin Linked Europe's Strange Dry Fog to Iceland's Laki Fissure"
    },
    story: {
      zh: "1783 年冰島拉基火山裂縫連續噴發八個月，毒霧毀掉全島多數牲口並飄成籠罩西歐的硫磺乾霧。正在巴黎出使的富蘭克林寫下筆記：太陽光穿不透這層藍霧、連放大鏡也難點紙，懷疑正是火山灰塵削弱日照，導致 1783–84 年北半球異常嚴冬。",
      en: "For eight months in 1783, Iceland's Laki fissure poured lava and sulfurous gas across Europe in a biting \"dry fog.\" Stationed in Paris, Benjamin Franklin noted sunlight grew so dim a magnifying glass barely lit paper and suggested volcanic dust from Iceland might explain the unusually harsh 1783–84 winter."
    },
    source: {
      zh: "1783 · 冰島拉基裂縫與法國巴黎 · 班傑明·富蘭克林（1784 論文）",
      en: "1783 · Laki, Iceland & Paris · Benjamin Franklin (1784 memo)"
    },
    query: "Laki 1783 eruption Benjamin Franklin dry fog harsh winter Iceland"
  },
  {
    id: "pliny-younger-vesuvius-letter",
    year: "79 CE",
    tag: "earth",
    title: {
      zh: "兩封寫給史學家的親眼書信，將「傘松煙柱」刻進火山分類學",
      en: "Two Eyewitness Letters Defined Explosive \"Plinian\" Eruptions"
    },
    story: {
      zh: "公元 79 年維蘇威火山爆發時，小普林尼隔海目睹巨型灰柱衝上雲霄，形容它宛如地中海傘松般筆直抽高後向四周鋪開，並記錄叔父老普林尼駕船救援卻窒息罹難的經過。兩封留給塔西佗的信件成為人類史上最早的高精度火山學實錄，「普林尼式噴發」也由此得名。",
      en: "Watching Vesuvius erupt across the Bay of Naples in 79 CE, Pliny the Younger wrote two detailed letters to historian Tacitus comparing the rising ash column to a giant umbrella pine and recording his uncle's fatal rescue voyage. Those eyewitness notes gave volcanology the term \"Plinian eruption.\""
    },
    source: {
      zh: "79 年 · 義大利那不勒斯灣 · 小普林尼致塔西佗書信",
      en: "79 CE · Bay of Naples, Italy · Pliny the Younger, Letters to Tacitus"
    },
    query: "Pliny the Younger 79 CE Vesuvius umbrella pine Plinian eruption Tacitus"
  },
  {
    id: "fourier-atmosphere-heat-trap",
    year: "1824",
    tag: "earth",
    title: {
      zh: "算出地球照理該冰封結凍，傅立葉首次察覺大氣是條看不見的棉被",
      en: "Joseph Fourier Deduced the Atmosphere Must Trap Planetary Heat"
    },
    story: {
      zh: "研究熱傳導的法國數學家傅立葉計算日地距離後發現，若只靠陽光直射平衡，地球表面理論溫度遠比實際寒冷得多。他在 1824 年借用玻璃罩熱盒的實驗類比，指出大氣層放陽光進來、卻阻攔地表散出的不可見熱輻射，首度勾勒出「溫室效應」的物理輪廓。",
      en: "Calculating Earth's thermal balance from sunlight alone, French mathematician Joseph Fourier realized our planet should be drastically colder than observed. In 1824 he likened the atmosphere to a glass-covered hotbox that admits visible sunlight while hindering outgoing invisible heat—the first sketch of the greenhouse effect."
    },
    source: {
      zh: "1824 · 法國巴黎 · 約瑟夫·傅立葉",
      en: "1824 · Paris, France · Joseph Fourier, Annales de Chimie et de Physique"
    },
    query: "Joseph Fourier 1824 greenhouse effect hotbox atmospheric heat trap"
  },
  {
    id: "eunice-foote-co2-cylinder",
    year: "1856",
    tag: "earth",
    title: {
      zh: "陽光下兩支裝氣體的玻璃筒，讓她早三年寫出二氧化碳的增溫力",
      en: "Sunlit Glass Cylinders Showed CO₂ Traps More Heat Than Ordinary Air"
    },
    story: {
      zh: "美國業餘科學家尤妮斯·富特把氫氣、空氣與二氧化碳各自封入玻璃筒並排曬太陽，發現二氧化碳那管升溫最快、降溫也最慢，遂在 1856 年筆記大膽寫道：「若大氣中充滿此種氣體，必會替地球帶來極高溫度。」因女性身分受限，她的論文由約瑟夫·亨利代讀，卻足足沉寂逾一世紀才獲重見天日。",
      en: "Placing glass cylinders filled with air, hydrogen, and carbon dioxide in sunlight, Eunice Newton Foote found the CO₂ cylinder heated far more and stayed warm longer. Her 1856 paper—read aloud by Joseph Henry because of barriers facing women—predicted an atmosphere rich in CO₂ would give Earth a high temperature, predating Tyndall by three years."
    },
    source: {
      zh: "1856 · 美國紐約州奧爾巴尼 · 尤妮斯·牛頓·富特（AAAS 年會）",
      en: "1856 · Albany, New York · Eunice Newton Foote, AAAS meeting"
    },
    query: "Eunice Newton Foote 1856 carbon dioxide glass cylinder warming AAAS"
  },
  {
    id: "tyndall-infrared-gases-lab",
    year: "1859",
    tag: "earth",
    title: {
      zh: "氮氣與氧氣對熱紅外線毫無遮攔，卻被少量水氣與二氧化碳擋住去路",
      en: "Infrared Lab Tests Isolated the Trace Gases That Keep Earth Warm"
    },
    story: {
      zh: "愛爾蘭物理學家廷德爾在皇家研究院搭起雙端差動分光裝置，系統測試空氣成分對紅外熱輻射的吸收率。1859 年實驗揭曉：占空氣近 99% 的氮與氧幾乎完全透明，反倒是微量的水氣、二氧化碳與甲烷像毯子般強力吸熱，奠定大氣輻射傳輸的實驗基石。",
      en: "Using a precision ratio spectrophotometer at London's Royal Institution in 1859, John Tyndall showed that nitrogen and oxygen—99% of dry air—are virtually transparent to infrared heat. Trace amounts of water vapor, carbon dioxide, and methane absorbed it strongly, pinpointing the exact physics behind atmospheric warming."
    },
    source: {
      zh: "1859 · 英國倫敦皇家研究院 · 約翰·廷德爾",
      en: "1859 · Royal Institution, London · John Tyndall"
    },
    query: "John Tyndall 1859 infrared absorption water vapor CO2 greenhouse gases"
  },
  {
    id: "arrhenius-co2-doubling-math",
    year: "1896",
    tag: "earth",
    title: {
      zh: "拿紙筆算完上萬道輻射方程式，他推估二氧化碳倍增將讓地球升溫 5 度",
      en: "Hand Calculations Estimated Doubling CO₂ Would Warm Earth by 5–6 °C"
    },
    story: {
      zh: "瑞典化學家阿瑞尼士原想解開冰河期成因，花了一整年伏案手算各緯度水氣與二氧化碳的紅外線吸收平衡。1896 年論文推論：大氣二氧化碳減半足以觸發冰期，若加倍則全球平均氣溫將升約 5–6°C——這個土法手算量級，竟奇蹟般落進現代超級電腦氣候靈敏度的鄰近區間。",
      en: "Seeking the trigger of ice ages, Swedish chemist Svante Arrhenius spent a year doing tens of thousands of hand calculations linking atmospheric CO₂ to surface temperature. His 1896 paper concluded halving CO₂ could spark glaciation while doubling it would raise Earth's temperature roughly 5–6 °C."
    },
    source: {
      zh: "1896 · 瑞典斯德哥爾摩 · 斯凡特·阿瑞尼士《哲學雜誌》",
      en: "1896 · Stockholm, Sweden · Svante Arrhenius, Philosophical Magazine"
    },
    query: "Svante Arrhenius 1896 doubling CO2 5 6 degrees warming ice age calculation"
  },
  {
    id: "callendar-fossil-fuel-warming",
    year: "1938",
    tag: "earth",
    title: {
      zh: "英國蒸汽工程師整理 147 座測站，第一個喊出「人類燒煤正在暖化地球」",
      en: "A Steam Engineer Compiled 147 Stations and Flagged Human-Driven Warming"
    },
    story: {
      zh: "熱愛氣象的蒸汽技術工程師卡倫達爾在 1938 年彙整全球 147 個氣象站半世紀的溫濕紀錄，同時估算工業革命後燃煤排放的二氧化碳總量。他驚覺實測氣溫的確已微幅爬升且方向吻合溫室理論，當時卻因學界認為海洋能吸光全部碳排而遭冷落數十年。",
      en: "Compiling half a century of records from 147 weather stations alongside estimates of global coal combustion, British steam engineer Guy Stewart Callendar argued in 1938 that rising CO₂ was already warming the planet. Dismissed at the time by scientists who assumed oceans would absorb excess carbon, his trend held up decades later."
    },
    source: {
      zh: "1938 · 英國倫敦皇家氣象學會 · 蓋·史都華·卡倫達爾",
      en: "1938 · Royal Meteorological Society, London · Guy Stewart Callendar"
    },
    query: "Guy Stewart Callendar 1938 147 weather stations CO2 global warming"
  },
  {
    id: "agassiz-ice-age-erratics",
    year: "1837",
    tag: "earth",
    title: {
      zh: "滿山刮痕岩床與外來巨石，並非大洪水沖來而是遠古冰河留下的簽名",
      en: "Scratched Bedrock and Stranded Boulders Revealed an Ice Age"
    },
    story: {
      zh: "阿爾卑斯山谷裡到處散落與當地地質毫不相干的「漂礫」，岩床表面還刻著平行的細長擦痕。1837 年瑞士學者路易·阿加西在學會演說中斷言，它們不是諾亞方舟大洪水的殘骸，而是過去曾一路鋪蓋大半個歐洲的巨型冰川推擠研磨所致，開啟冰河期研究。",
      en: "Puzzling over huge granite boulders perched far from their source mountains and parallel scratches gouged across limestone, Louis Agassiz told Swiss naturalists in 1837 they were left not by Noah's Flood, but by vast ice sheets that once smothered Europe. His bold pitch launched modern glacial geology."
    },
    source: {
      zh: "1837 · 瑞士納沙泰爾 · 路易·阿加西《納沙泰爾演說》",
      en: "1837 · Neuchâtel, Switzerland · Louis Agassiz, Discours de Neuchâtel"
    },
    query: "Louis Agassiz 1837 ice age erratic boulders glacial striations Switzerland"
  },
  {
    id: "camp-century-ice-core",
    year: "1966",
    tag: "earth",
    title: {
      zh: "冷戰北極核電基地打下冰芯，讓丹斯高讀出十萬年氣溫波形",
      en: "A Cold War Army Drill Core Unlocked 100,000 Years of Climate"
    },
    story: {
      zh: "美軍在格陵蘭冰下核基地「世紀營」原為軍事工程鑽出 1,387 公尺深冰芯，1966 年首度觸及底部岩床。丹麥物理學家丹斯高以氧同位素比值逐段切片檢驗，竟讀出過去十萬年從冰期到暖期的完整溫度檔案，讓極地冰蓋成為地球最精密的古氣候硬碟。",
      en: "In 1966 US Army engineers at Camp Century, Greenland hit bedrock after drilling a 1,387-meter ice core. Danish paleoclimatologist Willi Dansgaard analyzed oxygen isotopes down the cylinder, turning frozen snow layers into a continuous 100,000-year thermometer and launching deep ice-core science."
    },
    source: {
      zh: "1966 · 格陵蘭世紀營 · Willi Dansgaard 等（1969《Science》）",
      en: "1966 · Camp Century, Greenland · Willi Dansgaard et al. (Science, 1969)"
    },
    query: "Camp Century 1966 ice core 1387 m Willi Dansgaard oxygen isotope"
  },
  {
    id: "vostok-ice-core-bubbles",
    year: "1987",
    tag: "earth",
    title: {
      zh: "南極冰柱裡封存的微小氣泡，證實二氧化碳與氣溫攜手起舞 16 萬年",
      en: "Trapped Air Bubbles in Antarctic Ice Paired CO₂ With Temperature"
    },
    story: {
      zh: "蘇聯與法國團隊在南極東方站鑽探逾兩公里深的冰芯，壓碎冰塊釋出封存數十萬年的遠古空氣氣泡。1987 年繪出的曲線令人屏息：過去 16 萬年裡，大氣二氧化碳濃度與南極氣溫幾乎同步攀升、同步墜谷，把冰河期與碳循環徹底鎖進同一條證據鏈。",
      en: "Crushing ice from over two kilometers beneath Antarctica's Vostok Station, a Soviet–French team extracted intact pockets of ancient air. Their 1987 plot showed atmospheric CO₂ and temperature marching tightly in step across 160,000 years—an arc later extended past 420,000 years in 1999."
    },
    source: {
      zh: "1987 · 南極東方站 · Barnola、Lorius 等《Nature》",
      en: "1987 · Vostok Station, Antarctica · Barnola, Lorius et al., Nature"
    },
    query: "Vostok ice core 1987 Barnola Lorius CO2 160000 years Antarctica Nature"
  },
  {
    id: "epica-dome-c-800k-ice",
    year: "2004",
    tag: "earth",
    title: {
      zh: "鑽穿三公里南極古冰，將地球大氣樣本庫一口氣推回 80 萬年前",
      en: "EPICA Dome C Extended the Ice-Core Air Archive Back 800,000 Years"
    },
    story: {
      zh: "歐洲南極冰芯計畫在極度乾冷的圓頂 C 站耗時多年鑽至逾 3,200 公尺深，由於年降雪僅數公分，冰層極端緊密。2004 年分析揭示過去八十萬年間八輪冰期－間冰期循環的氣溫與溫室氣體歷史，證實今日二氧化碳濃度早已躍出整整八十萬年的天然範圍。",
      en: "Drilling more than 3,200 meters into East Antarctica's bitterly dry Dome C plateau, the EPICA consortium recovered a compressed archive spanning eight glacial cycles. Published in 2004, the core stretched direct atmospheric measurements back 800,000 years, highlighting how abruptly modern greenhouse gases break the natural band."
    },
    source: {
      zh: "2004 · 東南極圓頂 C 站 · EPICA 國際冰芯團隊《Nature》",
      en: "2004 · Dome C, East Antarctica · EPICA community members, Nature"
    },
    query: "EPICA Dome C 2004 800000 years ice core Nature Antarctica"
  },
  {
    id: "younger-dryas-abrupt-flip",
    year: "1993",
    tag: "earth",
    title: {
      zh: "格陵蘭冰層在短短數年內變厚一倍，揭示地球氣候原來會「突然跳檔」",
      en: "Ice Layers Doubled Overnight, Proving Climate Can Flip in a Decade"
    },
    story: {
      zh: "過去多數人以為冰河退去是平緩幾千年的漸進曲線，但理查·艾利團隊檢驗格陵蘭 GISP2 冰芯的年積雪厚度後，在 1993 年投下震撼彈：約一萬一千六百年前「新仙女木期」突然結束，格陵蘭降雪量在短短 1–3 年內翻倍、氣溫在十年左右狂飆近 10°C，打破氣候必緩慢變遷的迷思。",
      en: "Analyzing annual layer thicknesses in Greenland's GISP2 ice core, Richard Alley and colleagues stunned climatologists in 1993: when the Younger Dryas cold snap ended ~11,600 years ago, snow accumulation roughly doubled in 1–3 years as regional temperatures jumped ~10 °C within a decade—revealing stark tipping points in Earth's climate."
    },
    source: {
      zh: "1993 · 格陵蘭 GISP2 冰芯 · Richard Alley 等《Nature》",
      en: "1993 · GISP2, Greenland · Richard B. Alley et al., Nature"
    },
    query: "Richard Alley 1993 GISP2 Younger Dryas abrupt snow accumulation Nature"
  },
  {
    id: "hadley-trade-winds-cell",
    year: "1735",
    tag: "earth",
    title: {
      zh: "把熱空氣上升接上地球自轉，哈德利解開航海家仰賴百年的信風謎團",
      en: "Pairing Warm Air With Earth's Spin Explained the Trade Winds"
    },
    story: {
      zh: "大航海時代水手熟知熱帶吹著穩定的偏東「信風」，卻說不出背後推手。英國律師兼氣象愛好者喬治·哈德利在 1735 年以不到四頁的短文指出：赤道受熱上升的空氣在地面吸引兩側冷空氣往赤道補位，加上地球由西向東自轉、高緯地表轉速較慢，風路遂被拉偏成東北與東南信風。",
      en: "In a concise 1735 paper, English lawyer George Hadley explained why sailors encountered steady westward-blowing trade winds across the tropics. Linking warm air rising at the equator with return air flowing from slower-spinning higher latitudes, he sketched the planet's great atmospheric overturning cell—still named the Hadley cell."
    },
    source: {
      zh: "1735 · 英國倫敦皇家學會 · 喬治·哈德利",
      en: "1735 · Royal Society, London · George Hadley, Philosophical Transactions"
    },
    query: "George Hadley 1735 trade winds atmospheric circulation Hadley cell"
  },
  {
    id: "coriolis-rotating-deflection",
    year: "1835",
    tag: "earth",
    title: {
      zh: "原本為了解水車齒輪推導的公式，意外掌管全球颱風的旋轉方向",
      en: "Equations Meant for Waterwheels Explained Spinning Cyclones"
    },
    story: {
      zh: "法國數學與工程師科里奧利在 1835 年計算旋轉機械（如水車輪與飛輪）內部運動時，嚴謹推導出必須補上的虛擬偏轉力項。當時他幾乎沒提過天氣，後來的氣象與海洋學家卻拿這項「科氏力」精準解釋北半球氣旋逆時針捲動、南半球順時針旋轉的全球秩序。",
      en: "Deriving the apparent forces acting inside rotating machinery like waterwheels in 1835, French engineer Gaspard-Gustave de Coriolis never set out to forecast storms. Meteorologists later adopted the Coriolis effect to explain why cyclones spin counterclockwise in the Northern Hemisphere and clockwise in the Southern."
    },
    source: {
      zh: "1835 · 法國巴黎 · 加斯帕－古斯塔夫·科里奧利",
      en: "1835 · Paris, France · Gaspard-Gustave de Coriolis"
    },
    query: "Gaspard-Gustave de Coriolis 1835 rotating reference frame waterwheel weather"
  },
  {
    id: "teisserenc-stratosphere-balloons",
    year: "1902",
    tag: "earth",
    title: {
      zh: "越往上飛空氣照理越冷，但 11 公里高空的氣球溫度計突然不再下降",
      en: "Sounding Balloons Found a Layer Where Air Stopped Getting Colder"
    },
    story: {
      zh: "19 世紀末人們堅信海拔越高氣溫必一路降向太空深寒。法國氣象學家泰瑟朗·德·博爾從巴黎西郊釋放兩百多顆無人探空氣球後，於 1902 年宣布：大約 11 公里以上氣溫竟神秘打平甚至回暖，不再對流翻滾。他將這片穩定分層命名為「平流層（stratosphere）」。",
      en: "After launching over 200 unmanned instrumented balloons from near Paris, Léon Teisserenc de Bort stunned meteorologists in 1902 by reporting that temperature stops falling above ~11 km altitude and holds steady in a calm, layered sky. He coined the name \"stratosphere\" for this newly uncovered upper realm."
    },
    source: {
      zh: "1902 · 法國特拉普斯氣象觀測所 · 萊昂·泰瑟朗·德·博爾",
      en: "1902 · Trappes Observatory, France · Léon Teisserenc de Bort"
    },
    query: "Leon Teisserenc de Bort 1902 stratosphere sounding balloons Trappes"
  },
  {
    id: "oishi-jet-stream-balloons",
    year: "1924",
    tag: "earth",
    title: {
      zh: "他用世界語發表高空氣球報告，世界過了二十年才聽見「噴射氣流」",
      en: "Balloons Launched in Japan Revealed the Jet Stream—Written in Esperanto"
    },
    story: {
      zh: "日本高空氣象台長大石和三郎在館野施放追蹤氣球，發現冬季富士山上空竟存在時速破百公里的狂暴西風帶。他為了跨越語言壁壘於 1926 年選用「世界語（Esperanto）」出版《高空報告》，結果歐美學界幾乎無人讀懂——直到二戰 B-29 轟炸機在日本上空逆風原地滯空，全球才重新發現這條高空風河。",
      en: "Tracking pilot balloons from Tateno in 1924, Japanese meteorologist Wasaburo Oishi measured fierce winter westerly winds soaring above Mount Fuji—the jet stream. Hoping for a global audience, he published the report in Esperanto in 1926, so Western scientists largely missed it until WWII bombers stalled head-on into those upper-air rivers."
    },
    source: {
      zh: "1924 · 日本茨城縣館野高空氣象台 · 大石和三郎",
      en: "1924 · Tateno Aerological Observatory, Japan · Wasaburo Oishi"
    },
    query: "Wasaburo Oishi 1924 1926 jet stream Esperanto Tateno pilot balloons"
  },
  {
    id: "bergen-school-weather-fronts",
    year: "1919",
    tag: "earth",
    title: {
      zh: "借用一戰壕溝戰的「鋒面」術語，挪威團隊讓天氣圖學會預測風雨",
      en: "Borrowing Wartime Trench Terms Gave Weather Maps Warm and Cold Fronts"
    },
    story: {
      zh: "一戰切斷國際氣象電報後，挪威卑爾根學派的皮耶克尼斯父子靠本土密集海岸測站拼出高解析天氣圖，赫然看見冷暖氣團交界宛如兩軍對峙的戰線。他們借用軍事詞彙稱之為「鋒面（front）」並描繪氣旋一生，徹底翻轉現代每日天氣預報的繪圖語言。",
      en: "Cut off from foreign weather telegrams during World War I, Vilhelm and Jacob Bjerknes built a dense Norwegian coastal station network in Bergen. Viewing clashing warm and cold air masses like opposing armies, they borrowed the military word \"front\" in 1919—creating the synoptic weather-map grammar still used on evening forecasts."
    },
    source: {
      zh: "1919 · 挪威卑爾根地球物理研究所 · 維爾海姆與雅各·皮耶克尼斯",
      en: "1919 · Geophysical Institute, Bergen · Vilhelm & Jacob Bjerknes"
    },
    query: "Bergen School 1919 Vilhelm Jacob Bjerknes weather fronts cyclone model"
  },
  {
    id: "richardson-forecast-factory",
    year: "1922",
    tag: "earth",
    title: {
      zh: "算了六週卻歪了 145 百帕，他仍寫下「64,000 人預報工廠」的未來藍圖",
      en: "A Wildly Wrong Hand Forecast Invented Numerical Weather Prediction"
    },
    story: {
      zh: "英國貴格會物理學家理查森在一戰救護車隊閒暇時，憑紙筆硬解流體力學偏微分方程，試算六小時後的歐洲氣壓。因初始觀測雜訊未經濾波，答案離譜偏了 145 百帕；但他在 1922 年專著中構想出「由 64,000 名計算員齊坐圓廳即時算天氣」的畫面，宛如現代超級電腦氣象預報的紙上原型。",
      en: "Working off-duty as a WWI ambulance driver, Lewis Fry Richardson tried solving the atmosphere's differential equations by hand for a six-hour European forecast. Unfiltered initial data ruined his answer by 145 hPa, yet his 1922 book envisioned a hall of 64,000 human calculators—a prescient blueprint for modern supercomputer meteorology."
    },
    source: {
      zh: "1922 · 英國 · 路易斯·弗萊·理查森《數值過程天氣預報》",
      en: "1922 · England · Lewis Fry Richardson, Weather Prediction by Numerical Process"
    },
    query: "Lewis Fry Richardson 1922 forecast factory 64000 human calculators 145 hPa"
  },
  {
    id: "walker-southern-oscillation",
    year: "1924",
    tag: "earth",
    title: {
      zh: "為了解救印度旱災而狂翻全球電報，他撞見橫跨太平洋的「氣壓蹺蹺板」",
      en: "Chasing Monsoon Failure Revealed the Pacific's Atmospheric Seesaw"
    },
    story: {
      zh: "1899 年印度季風大旱奪命無數後，氣象總監沃克動員大批文書計算全球各地氣壓與雨量的統計相關性。1924 年他發現太平洋東西兩側宛如蹺蹺板：南美壓力升、澳洲與印度氣壓就跌，並將之命名為「南方振盪」——當時苦於沒人找得出背後海洋驅動力，直到半世紀後才揭曉答案。",
      en: "After the devastating 1899 Indian monsoon drought, meteorologist Gilbert Walker employed clerks to crunch correlations across global weather tables. In 1924 he named a vast Pacific pressure seesaw the \"Southern Oscillation\"—when pressure rose in the eastern Pacific, it fell around Indonesia and Australia—though its ocean link awaited another generation."
    },
    source: {
      zh: "1924 · 印度西姆拉氣象局 · 吉爾伯特·沃克",
      en: "1924 · Simla, India · Gilbert T. Walker, Memoirs of the India Meteorological Dept."
    },
    query: "Gilbert Walker 1924 Southern Oscillation monsoon pressure seesaw India"
  },
  {
    id: "bjerknes-enso-el-nino-link",
    year: "1969",
    tag: "earth",
    title: {
      zh: "秘魯漁民口中的耶誕暖流，終於接上沃克那條懸了 45 年的氣壓蹺蹺板",
      en: "Connecting Peruvian Warm Currents to Pacific Winds Unified El Niño"
    },
    story: {
      zh: "秘魯漁民早知某些聖誕節前後海面會無端變暖（稱為聖嬰 El Niño），卻以為只是當地現象。1969 年挪威裔氣象學家雅各·皮耶克尼斯將赤道海洋水溫與信風反饋連結沃克的南方振盪，首度證實「聖嬰－南方振盪（ENSO）」是整片太平洋海氣共振、足以改寫全球乾旱洪澇的超級脈搏。",
      en: "In 1969 Jacob Bjerknes linked the warm coastal current Peruvian fishermen called El Niño directly to Gilbert Walker's atmospheric Southern Oscillation. Showing that ocean temperatures and equatorial trade winds locked together in a giant feedback loop, he unified ENSO—Earth's strongest year-to-year climate swing."
    },
    source: {
      zh: "1969 · 美國加州大學洛杉磯分校 · 雅各·皮耶克尼斯《Monthly Weather Review》",
      en: "1969 · UCLA, California · Jacob Bjerknes, Monthly Weather Review"
    },
    query: "Jacob Bjerknes 1969 ENSO El Nino Southern Oscillation Walker circulation"
  },
  {
    id: "winckler-red-sprites-1989",
    year: "1989",
    tag: "earth",
    title: {
      zh: "測試火箭微光鏡頭卻歪打正著，拍到飛行員說了幾十年沒人信的「紅色精靈」",
      en: "Testing a Rocket Camera Caught Elusive Lightning Above Thunderclouds"
    },
    story: {
      zh: "民航飛行員數十年來常回報雷雨雲頂端會冒出往上竄的紅閃光，學界大多當成視覺疲勞或幻覺。1989 年 7 月 6 日夜裡，明尼蘇達大學物理學家溫克勒校準探空火箭微光攝影機時，鏡頭恰好朝著遠方雷暴，首度拍下那道僅持續數毫秒的「紅色精靈」，開啟高層大氣放電研究新頁。",
      en: "Pilots had long reported strange upward flashes above thunderclouds, only to be dismissed by skeptics. On July 6, 1989, University of Minnesota physicist John Winckler accidentally recorded a fleeting upward burst on a low-light video camera calibrating rocket sensors—providing the first verifiable proof of \"red sprites.\""
    },
    source: {
      zh: "1989 · 美國明尼蘇達州 · 約翰·溫克勒等（1990《Science》）",
      en: "1989 · Minnesota, USA · John R. Winckler et al. (Science, 1990)"
    },
    query: "John Winckler 1989 July 6 red sprite Minnesota low-light camera thunderstorm"
  },
  {
    id: "ball-lightning-qinghai-spectrum",
    year: "2012",
    tag: "earth",
    title: {
      zh: "在青海高原守普通閃電，無意間錄到人類首筆天然「球狀閃電」光譜",
      en: "A Storm Watch on the Qinghai Plateau Captured Ball Lightning's Spectrum"
    },
    story: {
      zh: "傳說中會貼地滾行的球狀閃電長久以來難獲科學觀測。2012 年 7 月西北師範大學團隊在青海高原架設高速攝影與無縫光譜儀記錄一般落雷時，意外從 900 公尺外錄到一顆持續 1.64 秒、水平移動的發光火球。光譜明確驗出矽、鐵、鈣等土壤元素，強烈支持「閃電汽化泥土後慢燃發光」假說。",
      en: "While filming ordinary cloud-to-ground lightning on China's Qinghai Plateau on July 23, 2012, researchers accidentally recorded a 1.64-second glowing orb drifting across the ground with slitless spectrographs. Its optical spectrum revealed vaporized soil elements—silicon, iron, and calcium—giving rare field backing to silicate-vapor theories of ball lightning."
    },
    source: {
      zh: "2012 · 中國青海高原 · 岑建勇、袁萍、薛思敏（2014《PRL》）",
      en: "2012 · Qinghai Plateau, China · Cen, Yuan & Xue (PRL, 2014)"
    },
    query: "ball lightning 2012 Qinghai spectrum silicon iron calcium Cen Yuan Xue PRL"
  },
  {
    id: "thera-santorini-bronze-age-ash",
    year: "1600 BCE",
    tag: "earth",
    title: {
      zh: "愛琴海島嶼被數十公尺浮石吞沒，替米諾斯古文明與火山年代學留下路標",
      en: "Thera's Pumice Buried Akrotiri and Anchored Bronze Age Chronology"
    },
    story: {
      zh: "約公元前 1600 年上下，希臘聖托里尼（錫拉島）爆發猛烈火山災難，在阿克羅蒂里遺址壓上數公尺厚浮石與火山灰，宛如比龐貝更早一千六百年的青銅時代凍結瞬間，至今未見任何遺骸顯示居民曾提前逃離。飄散整個東地中海的獨特火山灰層，更成為考古與古氣候校準年代的黃金暗號。",
      en: "Around 1600 BCE, the Minoan eruption of Thera (modern Santorini) buried the port town of Akrotiri beneath meters of white pumice—preserving vibrant frescoes while leaving no skeletons, suggesting timely evacuation. Traceable volcanic ash layers blown across the eastern Mediterranean turned the blast into a key chronological marker."
    },
    source: {
      zh: "約前 1600 年 · 希臘聖托里尼（錫拉島） · 阿克羅蒂里火山灰層研究",
      en: "c. 1600 BCE · Santorini (Thera), Greece · Akrotiri tephra studies"
    },
    query: "Thera Santorini eruption 1600 BCE Akrotiri Minoan tephra Bronze Age"
  },
  {
    id: "eyjafjallajokull-glass-ash-2010",
    year: "2010",
    tag: "earth",
    title: {
      zh: "岩漿撞上冰帽瞬間碎成玻璃細粉，一座冰島小火山停擺十萬班歐陸航機",
      en: "Magma Under Ice Turned Into Glass Ash and Grounded 100,000 Flights"
    },
    story: {
      zh: "2010 年 4 月冰島埃亞菲亞德拉冰蓋火山本身的爆發規模並不算驚人，偏偏滾燙玄武－安山岩漿撞穿頂部兩百公尺冰層後急冷炸碎成尖銳細小的矽酸鹽玻璃灰，順著偏北噴射氣流直撲歐洲航線。因為細灰會融進噴射發動機內窒息渦輪，迫使歐陸停飛約十萬航班並全面改寫全球火山灰監測標準。",
      en: "Iceland's April 2010 Eyjafjallajökull eruption was modest in volume, yet magma quenching beneath summit glacier ice shattered into microscopic, abrasive volcanic glass carried straight into Europe's flight corridors. Grounding roughly 100,000 flights to protect jet engines forced major overhauls in volcanic-ash tracking."
    },
    source: {
      zh: "2010 · 冰島埃亞菲亞德拉冰蓋火山 · 歐洲航管與倫敦火山灰諮詢中心",
      en: "2010 · Eyjafjallajökull, Iceland · London VAAC & European aviation records"
    },
    query: "Eyjafjallajokull 2010 volcanic ash glass Europe 100000 flights VAAC"
  },
  {
    id: "douglass-tree-ring-chronology",
    year: "1904",
    tag: "earth",
    title: {
      zh: "本來想在松樹樁找太陽黑子節拍，意外發明精確到「單一年份」的樹輪學",
      en: "Hunting Sunspots in Pine Stumps Accidentally Invented Dendrochronology"
    },
    story: {
      zh: "美國天文學家道格拉斯苦於沒有百年前的天氣紀錄，1901 年起走進亞利桑那伐木場量測松樹寬窄年輪，企圖反推太陽黑子週期。他在 1904 年發現同一乾旱區的樹樁共享相同「寬窄條碼」，可跨樹重疊拼接回推數千年氣候，甚至精準測出美國西南部古遺址木樑的砍伐年份。",
      en: "Searching Arizona lumber yards for ancient sunspot cycles in pine stumps, astronomer Andrew Ellicott Douglass realized by 1904 that trees across a region share identical \"barcode\" patterns of drought-pinched rings. Cross-dating overlapping timbers turned living wood into dendrochronology—dating both ancient climate and archaeological ruins to the exact year."
    },
    source: {
      zh: "1904 · 美國亞利桑那州弗拉格斯塔夫 · 安德魯·埃利科特·道格拉斯",
      en: "1904 · Flagstaff, Arizona · Andrew Ellicott Douglass"
    },
    query: "Andrew Ellicott Douglass 1904 dendrochronology tree rings sunspots Arizona"
  },
  {
    id: "de-geer-glacial-varve-clay",
    year: "1878",
    tag: "earth",
    title: {
      zh: "斯德哥爾摩工地挖出一淺一深黏土條，成為冰河退卻的年度日曆",
      en: "Banded Clay Under Stockholm Became a Year-by-Year Glacial Calendar"
    },
    story: {
      zh: "1878 年還是大學生的瑞典地質學家德蓋爾在斯德哥爾摩周邊溝渠裡，盯著夏天淺色粗粒、冬天深色細泥交替出現的薄黏土層，頓悟它宛如泥巴版樹木年輪。他將這套「年紋層（varve）」一路向北接力比對（1884 年正式發表），首度逐年記錄斯堪地那維亞冰蓋融退的歷史。",
      en: "Examining striped glacial clay exposed around Stockholm in 1878, Swedish student Gerard De Geer recognized alternating pale summer silt and dark winter mud as annual deposits resembling tree rings. Formally presenting his \"varves\" in 1884, he stitched sequences northward to time the retreat of the Scandinavian ice sheet year by year."
    },
    source: {
      zh: "1878 · 瑞典斯德哥爾摩 · 傑拉德·德蓋爾（1884 正式發表）",
      en: "1878 · Stockholm, Sweden · Gerard De Geer (presented 1884)"
    },
    query: "Gerard De Geer 1878 1884 Stockholm glacial varves Swedish time scale"
  },
  {
    id: "dust-bowl-black-sunday-1935",
    year: "1935",
    tag: "earth",
    title: {
      zh: "「黑色星期日」遮天蔽日的黃沙牆，把翻耕草原的代價拍成環境警鐘",
      en: "Black Sunday Turned Over-Plowed Prairie Into a Continental Dust Storm"
    },
    story: {
      zh: "1935 年 4 月 14 日一場黑沉沉的沙牆橫掃美國大平原，連正午陽光都瞬間熄滅成黑夜。十年大旱加上機械化耕耘拔光抓牢表土的原生草根，讓數億噸肥土化作沙塵暴吹進大西洋，迫使美國聯邦緊急成立水土保持機構，徹底翻修乾旱農業的耕作準則。",
      en: "On April 14, 1935—\"Black Sunday\"—a churning wall of topsoil turned afternoon into midnight across the U.S. Great Plains. Severe drought combined with deep plowing of native prairie grasses sent topsoil as far east as the Atlantic, spurring creation of modern soil-conservation science and the Soil Conservation Service."
    },
    source: {
      zh: "1935 · 美國大平原（奧克拉荷馬／堪薩斯） · 美國土壤保護局設立檔案",
      en: "1935 · U.S. Great Plains · Dust Bowl / Soil Conservation Service"
    },
    query: "Black Sunday April 14 1935 Dust Bowl soil conservation Great Plains"
  },
  {
    id: "heimaey-seawater-lava-cooling",
    year: "1973",
    tag: "earth",
    title: {
      zh: "向滾燙熔岩猛噴六十億公升海水，冰島漁港硬生生搶回港口命脈",
      en: "Pumping Billions of Liters of Seawater Stopped Advancing Lava at Heimaey"
    },
    story: {
      zh: "1973 年 1 月冰島赫馬島外郊突然裂開埃爾德費爾火山，玄武岩漿直逼島上賴以為生的天然漁港入口。島民架起數十台高壓水泵，連月抽引海水直接澆淋凝固前緣築出「冷卻岩堤」，成功逼使熔岩轉向並意外將港灣護成更避風的良港。",
      en: "When the Eldfell fissure opened on Iceland's Heimaey Island in January 1973, lava crept toward the town's vital fishing harbor. Islanders deployed high-capacity pumps to douse the flow front with billions of liters of seawater, solidifying a cooling barrier that slowed and redirected the lava—saving the harbor."
    },
    source: {
      zh: "1973 · 冰島赫馬島埃爾德費爾火山 · 冰島土木與民防救援紀錄",
      en: "1973 · Eldfell, Heimaey, Iceland · Icelandic harbor-saving operation"
    },
    query: "Heimaey 1973 Eldfell eruption seawater cooling lava harbor Iceland"
  },
  {
    id: "paricutin-cornfield-volcano",
    year: "1943",
    tag: "earth",
    title: {
      zh: "農夫在地裡親眼看地面冒煙裂開，科學界全程見證一座火山從零長高",
      en: "A Crack in a Mexican Cornfield Let Geologists Watch a Volcano Be Born"
    },
    story: {
      zh: "1943 年 2 月 20 日墨西哥農夫普利多在自家玉米田感受到腳下顫動、裂縫噴出硫煙與灰燼；隔天就堆出五十公尺高的火山渣錐。帕里庫廷火山接連噴發九年長到 424 公尺才徹底休眠，是現代地質學史上極罕見從「第零天」完整跟拍到熄滅的新生火山。",
      en: "On February 20, 1943, farmer Dionisio Pulido watched a hissing fissure open in his Michoacán cornfield and spit ash and embers; by morning a 50-meter cinder cone stood there. Parícutin erupted for nine years before stopping at 424 meters, giving volcanologists a rare cradle-to-sleep record of a brand-new volcano."
    },
    source: {
      zh: "1943 · 墨西哥米卻肯州帕里庫廷 · 迪奧尼西奧·普利多與國際火山團隊",
      en: "1943 · Michoacán, Mexico · Dionisio Pulido & Parícutin observers"
    },
    query: "Paricutin 1943 Dionisio Pulido cornfield volcano birth Mexico 424 m"
  },
  {
    id: "suess-effect-fossil-carbon",
    year: "1955",
    tag: "earth",
    title: {
      zh: "工業革命後的樹木竟比古木更缺碳 14，抓包人類燒掉古老化石碳",
      en: "Modern Wood Lacked Radiocarbon—Exposing Industrial Fossil-Fuel Carbon"
    },
    story: {
      zh: "奧地利裔化學家漢斯·修斯（岡瓦納命名者的孫子）比對 19 世紀與 1950 年代樹木年輪的放射性碳 14 含量，驚見近代木材顯著「變稀」。唯一的來源，就是人類燃燒早已衰變殆盡碳 14 的煤與石油——這記無可抵賴的「修斯效應」指紋，把溫室氣體增加直接釘回化石燃料。",
      en: "Comparing radiocarbon (¹⁴C) in 19th-century versus modern wood in 1955, chemist Hans Suess found contemporary trees noticeably depleted. Only burning millions-of-years-old coal and oil—whose ¹⁴C long ago decayed away—could dilute the sky's ratio, stamping an unmistakable human fingerprint on rising atmospheric CO₂."
    },
    source: {
      zh: "1955 · 美國地質調查所 · 漢斯·修斯《Science》",
      en: "1955 · USGS · Hans E. Suess, Science"
    },
    query: "Hans Suess 1955 Suess effect radiocarbon fossil fuel wood dilution Science"
  },
  {
    id: "budyko-ice-albedo-feedback",
    year: "1969",
    tag: "earth",
    title: {
      zh: "兩份極簡紙上能量模型各自算出：冰雪只要過半，地球可能一凍不回頭",
      en: "Simple Energy Models Revealed Ice-Albedo Runaway Cooling"
    },
    story: {
      zh: "1969 年蘇聯氣候學家布德科與美國塞勒斯分別獨立用簡明輻射平衡方程式算出驚人結果：白色冰雪反照陽光的能力極強，只要高緯冰層擴張超過臨界緯度（約 30°），正回饋便會讓地球越反越冷、一路滑進全盤凍結狀態——奠定了現代氣候臨界點理論的數學雛形。",
      en: "Independently in 1969, Soviet climatologist Mikhail Budyko and American William Sellers built compact energy-balance models revealing a stark instability: because bright ice reflects sunlight, expansion past a critical latitude triggers runaway cooling toward a globally frozen Earth—a cornerstone of climate tipping-point theory."
    },
    source: {
      zh: "1969 · 蘇聯列寧格勒／美國亞利桑那 · 米哈伊爾·布德科與威廉·塞勒斯",
      en: "1969 · Leningrad & Tucson · Mikhail Budyko & William Sellers"
    },
    query: "Mikhail Budyko William Sellers 1969 ice-albedo feedback energy balance model"
  },
  {
    id: "kirschvink-snowball-earth",
    year: "1992",
    tag: "earth",
    title: {
      zh: "熱帶古海岸石頭裡卡著冰河落石，催生「雪球地球」狂想與驗證",
      en: "Glacial Dropstones Beside Tropical Carbonates Sparked \"Snowball Earth\""
    },
    story: {
      zh: "古地磁證實七億年前的某些碳酸鹽石灰岩誕生於赤道暖海，裡頭卻突兀混進只有漂流浮冰才能帶來的粗糙碎石，緊接著上方又突然鋪滿厚層碳酸岩蓋。1992 年加州理工地球物理學家科什文克首度喊出「雪球地球」：全球海洋曾近乎徹底封凍，直到火山累積數百萬年二氧化碳才一舉解凍。",
      en: "To explain icy dropstones wedged next to ancient equatorial carbonates—capped abruptly by warm-water limestone—Caltech geophysicist Joseph Kirschvink coined \"Snowball Earth\" in 1992. He proposed oceans nearly froze pole-to-pole ~700 million years ago before relentless volcanic CO₂ shattered the ice and sparked extreme rebound warming."
    },
    source: {
      zh: "1992 · 美國加州理工學院 · 約瑟夫·科什文克（1998 霍夫曼等擴充）",
      en: "1992 · Caltech · Joseph L. Kirschvink (expanded by Hoffman et al., 1998)"
    },
    query: "Joseph Kirschvink 1992 Snowball Earth glacial dropstones carbonates"
  },
  {
    id: "messinian-salinity-crisis",
    year: "1970",
    tag: "earth",
    title: {
      zh: "地中海深海鑽探撈起厚實岩鹽與石膏，證實這片海洋六百萬年前曾幾乎曬乾",
      en: "Deep-Sea Salt Cores Proved the Mediterranean Once Nearly Dried Out"
    },
    story: {
      zh: "1970 年「格洛瑪·挑戰者號」在地中海深海執行第 13 航次鑽探，卻從數公里水底拉起厚達數百公尺的石膏、岩鹽與風成砂粒，夾在兩段深海泥層之間。許靖華、萊恩與齊塔據此提出震撼學界的「梅西尼鹽度危機」：約六百萬年前直布羅陀海峽因構造封閉，整座地中海曾蒸發成炙熱深陷的巨型鹽漠。",
      en: "During DSDP Leg 13 in 1970, the drillship Glomar Challenger pulled thick beds of gypsum, rock salt, and wind-blown sand straight from the deep Mediterranean seafloor. Co-chiefs Kenneth Hsü and William Ryan alongside Maria Bianca Cita stunned geology by arguing the sea had nearly evaporated into a desert basin ~6 million years ago when the Gibraltar gateway closed."
    },
    source: {
      zh: "1970 · 地中海深海鑽探第 13 航次 · 許靖華、萊恩與瑪麗亞·比安卡·齊塔",
      en: "1970 · DSDP Leg 13, Mediterranean · Kenneth Hsü, William Ryan & Maria Bianca Cita"
    },
    query: "Glomar Challenger 1970 Leg 13 Messinian salinity crisis Hsu Ryan Cita"
  },
  {
    id: "hms-challenger-oceanography",
    year: "1872",
    tag: "earth",
    title: {
      zh: "改裝軍艦繞行地球 12.7 萬公里，正式揭開現代海洋學序幕",
      en: "A Converted Warship Sailed 127,000 km to Launch Modern Oceanography"
    },
    story: {
      zh: "英國皇家海軍「挑戰者號」於 1872 年底卸下多數火砲改裝成漂浮實驗室，歷時三年半橫渡各大洋進行數百次深水採樣、測溫與底拖。航程不只破除「深海毫無生命」舊觀念、帶回逾四千七百種新海洋生物，也在關島西南意外測出當時最深的馬里亞納海溝紀錄（逾八千公尺）。",
      en: "Stripped of most cannons to house laboratories, HMS Challenger sailed 127,000 km between 1872 and 1876 taking systematic soundings, temperatures, and deep trawls. Cataloging over 4,700 new species and sounding the Mariana Trench over 8,000 m down, the expedition effectively founded modern oceanography."
    },
    source: {
      zh: "1872–1876 · 全球遠洋航次 · 挑戰者號考察隊（Wyville Thomson 等）",
      en: "1872–1876 · Global oceans · HMS Challenger Expedition (Wyville Thomson et al.)"
    },
    query: "HMS Challenger 1872 1876 expedition oceanography Mariana Trench 4700 species"
  },
  {
    id: "franklin-gulf-stream-map",
    year: "1769",
    tag: "earth",
    title: {
      zh: "英國郵船竟比南塔基特捕鯨船慢兩週，催生史上首張墨西哥灣流圖",
      en: "Slow Mail Ships Prompted the First Chart of the Gulf Stream"
    },
    story: {
      zh: "擔任北美郵政副總管的富蘭克林納悶為何英國官船西渡總比商船與捕鯨船慢了兩週，便請教身為捕鯨船長的表弟福爾傑。福爾傑隨手在海圖上畫出北大西洋那道溫暖急流的邊界，指出漁民追鯨早就懂得繞開逆流，1769–70 年倫敦刻製出版的這幅圖成為大洋環流測繪起點。",
      en: "Puzzled why British mail packets took two weeks longer sailing west than American whalers, Benjamin Franklin consulted his Nantucket whaler cousin Timothy Folger. Folger sketched the warm, swift current captains avoided heading west, yielding the first printed chart of the Gulf Stream around 1769–70."
    },
    source: {
      zh: "1769 · 北大西洋／美國南塔基特 · 班傑明·富蘭克林與提摩西·福爾傑",
      en: "1769 · North Atlantic / Nantucket · Benjamin Franklin & Timothy Folger"
    },
    query: "Benjamin Franklin Timothy Folger 1769 Gulf Stream map mail packets whalers"
  },
  {
    id: "trieste-challenger-deep-1960",
    year: "1960",
    tag: "earth",
    title: {
      zh: "灌滿汽油的深潛器下潛 10,916 公尺，在一千倍大氣壓海底看見生命",
      en: "A Gasoline-Filled Bathyscaphe Reached the Bottom of Challenger Deep"
    },
    story: {
      zh: "1960 年 1 月 23 日，瑞士工程師雅克·皮卡與美國海軍軍官唐·沃爾什擠進厚鋼球艙「的里雅斯特號」，靠數萬加侖低密度汽油提供浮力緩沉入馬里亞納海溝挑戰者深淵。近五小時後觸底 10,916 公尺深泥，雖在重壓下外窗出現驚險裂痕，仍透過探照燈證實地球最深處依然存在氧氣與生命。",
      en: "On January 23, 1960, Jacques Piccard and Don Walsh descended inside the steel sphere of the bathyscaphe Trieste—kept buoyant by tanks of lighter-than-water gasoline—nearly five hours down to 10,916 meters in Challenger Deep. Despite a cracked outer Plexiglas window, they confirmed living organisms endured over 1,000 atmospheres of pressure."
    },
    source: {
      zh: "1960 · 西太平洋馬里亞納海溝 · 雅克·皮卡與唐·沃爾什（Trieste 號）",
      en: "1960 · Mariana Trench, Pacific · Jacques Piccard & Don Walsh, Trieste"
    },
    query: "Bathyscaphe Trieste 1960 Jacques Piccard Don Walsh Challenger Deep 10916 m"
  },
  {
    id: "friendly-floatees-drift-study",
    year: "1992",
    tag: "earth",
    title: {
      zh: "落海的 28,800 隻塑膠洗澡鴨，變成追蹤北太平洋環流數十年的無價浮標",
      en: "28,800 Spilled Bath Toys Mapped North Pacific Ocean Currents"
    },
    story: {
      zh: "1992 年 1 月一艘貨櫃輪在北太平洋遇暴風浪掉落一只貨櫃，裡頭裝滿 28,800 隻中國製黃色小鴨、海狸與青蛙塑膠玩具。西雅圖海洋學家埃貝斯梅爾動員全球海灘志工回報撿獲座標，竟把這些浮標一路追到阿拉斯加、甚至穿越北極浮冰現身蘇格蘭海岸，驗證遠洋大環流速度。",
      en: "When a container broke open in a 1992 North Pacific storm, releasing 28,800 plastic ducks, turtles, frogs, and beavers, Seattle oceanographer Curtis Ebbesmeyer turned beachcombers into a citizen monitoring network. Over decades the toys drifted onto Alaska, across Arctic sea ice, and onto Scottish shores, mapping major gyres in real time."
    },
    source: {
      zh: "1992 · 北太平洋至北大西洋 · 柯蒂斯·埃貝斯梅爾",
      en: "1992 · North Pacific to Atlantic · Curtis Ebbesmeyer, Friendly Floatees"
    },
    query: "Friendly Floatees 1992 Curtis Ebbesmeyer 28800 rubber ducks ocean currents"
  },
  {
    id: "draupner-rogue-wave-1995",
    year: "1995",
    tag: "earth",
    title: {
      zh: "雷射浪高計拍下 25.6 公尺水牆，讓水手傳說中的「瘋狗浪」躍升真實物理",
      en: "A Laser Gauge Turned Sailors' \"Rogue Waves\" Into Measured Physics"
    },
    story: {
      zh: "過去海洋工程師將「平白拔起數十公尺的孤立巨浪」歸為水手誇大，但 1995 年元旦北海德勞普納鑽油平台的朝下雷射儀器，在周遭平均浪高僅約 12 公尺的海況裡，精確量到一道高達 25.6 公尺的陡峭單波（「新年浪」）。數據瞬間證實非線性波能聚集確實會造出摧毀巨輪的孤波。",
      en: "Long dismissed as tall tales from rattled mariners, rogue waves became indisputable fact on January 1, 1995, when a downward laser sensor on Norway's North Sea Draupner platform measured a 25.6-meter solitary wall of water amid 12-meter seas. The trace forced ship designers and wave physicists to account for extreme nonlinear focusing."
    },
    source: {
      zh: "1995 · 北海德勞普納天然氣平台 · 挪威石油平台波浪雷射紀錄",
      en: "1995 · Draupner platform, North Sea · Statoil laser wave sensor"
    },
    query: "Draupner rogue wave January 1 1995 25.6 meters North Sea laser gauge"
  },
  {
    id: "ekman-spiral-ice-drift",
    year: "1902",
    tag: "earth",
    title: {
      zh: "北極浮冰永遠斜偏風向 30 度，逼出海底層層扭轉的「艾克曼螺線」",
      en: "Sideways-Drifting Arctic Ice Revealed a Corkscrew Underwater Current"
    },
    story: {
      zh: "挪威探險家南森搭「前進號」凍結漂流北極時，發現厚重海冰竟不順著風向直走，反而總往右側偏斜 20–40 度。他把謎題交給年輕博士生艾克曼，對方在 1902 年推導出：科氏力與水層摩擦聯手讓越深的海流越向右轉，合成出一條將海洋表層熱與營養抽升翻湧的「艾克曼螺線」。",
      en: "Trapped in Arctic pack ice aboard the Fram, Fridtjof Nansen noticed floes consistently drifted 20–40° right of the wind. Posing the puzzle to doctoral student Vagn Walfrid Ekman yielded a 1902 mathematical proof: Coriolis deflection and friction twist wind-driven water layer by layer into an underwater spiral crucial for ocean upwelling."
    },
    source: {
      zh: "1902 · 北極海與瑞典 · 弗里喬夫·南森與瓦格·瓦爾弗里德·艾克曼",
      en: "1902 · Arctic Ocean & Sweden · Fridtjof Nansen & Vagn Walfrid Ekman"
    },
    query: "Ekman spiral 1902 Fridtjof Nansen Fram Arctic ice drift Coriolis"
  },
  {
    id: "gulf-of-mexico-brine-pool",
    year: "1983",
    tag: "earth",
    title: {
      zh: "海底竟然有自己的湖泊與岸邊浪花，岸畔還圍滿吃甲烷活命的淡菜",
      en: "An Underwater Lake With Its Own Shoreline Sat on the Gulf of Mexico Floor"
    },
    story: {
      zh: "1983 年研究團隊操作深海載具在墨西哥灣海底發現怪異景象：凹地蓄著一池鹽度高出海水的極濃滷水，密度差異竟在數百公尺深海裡界出清晰「湖岸線」與漣漪波紋。更意外的是有毒滷水湖畔竟密布數百萬隻淡菜，靠體內共生細菌氧化不斷滲出的甲烷維生——揭開「冷泉」生態系大門。",
      en: "Exploring the Gulf of Mexico seafloor in 1983, researchers encountered dense pools of hypersaline brine so much heavier than seawater they formed crisp shorelines and ripples underwater—nicknamed \"hot tubs of despair.\" Ringed by dense mussel beds feeding on methane-oxidizing microbes, these cold seeps overturned deep-sea ecology."
    },
    source: {
      zh: "1983 · 墨西哥灣深海 · 深海載具冷泉探勘紀錄（NR-1／Alvin）",
      en: "1983 · Gulf of Mexico seafloor · Cold-seep brine-pool expedition"
    },
    query: "Gulf of Mexico 1983 brine pool cold seep mussels methane seafloor"
  },
  {
    id: "whale-fall-abyssal-oasis",
    year: "1987",
    tag: "earth",
    title: {
      zh: "一頭沉入 1,240 公尺海底的鯨屍，竟能在黑暗荒漠撐起數十年的綠洲",
      en: "A Sunken Whale Skeleton Built a Multi-Decade Oasis in the Abyss"
    },
    story: {
      zh: "1987 年夏威夷大學的克雷格·史密斯搭「艾爾文號」在加州外海聖卡塔利娜盆地意外撞見一具長 21 公尺的藍鯨或長須鯨遺骸。在極度貧瘠的深海泥原裡，這座鯨落不只供養腐食魚群數年，骨骼脂質緩慢釋放的硫化物更維繫起宛如熱泉般的化能合成群落長達數十年。",
      en: "Diving in Alvin off California in 1987, Craig Smith's team stumbled across a 21-meter baleen whale skeleton at 1,240 m depth. Far from being a brief feast, the \"whale fall\" sustained specialized scavengers and sulfide-driven ecosystems anchored in lipid-rich bones for decades—acting as stepping stones across the abyss."
    },
    source: {
      zh: "1987 · 美國加州聖卡塔利娜盆地 · 克雷格·史密斯（Alvin 號，1989《Nature》）",
      en: "1987 · Santa Catalina Basin, California · Craig R. Smith et al. (Nature, 1989)"
    },
    query: "whale fall 1987 Craig Smith Alvin Santa Catalina Basin Nature"
  },
  {
    id: "lost-city-alkaline-vents",
    year: "2000",
    tag: "earth",
    title: {
      zh: "不靠火山岩漿也能長出 60 公尺白塔，海底「失落之城」指向生命起源線索",
      en: "Non-Volcanic White Spires Towering 60 Meters Rewrote Vent Chemistry"
    },
    story: {
      zh: "2000 年 12 月黛博拉·凱莉與團隊在中大西洋海嶺旁的亞特蘭提斯山丘測繪時，探照燈意外掃進一座如哥德式教堂般的純白碳酸鈣塔林，最高柱體直逼 60 公尺。不同於高溫酸性黑煙囪，失落之城靠地函橄欖岩與海水反應（蛇紋石化）放出溫暖鹼性氫氣與甲烷，成為地球化學推演生命起源的絕佳天然實驗室。",
      en: "Exploring the Atlantis Massif off the Mid-Atlantic Ridge in December 2000, Deborah Kelley's team found gleaming white carbonate towers rising up to 60 meters—the Lost City hydrothermal field. Powered not by magma but by seawater reacting with mantle rock (serpentinization), its warm alkaline hydrogen- and methane-rich fluids sparked new origin-of-life hypotheses."
    },
    source: {
      zh: "2000 · 中大西洋海嶺亞特蘭提斯山丘 · 黛博拉·凱莉等（2001《Nature》）",
      en: "2000 · Atlantis Massif, Mid-Atlantic Ridge · Deborah Kelley et al. (Nature, 2001)"
    },
    query: "Lost City hydrothermal field 2000 Deborah Kelley Atlantis Massif serpentinization 60 m"
  },
  {
    id: "broecker-great-ocean-conveyor",
    year: "1987",
    tag: "earth",
    title: {
      zh: "一條畫成絲帶狀的全球鹽度輸送帶，把北大西洋下沉冷水連向地球氣候",
      en: "A Ribbon Diagram Linked Deep Atlantic Sinking to Planetary Climate"
    },
    story: {
      zh: "哥倫比亞大學地球化學家布勒克透過全球海洋放射性碳同位素示蹤，在 1987 年畫出一條簡潔的「大洋輸送帶」草圖：高鹽溫暖的北大西洋表層水北上放熱變冷後沉入深淵，環流南極與印度太平洋數世紀再返表面。這條絲帶圖雖高度簡化，卻點出冰河期淡水注入足以「關停」熱量傳輸的巨大風險。",
      en: "Tracing radiocarbon through deep ocean water masses, Columbia geochemist Wally Broecker published a sweeping 1987 \"Great Ocean Conveyor\" diagram linking salty North Atlantic sinking to heat transport across every ocean. Though simplified, the visual powerfully alerted scientists that freshwater floods could abruptly slow global circulation."
    },
    source: {
      zh: "1987 · 美國哥倫比亞大學拉蒙特觀測所 · 華萊士·布勒克",
      en: "1987 · Lamont-Doherty, Columbia · Wallace S. Broecker, Natural History"
    },
    query: "Wally Broecker 1987 Great Ocean Conveyor thermohaline circulation"
  },
  {
    id: "pacific-tsunami-warning-1946",
    year: "1946",
    tag: "earth",
    title: {
      zh: "一場沒有警鈴的阿留申海嘯襲擊希洛港，逼出跨洋海嘯預警網",
      en: "A Surprise Aleutian Tsunami Built the Pacific Warning Network"
    },
    story: {
      zh: "1946 年愚人節凌晨阿留申群島發生強震，約五小時後巨型海嘯悄悄撲向毫無防備的夏威夷希洛港，奪走逾百條人命。災後科學家將地震波與遠洋潮位計串連成預警系統，1949 年成立太平洋海嘯預警中心，讓人類首度能搶在慢行的水牆之前發出撤離警報。",
      en: "Hours after a surprise Aleutian earthquake on April 1, 1946, a deadly tsunami swept into Hilo, Hawaii without warning, killing over 150 people. Connecting seismic stations with tide gauges prompted creation of the Pacific Tsunami Warning Center by 1949—racing fast seismic data ahead of slow ocean waves."
    },
    source: {
      zh: "1946 · 美國夏威夷希洛港 · 太平洋海嘯預警中心緣起（1949 正式設立）",
      en: "1946 · Hilo, Hawaii · Genesis of Pacific Tsunami Warning Center (1949)"
    },
    query: "1946 Aleutian Islands tsunami Hilo Hawaii Pacific Tsunami Warning Center 1949"
  },
  {
    id: "argo-floats-ocean-heat",
    year: "1999",
    tag: "earth",
    title: {
      zh: "三千多顆會自己下潛兩千公尺的漂流浮標，抓到地球暖化九成多出來的熱",
      en: "Diving Robotic Floats Revealed Over 90% of Excess Heat Enters the Sea"
    },
    story: {
      zh: "過去船隻航線總避開南半球咆哮風帶，讓全球海洋溫度長期充滿盲區。自 1999–2000 年陸續佈放的 Argo 自主浮標網每十天沉降至 2,000 公尺再浮出傳回溫鹽剖面，徹底補齊南大洋觀測網，量化證實地球額外累積的溫室熱能有超過九成正默默被海水吞下。",
      en: "To close vast sampling gaps—especially across stormy southern oceans—oceanographers began deploying autonomous Argo profiling floats in 1999–2000. Cycling every ten days down to 2,000 meters to phone home temperature and salinity, the global array proved oceans absorb over 90% of Earth's trapped warming heat."
    },
    source: {
      zh: "1999 · 全球大洋 · 國際 Argo 浮標觀測網（Roemmich、Freeland 等）",
      en: "1999 · Global oceans · International Argo Float Program"
    },
    query: "Argo floats 1999 ocean heat content 2000 meters global warming 90 percent"
  },
  {
    id: "mary-anning-ichthyosaur-1811",
    year: "1811",
    tag: "earth",
    title: {
      zh: "十二歲少女與兄長從暴風崩崖撬出的「海怪」，推動人類正視物種滅絕",
      en: "A Twelve-Year-Old's Cliffside Discovery Unveiled the Ichthyosaur"
    },
    story: {
      zh: "英國多塞特海岸的萊姆里傑斯每逢暴風雨就露出侏羅紀岩層，1811 年年僅十二歲的瑪麗·安寧在哥哥喬瑟夫先找到頭骨後，耗費數月親手剔出首具幾乎完整的魚龍骨架。這位連皇家學會都拒之門外的平民化石獵人，陸續挖出蛇頸龍與翼龍，撼動了當時「物種永恆不滅」的信念。",
      en: "After her brother Joseph spotted a huge toothed skull in storm-scoured Dorset cliffs, twelve-year-old Mary Anning painstakingly excavated the first near-complete Ichthyosaurus skeleton in 1811. Despite being barred from scientific societies, the self-taught Lyme Regis collector reshaped paleontology with plesiosaurs and pterosaurs."
    },
    source: {
      zh: "1811 · 英國多塞特郡萊姆里傑斯 · 瑪麗與喬瑟夫·安寧",
      en: "1811 · Lyme Regis, Dorset, England · Mary & Joseph Anning"
    },
    query: "Mary Anning 1811 Lyme Regis Ichthyosaurus fossil extinction"
  },
  {
    id: "cuvier-mastodon-extinction",
    year: "1796",
    tag: "earth",
    title: {
      zh: "拿美洲巨齒對照現代非洲與亞洲象，居維葉逼博物學接受「滅絕是真的」",
      en: "Mastodon Molars Forced Naturalists to Accept Extinction Was Real"
    },
    story: {
      zh: "18 世紀多數人仍信奉上帝造物不會憑空消失，以為北美洲挖到的巨獸骨頭只是藏在未知荒野裡的大象。1796 年法國比較解剖學家居維葉將俄亥俄出土的乳齒象與猛獁象牙齒逐一比對活象骨架，斷言牠們與現代象截然不同——世界早已歷經過無法挽回的物種滅絕。",
      en: "In an era assuming divine creation never let species vanish, French anatomist Georges Cuvier compared fossil mammoth and American mastodon jaws against living Asian and African elephants in 1796. Their unmistakable skeletal differences forced naturalists to confront an unsettling new truth: entire species go extinct."
    },
    source: {
      zh: "1796 · 法國巴黎國家自然史博物館 · 喬治·居維葉",
      en: "1796 · Paris, France · Georges Cuvier, Institut de France"
    },
    query: "Georges Cuvier 1796 extinction mastodon mammoth elephants comparative anatomy"
  },
  {
    id: "buckland-megalosaurus-1824",
    year: "1824",
    tag: "earth",
    title: {
      zh: "採石場裡那截彎刀利齒的下顎骨，誕生人類史上第一隻具名恐龍",
      en: "A Quarry Jawbone Became the First Scientifically Named Dinosaur"
    },
    story: {
      zh: "早在「恐龍（Dinosauria）」一詞被歐文於 1842 年創造出來前，牛津大學地質學家巴克蘭在 1824 年就針對當地採石場挖出的一截鋸齒下顎骨與股骨發表正式命名——巨齒龍（Megalosaurus）。他推估那是一頭全長逾十公尺、像巨型蜥蜴的遠古肉食動物，掀開恐龍科學研究序幕。",
      en: "Eighteen years before Richard Owen coined the word \"Dinosauria,\" Oxford geologist William Buckland formally described a serrated jawbone and thigh bone from Oxfordshire limestone in 1824. Naming it Megalosaurus, he opened scientific recognition of the extinct giants that once walked the Earth."
    },
    source: {
      zh: "1824 · 英國牛津郡斯通斯菲爾德 · 威廉·巴克蘭",
      en: "1824 · Stonesfield, Oxfordshire · William Buckland, Geological Society"
    },
    query: "William Buckland 1824 Megalosaurus Stonesfield first named dinosaur"
  },
  {
    id: "archaeopteryx-solnhofen-1861",
    year: "1861",
    tag: "earth",
    title: {
      zh: "演化論出版才兩年，巴伐利亞細板岩劈出一隻長著牙齒與尾骨的鳥",
      en: "Two Years After Darwin, Bavarian Limestone Yielded a Toothed, Feathered Wing"
    },
    story: {
      zh: "達爾文在《物種起源》中坦承缺乏過渡化石是最刺眼的缺口，不料短短兩年後（1861），德國索倫霍芬石版印刷採石場劈開 1.5 億年前的細膩石灰岩，露出既有清晰飛羽又帶利齒、利爪與長尾骨的始祖鳥（倫敦標本），宛如為演化階梯量身打造的完美見證。",
      en: "Barely two years after Darwin lamented the scarcity of transitional fossils in On the Origin of Species, quarry workers at Solnhofen, Bavaria split Jurassic limestone in 1861 to uncover Archaeopteryx—combining unmistakably modern flight feathers with reptilian teeth, clawed fingers, and a long bony tail."
    },
    source: {
      zh: "1861 · 德國巴伐利亞索倫霍芬 · 始祖鳥倫敦標本（赫爾曼·馮·邁爾命名）",
      en: "1861 · Solnhofen, Bavaria, Germany · Archaeopteryx (Hermann von Meyer)"
    },
    query: "Archaeopteryx 1861 Solnhofen limestone London specimen Darwin transitional fossil"
  },
  {
    id: "burgess-shale-walcott-1909",
    year: "1909",
    tag: "earth",
    title: {
      zh: "馬匹在落磯山坡滑腳踹出黑頁岩，震出 5 億年前怪異的軟組織動物群",
      en: "A Mountain Trail Discovery Exposed Soft-Bodied Cambrian Life"
    },
    story: {
      zh: "1909 年夏末史密森尼院長沃爾科特率隊穿越加拿大落磯山小徑時，在滑落的黑色頁岩片中赫然發現精緻的遠古節肢動物印痕，追上山崖後更揭開距今約 5.08 億年的伯吉斯頁岩化石寶庫。缺氧細泥連眼柄、腸道與柔軟觸手都一併封存，讓人類首度直視寒武紀大爆發時的奇異演化實驗場。",
      en: "Spotting dark shale fragments strewn along a trail in Canada's Yoho National Park in 1909, Smithsonian chief Charles Doolittle Walcott traced them upward to the Burgess Shale. Those 508-million-year-old fine mudstones preserved delicate soft tissues—eyes, guts, and spines—of bizarre Cambrian experiments like Hallucigenia and Anomalocaris."
    },
    source: {
      zh: "1909 · 加拿大卑詩省優鶴國家公園 · 查爾斯·杜立特·沃爾科特",
      en: "1909 · Yoho National Park, Canada · Charles Doolittle Walcott"
    },
    query: "Burgess Shale 1909 Charles Doolittle Walcott Yoho soft-bodied Cambrian"
  },
  {
    id: "ediacara-hills-sprigg-1946",
    year: "1946",
    tag: "earth",
    title: {
      zh: "踏勘廢棄礦坑的年輕地質員，在砂岩上認出比寒武紀更早的神祕棉被生物",
      en: "Abandoned Mines Revealed Quilted Fossils Predating the Cambrian Explosion"
    },
    story: {
      zh: "長久以來古生物學家認定複雜多細胞動物在寒武紀才憑空出現。1946 年澳洲地質員斯普里格巡視南澳埃迪卡拉山丘的廢棄礦坑時，意外在粗粒砂岩面瞥見圓盤與葉片狀的立體壓痕——距今約 5.75 至 5.41 億年、毫無骨骼牙齒卻已佔領遠古海底的埃迪卡拉生物群。",
      en: "Inspecting abandoned mine workings in South Australia's Ediacara Hills in 1946, geologist Reg Sprigg noticed mysterious disc- and frond-shaped impressions across coarse sandstone slabs. Initially debated as Cambrian jellyfish, they turned out to be the ~575–541 million-year-old Ediacaran biota—Earth's earliest known complex macroscopic life."
    },
    source: {
      zh: "1946 · 南澳埃迪卡拉山丘 · 雷格·斯普里格",
      en: "1946 · Ediacara Hills, South Australia · Reg Sprigg"
    },
    query: "Reg Sprigg 1946 Ediacara Hills South Australia Precambrian fossils"
  },
  {
    id: "chengjiang-biota-hou-1984",
    year: "1984",
    tag: "earth",
    title: {
      zh: "雲南帽天山一槌劈開泥岩，露出 5.18 億年前幾乎全套寒武紀動物群",
      en: "A Hammer Blow in Yunnan Unlocked Early Vertebrates and Soft Cambrian Tissue"
    },
    story: {
      zh: "1984 年 7 月 1 日下午，中國古生物學家侯先光在雲南澄江帽天山剝開一塊風化泥岩，跳出原本僅見於加拿大伯吉斯頁岩的軟殼節肢動物「納羅蟲」。後續發掘揭開距今約 5.18 億年的澄江生物群，連神經索、鰓絲乃至最古老脊椎動物祖先的細微結構都清晰如畫。",
      en: "Splitting weathered mudstone on Maotianshan Hill in Yunnan on July 1, 1984, paleontologist Hou Xianguang revealed Naraoia—a soft-bodied arthropod previously known only from Canada. Subsequent digs unveiled the ~518-million-year-old Chengjiang biota, preserving gills, guts, eyes, and some of Earth's earliest known vertebrate relatives."
    },
    source: {
      zh: "1984 · 中國雲南澄江帽天山 · 侯先光",
      en: "1984 · Maotianshan, Chengjiang, Yunnan · Hou Xianguang"
    },
    query: "Hou Xianguang 1984 July 1 Chengjiang biota Maotianshan Naraoia Yunnan"
  },
  {
    id: "tiktaalik-devonian-wrists",
    year: "2004",
    tag: "earth",
    title: {
      zh: "照著地質圖飛去北極荒島找「會撐地的魚」，五季後真挖出提克塔利克",
      en: "Targeted Hunting in Arctic Rock Unearthed a Fish With Wrists and a Neck"
    },
    story: {
      zh: "想找魚類登陸四足動物的過渡化石，舒賓團隊並非盲挖，而是鎖定地表恰巧露出 3.75 億年前泥盆紀河床層的加拿大北極埃爾斯米爾島。歷經數季嚴寒挖掘後，2004 年終於拉出兼具魚鱗鰓蓋與活動頸部、手腕關節及扁平頭顱的「提克塔利克（Tiktaalik）」，示範了預測性古生物學的威力。",
      en: "Instead of stumbling across a transitional fossil by luck, Neil Shubin, Ted Daeschler, and Farish Jenkins targeted 375-million-year-old Devonian river sediments exposed on Arctic Ellesmere Island. In 2004 they excavated Tiktaalik—a flat-headed fish sporting scales and gills alongside wrist bones, sturdy ribs, and a mobile neck."
    },
    source: {
      zh: "2004 · 加拿大北極埃爾斯米爾島 · 尼爾·舒賓等（2006《Nature》）",
      en: "2004 · Ellesmere Island, Nunavut · Neil Shubin, Ted Daeschler & Farish Jenkins"
    },
    query: "Tiktaalik 2004 Ellesmere Island Neil Shubin Devonian fish wrists neck"
  },
  {
    id: "lucy-hadar-australopithecus",
    year: "1974",
    tag: "earth",
    title: {
      zh: "營地反覆播著披頭四老歌，旱溝裡的一枚手肘骨湊出 320 萬年前的「露西」",
      en: "A Dry Ethiopian Gully Yielded 40% of a 3.2-Million-Year-Old Biped"
    },
    story: {
      zh: "1974 年 11 月底，唐納德·喬漢森與湯姆·格雷在衣索比亞哈達爾準備回營午餐前順路繞過一道乾涸溝谷，意外瞥見一小截骨盆狀肘骨碎片。兩週仔細篩土竟拼出四成完整的 320 萬年前南方古猿阿法種骨架——那晚營地收音機播著〈Lucy in the Sky with Diamonds〉，改寫人類起源史的「露西」由此得名。",
      en: "Checking a dry gully in Hadar, Ethiopia on November 24, 1974, Donald Johanson and Tom Gray spotted a small arm bone protruding from eroded sediment. Careful sifting yielded 40% of a 3.2-million-year-old Australopithecus afarensis—named \"Lucy\" that night as the Beatles song played on camp tape—confirming upright walking preceded large brains."
    },
    source: {
      zh: "1974 · 衣索比亞哈達爾 · 唐納德·喬漢森與湯姆·格雷",
      en: "1974 · Hadar, Ethiopia · Donald Johanson & Tom Gray"
    },
    query: "Lucy AL 288-1 1974 Donald Johanson Tom Gray Hadar Ethiopia Australopithecus"
  },
  {
    id: "neanderthal-feldhofer-cave",
    year: "1856",
    tag: "earth",
    title: {
      zh: "採石場清理山洞泥巴拋出的怪異眉骨，開啟古人類學的第一個爭論",
      en: "Quarry Mud Yielded the First Recognized Archaic Human Fossil"
    },
    story: {
      zh: "1856 年 8 月德國尼安德谷費爾德霍夫洞窟的石灰岩工人清理淤泥時，隨手挖出眉脊厚重、四肢粗壯的頭蓋與長骨，差點當成熊骨丟棄。當地教師富爾羅特搶救並交給波昂解剖學家檢驗，雖一度被名醫斥為畸形病患或哥薩克逃兵，最終仍被公認為人類進化樹上首位被辨識出的遠古近親。",
      en: "Clearing mud from Feldhofer Cave in Germany's Neander Valley in August 1856, quarry workers tossed out heavy-browed skullcap and limb bones nearly mistaken for bear remains. Rescued by teacher Johann Carl Fuhlrott, the bones sparked fierce debate before being recognized as the first named archaic human relative—Homo neanderthalensis."
    },
    source: {
      zh: "1856 · 德國杜塞道夫尼安德谷 · 約翰·卡爾·富爾羅特",
      en: "1856 · Neander Valley, Germany · Johann Carl Fuhlrott"
    },
    query: "Neanderthal 1856 Feldhofer Cave Johann Carl Fuhlrott Neander Valley"
  },
  {
    id: "lyuba-frozen-mammoth-2007",
    year: "2007",
    tag: "earth",
    title: {
      zh: "永凍河岸融出一隻 42,000 歲的長毛象寶寶，連胃裡的母乳與鼻孔淤泥都完好",
      en: "Thawing Permafrost Yielded an Intact 42,000-Year-Old Baby Mammoth"
    },
    story: {
      zh: "2007 年 5 月西伯利亞亞馬爾半島的涅涅茨牧鹿人胡迪在尤里貝河畔撞見一具幾乎完好無損的小長毛象木乃伊「柳芭」，放射性碳定年距今約 42,000 年。死後迅速被冰冷淤泥與乳酸菌天然「醃漬」，讓科學家得以從她的胃與氣管裡讀出母乳殘留、腸道菌群來源以及溺斃前吸入泥漿的最後一刻。",
      en: "In May 2007 Nenets reindeer herder Yuri Khudi discovered \"Lyuba,\" an astonishingly complete ~42,000-year-old woolly mammoth calf thawing on a Yamal Peninsula riverbank. Pickled quickly by cold mud and lactic-acid bacteria, her organs preserved traces of mother's milk and mud inside her trunk—capturing the final minutes of an Ice Age calf."
    },
    source: {
      zh: "2007 · 俄羅斯西伯利亞亞馬爾半島 · 尤里·胡迪（涅涅茨牧鹿人）",
      en: "2007 · Yamal Peninsula, Siberia · Yuri Khudi"
    },
    query: "Lyuba 2007 Yuri Khudi Yamal Peninsula woolly mammoth calf 42000 years"
  },
  {
    id: "burmese-amber-dino-tail",
    year: "2016",
    tag: "earth",
    title: {
      zh: "在緬甸琥珀市場撿到的「植物碎片」，透光竟是一條 9,900 萬歲的帶羽恐龍尾",
      en: "A Market Piece of Amber Held a 99-Million-Year-Old Feathered Dinosaur Tail"
    },
    story: {
      zh: "中國古生物學家邢立達 2015 年在緬甸密支那市集買下一枚原本被商人誤標為「植物包覆物」的半透明琥珀，經顯微 CT 掃描與 2016 年《Current Biology》發表後轟動全球：裡頭封存著約 9,900 萬年前一隻幼年獸腳類恐龍的八節尾椎、軟組織與立體分叉羽毛，首次讓人得以在 3D 尺度看清恐龍原始羽毛。",
      en: "Purchased at an amber market in Myitkyina, Myanmar after merchants mistook it for plant debris, a translucent resin pebble unveiled a stunning secret under micro-CT scanning. Published in December 2016, it held eight vertebrae, dried skin, and pristine 3D feathers from a 99-million-year-old non-avian theropod tail."
    },
    source: {
      zh: "2016 · 緬甸克欽邦密支那琥珀 · 邢立達與瑞安·麥凱勒團隊《Current Biology》",
      en: "2016 · Myitkyina amber, Myanmar · Xing Lida, Ryan McKellar et al., Current Biology"
    },
    query: "Xing Lida 2016 Burmese amber feathered dinosaur tail Current Biology 99 million"
  },
  {
    id: "banded-iron-great-oxygenation",
    year: "1960s",
    tag: "earth",
    title: {
      zh: "岩壁上一圈圈紅褐鐵鏽條紋，紀錄了藍綠菌把整座海洋「生鏽」的大氧氣事件",
      en: "Red Iron Stripes in Ancient Rock Logged Earth's Great Oxygenation"
    },
    story: {
      zh: "全球鐵礦床多源自距今約 25–18 億年前的「條帶狀鐵建造（BIF）」，紅褐氧化鐵與矽質層層相間。1960 年代地質學家普雷斯頓·克勞德將這套地質奇觀串連早期光合作用微生物：藍綠菌不斷釋出游離氧，先將大洋中溶解的二價鐵全部氧化沉澱成滿海鐵鏽，才終於騰出氧氣灌滿地球大氣。",
      en: "In the 1960s geologist Preston Cloud connected Earth's massive Banded Iron Formations—alternating rust-red iron oxides and silica—to the rise of photosynthetic cyanobacteria. For hundreds of millions of years, free oxygen rusted dissolved iron straight out of ancient seas before spilling out to transform Earth's atmosphere."
    },
    source: {
      zh: "1960 年代 · 澳洲與北美前寒武紀鐵礦層 · 普雷斯頓·克勞德",
      en: "1960s · Precambrian iron formations · Preston Cloud"
    },
    query: "Preston Cloud 1960s banded iron formations Great Oxygenation Event cyanobacteria"
  },
  {
    id: "siberian-traps-permian-dying",
    year: "1992",
    tag: "earth",
    title: {
      zh: "西伯利亞百萬立方公里熔岩的氬定年，精準撞上地球最慘烈的二疊紀大滅絕",
      en: "Argon Dating Tied Siberian Flood Basalts to Earth's Deadliest Extinction"
    },
    story: {
      zh: "約 2.52 億年前二疊紀末期全球逾八成海洋物種驟滅，長期以來真兇眾說紛紜。1992 年坎貝爾團隊運用高精度氬－氬定年，證實西伯利亞暗色岩洪流玄武岩的巨型噴發恰與滅絕界線高度同步；隨後雷內團隊於 1995 年更細化證實火山溫室氣體、酸化與海洋缺氧才是那場「大死亡」的主謀。",
      en: "In 1992 Ian Campbell and colleagues used ⁴⁰Ar/³⁹Ar dating on Noril'sk basalts to show the colossal Siberian Traps flood volcanism erupted synchronously with the end-Permian mass extinction (~252 million years ago). Refined by Paul Renne's team in 1995, the timing implicated massive greenhouse-gas and halogen emissions in Earth's deadliest crisis."
    },
    source: {
      zh: "1992 · 俄羅斯西伯利亞諾里爾斯克 · Ian Campbell 等《Science》",
      en: "1992 · Noril'sk, Siberia · Ian H. Campbell et al., Science (Renne et al., 1995)"
    },
    query: "Siberian Traps 1992 Ian Campbell argon dating Permian-Triassic extinction Science"
  },
  {
    id: "darwin-andes-marine-uplift",
    year: "1835",
    tag: "earth",
    title: {
      zh: "經歷智利大地震看見淡菜床離海三公尺，達爾文才懂安第斯山頂為何躺著貝殼",
      en: "An Earthquake Lifting Mussel Beds Explained Fossil Shells High in the Andes"
    },
    story: {
      zh: "1835 年 2 月年輕的達爾文在智利親歷康塞普西翁大地震，震後親眼看見大片附滿活貝的岩岸被整塊抬升離開海面數公尺；幾週後攀上安第斯山高逾四千公尺山口，竟又踩到石化海生貝殼與立著的石化森林。單次地震的微幅抬升乘以億萬年，讓他徹底信服萊爾那套緩慢造山的地球觀。",
      en: "Shortly after witnessing the 1835 Concepción earthquake heave living mussel beds meters above low tide in Chile, Charles Darwin climbed above 4,000 meters in the Andes and spotted fossil seashells and petrified trees. Seeing sudden inches of uplift convinced him slow geological forces could raise entire mountain ranges."
    },
    source: {
      zh: "1835 · 智利康塞普西翁與安第斯山 · 查爾斯·達爾文《小獵犬號航海記》",
      en: "1835 · Concepción & Andes, Chile · Charles Darwin, Voyage of the Beagle"
    },
    query: "Charles Darwin 1835 Concepcion earthquake Andes fossil seashells uplift Beagle"
  },
  {
    id: "maiasaura-egg-mountain-1978",
    year: "1978",
    tag: "earth",
    title: {
      zh: "岩石商店櫃檯上的碎恐龍骨，帶出北美洲首座會餵養幼崽的恐龍育兒群落",
      en: "Tiny Bones in a Rock Shop Led to Dinosaurs That Cared for Their Young"
    },
    story: {
      zh: "1978 年蒙大拿州拜納姆石頭店老闆娘布蘭德沃德拿出一盒無人認識的小骨頭與蛋殼給古生物學家霍納與馬凱拉檢視。循線追查挖出整片緊密排列的慈母龍（Maiasaura）巢穴與已長到一公尺高仍留在巢裡、牙齒磨損的幼龍骨架——徹底推翻恐龍生完蛋就撒手不管的冷血舊印象。",
      en: "When Montana rock-shop owner Marion Brandvold showed paleontologists Jack Horner and Bob Makela tiny fossil bones and eggshells in 1978, fieldwork uncovered densely packed nesting colonies of duck-billed Maiasaura (\"good mother lizard\"). Worn teeth on meter-long nestlings proved some dinosaurs actively fed and guarded their young."
    },
    source: {
      zh: "1978 · 美國蒙大拿州蕭托「蛋山」 · 瑪麗安·布蘭德沃德、傑克·霍納與鮑勃·馬凱拉",
      en: "1978 · Egg Mountain, Choteau, Montana · Marion Brandvold, Jack Horner & Bob Makela"
    },
    query: "Maiasaura 1978 Marion Brandvold Jack Horner Egg Mountain Montana parental care"
  },
  {
    id: "sinosauropteryx-liaoning-1996",
    year: "1996",
    tag: "earth",
    title: {
      zh: "劈成兩半賣往南北的遼西板岩，證實非鳥恐龍背上真的披滿原始羽毛",
      en: "A Split Slab From Liaoning Unveiled the First Feathered Non-Avian Dinosaur"
    },
    story: {
      zh: "1996 年中國遼寧四合屯農民李蔭方劈開火山湖灰頁岩，將一具小肉食恐龍正反兩面化石分別賣給北京與南京機構，引爆古生物界震撼。正式命名為「中華龍鳥（Sinosauropteryx）」的牠，背部清晰環繞一圈絲狀原始絨羽，後來藉黑素體分析更復原出薑黃白條紋尾巴，將「鳥類源自恐龍」釘成鐵案。",
      en: "Split across two slabs sold separately to Beijing and Nanjing in 1996, a small theropod unearthed by farmer Li Yinfang near Sihetun, Liaoning electrified paleontology. Named Sinosauropteryx, it became the first non-avian dinosaur bearing undeniable filamentous protofeathers—later shown to carry a ginger-and-white striped tail."
    },
    source: {
      zh: "1996 · 中國遼寧北票四合屯 · 李蔭方與季強、姬書安",
      en: "1996 · Sihetun, Liaoning, China · Li Yinfang; described by Ji Qiang & Ji Shu'an"
    },
    query: "Sinosauropteryx 1996 Li Yinfang Sihetun Liaoning first feathered dinosaur"
  },
  {
    id: "global-coral-bleaching-1998",
    year: "1998",
    tag: "earth",
    title: {
      zh: "一場破紀錄的聖嬰熱浪，首度讓全球跨大洋珊瑚礁同步「集體白化」",
      en: "The 1997–98 El Niño Triggered the First Documented Global Coral Bleaching"
    },
    story: {
      zh: "過去珊瑚白化多被視為單一海灣的偶發壓力，然而 1997–98 年超級聖嬰把熱帶表層水溫推高逾常態 1–2°C 數週後，從印度洋、大堡礁一路到加勒比海同時大片褪成蒼白骨骼。這場史上首見全球級白化事件損失了全球約六分之一珊瑚覆蓋面積，也讓海洋熱浪成為氣候危機的前線警鐘。",
      en: "Previously treated as isolated local events, coral bleaching turned planetary in 1998 when a record El Niño pushed tropical sea temperatures above normal for weeks. Reefs from the Indian Ocean to the Great Barrier Reef and Caribbean bleached simultaneously—destroying roughly a sixth of global coral cover and signaling accelerating ocean heat stress."
    },
    source: {
      zh: "1998 · 全球熱帶珊瑚礁 · 全球珊瑚礁監測網（GCRMN / Wilkinson 報告）",
      en: "1998 · Global tropical reefs · Global Coral Reef Monitoring Network (GCRMN)"
    },
    query: "1998 global coral bleaching event El Nino 16 percent GCRMN Wilkinson"
  },
  {
    id: "lake-vostok-subglacial-radar",
    year: "1996",
    tag: "earth",
    title: {
      zh: "衛星測高計掃過南極一片不合常理的死平冰原，揭開封凍百萬年的冰底大湖",
      en: "An Unusually Flat Antarctic Plain Hid a Giant Liquid Lake 4 km Down"
    },
    story: {
      zh: "歐洲 ERS-1 衛星雷達測高計在東南極東方站上方畫出一塊面積如安大略湖般奇平無波的高原，暗示冰下缺乏固體岩脊摩擦。1996 年卡普察與英國團隊結合震波與穿冰雷達確認，近四公里厚冰蓋正靜靜壓著一座長達 250 公里、與陽光空氣隔絕數百萬年的液態「東方湖」。",
      en: "Noticing a mysteriously pancake-flat ice plain around Antarctica's Vostok Station on ERS-1 satellite altimetry, scientists combined radar and seismic soundings in 1996 to confirm a massive liquid lake sealed nearly four kilometers down. Isolated from sunlight and air for millions of years, Lake Vostok reshaped searches for life on icy moons."
    },
    source: {
      zh: "1996 · 東南極東方湖 · 安德烈·卡普察與英國南極調查所《Nature》",
      en: "1996 · Lake Vostok, East Antarctica · Andrey Kapitsa et al., Nature"
    },
    query: "Lake Vostok 1996 Andrey Kapitsa ERS-1 subglacial lake Antarctica Nature"
  },
  {
    id: "bretz-missoula-megafloods",
    year: "1923",
    tag: "earth",
    title: {
      zh: "遭學界冷嘲「像搬聖經大洪水」四十年，航照波紋終於替布雷茨平反",
      en: "Aerial Giant Ripples Vindicated a Lone Geologist's Ice Age Megafloods"
    },
    story: {
      zh: "美國地質學家哈倫·布雷茨徒步走遍華盛頓州荒涼的「溝渠焦土帶」，在 1923 年大膽斷言如此巨型乾瀑布與玄武岩溝槽絕非細水慢磨，而是遠古洪水數日內衝刷成型。學界斥之為違背均一論的荒誕災變說長達數十年，直到帕迪指出冰塞湖遺址並由高空航照拍出巨型沙波漣漪，才遲來向他致敬。",
      en: "Hiking Washington's scarred Channeled Scablands, J Harlen Bretz argued in 1923 that immense dry cataracts and stripped basalt channels were carved rapidly by colossal Ice Age floods. Ridiculed for four decades as unscientific catastrophism, he was vindicated when Glacial Lake Missoula's shoreline and aerial giant ripple marks confirmed repeated megafloods."
    },
    source: {
      zh: "1923 · 美國華盛頓州溝渠焦土帶 · J·哈倫·布雷茨（1942 帕迪補足證據）",
      en: "1923 · Channeled Scablands, Washington · J Harlen Bretz (J. T. Pardee, 1942)"
    },
    query: "J Harlen Bretz 1923 Channeled Scablands Glacial Lake Missoula megafloods"
  },
  {
    id: "andrusov-black-sea-anoxia",
    year: "1890",
    tag: "earth",
    title: {
      zh: "從黑海深底撈上臭如腐蛋的死泥，確認全球最大的永久無氧海盆",
      en: "Rotten-Egg Mud Unveiled the World's Largest Permanently Anoxic Basin"
    },
    story: {
      zh: "1890–91 年俄國地質學家安德魯索夫隨考察船「黑海人號」拖網探測黑海深水，驚見約兩百公尺以下毫無多細胞生物，反而瀰漫刺鼻的硫化氫氣體。他率先推論硫化氫並非遠古毒海遺產，而是缺氧底水裡硫酸鹽還原菌分解有機屍骸所持續生產——讓黑海成為海洋化學與考古腐蝕停滯的經典實驗場。",
      en: "Dredging deep Black Sea basins aboard the Chernomorets in 1890–91, geologist Nikolai Andrusov pulled lifeless sediment reeking of hydrogen sulfide from below ~200 meters. He correctly proposed sulfur-reducing bacteria actively produce the gas by decomposing organic matter, defining Earth's largest permanently oxygen-free marine basin."
    },
    source: {
      zh: "1890 · 黑海深海考察（黑海人號） · 尼古拉·安德魯索夫",
      en: "1890 · Black Sea (Chernomorets expedition) · Nikolai Andrusov"
    },
    query: "Nikolai Andrusov 1890 Black Sea hydrogen sulfide anoxic Chernomorets"
  },
  {
    id: "hunga-tonga-mesosphere-plume",
    year: "2022",
    tag: "earth",
    title: {
      zh: "海底火山把水氣羽流炸進 57 公里中氣層，蘭姆氣壓波環繞全球好幾圈",
      en: "An Underwater Blast Punched a 57-km Plume Into the Mesosphere"
    },
    story: {
      zh: "2022 年 1 月 15 日東加王國洪加湯加海底火山爆發，日本向日葵八號等氣象衛星靠視差測出羽流衝破平流層直達 57 公里高的中氣層，創衛星時代最高火山柱紀錄。爆炸激發的蘭姆氣壓波以近音速繞行地球數周，連遠在大西洋與地中海的潮位站都被它牽動出「氣象海嘯」。",
      en: "On January 15, 2022, Tonga's underwater Hunga Tonga–Hunga Haʻapai volcano drove a vapor-rich plume 57 km upward into the mesosphere—the tallest ever measured in the satellite era. Atmospheric Lamb waves raced around the globe multiple times, coupling with distant oceans to trigger meteotsunamis as far away as the Caribbean and Mediterranean."
    },
    source: {
      zh: "2022 · 南太平洋東加王國 · Himawari-8 衛星與全球氣壓測網",
      en: "2022 · Hunga Tonga–Hunga Haʻapai, Tonga · Himawari-8 & global barographs"
    },
    query: "Hunga Tonga 2022 eruption 57 km plume mesosphere Lamb wave circles Earth"
  },
  {
    id: "tutankhamun-water-boy-step",
    year: "1922",
    tag: "history",
    title: {
      zh: "挑水男孩腳下清出的一級石階，掀開三千年法老密室",
      en: "A Stone Step Cleared for Water Jars Opened Tutankhamun’s Tomb"
    },
    story: {
      zh: "卡特團隊在帝王谷苦尋五年幾乎放棄，最後一季卻在工人棚屋下方踢到一級石階，通往幾乎未被盜掘的圖坦卡門陵墓。傳聞最先發現石階的，是一名為了穩放水壺而撥開沙土的埃及挑水男孩。",
      en: "After five fruitless seasons in the Valley of the Kings, Howard Carter’s crew uncovered a rock-cut step beneath ancient workers’ huts—traditionally credited to a local water boy clearing sand for his jars—leading to Tutankhamun’s nearly intact tomb."
    },
    source: {
      zh: "1922 · 埃及帝王谷 · Howard Carter 與 Hussein Abdel-Rassoul",
      en: "1922 · Valley of the Kings, Egypt · Howard Carter & Hussein Abdel-Rassoul"
    },
    query: "Howard Carter Tutankhamun tomb November 4 1922 water boy step"
  },
  {
    id: "machu-picchu-local-guide",
    year: "1911",
    tag: "history",
    title: {
      zh: "跟著當地男孩爬上雲霧山脊，看見被藤蔓遮蔽的印加石城",
      en: "A Local Boy Led Explorers to a Cloud-Hidden Inca Citadel"
    },
    story: {
      zh: "美國學者賓厄姆原本在秘魯尋找另一座失落都城，卻由當地農夫與十歲男孩引路登上陡坡，遇見約十五世紀興建的馬丘比丘。這座石城從未在當地人記憶中徹底消失，卻因此躍入世界考古視野。",
      en: "Searching Peru for a different Inca capital, Hiram Bingham was guided up a steep ridge by a local farmer and a young boy to Machu Picchu. Built around 1450 and never wholly forgotten locally, its terraced masonry stunned the wider world."
    },
    source: {
      zh: "1911 · 秘魯安第斯山脈 · Hiram Bingham、Melchor Arteaga 與 Pablito Álvarez",
      en: "1911 · Andes, Peru · Hiram Bingham, Melchor Arteaga & Pablito Álvarez"
    },
    query: "Hiram Bingham 1911 Machu Picchu Melchor Arteaga Pablito Alvarez"
  },
  {
    id: "sanxingdui-jade-and-bronzes",
    year: "1929",
    tag: "history",
    title: {
      zh: "修水溝與磚廠挖土，兩次喚醒長江上游的青銅面具文明",
      en: "An Irrigation Trench and a Brickyard Pit Awoke Sanxingdui"
    },
    story: {
      zh: "四川農民燕道誠疏通溝渠時挖出數百件玉石器，揭開三星堆序幕；五十七年後，當地磚廠取土再度撬開兩座商代祭祀坑，數公尺高的青銅神樹與縱目面具打破了中原單一起源的舊敘事。",
      en: "In 1929 a Sichuan farmer cleaning an irrigation ditch struck a hoard of jade; fifty-seven years later, brickyard workers opened two sacrificial pits packed with towering bronze trees and stylized masks, reshaping early Chinese history."
    },
    source: {
      zh: "1929 / 1986 · 四川廣漢三星堆 · 燕道誠與祭祀坑發掘隊",
      en: "1929 / 1986 · Guanghan, Sichuan · Yan Daocheng & Sanxingdui excavation"
    },
    query: "Sanxingdui 1929 Yan Daocheng 1986 sacrificial pits bronze masks"
  },
  {
    id: "mawangdui-air-raid-shelter",
    year: "1972",
    tag: "history",
    title: {
      zh: "挖防空洞遇到噴出的冷氣與火苗，開啟漢代帛書時光庫",
      en: "Digging an Air-Raid Shelter Hit a Sealed Han-Era Library"
    },
    story: {
      zh: "長沙醫院挖防空洞時鑽出可燃氣體，考古隊隨即揭開馬王堆漢墓。層層白膏泥與木炭隔絕氧氣兩千多年，不只保存辛追夫人遺體，更出土早於定本的《道德經》《周易》與天文醫學帛書。",
      en: "When hospital workers digging an air-raid shelter in Changsha hit flammable gas, archaeologists opened the Mawangdui tombs. Sealed in charcoal and white clay for 2,100 years, the burial preserved Lady Dai alongside rare silk manuscripts."
    },
    source: {
      zh: "1971–1973 · 湖南長沙 · 馬王堆一至三號漢墓",
      en: "1971–1973 · Changsha, Hunan · Mawangdui Han Tombs"
    },
    query: "Mawangdui 1972 air raid shelter flammable gas Lady Dai silk texts"
  },
  {
    id: "juyan-han-wooden-slips",
    year: "1930",
    tag: "history",
    title: {
      zh: "額濟納河畔荒漠的木片堆，保留兩千年前邊防軍的帳簿",
      en: "Desert Rubbish Heaps Held Daily Ledgers of Han Frontier Garrisons"
    },
    story: {
      zh: "中瑞西北科學考查團在乾燥的居延遺址翻出一萬餘枚漢簡，內容不是宏大史書，而是戍卒借錢、糧秣配給、烽火警報與私人書信，讓漢代邊塞制度第一次以逐日流水帳重現。",
      en: "A Sino-Swedish expedition recovered over 10,000 Han wooden slips from arid ruins along the Edsin Gol. Instead of royal chronicles, they preserved rations, beacon alerts, payroll loans, and personal letters from frontier watchtowers."
    },
    source: {
      zh: "1930 · 內蒙古額濟納旗 · Folke Bergman 與西北科學考查團",
      en: "1930 · Ejin Banner, Inner Mongolia · Folke Bergman & Sino-Swedish Expedition"
    },
    query: "Juyan Han wooden slips 1930 Folke Bergman Sino-Swedish Expedition"
  },
  {
    id: "marquis-yi-zeng-bells",
    year: "1978",
    tag: "history",
    title: {
      zh: "炸山擴廠露出戰國墓室，六十五件青銅鐘奏出失傳雙音階",
      en: "A Quarry Blast Uncovered 65 Bronze Bells Capable of Two Tones Each"
    },
    story: {
      zh: "湖北隨州部隊施工開山時意外暴露曾侯乙墓，沉睡兩千四百年的六十五件青銅編鐘重見天日。合瓦形鐘體敲擊正面與側面各發一音，涵蓋五個半八度與十二半音，改寫了世界早期樂律史。",
      en: "Construction blasting at Leigudun in Hubei exposed the 5th-century BCE tomb of Marquis Yi of Zeng. Its 65 bronze bells, each engineered to sound two distinct pitches when struck at the center or side, spanned five and a half octaves."
    },
    source: {
      zh: "1978 · 湖北隨州擂鼓墩 · 湖北省博物館典藏",
      en: "1978 · Leigudun, Suizhou, Hubei · Hubei Provincial Museum"
    },
    query: "Marquis Yi of Zeng 1978 bronze bells Leigudun two tones"
  },
  {
    id: "shuihudi-qin-law-slips",
    year: "1975",
    tag: "history",
    title: {
      zh: "修排水溝撬開基層官吏棺木，出土一部秦帝國法律手冊",
      en: "A Drainage Ditch Uncovered a Magistrate’s Copy of Qin Imperial Law"
    },
    story: {
      zh: "湖北雲夢農民興修溝渠時發現睡虎地秦墓，一位名叫「喜」的基層官吏將一千一百多枚律令竹簡隨葬。細至糧倉老鼠、牛馬瘦損與刑訊程序的條文，讓秦律不再只存在漢代史家的嚴酷評語裡。",
      en: "Farmers digging a drainage channel in Hubei unearthed the tomb of Xi, a minor Qin official buried with over 1,100 bamboo slips. Covering grain storage, livestock checks, and courtroom procedure, they revealed everyday Qin governance directly."
    },
    source: {
      zh: "1975 · 湖北雲夢睡虎地 · 睡虎地秦墓竹簡",
      en: "1975 · Shuihudi, Yunmeng, Hubei · Qin Bamboo Slips of Xi"
    },
    query: "Shuihudi Qin bamboo slips 1975 Yunmeng drainage ditch Xi law"
  },
  {
    id: "yinqueshan-twin-military-texts",
    year: "1972",
    tag: "history",
    title: {
      zh: "同一個漢墓掘出兩部兵法，終結千年「孫子是否一人」公案",
      en: "Two Strategy Texts in One Tomb Ended a Millennium-Old Debate"
    },
    story: {
      zh: "山東臨沂開挖基建時發現銀雀山漢墓，同時挖出《孫子兵法》與失傳逾千年的《孫臏兵法》竹簡。學界數百年的「孫武、孫臏實為同一人」疑雲，在兩冊並列面前迎刃而解。",
      en: "Excavations in Linyi, Shandong uncovered a Han tomb holding both Sun Tzu’s Art of War and the long-lost Sun Bin’s Art of War on bamboo slips, settling centuries of debate over whether the two strategists were the same author."
    },
    source: {
      zh: "1972 · 山東臨沂銀雀山 · 銀雀山漢墓竹簡",
      en: "1972 · Yinqueshan, Linyi, Shandong · Han Bamboo Slips"
    },
    query: "Yinqueshan Han slips 1972 Sun Tzu Sun Bin bamboo texts"
  },
  {
    id: "liangzhu-jade-city-discovery",
    year: "1936",
    tag: "history",
    title: {
      zh: "整理自家池塘黑陶時多看一眼，勾勒出五千年前的水利玉城",
      en: "Spotting Black Pottery at Home Revealed a 5,000-Year-Old Jade City"
    },
    story: {
      zh: "浙江年輕館員施昕更返鄉後，在乾涸池塘與田埂認出不尋常的黑陶碎片，進而發掘良渚遺址。數十年後考古確認這裡曾有龐大水壩與古城體系，將長江下游早期複雜社會推前至約五千年前。",
      en: "A young museum assistant named Shi Xingeng recognized unfamiliar black pottery shards near a dry pond in Zhejiang. Later excavations proved Liangzhu was a vast 5,000-year-old walled center powered by engineered dams and jade ritual craft."
    },
    source: {
      zh: "1936 · 浙江杭州餘杭 · 施昕更與良渚遺址",
      en: "1936 · Yuhang, Zhejiang · Shi Xingeng & Liangzhu Archaeological Site"
    },
    query: "Liangzhu 1936 Shi Xingeng black pottery jade dams UNESCO"
  },
  {
    id: "royal-cemetery-of-ur",
    year: "1922",
    tag: "history",
    title: {
      zh: "為了先練手而緩挖的墓區，卻出土蘇美文明最璀璨的琴與旗",
      en: "A Delayed Excavation Yielded the Royal Lyres and Standard of Ur"
    },
    story: {
      zh: "伍利在伊拉克南部初遇烏爾王陵金珠時，刻意延後四年先訓練工人發掘技術。待正式開啟約西元前兩千六百年的墓葬後，嵌貝《烏爾軍旗》與鑲金牛頭豎琴完整呈現了早期兩河文明的宮廷樣貌。",
      en: "After spotting gold beads at Ur in 1922, Leonard Woolley delayed excavation four years to train his crew properly. When opened, the c. 2600 BCE tombs preserved inlaid lyres and the Standard of Ur nearly intact."
    },
    source: {
      zh: "1922–1934 · 伊拉克南部烏爾 · Leonard Woolley",
      en: "1922–1934 · Ur, southern Iraq · Leonard Woolley"
    },
    query: "Leonard Woolley Royal Cemetery of Ur 1922 Standard of Ur lyre"
  },
  {
    id: "hisarlik-troy-calvert-schliemann",
    year: "1871",
    tag: "history",
    title: {
      zh: "把九座疊壓的古城剖開，讓荷馬史詩從神話回到地層",
      en: "Cutting Through Nine Stacked Cities Grounded Troy in Dirt"
    },
    story: {
      zh: "英國外交官卡爾弗特先判斷土耳其希薩爾勒克土丘即特洛伊故址，再由德國商人施里曼大舉開挖。粗暴的探溝雖切壞了部分較晚層位，卻證實地底真有跨越兩千年的九層青銅時代重鎮。",
      en: "Guided by Frank Calvert’s prior identification of the Hisarlik mound in western Turkey, Heinrich Schliemann dug deep trenches that damaged later layers yet proved nine successive fortified cities sat beneath the supposed myth of Troy."
    },
    source: {
      zh: "1865–1873 · 土耳其希薩爾勒克 · Frank Calvert 與 Heinrich Schliemann",
      en: "1865–1873 · Hisarlik, Turkey · Frank Calvert & Heinrich Schliemann"
    },
    query: "Hisarlik Troy Frank Calvert Heinrich Schliemann 1871 layers"
  },
  {
    id: "mycenae-grave-circle-a",
    year: "1876",
    tag: "history",
    title: {
      zh: "貼著獅子門內側垂直向下挖，重見黃金面具的邁錫尼時代",
      en: "Digging Inside the Lion Gate Unearthed Mycenae’s Golden Shaft Graves"
    },
    story: {
      zh: "依據古希臘遊記的簡短提示，發掘隊在邁錫尼城牆內挖掘豎穴墓圈 A，意外起出覆面金面具與青銅劍器。雖早於特洛伊戰爭傳說數百年，卻讓失落的青銅時代希臘王城重獲實證。",
      en: "Following a brief clue in the ancient traveler Pausanias, excavators sank shafts inside Mycenae’s Lion Gate and hit Grave Circle A, recovering gold death masks that predated the Trojan War era by centuries."
    },
    source: {
      zh: "1876 · 希臘邁錫尼 · 豎穴墓圈 A（Grave Circle A）",
      en: "1876 · Mycenae, Greece · Grave Circle A"
    },
    query: "Mycenae 1876 Grave Circle A Pausanias Mask of Agamemnon"
  },
  {
    id: "angkor-wat-mouhot-sketches",
    year: "1860",
    tag: "history",
    title: {
      zh: "追逐蝴蝶走進雨林寺牆，將高棉帝國石構帶回世界地圖",
      en: "A Naturalist’s Sketches Reintroduced Angkor Wat to Europe"
    },
    story: {
      zh: "法國博物學家穆奧赴柬埔寨採集昆蟲標本時，描繪了僧侶仍持續守護的吳哥窟石塔群。他的手記與素描在巴黎出版後轟動歐洲，揭開高棉帝國曾支撐龐大水利都會的歷史。",
      en: "While collecting insects in Cambodia, French naturalist Henri Mouhot sketched the vast 12th-century stone temple of Angkor Wat—still tended by local monks. His published drawings awakened Europe to the Khmer Empire’s urban scale."
    },
    source: {
      zh: "1860 · 柬埔寨暹粒 · Henri Mouhot 手記",
      en: "1860 · Siem Reap, Cambodia · Henri Mouhot"
    },
    query: "Henri Mouhot 1860 Angkor Wat naturalist sketches"
  },
  {
    id: "gobekli-tepe-cemetery-misread",
    year: "1994",
    tag: "history",
    title: {
      zh: "曾被誤當成中世紀公墓的土丘，竟早於金字塔六千五百年",
      en: "A Hill Dismissed as a Cemetery Predated the Pyramids by 6,500 Years"
    },
    story: {
      zh: "1963 年調查隊把哥貝克力石陣的石頭露頭誤判為普通中世紀墳場；直到施密特於 1994 年親眼看見 T 形巨柱浮雕，才確認這是約西元前九千五百年、早於定居農耕時代的紀念建築。",
      en: "Surveyors in 1963 dismissed fragments atop Göbekli Tepe as a medieval graveyard. When Klaus Schmidt inspected the hill in 1994, carved T-shaped limestone pillars proved hunter-gatherers erected monumental rings around 9500 BCE."
    },
    source: {
      zh: "1963 / 1994 · 土耳其東南安納托利亞 · Klaus Schmidt",
      en: "1963 / 1994 · Southeastern Anatolia, Turkey · Klaus Schmidt"
    },
    query: "Gobekli Tepe 1963 medieval cemetery 1994 Klaus Schmidt"
  },
  {
    id: "herculaneum-carbonized-papyri",
    year: "1752",
    tag: "history",
    title: {
      zh: "像烤焦木炭一樣差點丟棄的捲棒，藏著唯一的羅馬私人圖書館",
      en: "Charred Rods Mistaken for Charcoal Turned Out to Be a Roman Library"
    },
    story: {
      zh: "工人在赫庫蘭尼姆深井坑道挖掘波旁王宮古物時，起出約一千八百捲被火山灰高溫碳化的莎草紙，初期甚至被當成木炭焚毀。如今透過 X 光與 AI 虛擬展開，失傳兩千年的古希臘哲學文本正逐字復活。",
      en: "Tunnels beneath Herculaneum struck nearly 1,800 papyrus scrolls carbonized by Vesuvius—initially mistaken for charcoal and discarded. Modern X-ray tomography and AI ink detection are now reading the surviving Roman library without unrolling it."
    },
    source: {
      zh: "1752 · 義大利赫庫蘭尼姆紙莎草別墅 · Karl Weber 發掘",
      en: "1752 · Villa of the Papyri, Herculaneum · Karl Weber"
    },
    query: "Villa of the Papyri Herculaneum 1752 carbonized scrolls Karl Weber"
  },
  {
    id: "nag-hammadi-jar-codices",
    year: "1945",
    tag: "history",
    title: {
      zh: "砸開尋肥時掘到的封口紅陶罐，倒出十三冊被禁抄的早年福音",
      en: "A Sealed Clay Jar Dug for Fertilizer Held Thirteen Suppressed Books"
    },
    story: {
      zh: "上埃及農民穆罕默德・阿里挖取肥沃鳥糞土時敲開一只密封陶罐，裡頭藏著十三本皮革裝訂的科普特語紙草抄本。這些西元四世紀藏匿的典籍，完整保存了早年諾斯底派等多元基督教文獻。",
      en: "Digging for fertilizer soil near Nag Hammadi, an Egyptian farmer smashed open a sealed jar holding thirteen leather-bound codices. Hidden in the 4th century CE, they preserved long-suppressed early Christian and Gnostic texts."
    },
    source: {
      zh: "1945 · 埃及納格瑪第 · Muhammad Ali al-Samman",
      en: "1945 · Nag Hammadi, Egypt · Muhammad Ali al-Samman"
    },
    query: "Nag Hammadi library December 1945 jar codices Muhammad Ali al-Samman"
  },
  {
    id: "lanse-aux-meadows-viking-turf",
    year: "1960",
    tag: "history",
    title: {
      zh: "聽漁民指著海灣的草皮土墩，坐實維京人早五百年抵美洲",
      en: "Local Grass Mounds Proved Norse Sailors Reached America First"
    },
    story: {
      zh: "挪威探險家英斯塔夫婦走訪紐芬蘭北端漁村，由居民帶往幾處不起眼的長滿青草土埂。發掘出的鍛鐵爐渣與青銅別針，為北歐維京人約西元一千年跨越大西洋登陸北美留下唯一確鑿遺址。",
      en: "Guided by a Newfoundland fisherman to grassy mounds called the old Indian camp, Helge and Anne Stine Ingstad uncovered turf halls, iron slag, and a bronze pin—confirming a Norse outpost in North America around 1000 CE."
    },
    source: {
      zh: "1960 · 加拿大紐芬蘭蘭塞奧茲牧草地 · Helge 與 Anne Stine Ingstad",
      en: "1960 · L’Anse aux Meadows, Newfoundland · Helge & Anne Stine Ingstad"
    },
    query: "L'Anse aux Meadows 1960 Helge Ingstad Anne Stine Norse iron slag"
  },
  {
    id: "amarna-letters-clay-diplomacy",
    year: "1887",
    tag: "history",
    title: {
      zh: "農婦挖出的三百餘塊泥板，竟是法老與鄰國的國際外交信箱",
      en: "Peasant Clay Finds Turned Out to Be the Pharaoh’s Foreign Inbox"
    },
    story: {
      zh: "埃及阿瑪爾納一名村婦在古都廢墟發現寫滿楔形文字的泥板，學者起初以為是贗品。隨後證實這批西元前十四世紀阿卡德語外交書信，記錄了埃及與巴比倫、赫梯國王間的聯姻、求金與邊境危機。",
      en: "Initially dismissed as forgeries by scholars, over 300 cuneiform tablets dug up by a villager at Tell el-Amarna proved to be 14th-century BCE diplomatic correspondence linking Egypt with Babylon, Assyria, and the Hittites."
    },
    source: {
      zh: "1887 · 埃及阿瑪爾納 · 阿瑪爾納泥板（Amarna Letters）",
      en: "1887 · Tell el-Amarna, Egypt · Amarna Letters"
    },
    query: "Amarna letters 1887 Akkadian cuneiform tablets Egypt diplomacy"
  },
  {
    id: "novgorod-birch-bark-letters",
    year: "1951",
    tag: "history",
    title: {
      zh: "潮濕泥炭保留下來的樺樹皮，寫滿中世紀俄國人的買菜與情書",
      en: "Waterlogged Mud Preserved Medieval Grocery Lists and Love Notes"
    },
    story: {
      zh: "蘇聯考古隊在諾夫哥羅德缺氧濕土中拾起刻有西里爾字母的樺樹皮捲，迄今已出土逾千件。內容從討債單、木工學徒作業到小孩翁菲姆的塗鴉信件，證明中世紀日常識字率遠高於後世想像。",
      en: "Excavators in Novgorod’s oxygen-free mud pulled out a rolled sheet of inscribed birch bark in 1951—the first of over 1,100 finds featuring debts, legal pleas, love notes, and a schoolboy’s doodles, revealing broad medieval literacy."
    },
    source: {
      zh: "1951 · 俄羅斯大諾夫哥羅德 · Nina Akulova 與 Artemiy Artsikhovsky",
      en: "1951 · Veliky Novgorod, Russia · Nina Akulova & Artemiy Artsikhovsky"
    },
    query: "Novgorod birch bark manuscripts 1951 Nina Akulova Onfim"
  },
  {
    id: "cairo-geniza-storeroom",
    year: "1896",
    tag: "history",
    title: {
      zh: "「不能隨意丟棄神名」的傳統，替地中海存下四十萬張日常紙片",
      en: "A Rule Against Discarding God’s Name Saved 400,000 Everyday Papers"
    },
    story: {
      zh: "蘇格蘭雙胞胎姊妹向劍橋學者謝克特出示從開羅買來的希伯來文殘頁，追查後打開猶太會堂塵封千年的儲藏室。因宗教習俗禁止焚毀帶神名紙張，連帶保存了印度洋商船合約、婚姻書與藥方。",
      en: "When Scottish twin sisters showed Solomon Schechter fragments bought in Cairo, he traced them to a synagogue storeroom packed since the 9th century. Reluctance to discard texts bearing God’s name preserved contracts, letters, and trade logs."
    },
    source: {
      zh: "1896 · 埃及開羅班以斯拉會堂 · Agnes Smith Lewis、Margaret Gibson 與 Solomon Schechter",
      en: "1896 · Ben Ezra Synagogue, Cairo · Lewis, Gibson & Solomon Schechter"
    },
    query: "Cairo Geniza 1896 Solomon Schechter Agnes Smith Lewis Margaret Gibson"
  },
  {
    id: "mohenjo-daro-indus-seals",
    year: "1922",
    tag: "history",
    title: {
      zh: "以為在發掘佛塔遺址，卻挖出擁有排水下水道的青銅大城",
      en: "Excavating a Stupa Mound Revealed the Indus Valley’s Sewer Cities"
    },
    story: {
      zh: "印度考古官班納吉在信德省「死者之丘」本想調查貴霜時期佛塔，卻在地層深處拾獲刻有陌生符號的凍石印章。這場意外揭開了與兩河、埃及並立的印度河谷文明，其磚砌暗渠與統一度量衡領先當代。",
      en: "Investigating a Buddhist stupa mound in Sindh, R. D. Banerji found carved steatite seals buried far below. They unlocked the Bronze Age Indus Valley civilization, famous for standardized bricks, weights, and covered street drains."
    },
    source: {
      zh: "1922 · 巴基斯坦信德省摩亨佐-達羅 · R. D. Banerji",
      en: "1922 · Mohenjo-daro, Sindh · R. D. Banerji"
    },
    query: "Mohenjo-daro 1922 R. D. Banerji Indus Valley seals discovery"
  },
  {
    id: "uluburun-sponge-diver-wreck",
    year: "1982",
    tag: "history",
    title: {
      zh: "採海綿潛水員遇見「形狀怪異的金屬餅」，撈出青銅全球化證據",
      en: "A Sponge Diver’s Odd Metal Biscuits Revealed Bronze Age Global Trade"
    },
    story: {
      zh: "土耳其海綿潛水員在四十五公尺深海看見長著「耳朵」的奇怪餅狀物，實為十噸重的賽普勒斯銅錠。這艘西元前約一千三百年的烏魯布倫沉船，同時載有阿富汗錫料、波羅的海琥珀與埃及金戒。",
      en: "Off southern Turkey, sponge diver Mehmed Çakir spotted odd metal biscuits with ears at 45 meters depth. They were ten tons of copper ingots aboard the c. 1300 BCE Uluburun wreck alongside tin, Baltic amber, ivory, and Egyptian glass."
    },
    source: {
      zh: "1982 · 土耳其卡什海域 · Mehmed Çakir 與水下考古研究所",
      en: "1982 · Off Kaş, Turkey · Mehmed Çakir & Institute of Nautical Archaeology"
    },
    query: "Uluburun shipwreck 1982 Mehmed Cakir copper ingots Bronze Age"
  },
  {
    id: "vasa-warship-baltic-mud",
    year: "1961",
    tag: "history",
    title: {
      zh: "首航二十分鐘就翻沉的旗艦，三百年後奇蹟般完整出水",
      en: "A Warship That Sank on Minute Twenty Surfaced Nearly Intact"
    },
    story: {
      zh: "瑞典戰艦瓦薩號於 1628 年因船體過高重心不穩而在港口當眾傾覆。多虧波羅的海低鹽冷水阻止蛀船蟲啃蝕，1961 年打撈起航時仍保留逾九成八原始木構，成為獨一無二的十七世紀海事時間膠囊。",
      en: "Too top-heavy to sail, Sweden’s ornate warship Vasa capsized twenty minutes into its 1628 maiden voyage. Cold, low-salinity Baltic water kept wood-boring shipworms out, letting salvagers raise it in 1961 with over 98% of its original wood."
    },
    source: {
      zh: "1628 / 1961 · 瑞典斯德哥爾摩港 · 瓦薩沉船博物館",
      en: "1628 / 1961 · Stockholm Harbor, Sweden · Vasa Museum"
    },
    query: "Vasa warship 1628 sinking 1961 salvage Baltic salinity"
  },
  {
    id: "oseberg-viking-burial-mound",
    year: "1903",
    tag: "history",
    title: {
      zh: "農夫想把自家土丘剷平種田，挖出雕工華麗的維京女王座艦",
      en: "A Farmer Clearing a Mound Found a Carved Viking Queen’s Ship"
    },
    story: {
      zh: "挪威農夫羅姆挖開農地邊的土堆時踢到厚重橡木船板，立刻停工通報克里斯蒂安尼亞大學。厚實藍黏土封存了西元 834 年下葬的奧塞貝格號維京長船與兩具女性遺骸，顛覆維京人只靠劫掠的粗獷印象。",
      en: "Norwegian farmer Oskar Rom struck carved oak timbers inside a burial mound on his land in 1903. Blue clay had sealed the 834 CE Oseberg Viking ship—bearing two high-status women and intricate woodcarvings—against centuries of decay."
    },
    source: {
      zh: "1903 · 挪威西福爾奧塞貝格 · Oskar Rom 與 Gabriel Gustafson",
      en: "1903 · Oseberg, Vestfold, Norway · Oskar Rom & Gabriel Gustafson"
    },
    query: "Oseberg Viking ship 1903 Oskar Rom blue clay burial 834"
  },
  {
    id: "sutton-hoo-basil-brown",
    year: "1939",
    tag: "history",
    title: {
      zh: "鄉間莊園主人請來自學考古工，挖出改變「黑暗時代」的鐵盔",
      en: "A Self-Taught Excavator Uncovered England’s Lost Anglo-Saxon Crown"
    },
    story: {
      zh: "地主普瑞蒂出資請自學考古的巴茲爾・布朗勘查自家土丘，雖在酸性沙土中木板早已腐爛，卻留下清晰的二十七公尺長船壓痕與薩頓胡黃金頭盔、拜占庭銀盤，證明七世紀英格蘭絕非孤立蠻荒。",
      en: "Hired by landowner Edith Pretty, self-taught archaeologist Basil Brown excavated acidic Suffolk soil that had dissolved wood but kept the ghost impression of a 27-meter ship alongside a gilded helmet and Byzantine silver from the 7th century."
    },
    source: {
      zh: "1939 · 英國薩福克郡薩頓胡 · Edith Pretty 與 Basil Brown",
      en: "1939 · Sutton Hoo, Suffolk, England · Edith Pretty & Basil Brown"
    },
    query: "Sutton Hoo 1939 Basil Brown Edith Pretty ship burial helmet"
  },
  {
    id: "altamira-cave-daughter-bulls",
    year: "1879",
    tag: "history",
    title: {
      zh: "大人低頭撿石具時，八歲女兒抬頭大喊「爸爸，看那些公牛！」",
      en: "An Eight-Year-Old Looked Up and Spotted Paleolithic Bulls"
    },
    story: {
      zh: "西班牙業餘考古者索圖奧拉在阿爾塔米拉洞穴埋頭尋找地上石器，身旁八歲女兒瑪麗亞卻先抬起頭，指著彩繪野牛驚呼。學界起初指控那是現代贗品，足足二十多年後才向史前藝術的真實低頭致歉。",
      en: "While Marcelino Sanz de Sautuola scanned the cave floor for stone tools, his eight-year-old daughter María looked up and cried 'Bulls!' Experts initially dismissed Altamira’s vivid Ice Age bison as modern fakes before retracting two decades later."
    },
    source: {
      zh: "1879 · 西班牙坎塔布里亞 · María 與 Marcelino Sanz de Sautuola",
      en: "1879 · Altamira Cave, Spain · María & Marcelino Sanz de Sautuola"
    },
    query: "Altamira cave 1879 Maria Sanz de Sautuola bison discovery"
  },
  {
    id: "chauvet-cave-cold-draft",
    year: "1994",
    tag: "history",
    title: {
      zh: "山壁縫隙吹出的一縷冷風，藏著三萬六千年前的動態獅群壁畫",
      en: "A Cold Draft From a Cliff Crack Hid 36,000-Year-Old Art"
    },
    story: {
      zh: "三名法國洞穴探險者在阿爾代什河谷感覺石隙傳來涼風，搬開落石擠進垂直裂縫，映入眼簾的是因岩崩封印逾兩萬年的肖維岩洞。畫中奔跑的獅子與犀牛使用明暗陰影與動態重疊，大幅推前藝術成熟年代。",
      en: "Feeling cool air seeping through limestone rubble in France’s Ardèche gorge, three speleologists squeezed into a chamber sealed by rockfall over 20,000 years ago. Chauvet’s shaded lions and rhinos pushed sophisticated cave art back to 36,000 years."
    },
    source: {
      zh: "1994 · 法國阿爾代什省 · Jean-Marie Chauvet、Éliette Brunel 與 Christian Hillaire",
      en: "1994 · Ardèche, France · Jean-Marie Chauvet, Éliette Brunel & Christian Hillaire"
    },
    query: "Chauvet Cave December 1994 cold draft Brunel Hillaire"
  },
  {
    id: "otzi-iceman-glacier-thaw",
    year: "1991",
    tag: "history",
    title: {
      zh: "兩名登山客偏離步道避雪，遇見五千三百年前帶著銅斧的冰人",
      en: "Off-Trail Hikers Found a 5,300-Year-Old Copper-Age Traveler"
    },
    story: {
      zh: "德國夫妻健行者西蒙在奧茨塔爾阿爾卑斯融冰中看見半露身體，最初警方以為只是近代遇難山友。經碳十四測定，他竟是約西元前三千三百年遭箭射中的冰人奧茨，連胃裡最後一餐與箭袋都完整留存。",
      en: "German hikers Erika and Helmut Simon spotted a thawing torso in the Ötztal Alps that police first treated as a recent mountaineering accident. Radiocarbon dating proved Ötzi lived around 3300 BCE, complete with a copper axe and arrowheads."
    },
    source: {
      zh: "1991 · 奧地利與義大利邊界阿爾卑斯 · Erika 與 Helmut Simon",
      en: "1991 · Ötztal Alps, Austria–Italy border · Erika & Helmut Simon"
    },
    query: "Otzi the Iceman 1991 Erika Helmut Simon glacier discovery"
  },
  {
    id: "denisova-cave-pinkie-dna",
    year: "2010",
    tag: "history",
    title: {
      zh: "西伯利亞洞穴裡的一節小指骨，寫下人類家族失落的新分支",
      en: "One Siberian Pinkie Bone Revealed a Previously Unknown Human Lineage"
    },
    story: {
      zh: "考古學家在阿爾泰山丹尼索瓦洞拾獲微小的幼女小指末節骨片，最初毫不起眼。直到低溫保存的古 DNA 成功定序，才驚覺這群「丹尼索瓦人」既非智人也非尼安德塔人，並曾與現代人祖先通婚。",
      en: "A tiny fragment of a girl’s finger bone dug from Siberia’s Denisova Cave looked unremarkable until ancient DNA sequencing revealed an unknown hominin branch—the Denisovans—whose genes still live on in modern Oceanian and Asian populations."
    },
    source: {
      zh: "2008 / 2010 · 俄羅斯阿爾泰山丹尼索瓦洞 · Svante Pääbo 團隊",
      en: "2008 / 2010 · Denisova Cave, Siberia · Svante Pääbo team"
    },
    query: "Denisova Cave 2010 pinkie finger bone Svante Paabo DNA"
  },
  {
    id: "laetoli-ash-footprints",
    year: "1976",
    tag: "history",
    title: {
      zh: "一場拿大象糞便互相丟擲的遊戲，讓科學家趴地看見百萬年前腳印",
      en: "A Playful Dung Fight Led Researchers Down to 3.6-Million-Year-Old Footprints"
    },
    story: {
      zh: "在坦尚尼亞萊托利進行考察的學者嬉鬧躲避乾象糞時跌坐在地，意外注意到火山灰硬化層裡有清晰動物足印。兩年後瑪麗・利基團隊在同一地層發現兩行直立步行的早期人族腳印，封存了三百六十萬年。",
      en: "Dodging dried elephant dung during a lighthearted camp break in Tanzania, researcher Andrew Hill stumbled and noticed animal tracks locked in volcanic tuff. By 1978, Mary Leakey’s team uncovered 3.6-million-year-old bipedal hominin footprints in the same ash."
    },
    source: {
      zh: "1976–1978 · 坦尚尼亞萊托利 · Andrew Hill 與 Mary Leakey 團隊",
      en: "1976–1978 · Laetoli, Tanzania · Andrew Hill & Mary Leakey team"
    },
    query: "Laetoli footprints 1976 Andrew Hill elephant dung Mary Leakey"
  },
  {
    id: "derinkuyu-basement-wall",
    year: "1963",
    tag: "history",
    title: {
      zh: "整修地下室敲破一堵牆，推開能容納兩萬人的深層地下古城",
      en: "Knocking Down a Basement Wall Exposed a Subterranean City for 20,000"
    },
    story: {
      zh: "土耳其卡帕多奇亞一位屋主在裝修地下室時敲破松軟凝灰岩牆面，背後竟是一條通往未知深處的神秘廊道。清理後顯露深度約八十五公尺的德林庫尤地下城，連通通風井、牲畜欄、酒窖與滾石防盜門。",
      en: "A homeowner in Cappadocia remodeling his basement knocked through a soft volcanic wall and found a dark chamber behind it. Excavations revealed Derinkuyu—an 85-meter-deep multi-level underground refuge with ventilation shafts, stables, and rolling stone doors."
    },
    source: {
      zh: "1963 · 土耳其內夫謝希爾 · 德林庫尤地下城（Derinkuyu）",
      en: "1963 · Nevşehir, Turkey · Derinkuyu Underground City"
    },
    query: "Derinkuyu underground city 1963 renovation basement wall Turkey"
  },
  {
    id: "khufu-solar-boat-pit",
    year: "1954",
    tag: "history",
    title: {
      zh: "清掃大金字塔南側碎石時聞到雪松木香，喚醒四千五百年前木船",
      en: "Cedar Scent Under Pyramid Rubble Revealed a 4,500-Year-Old Ship"
    },
    story: {
      zh: "埃及建築師馬拉克清理古夫金字塔南側沙礫時發現四十一塊巨型封蓋石板，鑿開縫隙竟撲鼻湧出黎巴嫩雪松香氣。坑內整齊疊放著一千二百二十四片拆解船板，歷經十四年才拼成四十三公尺長的太陽船。",
      en: "Clearing debris south of the Great Pyramid, Egyptian architect Kamal el-Mallakh exposed 41 massive limestone sealing blocks; opening one released the scent of cedar. Inside lay 1,224 disassembled planks of Pharaoh Khufu’s 43-meter solar boat."
    },
    source: {
      zh: "1954 · 埃及吉薩大金字塔 · Kamal el-Mallakh",
      en: "1954 · Great Pyramid of Giza, Egypt · Kamal el-Mallakh"
    },
    query: "Khufu solar boat 1954 Kamal el-Mallakh cedar planks 1224"
  },
  {
    id: "tollund-man-peat-mystery",
    year: "1950",
    tag: "history",
    title: {
      zh: "採泥炭兄弟以為撞見命案急忙報警，死者卻早在兩千四百年前離世",
      en: "A Fresh-Looking Murder Victim Was Actually 2,400 Years Old"
    },
    story: {
      zh: "丹麥一對兄弟挖掘泥炭時看見面容安詳、鬍渣清晰的男子屍體，急忙向警方報案疑似失蹤少年。無氧強酸沼澤將皮膚與五官完美鞣製，經鑑定「圖倫人」其實葬於西元前四世紀鐵器時代。",
      en: "Peat cutters in Denmark summoned police in 1950 after finding a serene man with stubble still visible on his chin. Oxygen-poor acidic bog water had tanned him so well that only testing revealed the Tollund Man lived in the 4th century BCE."
    },
    source: {
      zh: "1950 · 丹麥日德蘭半島 · 圖倫人（Tollund Man）",
      en: "1950 · Jutland, Denmark · Tollund Man"
    },
    query: "Tollund Man 1950 peat cutters police Iron Age bog body"
  },
  {
    id: "monte-verde-peat-bog",
    year: "1975",
    tag: "history",
    title: {
      zh: "牛車壓塌的泥炭溪岸，將人類抵達美洲的時間往前推進數千年",
      en: "A Creek Bank Cut by an Ox Cart Pushed Back Human Arrival in the Americas"
    },
    story: {
      zh: "智利南部伐木牛車拓寬小徑時劃破溪岸泥炭，露出象骨與繩結木樁。狄勒黑團隊發掘出的帳棚遺存與海草藥草距今約一萬四千五百年，動搖了「克洛維斯文化最早抵達美洲」的數十年鐵律。",
      en: "When an ox cart widened a logging track in southern Chile, eroding creek peat exposed wooden stakes and mastodon bones. Dating to roughly 14,500 years ago, Monte Verde overturned the decades-old 'Clovis-first' consensus for settling the Americas."
    },
    source: {
      zh: "1975–1977 · 智利蒙特韋爾德 · Tom Dillehay",
      en: "1975–1977 · Monte Verde, Chile · Tom Dillehay"
    },
    query: "Monte Verde Chile Tom Dillehay 1975 1977 14500 Clovis first"
  },
  {
    id: "jiangjun-no-1-penghu-wreck",
    year: "1995",
    tag: "history",
    title: {
      zh: "韋恩颱風掃開的海底砂層，促成臺灣首次水下考古「將軍一號」",
      en: "A Typhoon-Scoured Seabed Sparked Taiwan’s First Underwater Excavation"
    },
    story: {
      zh: "1987 年颱風後，澎湖潛水漁民黃加進在將軍嶼海域遇見成片清代青花瓷與船板並熱心通報。1995 年國立歷史博物館展開臺灣首次學術性水下考古，確認這艘載運乾隆通寶與建材的福州杉貨船並採現地保存。",
      en: "After Typhoon Wayne swept seabed sand off Penghu’s Jiangjunyu in 1987, diver Huang Jiajin reported porcelain shards and timber. Official excavation began in 1995—Taiwan’s first underwater archaeology project—documenting a mid-Qing cargo junk kept in situ."
    },
    source: {
      zh: "1987 / 1995 · 臺灣澎湖將軍嶼海域 · 黃加進與國立歷史博物館",
      en: "1987 / 1995 · Penghu, Taiwan · Huang Jiajin & National Museum of History"
    },
    query: "Jiangjun No 1 Penghu shipwreck 1995 Taiwan underwater archaeology"
  },
  {
    id: "shihsanhang-compass-anomaly",
    year: "1957",
    tag: "history",
    title: {
      zh: "空軍飛行員在淡水河口羅盤亂跳，追查出臺灣唯一史前煉鐵遺址",
      en: "A Twitching Aircraft Compass Led to Taiwan’s Prehistoric Iron Smelters"
    },
    story: {
      zh: "1955 年空軍少校潘克永飛越觀音山與八里上空時機上羅盤異常偏轉，原懷疑地下埋有大鐵礦；兩年後他偕同臺大地質學者林朝棨實勘，卻拾起滿地史前煉鐵爐渣，揭開十三行金屬器文化。",
      en: "When pilot Pan Keyong’s compass swung erratically over Bali near Taipei in 1955, he suspected hidden iron ore. A 1957 field check with geologist Lin Chao-chi identified prehistoric iron slag instead, revealing the Shihsanhang iron-working culture."
    },
    source: {
      zh: "1955 / 1957 · 臺灣新北八里 · 潘克永與林朝棨",
      en: "1955 / 1957 · Bali, New Taipei, Taiwan · Pan Keyong & Lin Chao-chi"
    },
    query: "Shihsanhang site 1955 1957 compass anomaly Lin Chao-chi Taiwan iron slag"
  },
  {
    id: "linear-b-ventris-kober",
    year: "1952",
    tag: "history",
    title: {
      zh: "建築師借用女學者打造的字母格網，破譯出失落五百年的古希臘語",
      en: "An Architect Used a Classicist’s Grids to Crack Linear B"
    },
    story: {
      zh: "語言學者科伯生前透過詞尾變化建立精密格網，證明線性文字 B 具備屈折語法。英國建築師文特里斯在此基礎上大膽假設它寫的是希臘語而非未知語言，1952 年一舉解開邁錫尼宮廷泥板帳冊。",
      en: "Building on Alice Kober’s painstaking inflection grids, British architect Michael Ventris dropped his own assumption that Linear B encoded an unknown tongue and tested Greek. In 1952 the Mycenaean palace tablets suddenly started reading aloud."
    },
    source: {
      zh: "1952 · 英國與希臘克里特 · Alice Kober 與 Michael Ventris",
      en: "1952 · Britain & Crete · Alice Kober & Michael Ventris"
    },
    query: "Michael Ventris Alice Kober 1952 Linear B decipherment Greek"
  },
  {
    id: "behistun-inscription-rawlinson",
    year: "1835",
    tag: "history",
    title: {
      zh: "懸掛百公尺峭壁拓印三語銘文，替楔形文字打開總鎖匙",
      en: "Dangling Off a Persian Cliff Unlocked Mesopotamian Cuneiform"
    },
    story: {
      zh: "英國軍官羅林森繫繩垂降伊朗貝希斯敦百公尺絕壁，冒險抄下大流士一世刻於西元前約五百二十年的波斯、埃蘭與阿卡德三語銘文。憑這份「楔形文字界的羅塞塔石碑」，兩河文明三千年史料重獲聲音。",
      en: "Suspended by ropes on a sheer Iranian cliff, Henry Rawlinson copied Darius I’s trilingual c. 520 BCE edict in Old Persian, Elamite, and Akkadian. His daring transcriptions served as the master key to unlocking Mesopotamian cuneiform."
    },
    source: {
      zh: "1835–1847 · 伊朗貝希斯敦峭壁 · Henry Rawlinson",
      en: "1835–1847 · Behistun, Iran · Henry Rawlinson"
    },
    query: "Henry Rawlinson 1835 Behistun Inscription cuneiform decipherment"
  },
  {
    id: "hittite-bread-water-clue",
    year: "1915",
    tag: "history",
    title: {
      zh: "泥板上的「吃麵包、喝水」，洩露赫梯帝國其實說印歐語",
      en: "“Eat Bread and Drink Water” Revealed Hittite Was Indo-European"
    },
    story: {
      zh: "捷克學者赫羅茲尼研讀土耳其出土的赫梯楔形泥板時，發現一句混著蘇美表意字「NINDA（麵包）」與陌生拼字「wātar（水）」。這個直覺讓他確認「wātar」正是英語 water 的親戚，破譯了失傳千年的赫梯語。",
      en: "Scanning a cuneiform tablet from Hattusa, Bedřich Hrozný recognized the Sumerogram for 'bread' next to the spelled word 'wātar' and 'ekutteni' ('drink'). Identifying Hittite as Indo-European unlocked the records of a major Bronze Age empire."
    },
    source: {
      zh: "1915 · 捷克布拉格 / 土耳其哈圖沙 · Bedřich Hrozný",
      en: "1915 · Prague / Hattusa, Turkey · Bedřich Hrozný"
    },
    query: "Bedrich Hrozny 1915 Hittite decipherment watar bread water"
  },
  {
    id: "ugaritic-cuneiform-alphabet",
    year: "1929",
    tag: "history",
    title: {
      zh: "只出現三十個楔形符號，數學家猜出它是世上最古字母表之一",
      en: "Only Thirty Wedge Signs Signaled an Early Alphabet in Clay"
    },
    story: {
      zh: "敘利亞拉斯夏姆拉出土的新楔形泥板看似兩河繁複文字，卻僅有約三十種符號。德國學者鮑爾與法國學者多姆據此判斷這不是數百字的音節文，而是腓尼基語系字母表，僅數月便破譯出烏加里特語。",
      en: "When excavators at Ras Shamra in Syria found tablets using only about 30 distinct wedge-shaped signs, Hans Bauer and Édouard Dhorme realized it had to be an alphabet—not a vast syllabary—and cracked Ugaritic within months."
    },
    source: {
      zh: "1929–1930 · 敘利亞烏加里特（Ras Shamra） · Hans Bauer 與 Édouard Dhorme",
      en: "1929–1930 · Ugarit (Ras Shamra), Syria · Hans Bauer & Édouard Dhorme"
    },
    query: "Ugaritic alphabet 1929 Ras Shamra Hans Bauer Edouard Dhorme"
  },
  {
    id: "maya-glyphs-knorozov-phonetics",
    year: "1952",
    tag: "history",
    title: {
      zh: "困守列寧格勒沒見過遺址的學者，憑舊手稿證明瑪雅字能拼音",
      en: "An Isolated Scholar Proved Maya Glyphs Encode Spoken Syllables"
    },
    story: {
      zh: "蘇聯學者克諾羅佐夫從未踏足中美洲，只憑十六世紀西班牙修士留下的錯誤「字母對照表」比對瑪雅抄本，力排眾議證明瑪雅文字兼有表意與音節拼音，為讀懂中美洲王朝史推開大門。",
      en: "Working in Leningrad without ever visiting a Maya ruin, Yuri Knorozov reinterpreted a 16th-century bishop’s flawed alphabet table to prove Maya glyphs were phonetic syllables combined with logograms—eventually letting scholars read carved histories aloud."
    },
    source: {
      zh: "1952 · 蘇聯列寧格勒 · Yuri Knorozov 與 Diego de Landa 紀錄",
      en: "1952 · Leningrad, USSR · Yuri Knorozov & Diego de Landa’s notes"
    },
    query: "Yuri Knorozov 1952 Maya glyphs phonetic syllabary Diego de Landa"
  },
  {
    id: "proto-sinaitic-turquoise-miners",
    year: "c. 1800 BCE",
    tag: "history",
    title: {
      zh: "西奈綠松石礦工借用埃及象形畫，簡化出字母表的共同祖先",
      en: "Turquoise Miners Borrowed Hieroglyphs to Spark the Alphabet"
    },
    story: {
      zh: "在西奈半島與埃及礦道刻字的閃米特語礦工不必學數百個複雜象形符號，只挑「牛頭（aleph）」「房屋（bet）」等圖案取其母語字首音，無意間發明人類史上多數字母系統的共同原型。",
      en: "Semitic-speaking miners scratching notes in Sinai turquoise mines repurposed a handful of Egyptian hieroglyphs—taking only each symbol’s first sound in their own tongue, like 'ox' (aleph) and 'house' (bet)—birthing the ancestor of modern alphabets."
    },
    source: {
      zh: "約西元前 1800 年 · 埃及西奈與瓦迪埃爾霍爾 · 原始西奈文字",
      en: "c. 1800 BCE · Sinai & Wadi el-Hol, Egypt · Proto-Sinaitic script"
    },
    query: "Proto-Sinaitic script 1800 BCE Serabit el-Khadim turquoise miners alphabet"
  },
  {
    id: "sumerian-cuneiform-grain-tokens",
    year: "c. 3200 BCE",
    tag: "history",
    title: {
      zh: "原本用來防作弊的大麥泥球籌碼，慢慢演變成人類最早文字",
      en: "Tamper-Proof Clay Accounting Tokens Evolved Into Writing"
    },
    story: {
      zh: "蘇美城市早年把代表羊隻或大麥的小泥籌封進空心泥球寄送以防半路調包，後來為了不必打破泥球看數量，便先在泥球外表按印籌碼形狀，最終丟掉籌碼只留印痕，開啟楔形文字書寫史。",
      en: "To prevent embezzlement, Sumerian clerks sealed clay grain and sheep tokens inside hollow clay envelopes. Soon they pressed each token onto the wet outside as a label—and eventually skipped the tokens altogether, inventing written accounting."
    },
    source: {
      zh: "約西元前 3200 年 · 兩河流域烏魯克 · 泥籌與早期楔形文字",
      en: "c. 3200 BCE · Uruk, Mesopotamia · Clay tokens & proto-cuneiform"
    },
    query: "Denise Schmandt-Besserat Sumerian clay tokens bullae proto-cuneiform Uruk"
  },
  {
    id: "plimpton-322-babylonian-ratios",
    year: "c. 1800 BCE",
    tag: "history",
    title: {
      zh: "比畢達哥拉斯早一千年，巴比倫泥板已列出精確直角三角形比例表",
      en: "A Clay Tablet Listed Pythagorean Triples 1,000 Years Before Pythagoras"
    },
    story: {
      zh: "在古書商手裡不起眼的編號 Plimpton 322 泥板，以六十進位制記錄了十五組畢氏三元數。這份約西元前一千八百年的教學或測量表格，證明古巴比倫人早已精通高階整數比例計算。",
      en: "Cataloged simply as Plimpton 322 in Columbia University’s vault, this c. 1800 BCE Babylonian tablet tabulates fifteen sexagesimal Pythagorean triples—documenting exact right-triangle ratios a millennium before Greek geometry."
    },
    source: {
      zh: "約西元前 1800 年 · 古巴比倫拉爾薩 · 哥倫比亞大學 Plimpton 322",
      en: "c. 1800 BCE · Larsa, Babylonia · Plimpton 322, Columbia University"
    },
    query: "Plimpton 322 Babylonian clay tablet Pythagorean triples 1800 BCE"
  },
  {
    id: "inca-quipu-knotted-records",
    year: "c. 1450",
    tag: "history",
    title: {
      zh: "不用筆墨與紙張，印加帝國用彩色繩結管理千里稅賦與人口",
      en: "An Empire Without Paper Governed With Knotted Cords"
    },
    story: {
      zh: "安第斯山區帝國並無墨書文字，卻依靠稱為「奇普」的棉線與駱駝毛繩結，以顏色、繩距、捻向與十進位結位記錄稅糧、勞役與星曆，成為世界獨樹一幟的立體檔案資料庫。",
      en: "Lacking ink and paper script, the Inca administration tracked census figures, tribute, labor, and calendars via khipu—arrays of dyed cotton and camelid cords where knot type, placement, and spin direction encoded decimal records."
    },
    source: {
      zh: "約 15 世紀 · 秘魯安第斯印加帝國 · 結繩記事（Khipu / Quipu）",
      en: "c. 15th century · Inca Empire, Andes · Khipu (Quipu) archives"
    },
    query: "Inca quipu khipu knotted cords decimal accounting administration"
  },
  {
    id: "bi-sheng-clay-movable-type",
    year: "c. 1041",
    tag: "history",
    title: {
      zh: "平民工匠把膠泥刻字燒硬排盤，領先歐洲四百年做出活字印刷",
      en: "An Artisan Fired Clay Letters Four Centuries Before Gutenberg"
    },
    story: {
      zh: "北宋慶曆年間布衣畢昇將單字刻於黏土塊並燒結硬化，敷松脂與蠟在鐵板上壓平排印，印完加熱即可拆版重複使用。這項關鍵技術幸虧沈括在《夢溪筆談》詳實記錄，才沒隨歲月徹底淹沒。",
      en: "Between 1041 and 1048, commoner Bi Sheng carved single Chinese characters into clay, fired them hard, and set them in wax and pine resin on an iron plate—reusable movable type preserved for posterity in Shen Kuo’s Dream Pool Essays."
    },
    source: {
      zh: "約 1041–1048 · 北宋 · 畢昇發明、沈括《夢溪筆談》記載",
      en: "c. 1041–1048 · Northern Song China · Bi Sheng & Shen Kuo’s Dream Pool Essays"
    },
    query: "Bi Sheng 1041 movable clay type Shen Kuo Dream Pool Essays"
  },
  {
    id: "jikji-metal-movable-type",
    year: "1377",
    tag: "history",
    title: {
      zh: "比古騰堡聖經早七十八年，清州興德寺鑄出金屬活字佛書",
      en: "Korean Monks Printed a Metal-Type Book 78 Years Before Gutenberg"
    },
    story: {
      zh: "高麗王朝僧侶於清州興德寺以金屬活字印成禪宗要錄《直指心體要節》。目前僅存下卷孤本典藏於法國國家圖書館，2001 年獲聯合國教科文組織登錄為現存最古金屬活字印刷品。",
      en: "Monks at Heungdeoksa Temple in Cheongju cast movable metal type to print the Buddhist anthology Jikji in 1377—78 years before Gutenberg’s Bible. Its sole surviving second volume now rests in the National Library of France."
    },
    source: {
      zh: "1377 · 高麗清州興德寺 · 《白雲和尚抄錄佛祖直指心體要節》",
      en: "1377 · Heungdeoksa Temple, Cheongju, Korea · Jikji"
    },
    query: "Jikji 1377 Cheongju Heungdeoksa movable metal type UNESCO"
  },
  {
    id: "lucretius-fulda-rediscovery",
    year: "1417",
    tag: "history",
    title: {
      zh: "偏遠修道院書架上的塵封孤本，把古羅馬原子論帶回文藝復興",
      en: "A Forgotten Monastery Scroll Brought Roman Atomism Back to Europe"
    },
    story: {
      zh: "教宗書記布拉喬利尼趁宗教會議休會走訪阿爾卑斯山北麓修道院，搶救下瀕臨失傳的盧克萊修長詩《物性論》。書中原子碰撞、自然律與反迷信觀點，悄然點燃近代科學與人文思潮的引信。",
      en: "Hunting forgotten Latin texts during a church council, Poggio Bracciolini rescued a complete manuscript of Lucretius’s De Rerum Natura—widely linked to Fulda Abbey—reintroducing ancient atomic theory and secular inquiry to Renaissance Europe."
    },
    source: {
      zh: "1417 · 德國富爾達修道院 · Poggio Bracciolini 與《物性論》",
      en: "1417 · Fulda Abbey, Germany · Poggio Bracciolini & De Rerum Natura"
    },
    query: "Poggio Bracciolini 1417 Lucretius De Rerum Natura Fulda"
  },
  {
    id: "archimedes-palimpsest-prayer-book",
    year: "1906",
    tag: "history",
    title: {
      zh: "刮除字跡改寫的舊祈禱書底層，潛藏著阿基米德的微積分前身",
      en: "Beneath a Scraped Prayer Book Hid Archimedes’ Lost Method"
    },
    story: {
      zh: "中世紀抄經僧為省羊皮紙而刮去阿基米德手稿改抄禱詞；1906 年海貝格驚覺隱約殘墨是數學巨匠失傳兩千年的《方法論》，九十年代多光譜成像更完整讀出其近乎微積分的無窮小概念。",
      en: "Medieval scribes scraped a 10th-century Archimedes codex to reuse its parchment for prayers. In 1906 Johan Heiberg spotted faint geometric diagrams beneath the ink, later imaged multispectrally to recover The Method and early calculus ideas."
    },
    source: {
      zh: "1906 · 伊斯坦堡 / 巴爾的摩 · Johan Heiberg 與阿基米德覆寫本",
      en: "1906 · Istanbul / Baltimore · Johan Heiberg & Archimedes Palimpsest"
    },
    query: "Archimedes Palimpsest 1906 Johan Heiberg prayer book The Method"
  },
  {
    id: "bakhshali-birch-bark-zero",
    year: "1881",
    tag: "history",
    title: {
      zh: "石牆基座挖出的樺樹皮算書，點上人類早期「零」的實心黑點",
      en: "Birch-Bark Math Leaves Held Some of the Earliest Written Zeros"
    },
    story: {
      zh: "現今巴基斯坦白夏瓦附近農民翻修田間石牆時拾獲七十片脆弱樺樹皮，內容是實用代數與開方計算。經牛津碳定年顯示部分樹皮早在西元三至四世紀已用黑點作為佔位「零」，見證數學符號的關鍵轉折。",
      en: "A farmer near Peshawar dug up seventy fragile birch-bark leaves hidden inside a stone wall in 1881. Containing practical algebra problems, the Bakhshali manuscript features early solid-dot placeholders that later evolved into the numeral zero."
    },
    source: {
      zh: "1881 · 巴基斯坦巴克沙利 · 牛津大學博德利圖書館",
      en: "1881 · Bakhshali, Peshawar · Bodleian Library, Oxford"
    },
    query: "Bakhshali manuscript 1881 birch bark zero dot Bodleian"
  },
  {
    id: "house-of-wisdom-translation",
    year: "c. 830",
    tag: "history",
    title: {
      zh: "巴格達的跨語翻譯運動，替全人類搶救了希臘、波斯與印度典籍",
      en: "Baghdad’s Translators Kept Greek, Persian, and Indian Science Alive"
    },
    story: {
      zh: "阿拔斯王朝哈里發馬蒙重金延攬各族學者匯聚巴格達智慧宮，將歐幾里得、托勒密、醫學與印度十進制數字譯成阿拉伯文並加以創新。花拉子密撰寫的代數論著，後來直接為英文「algebra」與「algorithm」命名。",
      en: "Under Caliph al-Ma’mun, Baghdad’s House of Wisdom gathered scholars to translate Greek, Persian, and Indian works into Arabic and expand them. Al-Khwarizmi’s treatises written there gave modern math both 'algebra' and 'algorithm.'"
    },
    source: {
      zh: "約 9 世紀 · 伊拉克巴格達 · 智慧宮（Bayt al-Hikma）與花拉子密",
      en: "c. 9th century · Baghdad, Iraq · House of Wisdom & al-Khwarizmi"
    },
    query: "House of Wisdom Baghdad al-Mamun al-Khwarizmi translation movement"
  },
  {
    id: "toledo-school-of-translators",
    year: "12th c.",
    tag: "history",
    title: {
      zh: "西班牙古城托雷多的多語譯桌，把阿拉伯知識體系接回歐洲大學",
      en: "A Multilingual Spanish City Relayed Arabic Science Into Latin Europe"
    },
    story: {
      zh: "十二世紀的托雷多匯聚阿拉伯語、希伯來語與拉丁語學者，譯師傑拉德甚至為讀懂《天文學大成》特地留居終老，譯出七十餘部天文、光學與醫學經典，催生波隆那與巴黎等早期歐洲大學課程。",
      en: "In 12th-century Toledo, Muslim, Jewish, and Christian scholars translated Arabic libraries into Latin. Gerard of Cremona arrived to read Ptolemy’s Almagest and stayed decades, rendering over 70 texts that stocked Europe’s first universities."
    },
    source: {
      zh: "12 世紀 · 西班牙托雷多 · Gerard of Cremona 與托雷多譯館",
      en: "12th century · Toledo, Spain · Gerard of Cremona & Toledo School"
    },
    query: "Toledo School of Translators 12th century Gerard of Cremona Almagest"
  },
  {
    id: "fibonacci-liber-abaci-numerals",
    year: "1202",
    tag: "history",
    title: {
      zh: "跑北非港口的商人之子，寫書勸歐洲拋棄繁瑣的羅馬數字",
      en: "A Merchant’s Son Helped Europe Trade Roman Numerals for Ten Digits"
    },
    story: {
      zh: "比薩的李奧納多（斐波那契）隨父駐留北非貝賈亞港時學會印度-阿拉伯數字與位置記數法，返國撰寫《計算書》。他示範的利息、匯率與帳簿演算如此俐落，終究讓「0 到 9」取代難算的羅馬數字。",
      en: "After learning Hindu-Arabic numerals from Mediterranean merchants in Bugia, Leonardo of Pisa (Fibonacci) published Liber Abaci in 1202. Practical bookkeeping and currency examples helped persuade Europe to retire clumsy Roman numerals."
    },
    source: {
      zh: "1202 · 義大利比薩 · Fibonacci《計算書》（Liber Abaci）",
      en: "1202 · Pisa, Italy · Fibonacci, Liber Abaci"
    },
    query: "Fibonacci 1202 Liber Abaci Hindu-Arabic numerals Pisa Bugia"
  },
  {
    id: "hangul-hunminjeongeum-1443",
    year: "1443",
    tag: "history",
    title: {
      zh: "仿照唇舌喉發音形狀造出字母，讓平民幾天內學會書寫母語",
      en: "An Alphabet Modeled on Mouth Shapes Opened Literacy to Everyone"
    },
    story: {
      zh: "朝鮮世宗鑑於漢字難學使庶民有冤難訴，於 1443 年頒創訓民正音（韓文）。子音符號直接描繪舌根、牙齦與嘴唇的發音位置，成為世界極少數兼具科學語音設計與完整創制紀錄的文字。",
      en: "Seeing that classical Chinese excluded ordinary citizens from written law, King Sejong commissioned Hangul in 1443. Its consonants mirror the actual shapes of the tongue, lips, and throat during speech—one of history’s most systematically engineered scripts."
    },
    source: {
      zh: "1443 / 1446 · 朝鮮王朝 · 世宗大王與《訓民正音》",
      en: "1443 / 1446 · Joseon Korea · King Sejong & Hunminjeongeum"
    },
    query: "King Sejong 1443 Hangul Hunminjeongeum articulatory features"
  },
  {
    id: "xu-shen-shuowen-jiezi",
    year: "100 CE",
    tag: "history",
    title: {
      zh: "替九千餘個漢字編列五百四十部首，奠定東亞字典檢索邏輯",
      en: "Grouping 9,353 Characters Under 540 Radicals Built the Dictionary Index"
    },
    story: {
      zh: "面對各家隨意拆解字義的混亂，東漢學者許慎耗時二十餘年完成《說文解字》，首度以「部首」將九千多字歸類檢索並歸納六書造字原則，成為往後兩千年漢字與日韓越辭書查詢法的鼻祖。",
      en: "To stop scholars from inventing arbitrary etymologies, Eastern Han lexicographer Xu Shen completed Shuowen Jiezi in 100 CE. Sorting 9,353 characters under 540 graphic radicals created the indexing backbone of East Asian dictionaries."
    },
    source: {
      zh: "100 CE · 東漢 · 許慎《說文解字》",
      en: "100 CE · Eastern Han China · Xu Shen, Shuowen Jiezi"
    },
    query: "Xu Shen 100 CE Shuowen Jiezi 540 radicals Chinese dictionary"
  },
  {
    id: "caxton-english-print-standard",
    year: "1476",
    tag: "history",
    title: {
      zh: "連問「雞蛋要印 eggs 還是 eyren」，印刷商催生標準英語拼法",
      en: "A Printer’s “Eggs vs. Eyren” Dilemma Standardized Written English"
    },
    story: {
      zh: "卡克斯頓將印刷機搬回倫敦後，在序言抱怨商船水手點雞蛋「eggs」竟被肯特郡女店主誤聽成法語，當地人說的是「eyren」。為了讓全英讀者買同一本書看得懂，印刷廠的選字逐漸塑形今日標準英語。",
      en: "Setting up England’s first press at Westminster, William Caxton wrote of London sailors asking for 'eggs' and a Kentish landlady misunderstanding the word because locals said 'eyren.' Print runs forced publishers to pick uniform spellings, shaping modern English."
    },
    source: {
      zh: "1476–1490 · 英國西敏 · William Caxton《Eneydos》序言",
      en: "1476–1490 · Westminster, England · William Caxton"
    },
    query: "William Caxton eggs eyren Kentish printing English standardization 1490"
  },
  {
    id: "aldine-press-pocket-octavo",
    year: "1501",
    tag: "history",
    title: {
      zh: "把笨重書桌巨冊縮成口袋開本，順手催生斜體印刷字",
      en: "Shrinking Books to Pocket Size Also Invented Italic Type"
    },
    story: {
      zh: "威尼斯出版商馬努提烏斯發現學者渴望出門也能帶書閱讀，於 1501 年推出輕便的八開本經典，並請雕刻師格里福設計緊湊流暢的斜體字。從此書本不再只鎖於閱讀架上，而是走進旅行袋與馬鞍。",
      en: "Venetian printer Aldus Manutius wanted readers to carry classics on horseback rather than chain them to lecterns. His 1501 pocket-sized octavo editions paired compact formatting with Francesco Griffo’s newly cut italic type, transforming personal reading."
    },
    source: {
      zh: "1501 · 義大利威尼斯 · Aldus Manutius 與 Francesco Griffo",
      en: "1501 · Venice, Italy · Aldus Manutius & Francesco Griffo"
    },
    query: "Aldus Manutius 1501 octavo pocket book Francesco Griffo italic type"
  },
  {
    id: "timbuktu-manuscripts-metal-trunks",
    year: "2012",
    tag: "history",
    title: {
      zh: "在極端組織焚書前夜，館員用數千只鐵皮箱偷渡出三十萬冊手稿",
      en: "Librarians Smuggled 300,000 Ancient Manuscripts Out in Metal Trunks"
    },
    story: {
      zh: "極端武裝分子進佔馬利廷巴克圖後，館長海達拉發動秘密行動，深夜買入數千只鐵箱將天文、醫學與詩詞古卷藏於驢車蔬果與漁船底，歷經險關轉運至首都巴馬科，搶救回九成五以上西非書寫遺產。",
      en: "When militants occupied Timbuktu in 2012, archivist Abdel Kader Haidara led a covert network packing centuries-old astronomy, law, and medical texts into metal trunks. Smuggled by donkey cart and riverboat under produce, roughly 95% survived."
    },
    source: {
      zh: "2012–2013 · 馬利廷巴克圖至巴馬科 · Abdel Kader Haidara",
      en: "2012–2013 · Timbuktu to Bamako, Mali · Abdel Kader Haidara"
    },
    query: "Abdel Kader Haidara Timbuktu manuscripts 2012 2013 metal trunks rescue"
  },
  {
    id: "zeelandia-dagregisters-archive",
    year: "1629",
    tag: "history",
    title: {
      zh: "荷蘭東印度公司逐日寫下的商館日誌，遠在海牙保存臺灣十七世紀實景",
      en: "Dutch Fortress Logs in The Hague Preserved 17th-Century Taiwan Daily Life"
    },
    story: {
      zh: "駐紮臺南安平熱蘭遮城的荷蘭商館自 1629 年起逐日記錄天氣、船期、貨物、平埔族村社與漢人移民往來。原件隨公文寄往海牙國家檔案館而逃過戰火，成為今日重構早期臺灣史最重要的第一手時光膠囊。",
      en: "Beginning in 1629, Dutch East India Company clerks at Fort Zeelandia logged daily weather, ship cargoes, trade, and encounters with indigenous villages. Shipped to The Hague’s National Archives, these journals became early Taiwan’s richest primary record."
    },
    source: {
      zh: "1629–1662 · 臺灣熱蘭遮城 / 荷蘭海牙 · 《熱蘭遮城日誌》",
      en: "1629–1662 · Fort Zeelandia, Taiwan / The Hague · De Dagregisters"
    },
    query: "De Dagregisters van het Kasteel Zeelandia 1629 1662 Blusse Taiwan"
  },
  {
    id: "dewey-decimal-classification",
    year: "1876",
    tag: "history",
    title: {
      zh: "把書籍從「固定第幾格」改成「主題座標」，圖書館才能無限擴建",
      en: "Moving Books From Fixed Shelves to Topic Numbers Scaled Libraries"
    },
    story: {
      zh: "過去圖書館常把新書塞進永久固定架位，擴館時得整室重編。杜威於 1873 年（年僅二十一歲）在阿默斯特學院構思十進分類法，並於 1876 年正式出版，讓編號跟著知識主題而非木頭櫃子走，成為全球公共圖書館最通用的共同語言。",
      en: "Early libraries chained books to fixed shelf coordinates that collapsed whenever collections grew. In 1876 Melvil Dewey published his decimal system, tying call numbers to subjects instead of furniture so libraries could expand seamlessly."
    },
    source: {
      zh: "1876 · 美國麻州阿默斯特學院 · Melvil Dewey",
      en: "1876 · Amherst College, Massachusetts · Melvil Dewey"
    },
    query: "Melvil Dewey 1876 decimal classification relative location Amherst"
  },
  {
    id: "morse-code-letter-frequency",
    year: "1838",
    tag: "history",
    title: {
      zh: "跑進印刷廠數活字盒裡哪顆最多，直接決定摩斯電碼的長短節奏",
      en: "Counting Letter Blocks in a Print Shop Shaped Morse Code"
    },
    story: {
      zh: "為了加快電報拍發速度，威爾與莫爾斯沒有靠想像編碼，而是直接去紐澤西印刷廠翻開排字匠的銅字盒：最常見的「E」有最多塊就只給一個點「·」，罕見的「Q」「Z」則給四個符號。",
      en: "Rather than assigning equal lengths, Alfred Vail and Samuel Morse visited a printing shop to count how many metal pieces sat in each letter bin. Abundant 'E' got a single dot; scarce letters took four clicks, optimizing telegraph speed."
    },
    source: {
      zh: "1838 · 美國紐澤西莫里斯敦 · Samuel Morse 與 Alfred Vail",
      en: "1838 · Morristown, New Jersey · Samuel Morse & Alfred Vail"
    },
    query: "Alfred Vail Samuel Morse 1838 print shop letter frequency Morse code"
  },
  {
    id: "penny-black-prepaid-post",
    year: "1840",
    tag: "history",
    title: {
      zh: "一枚一便士黑郵票把郵資改由寄件人先付，徹底解放平民通信",
      en: "A One-Penny Sticker Turned Letters From Luxury to Everyday Speech"
    },
    story: {
      zh: "過去英國郵費高昂且由收件人按里程付費，不少人拒領家書或偷看信封暗號。希爾於 1840 年推行均一價預付制度並發行世界首枚郵票「黑便士」，使英國信件量短短一年內幾乎翻倍。",
      en: "Before 1840, costly distance-based postage was paid on delivery—often prompting recipients to refuse mail or decode cover marks. Rowland Hill’s uniform prepaid Penny Black stamp nearly doubled British letter volume within a year."
    },
    source: {
      zh: "1840 · 英國倫敦 · Rowland Hill 與黑便士郵票（Penny Black）",
      en: "1840 · London, England · Rowland Hill & the Penny Black"
    },
    query: "Rowland Hill 1840 Penny Black prepaid uniform postage reform"
  },
  {
    id: "universal-postal-union-bern",
    year: "1874",
    tag: "history",
    title: {
      zh: "二十二國在伯恩簽下同一套寄信規矩，終結跨國貼滿各國郵票的噩夢",
      en: "Twenty-Two Nations Made One Stamp Carry Mail Across Borders"
    },
    story: {
      zh: "十九世紀中葉寄一封跨國信必須查遍複雜雙邊條約並折算各國郵資，經常在邊境卡關。1874 年萬國郵政聯盟誕生後，全球被視為「單一郵政領土」，至今仍是最安靜卻最成功的國際合作網路之一。",
      en: "Mid-19th-century international mail required bilateral treaties and confusing currency conversions at every border. The 1874 Treaty of Bern created a single global postal territory, letting ordinary stamps cross oceans without negotiation."
    },
    source: {
      zh: "1874 · 瑞士伯恩 · 萬國郵政聯盟（UPU）",
      en: "1874 · Bern, Switzerland · Universal Postal Union"
    },
    query: "Treaty of Bern 1874 Universal Postal Union single postal territory"
  },
  {
    id: "transatlantic-telegraph-cable",
    year: "1866",
    tag: "history",
    title: {
      zh: "把兩週帆船郵遞壓縮成幾分鐘，大東方號成功鋪通跨大西洋電纜",
      en: "One Heavy Iron Ship Shrunk Transatlantic Messages From Weeks to Minutes"
    },
    story: {
      zh: "1858 年首條海底電纜通電數週便因過高電壓燒毀；歷經多次斷纜重來後，塞勒斯・菲爾德動用巨輪大東方號於 1866 年成功連接愛爾蘭與紐芬蘭，還從四千米海底撈回前一年遺落的斷纜一併接通。",
      en: "After an 1858 cable burned out within weeks, Cyrus West Field chartered the colossal steamship SS Great Eastern. In 1866 it laid a lasting Atlantic cable from Ireland to Newfoundland—and even grappled up and spliced the snapped 1865 line."
    },
    source: {
      zh: "1866 · 愛爾蘭瓦倫西亞至紐芬蘭 · Cyrus West Field 與 SS Great Eastern",
      en: "1866 · Valentia Island to Newfoundland · Cyrus West Field & SS Great Eastern"
    },
    query: "SS Great Eastern 1866 transatlantic telegraph cable Cyrus West Field"
  },
  {
    id: "metric-meter-meridian-survey",
    year: "1792",
    tag: "history",
    title: {
      zh: "在大革命烽火中量測敦克爾克至巴塞隆納，只為替「一公尺」找標準",
      en: "Two Surveyors Risked Arrest Across Revolutionary Europe to Define the Meter"
    },
    story: {
      zh: "法國大革命前全歐光是「一呎」就有數百種長度。天文學者德朗布爾與梅尚奉命於戰亂中精測經線弧長以訂出「北極到赤道的千萬分之一」。儘管梅尚藏匿了一點量測誤差，公尺原器仍讓全人類擁有了共通尺規。",
      en: "Aiming to replace hundreds of feudal weights and lengths, astronomers Jean-Baptiste Delambre and Pierre Méchain triangulated Dunkirk to Barcelona amid revolutionary war to define one meter as one ten-millionth of a meridian quadrant."
    },
    source: {
      zh: "1792–1799 · 法國敦克爾克至西班牙巴塞隆納 · Delambre 與 Méchain",
      en: "1792–1799 · Dunkirk to Barcelona · Delambre & Méchain"
    },
    query: "Delambre Mechain 1792 meridian survey meter definition French Revolution"
  },
  {
    id: "greenwich-prime-meridian-1884",
    year: "1884",
    tag: "history",
    title: {
      zh: "各國海圖原各有各的「零度線」，二十五國投票把子午線定在格林威治",
      en: "Twenty-Five Nations Agreed on a Single Zero Line for the Planet"
    },
    story: {
      zh: "十九世紀前法國以巴黎為零度、美國用華盛頓、英國用格林威治，跨國航行與鐵路時刻極易錯位。1884 年華盛頓國際子午線會議以二十二票贊成拍板格林威治為主子午線，替全球座標與時區畫下起點。",
      en: "With rival atlases placing zero longitude in Paris, Washington, or Greenwich, global charts clashed constantly. In 1884 delegates from 25 nations voted 22–1 to anchor Earth’s prime meridian and standard day at Greenwich Observatory."
    },
    source: {
      zh: "1884 · 美國華盛頓特區 · 國際子午線會議",
      en: "1884 · Washington, D.C. · International Meridian Conference"
    },
    query: "International Meridian Conference 1884 Greenwich prime meridian vote"
  },
  {
    id: "sandford-fleming-standard-time",
    year: "1883",
    tag: "history",
    title: {
      zh: "只因為在愛爾蘭錯過一班火車，鐵路工程師替世界畫出二十四個時區",
      en: "A Missed Irish Train Sparked Earth’s Twenty-Four Time Zones"
    },
    story: {
      zh: "1876 年加拿大工程師弗萊明因時刻表誤植「上午／下午」與地方太陽時混亂錯過火車，促使他四處奔走倡議全球統一的標準時區。1883 年北美鐵路率先在「雙正午日」同步撥錶，結束每城各過各的中午。",
      en: "After a misprinted timetable and conflicting local solar clocks made Sandford Fleming miss a train in Ireland in 1876, he championed 24 global hourly zones. North American railroads synchronized on the 'Day of Two Noons' in November 1883."
    },
    source: {
      zh: "1876 / 1883 · 加拿大與北美鐵路 · Sandford Fleming",
      en: "1876 / 1883 · Canada & North American railroads · Sandford Fleming"
    },
    query: "Sandford Fleming 1876 missed train 1883 standard time zones Day of Two Noons"
  },
  {
    id: "whitworth-standard-screw-thread",
    year: "1841",
    tag: "history",
    title: {
      zh: "蒐集全英工廠的螺絲算出折衷規格，第一次讓不同機器的螺帽能互轉",
      en: "Averaging Britain’s Bolts Invented the Interchangeable Screw Thread"
    },
    story: {
      zh: "工業革命早期每家工坊各做各的螺紋角度，一顆螺栓斷裂就得手工重配。惠特沃斯蒐集各地樣品取平均值提出 55 度標準牙型且不設專利，開啟零件跨廠互換與現代量產維修時代。",
      en: "Before 1841 every machine shop cut proprietary screws, making off-the-shelf repairs impossible. Joseph Whitworth collected samples across Britain, averaged a durable 55-degree profile, and published it unpatented as the world’s first national thread standard."
    },
    source: {
      zh: "1841 · 英國曼徹斯特 · Joseph Whitworth（BSW 螺紋標準）",
      en: "1841 · Manchester, England · Joseph Whitworth (BSW standard)"
    },
    query: "Joseph Whitworth 1841 British Standard Whitworth 55 degree screw thread"
  },
  {
    id: "mclean-shipping-container",
    year: "1956",
    tag: "history",
    title: {
      zh: "把五十八個無輪貨櫃車廂直接吊上油輪甲板，壓平了世界貿易成本",
      en: "Fifty-Eight Truck Boxes on a Tanker Deck Reshaped Global Trade"
    },
    story: {
      zh: "貨運老闆麥克林厭倦碼頭工人逐箱搬運耗時數日，1956 年將改造後的理想 X 號油輪裝載五十八只金屬貨櫃從紐華克航向休士頓，裝卸僅花八小時。這只不起眼的鐵箱後來撐起現代九成海運貨物流。",
      en: "Tired of dockworkers unpacking crates piece by piece, trucking entrepreneur Malcolm McLean loaded 58 metal trailer boxes onto the converted tanker Ideal X in 1956. Loaded in under eight hours, standardized containers slashed global shipping costs."
    },
    source: {
      zh: "1956 · 美國紐華克港至休士頓港 · Malcolm McLean 與 SS Ideal X",
      en: "1956 · Port Newark to Houston · Malcolm McLean & SS Ideal X"
    },
    query: "Malcolm McLean Ideal X April 26 1956 shipping container Newark Houston"
  },
  {
    id: "isbn-foster-wh-smith",
    year: "1966",
    tag: "history",
    title: {
      zh: "連鎖書店為減少盤點錯單，外聘統計教授編出十億本書的身分證",
      en: "A Bookseller’s Warehouse Headache Gave Every Book an ISBN"
    },
    story: {
      zh: "英國連鎖書店 W H Smith 籌備自動化倉儲時苦於各出版商書目混亂，聘請都柏林統計學者福斯特設計出九碼標準書號。1970 年國際標準組織在其前補零擴為十碼 ISBN，全球書籍從此擁有唯一條碼座標。",
      en: "To streamline computerized warehousing in 1966, UK bookseller W H Smith commissioned statistician Gordon Foster to devise a 9-digit Standard Book Number. Adding a leading zero turned his scheme into the global 10-digit ISBN standard in 1970."
    },
    source: {
      zh: "1966 / 1970 · 英國倫敦 · Gordon Foster、W H Smith 與 ISO 2108",
      en: "1966 / 1970 · London · Gordon Foster, W H Smith & ISO 2108"
    },
    query: "Gordon Foster 1966 W H Smith 9-digit SBN ISBN 1970"
  },
  {
    id: "sos-morse-rhythm-1906",
    year: "1906",
    tag: "history",
    title: {
      zh: "海上求救訊號「SOS」並非英文縮寫，純粹因為三短三長三短最清楚",
      en: "SOS Stands for Nothing—It Was Chosen Purely for Rhythm"
    },
    story: {
      zh: "世人常誤以為 SOS 代表「Save Our Souls」。事實上 1906 年柏林國際無線電會議只是挑出一段無須停頓、在雜訊中最醒目的連續摩斯節奏「··· — — — ···」，後來才被拆寫成好記的三個字母。",
      en: "Despite popular backronyms like 'Save Our Souls,' the 1906 Berlin Radiotelegraph Convention picked ···———··· strictly because its unbroken rhythm cuts through static and is easy to tap under panic. 'SOS' was simply shorthand for the sound."
    },
    source: {
      zh: "1906 · 德國柏林 · 國際無線電報公約",
      en: "1906 · Berlin, Germany · International Radiotelegraph Convention"
    },
    query: "SOS 1906 Berlin International Radiotelegraph Convention Morse rhythm not acronym"
  },
  {
    id: "florentine-double-entry-pacioli",
    year: "1494",
    tag: "history",
    title: {
      zh: "達文西的數學老師寫下威尼斯複式簿記，讓跨國公司得以算清帳本",
      en: "Da Vinci’s Math Tutor Printed the Double-Entry Playbook of Capitalism"
    },
    story: {
      zh: "修士兼數學家帕喬利於 1494 年刊行《算術、幾何、比與比例概要》，首度將威尼斯商人行之多年的借貸雙邊記帳法印刷成書。每一筆交易雙重登錄的平衡機制，成為現代企業審計與銀行信用的地基。",
      en: "Luca Pacioli—who taught mathematics alongside Leonardo da Vinci—printed the first textbook description of Venetian double-entry bookkeeping in 1494. Balancing every entry as both debit and credit allowed commerce to scale past family ledgers."
    },
    source: {
      zh: "1494 · 義大利威尼斯 · Luca Pacioli《算術、幾何、比與比例概要》",
      en: "1494 · Venice, Italy · Luca Pacioli, Summa de arithmetica"
    },
    query: "Luca Pacioli 1494 double-entry bookkeeping Venice Summa"
  },
  {
    id: "plimsoll-line-coffin-ships",
    year: "1876",
    tag: "history",
    title: {
      zh: "在船殼外側漆上一道白線，阻止無良船東靠超載「棺材船」詐領保險",
      en: "A Painted Circle on Ship Hulls Stopped Profiting From Overloaded Wrecks"
    },
    story: {
      zh: "十九世紀英國部分船東故意將超載老船投保高額意外險再任其沉沒。國會議員普林索爾奔走多年促成 1876 年《商船法》，規定船身必須漆上載重吃水線標記，一舉挽救成千上萬水手性命。",
      en: "Outraged by insurers paying owners for overloaded 'coffin ships' lost at sea, MP Samuel Plimsoll fought for the 1876 Merchant Shipping Act. Painting a mandatory load line on hulls let any sailor see at a glance if a vessel was legally safe to board."
    },
    source: {
      zh: "1876 · 英國倫敦國會 · Samuel Plimsoll 與普林索爾線",
      en: "1876 · British Parliament, London · Samuel Plimsoll"
    },
    query: "Samuel Plimsoll 1876 Merchant Shipping Act load line coffin ships"
  },
  {
    id: "petrov-1983-false-nuclear-alarm",
    year: "1983",
    tag: "history",
    title: {
      zh: "衛星螢幕亮起五枚核彈警報，值班中校用常識擋下一場誤判核戰",
      en: "One Officer’s Doubt Over a Satellite Glitch Prevented Nuclear War"
    },
    story: {
      zh: "1983 年九月深夜，蘇聯早期預警系統突然通報美國發射五枚洲際飛彈。值班軍官佩特羅夫憑「真的先發制人不會只打五枚」且地面雷達無反應，違背劇本判為電腦故障——事後證實只是高空雲層反射陽光。",
      en: "In September 1983, Soviet warning satellites signaled five incoming U.S. missiles. Judging that a real strike would launch hundreds—and finding ground radar blank—Stanislav Petrov logged it as a false alarm, later traced to sunlight glinting off high clouds."
    },
    source: {
      zh: "1983 · 蘇聯謝爾普霍夫-15 指揮中心 · Stanislav Petrov",
      en: "1983 · Serpukhov-15 bunker, USSR · Stanislav Petrov"
    },
    query: "Stanislav Petrov September 26 1983 false alarm sunlight clouds"
  },
  {
    id: "arkhipov-1962-submarine-veto",
    year: "1962",
    tag: "history",
    title: {
      zh: "深海缺氧與美軍水雷齊響，三票中唯一的反對票救了冷戰世界",
      en: "One Dissenting Vote Aboard a Soviet Submarine Halted a Nuclear Torpedo"
    },
    story: {
      zh: "古巴飛彈危機期間，美艦投擲訓練深水炸彈逼浮蘇聯 B-59 潛艇。艦長與政委在悶熱失聯中以為大戰已起，同意發射核魚雷；唯有同時在艦上的副指揮官阿爾希波夫拒絕簽署，化解了史上最接近核爆的一刻。",
      en: "Boxed in by U.S. signaling depth charges during the Cuban Missile Crisis, the B-59’s captain and political officer believed war had begun and moved to fire a nuclear torpedo. Flotilla officer Vasili Arkhipov alone refused to agree, preventing disaster."
    },
    source: {
      zh: "1962 · 古巴海域蘇聯 B-59 潛艇 · Vasili Arkhipov",
      en: "1962 · Soviet submarine B-59, Caribbean · Vasili Arkhipov"
    },
    query: "Vasili Arkhipov October 27 1962 B-59 submarine nuclear torpedo veto"
  },
  {
    id: "schabowski-1989-wall-slip",
    year: "1989",
    tag: "history",
    title: {
      zh: "沒來得及看完紙條就脫口說「立刻生效」，一場口誤撬開柏林圍牆",
      en: "An Improvised Press Conference Slip Cracked Open the Berlin Wall"
    },
    story: {
      zh: "東德官員沙博夫斯基在直播記者會倉促念出尚未附帶細節的旅遊放寬紙條，被記者追問何時實施時，低頭翻紙後含糊回答「據我所知是立刻、毫不延遲」。數小時內數萬柏林人湧向關口，衛兵終究放下槍口。",
      en: "Handed an unfinished travel decree before going live on TV, East German spokesman Günter Schabowski fielded a question on when borders would open by improvising: 'Immediately, without delay.' Crowds flooded the checkpoints that night, opening the Berlin Wall."
    },
    source: {
      zh: "1989 · 東柏林記者會 · Günter Schabowski",
      en: "1989 · East Berlin press conference · Günter Schabowski"
    },
    query: "Gunter Schabowski November 9 1989 immediately without delay Berlin Wall"
  },
  {
    id: "shiqiuling-qing-railway-tunnel",
    year: "1890",
    tag: "history",
    title: {
      zh: "北硬南軟的兩端同時開鑿，留下臺灣現存唯一的清代鐵路隧道",
      en: "Digging Soft Clay and Hard Rock Built Taiwan’s First Railway Tunnel"
    },
    story: {
      zh: "劉銘傳主政期間修築基隆至臺北鐵路，獅球嶺隧道北段遇堅岩、南段碰鬆軟濕土，且兩端對鑿接通時還出現微幅高低誤差。歷經三十個月艱辛築成的 235 公尺坑道，成為臺灣早期現代化交通的石砌地標。",
      en: "Commissioned under Governor Liu Mingchuan for Taiwan’s first trunk railway, Keelung’s 235-meter Shiqiuling Tunnel pierced hard rock on one end and wet clay on the other. Completed in 1890, its slight center offset reflects early surveying limits."
    },
    source: {
      zh: "1888–1890 · 臺灣基隆獅球嶺 · 劉銘傳與《曠宇天開》匾額",
      en: "1888–1890 · Shiqiuling, Keelung, Taiwan · Liu Mingchuan"
    },
    query: "Shiqiuling tunnel Liu Mingchuan 1890 Keelung Taiwan railway"
  },
  {
    id: "eluanbi-armed-lighthouse",
    year: "1883",
    tag: "history",
    title: {
      zh: "圍牆開槍眼、四周挖壕溝，臺灣最南端曾築起世上罕見的武裝燈塔",
      en: "Built With Gunports and a Moat, Taiwan’s Southern Beacon Was a Fortress"
    },
    story: {
      zh: "鵝鑾鼻外海七星岩暗礁頻發船難，羅發號事件等國際交涉迫使清廷委託海關總稅務司赫德興建燈塔。因當地衝突頻仍，建築配有濠溝、槍眼圍牆與駐軍，成為臺灣史上唯一兼具軍事防禦功能的武裝燈塔。",
      en: "After deadly shipwrecks off Taiwan’s southern tip sparked international incidents, Qing customs under Robert Hart built Eluanbi Lighthouse in 1883. Faced with fierce local resistance, it included a defensive moat, gunports, and garrison quarters."
    },
    source: {
      zh: "1883 · 臺灣屏東恆春鵝鑾鼻 · 赫德（Robert Hart）與 John Reginald Harding",
      en: "1883 · Eluanbi, Pingtung, Taiwan · Robert Hart & John Reginald Harding"
    },
    query: "Eluanbi Lighthouse 1883 armed fortified lighthouse Robert Hart Taiwan"
  },
  {
    id: "chianan-irrigation-wushantou",
    year: "1930",
    tag: "history",
    title: {
      zh: "不擋死溪水而改用「半水力淤填」築壩，把旱地嘉南改寫成稻穀糧倉",
      en: "A Semi-Hydraulic Fill Dam Turned Taiwan’s Dry Plain Into a Granary"
    },
    story: {
      zh: "八田與一設計嘉南大圳與烏山頭水庫，引入曾文溪水並以當時亞洲罕見的半水力淤填土石壩築堤。配合水稻、甘蔗與雜作「三年輪作」給水法，在有限水源下讓十五萬公頃旱地躍升為臺灣主要米倉。",
      en: "Yoichi Hatta’s 1930 Wushantou Reservoir used a state-of-the-art semi-hydraulic fill earth dam to feed thousands of kilometers of canals across Taiwan’s Chianan Plain, while a three-year crop rotation stretched scarce water over 150,000 hectares."
    },
    source: {
      zh: "1920–1930 · 臺灣臺南烏山頭水庫 · 八田與一與嘉南大圳",
      en: "1920–1930 · Wushantou Reservoir, Tainan, Taiwan · Yoichi Hatta"
    },
    query: "Yoichi Hatta 1930 Wushantou Reservoir Chianan Irrigation semi-hydraulic fill"
  },
  {
    id: "dujiangyan-weir-no-dam",
    year: "256 BCE",
    tag: "history",
    title: {
      zh: "不用截流高壩，僅靠竹籠鵝卵石分水魚嘴，運轉逾兩千年的都江堰",
      en: "Splitting a River Without a Dam Kept Sichuan Irrigated for 2,200 Years"
    },
    story: {
      zh: "戰國秦守李冰放棄硬堵岷江暴洪，改於江心築起魚嘴分水堤，讓內外江自動調節枯豐水量與泥沙排洩。這套順應水力而非對抗水流的無壩工程，至今仍持續灌溉著四川成都平原。",
      en: "Instead of blocking the Min River, Qin engineer Li Bing divided it in 256 BCE with a stone island called Fish Mouth and curved channels that naturally shunt flood silt away. Still operating today, Dujiangyan irrigates the Chengdu Plain without a dam."
    },
    source: {
      zh: "西元前 256 年 · 四川都江堰 · 李冰父子",
      en: "256 BCE · Dujiangyan, Sichuan · Li Bing"
    },
    query: "Dujiangyan 256 BCE Li Bing irrigation system without dam"
  },
  {
    id: "zhaozhou-open-spandrel-bridge",
    year: "c. 605",
    tag: "history",
    title: {
      zh: "在石拱兩肩挖空四個小洞，讓趙州橋硬扛一千四百年洪水與地震",
      en: "Four Open Archways Let a Stone Bridge Outlast 1,400 Years of Floods"
    },
    story: {
      zh: "隋代工匠李春修建橫跨洨河的安濟橋（趙州橋），創新採用「敞肩拱」在主拱兩側掏空四座小拱。這個設計不只大幅減輕橋身自重與省石料，汛期更能讓洪水穿洞宣洩，領先歐洲數百年。",
      en: "Sui builder Li Chun pioneered the open-spandrel stone arch at Anji (Zhaozhou) Bridge around 605 CE. Piercing the bridge shoulders with four small arches cut masonry weight and let surging floodwaters pass straight through instead of pushing it over."
    },
    source: {
      zh: "約 605 CE · 河北趙縣 · 李春與安濟橋（趙州橋）",
      en: "c. 605 CE · Zhao County, Hebei · Li Chun & Anji (Zhaozhou) Bridge"
    },
    query: "Zhaozhou Anji Bridge 605 CE Li Chun open spandrel arch"
  },
  {
    id: "grand-canal-grain-artery",
    year: "605",
    tag: "history",
    title: {
      zh: "打通天然東西向大河間的南北動脈，大運河讓帝國穀倉接軌北方",
      en: "Digging North–South Linked China’s River Basins Into One Economy"
    },
    story: {
      zh: "中國主要大河多由西向東入海，隋代動員大規模人力開鑿永濟渠與通濟渠，把黃河、淮河與長江串成連通漕運網。雖然耗費極其慘重，這條水運主幹卻維繫了往後千年跨區域的糧食與物資流通。",
      en: "Because China’s great rivers flow west-to-east, moving grain north was historically brutal. Beginning in 605 CE, the Sui linked the Yellow, Huai, and Yangtze systems into the Grand Canal, creating a durable economic spine despite immense human cost."
    },
    source: {
      zh: "605 CE · 中國東部平原 · 隋代大運河",
      en: "605 CE · Eastern China · Sui Dynasty Grand Canal"
    },
    query: "Grand Canal Sui Dynasty 605 CE grain transport Yellow Yangtze"
  },
  {
    id: "roman-marine-concrete-seawater",
    year: "c. 1st c. BCE",
    tag: "history",
    title: {
      zh: "火山灰加上未熟石灰，古羅馬海堤越被海水沖刷反而越堅硬",
      en: "Roman Sea Walls Grew Stronger After Two Millennia of Waves"
    },
    story: {
      zh: "現代鋼筋混凝土在海水中數十年便會裂解，古羅馬港灣防波堤卻屹立兩千年不倒。研究揭示羅馬工匠混合波佐利火山灰與熱拌生石灰碎塊，海水滲入裂縫時竟會促使新礦物結晶，實現自癒合效果。",
      en: "While modern reinforced concrete crumbles in seawater within decades, Roman piers survive two millennia. Mixing volcanic pozzolana ash with hot-mixed lime clasts allows infiltrating seawater to crystallize fresh mineral bonds that self-heal cracks."
    },
    source: {
      zh: "約西元前 1 世紀 · 義大利波佐利 · 維特魯威《建築十書》",
      en: "c. 1st century BCE · Pozzuoli, Italy · Vitruvius, De architectura"
    },
    query: "Roman marine concrete pozzolana hot mixing lime clasts self-healing"
  },
  {
    id: "pont-du-gard-gradient",
    year: "1st c. CE",
    tag: "history",
    title: {
      zh: "蜿蜒五十公里只靠重力流淌，平均每公里緩降不到二十五公分",
      en: "Gravity Carried Water 50 km With a Drop of Only 25 cm per Kilometer"
    },
    story: {
      zh: "古羅馬為將泉水引入尼姆古城，築起高約四十九公尺的三層石橋加爾橋。全段約五十公里僅憑水準儀與鉛垂線維持極度均勻的緩坡，總落差僅十餘公尺，跨過橋面兩百七十五公尺甚至只降二點五公分。",
      en: "Feeding the Roman city of Nîmes across winding hills, the c. 50-km aqueduct spanning Pont du Gard dropped roughly 12–13 meters overall—about 25 cm per kilometer—and just 2.5 cm across the 275-meter bridge deck, entirely by gravity."
    },
    source: {
      zh: "1 世紀 · 法國尼姆附近 · 加爾橋（Pont du Gard）",
      en: "1st century CE · Near Nîmes, France · Pont du Gard"
    },
    query: "Pont du Gard Roman aqueduct 50 km gradient 2.5 cm bridge"
  },
  {
    id: "qanat-underground-water-persia",
    year: "c. 1st mill. BCE",
    tag: "history",
    title: {
      zh: "把引水渠整條挖到沙漠地表下，波斯人靠重力坎兒井零蒸發造綠洲",
      en: "Digging Canals Underground Turned Arid Persian Valleys Into Oases"
    },
    story: {
      zh: "在炎熱易蒸發的高原荒漠，古波斯工匠沿山腳含水層鑿出傾斜地下暗渠「坎兒井」，以數十口豎井排土通風，讓雪山融水全靠重力無聲流入數十公里外的農村，至今仍有數千條在中亞與伊朗運轉。",
      en: "To keep irrigation water from evaporating under desert sun, Persian engineers dug gently sloped underground tunnels called qanats from mountain aquifers to distant villages. Gravity-fed without pumps, thousands still flow across Iran today."
    },
    source: {
      zh: "約西元前 1000 年 · 伊朗高原 · 坎兒井（Qanat）系統",
      en: "c. 1st millennium BCE · Iranian Plateau · Qanat aqueducts"
    },
    query: "Persian qanat underground aqueduct gravity irrigation UNESCO Iran"
  },
  {
    id: "hagia-sophia-pendentive-dome",
    year: "537",
    tag: "history",
    title: {
      zh: "皇帝請兩位數學物理學者蓋教堂，用四片三角弧石把圓頂架在方廳上",
      en: "Two Mathematicians Solved How to Float a Giant Round Dome Over a Square"
    },
    story: {
      zh: "拜占庭皇帝查士丁尼捨棄傳統匠師，改任物理與幾何學者安提米烏斯與伊西多爾重建聖索菲亞。他們以四枚曲面三角形「帆拱」巧妙承接巨型圓頂重量，配合底部四十扇圓窗，營造出彷彿懸浮半空的穹頂。",
      en: "Emperor Justinian tapped mathematicians Anthemius of Tralles and Isidore of Miletus to build Hagia Sophia in 537 CE. Using four curved triangular pendentives to support a circular dome on a square base—ringed by 40 windows—it seemed to float in air."
    },
    source: {
      zh: "537 CE · 君士坦丁堡（今伊斯坦堡） · Anthemius 與 Isidore",
      en: "537 CE · Constantinople (Istanbul) · Anthemius & Isidore"
    },
    query: "Hagia Sophia 537 Anthemius of Tralles Isidore of Miletus pendentive dome"
  },
  {
    id: "wootz-crucible-steel-india",
    year: "c. 300 BCE",
    tag: "history",
    title: {
      zh: "南印度封閉坩堝熔煉出高碳鋼錠，遠渡中東鍛成傳奇大馬士革刀紋",
      en: "Indian Crucible Steel Became the Legendary Wave-Patterned Damascus Blade"
    },
    story: {
      zh: "古印度南部鐵匠將鐵塊與植物木炭密封於陶土坩堝高溫慢燒，製出高碳均勻的「烏茲鋼」。這些鋼錠沿印度洋航線輸往大馬士革等地鍛打後，呈現流水波紋且兼顧極高硬度與韌性，風靡歐亞逾千年。",
      en: "South Indian metallurgists sealed iron and carbon-rich plants inside clay crucibles to forge wootz steel ingots. Exported across the Indian Ocean and worked in the Middle East, these cakes produced legendary sharp, wave-patterned Damascus blades."
    },
    source: {
      zh: "約西元前 300 年 · 印度南部至敘利亞 · 烏茲鋼（Wootz steel）",
      en: "c. 300 BCE · Southern India to Syria · Wootz crucible steel"
    },
    query: "wootz crucible steel southern India Damascus blade carbon nanotubes"
  },
  {
    id: "shen-kuo-compass-navigation",
    year: "1088",
    tag: "history",
    title: {
      zh: "發現磁針「常微偏東」，比歐洲早四百年寫下地磁偏角紀錄",
      en: "A Song Polymath Noted That Compasses Never Point Exactly North"
    },
    story: {
      zh: "北宋沈括在《夢溪筆談》比較四種懸掛磁針方式，敏銳記錄「磁針常微偏東，不全南也」。同一時代中國遠洋船隻也逐步改靠指南針與星象雙軌導航，徹底改變了季節陰雨時的跨海航行能力。",
      en: "Testing four ways to suspend magnetized needles in 1088, Shen Kuo documented magnetic declination—noting needles always point slightly off true south—centuries before Europe, right as Chinese sea captains adopted compass navigation."
    },
    source: {
      zh: "1088 · 北宋 · 沈括《夢溪筆談》",
      en: "1088 · Northern Song China · Shen Kuo, Dream Pool Essays"
    },
    query: "Shen Kuo 1088 Dream Pool Essays magnetic declination compass navigation"
  },
  {
    id: "mao-kun-zheng-he-chart",
    year: "c. 1425",
    tag: "history",
    title: {
      zh: "摺疊長卷把港口畫成一條直帶，留存鄭和下西洋的牽星與針路秘密",
      en: "A Ribbon-Style Map Preserved Zheng He’s Star-Height Sailing Routes"
    },
    story: {
      zh: "收錄於明末《武備志》的《鄭和航海圖》，用長條展開畫法串連南京至東非海岸數百處地標。圖旁標示指南針方位「針路」與北極星高度「牽星術」，替十五世紀印度洋跨洲遠航留存唯一系統性實測海圖。",
      en: "Surviving inside the Ming military manual Wubei Zhi, the strip-style Mao Kun chart unrolls from Nanjing to East Africa. Annotated with compass bearings and Polaris altitude readings, it preserves the sailing know-how of Zheng He’s treasure fleets."
    },
    source: {
      zh: "15 世紀 / 1621 刊 · 明代《武備志》 · 鄭和航海圖（Mao Kun Map）",
      en: "15th c. / printed 1621 · Wubei Zhi · Mao Kun (Zheng He) Navigation Chart"
    },
    query: "Mao Kun map Wubei Zhi Zheng He star altitude compass sailing chart"
  },
  {
    id: "islamic-astrolabe-sky-calculator",
    year: "c. 9th c.",
    tag: "history",
    title: {
      zh: "手掌大小的黃銅類比電腦，轉兩下就能算出緯度、時間與朝拜方位",
      en: "A Palm-Sized Brass Disk Computed Time, Latitude, and Stars"
    },
    story: {
      zh: "伊斯蘭黃金時代的天文學家改良古希臘平面星盤，將整片星空球面投影蝕刻在可更換的黃銅圓盤上。旅人與學者只需對準太陽或恆星高度，就能迅速查出當地時刻、季節、緯度與麥加方位。",
      en: "Expanding a Greek projection, medieval Islamic astronomers refined the brass astrolabe into a precision handheld computer. Sighting the sun or stars let travelers calculate local time, latitude, star risings, and the direction of prayer."
    },
    source: {
      zh: "約 9 世紀 · 巴格達與科爾多瓦 · 黃銅平面星盤（Astrolabe）",
      en: "c. 9th century · Baghdad & Córdoba · Planispheric Astrolabe"
    },
    query: "Islamic golden age brass astrolabe stereographic projection latitude time"
  },
  {
    id: "polynesian-wayfinding-star-compass",
    year: "c. 1st mill. CE",
    tag: "history",
    title: {
      zh: "沒有羅盤與六分儀，波里尼西亞航海家靠身體感應湧浪航遍半個地球",
      en: "Sensing Ocean Swells and Zenith Stars Settled the Pacific Without Compasses"
    },
    story: {
      zh: "早在歐洲人遠離海岸前千年，波里尼西亞領航員已靠記憶星宿升降點、雲層反射綠光與船體感受島嶼折射湧浪，駕駛雙體獨木舟橫渡數千公里太平洋，將人類居住版圖拓展至夏威夷、復活節島與紐西蘭。",
      en: "Long before European blue-water voyages, Polynesian navigators crossed thousands of kilometers of open Pacific without metal instruments—reading star paths, cloud tint, sea birds, and island-reflected swells to settle Hawaii, Rapa Nui, and Aotearoa."
    },
    source: {
      zh: "約西元 1000 年前 · 太平洋大洋洲 · 波里尼西亞無儀器導航（Wayfinding）",
      en: "c. 1st millennium CE · Oceania, Pacific · Polynesian Wayfinding"
    },
    query: "Polynesian wayfinding star compass ocean swells navigation Pacific"
  },
  {
    id: "malacca-monsoon-trade-clock",
    year: "15th c.",
    tag: "history",
    title: {
      zh: "會準時轉向的印度洋季風，把麻六甲海峽變成歐亞船隊的候車月台",
      en: "Reversing Monsoon Winds Turned Malacca Into Asia’s Maritime Waiting Room"
    },
    story: {
      zh: "帆船時代跨洋貿易受制於每年兩度翻轉的東北與西南季風，印度、阿拉伯與中國商船往往得在麻六甲避風守候數月等風換向。這段「等風期」催生出多語港口法典與繁榮的香料、瓷器與織品轉運網。",
      en: "Before steamships, merchant fleets riding India’s and China’s reversing monsoon winds converged on the Strait of Malacca to wait months for the wind to turn. That enforced layover fostered cosmopolitan trade codes across maritime Asia."
    },
    source: {
      zh: "15 世紀 · 麻六甲海峽 · 麻六甲蘇丹國與季風貿易網",
      en: "15th century · Strait of Malacca · Malacca Sultanate monsoon hub"
    },
    query: "Malacca Sultanate 15th century monsoon winds Indian Ocean trade hub"
  },
  {
    id: "hansa-kogge-baltic-trade",
    year: "13th c.",
    tag: "history",
    title: {
      zh: "平底高舷的單桅「柯格船」，讓北歐城鎮聯盟用商約編織波羅的海網",
      en: "Flat-Bottomed Cargo Cogs Stitched Northern Europe’s Guilds Together"
    },
    story: {
      zh: "漢薩同盟的商人並非帝國軍隊，卻靠寬肚平底、能直接搶灘停靠的單桅柯格船，以少數水手載運穀物、木材與醃魚。互惠關稅與共同海商法使呂貝克至倫敦數十座港口形成長達三世紀的貿易共同體。",
      en: "Equipped with wide, flat-bottomed cogs that carried bulk grain and timber with tiny crews and could beach in shallow harbors, Hanseatic towns linked Lübeck to London through shared trade laws for over three centuries."
    },
    source: {
      zh: "13 世紀 · 波羅的海與北海 · 漢薩同盟（Hanseatic League）",
      en: "13th century · Baltic & North Seas · Hanseatic League & Cog"
    },
    query: "Hanseatic League cog ship 13th century Baltic trade Lubeck"
  },
  {
    id: "beemster-polder-windmills",
    year: "1612",
    tag: "history",
    title: {
      zh: "四十三座風車排成接力泵站，五年抽乾荷蘭一座內陸湖造出良田",
      en: "Forty-Three Windmills Drained an Entire Dutch Lake Into Farmland"
    },
    story: {
      zh: "荷蘭水利工程師列赫瓦特策動投資人合作，在比姆斯特湖四周築堤並架設串聯風車陣列，1612 年將七千公頃湖水全數抽排，畫出筆直的棋盤農莊，展現人類大規模改造海岸低地的組織與工程實力。",
      en: "Funded by urban merchants and guided by Jan Adriaanszoon Leeghwater, forty-three windmills working in staged lifts pumped dry the Beemster lake by 1612, turning 7,000 hectares of water into geometric farmland below sea level."
    },
    source: {
      zh: "1607–1612 · 荷蘭北荷蘭省 · Jan Adriaanszoon Leeghwater 與 Beemster",
      en: "1607–1612 · North Holland · Jan Adriaanszoon Leeghwater & Beemster Polder"
    },
    query: "Beemster polder 1612 Leeghwater 43 windmills drained lake UNESCO"
  },
  {
    id: "amsterdam-stock-exchange-voc",
    year: "1602",
    tag: "history",
    title: {
      zh: "改掉「一趟船結算一次」的舊規，荷蘭東印度公司意外催生現代股市",
      en: "Making Shares Permanent Invented the Modern Stock Market"
    },
    story: {
      zh: "早期海上冒險公司常在航程結束後分完利潤即解散，難以支撐長途基礎投資。1602 年荷蘭東印度公司（VOC）改制為長期鎖定資本、允許投資人在阿姆斯特丹公開轉讓股票，現代證券市場由此萌芽。",
      en: "Earlier voyages liquidated assets after each trip, starving long-range ventures of capital. By locking in permanent capital and letting shareholders trade stakes publicly in Amsterdam, the 1602 VOC gave birth to the modern stock exchange."
    },
    source: {
      zh: "1602 · 荷蘭阿姆斯特丹 · 荷蘭東印度公司（VOC）股票帳簿",
      en: "1602 · Amsterdam, Netherlands · Dutch East India Company (VOC)"
    },
    query: "Amsterdam Stock Exchange 1602 VOC permanent capital shares history"
  },
  {
    id: "venice-quarantine-forty-days",
    year: "1423",
    tag: "history",
    title: {
      zh: "讓可疑商船在島外停留「四十天」，寫下人類「檢疫隔離」一詞起源",
      en: "Holding Ships Offshore for Forty Days Coined the Word “Quarantine”"
    },
    story: {
      zh: "黑死病肆虐後，拉古薩共和國於 1377 年首創登岸前隔離三十天，威尼斯於 1423 年設置首座孤島檢疫院，隨後統一實施四十天「quaranta giorni」隔離期。「quarantine」一詞便從這場理性防疫制度走入世界語言。",
      en: "Following the Black Death, Ragusa introduced a 30-day isolation rule in 1377, and Venice opened the first permanent plague island hospital in 1423 before standardizing 40-day isolation—'quaranta giorni'—giving public health the word 'quarantine.'"
    },
    source: {
      zh: "1377 / 1423 · 克羅埃西亞拉古薩與威尼斯 · Lazzaretto Vecchio",
      en: "1377 / 1423 · Ragusa & Venice · Lazzaretto Vecchio & quaranta giorni"
    },
    query: "Venice quarantine 40 days Ragusa 1377 Lazzaretto Vecchio 1423 quaranta giorni"
  },
  {
    id: "magna-carta-runnymede-charter",
    year: "1215",
    tag: "history",
    title: {
      zh: "原本只撐幾個月就作廢的貴族協議，卻留下「國王也在法律之下」",
      en: "A Broken Feudal Truce Planted the Rule That Kings Must Obey Law"
    },
    story: {
      zh: "1215 年英王約翰與叛變貴族在泰晤士河畔簽署《大憲章》，起初只是平息內戰的權宜妥協，十週後便遭教宗宣告無效。但條文中限制任意徵稅與拘捕的核心精神，數百年後成為全球憲政與人權法案的根芽。",
      en: "Sealed reluctantly by King John at Runnymede in 1215 and annulled by the Pope weeks later, Magna Carta began as a fragile baron’s truce. Yet its clause binding even monarchs to 'law of the land' echoed into modern constitutionalism."
    },
    source: {
      zh: "1215 · 英國蘭尼米德草地 · 英王約翰與《大憲章》",
      en: "1215 · Runnymede, England · King John & Magna Carta"
    },
    query: "Magna Carta June 15 1215 Runnymede annulled rule of law"
  },
  {
    id: "westphalia-peace-sovereignty",
    year: "1648",
    tag: "history",
    title: {
      zh: "三十年宗教混戰燒光歐洲人口後，使節靠多邊和約定下主權外交規矩",
      en: "Exhausted Envoys Replaced Religious Crusade With Sovereign Diplomacy"
    },
    story: {
      zh: "經歷慘烈毀滅的三十年戰爭後，百餘位代表分聚明斯特與奧斯納布呂克兩城反覆斡旋四年，於 1648 年簽署威斯特伐利亞和約，確立領土主權與不干涉原則，奠定近代國際關係與常駐使節體系。",
      en: "After the devastating Thirty Years’ War, over a hundred diplomats negotiated across two Westphalian towns for four years. The 1648 treaties tempered religious warfare with mutual state sovereignty and permanent multilateral diplomacy."
    },
    source: {
      zh: "1648 · 德國明斯特與奧斯納布呂克 · 威斯特伐利亞和約",
      en: "1648 · Münster & Osnabrück, Germany · Peace of Westphalia"
    },
    query: "Peace of Westphalia 1648 Munster Osnabruck sovereignty diplomacy"
  },
  {
    id: "first-geneva-convention-dunant",
    year: "1864",
    tag: "history",
    title: {
      zh: "原本只為洽談生意的商人撞見血腥戰場，轉身推動首部日內瓦公約",
      en: "A Businessman Who Stumbled Onto a Battlefield Sparked the Geneva Convention"
    },
    story: {
      zh: "瑞士商人亨利・杜南 1859 年赴義大利找拿破崙三世談水利投資，卻路過屍橫遍野的索爾費里諾戰場。目睹數萬傷兵無人救治讓他傾力寫書奔走，促成紅十字運動與 1864 年首部中立醫療救護國際公約。",
      en: "Seeking Napoleon III on a business trip in 1859, Swiss merchant Henry Dunant instead witnessed 40,000 wounded left untended at Solferino. Organizing local care and publishing his memoirs catalyzed both the Red Cross and the 1864 Geneva Convention."
    },
    source: {
      zh: "1859 / 1864 · 義大利索爾費里諾 / 瑞士日內瓦 · Henry Dunant",
      en: "1859 / 1864 · Solferino / Geneva · Henry Dunant"
    },
    query: "Henry Dunant Solferino 1859 First Geneva Convention 1864 Red Cross"
  },
  {
    id: "fresnel-lens-lighthouse-glass",
    year: "1822",
    tag: "history",
    title: {
      zh: "把笨重凸透鏡削成同心階梯玻璃環，讓微弱油燈變成三十公里海標",
      en: "Carving Lenses Into Stepped Rings Turned Weak Lamps Into Ocean Beacons"
    },
    story: {
      zh: "十九世紀初燈塔油燈大半光線四散浪費在海天之間。法國物理學者菲涅耳受託改良燈塔，將實心厚鏡改削為輕薄同心稜鏡環，把逾八成光束集中平行射向海平線，大幅降低了沿岸航海的觸礁死亡率。",
      en: "Ordinary lighthouse reflectors wasted most of their flame’s light upward. Augustin-Jean Fresnel carved concentric stepped glass prisms that bent over 80% of a tiny lamp into a sharp horizon beam, slashing shipwreck rates globally from 1823 onward."
    },
    source: {
      zh: "1822–1823 · 法國科爾杜安燈塔 · Augustin-Jean Fresnel",
      en: "1822–1823 · Cordouan Lighthouse, France · Augustin-Jean Fresnel"
    },
    query: "Augustin-Jean Fresnel 1822 1823 stepped lens Cordouan lighthouse"
  },
  {
    id: "suez-canal-maritime-shortcut",
    year: "1869",
    tag: "history",
    title: {
      zh: "鑿開一百六十公里埃及沙地，替歐亞航線省下繞行好望角的數週浪路",
      en: "Cutting a Sandy Isthmus Shaved Weeks Off Every Europe–Asia Voyage"
    },
    story: {
      zh: "經歷十年高強度開挖與龐大勞工死傷，1869 年蘇伊士運河正式貫通地中海與紅海。商船不再需要冒險繞行非洲南端好望角，倫敦至孟買航程幾乎減半，也加速了全球蒸汽輪船與郵電網絡的擴張。",
      en: "Linking the Mediterranean and Red Seas across 160 kilometers of Egyptian desert in 1869, the Suez Canal spared vessels the perilous rounding of Africa’s Cape of Good Hope—nearly halving London–Mumbai routes and speeding global steam trade."
    },
    source: {
      zh: "1869 · 埃及蘇伊士地峽 · Ferdinand de Lesseps 與埃及勞工",
      en: "1869 · Isthmus of Suez, Egypt · Ferdinand de Lesseps & Egyptian laborers"
    },
    query: "Suez Canal opening November 1869 Ferdinand de Lesseps Europe Asia route"
  },
  {
    id: "panama-canal-mosquito-breakthrough",
    year: "1904",
    tag: "history",
    title: {
      zh: "法國人輸給的其實不是高山與泥土，而是蚊子攜帶的黃熱病與瘧疾",
      en: "Controlling Mosquitoes Unlocked the Canal Where Earthmoving Failed"
    },
    story: {
      zh: "法國開鑿巴拿馬運河因熱帶疫病奪走逾兩萬條人命而停擺。美方接手後，軍醫戈加斯採納蚊蟲傳播學說，全面排乾積水、加裝紗窗與噴灑油脂封死孑孓，讓施工人員得以活下來，終於在 1914 年貫通兩洋。",
      en: "French crews abandoned the Panama Canal after yellow fever and malaria killed over 20,000 workers. Starting in 1904, physician William Gorgas drained swamps, screened quarters, and wiped out breeding mosquitoes—making the 1914 completion possible."
    },
    source: {
      zh: "1904–1914 · 巴拿馬地峽 · William Gorgas 與巴拿馬運河工程",
      en: "1904–1914 · Panama Isthmus · William Gorgas"
    },
    query: "William Gorgas 1904 Panama Canal yellow fever mosquito eradication"
  },
  {
    id: "niagara-ac-power-grid",
    year: "1895",
    tag: "history",
    title: {
      zh: "尼加拉瀑布發電廠選用交流電而非直流，替現代城市長距輸電定調",
      en: "Betting on Alternating Current at Niagara Built the Modern Power Grid"
    },
    story: {
      zh: "愛迪生的直流電雖早先商用卻難以跨距送電，幾公里外便損耗殆盡。1895 年尼加拉瀑布愛德華亞當斯電廠採納西屋公司與特斯拉的交流電系統，成功將電力送至三十多公里外水牛城，奠定全球電網架構。",
      en: "Direct current struggled to travel more than a mile without heavy losses. When the Adams Power Plant at Niagara Falls chose Westinghouse and Tesla’s alternating current in 1895—lighting Buffalo 20 miles away—it sealed the global power grid’s design."
    },
    source: {
      zh: "1895–1896 · 美國紐約尼加拉瀑布 · Nikola Tesla 與 George Westinghouse",
      en: "1895–1896 · Niagara Falls, New York · Nikola Tesla & George Westinghouse"
    },
    query: "Niagara Falls Adams Power Plant 1895 1896 AC grid Westinghouse Tesla"
  },
  {
    id: "antarctic-treaty-science-reserve",
    year: "1959",
    tag: "history",
    title: {
      zh: "冷戰最僵持的那幾年，十二國簽約凍結領土主權把南極留給科學",
      en: "Cold War Rivals Froze Borders to Dedicate a Continent to Science"
    },
    story: {
      zh: "1957–1958 國際地球物理年的跨國科考成功化解猜忌，美蘇與其餘十國於 1959 年簽署《南極條約》。這份協議凍結一切領土主張、禁止軍事部署與核試爆，把地球最南端保留為和平與共享研究的淨土。",
      en: "Momentum from the 1957–1958 International Geophysical Year pushed the U.S., USSR, and ten other nations to sign the 1959 Antarctic Treaty—freezing all territorial claims and banning military bases and nuclear tests so science could lead."
    },
    source: {
      zh: "1959 · 美國華盛頓特區 · 南極條約（Antarctic Treaty）",
      en: "1959 · Washington, D.C. · Antarctic Treaty"
    },
    query: "Antarctic Treaty December 1 1959 International Geophysical Year science reserve"
  },
  {
    id: "montreal-protocol-ozone-pact",
    year: "1987",
    tag: "history",
    title: {
      zh: "確認南極上空破洞僅兩年後，全人類罕見聯手淘汰氟氯碳化物",
      en: "Two Years After Confirming the Ozone Hole, Nations Agreed to Heal It"
    },
    story: {
      zh: "1985 年地面紀錄證實臭氧層破洞後，全球各國迅速放下商業拉鋸，於 1987 年簽署《蒙特婁議定書》逐步淘汰破壞臭氧的氟氯碳化物。這項罕見獲得聯合國全體成員批准的條約，使大氣破洞至今已顯著步向修復。",
      en: "Just two years after ground stations confirmed the Antarctic ozone hole, rival economies signed the 1987 Montreal Protocol to phase out CFCs. Universally ratified, it remains one of the fastest, most effective environmental treaties ever executed."
    },
    source: {
      zh: "1987 · 加拿大蒙特婁 · 《蒙特婁議定書》",
      en: "1987 · Montreal, Canada · Montreal Protocol"
    },
    query: "Montreal Protocol September 16 1987 CFCs phase out ozone recovery"
  },
  {
    id: "taiwan-tamsui-fuzhou-cable",
    year: "1887",
    tag: "history",
    title: {
      zh: "鋪通淡水中繼至福州川石山的海底電纜，臺灣自此接進即時電報網",
      en: "A Submarine Cable to Fuzhou Plugged Taiwan Into Instant Global Telegraph"
    },
    story: {
      zh: "1877 年清廷曾試辦臺南至高雄短程陸路電報線；1887 年劉銘傳更委託工程船鋪設淡水至福州川石山約一百一十七海里海底電纜。原本靠帆船耗時數日的海峽軍政商情，第一次在數分鐘內跨海傳達。",
      en: "Following an 1877 overland link between Tainan and Kaohsiung, Taiwan laid its first undersea telegraph cable in 1887 connecting Tamsui to Fuzhou across the Taiwan Strait—compressing days of shipping delay into near-instant messages."
    },
    source: {
      zh: "1887 · 臺灣淡水至福州川石山 · 劉銘傳與大東電報公司",
      en: "1887 · Tamsui, Taiwan to Fuzhou · Liu Mingchuan submarine cable"
    },
    query: "Taiwan submarine telegraph cable 1887 Tamsui Fuzhou Liu Mingchuan"
  },
  {
    id: "diamond-sutra-868-colophon",
    year: "868 CE",
    tag: "history",
    title: {
      zh: "卷尾清楚刻著日期與人名，現存最古雕版印刷書來自唐代孝親發願",
      en: "The Oldest Dated Printed Book Was Commissioned for Someone’s Parents"
    },
    story: {
      zh: "唐咸通九年（西元 868 年）信士王玠為紀念雙親出資刻印《金剛經》，卷末印記「咸通九年四月十五日王玠為二親敬造普施」。扉畫釋迦說法圖刀工極度成熟，證實雕版印刷在東亞早已流行多年。",
      en: "Bearing a clear colophon dated May 11, 868 CE, Wang Jie’s printed Diamond Sutra—sponsored to honor his parents and distributed freely—is the world’s earliest dated complete printed book, with woodwork too refined to be a first attempt."
    },
    source: {
      zh: "868 CE · 唐代（現藏大英圖書館） · 王玠《金剛般若波羅蜜經》",
      en: "868 CE · Tang China (British Library) · Wang Jie’s Diamond Sutra"
    },
    query: "Diamond Sutra 868 CE Wang Jie oldest dated printed book British Library"
  },
  {
    id: "norman-sicily-roger-al-idrisi",
    year: "1154",
    tag: "history",
    title: {
      zh: "基督教國王與穆斯林地理學家耗時十五年，刻出中世紀最精準銀盤地圖",
      en: "A Christian King and Muslim Geographer Crafted a Silver Map of the World"
    },
    story: {
      zh: "西西里諾曼國王羅傑二世與阿拉伯學者伊德里西合作，派人廣訪歐亞非旅人並反覆比對商隊口述。1154 年完成的《魯傑羅之書》與大型銀盤世界圖罕見採「南上北下」繪製，保留中世紀跨文明合作結晶。",
      en: "In 12th-century Sicily, Norman King Roger II funded Muslim cartographer Muhammad al-Idrisi for 15 years to interview travelers from Iberia to India. Finished in 1154, their Tabula Rogeriana engraved a strikingly accurate south-up map on silver."
    },
    source: {
      zh: "1154 · 義大利巴勒莫 · Roger II 與 Muhammad al-Idrisi",
      en: "1154 · Palermo, Sicily · Roger II & Muhammad al-Idrisi"
    },
    query: "Tabula Rogeriana 1154 al-Idrisi Roger II Sicily silver map"
  },
  {
    id: "international-rescue-seed-leningrad",
    year: "1941",
    tag: "history",
    title: {
      zh: "在九百天飢餓圍城裡守著滿屋穀物種子，九名植物學家寧願餓死不吃",
      en: "Starving Botanists Guarded a Room Full of Grain Without Eating a Seed"
    },
    story: {
      zh: "列寧格勒圍城戰期間，數十萬居民陷入絕糧危機，然而瓦維洛夫研究所的科學家卻日夜鎖守數十萬份馬鈴薯、小麥與稻穀樣本。直到戰火停歇，九名研究員餓死於館內，留下的種子卻守護了戰後多國農作基因庫。",
      en: "During the 872-day Siege of Leningrad, scientists at the Vavilov Institute stood watch over rooms packed with edible rice, wheat, and potato samples. Nine starved to death refusing to consume the irreplaceable agricultural archive meant to feed future generations."
    },
    source: {
      zh: "1941–1944 · 蘇聯列寧格勒 · 瓦維洛夫植物研究所",
      en: "1941–1944 · Leningrad, USSR · Vavilov Institute of Plant Industry"
    },
    query: "Vavilov Institute Siege of Leningrad 1941 botanists starved guarding seeds"
  },
  {
    id: "parker-solar-wind-rejected",
    year: "1958",
    tag: "cosmos",
    title: {
      zh: "被兩位審查員退稿的「太陽風」，四年後由太空船證實",
      en: "A Rejected Solar Wind Paper Vindicated Four Years Later"
    },
    story: {
      zh: "尤金·帕克從彗尾背向太陽的線索推論太陽日冕應不斷向外吹出電漿，論文卻遭兩位審查員連環退稿並建議他多讀圖書館。主編錢德拉塞卡力排眾議發表，四年後水手二號真的在行星際迎面量到太陽風。",
      en: "Deductions from comet tails led Eugene Parker to predict a steady plasma wind streaming from the Sun, yet two referees rejected his paper. Editor Subrahmanyan Chandrasekhar published it anyway — and Mariner 2 measured the solar wind four years later."
    },
    source: {
      zh: "1958 · 芝加哥大學《天文物理期刊》 · Eugene Parker & Subrahmanyan Chandrasekhar",
      en: "1958 · Astrophysical Journal, Chicago · Eugene Parker & S. Chandrasekhar"
    },
    query: "Eugene Parker 1958 solar wind paper rejected Chandrasekhar Mariner 2"
  },
  {
    id: "olbers-dark-night-paradox",
    year: "1823",
    tag: "cosmos",
    title: {
      zh: "夜晚的天空竟然是黑的，暴露出宇宙曾有一個起點",
      en: "The Simple Mystery of Why Night Is Dark"
    },
    story: {
      zh: "若宇宙真的無限寬廣、永恆存在又布滿恆星，那每一條視線終究會撞上某顆星辰，黑夜理當亮如白晝。奧伯斯提出這個看似天真的疑問後，天文學才一步步逼近宇宙年齡有限與星系膨脹的真相。",
      en: "If the cosmos were infinite, eternal, and evenly filled with stars, every sightline would hit a star and night would blaze like noon. Heinrich Olbers sharpened this puzzle, pointing science toward a finite, expanding universe."
    },
    source: {
      zh: "1823 · 德國不萊梅 · Heinrich Wilhelm Olbers（延續克卜勒與哈雷提問）",
      en: "1823 · Bremen, Germany · Heinrich Wilhelm Olbers"
    },
    query: "Olbers paradox 1823 dark night sky finite expanding universe"
  },
  {
    id: "mossbauer-recoilless-gamma",
    year: "1958",
    tag: "physics",
    title: {
      zh: "把樣本冰冷到低溫，伽瑪射線吸收尖峰竟反常暴增",
      en: "Cooling a Crystal Made Its Gamma Resonance Spike"
    },
    story: {
      zh: "博士生穆斯堡爾原想靠降低銥晶體溫度來減弱伽瑪射線吸收雜訊，讀數卻不降反升，一度以為儀器出故障。原來在低溫晶格裡反衝動量被整塊晶體接走，誕生了能測出重力紅移的穆斯堡爾效應。",
      en: "Doctoral student Rudolf Mössbauer chilled an iridium target expecting weaker gamma absorption noise, only to see absorption jump unexpectedly. The whole crystal lattice was absorbing recoil, yielding a resonant tool sensitive enough to measure Earth's gravitational redshift."
    },
    source: {
      zh: "1958 · 德國海德堡 · Rudolf Mössbauer（1961 諾貝爾物理學獎）",
      en: "1958 · Heidelberg, Germany · Rudolf Mössbauer (1961 Nobel Prize)"
    },
    query: "Rudolf Mossbauer 1958 recoilless gamma ray emission iridium"
  },
  {
    id: "gmr-thin-film-resistance",
    year: "1988",
    tag: "physics",
    title: {
      zh: "把鐵與鉻削成奈米千層派，微小磁場竟然讓電阻對折",
      en: "Nanoscale Metal Sandwiches Slashed Resistance in Half"
    },
    story: {
      zh: "費爾與格林貝格各自將鐵層與非磁性鉻層堆疊成僅數原子厚的薄膜並施加磁場，沒料到電流阻力竟驟降遠超以往效應十數倍。「巨磁阻效應」很快讓硬碟容量在十年內飆升千倍。",
      en: "Stacking iron and chromium layers just atoms thick, Albert Fert and Peter Grünberg independently saw electrical resistance drop dramatically under a modest magnetic field. Giant magnetoresistance unlocked modern high-density hard-drive heads."
    },
    source: {
      zh: "1988 · 法國奧賽與德國于利希 · Albert Fert & Peter Grünberg（2007 諾貝爾物理學獎）",
      en: "1988 · Orsay & Jülich · Albert Fert & Peter Grünberg (2007 Nobel Prize)"
    },
    query: "giant magnetoresistance 1988 Albert Fert Peter Grunberg iron chromium"
  },
  {
    id: "casimir-vacuum-plates",
    year: "1948",
    tag: "physics",
    title: {
      zh: "研究工業乳液為何結塊，卻算出兩片真空金屬板會互相吸引",
      en: "Studying Paint Emulsions Revealed Forces Inside Empty Space"
    },
    story: {
      zh: "荷蘭物理學家卡西米爾在飛利浦協助解決膠體凝結難題時，順手推算兩塊距離極近的金屬平行板之間的量子場漲落。他發現什麼都沒放的真空竟然會把兩塊板輕輕推在一起，1997 年獲精密實測證實。",
      en: "While investigating why colloidal suspensions clumped at Philips Labs, Hendrik Casimir calculated quantum fluctuations between two uncharged plates in a vacuum. Empty space itself nudges them together — confirmed precisely in 1997."
    },
    source: {
      zh: "1948 · 荷蘭恩荷芬飛利浦實驗室 · Hendrik Casimir",
      en: "1948 · Philips Research Labs, Eindhoven · Hendrik Casimir"
    },
    query: "Hendrik Casimir 1948 vacuum plates effect colloids Philips"
  },
  {
    id: "aharonov-bohm-phase",
    year: "1959",
    tag: "physics",
    title: {
      zh: "電子從頭到尾沒碰過磁場，干涉條紋卻悄悄偏了位",
      en: "Electrons Shifted Without Ever Touching the Magnetic Field"
    },
    story: {
      zh: "阿哈羅諾夫與玻姆提出反直覺預言：只要將磁場完全封進細長螺線管內，讓電子繞過外部零磁場空間，它的量子相位依然會受到電磁位能偏移影響。這個效應證明「位」不只是數學替身而是物理實體。",
      en: "Yakir Aharonov and David Bohm predicted electrons bypassing a fully enclosed magnet would still shift their interference pattern despite never encountering the field itself — proving electromagnetic potentials carry real quantum weight."
    },
    source: {
      zh: "1959 · 英國布里斯托大學 · Yakir Aharonov & David Bohm",
      en: "1959 · University of Bristol · Yakir Aharonov & David Bohm"
    },
    query: "Aharonov Bohm effect 1959 solenoid magnetic potential interference"
  },
  {
    id: "aspect-bell-inequality-test",
    year: "1982",
    tag: "physics",
    title: {
      zh: "巴黎地下室的快速偏振開關，宣告愛因斯坦的局域假設落敗",
      en: "Fast Switches in Paris Ruled Out Hidden Local Scripts"
    },
    story: {
      zh: "愛因斯坦曾懷疑量子糾纏背後藏著尚未發現的「局域隱變數」。阿斯佩在巴黎設計出飛行途中高速切換偵測器的光子實驗，結果明顯違反貝爾不等式，正式為量子通訊與量子密碼學奠基。",
      en: "Testing whether entangled particles secretly carried pre-written local instructions, Alain Aspect switched analyzer settings mid-flight in Paris. The photons defied Bell's inequality, helping launch modern quantum information science."
    },
    source: {
      zh: "1982 · 法國奧賽光學研究所 · Alain Aspect 團隊（2022 諾貝爾物理學獎）",
      en: "1982 · Institut d'Optique, Orsay · Alain Aspect et al. (2022 Nobel Prize)"
    },
    query: "Alain Aspect 1982 Bell inequality experiment Orsay entangled photons"
  },
  {
    id: "zsm5-zeolite-methanol-gas",
    year: "1972",
    tag: "chemistry",
    title: {
      zh: "本想把甲醇混進原料測試，沸石孔洞卻吐出了純汽油",
      en: "Testing Methanol in a Tiny Mineral Pore Yielded Gasoline"
    },
    story: {
      zh: "美孚石油團隊嘗試用合成沸石 ZSM-5 催化甲醇與異丁烷反應，卻驚訝看見碳氫分子在五埃級孔道裡自行重排成幾乎純粹的高辛烷值汽油。這個副反應意外打通了不靠原油製油的 MTG 工藝。",
      en: "Feeding methanol through synthetic zeolite ZSM-5 to upgrade other chemicals, Mobil chemists were startled to see gasoline-range hydrocarbons pour straight out of the sub-nanometer pores — launching methanol-to-gasoline catalysis."
    },
    source: {
      zh: "1972 · 紐澤西州美孚研究實驗室 · Clarence Chang & Anthony Silvestri",
      en: "1972 · Mobil R&D, New Jersey · Clarence Chang & Anthony Silvestri"
    },
    query: "ZSM-5 zeolite methanol to gasoline 1972 Mobil Chang Silvestri"
  },
  {
    id: "grignard-magnesium-flask",
    year: "1900",
    tag: "chemistry",
    title: {
      zh: "把容易起火的鋅粉換成鎂屑，開啟有機化學百年萬用工具",
      en: "Swapping Magnesium Shavings for Zinc Built a Synthesis Workhorse"
    },
    story: {
      zh: "法國研究生格里尼亞在里昂做有機合成時想避免難以處理的鋅試劑，改投鎂屑進乙醚溶劑卻發現整塊金屬順暢溶解。這類「格氏試劑」從此讓化學家能精準拼出新的碳—碳鍵。",
      en: "Seeking a gentler alternative to tricky zinc compounds in Lyon, graduate student Victor Grignard dropped magnesium turnings into ether and watched them dissolve cleanly. Grignard reagents became a cornerstone of carbon-carbon bond building."
    },
    source: {
      zh: "1900 · 法國里昂大學 · Victor Grignard（1912 諾貝爾化學獎）",
      en: "1900 · University of Lyon · Victor Grignard (1912 Nobel Prize)"
    },
    query: "Victor Grignard 1900 magnesium reagent ether Lyon Nobel"
  },
  {
    id: "spemann-newt-hair-loop",
    year: "1903",
    tag: "biology",
    title: {
      zh: "用一條嬰兒頭髮勒緊蠑螈卵，兩半竟然長成兩隻完整小蠑螈",
      en: "One Baby Hair Loop Split a Newt Egg Into Two Lives"
    },
    story: {
      zh: "胚胎學家史佩曼沒有精密顯微切刀，乾脆摘下一根嬰兒細髮輕輕套住兩細胞期的蠑螈胚胎收緊。被拆開的兩側竟然各自長成健全幼體，證明早期細胞命運並非死板寫死而是動態誘導。",
      en: "Lacking micro-scalpels, Hans Spemann tied a baby's hair into a tiny noose around a two-cell salamander embryo. When pulled apart, both halves grew into complete larvae — proving early cells respond to dynamic developmental cues."
    },
    source: {
      zh: "1903 · 德國符茲堡大學 · Hans Spemann（1935 諾貝爾生醫獎）",
      en: "1903 · University of Würzburg · Hans Spemann (1935 Nobel Prize)"
    },
    query: "Hans Spemann 1903 baby hair loop salamander embryo twinning"
  },
  {
    id: "hubel-wiesel-visual-stripe",
    year: "1958",
    tag: "biology",
    title: {
      zh: "圓點光束怎麼照都安靜，玻璃幻燈片邊緣卻讓神經爆裂放電",
      en: "Dots Left Visual Cells Silent — Only a Slide Edge Fired Them"
    },
    story: {
      zh: "休伯爾與維澤爾耗了數小時對貓咪視網膜投射亮點卻幾乎喚不醒皮質細胞，直到替換玻璃幻燈片的暗邊斜斜掃過螢幕，揚聲器突然爆出連串劈啪放電聲，揭開大腦靠偵測輪廓邊緣看世界。",
      en: "Projecting bright dots for hours barely nudged neurons in a cat's visual cortex. Only when the faint dark edge of a glass slide slipped across the projector did the cell erupt — exposing how brains detect oriented edges."
    },
    source: {
      zh: "1958 · 約翰霍普金斯大學 · David Hubel & Torsten Wiesel（1981 諾貝爾生醫獎）",
      en: "1958 · Johns Hopkins University · David Hubel & Torsten Wiesel"
    },
    query: "Hubel Wiesel 1958 cat visual cortex glass slide edge orientation"
  },
  {
    id: "witt-spider-web-caffeine",
    year: "1948",
    tag: "biology",
    title: {
      zh: "想讓蜘蛛別在凌晨織網，卻看見咖啡因拆亂了幾何圓網",
      en: "Trying to Shift a Spider's Bedtime Exposed Geometric Distortion"
    },
    story: {
      zh: "動物學家想拍蜘蛛織網卻苦於牠總在黎明前動工，於是請藥理學家彼得·維特餵食一點刺激物試圖調整時間。蜘蛛依舊準時起床，但織出的網竟變得畸形破碎，意外開啟以蜘蛛網測驗神經藥效的方法。",
      en: "To spare a zoologist dawn vigils, pharmacologist Peter Witt dosed garden spiders hoping they would spin later in the day. They kept their usual hour, yet wove bizarrely skewed webs — spawning a sensitive assay for neuroactive compounds."
    },
    source: {
      zh: "1948 · 德國圖賓根大學 · Peter N. Witt & Hans M. Peters",
      en: "1948 · University of Tübingen · Peter N. Witt & Hans M. Peters"
    },
    query: "Peter Witt 1948 spider web drugs caffeine geometry Tubingen"
  },
  {
    id: "naked-mole-rat-eusocial",
    year: "1977",
    tag: "biology",
    title: {
      zh: "先在黑板推測有「像螞蟻的哺乳類」，非洲地底真的住著一窩",
      en: "An Evolutionary Prediction Found Ant-Like Mammals Underground"
    },
    story: {
      zh: "演化生物學家亞歷山大在課堂推演：若存在高度安全的地下隧道與龐大塊莖糧倉，哺乳類也可能演化出只有單一母王繁殖的真社會結構。聽講學者指出非洲裸鼴鼠的行徑簡直分毫不差，隨後證實為首例。",
      en: "Richard Alexander predicted on paper that safe underground burrows could evolve a mammal living like bees or ants, with a single breeding queen. Audience hints led him straight to East African naked mole-rats — confirming the first eusocial mammal."
    },
    source: {
      zh: "1977–1981 · 密西根大學與肯亞野外研究 · Richard Alexander & Jennifer Jarvis",
      en: "1977–1981 · University of Michigan & Kenya · Richard Alexander & Jennifer Jarvis"
    },
    query: "naked mole rat eusocial 1977 1981 Richard Alexander Jennifer Jarvis"
  },
  {
    id: "mimosa-pudica-habituation",
    year: "2014",
    tag: "biology",
    title: {
      zh: "摔了好幾次都沒受傷的含羞草，竟然學會不用再合上葉子",
      en: "Mimosa Plants Learned a Harmless Drop Was Not Worth Closing"
    },
    story: {
      zh: "加格利亞諾將含羞草重複從十五公分高輕落進泡棉而不傷及葉片，前幾次牠敏捷縮合，數十次後卻逐漸放開不再反應，但輕撫時仍立刻捲縮。這證明沒有神經系統的植物一樣能長期習慣化區分虛驚。",
      en: "Dropping potted mimosa plants gently onto foam without harm, Monica Gagliano watched leaves stop folding after repeated falls — yet they still snapped shut to touch. Even without brains, plants display selective habituation."
    },
    source: {
      zh: "2014 · 西澳大學（《Oecologia》） · Monica Gagliano 團隊",
      en: "2014 · University of Western Australia (Oecologia) · Monica Gagliano et al."
    },
    query: "Monica Gagliano 2014 Mimosa pudica habituation drop learning Oecologia"
  },
  {
    id: "krebs-citric-acid-cycle",
    year: "1937",
    tag: "biology",
    title: {
      zh: "遭《Nature》退稿的這張代謝圓圈，寫進了全球每一本生物課本",
      en: "The Metabolic Loop Rejected by Nature Entered Every Textbook"
    },
    story: {
      zh: "漢斯·克雷布斯在英國追蹤鴿胸肌消耗檸檬酸的速率時，發現細胞並不是直線燃燒糖分，而是繞著一座再生循環轉圈。論文最初遭《Nature》以版面不足婉拒，最終卻成為細胞呼吸的經典核心。",
      en: "Tracking how pigeon breast muscle burned citrate in Sheffield, Hans Krebs saw sugar breakdown ran in a regenerative loop rather than a line. Briefly turned down by Nature for space, the citric acid cycle became biochemistry's centerpiece."
    },
    source: {
      zh: "1937 · 英國謝菲爾德大學（《Enzymologia》） · Hans Krebs（1953 諾貝爾獎）",
      en: "1937 · University of Sheffield (Enzymologia) · Hans Krebs (1953 Nobel Prize)"
    },
    query: "Hans Krebs 1937 citric acid cycle rejected Nature pigeon muscle"
  },
  {
    id: "mitchell-chemiosmosis-barn",
    year: "1961",
    tag: "biology",
    title: {
      zh: "離開大學躲進鄉間莊園實驗室，證實細胞像水壩一樣發電",
      en: "An Independent Lab Proved Cells Generate Power Like a Dam"
    },
    story: {
      zh: "主流生化學家長期尋找一種並不存在的「高能化學中間體」來解釋 ATP 合成。彼得·米契爾轉往康瓦爾舊莊園自辦實驗室，力主細胞其實是把質子泵出膜外築成電化學水庫再驅動渦輪，最終獲得諾貝爾獎。",
      en: "Biochemists hunted for years for a mythical chemical link powering ATP synthesis. Leaving academia to convert a Cornwall manor into a lab, Peter Mitchell proved cells actually pump protons across membranes like water behind a dam."
    },
    source: {
      zh: "1961 · 英國愛丁堡與康瓦爾格林恩研究所 · Peter Mitchell（1978 諾貝爾化學獎）",
      en: "1961 · Glynn Research, Cornwall · Peter Mitchell (1978 Nobel Prize)"
    },
    query: "Peter Mitchell 1961 chemiosmotic hypothesis ATP proton gradient Glynn"
  },
  {
    id: "tinbergen-red-dot-gull",
    year: "1951",
    tag: "biology",
    title: {
      zh: "紙板畫上一粒誇張紅點，竟然比親鳥的嘴巴更讓雛鳥拼命啄",
      en: "A Cardboard Stripe With a Red Dot Outperformed Mother Gulls"
    },
    story: {
      zh: "尼古拉斯·廷伯根研究銀鷗育雛時，用簡陋硬紙板測試什麼刺激能喚起幼鳥討食。沒想到只畫上粗紅線條的假棒竟比真實鳥喙更能引發瘋狂啄食，揭開動物神經裡「超常刺激」的本能捷徑。",
      en: "Holding cardboard cutouts near newborn herring gull chicks, Nikolaas Tinbergen found a thin red stick with bold white bands drew more frantic pecking than a real parent's bill — uncovering supernormal stimuli in innate behavior."
    },
    source: {
      zh: "1951 · 荷蘭與牛津大學 · Nikolaas Tinbergen（1973 諾貝爾生醫獎）",
      en: "1951 · Oxford & Leiden · Nikolaas Tinbergen (1973 Nobel Prize)"
    },
    query: "Nikolaas Tinbergen 1951 herring gull chick red spot supernormal stimulus"
  },
  {
    id: "carson-silent-spring-birds",
    year: "1962",
    tag: "biology",
    title: {
      zh: "一封抱怨後院鳥鳴消失的家書，推動全球環保法與禁用 DDT",
      en: "A Letter About Dead Robins Sparked Modern Environmental Law"
    },
    story: {
      zh: "1958 年一位讀者來信提到噴灑殺蚊 DDT 後，麻州保護區裡的知更鳥紛紛倒下。海洋生物學家瑞秋·卡森歷經四年蒐證寫成《寂靜的春天》，第一次讓公眾明白合成農藥會沿著食物鏈悄然累積。",
      en: "A friend's 1958 letter lamenting dead robins after aerial DDT spraying pushed marine biologist Rachel Carson to investigate chemical bioaccumulation. Silent Spring prompted global ecology awareness and sweeping pesticide bans."
    },
    source: {
      zh: "1962 · 美國馬里蘭州 · Rachel Carson（《寂靜的春天》）",
      en: "1962 · Silver Spring, Maryland · Rachel Carson (Silent Spring)"
    },
    query: "Rachel Carson 1962 Silent Spring DDT letter Olga Huckins robins"
  },
  {
    id: "macarthur-wilson-island-math",
    year: "1963",
    tag: "biology",
    title: {
      zh: "攤開世界各地小島鳥類名冊，看見面積與距離寫出的生態公式",
      en: "Island Bird Checklists Revealed a Simple Math of Diversity"
    },
    story: {
      zh: "麥克阿瑟與威爾遜在筆記上對比不同面積與離岸距離的島嶼物種數，驚訝發現生命多樣性並非靜止清單，而是「遷入率」與「滅絕率」動態拉鋸的平衡點，奠定自然保育區設計理論。",
      en: "Comparing bird counts across islands of varying size and isolation, Robert MacArthur and E. O. Wilson saw biodiversity holds at a dynamic balance of immigration and extinction — transforming how nature reserves are designed."
    },
    source: {
      zh: "1963 · 普林斯頓與哈佛大學 · Robert MacArthur & E. O. Wilson",
      en: "1963 · Princeton & Harvard · Robert MacArthur & E. O. Wilson"
    },
    query: "MacArthur Wilson 1963 island biogeography equilibrium migration extinction"
  },
  {
    id: "gould-eldredge-snails",
    year: "1972",
    tag: "biology",
    title: {
      zh: "岩層裡總是缺席的「平滑過渡化石」，其實是演化的常態節奏",
      en: "Missing Gradual Fossils Turned Out to Be Evolution's Real Beat"
    },
    story: {
      zh: "古生物學家常將「找不到中間型化石」歸咎於地層保存不全。艾爾德里奇與古爾德檢視三葉蟲與陸生蝸牛序列後主張：物種往往維持數百萬年幾乎不變，只在隔離環境下急劇躍變分化。",
      en: "Paleontologists long blamed missing transitional forms on incomplete rock records. Examining trilobites and snails, Niles Eldredge and Stephen Jay Gould argued lineages actually stay stable for millions of years before shifting rapidly in isolation."
    },
    source: {
      zh: "1972 · 美國自然歷史博物館與哈佛大學 · Niles Eldredge & Stephen Jay Gould",
      en: "1972 · AMNH & Harvard · Niles Eldredge & Stephen Jay Gould"
    },
    query: "Eldredge Gould 1972 punctuated equilibrium trilobites land snails"
  },
  {
    id: "schwann-cell-theory-dinner",
    year: "1838",
    tag: "biology",
    title: {
      zh: "兩位學者晚餐交換顯微鏡見聞，瞬間認出動植物共用同一種積木",
      en: "A Dinner Conversation United Plants and Animals Under One Unit"
    },
    story: {
      zh: "1838 年秋，植物學家許萊登在柏林餐敘提到植物組織裡的顯微細胞核，生理學家許旺腦中猛然閃過剛看過的蝌蚪脊索切片——兩者竟如出一轍！人類自此確立所有生命皆由細胞構成。",
      en: "Over dinner in Berlin, botanist Matthias Schleiden described distinct nuclei inside plant cells, reminding physiologist Theodor Schwann of identical structures he had just drawn in tadpole tissue. Cell theory united all living organisms."
    },
    source: {
      zh: "1838–1839 · 德國柏林 · Matthias Schleiden & Theodor Schwann",
      en: "1838–1839 · Berlin · Matthias Schleiden & Theodor Schwann"
    },
    query: "Schleiden Schwann 1838 1839 dinner cell theory tadpole notochord"
  },
  {
    id: "virchow-cells-from-cells",
    year: "1855",
    tag: "biology",
    title: {
      zh: "一句「一切細胞皆來自細胞」，剪斷了生命憑空冒出的最後想像",
      en: "One Aphorism Ended the Myth That Cells Crystallize From Fluid"
    },
    story: {
      zh: "連最早的細胞學說也曾以為新細胞像糖晶體般從體液自己凝結。病理學家菲爾紹整理發炎與腫瘤組織切片並寫下 Omnis cellula e cellula，將現代癌症與疾病本質牢牢綁上細胞分裂。",
      en: "Even early cell theory assumed new cells crystallized freely from body fluid. Pulling together microscopic pathology observations, Rudolf Virchow popularized 'Omnis cellula e cellula' — every cell arises from a preexisting cell."
    },
    source: {
      zh: "1855 · 德國符茲堡大學 · Rudolf Virchow（延續 Robert Remak 觀察）",
      en: "1855 · University of Würzburg · Rudolf Virchow (following Robert Remak)"
    },
    query: "Rudolf Virchow 1855 omnis cellula e cellula cellular pathology"
  },
  {
    id: "lovelock-ecd-pesticide-trace",
    year: "1957",
    tag: "earth",
    title: {
      zh: "替實驗室做的空氣偵測器太靈敏，反替全球農藥殘留打開眼睛",
      en: "A Hyper-Sensitive Air Sniffer Exposed Hidden Global Chemicals"
    },
    story: {
      zh: "獨立發明家詹姆斯·洛夫洛克原只打算製作能抓出極微量空氣示蹤劑的儀器，結果電子捕獲偵測器（ECD）靈敏度高到能偵測兆分之一含鹵素分子。後來正是這具小裝置測出偏遠企鵝體內的農藥與平流層氟氯碳化物。",
      en: "Building a compact detector simply to track faint indoor airflows, James Lovelock stumbled onto the electron capture detector — sensitive enough to sniff halogen molecules at parts per trillion, exposing DDT and CFCs worldwide."
    },
    source: {
      zh: "1957 · 英國倫敦國家醫學研究院 · James Lovelock",
      en: "1957 · National Institute for Medical Research, London · James Lovelock"
    },
    query: "James Lovelock 1957 electron capture detector ECD CFC DDT"
  },
  {
    id: "peoria-cantaloupe-penicillin",
    year: "1943",
    tag: "medicine",
    title: {
      zh: "實驗員在菜市場挑回一顆爛香瓜，救了二戰前線的量產難題",
      en: "A Moldy Market Cantaloupe Solved Mass Penicillin Production"
    },
    story: {
      zh: "弗萊明原株青黴菌產量太低，無法支應戰時大量需求。美國皮奧里亞農業實驗室動員搜尋全球泥土與蔬果，最後竟然由助理瑪麗·亨特在當地雜貨店捧回的發霉香瓜上，找到產量暴增兩百倍的超級菌株。",
      en: "Fleming's original mold made too little penicillin for wartime scale. After testing soil worldwide, researchers in Peoria hit gold on a moldy cantaloupe carried in from a local market by assistant Mary Hunt — boosting yields dramatically."
    },
    source: {
      zh: "1943 · 美國伊利諾州皮奧里亞農業研究實驗室 · Mary Hunt & NRRL 團隊",
      en: "1943 · Peoria USDA Lab, Illinois · Mary Hunt & NRRL team"
    },
    query: "Mary Hunt Peoria 1943 moldy cantaloupe penicillin NRRL 1951"
  },
  {
    id: "koller-cocaine-eye-anesthesia",
    year: "1884",
    tag: "medicine",
    title: {
      zh: "把藥粉舔麻舌頭那瞬間，想通了無痛眼科手術的鑰匙",
      en: "A Numb Tongue Inspired Painless Eye Surgery"
    },
    story: {
      zh: "維也納年輕醫師卡爾·科勒想解決全身麻醉後嘔吐會弄裂傷口的眼科難題。讀到友人佛洛伊德試用古柯鹼的筆記並親口覺得舌尖發麻後，他立刻點進蛙眼與自己眼中測試，成功促成史上首例局部麻醉。",
      en: "Determined to avoid general anesthesia's vomiting risk during delicate eye operations, Karl Koller noticed cocaine numbed his tongue while testing samples with Sigmund Freud. Drops tested on a frog eye launched local anesthesia."
    },
    source: {
      zh: "1884 · 奧地利維也納總醫院 · Karl Koller",
      en: "1884 · Vienna General Hospital · Karl Koller"
    },
    query: "Karl Koller 1884 cocaine local anesthesia eye surgery Vienna Freud"
  },
  {
    id: "yalow-insulin-radioimmunoassay",
    year: "1959",
    tag: "medicine",
    title: {
      zh: "原想測胰島素消失多快，卻發明出抓得到兆分之一荷爾蒙的方法",
      en: "Tracking Insulin Gave Medicine a Ruler for Tiny Hormones"
    },
    story: {
      zh: "羅莎琳·耶洛與索羅門·伯森為證實成人糖尿病患體內胰島素是否加速分解，意外發現病患血液竟然帶有抗胰島素抗體。兩人順勢打造出「放射免疫分析法」且拒不申請專利，讓全球醫院都能精準量測激素。",
      en: "Testing whether adults with diabetes broke down insulin faster, Rosalyn Yalow and Solomon Berson unexpectedly found insulin antibodies in patients' blood. Refusing to patent their radioimmunoassay opened precise hormone testing worldwide."
    },
    source: {
      zh: "1959 · 紐約布朗克斯退伍軍人醫院 · Rosalyn Yalow & Solomon Berson（1977 諾貝爾獎）",
      en: "1959 · Bronx VA Hospital, New York · Rosalyn Yalow & Solomon Berson"
    },
    query: "Rosalyn Yalow Solomon Berson 1959 radioimmunoassay insulin antibodies"
  },
  {
    id: "starzl-liver-transplant-milestone",
    year: "1967",
    tag: "medicine",
    title: {
      zh: "在全數早期患者失敗後重寫免疫策略，迎來首例存活的肝移植",
      en: "After Repeated Setbacks, the First Long-Term Liver Transplant Worked"
    },
    story: {
      zh: "肝臟血管極度繁雜且容易劇烈排斥，1960 年代醫界一度視肝臟移植為不可能任務。湯瑪斯·史達茲暫停數年重整免疫抑制與保存技術，1967 年成功為一名幼童完成手術並存活超過一年，開啟器官移植新紀元。",
      en: "After early attempts failed in the face of complex vessels and fierce rejection, many surgeons deemed liver transplantation hopeless. Refining immunosuppression and preservation, Thomas Starzl achieved the first extended survival in 1967."
    },
    source: {
      zh: "1967 · 美國科羅拉多大學醫院 · Thomas E. Starzl",
      en: "1967 · University of Colorado Hospital, Denver · Thomas Starzl"
    },
    query: "Thomas Starzl 1967 first successful liver transplant Denver"
  },
  {
    id: "tonga-lamb-wave-global-pressure",
    year: "2022",
    tag: "earth",
    title: {
      zh: "海底火山噴出無聲氣壓波，繞著地球轉了四圈還被手機錄到",
      en: "An Underwater Eruption Sent a Pressure Wave Looping Earth"
    },
    story: {
      zh: "2022 年東加洪阿湯加海底火山猛烈噴發，除了驚人巨響外更激發貼近地表前進的大氣蘭姆波。數小時後全球數千座氣象站與個人室內氣壓感測器同步出現整齊鋸齒跳動，堪稱數位時代最強地球氣壓實驗。",
      en: "When Hunga Tonga erupted underwater in January 2022, it launched an atmospheric Lamb wave that raced around the globe multiple times. Weather stations and even home barometers logged crisp pressure spikes across every continent."
    },
    source: {
      zh: "2022 · 南太平洋東加王國 · Hunga Tonga–Hunga Haʻapai 觀測網（《Science》）",
      en: "2022 · Tonga · Hunga Tonga–Hunga Ha'apai global observations (Science)"
    },
    query: "Hunga Tonga 2022 Lamb wave atmospheric pressure global barometer Science"
  },
  {
    id: "mantell-iguanodon-teeth",
    year: "1822",
    tag: "earth",
    title: {
      zh: "路邊碎石堆裡拾獲的奇異巨齒，替人類認識了吃植物的恐龍",
      en: "Giant Teeth in Road Gravel Unveiled Plant-Eating Dinosaurs"
    },
    story: {
      zh: "1822 年英國薩塞克斯郡修路碎石堆出現幾顆磨損巨大的謎樣牙齒，當地醫師曼特爾拿去對照博物館標本，赫然與中南美洲的綠鬣蜥牙齒極度相似只是放大了二十倍。禽龍成為人類最早認知的植食性恐龍之一。",
      en: "Curious teeth turned up in Sussex road gravel in 1822. Comparing them against modern museum skulls, physician Gideon Mantell spotted a startling match to iguana teeth scaled up twentyfold — naming Iguanodon, an early known dinosaur."
    },
    source: {
      zh: "1822–1825 · 英國薩塞克斯郡 · Gideon & Mary Ann Mantell",
      en: "1822–1825 · Sussex, England · Gideon & Mary Ann Mantell"
    },
    query: "Gideon Mantell 1822 1825 Iguanodon teeth Sussex road gravel"
  },
  {
    id: "herculaneum-scroll-vesuvius-challenge",
    year: "2023",
    tag: "history",
    title: {
      zh: "不用撬開烤成黑炭的兩千年紙卷，電腦掃描讀出第一行希臘字",
      en: "Virtual Unwrapping Read Greek Ink Inside a Charred Scroll"
    },
    story: {
      zh: "龐貝旁的赫庫蘭尼姆別墅留下一批被維蘇威火山高溫碳化的古卷，過去只要強行攤開就會化為黑粉。2023 年學者結合同步輻射 X 光斷層與機器學習，從未拆封的炭塊裡首次清晰辨出「紫色」一詞。",
      en: "Buried near Pompeii, carbonized papyrus scrolls crumbled whenever anyone tried to open them physically. In 2023, combining synchrotron X-ray scans with machine learning read the first Greek word — 'purple' — without breaking the seal."
    },
    source: {
      zh: "2023 · 赫庫蘭尼姆紙卷與 Vesuvius Challenge · Luke Farritor 等團隊",
      en: "2023 · Herculaneum papyri · Vesuvius Challenge (Luke Farritor et al.)"
    },
    query: "Herculaneum scrolls 2023 Vesuvius Challenge purple Greek ink X-ray"
  },
  {
    id: "famen-temple-collapsed-pagoda",
    year: "1987",
    tag: "history",
    title: {
      zh: "一場暴雨塌了半座磚塔，掀開了封存一千一百年的大唐地宮",
      en: "A Rain-Collapsed Pagoda Exposed a Sealed Tang Dynasty Vault"
    },
    story: {
      zh: "1981 年暴雨震坍陝西法門寺明代磚塔半邊，考古隊於 1987 年修繕清理塔基時意外碰見一扇刻著碑文的石門。推開這座自西元 874 年封死的唐代地宮，秘色瓷、琉璃盤與宮廷金銀器完好重返人間。",
      en: "After heavy rains sheared half of Famen Temple's Ming-era pagoda in 1981, restoration workers clearing its foundations in 1987 hit a sealed stone doorway — unlocking an untouched Tang Dynasty vault packed with imperial silk, glass, and porcelain since 874 CE."
    },
    source: {
      zh: "1987 · 陝西省扶風縣法門寺（唐代地宮封存於 874 CE）",
      en: "1987 · Famen Temple, Shaanxi (Tang crypt sealed 874 CE)"
    },
    query: "Famen Temple 1987 collapsed pagoda Tang dynasty underground crypt"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SERENDIPITY_ENTRIES };
}
