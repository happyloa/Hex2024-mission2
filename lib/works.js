const ALL_WORKS = [
  {
    id: "work1",
    Img: "/image/work/work-image1.webp",
    title: "星際旅行訂票平台",
    description: "悠遊宇宙的夢想，從這裡開始實現",
    tags: ["網頁設計", "響應式設計", "Bootstrap"],
  },
  {
    id: "work2",
    Img: "/image/work/work-image2.webp",
    title: "理財App",
    description: "連動帳戶與行動支付，讓 AI 提供您最好的理財建議",
    tags: ["APP設計", "iOS", "React"],
  },
  {
    id: "work3",
    Img: "/image/work/work-image3.webp",
    title: "醫美診所官網",
    description: "永保青春的秘密，從粹究開始",
    tags: ["網頁設計", "響應式設計", "WordPress"],
  },
  {
    id: "work4",
    Img: "/image/work/work-image4.webp",
    title: "美美美早餐店 POS 機 UI Design",
    description: "訂單送單一目瞭然，自動報表分析好輕鬆",
    tags: ["UI 設計", "前端開發", "Wix"],
  },
  {
    id: "work5",
    Img: "/image/work/work-image5.webp",
    title: "電影院訂票系統",
    description: "三步驟完成訂票，電腦手機都支援",
    tags: ["前端開發", "後端支援", "Vue"],
  },
  {
    id: "work6",
    Img: "/image/work/work-image6.webp",
    title: "巧克巧克形象官網設計",
    description: "三步驟完成訂票，電腦手機都支援",
    tags: ["UI 設計", "設計系統", "網路電商"],
  },
  {
    id: "work7",
    Img: "/image/work/work-image7.webp",
    title: "2023 餉茶坊飲料旗艦店活動官網設計",
    description: "主打水果主題，冰鎮夏天暑氣",
    tags: ["網頁設計", "切版服務", "Javascript"],
  },
];

export const HOME_WORKS = [
  ALL_WORKS[0],
  { ...ALL_WORKS[1], title: "理財APP" },
  ALL_WORKS[2],
];

export const PORTFOLIO_WORKS = ALL_WORKS.slice(0, 6);

export const SERVICE_EXAMPLE_WORKS = [
  ALL_WORKS[3],
  ALL_WORKS[5],
  ALL_WORKS[4],
  ALL_WORKS[6],
];
