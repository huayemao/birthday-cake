import { Language } from "@/types";

export type PetType = "dog" | "cat" | "rabbit" | "hamster" | "bird" | "other";

export interface PetTypeOption {
  id: PetType;
  emoji: string;
  label: string;
  suggestedCakeId: string;
  wishPresets: string[];
  photoTip: string;
}

export interface PetFaqItem {
  question: string;
  answer: string;
}

export interface PetHowToStep {
  title: string;
  description: string;
}

export interface PetBirthdayCopy {
  navLabel: string;
  badge: string;
  pageTitle: string;
  heroSubtitle: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  steps: {
    profile: string;
    age: string;
    wish: string;
    party: string;
  };
  petTypeLabel: string;
  uploadSectionTitle: string;
  uploadButton: string;
  replacePhotoButton: string;
  removePhotoButton: string;
  uploadHint: string;
  dragDropText: string;
  cropTitle: string;
  cropZoom: string;
  cropPosX: string;
  cropPosY: string;
  applyCrop: string;
  resetCrop: string;
  photoAppliedBadge: string;
  presetCakeTitle: string;
  sceneThemeTitle: string;
  ageHelperTitle: string;
  ageHelperSubtitle: string;
  petAgeLabel: string;
  humanAgeLabel: string;
  usePetAgeBtn: string;
  useHumanAgeBtn: string;
  yearsUnit: string;
  cardStyleLabel: string;
  petNameLabel: string;
  petNamePlaceholder: string;
  ownerLabel: string;
  ownerPlaceholder: string;
  wishLabel: string;
  wishPlaceholder: string;
  wishPresetsLabel: string;
  musicSectionTitle: string;
  sfxSectionTitle: string;
  petVolumeTipTitle: string;
  petVolumeTipBody: string;
  launchButton: string;
  shareButton: string;
  prevStep: string;
  nextStep: string;
  backToHome: string;
  configureLinkLabel: string;
  configureLinkHint: string;
  howToHeading: string;
  howToSubtitle: string;
  howToSteps: PetHowToStep[];
  tipsHeading: string;
  tips: string[];
  faqHeading: string;
  faqs: PetFaqItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
  petTypes: Record<PetType, Omit<PetTypeOption, "id" | "emoji">>;
}

