import { Language } from "@/types";
import type { ScreenshotView } from "@/utils/seo";

export interface ViewShowcaseCopy {
  badge: string;
  title: string;
  description: string;
  desktopAlt: string;
  mobileAlt: string;
  actionLabel: string;
}

export interface ScreenshotsCopy {
  navLabel: string;
  pageTitle: string;
  seoTitleSuffix: string;
  seoDescription: string;
  seoKeywords: string;
  intro: string;
  statsViews: string;
  statsPlatforms: string;
  statsLanguages: string;
  filterAll: string;
  filterDesktop: string;
  filterMobile: string;
  desktopLabel: string;
  mobileLabel: string;
  openFullImage: string;
  closeLightbox: string;
  prevImage: string;
  nextImage: string;
  multilangHeading: string;
  multilangSubtitle: string;
  viewLangScreenshots: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
  views: Record<ScreenshotView, ViewShowcaseCopy>;
}

const EN_COPY: ScreenshotsCopy = {
  navLabel: "Screenshots",
  pageTitle: "App Screenshots & Interface Gallery",
  seoTitleSuffix: "Screenshots, Desktop & Mobile UI Preview",
  seoDescription:
    "Browse official desktop and mobile screenshots of Electronic Birthday Cake (birthday-cake.online) across 19 languages—3D birthday cake customization, microphone candle blowing, celebration effects, and more.",
  seoKeywords:
    "birthday cake app screenshots,virtual birthday cake UI preview,blow candles online gallery,3D birthday cake desktop mobile screenshots,birthday candle simulator interface",
  intro:
    "Explore how Electronic Birthday Cake looks and works on both desktop and mobile browsers—from choosing your 3D cake and candles to blowing out flames with your microphone and celebrating with fireworks.",
  statsViews: "6 Key Screens",
  statsPlatforms: "Desktop & Mobile",
  statsLanguages: "19 Languages",
  filterAll: "All Devices",
  filterDesktop: "Desktop (1280×720)",
  filterMobile: "Mobile (780×1688)",
  desktopLabel: "Desktop",
  mobileLabel: "Mobile",
  openFullImage: "Open full image",
  closeLightbox: "Close",
  prevImage: "Previous screenshot",
  nextImage: "Next screenshot",
  multilangHeading: "Localized in 19 Languages",
  multilangSubtitle:
    "Every interface screen is natively translated—including full RTL support for Arabic and Urdu. Select any language to inspect its localized screenshot gallery.",
  viewLangScreenshots: "View gallery",
  ctaTitle: "Try the Interactive 3D Birthday Cake Live",
  ctaDescription:
    "No app download or sign-up required. Customize a cake with classic or number candles, write a personal wish, and blow out the candles with your microphone.",
  ctaPrimary: "Customize Your Cake",
  ctaSecondary: "Start Directly",
  views: {
    home: {
      badge: "01 · Landing",
      title: "Interactive 3D Cake Home",
      description:
        "Launch straight into a glowing 3D virtual birthday cake scene with realistic flickering flames, ambient lighting, and quick options to customize or start blowing immediately.",
      desktopAlt: "Electronic Birthday Cake home screen on desktop showing 3D cake with lit candles",
      mobileAlt: "Electronic Birthday Cake home screen on mobile showing 3D cake with lit candles",
      actionLabel: "Open Home",
    },
    configure: {
      badge: "02 · Studio",
      title: "Cake & Candle Customizer",
      description:
        "Pick from handcrafted cake styles or upload your own cake image, switch between classic candles and age digit candles, and add a custom birthday card with name and message.",
      desktopAlt: "Cake and candle customization studio on desktop with cake templates and options",
      mobileAlt: "Cake and candle customization studio on mobile with touch-friendly controls",
      actionLabel: "Customize Cake",
    },
    stage: {
      badge: "03 · Microphone",
      title: "Live Blow-Out Stage",
      description:
        "Blow into your device microphone to watch the candle flames sway and extinguish in real time, complete with live audio feedback and adjustable blow sensitivity.",
      desktopAlt: "Live birthday candle blowing stage on desktop with microphone blow detection",
      mobileAlt: "Live birthday candle blowing stage on mobile with microphone blow detection",
      actionLabel: "Try Blowing Candles",
    },
    celebrate: {
      badge: "04 · Celebration",
      title: "Happy Birthday Celebration",
      description:
        "Once every candle is blown out, celebratory confetti, sparkles, birthday music, and your personalized greeting card appear to mark the wish.",
      desktopAlt: "Happy Birthday celebration screen on desktop with confetti and personalized wish card",
      mobileAlt: "Happy Birthday celebration screen on mobile with confetti and personalized wish card",
      actionLabel: "Experience Celebration",
    },
    guide: {
      badge: "05 · Walkthrough",
      title: "Step-by-Step User Guide",
      description:
        "A clear walkthrough covering cake selection, candle styles, microphone permission tips, and one-click link sharing for remote birthday surprises.",
      desktopAlt: "Step-by-step online birthday candle blowing user guide on desktop",
      mobileAlt: "Step-by-step online birthday candle blowing user guide on mobile",
      actionLabel: "Read Guide",
    },
    about: {
      badge: "06 · Story",
      title: "About the Web App",
      description:
        "Learn the story behind Electronic Birthday Cake and how it helps friends and families celebrate birthdays together across any distance.",
      desktopAlt: "About page of Electronic Birthday Cake web application on desktop",
      mobileAlt: "About page of Electronic Birthday Cake web application on mobile",
      actionLabel: "Read About",
    },
  },
};

