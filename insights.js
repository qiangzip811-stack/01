window.NINGHAI_INSIGHTS = {
  sourceNotes: [
    {
      platform: "你提供的美团小程序菜单截图",
      takeaway: "已录入能清楚识别的 67 个菜品，价格以截图价展示；¥0 和“起”字价格标为需确认。",
    },
    {
      platform: "大众点评相册/推荐标签",
      takeaway:
        "四明中路店相册里菜品图片量很大，能核到风味蟹酱、糖年糕、墨汁年糕、秘制十八斩、泰式凤爪、油炸汤圆、葱油海瓜子、椒盐皮皮虾、清蒸白蟹、鲳鱼烧年糕、蒜蓉粉丝扇贝等高频标签。",
    },
    {
      platform: "Tripadvisor / Trip.com 评论",
      takeaway:
        "评论提到宁海食府适合吃宁波小海鲜，常见招牌包括虾菇、黄鱼、蟹酱；照片页能看到风味蟹酱、白蟹、鲳鱼、葱爆海瓜子等用户实拍。",
    },
    {
      platform: "订菜前需要电话确认",
      takeaway:
        "蟹、虾蛄、黄鱼、白蟹等海鲜受当天采购影响明显；截图价为 ¥0 或“起”的菜不要直接按固定价下单。",
    },
  ],
  groups: [
    {
      id: "must",
      title: "网友高频必看",
      subtitle: "适合直接放进投票前排，让大家先决定要不要上桌。",
      dishIds: ["youzha-tangyuan", "mizhishibazhan", "fengwei-xiejiang", "jiangxie"],
      reason:
        "这些菜同时具备高点赞、点评/照片标签或评论提及。油炸汤圆适合做毕业餐记忆点；蟹类是宁波小海鲜特色，但要确认规格和当日价。",
    },
    {
      id: "seafood",
      title: "海鲜代表菜",
      subtitle: "毕业餐需要有几道能代表宁波味的海鲜。",
      dishIds: ["jiaoyan-xiagu", "huangchun-miyu-niangao", "ningshi-shansi", "yanshui-jiangbaixia"],
      reason:
        "虾蛄、鱼烧年糕、鳝丝、江白虾覆盖椒盐、家烧、宁波风味和清淡口味，不会让一桌菜全偏同一种口感。",
    },
    {
      id: "safe",
      title: "照顾老师和不吃海鲜的人",
      subtitle: "避免全桌都是海鲜和重口味。",
      dishIds: ["baiqieji", "quanshui-niurou", "baizhuo-shengcai", "nanguabao"],
      reason:
        "白切鸡、牛肉、绿叶菜和南瓜煲更稳，适合 12 位老师和口味不确定的同学一起吃。",
    },
    {
      id: "ending",
      title: "收尾主食和甜品",
      subtitle: "让饭局不只靠米饭收尾。",
      dishIds: ["xiatang-paofan", "shuimo-niangao", "shuiguo-pingpan", "baixiangguo-buding"],
      reason:
        "虾汤泡饭、水磨年糕更有宁波感；水果拼盘和百香果布丁适合饭后解腻。",
    },
  ],
  comments: [
    {
      title: "点评相册热度",
      text: "大众点评四明中路店相册显示“菜”类图片超过 3 万张，风味蟹酱、油炸汤圆、葱油海瓜子、椒盐皮皮虾等都有独立菜品标签。",
      source: "大众点评图片页",
      relatedIds: ["fengwei-xiejiang", "youzha-tangyuan", "jiaoyan-xiagu"],
    },
    {
      title: "小海鲜方向明确",
      text: "Tripadvisor 对宁海食府的介绍和用户照片集中在海鲜、浙江菜；评论里提到会点虾菇、黄鱼、蟹酱这类招牌。",
      source: "Tripadvisor 评论页",
      relatedIds: ["jiaoyan-xiagu", "jiashao-huangyu", "fengwei-xiejiang"],
    },
    {
      title: "价格和供应要二次确认",
      text: "截图里不少海鲜菜为 ¥0 或起价。建议投票选出前 12-16 道后，再按每桌份数电话确认规格、重量和当天供应。",
      source: "菜单截图 + 海鲜点菜经验",
      relatedIds: ["jiangxie", "jiashao-huangyu", "jiaoyan-xiagu"],
    },
  ],
};