const EN_COPY: PetBirthdayCopy = {
  navLabel: "Pet Birthday",
  badge: "Paw-ty Studio · 3D Virtual Pet Cake",
  pageTitle: "Pet Birthday Cake & Virtual Candle Blowing",
  heroSubtitle:
    "Upload your pet's headshot, set their age or human-equivalent candles, add a sweet wish, and throw a cozy virtual birthday party for your dog, cat, or furry friend—no real sugar or flame risk.",
  seoTitle: "Pet Birthday Cake Online – Upload Pet Photo & Blow Out Candles",
  seoDescription:
    "Celebrate your dog, cat, or pet's birthday online with a custom 3D virtual birthday cake. Upload your pet's headshot, convert pet age to human years for candles, write a birthday wish, and share a link with family.",
  seoKeywords:
    "pet birthday cake online,dog birthday cake virtual,cat birthday cake app,upload pet photo birthday cake,blow out candles for pet birthday,virtual pawty,pet age candle calculator,birthday wishes for dogs and cats",
  steps: {
    profile: "Pet Photo",
    age: "Age Candles",
    wish: "Pet Wish",
    party: "Paw-ty & Mic",
  },
  petTypeLabel: "Who is the birthday star?",
  uploadSectionTitle: "Pet Headshot Portrait",
  uploadButton: "Upload Pet Photo",
  replacePhotoButton: "Change Photo",
  removePhotoButton: "Remove Photo",
  uploadHint: "Best with a bright front-facing headshot. Supports click, drag & drop, or paste (Ctrl+V).",
  dragDropText: "Drop your pet's headshot here",
  cropTitle: "Frame the Portrait",
  cropZoom: "Zoom",
  cropPosX: "Left / Right",
  cropPosY: "Up / Down",
  applyCrop: "Update on Cake",
  resetCrop: "Center",
  photoAppliedBadge: "Shown on 3D cake frame",
  presetCakeTitle: "Or choose a classic 3D cake style",
  sceneThemeTitle: "Party Atmosphere",
  ageHelperTitle: "Pet Age Candle Helper",
  ageHelperSubtitle: "Pick your pet's age to set real age candles or their playful human-years equivalent.",
  petAgeLabel: "Pet Age",
  humanAgeLabel: "Est. Human Age",
  usePetAgeBtn: "Use Pet Age",
  useHumanAgeBtn: "Use Human Age",
  yearsUnit: "yr",
  cardStyleLabel: "Greeting Card Style",
  petNameLabel: "Pet's Name",
  petNamePlaceholder: "e.g., Mochi, Max, Luna",
  ownerLabel: "From (Pet Parent / Family)",
  ownerPlaceholder: "e.g., Mom, Dad & Family",
  wishLabel: "Birthday Wish",
  wishPlaceholder: "Write a sweet wish for your furry friend",
  wishPresetsLabel: "One-tap wish ideas",
  musicSectionTitle: "Before Blowing · Birthday Song",
  sfxSectionTitle: "After Blowing · Gentle Celebration SFX",
  petVolumeTipTitle: "Pet-Friendly Sound Tip",
  petVolumeTipBody:
    "Dogs, cats, and small pets have sensitive hearing. Keep your device volume low and try gentle styles like Warm Applause or Fairy Chimes instead of loud fireworks.",
  launchButton: "Light Candles & Celebrate",
  shareButton: "Share Paw-ty Link",
  prevStep: "Previous",
  nextStep: "Next",
  backToHome: "Home",
  configureLinkLabel: "Want to throw a birthday for your pet?",
  configureLinkHint: "Try Pet Birthday Mode with headshot framing & age helper",
  howToHeading: "How to Celebrate Your Pet's Birthday Online",
  howToSubtitle:
    "Throw a joyful, safe, and shareable virtual birthday party for your dog, cat, rabbit, or small pet in four simple steps.",
  howToSteps: [
    {
      title: "Upload a Pet Headshot",
      description:
        "Choose your pet type and upload a clear headshot. Our built-in square portrait cropper centers their cute face on the 3D cake frame and compresses it for smooth sharing.",
    },
    {
      title: "Set Age or Human-Years Candles",
      description:
        "Use classic candles or digit candles for your pet's actual age—or tap our built-in Pet Age Helper to preview their estimated human age.",
    },
    {
      title: "Personalize a Paw-ty Card",
      description:
        "Add your pet's name, your family signature, and pick from one-tap dog, cat, rabbit, or small-pet birthday wishes.",
    },
    {
      title: "Blow Out Candles & Share",
      description:
        "Gently blow into your microphone to extinguish the flames and trigger celebration effects, then copy a single link so distant family can join the wish.",
    },
  ],
  tipsHeading: "Safe & Cozy Pet Birthday Tips",
  tips: [
    "Virtual flames and cakes are 100% safe—never risk hot wax, matches, or human chocolate near curious noses and whiskers.",
    "Pair the virtual candle moment with a real pet-safe treat (like plain boiled chicken, freeze-dried salmon, or fresh hay).",
    "Keep speaker volume gentle when playing celebration chimes so sound-sensitive pets stay relaxed and happy.",
    "Take a screenshot or record a quick video when the confetti drops to save a keepsake of every birthday milestone.",
  ],
  faqHeading: "Pet Birthday FAQ",
  faqs: [
    {
      question: "Is the uploaded pet photo stored on a server?",
      answer:
        "No. Your pet's headshot is cropped and compressed directly inside your browser. It is only embedded in the shareable URL when you choose to copy or share the party link.",
    },
    {
      question: "What kind of pet photos look best on the 3D cake?",
      answer:
        "A bright, front-facing headshot with good contrast around the eyes and ears works best. You can zoom and pan inside the portrait frame before placing it on the cake.",
    },
    {
      question: "Can I use digit candles for my dog's or cat's age?",
      answer:
        "Yes. Switch to Digit Candles in Step 2 to display any age from 1 to 99, or tap the Pet Age Helper to switch between your pet's real age and their estimated human age.",
    },
    {
      question: "Will the celebration sounds scare my pet?",
      answer:
        "We recommend keeping volume low and choosing gentle audio options such as Music Box, Dream Chimes, or Warm Applause. You can also mute audio at any time on the celebration stage.",
    },
    {
      question: "Can family members open my pet's birthday cake link on their phones?",
      answer:
        "Yes. Clicking Share creates a compact link that opens the full interactive 3D birthday cake—complete with your pet's cropped headshot, candles, and greeting card—on any modern mobile or desktop browser.",
    },
  ],
  ctaTitle: "Ready to Celebrate More Birthdays?",
  ctaDescription:
    "Explore the classic 3D birthday cake customizer, read our microphone guide, or preview screenshots across 19 languages.",
  ctaPrimary: "Open Standard Customizer",
  ctaSecondary: "Read User Guide",
  petTypes: {
    dog: {
      label: "Dog",
      suggestedCakeId: "classic-chocolate",
      photoTip: "Show both ears and a happy snout in good daylight for the cutest cake portrait.",
      wishPresets: [
        "Happy Barkday! May every walk bring new smells and extra treats!",
        "Wishing the goodest pup endless belly rubs and sunny naps!",
        "Another year of tail wags, zoomies, and unconditional love!",
      ],
    },
    cat: {
      label: "Cat",
      suggestedCakeId: "elegant-strawberry",
      photoTip: "Capture bright eyes looking at the camera—slightly above eye level works wonders.",
      wishPresets: [
        "Happy Purr-thday! Wishing you sunny windowsills and endless tuna!",
        "Cheers to another year of royal naps, soft purrs, and cardboard boxes!",
        "May your treats be crunchy and your humans always on schedule!",
      ],
    },
    rabbit: {
      label: "Rabbit",
      suggestedCakeId: "rainbow-party",
      photoTip: "Frame those adorable ears upright with a clean, softly lit background.",
      wishPresets: [
        "Happy Hop-day! Wishing you fresh hay, sweet herbs, and joyful binkies!",
        "May every day be cozy, gentle, and full of gentle nose boops!",
        "Cheers to another year of soft flop naps and happy hops!",
      ],
    },
    hamster: {
      label: "Hamster",
      suggestedCakeId: "blueberry-glaze",
      photoTip: "Zoom in on their tiny round face and whiskers during a calm snack moment.",
      wishPresets: [
        "Happy tiny birthday! May your cheeks always be full of yummy snacks!",
        "Wishing our little explorer endless cozy bedding and midnight wheel runs!",
        "Small paws, huge joy—happy birthday to our sweetest fluffball!",
      ],
    },
    bird: {
      label: "Bird",
      suggestedCakeId: "rainbow-party",
      photoTip: "Snap a bright side-or-front profile so their plumage colors pop against the frosting.",
      wishPresets: [
        "Happy Hatch-day! Wishing you cheerful songs and sunny perches!",
        "May your days be bright, musical, and full of favorite seeds!",
        "Celebrating another colorful year with our sweetest feathered friend!",
      ],
    },
    other: {
      label: "Other Pet",
      suggestedCakeId: "elegant-strawberry",
      photoTip: "Center your pet's face clearly in the square frame for a crisp cake portrait.",
      wishPresets: [
        "Happy Birthday to the most beloved little companion in our home!",
        "Wishing you health, cozy days, and all your favorite treats!",
        "Thank you for filling every single day with joy and comfort!",
      ],
    },
  },
};