const ZH_COPY: ScreenshotsCopy = {
  navLabel: "应用截图",
  pageTitle: "应用截图与界面展示",
  seoTitleSuffix: "应用截图、桌面端与移动端界面预览",
  seoDescription:
    "浏览电子生日蛋糕（birthday-cake.online）覆盖 19 种语言的官方桌面端与移动端高清截图：3D 生日蛋糕定制、麦克风实时吹灭蜡烛、烟花庆生特效与使用指南一览。",
  seoKeywords:
    "电子生日蛋糕截图,在线吹蜡烛界面预览,虚拟生日蛋糕截图展示,3D生日蛋糕桌面端移动端截图,麦克风吹蜡烛应用截图",
  intro:
    "全方位预览电子生日蛋糕在电脑与手机浏览器上的真实画面——从挑选 3D 蛋糕与数字蜡烛、对着麦克风吹灭烛火，到绽放生日快乐庆祝特效的完整互动体验。",
  statsViews: "6 大核心场景",
  statsPlatforms: "桌面端 & 移动端",
  statsLanguages: "19 种语言本地化",
  filterAll: "全部设备",
  filterDesktop: "桌面端 (1280×720)",
  filterMobile: "移动端 (780×1688)",
  desktopLabel: "桌面端",
  mobileLabel: "移动端",
  openFullImage: "查看原图",
  closeLightbox: "关闭预览",
  prevImage: "上一张截图",
  nextImage: "下一张截图",
  multilangHeading: "支持 19 种语言界面",
  multilangSubtitle:
    "每个界面均提供原生多语言翻译，并完整支持阿拉伯语、乌尔都语的 RTL 从右到左排版。点击任意语言查看对应的本地化截图索引。",
  viewLangScreenshots: "查看截图",
  ctaTitle: "亲自体验 3D 在线吹蜡烛",
  ctaDescription:
    "无需下载或注册，一分钟定制专属 3D 生日蛋糕、挑选经典或数字蜡烛、写下祝福卡片，并一键分享给远方亲友。",
  ctaPrimary: "立即布置蛋糕",
  ctaSecondary: "直接开始体验",
  views: {
    home: {
      badge: "01 · 首页舞台",
      title: "3D 虚拟生日蛋糕首页",
      description:
        "打开即见温暖点亮的 3D 生日蛋糕与摇曳火苗，支持直接开始吹蜡烛或进入个性化布置，营造沉浸式庆生氛围。",
      desktopAlt: "电子生日蛋糕桌面端首页截图，展示点亮蜡烛的 3D 生日蛋糕",
      mobileAlt: "电子生日蛋糕移动端首页截图，展示点亮蜡烛的 3D 生日蛋糕",
      actionLabel: "访问首页",
    },
    configure: {
      badge: "02 · 个性定制",
      title: "蛋糕与蜡烛配置面板",
      description:
        "自由挑选多款精美蛋糕模板或上传自定义照片，切换经典蜡烛与年龄数字蜡烛，并定制寿星姓名、赠送人与祝福贺卡。",
      desktopAlt: "电子生日蛋糕桌面端配置页面截图，支持选择蛋糕款式与蜡烛数量",
      mobileAlt: "电子生日蛋糕移动端配置页面截图，适配触屏定制蛋糕与蜡烛",
      actionLabel: "去布置蛋糕",
    },
    stage: {
      badge: "03 · 实时吹气",
      title: "麦克风吹蜡烛互动舞台",
      description:
        "对着设备麦克风吹气，实时检测吹气声并驱动火焰摇曳与熄灭动画，同时支持吹气灵敏度调节与采样校准。",
      desktopAlt: "电子生日蛋糕桌面端麦克风吹蜡烛互动场景截图",
      mobileAlt: "电子生日蛋糕移动端麦克风吹蜡烛互动场景截图",
      actionLabel: "体验吹蜡烛",
    },
    celebrate: {
      badge: "04 · 庆祝时刻",
      title: "生日快乐庆祝特效",
      description:
        "当全部蜡烛被吹灭后，璀璨礼花、生日音乐与专属祝福卡片同步呈现，为许愿时刻定格满满仪式感。",
      desktopAlt: "电子生日蛋糕桌面端蜡烛吹灭后的生日快乐庆祝特效截图",
      mobileAlt: "电子生日蛋糕移动端蜡烛吹灭后的生日快乐庆祝特效截图",
      actionLabel: "体验庆生特效",
    },
    guide: {
      badge: "05 · 使用教程",
      title: "步骤化使用指南",
      description:
        "图文并茂地介绍蛋糕挑选、数字蜡烛设置、麦克风权限与吹气技巧，以及一键生成分享链接的远程庆生玩法。",
      desktopAlt: "电子生日蛋糕桌面端使用指南页面截图",
      mobileAlt: "电子生日蛋糕移动端使用指南页面截图",
      actionLabel: "查看指南",
    },
    about: {
      badge: "06 · 产品故事",
      title: "关于电子生日蛋糕",
      description:
        "了解这款浏览器端虚拟生日蛋糕工具的设计初心，以及如何用一条链接跨越距离传递温暖生日祝福。",
      desktopAlt: "电子生日蛋糕桌面端关于页面截图",
      mobileAlt: "电子生日蛋糕移动端关于页面截图",
      actionLabel: "了解更多",
    },
  },
};

