/*
  All website content lives here. Edit the text between the quotes.
  Text with two languages looks like: { zh: "中文", en: "English" }
  Leave a field as "" to hide it.
*/
window.SITE = {
  name: { zh: "你的球房", en: "Your Pool Hall" },
  tagline: { zh: "台球、斯诺克、美食饮品，欢迎随时光临。", en: "Pool, snooker, food and drinks. Walk in anytime." },
  intro: {
    zh: "这里是球房的基本介绍：开业时间、球台数量和品牌、环境特色等。",
    en: "A short introduction to the hall: when it opened, how many tables and which brand, what makes it special."
  },
  city: { zh: "城市", en: "City, ST" },
  address: "123 Main St, City, ST 00000",
  mapsUrl: "",              // paste the Google Maps link here
  phone: "(555) 123-4567",
  phoneRaw: "+15551234567",
  heroImage: "images/hero.jpg",

  wechat: { id: "your_wechat_id", qr: "images/wechat-qr.png" },
  socials: [
    { label: "Instagram", url: "" },
    { label: { zh: "小红书", en: "Xiaohongshu" }, url: "" },
    { label: "Facebook", url: "" },
    { label: "TikTok", url: "" }
  ],

  hours: [
    { day: { zh: "周一 – 周四", en: "Mon – Thu" }, time: "4 PM – 12 AM" },
    { day: { zh: "周五 – 周六", en: "Fri – Sat" }, time: "2 PM – 2 AM" },
    { day: { zh: "周日", en: "Sun" }, time: "2 PM – 11 PM" }
  ],

  about: {
    text: {
      zh: "关于我们的介绍：球房的故事、教练团队、比赛资质等。",
      en: "About us: the story of the hall, coaches, and tournament credentials."
    },
    certs: [
      // { img: "images/certs/cert-1.jpg", title: { zh: "证书名称", en: "Certificate name" } }
    ]
  },

  membership: [
    {
      name: { zh: "银卡会员", en: "Silver" },
      price: { zh: "$100 / 年", en: "$100 / year" },
      perks: [
        { zh: "福利一", en: "Perk one" },
        { zh: "福利二", en: "Perk two" }
      ]
    },
    {
      name: { zh: "金卡会员", en: "Gold" },
      price: { zh: "$200 / 年", en: "$200 / year" },
      perks: [
        { zh: "福利一", en: "Perk one" },
        { zh: "福利二", en: "Perk two" },
        { zh: "福利三", en: "Perk three" }
      ]
    },
    {
      name: { zh: "钻石会员", en: "Diamond" },
      price: { zh: "$500 / 年", en: "$500 / year" },
      perks: [
        { zh: "福利一", en: "Perk one" },
        { zh: "福利二", en: "Perk two" },
        { zh: "福利三", en: "Perk three" },
        { zh: "福利四", en: "Perk four" }
      ]
    }
  ],

  food: [
    {
      category: { zh: "小吃", en: "Snacks" },
      items: [
        { name: { zh: "菜品名称", en: "Dish name" }, desc: { zh: "简短描述", en: "Short description" }, price: "$0.00" }
      ]
    },
    {
      category: { zh: "饮品", en: "Drinks" },
      items: [
        { name: { zh: "饮品名称", en: "Drink name" }, price: "$0.00" }
      ]
    }
  ],
  menuImages: [
    // "images/food/menu-1.jpg", "images/food/menu-2.jpg"
  ],

  gallery: [
    // { src: "images/gallery/opening-1.jpg", group: { zh: "开业", en: "Grand opening" }, caption: { zh: "", en: "" } }
  ]
};