const ZH_COPY: PetBirthdayCopy = {
  navLabel: "宠物生日",
  badge: "萌宠生日派对 · 3D 虚拟宠物蛋糕",
  pageTitle: "宠物生日蛋糕与在线吹蜡烛",
  heroSubtitle:
    "上传毛孩子的大头照，一键生成专属 3D 宠物生日蛋糕。支持按宠物年龄或折算人类年龄插蜡烛、写下宠爱祝福语，无需担心明火与糖分，随时为狗狗、猫咪等小宝贝举办温馨的线上生日派对。",
  seoTitle: "宠物生日蛋糕在线定制 – 上传宠物大头照、吹蜡烛庆生",
  seoDescription:
    "专为狗狗、猫咪等宠物打造的在线 3D 生日蛋糕页面。支持上传并裁剪宠物大头照到蛋糕相框、宠物年龄与人类年龄蜡烛换算、定制萌宠祝福语，并一键生成分享链接与家人朋友共同庆生。",
  seoKeywords:
    "宠物生日蛋糕,狗狗生日蛋糕在线,猫咪生日蛋糕,上传宠物大头照做蛋糕,虚拟吹蜡烛宠物庆生,宠物年龄换算蜡烛,萌宠生日祝福语,线上宠物生日派对",
  steps: {
    profile: "宠物大头照",
    age: "年龄与蜡烛",
    wish: "萌宠祝福",
    party: "音效与派对",
  },
  petTypeLabel: "今天的寿星宝贝是？",
  uploadSectionTitle: "上传宠物大头照",
  uploadButton: "上传宠物大头照",
  replacePhotoButton: "更换照片",
  removePhotoButton: "移除照片",
  uploadHint: "建议选择光线充足的正面大头照，支持点击上传、拖拽图片或直接粘贴（Ctrl+V）。",
  dragDropText: "将宠物大头照拖拽到此处",
  cropTitle: "调整大头照构图",
  cropZoom: "缩放",
  cropPosX: "左右偏移",
  cropPosY: "上下偏移",
  applyCrop: "更新到蛋糕",
  resetCrop: "居中重置",
  photoAppliedBadge: "已嵌入 3D 蛋糕相框",
  presetCakeTitle: "或先选一款经典 3D 蛋糕",
  sceneThemeTitle: "派对氛围与场景",
  ageHelperTitle: "宠物年龄蜡烛助手",
  ageHelperSubtitle: "选择宝贝实际年龄，可一键切换使用「宠物年龄」或「折算人类年龄」来插蜡烛。",
  petAgeLabel: "宠物年龄",
  humanAgeLabel: "折算人类年龄",
  usePetAgeBtn: "用宠物年龄",
  useHumanAgeBtn: "用人类年龄",
  yearsUnit: "岁",
  cardStyleLabel: "祝福卡片样式",
  petNameLabel: "宝贝昵称",
  petNamePlaceholder: "例如：奶茶、团子、Max",
  ownerLabel: "来自（铲屎官 / 家人）",
  ownerPlaceholder: "例如：爱你的爸爸妈妈",
  wishLabel: "生日祝福语",
  wishPlaceholder: "写下送给毛孩子的生日愿望",
  wishPresetsLabel: "一键填入萌宠祝福语",
  musicSectionTitle: "吹灭前 · 生日快乐歌",
  sfxSectionTitle: "吹灭后 · 轻柔庆祝音效",
  petVolumeTipTitle: "护耳音量小贴士",
  petVolumeTipBody:
    "狗狗、猫咪和小宠的听觉比人类更敏感。播放音效时建议调低音量，并优先选择「温馨掌声」或「梦幻星铃」等柔和风格，避免惊吓到宝贝。",
  launchButton: "点亮蜡烛开始庆生",
  shareButton: "分享派对链接",
  prevStep: "上一步",
  nextStep: "下一步",
  backToHome: "首页",
  configureLinkLabel: "想为家里的毛孩子过生日？",
  configureLinkHint: "进入宠物生日专区，支持上传大头照与年龄换算",
  howToHeading: "如何在线为宠物举办生日派对",
  howToSubtitle: "只需四步，就能安全、有仪式感地为狗狗、猫咪、兔子等毛孩子庆生，并分享给远方亲友。",
  howToSteps: [
    {
      title: "上传宠物大头照并调整构图",
      description: "选择宠物类型后上传一张可爱的正面大头照。内置方形取景器可自由缩放和移动，自动压制成轻量高清图嵌入 3D 蛋糕金色相框。",
    },
    {
      title: "设置宠物年龄或人类年龄蜡烛",
      description: "既可以按实际岁数插上经典或数字蜡烛，也可以使用年龄助手一键换算为折算人类年龄。",
    },
    {
      title: "填写昵称与专属祝福卡片",
      description: "输入宝贝昵称和铲屎官署名，或一键选用专为狗狗、猫咪、兔子和仓鼠准备的生日祝福文案。",
    },
    {
      title: "温柔吹灭蜡烛并分享链接",
      description: "对着麦克风轻吹熄灭烛火并触发庆祝特效，还可以一键生成分享链接，让家人朋友一起远程为宝贝许愿。",
    },
  ],
  tipsHeading: "萌宠庆生安全与拍照小贴士",
  tips: [
    "虚拟烛火零烟雾零烫伤，避免好奇的小鼻子、胡须或尾巴碰到真实蜡烛与火柴。",
    "线上吹完蜡烛后，别忘了给宝贝准备一份真正的宠物专属零食（如水煮鸡胸肉、冻干或新鲜草草）。",
    "庆生时把手机或电脑音量调到柔和档位，让对声音敏感的猫咪与小宠保持放松。",
    "在彩带与烟花落下的瞬间截图或录屏，珍藏毛孩子每一岁的成长纪念。",
  ],
  faqHeading: "宠物生日常见问题",
  faqs: [
    {
      question: "上传的宠物大头照会上传到服务器吗？",
      answer: "不会。宠物照片全程只在你的浏览器本地进行裁剪和压缩；只有当你主动复制或分享派对链接时，压缩后的小图才会编码进链接参数中。",
    },
    {
      question: "什么样的宠物照片放在 3D 蛋糕上最好看？",
      answer: "推荐光线柔和、眼睛清晰、正面居中的大头照。上传后可以用缩放和上下左右滑块把毛孩子的脸居中框好。",
    },
    {
      question: "可以给狗狗或猫咪用数字蜡烛吗？",
      answer: "可以。在第二步切换到「数字」蜡烛即可输入任意岁数，还可以点击年龄助手在宠物年龄和折算人类年龄之间一键切换。",
    },
    {
      question: "庆祝音效会不会吓到家里的宠物？",
      answer: "建议将设备音量调小，并优先选择八音盒、梦幻星铃或温馨掌声等轻柔音效；进入庆生舞台后也可以随时一键静音。",
    },
    {
      question: "生成的分享链接能在微信或手机浏览器打开吗？",
      answer: "可以。点击分享会生成包含宠物大头照、蜡烛、祝福语与场景主题的专属短链接，亲友在手机或电脑浏览器点开即可直接看到完整 3D 宠物蛋糕。",
    },
  ],
  ctaTitle: "还想体验更多庆生方式？",
  ctaDescription: "返回标准版 3D 生日蛋糕布置页面、查看使用指南，或浏览 19 种语言的应用截图。",
  ctaPrimary: "打开标准蛋糕布置",
  ctaSecondary: "查看使用指南",
  petTypes: {
    dog: {
      label: "狗狗",
      suggestedCakeId: "classic-chocolate",
      photoTip: "尽量在自然光下拍到竖起的耳朵和开心的小脸，放进金色相框超级可爱。",
      wishPresets: [
        "汪星生日快乐！愿你每天都能闻到新草地、吃到大肉肉！",
        "祝我们最乖的小狗永远健康快乐、肚皮被摸到停不下来！",
        "又长大一岁啦，谢谢你一整年的摇尾巴和温暖陪伴！",
      ],
    },
    cat: {
      label: "猫咪",
      suggestedCakeId: "elegant-strawberry",
      photoTip: "稍微高于眼睛的角度抓拍亮晶晶的大眼睛，构图最显软萌。",
      wishPresets: [
        "喵星生日快乐！愿你永远拥有晒满太阳的窗台和吃不完的罐头！",
        "祝小主新的一岁继续优雅打呼噜、安心睡大觉！",
        "生日快乐呀，愿你的零食永远香脆，铲屎官永远准点开饭！",
      ],
    },
    rabbit: {
      label: "兔子",
      suggestedCakeId: "rainbow-party",
      photoTip: "把毛茸茸的长耳朵完整收进取景框，背景简洁会更突出。",
      wishPresets: [
        "兔兔生日快乐！愿你每天都有香甜草草和开心兔子跳！",
        "祝软乎乎的小宝贝平安健康、每天都能安心母鸡蹲！",
        "又陪伴我们长大一岁啦，愿你被温柔和新鲜蔬菜包围！",
      ],
    },
    hamster: {
      label: "仓鼠",
      suggestedCakeId: "blueberry-glaze",
      photoTip: "在宝贝安静吃零食时拉近抓拍圆嘟嘟的脸颊和小胡须。",
      wishPresets: [
        "鼠宝生日快乐！愿你的小腮帮子永远装满最爱的零食！",
        "祝小小探险家新的一岁垫料松软、跑轮自由、健健康康！",
        "小小的爪子带来大大的快乐，祝最可爱的小毛球生日快乐！",
      ],
    },
    bird: {
      label: "小鸟",
      suggestedCakeId: "rainbow-party",
      photoTip: "选择明亮的正面或侧脸照，让漂亮的羽毛色彩和奶油蛋糕形成对比。",
      wishPresets: [
        "出壳日快乐！愿你每天都能唱出清脆欢快的小歌！",
        "祝羽毛亮晶晶的小宝贝永远健康、天天吃上最爱的小米和瓜子！",
        "谢谢你用清亮歌声点亮每一天，生日快乐呀！",
      ],
    },
    other: {
      label: "其他宠物",
      suggestedCakeId: "elegant-strawberry",
      photoTip: "把小宝贝的脸居中放在方形取景框里，3D 蛋糕展示会更清晰。",
      wishPresets: [
        "祝家里最最被爱的小宝贝生日快乐！",
        "愿你新的一岁平安健康、吃得好睡得香、每天都开心！",
        "谢谢你来到我们身边，用小小的陪伴带来大大的幸福！",
      ],
    },
  },
};