const ZH_HANT_COPY: ScreenshotsCopy = {
  ...ZH_COPY,
  navLabel: "應用截圖",
  pageTitle: "應用截圖與介面展示",
  seoTitleSuffix: "應用截圖、桌面版與行動版介面預覽",
  seoDescription:
    "瀏覽電子生日蛋糕（birthday-cake.online）涵蓋 19 種語言的官方桌面版與行動版高畫質截圖：3D 生日蛋糕自訂、麥克風即時吹滅蠟燭與慶生特效一覽。",
  seoKeywords:
    "電子生日蛋糕截圖,線上吹蠟燭介面預覽,虛擬生日蛋糕截圖展示,3D生日蛋糕桌面版行動版截圖,麥克風吹蠟燭應用截圖",
  intro:
    "完整預覽電子生日蛋糕在電腦與手機瀏覽器上的真實畫面——從挑選 3D 蛋糕與數字蠟燭、對著麥克風吹滅燭火，到綻放生日快樂慶祝特效的互動體驗。",
  statsViews: "6 大核心場景",
  statsPlatforms: "桌面版 & 行動版",
  statsLanguages: "19 種語言本地化",
  filterAll: "全部裝置",
  filterDesktop: "桌面版 (1280×720)",
  filterMobile: "行動版 (780×1688)",
  desktopLabel: "桌面版",
  mobileLabel: "行動版",
  openFullImage: "檢視原圖",
  closeLightbox: "關閉預覽",
  prevImage: "上一張截圖",
  nextImage: "下一張截圖",
  multilangHeading: "支援 19 種語言介面",
  multilangSubtitle:
    "每個介面皆提供原生多語翻譯，並完整支援阿拉伯語與烏爾都語 RTL 排版。點擊任意語言查看對應的本地化截圖索引。",
  viewLangScreenshots: "查看截圖",
  ctaTitle: "親自體驗 3D 線上吹蠟燭",
  ctaDescription:
    "免下載免註冊，一分鐘自訂專屬 3D 生日蛋糕、挑選經典或數字蠟燭、寫下祝福卡片，並一鍵分享給遠方親友。",
  ctaPrimary: "立即佈置蛋糕",
  ctaSecondary: "直接開始體驗",
  views: {
    home: {
      badge: "01 · 首頁舞台",
      title: "3D 虛擬生日蛋糕首頁",
      description:
        "開啟即見溫暖點亮的 3D 生日蛋糕與搖曳火苗，支援直接開始吹蠟燭或進入個性化佈置，營造沉浸式慶生氛圍。",
      desktopAlt: "電子生日蛋糕桌面版首頁截圖，展示點亮蠟燭的 3D 生日蛋糕",
      mobileAlt: "電子生日蛋糕行動版首頁截圖，展示點亮蠟燭的 3D 生日蛋糕",
      actionLabel: "造訪首頁",
    },
    configure: {
      badge: "02 · 個性自訂",
      title: "蛋糕與蠟燭配置面板",
      description:
        "自由挑選多款精美蛋糕模板或上傳自訂照片，切換經典蠟燭與年齡數字蠟燭，並自訂壽星姓名、贈送人與祝福賀卡。",
      desktopAlt: "電子生日蛋糕桌面版配置頁面截圖，支援選擇蛋糕款式與蠟燭數量",
      mobileAlt: "電子生日蛋糕行動版配置頁面截圖，適配觸控自訂蛋糕與蠟燭",
      actionLabel: "去佈置蛋糕",
    },
    stage: {
      badge: "03 · 即時吹氣",
      title: "麥克風吹蠟燭互動舞台",
      description:
        "對著裝置麥克風吹氣，即時偵測吹氣聲並驅動火焰搖曳與熄滅動畫，同時支援吹氣靈敏度調整與取樣校準。",
      desktopAlt: "電子生日蛋糕桌面版麥克風吹蠟燭互動場景截圖",
      mobileAlt: "電子生日蛋糕行動版麥克風吹蠟燭互動場景截圖",
      actionLabel: "體驗吹蠟燭",
    },
    celebrate: {
      badge: "04 · 慶祝時刻",
      title: "生日快樂慶祝特效",
      description:
        "當全部蠟燭被吹滅後，璀璨禮花、生日音樂與專屬祝福卡片同步呈現，為許願時刻定格滿滿儀式感。",
      desktopAlt: "電子生日蛋糕桌面版蠟燭吹滅後的生日快樂慶祝特效截圖",
      mobileAlt: "電子生日蛋糕行動版蠟燭吹滅後的生日快樂慶祝特效截圖",
      actionLabel: "體驗慶生特效",
    },
    guide: {
      badge: "05 · 使用教學",
      title: "步驟化使用指南",
      description:
        "清楚介紹蛋糕挑選、數字蠟燭設定、麥克風權限與吹氣技巧，以及一鍵產生分享連結的遠端慶生玩法。",
      desktopAlt: "電子生日蛋糕桌面版使用指南頁面截圖",
      mobileAlt: "電子生日蛋糕行動版使用指南頁面截圖",
      actionLabel: "查看指南",
    },
    about: {
      badge: "06 · 產品故事",
      title: "關於電子生日蛋糕",
      description:
        "了解這款瀏覽器端虛擬生日蛋糕工具的設計初心，以及如何用一條連結跨越距離傳遞溫暖生日祝福。",
      desktopAlt: "電子生日蛋糕桌面版關於頁面截圖",
      mobileAlt: "電子生日蛋糕行動版關於頁面截圖",
      actionLabel: "了解更多",
    },
  },
};

