export interface Product {
  id: number; title: string; price: number; originalPrice: number;
  bg: string; emoji: string; shop: string; sales: number; rating: number;
  category: string; desc: string; tags: string[];
}

export const products: Product[] = [
  { id:1, title:"Apple iPhone 16 Pro 全网通5G手机 官方正品授权", price:7999, originalPrice:8999, bg:"#1a1a2e", emoji:"📱", shop:"苹果官方旗舰店", sales:98765, rating:4.9, category:"手机数码", desc:"A18 Pro芯片，钛金属边框，5倍长焦镜头，支持Apple Intelligence", tags:["以旧换新","7天退换","正品保障"] },
  { id:2, title:"HUAWEI MatePad Pro 13.2寸平板电脑 鸿蒙4.0", price:4799, originalPrice:5499, bg:"#c0392b", emoji:"📲", shop:"华为官方旗舰店", sales:45231, rating:4.8, category:"手机数码", desc:"OLED全面屏，麒麟9000S芯片，支持M-Pencil手写笔", tags:["赠M-Pencil","12期免息"] },
  { id:3, title:"索尼WH-1000XM5 头戴式降噪蓝牙耳机 旗舰级", price:2499, originalPrice:2999, bg:"#2c3e50", emoji:"🎧", shop:"索尼中国旗舰店", sales:32100, rating:4.9, category:"手机数码", desc:"行业领先降噪技术，30小时续航，多点连接", tags:["顺丰快递","满减优惠"] },
  { id:4, title:"ZARA 春季新款女装时尚气质连衣裙碎花", price:399, originalPrice:599, bg:"#8e44ad", emoji:"👗", shop:"ZARA官方旗舰店", sales:12840, rating:4.7, category:"女装", desc:"轻盈雪纺面料，修身版型，多色可选，通勤约会两不误", tags:["新款上市","多色可选"] },
  { id:5, title:"耐克NIKE Air Max 270男女款跑步鞋运动鞋", price:899, originalPrice:1199, bg:"#e74c3c", emoji:"👟", shop:"耐克官方旗舰店", sales:67890, rating:4.8, category:"鞋子", desc:"Max Air气垫单元，轻量透气网眼鞋面，日常跑步皆宜", tags:["正品保障","30天退换"] },
  { id:6, title:"戴森V15 Detect Plus无线吸尘器 家用宠物版", price:4490, originalPrice:5290, bg:"#d35400", emoji:"🏠", shop:"戴森官方旗舰店", sales:23456, rating:4.9, category:"家居家电", desc:"激光探测微尘，HEPA过滤，60分钟超长续航", tags:["赠宠物吸头","以旧换新"] },
  { id:7, title:"SKII神仙水护肤精华液230ml 日本原装进口", price:1590, originalPrice:1890, bg:"#16a085", emoji:"✨", shop:"SKII官方旗舰店", sales:88765, rating:4.9, category:"美妆护肤", desc:"90%+ PITERA精华成分，修护肌肤屏障，抗老紧致", tags:["专柜正品","赠小样"] },
  { id:8, title:"良品铺子坚果大礼包1kg 混合坚果每日坚果", price:68, originalPrice:98, bg:"#e67e22", emoji:"🥜", shop:"良品铺子旗舰店", sales:234567, rating:4.8, category:"食品饮料", desc:"巴旦木+腰果+夏威夷果+碧根果，无添加剂", tags:["顺丰包邮","买二减十"] },
  { id:9, title:"小米14 Ultra徕卡四摄旗舰手机 骁龙8 Gen3", price:6499, originalPrice:6999, bg:"#ff5722", emoji:"🔥", shop:"小米官方旗舰店", sales:55432, rating:4.8, category:"手机数码", desc:"徕卡Summilux光学镜头，HyperOS 2.0，6000mAh超大电池", tags:["以旧换新","分期免息"] },
  { id:10, title:"UNIQLO优衣库男士超轻感羽绒服轻便保暖", price:599, originalPrice:799, bg:"#e74c3c", emoji:"🧥", shop:"优衣库官方旗舰店", sales:102340, rating:4.9, category:"男装", desc:"80%白鸭绒，折叠收纳，超轻量级设计，4色可选", tags:["门店同款","顺丰包邮"] },
  { id:11, title:"美的扫地机器人拖地一体智能激光导航全自动", price:1999, originalPrice:2999, bg:"#27ae60", emoji:"🤖", shop:"美的官方旗舰店", sales:43210, rating:4.7, category:"家居家电", desc:"4000Pa超强吸力，自动集尘，手机APP远程控制", tags:["赠集尘袋","1年保修"] },
  { id:12, title:"飞利浦电动牙刷成人声波振动充电式智能款", price:349, originalPrice:499, bg:"#3498db", emoji:"🪥", shop:"飞利浦官方旗舰店", sales:78901, rating:4.8, category:"个护健康", desc:"31000次/分钟声波振动，智能感压提醒，磁悬浮驱动", tags:["赠刷头×4","防水IPX7"] },
  { id:13, title:"乐高City城市系列警察局大型积木玩具礼物", price:799, originalPrice:999, bg:"#f39c12", emoji:"🧱", shop:"乐高官方旗舰店", sales:34567, rating:4.9, category:"玩具游戏", desc:"923片，推荐年龄6+，含5个人偶，创意无限", tags:["赠小黄人","精美包装"] },
  { id:14, title:"三只松鼠零食大礼包10袋装网红零食组合", price:49.9, originalPrice:79, bg:"#9b59b6", emoji:"🐿️", shop:"三只松鼠旗舰店", sales:456789, rating:4.8, category:"食品饮料", desc:"辣条+薯片+饼干+软糖，网红款零食组合，聚会必备", tags:["满99减20","包邮"] },
  { id:15, title:"安慕希AMX芝士草莓高端酸奶12瓶整箱装", price:59.9, originalPrice:89, bg:"#e91e63", emoji:"🍓", shop:"伊利官方旗舰店", sales:234000, rating:4.7, category:"食品饮料", desc:"希腊式浓稠酸奶，零脂肪，高蛋白，芝士草莓口味", tags:["冷链配送","买三送一"] },
  { id:16, title:"完美日记小细跟口红唇膏持久保湿不脱色", price:59, originalPrice:89, bg:"#c62828", emoji:"💄", shop:"完美日记旗舰店", sales:567890, rating:4.7, category:"美妆护肤", desc:"16色可选，高保湿配方，丝滑质地，持久不脱色24h", tags:["学生党必入","多色套装"] },
  { id:17, title:"北面TheNorthFace冲锋衣户外防水防风外套", price:1499, originalPrice:1999, bg:"#1b5e20", emoji:"⛰️", shop:"北面官方旗舰店", sales:23456, rating:4.8, category:"男装", desc:"DryVent防水技术，可拆卸内胆，四向弹力面料", tags:["正品保障","登山徒步"] },
  { id:18, title:"网易严选乳胶床垫1.8m天然泰国乳胶记忆棉", price:1299, originalPrice:2299, bg:"#4a148c", emoji:"🛏️", shop:"网易严选旗舰店", sales:12345, rating:4.8, category:"家居家电", desc:"93%天然乳胶，防螨抗菌，透气散热，10年质保", tags:["整体优惠","限时特价"] },
  { id:19, title:"Air Jordan 1 Retro High OG 复刻篮球鞋", price:1499, originalPrice:1799, bg:"#b71c1c", emoji:"🏀", shop:"Nike官方旗舰店", sales:89234, rating:4.9, category:"鞋子", desc:"经典复刻款，皮革+帆布鞋面，篮球场到街头的传奇", tags:["限量发售","正品保障"] },
  { id:20, title:"CASIO卡西欧小方块手表防水石英表学生女表", price:399, originalPrice:599, bg:"#006064", emoji:"⌚", shop:"卡西欧旗舰店", sales:45678, rating:4.8, category:"手表珠宝", desc:"复古小方块设计，夜光表盘，50m防水，多色表带", tags:["经典款","礼物首选"] },
];

