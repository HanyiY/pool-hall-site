/*
  All website content lives here. Edit the text between the quotes.
  Text with two languages looks like: { zh: "中文", en: "English" }
  Leave a field as "" to hide it.
*/
window.SITE = {
  name: { zh: "JOY BILLIARDS", en: "JOY BILLIARDS" },
  tagline: { zh: "提升你的体验，享受你的快乐。", en: "Enhance your experience, embrace your joy." },
  intro: {
    zh: "JOY BILLIARDS 位于纽约法拉盛，是一家专注于中式八球与斯诺克的高品质专业台球空间。店内配备专业级 JOY 中式八球台及星牌斯诺克球台，为休闲玩家、资深爱好者及职业选手提供现代、舒适且兼具竞技水准的击球环境。",
    en: "JOY BILLIARDS is a premium billiards destination in Flushing, Queens, specializing in Heyball (Chinese 8-Ball) and Snooker. Featuring professional-grade JOY Heyball tables and Xingpai Snooker tables, we provide a modern, comfortable, and competitive environment for casual players, serious enthusiasts, and professional competitors alike."
  },
  logo: "images/logo.jpg",
  city: { zh: "纽约法拉盛", en: "Flushing, NY" },
  address: "134-23 35th Ave, Flushing, NY 11354",
  mapsUrl: "https://www.google.com/maps/place/JOY+BILLIARDS/@40.7645223,-73.8348033,17z/data=!3m1!4b1!4m6!3m5!1s0x89c2614642a02e0d:0x949b999817a199b2!8m2!3d40.7645183!4d-73.8322284!16s%2Fg%2F11zdp22wdm",
  phone: "(929) 993-7777",
  phoneRaw: "+19299937777",
  heroImage: "images/hero.jpg",
  heroArt: "images/joy-mark.png",   // logo shown on the Home photo

  wechat: { id: "9299937777", qr: "images/wechat-qr.jpg" },
  socials: [
    { label: "Instagram", url: "" },
    { label: { zh: "小红书", en: "Xiaohongshu" }, url: "" },
    { label: "Facebook", url: "https://www.facebook.com/share/1BxPNs9fMA/" },
    { label: "TikTok", url: "" }
  ],

  hours: [
    { day: { zh: "周一 – 周四", en: "Mon – Thu" }, time: "1 PM – 1 AM" },
    { day: { zh: "周五 – 周六", en: "Fri – Sat" }, time: "1 PM – 3 AM" },
    { day: { zh: "周日", en: "Sun" }, time: "1 PM – 2 AM" }
  ],
  happyHour: { day: { zh: "周一 – 周四", en: "Mon – Thu" }, time: "1 PM – 6 PM" },

  about: {
    slogan: { zh: "提升你的体验，享受你的快乐。", en: "Enhance your experience, embrace your joy." },
    text: {"zh": "JOY BILLIARDS 位于纽约法拉盛，是一家专注于中式八球与斯诺克的高品质专业台球空间。\n\n店内配备专业级 JOY 中式八球台及星牌斯诺克球台，为休闲玩家、资深爱好者及职业选手提供现代、舒适且兼具竞技水准的击球环境。\n\n在台球之外，JOY BILLIARDS 将竞技、训练、社交与娱乐融为一体。客人可以在打球的同时享用啤酒、鸡尾酒及其他饮品。我们也长期举办联赛、专业赛事、私人活动及各类高水平竞技活动。\n\n我们的愿景，是打造美国最具代表性的竞技专业台球俱乐部。", "en": "JOY BILLIARDS is a premium billiards destination in Flushing, Queens, specializing in Heyball (Chinese 8-Ball) and Snooker.\n\nFeaturing professional-grade JOY Heyball tables and Xingpai Snooker tables, we provide a modern, comfortable, and competitive environment for casual players, serious enthusiasts, and professional competitors alike.\n\nBeyond the game, JOY BILLIARDS brings together competition, training, social experiences, and entertainment. Guests can enjoy beer, cocktails, and other beverages while playing, while our venue regularly hosts leagues, tournaments, private events, and professional-level competitions.\n\nOur vision is to become America’s most iconic competitive billiards club."},
    certs: [
      { img: "images/certs/xingpai.jpg", title: { zh: "星牌 · 美国最佳战略合作伙伴", en: "Xingpai · Best Strategic Partner in the US" } },
      { img: "images/certs/ting.jpg", title: { zh: "Ting 球杆 · 美国独家代理授权", en: "Ting Cue · Exclusive US Agent" } },
      { img: "images/certs/peri.jpg", title: { zh: "PERI · 美国经销商授权", en: "PERI · Authorized US Dealer" } },
      { img: "images/certs/liberwin.jpg", title: { zh: "利百文台呢 · 美国一级授权经销商", en: "Liber Win Cloth · Primary Authorized US Distributor" } }
    ]
  },

  membership: {
    "tiers": [
      {
        "name": {
          "zh": "金卡会员",
          "en": "Gold"
        },
        "price": {
          "zh": "充值 $300",
          "en": "$300 recharge"
        },
        "color": "#f0c75e",
        "label": { "en": "Gold Member", "zh": "黄金会员" },
        "perks": [
          {
            "zh": "每月免费更换一次皮头",
            "en": "One free tip replacement per month"
          },
          {
            "zh": "优先订台",
            "en": "Priority table reservations"
          },
          {
            "zh": "球台时间享受 10% 折扣",
            "en": "10% discount on table time"
          },
          {
            "zh": "指定球台个人练习时间享受 50% 折扣",
            "en": "50% discount on personal practice time on designated tables"
          }
        ]
      },
      {
        "name": {
          "zh": "铂金会员",
          "en": "Platinum"
        },
        "price": {
          "zh": "充值 $500",
          "en": "$500 recharge"
        },
        "color": "#8fe3e8",
        "label": { "en": "Platinum Member", "zh": "铂金会员" },
        "perks": [
          {
            "zh": "每月免费更换三次皮头",
            "en": "Three free tip replacements per month"
          },
          {
            "zh": "优先订台",
            "en": "Priority table reservations"
          },
          {
            "zh": "每年一次球杆保养",
            "en": "One cue refurbishment per year"
          },
          {
            "zh": "球台时间享受 20% 折扣",
            "en": "20% discount on table time"
          },
          {
            "zh": "指定球台个人练习时间享受 50% 折扣",
            "en": "50% discount on personal practice time on designated tables"
          },
          {
            "zh": "可参加现金挑战赛或现金活动",
            "en": "Access to cash challenge matches and cash events"
          }
        ],
        "note": {
          "zh": "球杆保养仅限油性漆面或非封闭漆面的实木球杆。",
          "en": "Cue refurbishment is limited to oil-finished or non-lacquered wooden cues only."
        }
      },
      {
        "name": {
          "zh": "黑金会员",
          "en": "Black Elite"
        },
        "price": {
          "zh": "充值 $2,000",
          "en": "$2,000 recharge"
        },
        "color": "#151515",
        "label": { "en": "Black Member", "zh": "黑金会员" },
        "perks": [
          {
            "zh": "不限次数免费更换皮头",
            "en": "Unlimited tip replacements"
          },
          {
            "zh": "优先订台",
            "en": "Priority table reservations"
          },
          {
            "zh": "每年两次球杆保养",
            "en": "Two cue refurbishments per year"
          },
          {
            "zh": "球台时间享受 30% 折扣",
            "en": "30% discount on table time"
          },
          {
            "zh": "指定球台个人练习时间享受 50% 折扣",
            "en": "50% discount on personal practice time on designated tables"
          },
          {
            "zh": "可参加现金挑战赛或现金活动",
            "en": "Access to cash challenge matches and cash events"
          },
          {
            "zh": "未来明星见面会优先参加；本店举办时免费入场",
            "en": "Priority access to star meet-and-greet events; free admission when hosted by the club"
          }
        ],
        "note": {
          "zh": "球杆保养仅限油性漆面或非封闭漆面的实木球杆。",
          "en": "Cue refurbishment is limited to oil-finished or non-lacquered wooden cues only."
        }
      }
    ],
    "terms": [
      {
        "zh": "充值为等额充值，不含赠送金额；一经充值不可退款、不可兑换现金，法律另有规定除外。",
        "en": "Recharges are applied at face value with no bonus credit, and are non-refundable with no cash value, except where required by law."
      },
      {
        "zh": "会员卡仅限本人使用，不得转借、转让、共享或出售。",
        "en": "The membership card is for personal use only and may not be lent, transferred, shared or sold."
      },
      {
        "zh": "会员折扣及权益以指定时间、指定球台及实际可用情况为准。本店保留解释和调整会员规则的权利。",
        "en": "Discounts and benefits are subject to designated times, designated tables and availability. The club may interpret and adjust these rules."
      }
    ]
  },

  food: [
    {
      "category": {
        "zh": "碟头饭",
        "en": "Rice Plates"
      },
      "note": {
        "zh": "每款 $22",
        "en": "$22 each"
      },
      "items": [
        {
          "name": {
            "zh": "咖喱牛腩饭",
            "en": "Beef brisket over rice w/ curry sauce"
          },
          "price": "$22",
          "desc": {
            "zh": "可选牛肉、鸡片、鱼柳、猪扒",
            "en": "Choice of beef, chicken, fish fillet or pork chop"
          }
        },
        {
          "name": {
            "zh": "黑椒牛柳饭",
            "en": "Beef tenderloin over rice w/ black pepper sauce"
          },
          "price": "$22",
          "desc": {
            "zh": "可选牛肉、鸡片、鱼柳、猪扒",
            "en": "Choice of beef brisket, chicken, fish fillet or pork chop"
          }
        },
        {
          "name": {
            "zh": "中式牛柳饭",
            "en": "Beef tenderloin over rice w/ A1 sauce"
          },
          "price": "$22"
        },
        {
          "name": {
            "zh": "京都肉排饭",
            "en": "Sweet & sour spare rib over rice"
          },
          "price": "$22"
        },
        {
          "name": {
            "zh": "粟米鱼柳饭",
            "en": "Fried fish fillet over rice w/ cream corn sauce"
          },
          "price": "$22",
          "desc": {
            "zh": "可选肉片、鸡扒、猪扒",
            "en": "Choice of pork, chicken or pork chop"
          }
        },
        {
          "name": {
            "zh": "洋葱猪扒饭",
            "en": "Pork chop over rice w/ sautéed onion"
          },
          "price": "$22",
          "desc": {
            "zh": "可选鸡扒、煎牛扒",
            "en": "Choice of chicken or beef steak"
          }
        },
        {
          "name": {
            "zh": "甜酸咕噜肉饭",
            "en": "Sweet & sour pork over rice"
          },
          "price": "$22",
          "desc": {
            "zh": "可选鸡球",
            "en": "Choice of chicken"
          }
        },
        {
          "name": {
            "zh": "酸菜鸡丝饭",
            "en": "Shredded chicken over rice w/ pickled cabbage"
          },
          "price": "$22",
          "desc": {
            "zh": "可选肉丝、牛肉丝",
            "en": "Choice of shredded pork or beef"
          }
        },
        {
          "name": {
            "zh": "时菜排骨饭",
            "en": "Pork rib over rice w/ seasonal vegetables"
          },
          "price": "$22",
          "desc": {
            "zh": "可选牛肉、肉片、鸡片",
            "en": "Choice of sliced beef, pork or chicken"
          }
        },
        {
          "name": {
            "zh": "凉瓜牛肉饭",
            "en": "Sliced beef over rice w/ bitter cucumber"
          },
          "price": "$22",
          "desc": {
            "zh": "可选牛腩、排骨、鱼片",
            "en": "Choice of beef brisket, spare rib or fish"
          }
        },
        {
          "name": {
            "zh": "豉汁鸡球饭",
            "en": "Chicken over rice w/ black bean sauce"
          },
          "price": "$22",
          "desc": {
            "zh": "可选排骨、牛肉、猪扒、肉片、鱼片",
            "en": "Choice of spare ribs, sliced beef, sliced pork, pork chop or fish"
          }
        },
        {
          "name": {
            "zh": "番茄牛肉饭",
            "en": "Sliced beef over rice w/ tomato"
          },
          "price": "$22",
          "desc": {
            "zh": "可选肉片、鸡片",
            "en": "Choice of pork or chicken"
          }
        },
        {
          "name": {
            "zh": "西芹兰牛肉饭",
            "en": "Sliced beef over rice w/ broccoli"
          },
          "price": "$22",
          "desc": {
            "zh": "可选肉片、鸡片",
            "en": "Choice of pork or chicken"
          }
        },
        {
          "name": {
            "zh": "椒盐肉排饭",
            "en": "Deep-fried pork chop w/ salt and pepper over rice"
          },
          "price": "$22"
        },
        {
          "name": {
            "zh": "田园杂菜饭",
            "en": "Sautéed assorted vegetables over rice"
          },
          "price": "$22"
        }
      ]
    },
    {
      "category": {
        "zh": "粉面炒饭",
        "en": "Noodles & Fried Rice"
      },
      "note": {
        "zh": "每款 $24",
        "en": "$24 each"
      },
      "items": [
        {
          "name": {
            "zh": "滑蛋牛河",
            "en": "Sliced beef w/ scrambled egg on flat noodles"
          },
          "price": "$24",
          "desc": {
            "zh": "可选鸡片、鱼柳",
            "en": "Choice of sliced chicken or fried fish fillets"
          }
        },
        {
          "name": {
            "zh": "滑蛋虾仁炒河",
            "en": "Shrimp w/ scrambled egg on flat noodles"
          },
          "price": "$24",
          "desc": {
            "zh": "可选配饭",
            "en": "Also available over rice"
          }
        },
        {
          "name": {
            "zh": "豉椒牛河",
            "en": "Sliced beef w/ black bean sauce on flat noodles"
          },
          "price": "$24",
          "desc": {
            "zh": "可选肉片、鸡片、鱼片",
            "en": "Choice of sliced pork, sliced chicken or fish"
          }
        },
        {
          "name": {
            "zh": "肉丝炒面",
            "en": "Shredded pork pan fried noodles"
          },
          "price": "$24",
          "desc": {
            "zh": "可选鸡丝、牛肉丝",
            "en": "Choice of shredded chicken or beef"
          }
        },
        {
          "name": {
            "zh": "时菜肉片炒面",
            "en": "Sliced pork pan fried noodles"
          },
          "price": "$24",
          "desc": {
            "zh": "可选牛肉、鸡球、排骨",
            "en": "Choice of sliced beef, chicken or spare rib"
          }
        },
        {
          "name": {
            "zh": "干炒牛河",
            "en": "Stir-fried rice noodles w/ sliced beef"
          },
          "price": "$24",
          "desc": {
            "zh": "可选肉片、鸡片",
            "en": "Choice of sliced pork or chicken"
          }
        },
        {
          "name": {
            "zh": "星洲炒米粉",
            "en": "Singapore style fried rice vermicelli"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "厦门炒米粉",
            "en": "Fried rice vermicelli w/ sweet & sour sauce"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "扬州炒饭",
            "en": "Classic fried rice w/ eggs, shrimp, BBQ pork, etc."
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "火腿烟肉西兰花炒饭",
            "en": "Fried rice w/ eggs, ham, bacon & chopped broccoli"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "虾炒饭",
            "en": "Fried rice w/ eggs & shrimp"
          },
          "price": "$24",
          "desc": {
            "zh": "可选鸡、碎牛肉",
            "en": "Choice of chicken or beef"
          }
        },
        {
          "name": {
            "zh": "生炒牛肉饭",
            "en": "Fried rice w/ eggs & minced beef"
          },
          "price": "$24",
          "desc": {
            "zh": "可选鸡肉、猪肉",
            "en": "Choice of minced chicken or pork"
          }
        },
        {
          "name": {
            "zh": "菠萝鸡粒炒饭",
            "en": "Fried rice w/ pineapple and diced chicken"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "菠萝虾粒炒饭",
            "en": "Fried rice w/ pineapple and shrimp"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "罗汉斋炒面",
            "en": "Vegetarian pan fried noodles"
          },
          "price": "$24",
          "desc": {
            "zh": "可选河粉、饭",
            "en": "Choice of rice noodles or rice"
          }
        },
        {
          "name": {
            "zh": "咸鱼鸡粒炒饭",
            "en": "Fried rice w/ eggs, salted fish & diced chicken"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "北菇干烧伊面",
            "en": "Stir-fried E-Fu noodles w/ straw mushroom"
          },
          "price": "$24"
        },
        {
          "name": {
            "zh": "豉油皇炒面",
            "en": "Pan fried noodles with soy sauce"
          },
          "price": "$24"
        }
      ]
    },
    {
      "category": {
        "zh": "经典中餐",
        "en": "Chinese Classics"
      },
      "items": [
        {
          "name": {
            "zh": "锅包肉",
            "en": "Crispy Sweet and Sour Pork"
          },
          "price": "$18.99"
        },
        {
          "name": {
            "zh": "溜肉段",
            "en": "Sautéed Fried Pork"
          },
          "price": "$18.99"
        },
        {
          "name": {
            "zh": "宫保鸡丁",
            "en": "Kung Pao Chicken"
          },
          "price": "$17.99"
        },
        {
          "name": {
            "zh": "木须肉",
            "en": "Sautéed Pork, Eggs and Black Fungus"
          },
          "price": "$16.99"
        },
        {
          "name": {
            "zh": "回锅肉",
            "en": "Sautéed Pork Slices"
          },
          "price": "$17.99"
        },
        {
          "name": {
            "zh": "鱼香肉丝",
            "en": "Sautéed Shredded Pork with Yu Shiang Sauce"
          },
          "price": "$16.99"
        },
        {
          "name": {
            "zh": "香辣肉丝",
            "en": "Sautéed Shredded Pork and Coriander"
          },
          "price": "$18.99"
        },
        {
          "name": {
            "zh": "糖醋排骨",
            "en": "Sweet and Sour Pork Ribs"
          },
          "price": "$18.99"
        },
        {
          "name": {
            "zh": "地三鲜",
            "en": "Sautéed Eggplant, Potato and Green Pepper"
          },
          "price": "$17.99"
        },
        {
          "name": {
            "zh": "干煸四季豆",
            "en": "Stir-fried String Beans"
          },
          "price": "$14.99"
        },
        {
          "name": {
            "zh": "干锅花菜",
            "en": "Dry Pot Sautéed Cauliflower"
          },
          "price": "$16.99"
        },
        {
          "name": {
            "zh": "干锅土豆片",
            "en": "Dry Pot Sautéed Potato Slices"
          },
          "price": "$15.99"
        },
        {
          "name": {
            "zh": "西红柿炒鸡蛋",
            "en": "Stir-fried Tomato and Scrambled Eggs"
          },
          "price": "$15.99"
        }
      ]
    },
    {
      "category": {
        "zh": "下酒菜",
        "en": "Drinks-Accompanying Dishes"
      },
      "items": [
        {
          "name": {
            "zh": "炸鲜菇",
            "en": "Fried Fresh Mushrooms"
          },
          "price": "$15.99"
        },
        {
          "name": {
            "zh": "辣子鸡",
            "en": "Sautéed Chicken in Spicy Sauce"
          },
          "price": "$19.99"
        },
        {
          "name": {
            "zh": "香辣鸡中翅",
            "en": "Sautéed Chicken Wings in Spicy Sauce"
          },
          "price": "$21.99"
        },
        {
          "name": {
            "zh": "软炸里脊",
            "en": "Fried Pork Tenderloin"
          },
          "price": "$19.99"
        },
        {
          "name": {
            "zh": "干煸鱿鱼须",
            "en": "Stir-fried Squid"
          },
          "price": "$24.99"
        },
        {
          "name": {
            "zh": "干辣椒炒贝壳肉",
            "en": "Stir-fried Clam Meat with Dried Chili"
          },
          "price": "$22.99"
        },
        {
          "name": {
            "zh": "香辣鹌鹑",
            "en": "Fried Quail in Spicy Sauce"
          },
          "price": "$22.99"
        },
        {
          "name": {
            "zh": "炒月牙骨",
            "en": "Fried Brittle Bone in Sweet and Sour Sauce"
          },
          "price": "$25.99"
        }
      ]
    },
    {
      "category": {
        "zh": "炒饭",
        "en": "Fried Rice"
      },
      "items": [
        {
          "name": {
            "zh": "牛肉炒饭",
            "en": "Beef Fried Rice"
          },
          "price": "$14.99"
        },
        {
          "name": {
            "zh": "虾仁炒饭",
            "en": "Shrimp Fried Rice"
          },
          "price": "$13.99"
        },
        {
          "name": {
            "zh": "蛋炒饭",
            "en": "Egg Fried Rice"
          },
          "price": "$12.99"
        },
        {
          "name": {
            "zh": "米饭",
            "en": "Steamed Rice"
          },
          "price": "$2.00"
        }
      ]
    },
    {
      "category": {
        "zh": "套餐",
        "en": "Combos"
      },
      "items": [
        {
          "name": {
            "zh": "鸡翅鸡腿薯条套餐",
            "en": "Chicken & Fries"
          },
          "price": "$12.99"
        },
        {
          "name": {
            "zh": "炸虾薯条套餐",
            "en": "Shrimp & Fries"
          },
          "price": "$12.99"
        },
        {
          "name": {
            "zh": "玉米热狗薯条套餐",
            "en": "Corn Dog & Fries"
          },
          "price": "$8.99"
        }
      ]
    },
    {
      "category": {
        "zh": "快捷小食",
        "en": "Quick Bites"
      },
      "items": [
        {
          "name": {
            "zh": "经典薯条",
            "en": "Classic French Fries"
          },
          "price": "$5.99"
        },
        {
          "name": {
            "zh": "玉米热狗",
            "en": "Corn Dog"
          },
          "price": "$3.99"
        },
        {
          "name": {
            "zh": "香肠小食",
            "en": "Sausage Bites"
          },
          "price": "$6.99"
        },
        {
          "name": {
            "zh": "方便面",
            "en": "Instant Noodles"
          },
          "price": "$4.99",
          "desc": {
            "zh": "具体品牌及口味请咨询工作人员",
            "en": "Ask our staff for available brands & flavors"
          }
        }
      ]
    },
    {
      "category": {
        "zh": "酒吧人气",
        "en": "Bar Favorites"
      },
      "items": [
        {
          "name": {
            "zh": "鸡翅鸡腿",
            "en": "Wings & Drumsticks"
          },
          "price": "$9.99",
          "desc": {
            "zh": "6只，口味请咨询工作人员",
            "en": "6 pcs, ask our staff for available flavors"
          }
        },
        {
          "name": {
            "zh": "香脆面包糠炸虾",
            "en": "Crispy Panko Shrimp"
          },
          "price": "$8.99",
          "desc": {
            "zh": "6只，配蘸酱",
            "en": "6 pcs, served with dipping sauce"
          }
        },
        {
          "name": {
            "zh": "披萨",
            "en": "Pizza"
          },
          "price": "$6.99",
          "desc": {
            "zh": "2片，口味请咨询工作人员",
            "en": "2 slices, ask our staff for available flavors"
          }
        },
        {
          "name": {
            "zh": "水果沙拉",
            "en": "Fruit Salad"
          },
          "price": "$8.99"
        }
      ]
    },
    {
      "category": {
        "zh": "JOY 玩家拼盘",
        "en": "JOY Player's Platter"
      },
      "items": [
        {
          "name": {
            "zh": "JOY 玩家拼盘",
            "en": "JOY Player's Platter"
          },
          "price": "$19.99",
          "desc": {
            "zh": "4只鸡翅/鸡腿 + 4只炸虾 + 2个玉米热狗 + 香肠小食 + 薯条",
            "en": "4 wings/drumsticks + 4 panko shrimp + 2 corn dogs + sausage bites + fries"
          }
        }
      ]
    }
  ],
  foodNote: { zh: "酱料供应及过敏原信息请咨询工作人员。", en: "Please ask our staff about available sauces and allergens." },
  foodPhotos: ["images/gallery/club/drinks-01.jpg", "images/gallery/club/drinks-02.jpg", "images/gallery/club/drinks-03.jpg"],
  menuImages: ["images/food/menu-1.jpg", "images/food/menu-2.jpg"],

  gallery: [
    { src: "images/gallery/club/club-01.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-02.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-03.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-04.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-05.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-06.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-07.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-08.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-09.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-10.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-11.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/club-12.jpg", group: {zh: "店内环境", en: "Inside JOY"}, tall: true },
    { src: "images/gallery/club/drinks-01.jpg", group: {zh: "饮品小食", en: "Drinks & Bites"}, tall: true },
    { src: "images/gallery/club/drinks-02.jpg", group: {zh: "饮品小食", en: "Drinks & Bites"}, tall: true },
    { src: "images/gallery/club/drinks-03.jpg", group: {zh: "饮品小食", en: "Drinks & Bites"}, tall: true },
    { src: "images/gallery/heyball-2026/venue-01.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-02.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-03.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-04.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-05.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-06.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-07.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-08.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/venue-09.jpg", group: {zh: "2026 中式八球国际公开赛 · 开幕与现场", en: "2026 Heyball International Open · Opening & Venue"} },
    { src: "images/gallery/heyball-2026/match-01.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-02.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-03.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-04.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-05.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-06.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-07.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-08.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-09.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-10.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-11.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-12.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-13.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-14.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-15.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-16.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-17.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-18.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-19.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/match-20.jpg", group: {zh: "2026 中式八球国际公开赛 · 精彩瞬间", en: "2026 Heyball International Open · Match Highlights"} },
    { src: "images/gallery/heyball-2026/awards-01.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-02.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-03.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-04.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-05.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-06.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-07.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-08.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-09.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-10.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-11.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-12.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} },
    { src: "images/gallery/heyball-2026/awards-13.jpg", group: {zh: "2026 中式八球国际公开赛 · 颁奖", en: "2026 Heyball International Open · Awards"} }
  ]
};