const JA_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "スクリーンショット",
  pageTitle: "アプリ スクリーンショット＆画面ギャラリー",
  seoTitleSuffix: "スクリーンショット・PC＆スマホ画面プレビュー",
  seoDescription:
    "電子誕生日ケーキ（birthday-cake.online）の19言語対応PC・スマホ公式スクリーンショット一覧。3Dケーキのカスタマイズ、マイク吹き消し、お祝いエフェクトを画面で確認できます。",
  seoKeywords:
    "誕生日ケーキ アプリ スクリーンショット,オンラインろうそく吹き消し 画面,3Dバーチャルケーキ UIプレビュー,PC スマホ スクリーンショット",
  intro:
    "PCとスマートフォンのブラウザで動く電子誕生日ケーキの実際の画面をご覧ください。3Dケーキや数字ろうそくの設定から、マイクでの吹き消し、華やかなお祝い演出まで一覧できます。",
  statsViews: "6つの主要画面",
  statsPlatforms: "PC・スマホ対応",
  statsLanguages: "19言語ローカライズ",
  filterAll: "すべて",
  filterDesktop: "PC (1280×720)",
  filterMobile: "スマホ (780×1688)",
  desktopLabel: "PC",
  mobileLabel: "スマホ",
  openFullImage: "原寸画像を開く",
  closeLightbox: "閉じる",
  prevImage: "前のスクリーンショット",
  nextImage: "次のスクリーンショット",
  multilangHeading: "19言語のローカライズ画面",
  multilangSubtitle:
    "すべての画面が19言語に翻訳され、アラビア語・ウルドゥー語のRTLレイアウトにも対応しています。言語を選んで各言語のスクリーンショットギャラリーをご覧ください。",
  viewLangScreenshots: "ギャラリーを見る",
  ctaTitle: "3Dバーチャル誕生日ケーキを今すぐ体験",
  ctaDescription:
    "アプリ不要・登録不要。クラシックや数字ろうそくでケーキを飾り、メッセージを添えてマイクで吹き消してみましょう。",
  ctaPrimary: "ケーキをカスタマイズ",
  ctaSecondary: "すぐに開始",
  views: {
    home: {
      badge: "01 · ホーム",
      title: "3D誕生日ケーキ ホーム画面",
      description:
        "ゆらめく炎が灯る3Dバーチャル誕生日ケーキをすぐに表示。ワンタップでカスタマイズまたは吹き消しを始められます。",
      desktopAlt: "電子誕生日ケーキのPC版ホーム画面スクリーンショット",
      mobileAlt: "電子誕生日ケーキのスマホ版ホーム画面スクリーンショット",
      actionLabel: "ホームを開く",
    },
    configure: {
      badge: "02 · カスタマイズ",
      title: "ケーキ＆ろうそく設定画面",
      description:
        "ケーキテンプレートの選択やオリジナル画像のアップロード、クラシック・数字ろうそくの切り替え、メッセージカード作成が可能です。",
      desktopAlt: "電子誕生日ケーキのPC版カスタマイズ設定画面スクリーンショット",
      mobileAlt: "電子誕生日ケーキのスマホ版カスタマイズ設定画面スクリーンショット",
      actionLabel: "ケーキを設定",
    },
    stage: {
      badge: "03 · マイク吹き消し",
      title: "リアルタイム吹き消しステージ",
      description:
        "マイクに息を吹きかけるとリアルタイムで検知し、炎が揺れて消える演出を体験できます。感度調整やマイク校正にも対応。",
      desktopAlt: "電子誕生日ケーキのPC版マイク吹き消しステージ画面スクリーンショット",
      mobileAlt: "電子誕生日ケーキのスマホ版マイク吹き消しステージ画面スクリーンショット",
      actionLabel: "吹き消しを試す",
    },
    celebrate: {
      badge: "04 · お祝い演出",
      title: "ハッピーバースデーお祝い画面",
      description:
        "すべてのろうそくが消えると、紙吹雪や音楽、メッセージカードが表示され、特別な誕生日のお祝いを彩ります。",
      desktopAlt: "電子誕生日ケーキのPC版お祝いエフェクト画面スクリーンショット",
      mobileAlt: "電子誕生日ケーキのスマホ版お祝いエフェクト画面スクリーンショット",
      actionLabel: "お祝いを体験",
    },
    guide: {
      badge: "05 · 使い方",
      title: "ステップ別 使い方ガイド",
      description:
        "ケーキ選びからマイク許可のコツ、URL共有によるリモート誕生日サプライズまで分かりやすく解説しています。",
      desktopAlt: "電子誕生日ケーキのPC版使い方ガイド画面スクリーンショット",
      mobileAlt: "電子誕生日ケーキのスマホ版使い方ガイド画面スクリーンショット",
      actionLabel: "ガイドを読む",
    },
    about: {
      badge: "06 · ストーリー",
      title: "アプリについて",
      description:
        "離れて暮らす家族や友人とオンラインで誕生日を祝うために生まれた、電子誕生日ケーキの背景と特徴を紹介します。",
      desktopAlt: "電子誕生日ケーキのPC版アバウト画面スクリーンショット",
      mobileAlt: "電子誕生日ケーキのスマホ版アバウト画面スクリーンショット",
      actionLabel: "詳しく見る",
    },
  },
};

const KO_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "스크린샷",
  pageTitle: "앱 스크린샷 및 화면 갤러리",
  seoTitleSuffix: "스크린샷 · 데스크톱 및 모바일 UI 미리보기",
  seoDescription:
    "19개 언어를 지원하는 전자 생일 케이크(birthday-cake.online)의 공식 데스크톱·모바일 스크린샷을 확인하세요. 3D 케이크 꾸미기, 마이크 촛불 끄기, 축하 이펙트 화면을 한눈에 볼 수 있습니다.",
  seoKeywords:
    "생일 케이크 앱 스크린샷,온라인 촛불 끄기 화면 미리보기,3D 가상 생일 케이크 갤러리,데스크톱 모바일 UI 스크린샷",
  intro:
    "데스크톱과 모바일 브라우저에서 실행되는 전자 생일 케이크의 실제 화면을 둘러보세요. 3D 케이크 꾸미기부터 마이크 촛불 끄기, 화려한 축하 연출까지 모두 확인할 수 있습니다.",
  statsViews: "6개 핵심 화면",
  statsPlatforms: "데스크톱 & 모바일",
  statsLanguages: "19개 언어 지원",
  filterAll: "전체 기기",
  filterDesktop: "데스크톱 (1280×720)",
  filterMobile: "모바일 (780×1688)",
  desktopLabel: "데스크톱",
  mobileLabel: "모바일",
  openFullImage: "원본 이미지 보기",
  closeLightbox: "닫기",
  prevImage: "이전 스크린샷",
  nextImage: "다음 스크린샷",
  multilangHeading: "19개 언어 현지화 갤러리",
  multilangSubtitle:
    "모든 화면이 19개 언어로 번역되었으며 아랍어·우르두어 RTL 레이아웃도 완벽히 지원합니다. 언어를 선택해 현지화된 스크린샷을 확인하세요.",
  viewLangScreenshots: "갤러리 보기",
  ctaTitle: "3D 가상 생일 케이크 직접 체험하기",
  ctaDescription:
    "앱 설치나 가입 없이 3D 케이크와 숫자 초를 꾸미고, 마이크에 불어 촛불을 꺼 보세요.",
  ctaPrimary: "케이크 꾸미기",
  ctaSecondary: "바로 시작하기",
};

const FR_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Captures",
  pageTitle: "Captures d'écran et aperçu de l'interface",
  seoTitleSuffix: "Captures d'écran Desktop et Mobile",
  seoDescription:
    "Découvrez les captures d'écran officielles sur ordinateur et mobile de Gâteau d'Anniversaire Électronique (birthday-cake.online) en 19 langues : gâteau 3D, souffle au micro et célébration.",
  seoKeywords:
    "captures d'écran gâteau anniversaire virtuel,aperçu application bougies en ligne,simulateur gâteau 3D interface mobile desktop",
  intro:
    "Explorez l'interface de Gâteau d'Anniversaire Électronique sur ordinateur et mobile : personnalisation du gâteau 3D, bougies chiffres, détection du souffle au micro et confettis festifs.",
  statsViews: "6 écrans clés",
  statsPlatforms: "Desktop & Mobile",
  statsLanguages: "19 langues",
  filterAll: "Tous les appareils",
  filterDesktop: "Ordinateur (1280×720)",
  filterMobile: "Mobile (780×1688)",
  desktopLabel: "Ordinateur",
  mobileLabel: "Mobile",
  openFullImage: "Ouvrir en pleine taille",
  closeLightbox: "Fermer",
  prevImage: "Capture précédente",
  nextImage: "Capture suivante",
  multilangHeading: "Disponible en 19 langues",
  multilangSubtitle:
    "Chaque écran est traduit avec prise en charge complète du sens droite-à-gauche (RTL) pour l'arabe et l'ourdou. Choisissez une langue pour voir sa galerie.",
  viewLangScreenshots: "Voir la galerie",
  ctaTitle: "Essayez le gâteau d'anniversaire 3D en direct",
  ctaDescription:
    "Sans téléchargement ni inscription. Personnalisez votre gâteau, ajoutez vos bougies et soufflez dans votre micro.",
  ctaPrimary: "Personnaliser le gâteau",
  ctaSecondary: "Commencer directement",
};

