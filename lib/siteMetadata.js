export const SITE_TITLE = "2024 體驗營切版任務二 by Aaron";

// 子頁若自訂 openGraph 會整組覆蓋 layout 的設定，需先展開這份共用欄位
export const SITE_OPEN_GRAPH = {
  url: "./",
  siteName: SITE_TITLE,
  locale: "zh_TW",
  type: "website",
  images: [
    {
      url: "/image/home/hero-lg.webp",
      width: 1154,
      height: 792,
      alt: SITE_TITLE,
    },
  ],
};