const ZH_HANT_COPY: PetBirthdayCopy = {
  ...ZH_COPY,
  navLabel: "寵物生日",
  badge: "毛孩生日派對 · 3D 虛擬寵物蛋糕",
  pageTitle: "寵物生日蛋糕與線上吹蠟燭",
  heroSubtitle:
    "上傳毛小孩的大頭照，一鍵打造專屬 3D 寵物生日蛋糕。支援依寵物年齡或換算人類年齡插蠟燭、寫下祝福卡片，零明火零糖分，隨時為狗狗與貓咪舉辦溫馨線上生日派對。",
  seoTitle: "寵物生日蛋糕線上訂製 – 上傳寵物大頭照、吹蠟燭慶生",
  seoDescription:
    "專為狗狗、貓咪與毛孩打造的線上 3D 生日蛋糕頁面。支援上傳與裁切寵物大頭照嵌入蛋糕相框、寵物年齡換算人類年齡蠟燭、萌寵祝福語與一鍵分享連結。",
  seoKeywords:
    "寵物生日蛋糕,狗狗生日蛋糕線上,貓咪生日蛋糕,上傳寵物大頭照做蛋糕,虛擬吹蠟燭寵物慶生,寵物年齡換算蠟燭,毛孩生日祝福語",
  steps: {
    profile: "寵物大頭照",
    age: "年齡與蠟燭",
    wish: "毛孩祝福",
    party: "音效與派對",
  },
  petTypeLabel: "今天的壽星寶貝是？",
  uploadSectionTitle: "上傳寵物大頭照",
  uploadButton: "上傳寵物大頭照",
  replacePhotoButton: "更換照片",
  removePhotoButton: "移除照片",
  uploadHint: "建議選擇光線充足的正面大頭照，支援點擊上傳、拖曳圖片或直接貼上（Ctrl+V）。",
  dragDropText: "將寵物大頭照拖曳到此處",
  cropTitle: "調整大頭照構圖",
  cropZoom: "縮放",
  cropPosX: "左右偏移",
  cropPosY: "上下偏移",
  applyCrop: "更新到蛋糕",
  resetCrop: "置中重置",
  photoAppliedBadge: "已嵌入 3D 蛋糕相框",
  presetCakeTitle: "或先選一款經典 3D 蛋糕",
  sceneThemeTitle: "派對氛圍與場景",
  ageHelperTitle: "寵物年齡蠟燭助手",
  ageHelperSubtitle: "選擇寶貝實際年齡，可一鍵切換「寵物年齡」或「換算人類年齡」來插蠟燭。",
  petAgeLabel: "寵物年齡",
  humanAgeLabel: "換算人類年齡",
  usePetAgeBtn: "用寵物年齡",
  useHumanAgeBtn: "用人類年齡",
  yearsUnit: "歲",
  cardStyleLabel: "祝福卡片樣式",
  petNameLabel: "寶貝暱稱",
  petNamePlaceholder: "例如：奶茶、糰子、Max",
  ownerLabel: "來自（毛孩爸媽 / 家人）",
  ownerPlaceholder: "例如：愛你的爸爸媽媽",
  wishLabel: "生日祝福語",
  wishPlaceholder: "寫下送給毛孩的生日願望",
  wishPresetsLabel: "一鍵填入毛孩祝福語",
  musicSectionTitle: "吹滅前 · 生日快樂歌",
  sfxSectionTitle: "吹滅後 · 輕柔慶祝音效",
  petVolumeTipTitle: "護耳音量小提醒",
  petVolumeTipBody:
    "狗狗、貓咪與小寵的聽覺較靈敏。播放音效時建議調低音量，並優先選擇「溫馨掌聲」或「夢幻星鈴」等柔和風格。",
  launchButton: "點亮蠟燭開始慶生",
  shareButton: "分享派對連結",
  prevStep: "上一步",
  nextStep: "下一步",
  backToHome: "首頁",
  configureLinkLabel: "想為家裡的毛孩過生日？",
  configureLinkHint: "前往寵物生日專區，支援上傳大頭照與年齡換算",
  howToHeading: "如何線上為寵物舉辦生日派對",
  howToSubtitle: "只需四步，就能安全又充滿儀式感地為狗狗、貓咪與小寵慶生並分享給親友。",
  ctaTitle: "還想體驗更多慶生方式？",
  ctaDescription: "返回標準版 3D 生日蛋糕佈置頁面、查看使用指南，或瀏覽 19 種語言的應用截圖。",
  ctaPrimary: "開啟標準蛋糕佈置",
  ctaSecondary: "查看使用指南",
};