const ES_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Capturas",
  pageTitle: "Capturas de pantalla y galería de interfaz",
  seoTitleSuffix: "Capturas de pantalla en escritorio y móvil",
  seoDescription:
    "Explora las capturas de pantalla oficiales en escritorio y móvil de Pastel de Cumpleaños Electrónico (birthday-cake.online) en 19 idiomas: pastel 3D, soplar velas con micrófono y celebración.",
  seoKeywords:
    "capturas pastel de cumpleaños virtual,vista previa app soplar velas online,galería pastel 3D escritorio móvil",
  intro:
    "Descubre cómo se ve y funciona Pastel de Cumpleaños Electrónico en navegadores de escritorio y móviles: diseño de pastel 3D, velas de números, soplido por micrófono y celebración.",
  statsViews: "6 pantallas clave",
  statsPlatforms: "Escritorio y Móvil",
  statsLanguages: "19 idiomas",
  filterAll: "Todos",
  filterDesktop: "Escritorio (1280×720)",
  filterMobile: "Móvil (780×1688)",
  desktopLabel: "Escritorio",
  mobileLabel: "Móvil",
  openFullImage: "Ver imagen completa",
  closeLightbox: "Cerrar",
  prevImage: "Captura anterior",
  nextImage: "Captura siguiente",
  multilangHeading: "Localizado en 19 idiomas",
  multilangSubtitle:
    "Cada pantalla está traducida de forma nativa, incluido soporte completo RTL para árabe y urdu. Selecciona cualquier idioma para ver su galería.",
  viewLangScreenshots: "Ver galería",
  ctaTitle: "Prueba el pastel de cumpleaños 3D en vivo",
  ctaDescription:
    "Sin descargas ni registro. Personaliza tu pastel, elige tus velas y sóplalas con el micrófono.",
  ctaPrimary: "Personalizar pastel",
  ctaSecondary: "Empezar directamente",
};

const DE_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Screenshots",
  pageTitle: "App-Screenshots & Oberflächengalerie",
  seoTitleSuffix: "Screenshots für Desktop & Mobilgeräte",
  seoDescription:
    "Entdecke offizielle Desktop- und Mobil-Screenshots von Elektronischer Geburtstagskuchen (birthday-cake.online) in 19 Sprachen: 3D-Kuchen, Kerzen per Mikrofon auspusten und Feier-Effekte.",
  seoKeywords:
    "Geburtstagskuchen App Screenshots,virtuelle Geburtstagskerzen Vorschau,3D Kuchen Desktop Mobil Galerie",
  intro:
    "Sieh dir an, wie Elektronischer Geburtstagskuchen auf Desktop und Smartphone aussieht – von der 3D-Kuchen-Auswahl über das Auspusten per Mikrofon bis zur Konfetti-Feier.",
  statsViews: "6 Kernansichten",
  statsPlatforms: "Desktop & Mobil",
  statsLanguages: "19 Sprachen",
  filterAll: "Alle Geräte",
  filterDesktop: "Desktop (1280×720)",
  filterMobile: "Mobil (780×1688)",
  desktopLabel: "Desktop",
  mobileLabel: "Mobil",
  openFullImage: "Originalbild öffnen",
  closeLightbox: "Schließen",
  prevImage: "Vorheriger Screenshot",
  nextImage: "Nächster Screenshot",
  multilangHeading: "In 19 Sprachen lokalisiert",
  multilangSubtitle:
    "Jede Ansicht ist vollständig übersetzt – inklusive RTL-Unterstützung für Arabisch und Urdu. Wähle eine Sprache für die jeweilige Galerie.",
  viewLangScreenshots: "Galerie ansehen",
  ctaTitle: "Jetzt den 3D-Geburtstagskuchen live testen",
  ctaDescription:
    "Ohne Download oder Registrierung: Kuchen gestalten, Kerzen anzünden und direkt ins Mikrofon pusten.",
  ctaPrimary: "Kuchen gestalten",
  ctaSecondary: "Direkt starten",
};

const PT_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Capturas",
  pageTitle: "Capturas de Tela e Galeria da Interface",
  seoTitleSuffix: "Capturas de Tela Desktop e Mobile",
  seoDescription:
    "Veja as capturas de tela oficiais para desktop e celular do Bolo de Aniversário Eletrônico (birthday-cake.online) em 19 idiomas: bolo 3D, soprar velas no microfone e celebração.",
  seoKeywords:
    "capturas de tela bolo de aniversário virtual,prévia app soprar velas online,galeria bolo 3D desktop mobile",
  intro:
    "Veja como o Bolo de Aniversário Eletrônico funciona no computador e no celular: personalização do bolo 3D, velas de números, detecção de sopro no microfone e efeitos festivos.",
  statsViews: "6 telas principais",
  statsPlatforms: "Desktop & Mobile",
  statsLanguages: "19 idiomas",
  filterAll: "Todos",
  filterDesktop: "Desktop (1280×720)",
  filterMobile: "Celular (780×1688)",
  desktopLabel: "Desktop",
  mobileLabel: "Celular",
  openFullImage: "Abrir imagem completa",
  closeLightbox: "Fechar",
  prevImage: "Captura anterior",
  nextImage: "Próxima captura",
  multilangHeading: "Disponível em 19 idiomas",
  multilangSubtitle:
    "Todas as telas são traduzidas nativamente, com suporte completo a RTL para árabe e urdu. Escolha um idioma para explorar a galeria.",
  viewLangScreenshots: "Ver galeria",
  ctaTitle: "Experimente o Bolo de Aniversário 3D ao Vivo",
  ctaDescription:
    "Sem baixar aplicativo ou fazer cadastro. Personalize o bolo, escolha as velas e assopre no microfone.",
  ctaPrimary: "Personalizar Bolo",
  ctaSecondary: "Começar Diretamente",
};