export const categories = [
  { id:1, name:"天猫", emoji:"🌟", color:"#FF5200" },
  { id:2, name:"超市", emoji:"🛒", color:"#4CAF50" },
  { id:3, name:"聚划算", emoji:"💥", color:"#FF9800" },
  { id:4, name:"飞猪旅行", emoji:"✈️", color:"#2196F3" },
  { id:5, name:"充值缴费", emoji:"📱", color:"#9C27B0" },
  { id:6, name:"淘抢购", emoji:"⚡", color:"#F44336" },
  { id:7, name:"闲鱼二手", emoji:"♻️", color:"#00BCD4" },
  { id:8, name:"本地生活", emoji:"📍", color:"#FF5722" },
  { id:9, name:"天猫国际", emoji:"🌍", color:"#607D8B" },
  { id:10, name:"医疗健康", emoji:"💊", color:"#4CAF50" },
];

export const banners = [
  { id:1, title:"双12年终大促", subtitle:"全场低至5折 限时抢购", bg:"linear-gradient(135deg,#FF5200,#FF8C00)", emoji:"🎉" },
  { id:2, title:"数码新品首发", subtitle:"iPhone 16 Pro 立减800元", bg:"linear-gradient(135deg,#1a1a2e,#16213e)", emoji:"📱" },
  { id:3, title:"美妆超级品牌日", subtitle:"SK-II | 兰蔻 | 雅诗兰黛", bg:"linear-gradient(135deg,#e91e63,#9c27b0)", emoji:"💄" },
];

export const navItems = [
  { id:"home", label:"首页", icon:"🏠" },
  { id:"category", label:"分类", icon:"📦" },
  { id:"cart", label:"购物车", icon:"🛒" },
  { id:"profile", label:"我的", icon:"👤" },
];