const JA_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "ペット誕生日",
  badge: "ペットお祝いスタジオ · 3Dバーチャルケーキ",
  pageTitle: "ペット誕生日ケーキ＆オンラインろうそく吹き消し",
  heroSubtitle:
    "愛犬・愛猫の顔写真をアップロードして、世界にひとつの3Dペット誕生日ケーキを作成。実年齢または人間換算年齢のキャンドル設定、メッセージカード作成、リンク共有まで安全に楽しめます。",
  seoTitle: "ペット誕生日ケーキをオンライン作成 – 写真アップロード＆ろうそく吹き消し",
  seoDescription:
    "犬や猫など大切なペットの誕生日を祝う3Dバーチャルケーキ。顔写真のトリミング配置、ペット年齢→人間年齢換算キャンドル、お祝いメッセージ、家族との共有リンクに対応。",
  seoKeywords:
    "ペット 誕生日ケーキ オンライン,犬 誕生日ケーキ 写真,猫 誕生日 祝い アプリ,ペット 顔写真 ケーキ,ペット 年齢 換算 キャンドル",
  steps: {
    profile: "ペット写真",
    age: "年齢キャンドル",
    wish: "お祝い文",
    party: "サウンド＆開始",
  },
  petTypeLabel: "今日の主役はどの子？",
  uploadSectionTitle: "ペットの顔写真",
  uploadButton: "顔写真をアップロード",
  replacePhotoButton: "写真を変更",
  removePhotoButton: "写真を削除",
  uploadHint: "明るく正面を向いた顔写真がおすすめです。クリック・ドラッグ＆ドロップ・貼り付けに対応。",
  cropTitle: "構図を調整",
  cropZoom: "ズーム",
  cropPosX: "左右位置",
  cropPosY: "上下位置",
  applyCrop: "ケーキに反映",
  resetCrop: "中央に戻す",
  photoAppliedBadge: "3Dケーキのフレームに表示中",
  presetCakeTitle: "または定番の3Dケーキを選択",
  sceneThemeTitle: "パーティーの雰囲気",
  ageHelperTitle: "ペット年齢キャンドル変換",
  ageHelperSubtitle: "実年齢を選ぶと、そのままの年齢か人間換算年齢のどちらでもキャンドルを設定できます。",
  petAgeLabel: "ペットの年齢",
  humanAgeLabel: "人間換算",
  usePetAgeBtn: "実年齢を使う",
  useHumanAgeBtn: "人間換算を使う",
  yearsUnit: "歳",
  petNameLabel: "ペットのお名前",
  petNamePlaceholder: "例：モカ、ムギ、レオ",
  ownerLabel: "贈り主（飼い主・家族）",
  ownerPlaceholder: "例：パパとママより",
  wishLabel: "誕生日メッセージ",
  wishPlaceholder: "大切な家族へのメッセージを入力",
  wishPresetsLabel: "ワンタップお祝い文",
  petVolumeTipTitle: "ペットにやさしい音量ヒント",
  petVolumeTipBody:
    "犬や猫は聴覚が敏感です。音量を控えめにして、花火より優しいチャイムや拍手サウンドを選ぶのがおすすめです。",
  launchButton: "ろうそくを灯してお祝い",
  shareButton: "パーティーリンクを共有",
  prevStep: "前へ",
  nextStep: "次へ",
  backToHome: "ホーム",
  configureLinkLabel: "ペットの誕生日をお祝いしますか？",
  configureLinkHint: "顔写真フレーム＆年齢換算つきのペット誕生日モード",
};