const IT_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Screenshot",
  pageTitle: "Screenshot dell'App e Galleria Interfaccia",
  seoTitleSuffix: "Screenshot Desktop e Mobile",
  seoDescription:
    "Esplora gli screenshot ufficiali desktop e mobile di Torta di Compleanno Elettronica (birthday-cake.online) in 19 lingue: torta 3D, candeline da spegnere col microfono e festa.",
  seoKeywords:
    "screenshot torta di compleanno virtuale,anteprima app spegnere candeline online,galleria torta 3D desktop mobile",
  intro:
    "Scopri l'interfaccia di Torta di Compleanno Elettronica su desktop e mobile: personalizzazione della torta 3D, candeline numeriche, soffio al microfono ed effetti di festa.",
  statsViews: "6 schermate chiave",
  statsPlatforms: "Desktop e Mobile",
  statsLanguages: "19 lingue",
  filterAll: "Tutti i dispositivi",
  filterDesktop: "Desktop (1280×720)",
  filterMobile: "Mobile (780×1688)",
  desktopLabel: "Desktop",
  mobileLabel: "Mobile",
  openFullImage: "Apri immagine intera",
  closeLightbox: "Chiudi",
  prevImage: "Screenshot precedente",
  nextImage: "Screenshot successivo",
  multilangHeading: "Localizzato in 19 lingue",
  multilangSubtitle:
    "Ogni schermata è tradotta nativamente con supporto RTL completo per arabo e urdu. Seleziona una lingua per visitare la sua galleria.",
  viewLangScreenshots: "Vedi galleria",
  ctaTitle: "Prova dal vivo la Torta di Compleanno 3D",
  ctaDescription:
    "Nessun download né registrazione. Personalizza la torta, scegli le candeline e soffia nel microfono.",
  ctaPrimary: "Personalizza Torta",
  ctaSecondary: "Inizia Subito",
};

const RU_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Скриншоты",
  pageTitle: "Скриншоты приложения и галерея интерфейса",
  seoTitleSuffix: "Скриншоты для ПК и мобильных устройств",
  seoDescription:
    "Официальные скриншоты Электронного торта на день рождения (birthday-cake.online) на 19 языках для ПК и смартфонов: 3D-торт, задувание свечей в микрофон и праздничные эффекты.",
  seoKeywords:
    "скриншоты виртуальный торт на день рождения,задуть свечи онлайн обзор,галерея 3D торт ПК и телефон",
  intro:
    "Посмотрите, как выглядит Электронный торт на день рождения на компьютере и смартфоне: настройка 3D-торта и свечей, задувание в микрофон и праздничный салют.",
  statsViews: "6 основных экранов",
  statsPlatforms: "ПК и мобильные",
  statsLanguages: "19 языков",
  filterAll: "Все устройства",
  filterDesktop: "ПК (1280×720)",
  filterMobile: "Смартфон (780×1688)",
  desktopLabel: "ПК",
  mobileLabel: "Смартфон",
  openFullImage: "Открыть оригинал",
  closeLightbox: "Закрыть",
  prevImage: "Предыдущий скриншот",
  nextImage: "Следующий скриншот",
  multilangHeading: "Локализация на 19 языках",
  multilangSubtitle:
    "Все экраны переведены на 19 языков, включая полную поддержку RTL для арабского и урду. Выберите язык для просмотра его галереи.",
  viewLangScreenshots: "Открыть галерею",
  ctaTitle: "Попробуйте 3D-торт на день рождения прямо сейчас",
  ctaDescription:
    "Без скачивания и регистрации: настройте торт и свечи, напишите пожелание и задуйте огоньки через микрофон.",
  ctaPrimary: "Настроить торт",
  ctaSecondary: "Начать сразу",
};

const AR_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "لقطات الشاشة",
  pageTitle: "لقطات شاشة التطبيق ومعرض الواجهة",
  seoTitleSuffix: "لقطات شاشة لسطح المكتب والهاتف",
  seoDescription:
    "تصفح لقطات الشاشة الرسمية لتطبيق كعكة عيد الميلاد الإلكترونية (birthday-cake.online) على الكمبيوتر والهاتف بـ 19 لغة: تخصيص الكعكة ثلاثية الأبعاد وإطفاء الشموع عبر الميكروفون.",
  seoKeywords:
    "لقطات شاشة كعكة عيد الميلاد الافتراضية,معاينة تطبيق إطفاء الشموع أونلاين,معرض كعكة 3D كمبيوتر وهاتف",
  intro:
    "استعرض كيف تبدو كعكة عيد الميلاد الإلكترونية على متصفحات الكمبيوتر والهاتف — من تخصيص الكعكة ثلاثية الأبعاد وشموع الأرقام إلى النفخ في الميكروفون واحتفال عيد الميلاد.",
  statsViews: "6 شاشات رئيسية",
  statsPlatforms: "كمبيوتر وهاتف",
  statsLanguages: "19 لغة",
  filterAll: "كل الأجهزة",
  filterDesktop: "سطح المكتب (1280×720)",
  filterMobile: "الهاتف (780×1688)",
  desktopLabel: "سطح المكتب",
  mobileLabel: "الهاتف",
  openFullImage: "فتح الصورة الكاملة",
  closeLightbox: "إغلاق",
  prevImage: "اللقطة السابقة",
  nextImage: "اللقطة التالية",
  multilangHeading: "مترجم إلى 19 لغة",
  multilangSubtitle:
    "كل شاشة مترجمة بالكامل مع دعم كامل لاتجاه RTL للعربية والأردية. اختر أي لغة لاستعراض معرض لقطات الشاشة الخاص بها.",
  viewLangScreenshots: "عرض المعرض",
  ctaTitle: "جرّب كعكة عيد الميلاد ثلاثية الأبعاد مباشرة",
  ctaDescription:
    "بدون تنزيل أو تسجيل. صمّم كعكتك واختر الشموع وانفخ في الميكروفون لإطفائها.",
  ctaPrimary: "تخصيص الكعكة",
  ctaSecondary: "البدء مباشرة",
};

