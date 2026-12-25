'use strict';

// Curated archive of 120 verified scientific accidents, cosmic origins, and historical turning points.
// Narrative text is crafted in Traditional Chinese (zh) and English (en); UI shell supports 18 languages.
const SERENDIPITY_ENTRIES = [
  // --- Cosmos (16) ---
  {
    id: 'cmb-pigeon-droppings',
    year: '1964',
    tag: 'cosmos',
    title: {
      zh: '擦掉鴿糞後仍在響的宇宙低語',
      en: 'Cosmic Static Behind the Pigeon Droppings'
    },
    story: {
      zh: '彭齊亞斯與威爾遜在貝爾實驗室清除了號角天線裡的鴿子與白色糞便，卻仍測得來自四面八方的微弱雜訊。這份無法消除的 2.7 K 雜音，竟是大爆炸後 38 萬年留下的宇宙微波背景輻射。',
      en: 'After scrubbing pigeons and droppings from their Bell Labs horn antenna, Penzias and Wilson still heard faint hiss from every direction. That stubborn 2.7 K static turned out to be the microwave afterglow of the Big Bang.'
    },
    source: {
      zh: '1964 · 紐澤西州荷姆德爾貝爾實驗室 · Arno Penzias & Robert Wilson（1978 諾貝爾物理學獎）',
      en: '1964 · Bell Labs, Holmdel · Arno Penzias & Robert Wilson (1978 Nobel Prize)'
    },
    query: '"Penzias" "Wilson" cosmic microwave background pigeon droppings 1964'
  },
  {
    id: 'supernova-iron-blood',
    year: '1957',
    tag: 'cosmos',
    title: {
      zh: '血液裡的鐵曾在一顆恆星死去時誕生',
      en: 'The Iron in Blood Was Forged in Dying Stars'
    },
    story: {
      zh: '大爆炸幾乎只留下了氫與氦，無法造出構成血紅素的鐵。1957 年的 B2FH 論文系統論證：人體攜帶氧氣的鐵原子，主要是在超新星爆發與白矮星爆炸的核合成中被鑄造並拋向星際。',
      en: 'The Big Bang produced almost only hydrogen and helium, leaving no room for hemoglobin. The 1957 B2FH paper demonstrated that the iron carrying oxygen in human blood was forged in dying stars and scattered by supernovae.'
    },
    source: {
      zh: '1957 · B2FH 論文《恆星中的元素合成》 · Burbidge, Burbidge, Fowler & Hoyle',
      en: '1957 · B2FH paper, Reviews of Modern Physics · Burbidge, Burbidge, Fowler & Hoyle'
    },
    query: '"B2FH" paper 1957 supernova iron nucleosynthesis'
  },
  {
    id: 'pulsar-little-green-men',
    year: '1967',
    tag: 'cosmos',
    title: {
      zh: '紙捲上每隔 1.337 秒跳動一次的訊號',
      en: 'A Pulse Every 1.337 Seconds on Chart Paper'
    },
    story: {
      zh: '研究生喬絲琳·貝爾在數公里長的無線電紀錄紙上，挑出一串過於精準而曾被戲稱為「小綠人」的脈衝。那並非外星燈塔，而是人類首次確認快速自轉的緻密中子星——脈衝星。',
      en: 'Scrolling through miles of radio chart paper, graduate student Jocelyn Bell flagged a repeating spike nicknamed "Little Green Men." It was not an alien beacon, but the first observed pulsar — a rapidly spinning neutron star.'
    },
    source: {
      zh: '1967 · 英國劍橋卡文迪什實驗室 · Jocelyn Bell Burnell（PSR B1919+21）',
      en: '1967 · Cavendish Laboratory, Cambridge · Jocelyn Bell Burnell (PSR B1919+21)'
    },
    query: '"Jocelyn Bell Burnell" pulsar "LGM-1" 1967'
  },
  {
    id: 'neptune-math-prediction',
    year: '1846',
    tag: 'cosmos',
    title: {
      zh: '用筆尖在紙上先找到的行星',
      en: 'A Planet Found First on Paper'
    },
    story: {
      zh: '天王星軌道總與牛頓力學計算有些許偏差，天文學家因此推算外側應藏著未知天體。勒維耶把座標寄往柏林天文台，加勒當晚對準星空，僅在預測位置不到 1 度處看見海王星。',
      en: 'Tiny deviations in the orbit of Uranus defied Newtonian tables, hinting at an unseen pull. When Urbain Le Verrier mailed his coordinates to Berlin Observatory, Johann Galle spotted Neptune that very night less than a degree away.'
    },
    source: {
      zh: '1846 · 巴黎與柏林天文台 · Urbain Le Verrier & Johann Gottfried Galle',
      en: '1846 · Paris & Berlin Observatories · Urbain Le Verrier & Johann Gottfried Galle'
    },
    query: 'discovery of Neptune 1846 Le Verrier Galle orbit'
  },
  {
    id: 'uranus-comet-mistake',
    year: '1781',
    tag: 'cosmos',
    title: {
      zh: '原本被登記為彗星的太陽系第七顆行星',
      en: 'A New Planet Logged as a Comet'
    },
    story: {
      zh: '業餘天文學家赫歇爾用自製反射望遠鏡搜尋雙星，在雙子座看見一顆模糊光盤，直覺記為彗星。隨著軌道算出來是近似圓形，人類自遠古以來第一次將太陽系邊界推向外太空。',
      en: 'Scanning for double stars with a homemade reflector, musician William Herschel noted a fuzzy disk and logged it as a comet. Its nearly circular orbit soon doubled the known span of the Solar System.'
    },
    source: {
      zh: '1781 · 英國巴斯 · William Herschel（後命名為 Uranus）',
      en: '1781 · Bath, England · William Herschel (later named Uranus)'
    },
    query: '"William Herschel" Uranus comet discovery 1781'
  },
  {
    id: 'ceres-lost-asteroid',
    year: '1801',
    tag: 'cosmos',
    title: {
      zh: '消失在太陽背後又被數學撈回的穀神星',
      en: 'The Lost Dwarf Planet Recovered by Math'
    },
    story: {
      zh: '皮亞齊編撰星表時意外發現穀神星，但觀測數週後它就隱沒進太陽耀光裡。24 歲的高斯僅憑零星數據發明最小平方法重新算出軌道，天文學家在年底順利於預測處將它尋回。',
      en: 'Giuseppe Piazzi spotted Ceres while compiling a star catalog, only to lose it in the Sun’s glare weeks later. At 24, Carl Friedrich Gauss used sparse observations to calculate its orbit, leading astronomers right back to it.'
    },
    source: {
      zh: '1801 · 巴勒莫天文台與哥廷根 · Giuseppe Piazzi & Carl Friedrich Gauss',
      en: '1801 · Palermo & Göttingen · Giuseppe Piazzi & Carl Friedrich Gauss'
    },
    query: 'Ceres 1801 Piazzi Gauss least squares orbit'
  },
  {
    id: 'halley-orbit-return',
    year: '1705',
    tag: 'cosmos',
    title: {
      zh: '三顆看似獨立的彗星其實是同一位常客',
      en: 'Three Separate Comets Were One Returning Visitor'
    },
    story: {
      zh: '愛德蒙·哈雷比對歷史星表時發現，1531、1607 與 1682 年出現的大彗星擁有幾乎相同的軌道參數。他大膽預言它會在 1758 年歸來；彗星準時現身，把偶發天災變成了可計算的週期律。',
      en: 'Comparing historical records, Edmond Halley noticed the comets of 1531, 1607, and 1682 shared nearly identical orbits. When the comet returned on schedule in 1758, dreaded omens became predictable orbital mechanics.'
    },
    source: {
      zh: '1705 · 倫敦皇家學會 · Edmond Halley（《彗星天文學論說》）',
      en: '1705 · Royal Society, London · Edmond Halley (Synopsis of the Astronomy of Comets)'
    },
    query: 'Edmond Halley 1705 comet 1531 1607 1682 prediction'
  },
  {
    id: 'jupiter-moons-speed-of-light',
    year: '1676',
    tag: 'cosmos',
    title: {
      zh: '木衛一總是遲到，暴露出光的速度上限',
      en: 'A Moon Running Late Revealed the Speed of Light'
    },
    story: {
      zh: '天文學家原先以為木衛一繞行時間能當成宇宙級標準時鐘，羅默卻發現當地球遠離木星時蝕象會越變越晚。這個 22 分鐘的累計落差，首次證明連光也需要時間橫越太空。',
      en: 'Astronomers hoped Jupiter’s moon Io would act as a universal clock, yet Ole Rømer saw its eclipses arrive progressively late as Earth moved away. That delay proved light does not travel instantaneously.'
    },
    source: {
      zh: '1676 · 巴黎天文台 · Ole Rømer（觀測木衛一 Io 蝕週期）',
      en: '1676 · Paris Observatory · Ole Rømer (Io eclipse timing)'
    },
    query: 'Ole Romer 1676 speed of light Io eclipses'
  },
  {
    id: 'dark-matter-rotation-curves',
    year: '1970',
    tag: 'cosmos',
    title: {
      zh: '沒有飛散出去的外圍星光',
      en: 'Outer Stars Refusing to Slow Down'
    },
    story: {
      zh: '薇拉·魯賓與肯特·福特原想測量螺旋星系的旋轉速度，以為越靠外側恆星會轉得越慢。但曲線竟然一路保持平坦，顯示可見星辰背後還包裹著大量看不見的引力質量——暗物質。',
      en: 'Measuring spiral galaxies, Vera Rubin and Kent Ford expected outer stars to orbit more slowly like distant planets. Instead, speeds stayed flat, offering compelling evidence that unseen dark matter holds galaxies together.'
    },
    source: {
      zh: '1970 · 卡內基研究所 · Vera Rubin & Kent Ford（仙女座星系 M31 觀測）',
      en: '1970 · Carnegie Institution · Vera Rubin & Kent Ford (Andromeda M31)'
    },
    query: 'Vera Rubin Kent Ford 1970 galaxy rotation curves dark matter'
  },
  {
    id: 'cosmic-expansion-acceleration',
    year: '1998',
    tag: 'cosmos',
    title: {
      zh: '原本想算宇宙何時煞車，卻測出正在加速',
      en: 'Searching for Cosmic Braking, Finding Acceleration'
    },
    story: {
      zh: '兩組獨立團隊觀測遙遠 Ia 型超新星，本打算量測重力讓宇宙膨脹減緩的幅度。結果遠方超新星比預期更暗更遠，揭示宇宙正在加速張開，促使物理學重新引入「暗能量」。',
      en: 'Two rival teams tracked distant Type Ia supernovae expecting gravity to be slowing cosmic expansion. Instead, the explosions looked fainter than predicted, showing expansion is accelerating under what we call dark energy.'
    },
    source: {
      zh: '1998 · Perlmutter, Schmidt & Riess 團隊（2011 諾貝爾物理學獎）',
      en: '1998 · Supernova Cosmology Project & High-Z Team (2011 Nobel Prize)'
    },
    query: '1998 accelerating universe Type Ia supernovae Perlmutter Schmidt Riess'
  },
  {
    id: 'vela-gamma-ray-bursts',
    year: '1967',
    tag: 'cosmos',
    title: {
      zh: '監測核試爆的衛星聽見了星辰崩塌',
      en: 'Nuclear-Watch Satellites Caught Collapsing Stars'
    },
    story: {
      zh: '美國發射 Vela 衛星群原本只為抓捕秘密核試，卻多次收到短促而猛烈的伽瑪射線閃光。逐一排除地球與太陽後，科學家才驚覺它們來自億萬光年外極端天體的最後一搏。',
      en: 'Cold War Vela satellites were built to catch secret nuclear tests, not do astronomy. After ruling out Earth and the Sun, researchers realized the intense gamma-ray flashes came from cataclysmic events deep in space.'
    },
    source: {
      zh: '1967（1973 解密發表） · 洛斯阿拉莫斯國家實驗室 · Ray Klebesadel 等',
      en: '1967 (published 1973) · Los Alamos National Laboratory · Ray Klebesadel et al.'
    },
    query: 'Vela satellites gamma-ray bursts 1967 1973 Klebesadel'
  },
  {
    id: 'quasar-redshift-surprise',
    year: '1963',
    tag: 'cosmos',
    title: {
      zh: '一顆看起來像普通藍星的遙遠巨獸',
      en: 'An Ordinary Blue Star That Turned Out Billions of Light-Years Away'
    },
    story: {
      zh: '電波源 3C 273 的光譜線怎麼都對不上已知元素，天文學家一度困惑不已。施密特靈光一閃把整組氫譜線向右移動 16% 紅移，這才明白它是遠在二十餘億光年外、亮度抵得上整座星系的類星體。',
      en: 'The optical spectrum of radio source 3C 273 refused to match any known element. Maarten Schmidt finally recognized familiar hydrogen lines shifted 16 percent redward, unveiling quasars shining from across billions of light-years.'
    },
    source: {
      zh: '1963 · 帕洛瑪天文台 · Maarten Schmidt（3C 273 光譜解讀）',
      en: '1963 · Palomar Observatory · Maarten Schmidt (3C 273 spectrum)'
    },
    query: 'Maarten Schmidt 1963 quasar 3C 273 redshift'
  },
  {
    id: 'exoplanet-51-pegasi-b',
    year: '1995',
    tag: 'cosmos',
    title: {
      zh: '貼著恆星狂奔四天一年的巨型氣體行星',
      en: 'A Giant Planet Orbiting in Four Days'
    },
    story: {
      zh: '依照太陽系教科書的經驗，氣體巨行星只會乖乖待在寒冷外圍。然而馬約爾與奎洛茲觀測到的飛馬座 51b 竟與太陽般大小的恆星貼身繞行，徹底打破人類對行星系統長相的單一想像。',
      en: 'Based on our own Solar System, astronomers expected gas giants to live far from their stars. Finding 51 Pegasi b whipping around a Sun-like star every four days overturned centuries of planet-formation assumptions.'
    },
    source: {
      zh: '1995 · 上普羅旺斯天文台 · Michel Mayor & Didier Queloz（2019 諾貝爾物理學獎）',
      en: '1995 · Haute-Provence Observatory · Michel Mayor & Didier Queloz (2019 Nobel Prize)'
    },
    query: '51 Pegasi b 1995 Mayor Queloz exoplanet hot Jupiter'
  },
  {
    id: 'solar-neutrino-oscillation',
    year: '1968',
    tag: 'cosmos',
    title: {
      zh: '少掉三分之二的微中子，替物理學添上質量',
      en: 'Two-Thirds of Solar Neutrinos Seemed to Vanish'
    },
    story: {
      zh: '戴維斯在金礦深處架設裝滿乾洗液的大槽來抓太陽微中子，結果只抓到理論值的三分之一。起初人人懷疑實驗漏算，直到後來證實微中子在旅途中會「變身」，代表它們並非零質量。',
      en: 'Deep in a gold mine, Ray Davis filled a tank with dry-cleaning fluid to catch solar neutrinos and detected only a third of the expected number. Rather than an error, neutrinos were changing flavors in flight — proving they carry mass.'
    },
    source: {
      zh: '1968 · 南達科他州霍姆斯特克金礦 · Raymond Davis Jr.（2002 諾貝爾物理學獎）',
      en: '1968 · Homestake Gold Mine · Raymond Davis Jr. (2002 Nobel Prize)'
    },
    query: 'Homestake experiment 1968 solar neutrino problem Ray Davis'
  },
  {
    id: 'tunguska-meteor-airburst',
    year: '1908',
    tag: 'cosmos',
    title: {
      zh: '夷平兩千平方公里森林卻沒留下一座隕石坑',
      en: 'Two Thousand Square Kilometers Flattened Without a Crater'
    },
    story: {
      zh: '西伯利亞通古斯上空傳來震耳巨響，數千萬棵樹木呈放射狀倒下，探險隊苦尋多年卻找不到坑洞與巨大隕石塊。後來物理模型證實，那是小行星在數公里高空解體釋放能量的「空氣爆炸」。',
      en: 'An explosion over Siberia flattened tens of millions of trees in a radial pattern, yet expeditions found no impact crater. Decades later, modeling showed a stony asteroid or comet fragment had shattered mid-air as an airburst.'
    },
    source: {
      zh: '1908 · 俄羅斯通古斯河流域 · Leonid Kulik（1927 首次科考）',
      en: '1908 · Tunguska, Siberia · Leonid Kulik (first expedition 1927)'
    },
    query: 'Tunguska event 1908 airburst no crater Kulik'
  },
  {
    id: 'solar-corona-helium',
    year: '1868',
    tag: 'cosmos',
    title: {
      zh: '先在太陽上找到名字，27 年後才在地球挖出來',
      en: 'An Element Discovered on the Sun Before Earth'
    },
    story: {
      zh: '觀測日全食色球層光譜時，法國與英國學者同時發現一條不屬於地球任何已知物質的明黃譜線，遂以希臘太陽神 Helios 命名。直到 1895 年，科學家才在地球鈾礦氣體中真正收集到氦。',
      en: 'During a solar eclipse, spectroscopists spotted an unknown bright yellow line and named the element helium after Helios, the Greek sun god. Twenty-seven years passed before chemists finally isolated it on Earth from uranium ore.'
    },
    source: {
      zh: '1868 · 印度貢土爾與倫敦 · Pierre Janssen & Norman Lockyer',
      en: '1868 · Guntur & London · Pierre Janssen & Norman Lockyer'
    },
    query: 'helium discovery 1868 solar eclipse Janssen Lockyer'
  },

  // --- Physics (16) ---
  {
    id: 'x-rays-barium-screen',
    year: '1895',
    tag: 'physics',
    title: {
      zh: '黑紙都擋不住的那片螢光微亮',
      en: 'The Fluorescent Glow Behind Black Cardboard'
    },
    story: {
      zh: '倫琴用厚黑紙包緊陰極射線管測試漏光，卻發現數呎外一塊塗布鉑氰化鋇的螢幕跟著發亮。他給這股能穿透皮肉卻被骨頭擋住的未知射線取了代數符號「X」，從此改變整個醫學診斷。',
      en: 'Wrapping a cathode-ray tube in thick black cardboard, Wilhelm Röntgen noticed a coated screen across the room faintly glowing. Unable to identify the rays that pierced flesh yet stopped at bone, he simply called them X.'
    },
    source: {
      zh: '1895 · 德國符茲堡大學 · Wilhelm Conrad Röntgen（1901 首屆諾貝爾物理學獎）',
      en: '1895 · University of Würzburg · Wilhelm Röntgen (1901 Nobel Prize)'
    },
    query: 'Wilhelm Rontgen 1895 X-rays barium platinocyanide screen'
  },
  {
    id: 'radioactivity-cloudy-drawer',
    year: '1896',
    tag: 'physics',
    title: {
      zh: '巴黎連日陰天，底片在抽屜裡自己曝光了',
      en: 'Cloudy Paris Skies Exposed a Plate in the Dark'
    },
    story: {
      zh: '貝克勒以為鈾鹽要先曬過太陽才會發出類似 X 光的射線，恰好二月陰天不斷，他只好把鈾鹽與包黑紙的底片一起塞進抽屜。幾天後出於習慣沖洗底片，竟然印出清晰的鈾鹽輪廓，揭開自發放射性。',
      en: 'Assuming uranium salts needed sunlight to emit X-ray-like glow, Henri Becquerel tucked a sample and wrapped photographic plate into a drawer during cloudy days. Developing it anyway revealed a crisp silhouette — spontaneous radioactivity.'
    },
    source: {
      zh: '1896 · 巴黎自然歷史博物館 · Henri Becquerel（1903 諾貝爾物理學獎）',
      en: '1896 · Muséum national d’Histoire naturelle, Paris · Henri Becquerel'
    },
    query: 'Henri Becquerel 1896 radioactivity cloudy drawer uranium plate'
  },
  {
    id: 'oersted-compass-wire',
    year: '1820',
    tag: 'physics',
    title: {
      zh: '講台旁一隻突然轉頭的指南針',
      en: 'A Compass Needle Twitching Beside a Live Wire'
    },
    story: {
      zh: '物理教授厄斯特原本在課堂上示範通電導線發熱，桌上恰好放著一具磁羅盤。當電流接通的瞬間，指針悄悄偏離了北方，讓長期分家的「電」與「磁」在人類眼前第一次握上了手。',
      en: 'While demonstrating heat in a current-carrying wire during a lecture, Hans Christian Ørsted saw a nearby compass needle deflect from north. That brief twitch united electricity and magnetism as a single phenomenon.'
    },
    source: {
      zh: '1820 · 哥本哈根大學 · Hans Christian Ørsted',
      en: '1820 · University of Copenhagen · Hans Christian Ørsted'
    },
    query: 'Hans Christian Orsted 1820 compass needle electromagnetism'
  },
  {
    id: 'cosmic-rays-balloon',
    year: '1912',
    tag: 'physics',
    title: {
      zh: '升到五公里高空，輻射反而比地面強',
      en: 'Higher Above Earth, the Radiation Grew Stronger'
    },
    story: {
      zh: '大家原先推測使驗電器漏電的輻射來自地殼岩石，升空越遠應該越安靜。維克托·赫斯搭乘開放式熱氣球升到 5300 公尺高空，讀數卻急劇翻倍，證明地球時刻沐浴在來自深空的宇宙射線中。',
      en: 'Physicists expected background ionization to drop away from Earth’s rocks. Ascending to 5,300 meters in an open hydrogen balloon, Victor Hess saw readings multiply instead — proving Earth is bathed in cosmic rays from space.'
    },
    source: {
      zh: '1912 · 奧地利熱氣球觀測 · Victor Francis Hess（1936 諾貝爾物理學獎）',
      en: '1912 · Balloon flight, Austria · Victor Hess (1936 Nobel Prize)'
    },
    query: 'Victor Hess 1912 balloon cosmic rays 5300 meters'
  },
  {
    id: 'helium-superfluidity',
    year: '1937',
    tag: 'physics',
    title: {
      zh: '冷到 2.17 K，液體會自己翻越杯壁逃跑',
      en: 'Below 2.17 K, Liquid Helium Climbs Out of Its Cup'
    },
    story: {
      zh: '物理學家將液態氦冷卻至絕對零度上方僅 2.17 度時，發現它的黏滯度突然消失，能毫不費力鑽過微米級縫隙甚至沿著玻璃壁往上爬行。這是量子效應首次在肉眼尺度公開現形。',
      en: 'Chilled below 2.17 kelvin, liquid helium abruptly loses viscosity, slips through microscopic leaks, and creeps up container walls against gravity. Superfluidity brought quantum mechanics right into plain sight.'
    },
    source: {
      zh: '1937 · 莫斯科與劍橋獨立發現 · Pyotr Kapitsa, John Allen & Don Misener',
      en: '1937 · Moscow & Cambridge · Pyotr Kapitsa, John Allen & Don Misener'
    },
    query: 'liquid helium superfluidity 1937 Kapitsa Allen Misener'
  },
  {
    id: 'superconductivity-mercury',
    year: '1911',
    tag: 'physics',
    title: {
      zh: '水銀冷卻到 4.2 K 時電阻像跳崖一樣歸零',
      en: 'Mercury’s Resistance Dropped Off a Cliff to Zero'
    },
    story: {
      zh: '當時學界爭論低溫金屬的電阻會緩慢降低還是因電子凍結而上升。昂內斯測試極純淨液態水銀時，以為儀表短路壞了——直到反覆驗證，電阻確實是在 4.2 K 一瞬間精準跌為零。',
      en: 'Debating whether cold metals would slowly lose or gain resistance, Heike Kamerlingh Onnes cooled pure mercury and thought his meter had shorted out. Repeated checks confirmed electrical resistance simply vanished at 4.2 K.'
    },
    source: {
      zh: '1911 · 荷蘭萊頓大學 · Heike Kamerlingh Onnes（1913 諾貝爾物理學獎）',
      en: '1911 · Leiden University · Heike Kamerlingh Onnes (1913 Nobel Prize)'
    },
    query: 'Kamerlingh Onnes 1911 mercury superconductivity 4.2 K'
  },
  {
    id: 'electron-diffraction-accident',
    year: '1925',
    tag: 'physics',
    title: {
      zh: '烤修破裂的鎳晶體，卻意外看見電子像波一樣繞射',
      en: 'Baking a Broken Nickel Target Revealed Electron Waves'
    },
    story: {
      zh: '一次液態空氣瓶炸裂震碎了戴維森與革末的真空管，他們高溫烘烤除氧化層時無意間讓鎳樣本重結晶成大片單晶。重開實驗後，反彈電子畫出了明確的干涉波紋，印證物質波假說。',
      en: 'When an exploded bottle shattered their vacuum tube, Davisson and Germer baked the oxidized nickel target to clean it, accidentally turning it into large crystals. Electrons bouncing off then formed crisp diffraction peaks — confirming wave-particle duality.'
    },
    source: {
      zh: '1925–1927 · 貝爾實驗室 · Clinton Davisson & Lester Germer（1937 諾貝爾獎）',
      en: '1925–1927 · Bell Labs · Clinton Davisson & Lester Germer'
    },
    query: 'Davisson Germer experiment 1925 vacuum tube accident nickel'
  },
  {
    id: 'brownian-motion-pollen',
    year: '1827',
    tag: 'physics',
    title: {
      zh: '換成百年礦粉也照樣跳個不停的微粒',
      en: 'Even Lifeless Dust Kept Dancing Under the Lens'
    },
    story: {
      zh: '植物學家羅伯特·布朗原想透過顯微鏡觀察花粉裡「有生命的微粒」，卻發現放進水裡的花崗岩細粉與埃及古灰照樣抖個不停。近八十年後，愛因斯坦證明那是肉眼看不見的水分子在四周碰撞。',
      en: 'Examining pollen grains suspended in water, Robert Brown wondered if their jitter was a sign of life — until ground granite and ancient dust danced the same way. In 1905, Einstein showed unseen water molecules were jostling them.'
    },
    source: {
      zh: '1827 · 倫敦 · Robert Brown（1905 Albert Einstein 定量解釋）',
      en: '1827 · London · Robert Brown (explained by Albert Einstein, 1905)'
    },
    query: 'Robert Brown 1827 Brownian motion pollen granite'
  },
  {
    id: 'infrared-thermometer-control',
    year: '1800',
    tag: 'physics',
    title: {
      zh: '擺在彩虹光譜外的對照溫度計，讀數反而最高',
      en: 'The Control Thermometer Past Red Ran Hottest'
    },
    story: {
      zh: '赫歇爾想測量七色陽光各自有多熱，便隨手在紅光外側放了一支測量室溫的對照溫度計。沒想到紅外側黑暗處升溫最劇烈，人類第一次明白眼睛所能看見的光只是極窄的一扇窗。',
      en: 'Checking how much heat each prism color carried, William Herschel placed a control thermometer just beyond red to track room temperature. That darkened spot climbed highest, unveiling infrared light beyond human sight.'
    },
    source: {
      zh: '1800 · 英國斯勞 · William Herschel（英國皇家學會論文）',
      en: '1800 · Slough, England · William Herschel (Royal Society)'
    },
    query: 'William Herschel 1800 infrared radiation thermometer control'
  },
  {
    id: 'microwave-chocolate-bar',
    year: '1945',
    tag: 'physics',
    title: {
      zh: '雷達工程師口袋裡融化的一根花生巧克力',
      en: 'A Melted Candy Bar Beside a Radar Magnetron'
    },
    story: {
      zh: '雷神公司工程師史賓塞站在通電的磁控管旁邊，忽然察覺口袋裡的花生巧克力棒軟成糊狀。他沒有擦掉就算，而是拿生玉米粒和生雞蛋接連測試，兩年內催生出首台商用微波爐。',
      en: 'Standing near an active radar magnetron, Raytheon engineer Percy Spencer felt a peanut candy bar melt in his pocket. Instead of shrugging it off, he tested popcorn kernels and an egg, sparking the invention of the microwave oven.'
    },
    source: {
      zh: '1945 · 麻州雷神公司 · Percy Spencer（Radarange 專利）',
      en: '1945 · Raytheon, Massachusetts · Percy Spencer (Radarange)'
    },
    query: 'Percy Spencer 1945 microwave oven chocolate bar magnetron'
  },
  {
    id: 'doppler-brass-band',
    year: '1845',
    tag: 'physics',
    title: {
      zh: '請銅管樂隊搭上敞篷火車來驗證音高變化',
      en: 'Putting a Brass Band on an Open Train Car'
    },
    story: {
      zh: '當時很多人懷疑「移動會改變波頻」只是紙上空談。荷蘭學者拜斯·巴洛租下烏特勒支的新鐵路，請樂手在疾駛的敞篷車上吹固定長音，站台上的聽眾親耳確認火車靠近變高、遠離變低。',
      en: 'To test whether motion really shifts pitch, Christophorus Buys Ballot hired musicians to hold steady notes on an open railroad car racing past observers in Utrecht. Listeners heard the unmistakable rise and fall of the Doppler effect.'
    },
    source: {
      zh: '1845 · 荷蘭烏特勒支鐵路 · Christophorus Buys Ballot',
      en: '1845 · Utrecht railway, Netherlands · Christophorus Buys Ballot'
    },
    query: 'Buys Ballot 1845 Doppler effect train brass band'
  },
  {
    id: 'cherenkov-blue-glow',
    year: '1934',
    tag: 'physics',
    title: {
      zh: '在暗室盯著液體瓶的淡藍微光，並非普通螢光',
      en: 'A Pale Blue Glow That Outpaced Light in Water'
    },
    story: {
      zh: '研究生契倫科夫耐著性子在全暗室觀察放射性溶液微弱藍光，指導教授一度以為只是雜質螢光。後續證實，那是高速帶電粒子在水中超過「光在水中速度」時激發的光學音爆。',
      en: 'Sitting in total darkness, Pavel Cherenkov noticed a faint blue glow from irradiated water that many dismissed as mere fluorescence. It turned out to be the optical sonic boom of charged particles outrunning light in water.'
    },
    source: {
      zh: '1934 · 莫斯科列別捷夫物理研究所 · Pavel Cherenkov（1958 諾貝爾物理學獎）',
      en: '1934 · Lebedev Physical Institute, Moscow · Pavel Cherenkov'
    },
    query: 'Pavel Cherenkov 1934 blue glow radiation discovery'
  },
  {
    id: 'maser-park-bench',
    year: '1951',
    tag: 'physics',
    title: {
      zh: '清晨公園長椅上畫在信封背面的放大構想',
      en: 'A Park Bench Sketch That Sparked the Laser'
    },
    story: {
      zh: '湯斯受困於如何造出比電子電路更短的微波源，某天早晨在華盛頓富蘭克林廣場長椅上想到：與其逼迫金屬震盪，不如直接篩選激發態氨分子釋放同相波。這張草圖直接孕育了邁射與雷射。',
      en: 'Struggling to generate shorter microwaves electronically, Charles Townes sat on a Washington park bench and scribbled an idea on an envelope: coax excited ammonia molecules into emitting waves in lockstep — birthing the maser and later the laser.'
    },
    source: {
      zh: '1951 · 華盛頓哥倫比亞特區富蘭克林廣場 · Charles H. Townes（1964 諾貝爾獎）',
      en: '1951 · Franklin Park, Washington D.C. · Charles H. Townes'
    },
    query: 'Charles Townes 1951 Franklin Park bench maser laser envelope'
  },
  {
    id: 'lorentz-butterflies-rounding',
    year: '1961',
    tag: 'physics',
    title: {
      zh: '少輸入三個小數位數，把整個天氣跑成了另一個世界',
      en: 'Rounding Three Decimal Places Rewrote the Weather'
    },
    story: {
      zh: '氣象學家勞倫茲想重跑一段模擬便圖省事把 0.506127 打成 0.506，出門喝完咖啡回來卻見兩條曲線徹底分道揚鑣。這個微不足道的鍵盤捷徑，替人類掀開了「蝴蝶效應」與混沌理論的門簾。',
      en: 'Restarting a weather simulation, Edward Lorenz typed 0.506 instead of 0.506127 and stepped out for coffee. Returning to wildly diverging forecasts, he uncovered sensitive dependence on initial conditions — chaos theory.'
    },
    source: {
      zh: '1961 · 麻省理工學院 · Edward Norton Lorenz（Royal McBee LGP-30）',
      en: '1961 · MIT · Edward Lorenz (Royal McBee LGP-30 computer)'
    },
    query: 'Edward Lorenz 1961 0.506 0.506127 chaos theory weather'
  },
  {
    id: 'graphene-scotch-tape',
    year: '2004',
    tag: 'physics',
    title: {
      zh: '一捲文具店透明膠帶撕出只有單原子厚的材料',
      en: 'A Roll of Office Tape Peeled Off a One-Atom Sheet'
    },
    story: {
      zh: '數十年來理論學家都認定二維單層晶體無法獨立穩定存在。海姆與諾沃肖洛夫在「星期五夜間實驗」用普通透明膠帶反覆黏貼剝離石墨廢屑，竟然拿到穩定且導電驚人的單層石墨烯。',
      en: 'Theory long claimed flat single-atom crystals would crumble on their own. During Friday-night experiments, Andre Geim and Konstantin Novoselov repeatedly pressed ordinary sticky tape onto graphite flakes and isolated graphene.'
    },
    source: {
      zh: '2004 · 英國曼徹斯特大學 · Andre Geim & Konstantin Novoselov（2010 諾貝爾獎）',
      en: '2004 · University of Manchester · Andre Geim & Konstantin Novoselov'
    },
    query: 'graphene 2004 Scotch tape Geim Novoselov Friday night'
  },
  {
    id: 'foucault-pendulum-lathe',
    year: '1851',
    tag: 'physics',
    title: {
      zh: '車床上抖動的細鐵棒，讓地球悄悄露出了自轉的證據',
      en: 'A Vibrating Rod on a Lathe Caught Earth Turning'
    },
    story: {
      zh: '傅科原本只是在觀察車床夾著的鋼棒彈振，無意間轉動卡盤時發現振動面竟不受旋轉影響而保持朝向原處。他把這套想法放大成 67 公尺長的大擺垂在巴黎先賢祠，世人第一次親眼「看見」地球自轉。',
      en: 'Clamping a steel rod in a lathe, Léon Foucault noticed it kept vibrating along the same plane even as the chuck turned. Scaling the insight to a 67-meter pendulum in Paris’s Panthéon let the public literally watch Earth spin.'
    },
    source: {
      zh: '1851 · 巴黎先賢祠 · Léon Foucault',
      en: '1851 · Panthéon, Paris · Léon Foucault'
    },
    query: 'Leon Foucault 1851 pendulum lathe steel rod'
  },

  // --- Chemistry (16) ---
  {
    id: 'vulcanized-rubber-stove',
    year: '1839',
    tag: 'chemistry',
    title: {
      zh: '掉在熱爐上的硫磺橡膠沒有融化，反而變得堅韌',
      en: 'Sulfur Rubber Dropped on a Hot Stove Refused to Melt'
    },
    story: {
      zh: '天然橡膠一到夏天就發黏融化、冬天又硬脆龜裂。長年負債研究的固特異把混了硫磺的橡膠意外掉落熾熱火爐，燒焦處卻留下彈性極佳且不畏冷熱的新邊緣，開啟了現代輪胎工業。',
      en: 'Natural rubber melted in summer heat and cracked in winter cold. When Charles Goodyear accidentally dropped a sulfur-rubber mix onto a hot stove, it charred into a tough, resilient sheet — launching vulcanization.'
    },
    source: {
      zh: '1839 · 美國麻州沃本 · Charles Goodyear（1844 取得專利）',
      en: '1839 · Woburn, Massachusetts · Charles Goodyear (patented 1844)'
    },
    query: 'Charles Goodyear 1839 vulcanized rubber hot stove sulfur'
  },
  {
    id: 'mauveine-synthetic-dye',
    year: '1856',
    tag: 'chemistry',
    title: {
      zh: '沒合成出瘧疾解藥，卻洗出一燒杯鮮豔紫色',
      en: 'A Failed Malaria Cure Washed Out Vibrant Purple'
    },
    story: {
      zh: '18 歲的珀金趁復活節假期在家裡閣樓試圖用煤焦油合成奎寧，最後只得到一坨黑泥。用酒精刷洗試管時，濃稠殘渣突然溶成絢麗紫紅，成為人類史上第一款量產合成染料苯胺紫。',
      en: 'Trying to synthesize malaria-fighting quinine from coal tar during Easter break, 18-year-old William Perkin got only dark sludge. Rinsing the flask with alcohol revealed a vivid purple dye — mauveine, sparking synthetic chemistry.'
    },
    source: {
      zh: '1856 · 倫敦 · William Henry Perkin',
      en: '1856 · London · William Henry Perkin'
    },
    query: 'William Henry Perkin 1856 mauveine quinine coal tar'
  },
  {
    id: 'teflon-empty-cylinder',
    year: '1938',
    tag: 'chemistry',
    title: {
      zh: '打不開氣體卻依然沉甸甸的「空」鋼瓶',
      en: 'An Empty Gas Cylinder That Still Felt Heavy'
    },
    story: {
      zh: '杜邦化學家普倫基特打開冷媒氣瓶準備實驗，氣閥開到底卻沒有任何氣體衝出，秤重卻沒減輕。他鋸開鋼瓶一看，裡面滿是滑得幾乎什麼都黏不住的白色蠟狀粉末——鐵氟龍。',
      en: 'Opening a valve on a refrigerant cylinder, Roy Plunkett got zero gas — yet the tank weighed just as much. Sawing it open uncovered a waxy, astonishingly slippery white powder that became Teflon.'
    },
    source: {
      zh: '1938 · 紐澤西州杜邦傑克森實驗室 · Roy J. Plunkett',
      en: '1938 · DuPont Jackson Lab, New Jersey · Roy J. Plunkett'
    },
    query: 'Roy Plunkett 1938 Teflon empty cylinder PTFE'
  },
  {
    id: 'saccharin-unwashed-hands',
    year: '1879',
    tag: 'chemistry',
    title: {
      zh: '做完實驗忘了洗手，晚餐麵包甜得不合常理',
      en: 'Unwashed Lab Hands Made Dinner Bread Taste Sweet'
    },
    story: {
      zh: '法爾伯格整天埋首煤焦油衍生物，回家匆忙沒洗手就拿起麵包，第一口竟甜得發膩。一路舔過餐巾與水杯依然甜味不減，他急忙衝回實驗室逐一排查燒杯，找出零熱量代糖糖精。',
      en: 'Skipping a handwash after a long day with coal-tar compounds, Constantin Fahlberg noticed his dinner bread tasted unnaturally sweet. Racing back to the lab, he traced the sweetness to a beaker containing saccharin.'
    },
    source: {
      zh: '1879 · 約翰霍普金斯大學 · Constantin Fahlberg & Ira Remsen',
      en: '1879 · Johns Hopkins University · Constantin Fahlberg & Ira Remsen'
    },
    query: 'Constantin Fahlberg 1879 saccharin unwashed hands bread'
  },
  {
    id: 'safety-glass-fallen-flask',
    year: '1903',
    tag: 'chemistry',
    title: {
      zh: '摔落高架卻沒有碎開四濺的乾涸燒瓶',
      en: 'A Dropped Glass Flask That Refused to Scatter'
    },
    story: {
      zh: '法國化學家貝內迪克圖斯不慎打翻高架上的玻璃燒瓶，裂紋爬滿瓶身卻奇蹟般沒有飛濺成碎片。原來瓶內早就乾涸了一層透明硝化纖維薄膜，幾年後他在報紙看見車禍傷亡便立刻做出夾層安全玻璃。',
      en: 'Dropping a flask from a high shelf, Édouard Bénédictus was startled to see it crack without flying apart — an evaporated film of cellulose nitrate held every shard in place. Days after reading about a car crash, he invented laminated safety glass.'
    },
    source: {
      zh: '1903 · 法國巴黎 · Édouard Bénédictus（Triplex 安全玻璃）',
      en: '1903 · Paris · Édouard Bénédictus (Triplex laminated glass)'
    },
    query: 'Edouard Benedictus 1903 safety glass cellulose nitrate flask'
  },
  {
    id: 'urea-organic-synthesis',
    year: '1828',
    tag: 'chemistry',
    title: {
      zh: '無機藥瓶裡長出尿素，敲碎了「生命力論」',
      en: 'Inorganic Salts Yielded Organic Urea'
    },
    story: {
      zh: '過去學界堅信只有活體器官裡的神秘「生命力」能製造有機物。維勒原本只是想在試管加熱合成無機的氰酸銨，得到的卻是與動物尿液毫無二致的晶體，讓有機化學正式脫離神祕主義。',
      en: 'Chemists long believed only a mysterious "vital force" inside living things could make organic molecules. Trying to prepare inorganic ammonium cyanate, Friedrich Wöhler produced ordinary urea instead, opening modern organic chemistry.'
    },
    source: {
      zh: '1828 · 柏林 · Friedrich Wöhler',
      en: '1828 · Berlin · Friedrich Wöhler'
    },
    query: 'Friedrich Wohler 1828 urea synthesis vitalism'
  },
  {
    id: 'dynamite-broken-can',
    year: '1866',
    tag: 'chemistry',
    title: {
      zh: '漏出鐵罐滲進矽藻土的危險液體忽然聽話了',
      en: 'Volatile Liquid Soaked Into Earth Became Safe to Handle'
    },
    story: {
      zh: '液態硝化甘油稍微顛簸便會猛烈爆裂，曾奪去諾貝爾弟弟的性命。一次運送罐體滲漏，流進填充防撞用的多孔矽藻土，諾貝爾這才發現將兩者揉成泥條就能穩定搬運並精準引爆。',
      en: 'Pure nitroglycerin detonated at the slightest jolt. When a leaking can seeped into packing soil made of diatomaceous earth, Alfred Nobel realized the spongy paste tamed the explosive enough to mold into safe sticks of dynamite.'
    },
    source: {
      zh: '1866–1867 · 德國克呂梅爾 · Alfred Nobel',
      en: '1866–1867 · Krümmel, Germany · Alfred Nobel'
    },
    query: 'Alfred Nobel 1866 dynamite kieselguhr leak'
  },
  {
    id: 'superglue-rejected-sight',
    year: '1942',
    tag: 'chemistry',
    title: {
      zh: '被當成失敗品嫌棄「太黏」的槍械瞄準鏡材料',
      en: 'A Plastic Rejected for Being Too Sticky'
    },
    story: {
      zh: '庫弗想替二戰精密瞄準鏡尋找超透明塑膠，結果氰基丙烯酸酯沾到什麼就黏死什麼，連模具都拔不下來而遭捨棄。直到九年後在飛機座艙實驗再度粘死兩枚昂貴稜鏡，他才明白自己握著快乾膠。',
      en: 'Searching for crystal-clear plastics for gun sights in 1942, Harry Coover discarded cyanoacrylate because it ruined every instrument it touched. Only when it fused two costly prisms nine years later did he see the promise of Super Glue.'
    },
    source: {
      zh: '1942 / 1951 · 伊士曼柯達公司 · Harry Coover',
      en: '1942 / 1951 · Eastman Kodak · Harry Coover'
    },
    query: 'Harry Coover 1942 1951 Super Glue cyanoacrylate prisms'
  },
  {
    id: 'post-it-weak-adhesive',
    year: '1968',
    tag: 'chemistry',
    title: {
      zh: '一場「黏不住又撕不壞」的失敗，等了六年才遇上書籤',
      en: 'A Weak Glue Waited Six Years for a Hymnbook'
    },
    story: {
      zh: '史賓塞·西爾弗想研製超強膠水卻意外作出幾乎一撕就掉、還不留痕跡的微球黏膠，多年無人問津。直到同事亞特·弗萊苦惱詩歌本裡的紙書籤總掉出來，兩件小困擾湊出了便利貼。',
      en: 'Trying to invent a super-strong adhesive, Spencer Silver produced microspheres that stuck lightly and peeled cleanly away. Six years later, colleague Art Fry needed bookmarks that would not slip out of his choir hymnal — creating Post-it Notes.'
    },
    source: {
      zh: '1968 / 1974 · 美國明尼蘇達 3M · Spencer Silver & Art Fry',
      en: '1968 / 1974 · 3M, Minnesota · Spencer Silver & Art Fry'
    },
    query: 'Spencer Silver Art Fry 1968 Post-it Note weak adhesive'
  },
  {
    id: 'stainless-steel-scrap',
    year: '1913',
    tag: 'chemistry',
    title: {
      zh: '廢料堆裡幾週不鏽的那一塊實驗鋼',
      en: 'The Only Shiny Piece Left in the Scrap Heap'
    },
    story: {
      zh: '冶金師布雷爾利替兵工廠測試抗侵蝕槍管合金，把失敗配方隨手丟進戶外廢鐵堆。幾週後他路過時，發現周圍鋼塊全裹上紅褐色鐵鏽，唯獨那塊含鉻 12.8% 的樣本依舊亮得發光。',
      en: 'Testing alloys to resist gun-barrel erosion, Harry Brearley tossed rejected samples into a scrap pile. Weeks later, surrounded by rusted iron, one chromium-rich bar still gleamed — introducing modern stainless steel.'
    },
    source: {
      zh: '1913 · 英國謝菲爾德 · Harry Brearley',
      en: '1913 · Sheffield, England · Harry Brearley'
    },
    query: 'Harry Brearley 1913 stainless steel scrap heap Sheffield'
  },
  {
    id: 'cellophane-wine-stain',
    year: '1908',
    tag: 'chemistry',
    title: {
      zh: '防紅酒漬桌巾做失敗了，但剝下來的膜透明如玻璃',
      en: 'A Failed Wine-Proof Tablecloth Became Clear Film'
    },
    story: {
      zh: '瑞士紡織化學家布蘭登伯格目睹顧客打翻紅酒後心想發明防污塗層桌巾，但塗上的纖維素膜冷卻就脆裂剝落。他盯著手裡那張透明柔軟又防油水的薄膜，轉手開拓出賽璐玢包裝時代。',
      en: 'Watching red wine soak a restaurant tablecloth, Jacques Brandenberger tried coating fabric with liquid viscose. The brittle layer peeled right off, yet held together as a clear, flexible sheet — cellophane.'
    },
    source: {
      zh: '1908 · 瑞士與法國 · Jacques E. Brandenberger',
      en: '1908 · Switzerland & France · Jacques E. Brandenberger'
    },
    query: 'Jacques Brandenberger 1908 cellophane tablecloth wine'
  },
  {
    id: 'bakelite-resin-mold',
    year: '1907',
    tag: 'chemistry',
    title: {
      zh: '沒找到替代天然蟲膠的塗料，反造出無法重熔的電木',
      en: 'Seeking Shellac, Finding the First Synthetic Plastic'
    },
    story: {
      zh: '貝克蘭原本只想替當時電線絕緣層找一種便宜蟲膠替代品，卻在高壓加熱下得到一種冷卻後絕緣、耐熱、耐酸且無法重新熔化的硬樹脂——人類第一種全合成塑膠電木誕生。',
      en: 'Looking to replace costly insect shellac for electrical insulation, Leo Baekeland heated phenol and formaldehyde under pressure. Out came an infusible, heat-resistant resin — Bakelite, the dawn of modern plastics.'
    },
    source: {
      zh: '1907 · 紐約揚克斯 · Leo Hendrik Baekeland',
      en: '1907 · Yonkers, New York · Leo Baekeland'
    },
    query: 'Leo Baekeland 1907 Bakelite shellac thermosetting plastic'
  },
  {
    id: 'fullerene-c60-soot',
    year: '1985',
    tag: 'chemistry',
    title: {
      zh: '模擬紅巨星碳塵，冒出一顆 60 原子組成的足球',
      en: 'Simulating Red-Giant Star Dust Produced a Carbon Soccer Ball'
    },
    story: {
      zh: '克羅托到萊斯大學只是想用雷射蒸發石墨來解釋宇宙星際塵埃的奇異光譜，質譜儀卻跳出一根壓倒性的 C60 尖峰。團隊在廚房桌上剪紙片拼出二十面截角足球，開啟了奈米碳管與碳材料世紀。',
      en: 'Vaporizing graphite with a laser to mimic interstellar dust around aging stars, Harold Kroto and colleagues hit an unusually towering peak at 60 carbon atoms. Cutting paper polygons led them to the hollow soccer-ball molecule C60.'
    },
    source: {
      zh: '1985 · 美國休士頓萊斯大學 · Kroto, Curl & Smalley（1996 諾貝爾化學獎）',
      en: '1985 · Rice University · Kroto, Curl & Smalley (1996 Nobel Prize)'
    },
    query: 'fullerene C60 1985 Kroto Curl Smalley red giant stars'
  },
  {
    id: 'phosphorus-alchemy-urine',
    year: '1669',
    tag: 'chemistry',
    title: {
      zh: '想從尿液裡煉出黃金，卻在黑夜裡捧出一團幽光',
      en: 'Boiling Urine for Gold Yielded Cold Fire'
    },
    story: {
      zh: '漢堡煉金術士布蘭德深信金色液體能煉出賢者之石，收集蒸乾數千公升尿液，金子沒出現，燒瓶內卻凝出會自發冒煙散發青白冷光的蠟質固體。這是人類自古以來首次以現代化學步驟發現新元素——磷。',
      en: 'Convinced golden urine might yield the Philosopher’s Stone, Hennig Brand boiled down thousands of liters in Hamburg. No gold appeared, only a pale waxy glow — phosphorus, the first element discovered in recorded history.'
    },
    source: {
      zh: '1669 · 德國漢堡 · Hennig Brand',
      en: '1669 · Hamburg, Germany · Hennig Brand'
    },
    query: 'Hennig Brand 1669 phosphorus discovery urine alchemy'
  },
  {
    id: 'aspartame-licked-finger',
    year: '1965',
    tag: 'chemistry',
    title: {
      zh: '研究胃潰瘍藥時舔了一下沾粉的手指',
      en: 'Licking a Finger While Reaching for Paper'
    },
    story: {
      zh: '化學家施拉特在合成治療胃潰瘍的檢測胜肽時，不慎把白色粉末濺到手上。稍後伸手翻紙前下意識舔了一下指尖，意外嘗到比蔗糖甜上兩百倍的滋味，催生了阿斯巴甜。',
      en: 'Synthesizing a peptide to test an ulcer drug, James Schlatter spilled powder on his fingers. Later licking his fingertip to lift a sheet of paper, he tasted something roughly 200 times sweeter than sugar — aspartame.'
    },
    source: {
      zh: '1965 · 美國 G. D. Searle 實驗室 · James M. Schlatter',
      en: '1965 · G. D. Searle, Illinois · James M. Schlatter'
    },
    query: 'James Schlatter 1965 aspartame licked finger ulcer drug'
  },
  {
    id: 'iodine-seaweed-acid',
    year: '1811',
    tag: 'chemistry',
    title: {
      zh: '清洗硝石海藻灰槽倒太多酸，冒出夢幻紫霧',
      en: 'Too Much Acid in a Seaweed Vat Released Violet Vapor'
    },
    story: {
      zh: '拿破崙戰爭期間缺火藥硝石，庫圖瓦改燒海藻灰提取鉀鹽。某天清理鍋爐時多倒了一些硫酸，槽內突然升騰起艷麗紫雲並在冷管壁凝成金屬光澤晶體，成為急救消毒與甲狀腺醫學離不開的碘。',
      en: 'Extracting saltpeter from seaweed ash during the Napoleonic Wars, Bernard Courtois accidentally poured excess sulfuric acid into a vat. Billows of violet vapor condensed into dark crystals — discovering iodine.'
    },
    source: {
      zh: '1811 · 法國第戎 · Bernard Courtois（1813 蓋-呂薩克確認為新元素）',
      en: '1811 · Dijon, France · Bernard Courtois (named by Gay-Lussac, 1813)'
    },
    query: 'Bernard Courtois 1811 iodine seaweed ash sulfuric acid'
  },

  // --- Biology (14) ---
  {
    id: 'velcro-burdock-burrs',
    year: '1941',
    tag: 'biology',
    title: {
      zh: '從褲腳和狗毛拔下來的牛蒡果實',
      en: 'Burdock Burrs Clinging to Trousers and Dog Fur'
    },
    story: {
      zh: '阿爾卑斯山打獵回家，工程師德·梅斯特拉爾煩惱褲管沾滿甩不掉的牛蒡刺球。把一顆放上顯微鏡後，他看見數百個精緻的彈性倒勾死死扣住布料線圈，費時十餘年仿製出魔鬼氈。',
      en: 'After a walk in the Alps, George de Mestral wondered why burdock burrs clung so stubbornly to his trousers and dog. Under a microscope he saw hundreds of tiny hooks catching every fabric loop — inspiring Velcro.'
    },
    source: {
      zh: '1941 · 瑞士阿爾卑斯山麓 · George de Mestral（1955 取得專利）',
      en: '1941 · Switzerland · George de Mestral (patented 1955)'
    },
    query: 'George de Mestral 1941 Velcro burdock burrs microscope'
  },
  {
    id: 'pcr-hot-spring-enzyme',
    year: '1969',
    tag: 'biology',
    title: {
      zh: '滾燙黃石溫泉裡的小細菌，撐起現代基因放大術',
      en: 'A Heat-Loving Hot-Spring Microbe Powered Modern PCR'
    },
    story: {
      zh: '微生物學家布洛克原本只是好奇為什麼 70°C 的黃石公園溫泉還長得出色彩，從中分離出水生棲熱菌。十多年後穆利斯發明 PCR 時正苦於高溫殺死普通酵素，這株溫泉菌的耐熱 Taq 酵素瞬間改寫生技史。',
      en: 'Curious why colorful mats grew in boiling Yellowstone springs, Thomas Brock isolated Thermus aquaticus in 1969. Years later, its heat-stable Taq enzyme rescued PCR, allowing DNA amplification to reshape biology and medicine.'
    },
    source: {
      zh: '1969 · 黃石國家公園蘑菇泉 · Thomas Brock（1983 Kary Mullis 應用）',
      en: '1969 · Mushroom Spring, Yellowstone · Thomas Brock (applied in PCR, 1983)'
    },
    query: 'Thomas Brock 1969 Thermus aquaticus Yellowstone PCR Taq'
  },
  {
    id: 'crispr-strange-repeats',
    year: '1987',
    tag: 'biology',
    title: {
      zh: '論文最後一句輕輕寫下「生理意義尚不明朗」的重複片段',
      en: 'Unusual DNA Repeats With "Unknown Biological Significance"'
    },
    story: {
      zh: '石野良純定序大腸桿菌基因時，注意到一段規律隔開的奇異回文重複序列，當時只能坦承不知道有何用途。二十餘年後學界揭曉那是細菌紀錄病毒的「檔案夾」，進化成精準修改生命密碼的 CRISPR 工具。',
      en: 'Sequencing an E. coli gene, Yoshizumi Ishino noted odd clustered DNA repeats and wrote that their meaning was unknown. Over two decades later, those microbial virus memories became the foundation for CRISPR gene editing.'
    },
    source: {
      zh: '1987 · 大阪大學 · Yoshizumi Ishino（2012 Doudna & Charpentier 應用）',
      en: '1987 · Osaka University · Yoshizumi Ishino (gene editing, 2012)'
    },
    query: 'Yoshizumi Ishino 1987 CRISPR repeats unknown significance'
  },
  {
    id: 'gfp-jellyfish-lantern',
    year: '1962',
    tag: 'biology',
    title: {
      zh: '原本要的是藍光蛋白，卻撈出點亮活細胞的綠螢光燈籠',
      en: 'Chasing Blue Glow, Finding a Green Cell Lantern'
    },
    story: {
      zh: '下村脩捕撈數十萬隻水晶水母原本只為提取發藍光的水母素，卻留意到副產物裡有種遇紫外線就發亮綠光的神秘蛋白。數十年後科學家將這段基因接進其他生物體，讓活生生的癌細胞與神經路徑直接在顯微鏡下發光。',
      en: 'Harvesting crystal jellyfish to study their blue-glowing aequorin protein, Osamu Shimomura noticed a green-fluorescing companion protein. Decades later, GFP became a living lantern lighting up neurons and cells under microscopes.'
    },
    source: {
      zh: '1962 · 華盛頓州星期五港實驗室 · Osamu Shimomura（2008 諾貝爾化學獎）',
      en: '1962 · Friday Harbor Labs · Osamu Shimomura (2008 Nobel Prize)'
    },
    query: 'Osamu Shimomura 1962 GFP jellyfish aequorin'
  },
  {
    id: 'circadian-mimosa-closet',
    year: '1729',
    tag: 'biology',
    title: {
      zh: '關進全黑櫥櫃裡的含羞草，依然準時早開晚合',
      en: 'A Mimosa Kept in Darkness Still Knew Morning'
    },
    story: {
      zh: '天文學家德梅蘭好奇植物開合是不是單純聽太陽的話，便把一盆含羞草鎖進終日不見光的櫥櫃。沒想到它依舊照常晝夜開闔，替人類打開「內建生理時鐘」這門全新學問。',
      en: 'Wondering if plants merely react to daylight, astronomer Jean-Jacques d’Ortous de Mairan shut a mimosa inside a dark cupboard. Its leaves still opened and folded on a 24-hour beat, uncovering the internal circadian clock.'
    },
    source: {
      zh: '1729 · 法國皇家科學院 · Jean-Jacques d’Ortous de Mairan',
      en: '1729 · French Academy of Sciences · Jean-Jacques d’Ortous de Mairan'
    },
    query: 'de Mairan 1729 mimosa dark cupboard circadian rhythm'
  },
  {
    id: 'pavlov-anticipatory-saliva',
    year: '1901',
    tag: 'biology',
    title: {
      zh: '研究消化液的實驗室，意外聽懂了腳步聲的語言',
      en: 'Digestive Experiments Hijacked by Footsteps'
    },
    story: {
      zh: '巴夫洛夫起初只是量測狗吃到食物後分泌多少胃液與唾液，卻困擾於實驗狗還沒見到食物、光聽見餵食員開門腳步聲就口水直流。這個讓原先數據「受干擾」的現象，奠定了行為科學的制約理論。',
      en: 'Studying digestion, Ivan Pavlov was annoyed when dogs began salivating before food arrived — triggered by the assistant’s footsteps. Investigating that nuisance unveiled classical conditioning.'
    },
    source: {
      zh: '1901 · 聖彼得堡實驗醫學研究所 · Ivan Pavlov（1904 諾貝爾生醫獎）',
      en: '1901 · Institute of Experimental Medicine, St. Petersburg · Ivan Pavlov'
    },
    query: 'Ivan Pavlov classical conditioning footsteps digestion saliva'
  },
  {
    id: 'dna-structure-photo-51',
    year: '1952',
    tag: 'biology',
    title: {
      zh: '濕度剛好的那一張 X 光繞射照片，畫出生命雙螺旋的 X',
      en: 'A Clear X Pattern in Moist DNA Fibers'
    },
    story: {
      zh: '羅莎琳·富蘭克林與學生高斯林調整樣本濕度，經過約一百小時曝光拍出 DNA 清晰的 X 型繞射圖「第 51 號」。那組對稱斜紋直接鎖定了雙股螺旋的螺距與傾角，成為解開遺傳複製機制的鑰匙。',
      en: 'Controlling fiber humidity over roughly 100 hours of exposure, Rosalind Franklin and Raymond Gosling captured Photo 51. Its crisp X-shaped diffraction pattern revealed the exact helical geometry underlying life’s code.'
    },
    source: {
      zh: '1952 · 倫敦國王學院 · Rosalind Franklin & Raymond Gosling',
      en: '1952 · King’s College London · Rosalind Franklin & Raymond Gosling'
    },
    query: 'Photo 51 1952 Rosalind Franklin Raymond Gosling DNA diffraction'
  },
  {
    id: 'endosymbiosis-organelles',
    year: '1967',
    tag: 'biology',
    title: {
      zh: '十餘家期刊退稿的構想：我們每個細胞裡都住著遠古房客',
      en: 'Ancient Bacteria Living Inside Every Complex Cell'
    },
    story: {
      zh: '琳恩·馬古利斯重新整理線粒體與葉綠體自帶 DNA 的線索，主張它們原本是獨立細菌，數十億年前被吞噬卻沒消化反而共生。這篇論文一度被十多家期刊退稿，如今已是演化生物學基石。',
      en: 'Highlighting that mitochondria carry their own DNA, Lynn Margulis proposed they were once free-living bacteria engulfed by ancestors of complex cells. Rejected by over a dozen journals, endosymbiosis is now foundational biology.'
    },
    source: {
      zh: '1967 · 《理論生物學期刊》 · Lynn Margulis（內共生假說）',
      en: '1967 · Journal of Theoretical Biology · Lynn Margulis'
    },
    query: 'Lynn Margulis 1967 endosymbiosis mitochondria rejected journals'
  },
  {
    id: 'tardigrade-moss-resurrection',
    year: '1773',
    tag: 'biology',
    title: {
      zh: '泡水觀察乾燥苔蘚，喚醒了能熬過太空真空的小生物',
      en: 'Rehydrating Moss Awoke a Survivor of Outer Space'
    },
    story: {
      zh: '十八世紀牧師兼動物學家戈澤將乾燥苔蘚浸水，在鏡筒下遇見像迷你熊般搖晃爬行的水熊蟲。直到近現代實驗室才發現牠進入「隱生」脫水狀態後，能抵擋沸水、極寒甚至太空真空輻射。',
      en: 'Soaking dried moss in 1773, Johann Goeze peered at plump little creatures he called "water bears." Centuries later, scientists discovered dried tardigrades can survive boiling, deep freeze, and the raw vacuum of space.'
    },
    source: {
      zh: '1773 · 德國奎德林堡 · Johann August Ephraim Goeze（2007 太空任務實測）',
      en: '1773 · Quedlinburg, Germany · Johann Goeze (space exposure test, 2007)'
    },
    query: 'Johann Goeze 1773 tardigrade water bear moss cryptobiosis'
  },
  {
    id: 'epigenetics-dutch-famine',
    year: '1944',
    tag: 'biology',
    title: {
      zh: '戰火裡的嚴酷飢荒紀錄，數十年後揭開基因開關記憶',
      en: 'A Wartime Famine Became Evidence for Gene Switches'
    },
    story: {
      zh: '1944 年冬荷蘭遭封鎖爆發嚴重飢荒，由於戶籍與醫療紀錄極為完整，幾十年後流行病學家對照出：母親孕期挨餓的孩子就算後來衣食無缺，基因甲基化標記仍悄悄改變了一生的代謝風險。',
      en: 'A severe 1944–45 winter blockade in the Netherlands left meticulously tracked birth records. Decades later, researchers saw that children conceived in famine carried lasting epigenetic marks altering metabolism long after food returned.'
    },
    source: {
      zh: '1944–1945 · 荷蘭飢荒世代追蹤研究（Dutch Hunger Winter cohort）',
      en: '1944–1945 · Dutch Hunger Winter epidemiological cohort'
    },
    query: 'Dutch Hunger Winter 1944 epigenetics DNA methylation cohort'
  },
  {
    id: 'mirror-neurons-motor',
    year: '1992',
    tag: 'biology',
    title: {
      zh: '沒動手的猴子，腦中運動神經卻悄悄亮了起來',
      en: 'Neurons Fired Even When the Monkey Only Watched'
    },
    story: {
      zh: '義大利神經科學團隊記錄獼猴抓取物件時的腦皮質電訊號，卻意外注意到研究員在實驗空檔拿取物品時，坐著不動的猴子竟在同一個腦區發出放電。這是「鏡像神經元」被發現的轉折點。',
      en: 'Tracking macaque brain cells wired for grasping, researchers in Parma were surprised when the same neurons fired while the monkey sat still, simply watching an experimenter pick up an object — revealing mirror neurons.'
    },
    source: {
      zh: '1992 · 義大利帕爾馬大學 · Giacomo Rizzolatti 團隊',
      en: '1992 · University of Parma · Giacomo Rizzolatti et al.'
    },
    query: 'Giacomo Rizzolatti 1992 Parma mirror neurons macaque'
  },
  {
    id: 'quorum-sensing-squid',
    year: '1970',
    tag: 'biology',
    title: {
      zh: '一隻孤獨的海洋細菌不亮，聚在一起卻同時開燈',
      en: 'Lonely Bacteria Stay Dark Until Enough Neighbors Arrive'
    },
    story: {
      zh: '海斯廷斯與尼爾森觀察與烏賊共生的費氏弧菌，疑惑為什麼稀釋的菌液永遠黯淡、濃到特定門檻卻瞬間全體發光。原來連單細胞細菌也會用化學訊號「點名」，這套機制改寫了學界對微生物協作的認知。',
      en: 'Studying glowing marine bacteria, Hastings and Nealson noticed sparse cultures stayed dark while crowded ones lit up all at once. Bacteria were counting neighbors chemically — "quorum sensing" in single-celled life.'
    },
    source: {
      zh: '1970 · 哈佛大學與斯克里普斯海洋研究所 · J. W. Hastings & K. H. Nealson',
      en: '1970 · Harvard & Scripps · J. W. Hastings & K. H. Nealson'
    },
    query: 'quorum sensing 1970 Hastings Nealson Vibrio fischeri'
  },
  {
    id: 'sea-urchin-cyclin',
    year: '1982',
    tag: 'biology',
    title: {
      zh: '暑期課帶學生做的簡單實驗，意外揪出細胞分裂鐘擺',
      en: 'A Summer-Class Sea Urchin Lab Revealed the Cell Clock'
    },
    story: {
      zh: '提姆·杭特在海洋生物實驗室順手用海膽卵示範蛋白質合成，卻在電泳膠片看見一條神秘條帶隨著每次細胞分裂規律升高又驟然消失。他將這個控制生命節拍的分子命名為週期蛋白 Cyclin。',
      en: 'During a routine summer teaching lab with sea urchin eggs, Tim Hunt spotted a protein band rising and abruptly vanishing with every cell division. Dubbed cyclin, it unlocked how cells pace their own reproduction.'
    },
    source: {
      zh: '1982 · 美國麻州伍茲霍爾海洋生物實驗室 · Tim Hunt（2001 諾貝爾生醫獎）',
      en: '1982 · Marine Biological Laboratory, Woods Hole · Tim Hunt'
    },
    query: 'Tim Hunt 1982 cyclin sea urchin Woods Hole'
  },
  {
    id: 'antibiotic-resistant-ice',
    year: '2011',
    tag: 'biology',
    title: {
      zh: '冰封三萬年的遠古土壤裡，早就有對付抗生素的盾牌',
      en: '30,000-Year-Old Permafrost Already Carried Antibiotic Armor'
    },
    story: {
      zh: '許多人曾以為細菌抗藥性完全是現代人濫用藥物催生的產物。直到科學家鑽開從未接觸醫院的育空三萬年永凍土，卻一樣在古菌基因裡測到對抗青黴素與萬古黴素的古老機制，揭示這是演化億萬年的軍備競賽。',
      en: 'Resistance was often assumed to be purely a product of modern hospitals. Drilling into pristine 30,000-year-old Yukon permafrost, scientists found intact genes resisting modern antibiotics — proving microbial chemical warfare is ancient.'
    },
    source: {
      zh: '2011 · 加拿大育空地區 · Gerard Wright 團隊（《Nature》）',
      en: '2011 · Yukon permafrost, Canada · Gerard Wright et al. (Nature)'
    },
    query: 'Yukon permafrost 2011 antibiotic resistance 30000 years Nature'
  },

  // --- Medicine (16) ---
  {
    id: 'penicillin-mold',
    year: '1928',
    tag: 'medicine',
    title: {
      zh: '休假前沒洗的那個培養皿，救回數億條性命',
      en: 'An Unwashed Petri Dish Left Before Vacation'
    },
    story: {
      zh: '弗萊明度完兩週假回來整理雜亂實驗桌，準備倒掉發霉的葡萄球菌培養皿時多看了一眼：那團青黴菌周圍竟乾乾淨淨圈出一道空白抑菌環。一場沒收桌子的疏忽，正式開啟了人類的抗生素時代。',
      en: 'Returning from holiday, Alexander Fleming glanced at a discarded Staphylococcus plate before tossing it and saw a crisp halo cleared around a stray speck of Penicillium mold. That clutter inaugurated the antibiotic era.'
    },
    source: {
      zh: '1928 · 倫敦聖瑪麗醫院 · Alexander Fleming（1945 諾貝爾生醫獎）',
      en: '1928 · St Mary’s Hospital, London · Alexander Fleming (1945 Nobel Prize)'
    },
    query: 'Alexander Fleming 1928 penicillin mold petri dish'
  },
  {
    id: 'insulin-pancreas-ants',
    year: '1889',
    tag: 'medicine',
    title: {
      zh: '蒼蠅圍聚在甜尿旁邊，把糖尿病與胰臟連在了一起',
      en: 'Flies Clustering Around Urine Linked Diabetes to the Pancreas'
    },
    story: {
      zh: '閔可夫斯基與馮·梅林切除狗的胰臟原本只想研究脂肪消化，管理員卻抱怨手術後的狗頻頻尿在地上且總引來成群蒼蠅。檢驗後赫然發現尿液滿是糖分，直接指出了胰島素存在的線索。',
      en: 'Removing a dog’s pancreas strictly to study fat digestion, Minkowski and von Mering noticed swarms of flies drawn to its puddles on the lab floor. Testing revealed sugar in the urine — pinning diabetes to the pancreas.'
    },
    source: {
      zh: '1889 · 史特拉斯堡大學 · Oskar Minkowski & Josef von Mering',
      en: '1889 · University of Strasbourg · Oskar Minkowski & Josef von Mering'
    },
    query: 'Minkowski von Mering 1889 pancreas diabetes urine flies'
  },
  {
    id: 'h-pylori-easter-holiday',
    year: '1982',
    tag: 'medicine',
    title: {
      zh: '一場復活節長假，讓胃潰瘍的真兇多長了三天',
      en: 'An Easter Holiday Gave Ulcer Bacteria Time to Grow'
    },
    story: {
      zh: '醫界過去深信胃酸強到不可能有細菌存活，潰瘍全是壓力造成。巴里·馬歇爾的培養皿原本照規定 48 小時沒動靜就會丟棄，偏逢 1982 年復活節連假被多留了五天，終於長出改變胃腸醫學的幽門螺旋桿菌。',
      en: 'Medicine assumed stomach acid sterilized all life, blaming ulcers on stress. Standard plates were tossed after two days, yet an Easter weekend in 1982 left cultures incubating for five — letting Helicobacter pylori finally appear.'
    },
    source: {
      zh: '1982 · 澳洲伯斯皇家醫院 · Barry Marshall & Robin Warren（2005 諾貝爾獎）',
      en: '1982 · Royal Perth Hospital · Barry Marshall & Robin Warren'
    },
    query: 'Barry Marshall Robin Warren 1982 H pylori Easter weekend'
  },
  {
    id: 'cowpox-smallpox-vaccine',
    year: '1796',
    tag: 'medicine',
    title: {
      zh: '擠奶婦雙手的牛痘水泡，築起人類首道疫苗防線',
      en: 'Milkmaids’ Mild Blisters Ended a Millennial Plague'
    },
    story: {
      zh: '英國鄉間流傳「得過輕微牛痘的擠奶婦幾乎不會染上致命天花」。鄉村醫師愛德華·詹納沒有當成迷信一笑置之，而是驗證了這套跨物種免疫現象，開啟了最終根除天花與預防醫學的長征。',
      en: 'Rural folklore held that milkmaids who caught mild cowpox rarely contracted deadly smallpox. Testing that quiet observation, Edward Jenner laid the foundation for vaccination and the eventual eradication of smallpox.'
    },
    source: {
      zh: '1796 · 英國格洛斯特郡伯克利 · Edward Jenner',
      en: '1796 · Berkeley, Gloucestershire · Edward Jenner'
    },
    query: 'Edward Jenner 1796 cowpox smallpox milkmaid vaccination'
  },
  {
    id: 'ether-anesthesia-frolics',
    year: '1842',
    tag: 'medicine',
    title: {
      zh: '原本只是歐美派對遊戲的乙醚，走進了手術室',
      en: 'A Parlor Party Gas Stepped Into the Operating Room'
    },
    story: {
      zh: '十九世紀初年輕人流行辦「乙醚派對」吸入蒸氣嘻笑狂歡，醫師克勞福德·朗發現參與者跌撞瘀青卻毫無痛覺。這個觀察讓外科手術不再是一場清醒受刑，從此能從容精細地救命。',
      en: 'Before hospitals used it, young adults threw "ether frolics" to inhale sweet vapors for amusement. Noticing bruised guests felt no pain, Crawford Long brought ether into surgery, ending the era of conscious operations.'
    },
    source: {
      zh: '1842 · 美國喬治亞州傑斐遜 · Crawford W. Long（1846 Morton 公開演示）',
      en: '1842 · Jefferson, Georgia · Crawford Long (public demo by Morton, 1846)'
    },
    query: 'Crawford Long 1842 ether frolics anesthesia surgery'
  },
  {
    id: 'warfarin-spoiled-clover',
    year: '1933',
    tag: 'medicine',
    title: {
      zh: '暴風雪裡抱著病牛血桶的農夫，帶來現代抗凝血藥',
      en: 'A Farmer’s Bucket of Unclotting Blood Saved Millions'
    },
    story: {
      zh: '威斯康辛農夫愛德·卡爾森在暴風雪中把不會凝固的牛血與發霉草木樨乾草送到實驗室求助。化學家林克從中分離出雙香豆素，先變成鼠藥，後來成為守護中風與換瓣膜病人的華法林。',
      en: 'Driving through a blizzard with dead cattle and a bucket of unclotting blood, farmer Ed Carlson reached Karl Link’s lab. Tracking the toxin in moldy sweet clover yielded warfarin — a cornerstone drug preventing deadly clots.'
    },
    source: {
      zh: '1933 · 威斯康辛大學麥迪遜分校 · Ed Carlson & Karl Paul Link',
      en: '1933 · University of Wisconsin–Madison · Ed Carlson & Karl Paul Link'
    },
    query: 'warfarin 1933 Karl Link Ed Carlson moldy sweet clover'
  },
  {
    id: 'pacemaker-wrong-resistor',
    year: '1956',
    tag: 'medicine',
    title: {
      zh: '伸手拿錯一顆電阻，造出讓心臟穩穩跳動的節拍器',
      en: 'Grabbing the Wrong Resistor Made a Heart Beat Again'
    },
    story: {
      zh: '工程師格雷巴奇原本只想組裝記錄心跳雜音的儀器，卻在零件盒摸錯了一顆阻值大上一百倍的電阻。機器沒有錄音，反而不急不徐打出 1.8 毫秒一次的脈衝——第一顆體內植入心律調節器誕生。',
      en: 'Building a circuit to record heart sounds, Wilson Greatbatch accidentally pulled a resistor a hundred times larger from his parts box. Instead of recording, the circuit emitted steady rhythmic pulses — birthing the implantable pacemaker.'
    },
    source: {
      zh: '1956 · 紐約水牛城 · Wilson Greatbatch',
      en: '1956 · Buffalo, New York · Wilson Greatbatch'
    },
    query: 'Wilson Greatbatch 1956 pacemaker wrong resistor'
  },
  {
    id: 'semmelweis-handwashing',
    year: '1847',
    tag: 'medicine',
    title: {
      zh: '隔壁助產士病房的死亡率低了十倍，逼出了洗手這件事',
      en: 'A Tenfold Gap Between Two Wards Revealed Handwashing'
    },
    story: {
      zh: '在細菌理論還沒確立的 1847 年，塞麥爾維斯比對發現醫師接生病房的產褥熱死亡率遠高於助產士病房。差異在於醫師常剛解剖完屍體便直接接生；改用含氯石灰水洗手後，死亡率迅速崩落。',
      en: 'Decades before germ theory took hold, Ignaz Semmelweis saw mothers dying far more often in the doctors’ ward than the midwives’ ward. Doctors walked straight from autopsies to births; simple chlorinated handwashing slashed deaths dramatically.'
    },
    source: {
      zh: '1847 · 維也納總醫院 · Ignaz Semmelweis',
      en: '1847 · Vienna General Hospital · Ignaz Semmelweis'
    },
    query: 'Ignaz Semmelweis 1847 Vienna handwashing puerperal fever'
  },
  {
    id: 'lithium-guinea-pigs',
    year: '1949',
    tag: 'medicine',
    title: {
      zh: '想測尿酸毒性，結果滿籠子躁動天竺鼠都安靜了下來',
      en: 'Testing Urine Toxicity Calmed Restless Guinea Pigs'
    },
    story: {
      zh: '精神科醫師約翰·凱德為了讓尿酸溶進水裡好測試毒性，隨手選用溶解度高的鋰鹽，不料注入後天竺鼠變得異常溫順平靜。他敏感察覺這正是鋰離子的鎮定效果，改變了躁鬱症患者的命運。',
      en: 'Seeking a soluble salt to test uric acid’s toxicity, psychiatrist John Cade picked lithium urate and watched his guinea pigs grow unexpectedly calm. That accidental calm introduced lithium therapy for bipolar disorder.'
    },
    source: {
      zh: '1949 · 澳洲墨爾本 · John Cade',
      en: '1949 · Melbourne, Australia · John Cade'
    },
    query: 'John Cade 1949 lithium bipolar guinea pigs uric acid'
  },
  {
    id: 'viagra-angina-trial',
    year: '1992',
    tag: 'medicine',
    title: {
      zh: '心絞痛臨床試驗效果平平，但受試者集體拒絕繳回剩藥',
      en: 'A Disappointing Heart Trial Where Patients Kept the Pills'
    },
    story: {
      zh: '輝瑞測試心血管新藥西地那非時，舒緩胸痛的效果不甚理想，偏偏研究護士回報男性受試者出現一項奇妙的「共通副作用」且不願退藥。團隊順勢轉向血管平滑肌研究，徹底改寫藥物開發史。',
      en: 'Pfizer’s angina compound sildenafil barely eased chest pain, yet male trial volunteers were oddly reluctant to return unused pills. Tracking the unexpected vascular side effect turned a stalled heart drug into Viagra.'
    },
    source: {
      zh: '1992 · 英國威爾斯梅瑟蒂德菲爾 · 輝瑞臨床試驗（1998 核准）',
      en: '1992 · Merthyr Tydfil, Wales · Pfizer clinical trial (approved 1998)'
    },
    query: 'sildenafil Viagra 1992 angina trial Wales Pfizer'
  },
  {
    id: 'cisplatin-platinum-electrodes',
    year: '1965',
    tag: 'medicine',
    title: {
      zh: '以為電場停住細菌分裂，其實兇手是溶掉的白金電極',
      en: 'Not the Electric Field — Dissolved Platinum Stopped Division'
    },
    story: {
      zh: '生物物理學家羅森伯格用交流電照測大腸桿菌時，發現它們變成細長絲狀卻不再分裂。追查才發現根本不是電流，而是以為絕對惰性的白金電極意外溶出的順鉑化合物，後來成為抗癌化療支柱。',
      en: 'Applying electric fields to E. coli, Barnett Rosenberg watched cells stretch into long filaments without dividing. The culprit was not electricity but platinum leached from supposedly inert electrodes — discovering the anticancer drug cisplatin.'
    },
    source: {
      zh: '1965 · 密西根州立大學 · Barnett Rosenberg 團隊',
      en: '1965 · Michigan State University · Barnett Rosenberg et al.'
    },
    query: 'Barnett Rosenberg 1965 cisplatin platinum electrodes E coli'
  },
  {
    id: 'cholera-water-pump-map',
    year: '1854',
    tag: 'medicine',
    title: {
      zh: '把死亡地址點上街道地圖，讓臭氣學說瞬間破功',
      en: 'Dots on a Street Map Toppled the Miasma Theory'
    },
    story: {
      zh: '倫敦蘇活區霍亂爆發時，主流醫學深信病原來自惡臭毒霧。醫師約翰·斯諾逐戶訪查並把每筆死亡畫成黑條標上地圖，赫然發現密度圍繞著寬街水泵。拆掉抽水把手後，疫情數日內平息。',
      en: 'With mainstream doctors blaming London’s cholera outbreak on foul air, John Snow marked every death on a street map. Clusters centered unmistakably on the Broad Street pump; removing its handle helped confirm waterborne disease.'
    },
    source: {
      zh: '1854 · 倫敦蘇活區寬街水泵 · John Snow',
      en: '1854 · Broad Street Pump, Soho, London · John Snow'
    },
    query: 'John Snow 1854 Broad Street pump cholera map'
  },
  {
    id: 'quinine-bark-history',
    year: '1630s',
    tag: 'medicine',
    title: {
      zh: '不認識瘧原蟲的時代，先從安第斯樹皮借來解藥',
      en: 'Bark From the Andes Treated Malaria Centuries Before Germs'
    },
    story: {
      zh: '早於人類明白蚊子與寄生蟲關係兩百五十多年，秘魯安第斯地區使用金雞納樹皮退熱的經驗便經傳教士帶回歐洲。這段跨越海洋的草藥知識，成為後來純化奎寧與現代抗瘧藥的起點。',
      en: 'Centuries before anyone knew parasites or mosquitoes spread malaria, Andean knowledge of fever-relieving cinchona bark traveled from Peru to Europe, paving the way for the isolation of quinine.'
    },
    source: {
      zh: '1630s · 秘魯與歐洲 · 金雞納樹皮（1820 法國化學家純化奎寧）',
      en: '1630s · Peru to Europe · Cinchona bark (quinine isolated 1820)'
    },
    query: 'cinchona bark 1630s Peru quinine malaria history'
  },
  {
    id: 'cyclosporine-soil-sample',
    year: '1970',
    tag: 'medicine',
    title: {
      zh: '員工度假順手挖回的泥土，開啟器官移植存活年代',
      en: 'A Vacation Soil Bag Changed Organ Transplantation'
    },
    story: {
      zh: '瑞士藥廠鼓勵員工出差度假時順便帶回土壤篩選抗生素。一袋從挪威高地挖回的泥巴裡長出普通黴菌，沒成為強效抗生素，卻壓制免疫排斥且不破壞骨髓，讓換心換肝不再只能仰賴運氣。',
      en: 'Employees at Sandoz routinely gathered soil on vacations to screen for antibiotics. A Norwegian dirt sample yielded a fungus weak against germs yet remarkable at stopping organ rejection — cyclosporine transformed transplants.'
    },
    source: {
      zh: '1970 · 挪威哈當厄爾高原與瑞士巴塞爾 · Sandoz / Jean-François Borel',
      en: '1970 · Hardangervidda, Norway & Basel · Sandoz / Jean-François Borel'
    },
    query: 'cyclosporine 1970 Norway soil sample Sandoz Borel'
  },
  {
    id: 'vitamin-c-scurvy-trial',
    year: '1747',
    tag: 'medicine',
    title: {
      zh: '甲板上的兩顆柳丁與一顆檸檬，寫下首場現代臨床對照',
      en: 'Two Oranges and a Lemon Sparked Controlled Trials'
    },
    story: {
      zh: '大航海時代壞血病奪走的水手比海戰還多。蘇格蘭船醫林德在索爾茲伯里號挑出 12 名病患分組給予醋、海水或柑橘，六天後吃柳丁與檸檬的兩人幾乎痊癒，孕育了現代臨床對照試驗概念。',
      en: 'With scurvy killing more sailors than battle, ship surgeon James Lind split twelve afflicted men into six dietary pairs aboard HMS Salisbury. Those given oranges and lemons recovered within days, pioneering the controlled trial.'
    },
    source: {
      zh: '1747 · 英國海軍索爾茲伯里號 · James Lind',
      en: '1747 · HMS Salisbury · James Lind'
    },
    query: 'James Lind 1747 scurvy citrus HMS Salisbury controlled trial'
  },
  {
    id: 'heparin-dog-liver',
    year: '1916',
    tag: 'medicine',
    title: {
      zh: '想找加速凝血的成分，卻找到讓血液永遠不結塊的物質',
      en: 'Looking for a Clotting Agent, Finding Its Opposite'
    },
    story: {
      zh: '二年級醫學生傑伊·麥克林被分配去提取能幫助止血的磷脂成分，卻在放置狗肝萃取物一陣子後發現它竟徹底阻止血液凝固。這項逆向結果誕生了外科與洗腎室必備的肝素。',
      en: 'Assigned to isolate a blood-clotting factor, second-year medical student Jay McLean kept checking a canine liver extract and found it stopped coagulation entirely. Heparin went on to make open-heart surgery and dialysis safe.'
    },
    source: {
      zh: '1916 · 約翰霍普金斯大學 · Jay McLean & William Henry Howell',
      en: '1916 · Johns Hopkins University · Jay McLean & William Howell'
    },
    query: 'Jay McLean 1916 heparin dog liver Johns Hopkins'
  },

  // --- Computing (14) ---
  {
    id: 'first-computer-bug-moth',
    year: '1947',
    tag: 'computing',
    title: {
      zh: '貼進工程日誌的那隻飛蛾，讓「debug」有了實體長相',
      en: 'A Moth Taped Into the Logbook Made "Bug" Literal'
    },
    story: {
      zh: '哈佛 Mark II 電腦運算突然當機，工程師順著繼電器排線排查，竟在第 70 號接點夾出一隻死飛蛾。格蕾絲·霍普團隊將牠膠帶黏上工作日誌並寫下「發現首個真正的 bug」，成為軟體史最著名的註腳。',
      en: 'When Harvard’s Mark II computer halted, operators pulled a trapped moth from Relay #70. Taping it into the logbook with the note "First actual case of bug being found," Grace Hopper’s team immortalized the term debugging.'
    },
    source: {
      zh: '1947 · 哈佛大學 Mark II 日誌（現藏史密森尼博物館） · Grace Hopper 團隊',
      en: '1947 · Harvard Mark II logbook (Smithsonian) · Grace Hopper team'
    },
    query: '1947 Mark II moth Relay 70 Grace Hopper first actual bug'
  },
  {
    id: 'jacquard-punched-cards',
    year: '1804',
    tag: 'computing',
    title: {
      zh: '讓織布機織出繁複花紋的打孔紙卡，悄悄成為程式祖先',
      en: 'Punched Cards for Silk Brocade Became Early Software'
    },
    story: {
      zh: '雅卡爾改良提花織布機，用一連串打孔硬紙卡控制哪些經線舉起、哪些落下。這個「只換卡片不改機器就能換任務」的巧思，半世紀後啟發了分析機，一路連上二十世紀早期大型電腦。',
      en: 'Joseph Marie Jacquard strung together punched cards to dictate which threads rose on silk looms. Separating instructions from hardware inspired Babbage’s Analytical Engine and echoed through a century of early computing.'
    },
    source: {
      zh: '1804 · 法國里昂 · Joseph Marie Jacquard',
      en: '1804 · Lyon, France · Joseph Marie Jacquard'
    },
    query: 'Jacquard loom 1804 punched cards computing history'
  },
  {
    id: 'ada-lovelace-note-g',
    year: '1843',
    tag: 'computing',
    title: {
      zh: '在沒有實體機器的時代，先看見它不只能算數字',
      en: 'Seeing Music and Symbols Before the Machine Existed'
    },
    story: {
      zh: '愛達·洛芙萊斯原本受邀翻譯一篇分析機論文，她寫下的註解卻長達原文三倍。她在「註解 G」裡寫出計算白努利數的完整步驟，更點出這種機器只要編寫規則，未來連音樂與符號都能處理。',
      en: 'Asked only to translate an essay on Babbage’s Analytical Engine, Ada Lovelace added notes three times as long. Note G laid out the first published algorithm and foresaw machines manipulating music and symbols, not merely numbers.'
    },
    source: {
      zh: '1843 · 倫敦 · Ada Lovelace（《分析機草圖》註解 G）',
      en: '1843 · London · Ada Lovelace (Note G, Analytical Engine)'
    },
    query: 'Ada Lovelace 1843 Note G Bernoulli algorithm Analytical Engine'
  },
  {
    id: 'shannon-master-thesis',
    year: '1937',
    tag: 'computing',
    title: {
      zh: '21 歲的碩士論文，把十九世紀的冷門邏輯接進了電線',
      en: 'A Master’s Thesis Wired 19th-Century Logic Into Switches'
    },
    story: {
      zh: '十九世紀布林代數原本只躺在哲學與純數學的角落。香農暑假到貝爾實驗室打工擺弄電話交換繼電器，突然看出「開／關」正好對應「真／假」，寫下被後世譽為二十世紀最重要之一的碩士論文。',
      en: 'Boolean algebra had sat quietly in pure logic for decades. While working on telephone relays, 21-year-old Claude Shannon saw that open and closed switches could execute true-and-false logic — laying the blueprint for digital computers.'
    },
    source: {
      zh: '1937 · 麻省理工學院碩士論文 · Claude E. Shannon',
      en: '1937 · MIT master’s thesis · Claude E. Shannon'
    },
    query: 'Claude Shannon 1937 master thesis Boolean relay circuits'
  },
  {
    id: 'world-wide-web-cern-memo',
    year: '1989',
    tag: 'computing',
    title: {
      zh: '主管在邊緣批下「模糊但令人興奮」的內部備忘錄',
      en: 'A Memo Marked "Vague, But Exciting"'
    },
    story: {
      zh: '為了不讓歐洲核子研究組織的人員與實驗資料隨離職四散，柏內茲-李寫了份極不起眼的內部管理提案。主管在封面批註「Vague, but exciting」默許他試試看，全球資訊網就從這行潦草字跡發芽。',
      en: 'Frustrated that CERN physicists kept losing project notes across incompatible systems, Tim Berners-Lee circulated a modest memo. His supervisor penciled "Vague, but exciting" at the top — letting the World Wide Web quietly begin.'
    },
    source: {
      zh: '1989 · 瑞士日內瓦 CERN · Tim Berners-Lee（批註者 Mike Sendall）',
      en: '1989 · CERN, Geneva · Tim Berners-Lee (noted by Mike Sendall)'
    },
    query: 'Tim Berners-Lee 1989 CERN vague but exciting memo'
  },
  {
    id: 'qr-code-go-game',
    year: '1994',
    tag: 'computing',
    title: {
      zh: '午休下了一盤圍棋，催生今天掃遍街巷的黑白方塊',
      en: 'A Lunchtime Game of Go Inspired the QR Code'
    },
    story: {
      zh: '豐田零件廠急需能高速辨識又不佔空間的新條碼，負責開發的原昌宏總卡在機器辨識角度容易混淆。直到某天午休盯著黑白棋盤上的子落位置，他突然領悟二維矩陣座標與三個定位角方塊的解法。',
      en: 'Struggling to replace slow one-dimensional barcodes in auto factories, engineer Masahiro Hara found his breakthrough watching black and white stones on a lunchtime Go board — designing the two-dimensional QR Code.'
    },
    source: {
      zh: '1994 · 日本愛知縣電裝公司（Denso Wave） · 原昌宏（Masahiro Hara）',
      en: '1994 · Denso Wave, Japan · Masahiro Hara'
    },
    query: 'Masahiro Hara 1994 QR code Go game Denso'
  },
  {
    id: 'webcam-coffee-pot',
    year: '1991',
    tag: 'computing',
    title: {
      zh: '只是不想白跑一趟樓下看空咖啡壺，誕生史上第一台網路攝影機',
      en: 'The First Webcam Simply Watched an Empty Coffee Pot'
    },
    story: {
      zh: '劍橋大學電腦實驗室只有「特洛伊房」放了一具咖啡壺，樓上工程師常走下去才撲空。幾個研究員把黑白鏡頭對準壺身並分享到內網桌面，這場怕白走路的小懶惰催生了網路即時影像。',
      en: 'Tired of walking down flights of stairs only to find the lab’s Trojan Room coffee pot empty, Cambridge researchers pointed a spare grayscale camera at it and streamed tiny frames across the network — inventing the webcam.'
    },
    source: {
      zh: '1991 · 英國劍橋大學電腦實驗室 · Quentin Stafford-Fraser & Paul Jardetzky',
      en: '1991 · Cambridge Computer Lab · Trojan Room coffee pot'
    },
    query: 'Trojan Room coffee pot 1991 Cambridge first webcam'
  },
  {
    id: 'packet-switching-resilience',
    year: '1964',
    tag: 'computing',
    title: {
      zh: '為了承受斷裂風險的通訊草稿，成為全球網路的呼吸方式',
      en: 'A Resilient Network Designed to Survive Severed Lines'
    },
    story: {
      zh: '冷戰時保羅·巴蘭擔心單一交換中心一炸即全盤癱瘓，提出把整封訊息切成微小「封包」，各自分散繞路再於終點重組。這套分散容錯架構被電信巨頭嘲笑多年，最後卻撐起今日整個網際網路。',
      en: 'Tasked with designing communications resilient to damaged hubs, Paul Baran proposed chopping messages into tiny packets that route independently and reassemble at the destination. Dismissed by telecom giants, packet switching became the internet.'
    },
    source: {
      zh: '1964 · 美國蘭德公司報告 · Paul Baran（英國 Donald Davies 獨立提出）',
      en: '1964 · RAND Corporation · Paul Baran (independently by Donald Davies)'
    },
    query: 'Paul Baran 1964 RAND packet switching internet history'
  },
  {
    id: 'postscript-printer-font',
    year: '1982',
    tag: 'computing',
    title: {
      zh: '離開大公司之後，用數學曲線把文字從點陣鋸齒中解放',
      en: 'Mathematical Curves Freed Type From Jagged Pixels'
    },
    story: {
      zh: '沃諾克與格施克在施樂研究多年未獲採納，乾脆辭職創辦小公司，用貝茲曲線描述字形讓任何螢幕與印表機放大都不再鋸齒。PostScript 意外點燃了 1980 年代桌上出版與數位字體革命。',
      en: 'Leaving Xerox when their page-description research stalled, John Warnock and Charles Geschke turned letters into scalable mathematical curves. PostScript ignited desktop publishing across studios and homes.'
    },
    source: {
      zh: '1982 · 美國加州聖荷西 Adobe · John Warnock & Charles Geschke',
      en: '1982 · Adobe, San Jose · John Warnock & Charles Geschke'
    },
    query: 'PostScript 1982 Warnock Geschke Adobe desktop publishing'
  },
  {
    id: 'touchscreen-air-traffic',
    year: '1965',
    tag: 'computing',
    title: {
      zh: '幫航管員省下視線切換的一塊觸控玻璃',
      en: 'Touch Glass Built So Radar Operators Could Keep Looking'
    },
    story: {
      zh: '英國皇家雷達機構的約翰遜煩惱航管員必須一邊緊盯暗室雷達光點、一邊摸索桌上的旋鈕。他在顯示屏表面鋪上導線做出早期電容式觸控螢幕，雖然笨重昂貴，卻讓「直接觸碰畫面」第一次成立。',
      en: 'To spare air-traffic controllers from glancing between glowing radar scopes and control panels, E. A. Johnson coated a screen with conductive wires in 1965 — crafting the first working capacitive touchscreen.'
    },
    source: {
      zh: '1965 · 英國皇家雷達機構（RRE Malvern） · E. A. Johnson',
      en: '1965 · Royal Radar Establishment, Malvern · E. A. Johnson'
    },
    query: 'E A Johnson 1965 capacitive touchscreen air traffic radar'
  },
  {
    id: 'rsa-public-key-seder',
    year: '1977',
    tag: 'computing',
    title: {
      zh: '逾越節晚宴後失眠的深夜，想出陌生人也能寄密信的鑰匙',
      en: 'A Sleepless Night Turned Prime Factors Into Modern Privacy'
    },
    story: {
      zh: '里維斯特、薩莫爾與阿德曼反覆推翻了四十多個公開金鑰點子。1977 年春晚宴返家後，里維斯特在失眠夜裡把兩個大質數相乘容易、拆解極難的特性寫進數論同餘式，一舉造就保護網路銀行與 HTTPS 的 RSA。',
      en: 'After rejecting dozens of candidate ciphers, Ron Rivest returned from a Passover dinner unable to sleep and scribbled an equation pairing easy multiplication with hard prime factoring. RSA still underpins secure web traffic today.'
    },
    source: {
      zh: '1977 · 麻省理工學院 · Rivest, Shamir & Adleman',
      en: '1977 · MIT · Rivest, Shamir & Adleman'
    },
    query: 'RSA 1977 Rivest Shamir Adleman Passover sleepless night'
  },
  {
    id: 'unicode-pangram-design',
    year: '1987',
    tag: 'computing',
    title: {
      zh: '厭倦了寄封信就變亂碼，工程師替世界文字蓋了同一棟樓',
      en: 'Ending Garbled Text by Building One House for Every Script'
    },
    story: {
      zh: '早期電腦圈各國各設編碼表，中、日、韓、阿拉伯文一換台機器就崩成亂碼。一群工程師在 1987 年起草「所有語言共居一張字元表」的構想，最終長成今日承載逾十五萬字元的 Unicode。',
      en: 'Incompatible regional encodings long turned multilingual files into gibberish. In 1987 a small team sketched a single universal table where every script could share the same file — evolving into Unicode.'
    },
    source: {
      zh: '1987–1991 · Xerox 與 Apple 聯合提案 · Joe Becker, Lee Collins & Mark Davis',
      en: '1987–1991 · Xerox & Apple · Joe Becker, Lee Collins & Mark Davis'
    },
    query: 'Unicode 1988 Joe Becker Lee Collins Mark Davis history'
  },
  {
    id: 'mouse-wooden-shell',
    year: '1964',
    tag: 'computing',
    title: {
      zh: '兩枚垂直滾輪加上一具手刨木頭外殼，抓住了螢幕游標',
      en: 'Two Perpendicular Wheels Inside a Carved Block of Wood'
    },
    story: {
      zh: '恩格爾巴特團隊比較了光筆、搖桿與膝蓋轉輪後，由比爾·英格利許在車間刨出裝著兩枚金屬輪的木盒。細細拖著電線的模樣像極了老鼠，它默默改變了億萬人與電腦相處的肢體直覺。',
      en: 'After testing light pens, joysticks, and knee controls, Bill English carved a wooden block around two perpendicular metal wheels for Douglas Engelbart. Its trailing wire earned it the nickname "mouse."'
    },
    source: {
      zh: '1964 · 史丹佛研究所（SRI） · Douglas Engelbart & Bill English',
      en: '1964 · Stanford Research Institute · Douglas Engelbart & Bill English'
    },
    query: 'Douglas Engelbart Bill English 1964 wooden mouse prototype'
  },
  {
    id: 'gps-sputnik-doppler',
    year: '1957',
    tag: 'computing',
    title: {
      zh: '聽著蘇聯衛星的嗶嗶聲，逆向推算出了今天的 GPS 衛星定位',
      en: 'Listening to Sputnik’s Beep Sparked Global Positioning'
    },
    story: {
      zh: '兩名約翰霍普金斯物理學家在午餐時用都卜勒頻移算出剛升空史普尼克 1 號的軌道。主管隨口反問：如果能從已知地點算出未知衛星，那反過來也能從已知衛星算出地面哪裡嗎？這句話催生了 GPS。',
      en: 'Tracking Sputnik 1’s radio shift over lunch, two physicists plotted the satellite’s orbit. Their director asked the reverse question: if a known point can locate a satellite, can known satellites locate any point on Earth?'
    },
    source: {
      zh: '1957 · 約翰霍普金斯應用物理實驗室 · William Guier, George Weiffenbach & Frank McClure',
      en: '1957 · Johns Hopkins APL · Guier, Weiffenbach & McClure'
    },
    query: 'Sputnik 1957 Doppler shift Johns Hopkins APL GPS Transit'
  },

  // --- Earth (14) ---
  {
    id: 'continental-drift-jigsaw',
    year: '1912',
    tag: 'earth',
    title: {
      zh: '把南美與非洲海岸線拉在一起看，像同一張被撕破的舊信紙',
      en: 'Coastlines That Fit Like a Torn Letter'
    },
    story: {
      zh: '氣象學家韋格納看著世界地圖疑惑南美東岸與非洲西岸怎麼契合得宛如拼圖，連古老蕨類化石都恰好接軌。他因此提出大陸漂移說遭嘲笑數十年，直到海底擴張證實板塊真的在腳下緩慢行走。',
      en: 'Meteorologist Alfred Wegener was struck by how South America and Africa fit like torn paper, matching ancient fossils on both shores. Ridiculed for decades, continental drift became the centerpiece of plate tectonics.'
    },
    source: {
      zh: '1912 · 德國法蘭克福地質學會演講 · Alfred Wegener',
      en: '1912 · Frankfurt Geological Association · Alfred Wegener'
    },
    query: 'Alfred Wegener 1912 continental drift fossils jigsaw'
  },
  {
    id: 'chicxulub-iridium-layer',
    year: '1980',
    tag: 'earth',
    title: {
      zh: '拿稀有金屬當碼錶測沉積速度，卻撞上恐龍滅絕的灰燼層',
      en: 'Measuring Sediment Speed With Iridium Hit Dinosaur Extinction'
    },
    story: {
      zh: '沃爾特·阿瓦雷茲只想靠微量的宇宙銥元素估算義大利岩石層沉積了多久，物理學家父親一測卻驚呼交界處銥含量暴增上百倍。這條薄薄黏土層證實六千六百萬年前曾有小行星撞擊改寫生命史。',
      en: 'Using cosmic iridium to clock limestone deposition in Italy, Walter Alvarez and his physicist father found a hundredfold spike right where dinosaurs vanished — exposing the Chicxulub asteroid impact.'
    },
    source: {
      zh: '1980 · 義大利古比奧地層 · Luis & Walter Alvarez（《Science》）',
      en: '1980 · Gubbio, Italy · Luis & Walter Alvarez (Science)'
    },
    query: 'Alvarez 1980 iridium layer Gubbio Chicxulub extinction'
  },
  {
    id: 'earth-age-lead-cleanroom',
    year: '1956',
    tag: 'earth',
    title: {
      zh: '為了算準地球幾歲，意外揪出覆蓋全人類血液的鉛污染',
      en: 'Dating Earth Uncovered Global Lead Contamination'
    },
    story: {
      zh: '派特森測定隕石鉛同位素算出地球年齡為 45.5 億年，期間卻一直被實驗室空氣裡莫名其妙的鉛灰干擾。打造超潔淨室追查源頭後，他揭穿含鉛汽油讓現代人體含鉛量暴增數百倍並推動禁用。',
      en: 'Clair Patterson built the first ultra-clean lab simply to stop stray lead from ruining his meteorite dating of Earth (4.55 billion years). Tracing that airborne dust exposed global pollution from leaded gasoline.'
    },
    source: {
      zh: '1956 · 加州理工學院 · Clair Cameron Patterson',
      en: '1956 · Caltech · Clair Patterson'
    },
    query: 'Clair Patterson 1956 age of Earth cleanroom leaded gasoline'
  },
  {
    id: 'deep-sea-hydrothermal-vents',
    year: '1977',
    tag: 'earth',
    title: {
      zh: '以為漆黑海底只有荒漠，卻遇見不靠太陽活下去的巨型管蟲',
      en: 'A Living Oasis Without Sunlight Miles Below the Waves'
    },
    story: {
      zh: '阿爾文號潛艇下潛至 2500 公尺加拉巴哥海溝原只想測量海底熱泉溫度，探照燈卻照出高聳的紅冠巨型管蟲與盲蝦群。人類第一次確認生命根本不必只靠陽光，地底硫化氫同樣能燃起生態系。',
      en: 'Diving 2,500 meters near the Galápagos strictly to map warm volcanic seeps, scientists aboard Alvin lit up towering red tube worms thriving in total darkness — proving ecosystems can run on chemistry instead of sunlight.'
    },
    source: {
      zh: '1977 · 加拉巴哥裂谷 · DSV Alvin 潛艇考察隊（Woods Hole）',
      en: '1977 · Galápagos Rift · DSV Alvin expedition (WHOI)'
    },
    query: '1977 Alvin hydrothermal vents Galapagos giant tube worms'
  },
  {
    id: 'ozone-hole-data-outlier',
    year: '1985',
    tag: 'earth',
    title: {
      zh: '衛星軟體自動刪掉「異常低值」，老老實實的地面紀錄救了天空',
      en: 'Software Filtered Out the Ozone Hole as an Error'
    },
    story: {
      zh: '南極英國站人員發現春季臭氧量年年暴跌，一度不敢相信直到反覆檢修老式光譜儀仍如故。後來追查發現美國衛星其實早就拍到了，只是濾除程式認定數字低得太離譜而自動當雜訊丟掉。',
      en: 'British observers in Antarctica double-checked aging instruments as spring ozone plunged year after year. American satellites had actually recorded the drop all along — software simply discarded the lows as impossible glitches.'
    },
    source: {
      zh: '1985 · 英國南極調查局哈雷站 · Joe Farman, Brian Gardiner & Jonathan Shanklin',
      en: '1985 · Halley Bay, Antarctica · Farman, Gardiner & Shanklin'
    },
    query: '1985 ozone hole Farman Halley Bay satellite outlier filter'
  },
  {
    id: 'keeling-curve-co2',
    year: '1958',
    tag: 'earth',
    title: {
      zh: '這條會呼吸的鋸齒曲線，替人類留下了地球發燒的日記',
      en: 'A Sawtooth Line That Recorded Earth Breathing'
    },
    story: {
      zh: '基林帶著自己手工調校的氣體分析儀登上夏威夷高山，起初只打算長期記錄純淨空氣中的二氧化碳。結果數據畫出宛如肺葉呼吸的季節起伏，以及逐年攀升無法否認的上升斜率。',
      en: 'Setting a precise analyzer high on Mauna Loa, Charles David Keeling simply wanted clean baseline readings of atmospheric CO2. His steady chart captured the planet’s seasonal breath — riding atop a relentless upward climb.'
    },
    source: {
      zh: '1958 · 夏威夷茂納羅亞觀測站 · Charles David Keeling（Keeling Curve）',
      en: '1958 · Mauna Loa Observatory · Charles David Keeling'
    },
    query: 'Charles David Keeling 1958 Mauna Loa CO2 curve'
  },
  {
    id: 'mid-ocean-magnetic-stripes',
    year: '1963',
    tag: 'earth',
    title: {
      zh: '海底玄武岩上的斑馬條紋，像磁帶般錄下地球磁極倒轉史',
      en: 'Seafloor Zebra Stripes Recorded Earth’s Magnetic Flips'
    },
    story: {
      zh: '海洋磁力儀掃過大西洋中洋脊兩側時，描出對稱得不可思議的黑白磁極條紋。這張意外的地質錄音帶證實新地殼不斷從裂谷湧出推開兩岸大陸，為板塊構造論補上最後一塊鐵證。',
      en: 'Towing magnetometers across mid-ocean ridges revealed strikingly symmetrical magnetic stripes. Like tape from a recorder, cooling seafloor lava had logged Earth’s reversing magnetic poles, sealing proof of seafloor spreading.'
    },
    source: {
      zh: '1963 · 英國劍橋 · Fred Vine & Drummond Matthews（及 Lawrence Morley）',
      en: '1963 · Cambridge · Vine, Matthews & Morley'
    },
    query: 'Vine Matthews Morley 1963 magnetic stripes seafloor spreading'
  },
  {
    id: 'ice-age-milankovitch',
    year: '1920s',
    tag: 'earth',
    title: {
      zh: '戰俘營裡靠紙筆算出的軌道節拍，半世紀後獲深海泥芯證實',
      en: 'Orbital Math From a Wartime Desk Matched Deep-Sea Mud'
    },
    story: {
      zh: '米蘭科維奇在一戰拘禁期間只用鉛筆與對數表，算出地球公轉橢圓率、傾角與歲差的百年週期。學界曾冷落他數十年，直到 1976 年海底有孔蟲岩芯證實冰河期確實跟隨天文節奏起落。',
      en: 'With only paper and log tables during World War I internment, Milutin Milanković calculated subtle wobbles in Earth’s orbit. Ignored for decades, his math matched deep-sea sediment cores uncovered in 1976.'
    },
    source: {
      zh: '1920s / 1976 · 貝爾格勒 · Milutin Milanković（Hays, Imbrie & Shackleton 驗證）',
      en: '1920s / 1976 · Belgrade · Milutin Milanković (verified 1976)'
    },
    query: 'Milutin Milankovic orbital cycles 1976 deep sea cores ice age'
  },
  {
    id: 'earths-solid-inner-core',
    year: '1936',
    tag: 'earth',
    title: {
      zh: '地震紙捲上多出來的一絲微弱反彈波，揭開實心鐵核',
      en: 'A Faint Seismic Echo Revealed Earth’s Solid Heart'
    },
    story: {
      zh: '大家原先都相信地心是一個單純的液態熔融球體。丹麥地震學家萊曼仔細檢查紐西蘭大地震在「陰影區」不該出現的微弱震波，推斷液態外核裡還藏著一顆堅硬的固態金屬內核。',
      en: 'Seismologists assumed Earth’s core was wholly molten. Checking weak waves arriving inside a supposed "shadow zone" after a 1929 New Zealand quake, Inge Lehmann deduced a solid inner core hiding inside the liquid one.'
    },
    source: {
      zh: '1936 · 丹麥哥本哈根 · Inge Lehmann（論文標題僅簡短寫作《P’》）',
      en: '1936 · Copenhagen · Inge Lehmann (paper titled simply "P’")'
    },
    query: 'Inge Lehmann 1936 inner core P prime seismic wave'
  },
  {
    id: 'stromatolites-living-fossils',
    year: '1956',
    tag: 'earth',
    title: {
      zh: '找石油卻在淺灣踩進了 35 億年前地球呼吸的模樣',
      en: 'Oil Prospectors Stumbled Into Earth’s Earliest Breath'
    },
    story: {
      zh: '探勘團隊在西澳鯊魚灣原本想尋覓礦藏，卻在鹹度極高的淺海遇見一簇簇岩石般的圓丘「疊層石」。裡面活著的藍綠菌群落，正是數十億年前默默將地球大氣填入氧氣的古老推手。',
      en: 'Surveying Western Australia’s Shark Bay, geologists came across eerie living domes called stromatolites. Built by cyanobacteria in hypersaline shallows, they mirror the 3.5-billion-year-old mats that oxygenated our atmosphere.'
    },
    source: {
      zh: '1956 · 西澳鯊魚灣哈梅林池 · Phillip Playford 等地質調查隊',
      en: '1956 · Shark Bay, Western Australia · Phillip Playford survey'
    },
    query: 'Shark Bay 1956 stromatolites discovery Playford cyanobacteria'
  },
  {
    id: 'earth-circumference-well',
    year: '240 BCE',
    tag: 'earth',
    title: {
      zh: '聽說遠方有一口正午無影的井，他只用一根木棍算出地球大小',
      en: 'A Sunlit Well and One Stick Measured the Planet'
    },
    story: {
      zh: '亞歷山卓圖書館長埃拉托斯特尼讀到紀錄：夏至正午太陽能直射塞尼城深井的井底。他立刻量出同日同刻亞歷山卓方尖碑的影長傾角約為圓周五十分之一，憑一項簡單幾何就把地球周長算得八九不離十。',
      en: 'Reading that noon sunlight hit the bottom of a well in Syene on the summer solstice, librarian Eratosthenes measured a shadow angle of 7.2 degrees in Alexandria — estimating Earth’s circumference with remarkable accuracy.'
    },
    source: {
      zh: '約 240 BCE · 埃及亞歷山卓圖書館 · Eratosthenes',
      en: 'c. 240 BCE · Library of Alexandria · Eratosthenes'
    },
    query: 'Eratosthenes 240 BCE circumference of Earth well Syene Alexandria'
  },
  {
    id: 'pompeii-time-capsule',
    year: '1748',
    tag: 'earth',
    title: {
      zh: '為王宮挖一條引水溝，敲開了一座睡了一千六百年的日常之城',
      en: 'Digging a Canal Reopened a Frozen Roman Morning'
    },
    story: {
      zh: '十八世紀工程兵在拿坡里郊外開鑿水渠時撞見彩繪壁畫與石像，原以為只是無名小鎮。幾十年間的層層清挖，讓被維蘇威火山灰完整封存的街市、烤爐麵包與塗鴉重新站回人間。',
      en: 'Soldiers digging an irrigation channel near Naples struck frescoes and marble statues beneath ash. Careful excavation uncovered Pompeii — preserving loaves in ovens, street signs, and everyday Roman life sealed in 79 CE.'
    },
    source: {
      zh: '1748 · 義大利坎帕尼亞（79 CE 維蘇威火山爆發掩埋）',
      en: '1748 · Campania, Italy (buried by Vesuvius, 79 CE)'
    },
    query: 'Pompeii 1748 rediscovery canal excavation Vesuvius'
  },
  {
    id: 'lake-nyos-outgassing',
    year: '1986',
    tag: 'earth',
    title: {
      zh: '沒有火焰的沉默噴發，讓地質學認識了會釋放窒息雲的深湖',
      en: 'A Silent Eruption Revealed Lakes Can Hold Deadly Breath'
    },
    story: {
      zh: '1986 年喀麥隆尼奧斯湖一夜之間湧出無聲無臭的二氧化碳重霧，震驚全球地質界。這場慘痛意外揭穿了火山底層氣體能在深湖底高壓累積的「湖泊噴發」機制，促成後來的垂直排氣管減災設計。',
      en: 'In 1986 a silent cloud of dense carbon dioxide spilled out of Cameroon’s Lake Nyos, alerting geologists to the rare hazard of limnic eruptions. Engineers subsequently installed degassing pipes to safely vent trapped gas.'
    },
    source: {
      zh: '1986 · 喀麥隆西北部尼奧斯湖（後續設置減災排氣管）',
      en: '1986 · Lake Nyos, Cameroon (degassing pipes installed 2001)'
    },
    query: 'Lake Nyos 1986 limnic eruption carbon dioxide degassing'
  },
  {
    id: 'yellowstone-supervolcano-caldera',
    year: '1960s',
    tag: 'earth',
    title: {
      zh: '站得夠遠看航照圖，才發現整座國家公園本身就是一座火山口',
      en: 'Zooming Out Revealed the Whole Park Was One Crater'
    },
    story: {
      zh: '站在地面上的旅人只能驚嘆間歇泉與熱泉，多年來沒人猜得出牠們的共同來源。直到 1960 年代地質學家把數張高空航照拚在一起往後退一步，赫然發現整片數十公里寬的盆地就是超級破火山口。',
      en: 'For a century visitors admired geysers and hot pools without grasping their scale. Only when geologists pieced together aerial photos in the 1960s did the entire Yellowstone basin snap into focus as one colossal caldera.'
    },
    source: {
      zh: '1960s · 美國懷俄明州黃石國家公園 · Robert L. Christiansen (USGS)',
      en: '1960s · Yellowstone National Park · Robert L. Christiansen (USGS)'
    },
    query: 'Yellowstone caldera 1960s Robert Christiansen USGS aerial photos'
  },

  // --- History (14) ---
  {
    id: 'rosetta-stone-trench',
    year: '1799',
    tag: 'history',
    title: {
      zh: '挖戰壕撬出來的一塊舊石頭，替沉默三千年的象形文配了字典',
      en: 'A Fortress Trench Unearthed a Key to Silent Stones'
    },
    story: {
      zh: '拿破崙軍隊在埃及拉希德整修老舊堡壘地基時，士兵撬出一塊寫滿三種文字的黑色玄武岩。這份同時刻著聖書體、世俗體與古希臘文的石碑，最終幫助商博良解開沉睡千年的古埃及文。',
      en: 'Reinforcing a fort near Rashid, French soldiers pulled a dark slab inscribed with three scripts from a crumbling wall. Carrying the same decree in hieroglyphs, Demotic, and Greek, the Rosetta Stone unlocked ancient Egypt.'
    },
    source: {
      zh: '1799 · 埃及拉希德 · Pierre-François Bouchard（1822 Champollion 破譯）',
      en: '1799 · Rashid, Egypt · Pierre-François Bouchard (deciphered 1822)'
    },
    query: 'Rosetta Stone 1799 Bouchard Champollion decipherment'
  },
  {
    id: 'dead-sea-scrolls-goat',
    year: '1947',
    tag: 'history',
    title: {
      zh: '對著洞穴丟出一塊找羊的小石頭，聽見了兩千年前陶罐碎裂聲',
      en: 'A Stone Tossed After a Lost Goat Hit Ancient Clay'
    },
    story: {
      zh: '貝都因牧羊青年追尋走失山羊，隨手往懸崖裂縫扔了塊石頭想把羊嚇出來，卻聽見屋裡不該出現的清脆陶罐破聲。爬進洞裡一看，整批保存兩千多年的古希伯來語死海古卷就此重見光明。',
      en: 'Tossing a rock into a cliff cave to flush out a stray goat, a Bedouin shepherd heard shattering pottery instead. Inside lay jars cradling two-thousand-year-old manuscripts — the Dead Sea Scrolls.'
    },
    source: {
      zh: '1947 · 庫姆蘭洞穴 · Muhammed edh-Dhib 等牧羊人',
      en: '1947 · Qumran Caves · Muhammed edh-Dhib & companions'
    },
    query: 'Dead Sea Scrolls 1947 Qumran goat stone pottery'
  },
  {
    id: 'oracle-bones-pharmacy',
    year: '1899',
    tag: 'history',
    title: {
      zh: '差點被熬進藥罐的中藥「龍骨」，保留了商代最早的信史',
      en: 'Soup-Pot "Dragon Bones" Held China’s Earliest Writing'
    },
    story: {
      zh: '清末金石學家王懿榮罹患瘧疾抓藥，敏銳察覺中藥材「龍骨」骨片上刻著工整的古老筆畫。追查貨源到河南安陽小屯村後，商代甲骨文走出神話與藥舖，把華夏文字信史往前推了一千多年。',
      en: 'Ordering medicinal "dragon bones" for illness in 1899, scholar Wang Yirong noticed deliberate carvings etched across the fragments. Traced to Anyang, the oracle bones pulled the Shang Dynasty out of legend into verifiable history.'
    },
    source: {
      zh: '1899 · 北京與河南安陽殷墟 · 王懿榮（Wang Yirong）',
      en: '1899 · Beijing & Anyang, Henan · Wang Yirong'
    },
    query: 'Wang Yirong 1899 oracle bones dragon bones Anyang'
  },
  {
    id: 'dunhuang-library-cave',
    year: '1900',
    tag: 'history',
    title: {
      zh: '清理積沙時敲出一聲空響，推開了沉睡千年的世界時間膠囊',
      en: 'A Hollow Sound Behind Sand Opened a Thousand-Year Vault'
    },
    story: {
      zh: '敦煌莫高窟牆壁積沙剝落，王圓箓敲掃壁面時聽見不該有的空洞回音。鑿開抹平的封泥牆後，一個藏有逾五萬件唐宋文書、世界最早標註年份雕版印書《金剛經》的藏經洞悄然開啟。',
      en: 'Sweeping drifting sand from a Dunhuang grotto wall, Wang Yuanlu heard a hollow echo. Breaking through the plaster revealed a sealed chamber holding over 50,000 manuscripts, including the earliest dated printed book, the Diamond Sutra.'
    },
    source: {
      zh: '1900 · 甘肅敦煌莫高窟第 17 窟（蔵經洞）',
      en: '1900 · Mogao Cave 17, Dunhuang, Gansu'
    },
    query: 'Dunhuang Cave 17 1900 library cave Diamond Sutra'
  },
  {
    id: 'terracotta-army-well',
    year: '1974',
    tag: 'history',
    title: {
      zh: '抗旱打井挖到了陶土鼻子，喚醒整支地下兩千年的軍陣',
      en: 'Digging a Dry-Season Well Struck an Underground Army'
    },
    story: {
      zh: '1974 年春陝西臨潼一帶大旱，農民楊志發兄弟相約挖井取水，下鋤卻撞出堅硬紅陶碎片與真人般大小的無頭陶軀幹。隨後考古隊清開黃土，八千多尊面容各異的秦始皇兵馬俑緩緩現身。',
      en: 'During a drought in 1974, farmers digging a well outside Xi’an hit broken terracotta and bronze arrowheads instead of water. Excavations soon uncovered thousands of life-sized soldiers guarding China’s first emperor.'
    },
    source: {
      zh: '1974 · 陝西西安臨潼區西楊村 · 楊志發等農民',
      en: '1974 · Lintong, Xi’an, Shaanxi · Yang Zhifa & fellow villagers'
    },
    query: 'Terracotta Army 1974 farmers well digging Xi an'
  },
  {
    id: 'printing-press-wine-screw',
    year: '1440s',
    tag: 'history',
    title: {
      zh: '把葡萄榨汁機轉個念頭拿來壓紙，讓書籍走出修道院高牆',
      en: 'A Wine Press Repurposed to Move Ideas Faster Than Horses'
    },
    story: {
      zh: '萊茵河畔金匠古騰堡看慣了酒莊裡沉重的螺旋榨汁機，把同樣的均勻下壓力搬進金屬活字與油性墨水裡。原本只有少數修道士抄得起的手抄書，一夕間走進市鎮教室與科學討論桌。',
      en: 'Borrowing the steady screw pressure of Rhineland wine presses and combining it with movable metal type and oil-based ink, Johannes Gutenberg broke the monopoly on copied knowledge and accelerated scientific exchange.'
    },
    source: {
      zh: '約 1440–1450 · 德國美因茨 · Johannes Gutenberg',
      en: 'c. 1440–1450 · Mainz, Germany · Johannes Gutenberg'
    },
    query: 'Johannes Gutenberg 1440s printing press wine screw Mainz'
  },
  {
    id: 'brass-telescope-children',
    year: '1608',
    tag: 'history',
    title: {
      zh: '眼鏡師把兩片鏡片舉成直線，人類第一次看清月亮上的坑',
      en: 'Two Spectacle Lenses Ended the Smooth Sky'
    },
    story: {
      zh: '荷蘭眼鏡師利珀希申請望遠鏡專利的消息幾個月後傳進義大利，伽利略沒見過實物就動手磨製出放大二十倍的鏡筒。對準夜空第一眼，他打破兩千年哲學想像：月亮坑坑疤疤，木星還帶著四顆小月亮。',
      en: 'Hearing word of Hans Lippershey’s spectacle-lens tube patent in Holland, Galileo ground his own higher-power lenses. Turning them skyward, he saw a scarred Moon and four moons circling Jupiter — shattering ancient perfection.'
    },
    source: {
      zh: '1608–1609 · 荷蘭米德爾堡與義大利帕多瓦 · Lippershey & Galileo',
      en: '1608–1609 · Middelburg & Padua · Lippershey & Galileo'
    },
    query: 'Hans Lippershey 1608 telescope patent Galileo 1609'
  },
  {
    id: 'antikythera-mechanism',
    year: '1901',
    tag: 'history',
    title: {
      zh: '躲避風暴潛進陌生海底，撈起一座兩千年前的青銅齒輪電腦',
      en: 'Storm-Sheltered Divers Found a 2,000-Year-Old Gear Computer'
    },
    story: {
      zh: '希臘採海綿潛水船被地中海暴風吹偏，潛水員在陌生沉船打撈出一塊看似腐爛石頭的綠鏽銅塊。直到幾個月後乾裂露出精細嚙合的齒輪，百年後 X 光斷層掃描才驚嘆它竟能計算日食與奧運週期。',
      en: 'Driven off course by a storm in 1900, Greek sponge divers salvaged a corroded green lump from a Roman-era wreck. Cracking open into intricate bronze gears, it proved to be an ancient astronomical calculator centuries ahead of its time.'
    },
    source: {
      zh: '1901 · 希臘安提基特拉島外海（現藏雅典國家考古博物館）',
      en: '1901 · Off Antikythera, Greece (National Archaeological Museum, Athens)'
    },
    query: 'Antikythera mechanism 1901 sponge divers storm bronze gears'
  },
  {
    id: 'lascaux-cave-dog',
    year: '1940',
    tag: 'history',
    title: {
      zh: '追著掉進地洞的小狗，抬頭撞見一萬七千年前的奔牛',
      en: 'Searching for a Dog Revealed 17,000-Year-Old Horses'
    },
    story: {
      zh: '四名法國少年在樹林陪著尋找落穴小狗 Robot 的線索，撥開樹根順著窄縫爬下去，提燈照亮洞壁那刻全員屏息：數百頭栩栩如生、彷彿正呼吸奔跑的遠古野牛與駿馬繞著石穹奔騰。',
      en: 'In 1940 four French teenagers widened a wooded hole where a dog had slipped in. Raising their lantern underground revealed hundreds of vividly painted Ice Age bulls, deer, and horses curving across the Lascaux ceiling.'
    },
    source: {
      zh: '1940 · 法國多爾多涅省拉斯科洞窟（約 17,000 年前）',
      en: '1940 · Lascaux Cave, Dordogne, France (c. 17,000 years old)'
    },
    query: 'Lascaux cave 1940 teenagers dog Robot discovery'
  },
  {
    id: 'paper-making-recycling',
    year: '105 CE',
    tag: 'history',
    title: {
      zh: '把破布、麻線和舊漁網煮成紙，讓知識不再被竹簡重量綁住',
      en: 'Boiling Rags and Old Nets Freed Words From Bamboo Weight'
    },
    story: {
      zh: '竹簡笨重、絲帛昂貴，讀書與通信一度是少數人的奢侈。東漢蔡倫總結前人技術改用樹皮、破布與廢棄漁網造出平整輕巧的紙張，大幅壓低書寫成本，讓思想得以跟著商隊跨越歐亞大陸。',
      en: 'With silk too costly and bamboo scrolls brutally heavy, Cai Lun refined pulping techniques using tree bark, hemp scraps, rags, and worn fishing nets — creating light, affordable paper that carried scholarship across Eurasia.'
    },
    source: {
      zh: '105 CE · 東漢洛陽（《後漢書》載蔡倫監製改良）',
      en: '105 CE · Luoyang, Eastern Han Dynasty (Cai Lun)'
    },
    query: 'Cai Lun 105 CE papermaking rags fishing nets Han Dynasty'
  },
  {
    id: 'marine-chronometer-h4',
    year: '1759',
    tag: 'history',
    title: {
      zh: '沒有大學文憑的木匠造出一只懷錶，終結遠洋迷航世紀',
      en: 'A Self-Taught Carpenter Solved Longitude With a Pocket Watch'
    },
    story: {
      zh: '歐洲海軍長期為無法在顛簸海浪算出經度而苦，皇家天文台都一心盼著靠複雜星象表解決。約翰·哈里森卻獨自埋頭四十餘年打磨出克服溫差與晃動的 H4 航海鐘，讓船隻終於知道自己在哪裡。',
      en: 'While elite astronomers sought longitude in complex star tables, self-taught carpenter John Harrison spent four decades building steady marine timekeepers. His compact H4 watch solved safe ocean navigation.'
    },
    source: {
      zh: '1759 · 英國倫敦 · John Harrison（格林威治天文台現存 H4）',
      en: '1759 · London · John Harrison (H4 chronometer, Greenwich)'
    },
    query: 'John Harrison 1759 H4 marine chronometer longitude carpenter'
  },
  {
    id: 'braille-night-writing',
    year: '1824',
    tag: 'history',
    title: {
      zh: '十五歲少年改良軍用「夜間暗碼」，替全球盲人打開閱讀世界',
      en: 'A Teen Simplified Military Night Code Into Braille'
    },
    story: {
      zh: '法軍上尉巴比埃原本設計十二點凸字供士兵夜間不點火閱讀密令，卻過於繁複難以流暢書寫。巴黎盲校十五歲的路易·布萊葉縮簡成六點矩陣，一個手指指腹便能輕觸整座人類圖書館。',
      en: 'Captain Charles Barbier invented raised twelve-dot "night writing" so soldiers could read orders in the dark. At fifteen, blind student Louis Braille distilled it into an elegant six-dot cell still read worldwide.'
    },
    source: {
      zh: '1824 · 巴黎皇家盲童學校 · Louis Braille',
      en: '1824 · National Institute for Blind Youth, Paris · Louis Braille'
    },
    query: 'Louis Braille 1824 Charles Barbier night writing 6 dots'
  },
  {
    id: 'ashurbanipal-tablets',
    year: '1849',
    tag: 'history',
    title: {
      zh: '焚毀皇宮的一場大火，反而把脆弱的楔形文字泥板烤成了永恆',
      en: 'The Fire That Sacked a Palace Baked Its Library Permanent'
    },
    story: {
      zh: '西元前 612 年亞述首都尼尼微遭攻陷燒毀，紙草早就化為灰燼，但兩萬五千多塊未曬硬的泥板書卻在烈火裡被高溫燒製成堅固陶片。兩千多年後出土，讓最早史詩《吉爾伽美什》奇蹟存活至今。',
      en: 'When invaders burned Nineveh in 612 BCE, ordinary scrolls turned to ash — yet the blaze kiln-baked over 25,000 clay tablets of Ashurbanipal’s library into hard ceramic, preserving the Epic of Gilgamesh for millennia.'
    },
    source: {
      zh: '1849 · 伊拉克尼尼微遺址 · Austen Henry Layard & Hormuzd Rassam',
      en: '1849 · Nineveh, Iraq · Austen Henry Layard & Hormuzd Rassam'
    },
    query: 'Library of Ashurbanipal 1849 Nineveh fire baked clay tablets Gilgamesh'
  },
  {
    id: 'svalbard-permafrost-seed-vault',
    year: '2008',
    tag: 'history',
    title: {
      zh: '在北極永凍山腹鑿出保險箱，替萬年農耕留下一份備份',
      en: 'A Frozen Backup Vault Carved for Ten Millennia of Crops'
    },
    story: {
      zh: '眼看戰爭與災害不斷抹去珍貴的單一地方種子，科學界選擇在遠離戰線的北緯 78 度斯瓦爾巴群島永凍層開挖地窖。即使斷電，自然嚴寒仍替全球一百多萬份作物樣本保留了重來一次的岔路。',
      en: 'To ensure wars or floods never erase centuries of crop diversity, scientists carved a vault deep into Arctic permafrost at 78°N. Even without power, the frozen rock safeguards over a million seed samples as humanity’s quiet backup.'
    },
    source: {
      zh: '2008 · 挪威斯瓦爾巴群島朗伊爾城 · Global Seed Vault',
      en: '2008 · Svalbard, Norway · Svalbard Global Seed Vault'
    },
    query: 'Svalbard Global Seed Vault 2008 permafrost Arctic backup'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SERENDIPITY_ENTRIES };
}