const KO_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "반려동물 생일",
  badge: "펫 파티 스튜디오 · 3D 가상 케이크",
  pageTitle: "반려동물 생일 케이크 & 온라인 촛불 끄기",
  heroSubtitle:
    "반려동물의 얼굴 사진을 올려 나만의 3D 생일 케이크를 만들어 보세요. 실제 나이 또는 사람 나이 환산 초 설정, 축하 메시지 카드, 가족 공유 링크까지 안전하게 즐길 수 있습니다.",
  seoTitle: "반려동물 생일 케이크 온라인 만들기 – 사진 업로드 & 촛불 끄기",
  seoDescription:
    "강아지, 고양이 등 소중한 반려동물 생일을 위한 3D 가상 생일 케이크. 얼굴 사진 크롭 배치, 나이 환산 촛불, 맞춤 축하 메시지, 가족 공유 기능을 무료로 제공합니다.",
  steps: {
    profile: "얼굴 사진",
    age: "나이 촛불",
    wish: "축하 카드",
    party: "사운드 & 파티",
  },
  petTypeLabel: "오늘의 주인공은 누구인가요?",
  uploadSectionTitle: "반려동물 얼굴 사진",
  uploadButton: "사진 업로드",
  replacePhotoButton: "사진 변경",
  removePhotoButton: "사진 삭제",
  cropTitle: "사진 위치 조정",
  applyCrop: "케이크에 적용",
  resetCrop: "가운데 정렬",
  ageHelperTitle: "반려동물 나이 촛불 계산기",
  petAgeLabel: "반려동물 나이",
  humanAgeLabel: "사람 나이 환산",
  usePetAgeBtn: "실제 나이 사용",
  useHumanAgeBtn: "사람 나이 사용",
  yearsUnit: "살",
  petVolumeTipTitle: "반려동물 청각 배려 팁",
  launchButton: "촛불 켜고 축하하기",
  shareButton: "파티 링크 공유",
  prevStep: "이전",
  nextStep: "다음",
  backToHome: "홈",
  configureLinkLabel: "반려동물 생일을 축하하고 싶나요?",
  configureLinkHint: "얼굴 사진 & 나이 환산이 포함된 펫 생일 모드",
};

const FR_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Anniversaire animal",
  badge: "Studio Paw-ty · Gâteau 3D pour animaux",
  pageTitle: "Gâteau d'anniversaire pour animal & bougies virtuelles",
  heroSubtitle:
    "Téléversez la photo de votre chien, chat ou compagnon, choisissez son âge réel ou en âge humain, écrivez un mot doux et soufflez les bougies en ligne en toute sécurité.",
  seoTitle: "Gâteau d'anniversaire pour chien & chat en ligne – Photo & bougies",
  seoDescription:
    "Créez un gâteau d'anniversaire 3D virtuel pour votre animal : ajoutez son portrait, convertissez son âge en années humaines pour les bougies et partagez le lien avec vos proches.",
  steps: { profile: "Photo", age: "Bougies d'âge", wish: "Vœu", party: "Son & Fête" },
  uploadButton: "Téléverser la photo",
  launchButton: "Allumer les bougies",
  shareButton: "Partager le lien",
  prevStep: "Précédent",
  nextStep: "Suivant",
  backToHome: "Accueil",
  configureLinkLabel: "Fêter l'anniversaire de votre animal ?",
  configureLinkHint: "Mode photo portrait & calcul d'âge inclus",
};

const ES_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Cumpleaños mascota",
  badge: "Estudio Paw-ty · Pastel 3D virtual",
  pageTitle: "Pastel de cumpleaños para mascotas y velas virtuales",
  heroSubtitle:
    "Sube la foto de tu perro, gato o mascota, elige sus velas por edad real o humana, escribe un deseo y celebra un cumpleaños virtual seguro y especial.",
  seoTitle: "Pastel de cumpleaños virtual para perros y gatos – Sube su foto",
  seoDescription:
    "Celebra el cumpleaños de tu mascota en línea con un pastel 3D personalizado. Sube su retrato, calcula su edad humana para las velas y comparte el enlace con tu familia.",
  steps: { profile: "Foto", age: "Velas", wish: "Deseo", party: "Sonido y fiesta" },
  uploadButton: "Subir foto",
  launchButton: "Encender velas y celebrar",
  shareButton: "Compartir enlace",
  prevStep: "Anterior",
  nextStep: "Siguiente",
  backToHome: "Inicio",
  configureLinkLabel: "¿Celebras el cumpleaños de tu mascota?",
  configureLinkHint: "Prueba el modo mascota con retrato y edad",
};