const VI_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Ảnh chụp",
  pageTitle: "Ảnh Chụp Màn Hình & Thư Viện Giao Diện",
  seoTitleSuffix: "Ảnh chụp màn hình Máy tính & Di động",
  seoDescription:
    "Xem ảnh chụp màn hình chính thức trên máy tính và điện thoại của Bánh Sinh Nhật Điện Tử (birthday-cake.online) với 19 ngôn ngữ: bánh 3D, thổi nến qua micro và hiệu ứng chúc mừng.",
  seoKeywords:
    "ảnh chụp bánh sinh nhật ảo,xem trước ứng dụng thổi nến online,thư viện bánh sinh nhật 3D máy tính điện thoại",
  intro:
    "Khám phá giao diện thực tế của Bánh Sinh Nhật Điện Tử trên máy tính và điện thoại — từ tùy chỉnh bánh 3D, chọn nến số đến thổi tắt nến bằng micro và hiệu ứng pháo hoa.",
  statsViews: "6 màn hình chính",
  statsPlatforms: "Máy tính & Di động",
  statsLanguages: "19 ngôn ngữ",
  filterAll: "Tất cả",
  filterDesktop: "Máy tính (1280×720)",
  filterMobile: "Di động (780×1688)",
  desktopLabel: "Máy tính",
  mobileLabel: "Di động",
  openFullImage: "Mở ảnh gốc",
  closeLightbox: "Đóng",
  prevImage: "Ảnh trước",
  nextImage: "Ảnh tiếp theo",
  multilangHeading: "Hỗ trợ 19 ngôn ngữ",
  multilangSubtitle:
    "Mọi màn hình đều được bản địa hóa đầy đủ, bao gồm bố cục RTL cho tiếng Ả Rập và tiếng Urdu. Chọn bất kỳ ngôn ngữ nào để xem thư viện ảnh tương ứng.",
  viewLangScreenshots: "Xem thư viện",
  ctaTitle: "Trải nghiệm Bánh Sinh Nhật 3D Trực Tiếp",
  ctaDescription:
    "Không cần tải ứng dụng hay đăng ký. Tùy chỉnh bánh, chọn nến và thổi vào micro ngay trên trình duyệt.",
  ctaPrimary: "Tùy chỉnh bánh",
  ctaSecondary: "Bắt đầu ngay",
};

const HI_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "स्क्रीनशॉट्स",
  pageTitle: "ऐप स्क्रीनशॉट्स और इंटरफ़ेस गैलरी",
  seoTitleSuffix: "डेस्कटॉप और मोबाइल स्क्रीनशॉट प्रीव्यू",
  seoDescription:
    "19 भाषाओं में इलेक्ट्रॉनिक बर्थडे केक (birthday-cake.online) के आधिकारिक डेस्कटॉप और मोबाइल स्क्रीनशॉट्स देखें: 3D केक कस्टमाइज़ेशन, माइक से मोमबत्ती बुझाना और सेलिब्रेशन इफेक्ट्स।",
  intro:
    "डेस्कटॉप और मोबाइल ब्राउज़र पर इलेक्ट्रॉनिक बर्थडे केक का पूरा अनुभव देखें—3D केक चुनने से लेकर माइक्रोफ़ोन में फूंक मारकर मोमबत्तियाँ बुझाने तक।",
  statsViews: "6 मुख्य स्क्रीन",
  statsPlatforms: "डेस्कटॉप और मोबाइल",
  statsLanguages: "19 भाषाएँ",
  filterAll: "सभी डिवाइस",
  filterDesktop: "डेस्कटॉप (1280×720)",
  filterMobile: "मोबाइल (780×1688)",
  desktopLabel: "डेस्कटॉप",
  mobileLabel: "मोबाइल",
  multilangHeading: "19 भाषाओं में उपलब्ध",
  viewLangScreenshots: "गैलरी देखें",
  ctaPrimary: "केक कस्टमाइज़ करें",
  ctaSecondary: "सीधे शुरू करें",
};

const ID_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Tangkapan Layar",
  pageTitle: "Tangkapan Layar Aplikasi & Galeri Antarmuka",
  seoTitleSuffix: "Pratinjau Tangkapan Layar Desktop & Seluler",
  seoDescription:
    "Lihat tangkapan layar resmi desktop dan seluler dari Kue Ulang Tahun Elektronik (birthday-cake.online) dalam 19 bahasa: kue 3D, tiup lilin lewat mikrofon, dan efek perayaan.",
  intro:
    "Jelajahi tampilan Kue Ulang Tahun Elektronik di browser desktop dan seluler—mulai dari kustomisasi kue 3D hingga meniup lilin dengan mikrofon.",
  statsViews: "6 Layar Utama",
  statsPlatforms: "Desktop & Seluler",
  statsLanguages: "19 Bahasa",
  filterAll: "Semua Perangkat",
  filterDesktop: "Desktop (1280×720)",
  filterMobile: "Seluler (780×1688)",
  desktopLabel: "Desktop",
  mobileLabel: "Seluler",
  multilangHeading: "Tersedia dalam 19 Bahasa",
  viewLangScreenshots: "Lihat galeri",
  ctaPrimary: "Kustomisasi Kue",
  ctaSecondary: "Mulai Langsung",
};

const TH_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "ภาพหน้าจอ",
  pageTitle: "ภาพหน้าจอแอปและแกลเลอรีอินเทอร์เฟซ",
  seoTitleSuffix: "ตัวอย่างภาพหน้าจอเดสก์ท็อปและมือถือ",
  seoDescription:
    "ชมภาพหน้าจออย่างเป็นทางการทั้งเดสก์ท็อปและมือถือของเค้กวันเกิดอิเล็กทรอนิกส์ (birthday-cake.online) ครบ 19 ภาษา: เค้ก 3 มิติ เป่าเทียนผ่านไมโครโฟน และเอฟเฟกต์ฉลองวันเกิด",
  intro:
    "ดูหน้าตาและการใช้งานจริงของเค้กวันเกิดอิเล็กทรอนิกส์ทั้งบนคอมพิวเตอร์และมือถือ ตั้งแต่การตกแต่งเค้ก 3 มิติ ไปจนถึงการเป่าเทียนผ่านไมโครโฟน",
  statsViews: "6 หน้าจอหลัก",
  statsPlatforms: "เดสก์ท็อปและมือถือ",
  statsLanguages: "19 ภาษา",
  filterAll: "ทุกอุปกรณ์",
  filterDesktop: "เดสก์ท็อป (1280×720)",
  filterMobile: "มือถือ (780×1688)",
  desktopLabel: "เดสก์ท็อป",
  mobileLabel: "มือถือ",
  multilangHeading: "รองรับ 19 ภาษา",
  viewLangScreenshots: "ดูแกลเลอรี",
  ctaPrimary: "ตกแต่งเค้ก",
  ctaSecondary: "เริ่มทันที",
};

const MS_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Tangkapan Skrin",
  pageTitle: "Tangkapan Skrin Aplikasi & Galeri Antara Muka",
  seoTitleSuffix: "Pratonton Tangkapan Skrin Desktop & Mudah Alih",
  seoDescription:
    "Lihat tangkapan skrin rasmi desktop dan mudah alih Kek Hari Jadi Elektronik (birthday-cake.online) dalam 19 bahasa: kek 3D, tiup lilin dengan mikrofon dan kesan sambutan.",
  intro:
    "Terokai paparan Kek Hari Jadi Elektronik di pelayar desktop dan mudah alih—daripada penyesuaian kek 3D hingga meniup lilin melalui mikrofon.",
  statsViews: "6 Skrin Utama",
  statsPlatforms: "Desktop & Mudah Alih",
  statsLanguages: "19 Bahasa",
  filterAll: "Semua Peranti",
  filterDesktop: "Desktop (1280×720)",
  filterMobile: "Mudah Alih (780×1688)",
  desktopLabel: "Desktop",
  mobileLabel: "Mudah Alih",
  multilangHeading: "Tersedia dalam 19 Bahasa",
  viewLangScreenshots: "Lihat galeri",
  ctaPrimary: "Sesuaikan Kek",
  ctaSecondary: "Mula Terus",
};

const TR_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "Ekran Görüntüleri",
  pageTitle: "Uygulama Ekran Görüntüleri ve Arayüz Galerisi",
  seoTitleSuffix: "Masaüstü ve Mobil Ekran Görüntüsü Önizlemesi",
  seoDescription:
    "Elektronik Doğum Günü Pastası (birthday-cake.online) uygulamasının 19 dildeki resmi masaüstü ve mobil ekran görüntülerini inceleyin: 3D pasta, mikrofonla mum üfleme ve kutlama efektleri.",
  intro:
    "Elektronik Doğum Günü Pastası'nın masaüstü ve mobil tarayıcılardaki gerçek görünümünü keşfedin: 3D pasta özelleştirme, sayı mumları, mikrofonla mum üfleme ve kutlama.",
  statsViews: "6 Temel Ekran",
  statsPlatforms: "Masaüstü & Mobil",
  statsLanguages: "19 Dil",
  filterAll: "Tüm Cihazlar",
  filterDesktop: "Masaüstü (1280×720)",
  filterMobile: "Mobil (780×1688)",
  desktopLabel: "Masaüstü",
  mobileLabel: "Mobil",
  multilangHeading: "19 Dilde Yerelleştirildi",
  viewLangScreenshots: "Galeriyi gör",
  ctaPrimary: "Pastayı Özelleştir",
  ctaSecondary: "Hemen Başla",
};

const UR_COPY: ScreenshotsCopy = {
  ...EN_COPY,
  navLabel: "اسکرین شاٹس",
  pageTitle: "ایپ اسکرین شاٹس اور انٹرفیس گیلری",
  seoTitleSuffix: "ڈیسک ٹاپ اور موبائل اسکرین شاٹس",
  seoDescription:
    "الیکٹرانک برتھ ڈے کیک (birthday-cake.online) کے 19 زبانوں میں آفیشل ڈیسک ٹاپ اور موبائل اسکرین شاٹس دیکھیں: 3D کیک کسٹمائزیشن، مائیکروفون سے موم بتیاں بجھانا اور جشن کے اثرات۔",
  intro:
    "ڈیسک ٹاپ اور موبائل براؤزرز پر الیکٹرانک برتھ ڈے کیک کا مکمل انٹرفیس دیکھیں—3D کیک اور نمبر موم بتیوں سے لے کر مائیکروفون میں پھونک مار کر موم بتیاں بجھانے تک۔",
  statsViews: "6 بنیادی اسکرینز",
  statsPlatforms: "ڈیسک ٹاپ اور موبائل",
  statsLanguages: "19 زبانیں",
  filterAll: "تمام آلات",
  filterDesktop: "ڈیسک ٹاپ (1280×720)",
  filterMobile: "موبائل (780×1688)",
  desktopLabel: "ڈیسک ٹاپ",
  mobileLabel: "موبائل",
  multilangHeading: "19 زبانوں میں دستیاب",
  viewLangScreenshots: "گیلری دیکھیں",
  ctaPrimary: "کیک سجائیں",
  ctaSecondary: "براہ راست شروع کریں",
};

export const SCREENSHOTS_COPY: Record<Language, ScreenshotsCopy> = {
  en: EN_COPY,
  zh: ZH_COPY,
  "zh-Hant": ZH_HANT_COPY,
  ja: JA_COPY,
  fr: FR_COPY,
  ar: AR_COPY,
  ko: KO_COPY,
  es: ES_COPY,
  pt: PT_COPY,
  de: DE_COPY,
  it: IT_COPY,
  ru: RU_COPY,
  vi: VI_COPY,
  hi: HI_COPY,
  id: ID_COPY,
  th: TH_COPY,
  ms: MS_COPY,
  tr: TR_COPY,
  ur: UR_COPY,
};

export function getScreenshotsCopy(lang: Language): ScreenshotsCopy {
  return SCREENSHOTS_COPY[lang] || EN_COPY;
}