const DE_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Haustier-Geburtstag",
  badge: "Paw-ty Studio · 3D-Haustiertorte",
  pageTitle: "Haustier-Geburtstagstorte & virtuelle Kerzen auspusten",
  heroSubtitle:
    "Lade ein Porträtfoto deines Hundes, deiner Katze oder deines Lieblings hoch, wähle das Alter in Tier- oder Menschenjahren und feiere sicher online.",
  seoTitle: "Virtuelle Geburtstagstorte für Haustiere – Foto hochladen & Kerzen auspusten",
  seoDescription:
    "Feiere den Geburtstag deines Hundes oder deiner Katze online mit einer 3D-Torte, Porträtfoto-Rahmen, Altersrechner für Kerzen und teilbarem Einladungslink.",
  steps: { profile: "Tierfoto", age: "Alterskerzen", wish: "Wunsch", party: "Ton & Party" },
  uploadButton: "Tierfoto hochladen",
  launchButton: "Kerzen anzünden & feiern",
  shareButton: "Link teilen",
  prevStep: "Zurück",
  nextStep: "Weiter",
  backToHome: "Start",
  configureLinkLabel: "Geburtstag für dein Haustier planen?",
  configureLinkHint: "Mit Tierfoto-Rahmen & Altersrechner",
};

const PT_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Aniversário pet",
  badge: "Estúdio Paw-ty · Bolo 3D para pets",
  pageTitle: "Bolo de aniversário para pet e velas virtuais",
  heroSubtitle:
    "Envie a foto do seu cachorro, gato ou pet, configure as velas com a idade real ou humana, escreva uma mensagem e comemore online com segurança.",
  seoTitle: "Bolo de aniversário virtual para cachorro e gato – Envie a foto",
  seoDescription:
    "Crie um bolo 3D online para o aniversário do seu pet com retrato recortado, calculadora de idade humana para velas e link fácil de compartilhar.",
  steps: { profile: "Foto do pet", age: "Velas", wish: "Mensagem", party: "Som e festa" },
  uploadButton: "Enviar foto do pet",
  launchButton: "Acender velas e celebrar",
  shareButton: "Compartilhar link",
  prevStep: "Anterior",
  nextStep: "Próximo",
  backToHome: "Início",
  configureLinkLabel: "Comemorando o aniversário do seu pet?",
  configureLinkHint: "Use o modo pet com foto e calculadora de idade",
};

const IT_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Compleanno pet",
  badge: "Studio Paw-ty · Torta 3D per animali",
  pageTitle: "Torta di compleanno per animali e candeline virtuali",
  heroSubtitle:
    "Carica la foto del tuo cane, gatto o animale domestico, imposta le candeline per età reale o umana e festeggia online in totale sicurezza.",
  seoTitle: "Torta di compleanno virtuale per cane e gatto – Carica la foto",
  steps: { profile: "Foto", age: "Candeline", wish: "Augurio", party: "Audio e festa" },
  uploadButton: "Carica foto",
  launchButton: "Accendi le candeline",
  shareButton: "Condividi link",
  prevStep: "Indietro",
  nextStep: "Avanti",
  backToHome: "Home",
  configureLinkLabel: "Festeggi il compleanno del tuo animale?",
  configureLinkHint: "Prova la modalità pet con foto e calcolatore d'età",
};

const RU_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "День рождения питомца",
  badge: "Paw-ty Studio · 3D-торт для питомца",
  pageTitle: "Торт на день рождения питомца и виртуальные свечи",
  heroSubtitle:
    "Загрузите портрет собаки, кошки или другого любимца, выберите свечи по реальному или человеческому возрасту и устройте безопасный онлайн-праздник.",
  seoTitle: "Виртуальный торт на день рождения питомца – фото и свечи онлайн",
  steps: { profile: "Фото", age: "Свечи", wish: "Пожелание", party: "Звук и старт" },
  uploadButton: "Загрузить фото питомца",
  launchButton: "Зажечь свечи и праздновать",
  shareButton: "Поделиться ссылкой",
  prevStep: "Назад",
  nextStep: "Далее",
  backToHome: "Главная",
  configureLinkLabel: "День рождения у питомца?",
  configureLinkHint: "Режим с портретом и расчётом возраста",
};

const AR_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "عيد ميلاد أليفك",
  badge: "استوديو الحيوانات الأليفة · كعكة 3D",
  pageTitle: "كعكة عيد ميلاد للحيوانات الأليفة وإطفاء الشموع أونلاين",
  heroSubtitle:
    "ارفع صورة وجه كلبك أو قطتك، اضبط الشموع حسب العمر الحقيقي أو البشري، أضف تهنئة لطيفة واحتفل عبر الإنترنت بأمان تام.",
  seoTitle: "كعكة عيد ميلاد افتراضية للكلاب والقطط – ارفع الصورة وأطفئ الشموع",
  steps: { profile: "صورة الأليف", age: "شموع العمر", wish: "التهنئة", party: "الصوت والحفلة" },
  uploadButton: "رفع صورة الأليف",
  launchButton: "أشعل الشموع واحتفل",
  shareButton: "مشاركة الرابط",
  prevStep: "السابق",
  nextStep: "التالي",
  backToHome: "الرئيسية",
  configureLinkLabel: "هل تحتفل بعيد ميلاد حيوانك الأليف؟",
  configureLinkHint: "جرّب وضع الحيوانات الأليفة مع صورة وحاسبة عمر",
};

const VI_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Sinh nhật thú cưng",
  badge: "Paw-ty Studio · Bánh 3D cho thú cưng",
  pageTitle: "Bánh sinh nhật thú cưng & thổi nến trực tuyến",
  heroSubtitle:
    "Tải ảnh chân dung chó, mèo hoặc thú cưng của bạn, đặt nến theo tuổi thật hoặc tuổi người và tổ chức tiệc sinh nhật ảo an toàn.",
  seoTitle: "Bánh sinh nhật ảo cho chó mèo – Tải ảnh & thổi nến online",
  steps: { profile: "Ảnh thú cưng", age: "Nến tuổi", wish: "Lời chúc", party: "Âm thanh" },
  uploadButton: "Tải ảnh thú cưng",
  launchButton: "Thắp nến & chúc mừng",
  shareButton: "Chia sẻ liên kết",
  prevStep: "Trước",
  nextStep: "Tiếp",
  backToHome: "Trang chủ",
  configureLinkLabel: "Tổ chức sinh nhật cho thú cưng?",
  configureLinkHint: "Dùng chế độ thú cưng với khung ảnh & tính tuổi",
};

const HI_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "पेट बर्थडे",
  badge: "पॉ-टी स्टूडियो · 3D वर्चुअल पेट केक",
  pageTitle: "पालतू जानवर के जन्मदिन का केक और वर्चुअल मोमबत्तियाँ",
  heroSubtitle:
    "अपने डॉग, कैट या पालतू साथी की फोटो अपलोड करें, उम्र के अनुसार मोमबत्तियाँ लगाएँ और सुरक्षित रूप से ऑनलाइन जन्मदिन मनाएँ।",
  uploadButton: "फोटो अपलोड करें",
  launchButton: "मोमबत्ती जलाएँ",
  shareButton: "लिंक शेयर करें",
  backToHome: "होम",
};

const ID_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Ulang Tahun Hewan",
  badge: "Paw-ty Studio · Kue 3D Hewan Peliharaan",
  pageTitle: "Kue Ulang Tahun Hewan Peliharaan & Tiup Lilin Virtual",
  heroSubtitle:
    "Unggah foto wajah anjing, kucing, atau hewan kesayanganmu, atur lilin usia, tulis ucapan hangat, dan rayakan secara online dengan aman.",
  uploadButton: "Unggah Foto",
  launchButton: "Nyalakan Lilin & Rayakan",
  shareButton: "Bagikan Tautan",
  backToHome: "Beranda",
};

const TH_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "วันเกิดสัตว์เลี้ยง",
  badge: "Paw-ty Studio · เค้ก 3 มิติสำหรับสัตว์เลี้ยง",
  pageTitle: "เค้กวันเกิดสัตว์เลี้ยงและเป่าเทียนออนไลน์",
  heroSubtitle:
    "อัปโหลดรูปหน้าของน้องหมา น้องแมว หรือสัตว์เลี้ยงตัวโปรด ตั้งเทียนตามอายุจริงหรืออายุคน แล้วฉลองออนไลน์ได้อย่างปลอดภัย",
  uploadButton: "อัปโหลดรูป",
  launchButton: "จุดเทียนและฉลอง",
  shareButton: "แชร์ลิงก์",
  backToHome: "หน้าแรก",
};

const MS_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Hari Jadi Haiwan",
  badge: "Paw-ty Studio · Kek 3D Haiwan Peliharaan",
  pageTitle: "Kek Hari Jadi Haiwan Peliharaan & Tiup Lilin Maya",
  heroSubtitle:
    "Muat naik gambar wajah anjing, kucing atau haiwan kesayangan anda, tetapkan lilin umur dan raikan hari jadi secara dalam talian dengan selamat.",
  uploadButton: "Muat Naik Gambar",
  launchButton: "Nyalakan Lilin",
  shareButton: "Kongsi Pautan",
  backToHome: "Utama",
};

const TR_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "Evcil Hayvan",
  badge: "Paw-ty Studio · 3D Evcil Hayvan Pastası",
  pageTitle: "Evcil Hayvan Doğum Günü Pastası & Sanal Mum Üfleme",
  heroSubtitle:
    "Köpeğinizin, kedinizin veya minik dostunuzun portre fotoğrafını yükleyin, yaş mumlarını ayarlayın ve güvenle çevrimiçi kutlayın.",
  uploadButton: "Fotoğraf Yükle",
  launchButton: "Mumları Yak ve Kutla",
  shareButton: "Bağlantıyı Paylaş",
  backToHome: "Ana Sayfa",
};

const UR_COPY: PetBirthdayCopy = {
  ...EN_COPY,
  navLabel: "پالتو سالگرہ",
  badge: "پاٹی اسٹوڈیو · 3D پالتو کیک",
  pageTitle: "پالتو جانور کی سالگرہ کا کیک اور آن لائن موم بتیاں",
  heroSubtitle:
    "اپنے پالتو دوست کی تصویر اپ لوڈ کریں، عمر کے مطابق موم بتیاں لگائیں اور محفوظ طریقے سے آن لائن سالگرہ منائیں۔",
  uploadButton: "تصویر اپ لوڈ کریں",
  launchButton: "موم بتیاں جلائیں",
  shareButton: "لنک شیئر کریں",
  backToHome: "ہوم",
};

export const PET_BIRTHDAY_COPY: Record<Language, PetBirthdayCopy> = {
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

export function getPetBirthdayCopy(lang: Language): PetBirthdayCopy {
  return PET_BIRTHDAY_COPY[lang] || EN_COPY;
}

export const PET_TYPE_LIST: Array<{ id: PetType; emoji: string }> = [
  { id: "dog", emoji: "🐶" },
  { id: "cat", emoji: "🐱" },
  { id: "rabbit", emoji: "🐰" },
  { id: "hamster", emoji: "🐹" },
  { id: "bird", emoji: "🐦" },
  { id: "other", emoji: "🐾" },
];

/**
 * Playful pet-to-human age approximation used for candle suggestions.
 */
export function estimateHumanAge(petType: PetType, petYears: number): number {
  const age = Math.max(1, Math.min(25, Math.round(petYears)));
  switch (petType) {
    case "dog":
      if (age === 1) return 15;
      if (age === 2) return 24;
      return Math.min(99, 24 + (age - 2) * 5);
    case "cat":
      if (age === 1) return 15;
      if (age === 2) return 24;
      return Math.min(99, 24 + (age - 2) * 4);
    case "rabbit":
      if (age === 1) return 21;
      return Math.min(99, 21 + (age - 1) * 7);
    case "hamster":
      return Math.min(99, age * 26);
    case "bird":
      return Math.min(99, age * 6);
    default:
      if (age === 1) return 15;
      if (age === 2) return 24;
      return Math.min(99, 24 + (age - 2) * 5);
  }
}
