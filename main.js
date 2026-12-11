/* DSH Dashboard — 自制工作台视图
   纯 JS，无构建步骤；配置存在 data.json，可在设置里改。 */

const { Plugin, ItemView, PluginSettingTab, Setting, Scope, setIcon } = require("obsidian");

const VIEW_TYPE = "dsh-dashboard-view";

/* ——— 默认配置 ——— */

const DEFAULT_QUICK_LINKS = [
  "inbox | 收件箱 | 00 收件箱",
  "graduation-cap | 课程 | 10 课程",
  "folder-kanban | 项目 | 20 项目",
  "calendar-days | 日记 | 30 日记",
  "paperclip | 附件 | 40 附件",
  "layout-template | 模板 | 90 模板",
  "list-checks | 任务 | 任务.md",
  "gamepad-2 | Steam++ | command:steam-launch:open",
].join("\n");

const DEFAULT_SITES = [
  "课程 | 中国大学 MOOC | https://www.icourse163.org",
  "课程 | 学堂在线 | https://www.xuetangx.com",
  "课程 | OI Wiki | https://oi-wiki.org",
  "文档 · 参考 | MDN | https://developer.mozilla.org/zh-CN/",
  "文档 · 参考 | 菜鸟教程 | https://www.runoob.com",
  "文档 · 参考 | 维基百科 | https://zh.wikipedia.org",
  "工具 · 社区 | GitHub | https://github.com",
  "工具 · 社区 | Bilibili | https://www.bilibili.com",
  "工具 · 社区 | DeepSeek | https://chat.deepseek.com",
  "游戏 | Minecraft Wiki | https://zh.minecraft.wiki",
  "游戏 | MC百科 | https://www.mcmod.cn",
  "游戏 | 神奇宝贝百科 | https://wiki.52poke.com",
].join("\n");


/* --- 拼音首字母表（GB2312 一级字库，按拼音排序） --- */
const PY_CHARS = "啊阿埃挨哎唉哀皑癌蔼矮艾碍爱隘鞍氨安俺按暗岸胺案肮昂盎凹敖熬翱袄傲奥懊澳芭捌扒叭吧笆八疤巴拔跋靶把耙坝霸罢爸白柏百摆佰败拜稗斑班搬扳般颁板版扮拌伴瓣半办绊邦帮梆榜膀绑棒磅蚌镑傍谤苞胞包褒剥薄雹保堡饱宝抱报暴豹鲍爆杯碑悲卑北辈背贝钡倍狈备惫焙被奔苯本笨崩绷甭泵蹦迸逼鼻比鄙笔彼碧蓖蔽毕毙毖币庇痹闭敝弊必辟壁臂避陛鞭边编贬扁便变卞辨辩辫遍标彪膘表鳖憋别瘪彬斌濒滨宾摈兵冰柄丙秉饼炳病并玻菠播拨钵波博勃搏铂箔伯帛舶脖膊渤泊驳捕卜哺补埠不布步簿部怖擦猜裁材才财睬踩采彩菜蔡餐参蚕残惭惨灿苍舱仓沧藏操糙槽曹草厕策侧册测层蹭插叉茬茶查碴搽察岔差诧拆柴豺搀掺蝉馋谗缠铲产阐颤昌猖场尝常长偿肠厂敞畅唱倡超抄钞朝嘲潮巢吵炒车扯撤掣彻澈郴臣辰尘晨忱沉陈趁衬撑称城橙成呈乘程惩澄诚承逞骋秤吃痴持匙池迟弛驰耻齿侈尺赤翅斥炽充冲虫崇宠抽酬畴踌稠愁筹仇绸瞅丑臭初出橱厨躇锄雏滁除楚础储矗搐触处揣川穿椽传船喘串疮窗幢床闯创吹炊捶锤垂春椿醇唇淳纯蠢戳绰疵茨磁雌辞慈瓷词此刺赐次聪葱囱匆从丛凑粗醋簇促蹿篡窜摧崔催脆瘁粹淬翠村存寸磋撮搓措挫错搭达答瘩打大呆歹傣戴带殆代贷袋待逮怠耽担丹单郸掸胆旦氮但惮淡诞弹蛋当挡党荡档刀捣蹈倒岛祷导到稻悼道盗德得的蹬灯登等瞪凳邓堤低滴迪敌笛狄涤翟嫡抵底地蒂第帝弟递缔颠掂滇碘点典靛垫电佃甸店惦奠淀殿碉叼雕凋刁掉吊钓调跌爹碟蝶迭谍叠丁盯叮钉顶鼎锭定订丢东冬董懂动栋侗恫冻洞兜抖斗陡豆逗痘都督毒犊独读堵睹赌杜镀肚度渡妒端短锻段断缎堆兑队对墩吨蹲敦顿囤钝盾遁掇哆多夺垛躲朵跺舵剁惰堕蛾峨鹅俄额讹娥恶厄扼遏鄂饿恩而儿耳尔饵洱二贰发罚筏伐乏阀法珐藩帆番翻樊矾钒繁凡烦反返范贩犯饭泛坊芳方肪房防妨仿访纺放菲非啡飞肥匪诽吠肺废沸费芬酚吩氛分纷坟焚汾粉奋份忿愤粪丰封枫蜂峰锋风疯烽逢冯缝讽奉凤佛否夫敷肤孵扶拂辐幅氟符伏俘服浮涪福袱弗甫抚辅俯釜斧脯腑府腐赴副覆赋复傅付阜父腹负富讣附妇缚咐噶嘎该改概钙盖溉干甘杆柑竿肝赶感秆敢赣冈刚钢缸肛纲岗港杠篙皋高膏羔糕搞镐稿告哥歌搁戈鸽胳疙割革葛格蛤阁隔铬个各给根跟耕更庚羹埂耿梗工攻功恭龚供躬公宫弓巩汞拱贡共钩勾沟苟狗垢构购够辜菇咕箍估沽孤姑鼓古蛊骨谷股故顾固雇刮瓜剐寡挂褂乖拐怪棺关官冠观管馆罐惯灌贯光广逛瑰规圭硅归龟闺轨鬼诡癸桂柜跪贵刽辊滚棍锅郭国果裹过哈骸孩海氦亥害骇酣憨邯韩含涵寒函喊罕翰撼捍旱憾悍焊汗汉夯杭航壕嚎豪毫郝好耗号浩呵喝荷菏核禾和何合盒貉阂河涸赫褐鹤贺嘿黑痕很狠恨哼亨横衡恒轰哄烘虹鸿洪宏弘红喉侯猴吼厚候后呼乎忽瑚壶葫胡蝴狐糊湖弧虎唬护互沪户花哗华猾滑画划化话槐徊怀淮坏欢环桓还缓换患唤痪豢焕涣宦幻荒慌黄磺蝗簧皇凰惶煌晃幌恍谎灰挥辉徽恢蛔回毁悔慧卉惠晦贿秽会烩汇讳诲绘荤昏婚魂浑混豁活伙火获或惑霍货祸击圾基机畸稽积箕肌饥迹激讥鸡姬绩缉吉极棘辑籍集及急疾汲即嫉级挤几脊己蓟技冀季伎祭剂悸济寄寂计记既忌际妓继纪嘉枷夹佳家加荚颊贾甲钾假稼价架驾嫁歼监坚尖笺间煎兼肩艰奸缄茧检柬碱硷拣捡简俭剪减荐槛鉴践贱见键箭件健舰剑饯渐溅涧建僵姜将浆江疆蒋桨奖讲匠酱降蕉椒礁焦胶交郊浇骄娇嚼搅铰矫侥脚狡角饺缴绞剿教酵轿较叫窖揭接皆秸街阶截劫节桔杰捷睫竭洁结解姐戒藉芥界借介疥诫届巾筋斤金今津襟紧锦仅谨进靳晋禁近烬浸尽劲荆兢茎睛晶鲸京惊精粳经井警景颈静境敬镜径痉靖竟竞净炯窘揪究纠玖韭久灸九酒厩救旧臼舅咎就疚鞠拘狙疽居驹菊局咀矩举沮聚拒据巨具距踞锯俱句惧炬剧捐鹃娟倦眷卷绢撅攫抉掘倔爵觉决诀绝均菌钧军君峻俊竣浚郡骏喀咖卡咯开揩楷凯慨刊堪勘坎砍看康慷糠扛抗亢炕考拷烤靠坷苛柯棵磕颗科壳咳可渴克刻客课肯啃垦恳坑吭空恐孔控抠口扣寇枯哭窟苦酷库裤夸垮挎跨胯块筷侩快宽款匡筐狂框矿眶旷况亏盔岿窥葵奎魁傀馈愧溃坤昆捆困括扩廓阔垃拉喇蜡腊辣啦莱来赖蓝婪栏拦篮阑兰澜谰揽览懒缆烂滥琅榔狼廊郎朗浪捞劳牢老佬姥酪烙涝勒乐雷镭蕾磊累儡垒擂肋类泪棱楞冷厘梨犁黎篱狸离漓理李里鲤礼莉荔吏栗丽厉励砾历利傈例俐痢立粒沥隶力璃哩俩联莲连镰廉怜涟帘敛脸链恋炼练粮凉梁粱良两辆量晾亮谅撩聊僚疗燎寥辽潦了撂镣廖料列裂烈劣猎琳林磷霖临邻鳞淋凛赁吝拎玲菱零龄铃伶羚凌灵陵岭领另令溜琉榴硫馏留刘瘤流柳六龙聋咙笼窿隆垄拢陇楼娄搂篓漏陋芦卢颅庐炉掳卤虏鲁麓碌露路赂鹿潞禄录陆戮驴吕铝侣旅履屡缕虑氯律率滤绿峦挛孪滦卵乱掠略抡轮伦仑沦纶论萝螺罗逻锣箩骡裸落洛骆络妈麻玛码蚂马骂嘛吗埋买麦卖迈脉瞒馒蛮满蔓曼慢漫谩芒茫盲氓忙莽猫茅锚毛矛铆卯茂冒帽貌贸么玫枚梅酶霉煤没眉媒镁每美昧寐妹媚门闷们萌蒙檬盟锰猛梦孟眯醚靡糜迷谜弥米秘觅泌蜜密幂棉眠绵冕免勉娩缅面苗描瞄藐秒渺庙妙蔑灭民抿皿敏悯闽明螟鸣铭名命谬摸摹蘑模膜磨摩魔抹末莫墨默沫漠寞陌谋牟某拇牡亩姆母墓暮幕募慕木目睦牧穆拿哪呐钠那娜纳氖乃奶耐奈南男难囊挠脑恼闹淖呢馁内嫩能妮霓倪泥尼拟你匿腻逆溺蔫拈年碾撵捻念娘酿鸟尿捏聂孽啮镊镍涅您柠狞凝宁拧泞牛扭钮纽脓浓农弄奴努怒女暖虐疟挪懦糯诺哦欧鸥殴藕呕偶沤啪趴爬帕怕琶拍排牌徘湃派攀潘盘磐盼畔判叛乓庞旁耪胖抛咆刨炮袍跑泡呸胚培裴赔陪配佩沛喷盆砰抨烹澎彭蓬棚硼篷膨朋鹏捧碰坯砒霹批披劈琵毗啤脾疲皮匹痞僻屁譬篇偏片骗飘漂瓢票撇瞥拼频贫品聘乒坪苹萍平凭瓶评屏坡泼颇婆破魄迫粕剖扑铺仆莆葡菩蒲埔朴圃普浦谱曝瀑期欺栖戚妻七凄漆柒沏其棋奇歧畦崎脐齐旗祈祁骑起岂乞企启契砌器气迄弃汽泣讫掐恰洽牵扦钎铅千迁签仟谦乾黔钱钳前潜遣浅谴堑嵌欠歉枪呛腔羌墙蔷强抢橇锹敲悄桥瞧乔侨巧鞘撬翘峭俏窍切茄且怯窃钦侵亲秦琴勤芹擒禽寝沁青轻氢倾卿清擎晴氰情顷请庆琼穷秋丘邱球求囚酋泅趋区蛆曲躯屈驱渠取娶龋趣去圈颧权醛泉全痊拳犬券劝缺炔瘸却鹊榷确雀裙群然燃冉染瓤壤攘嚷让饶扰绕惹热壬仁人忍韧任认刃妊纫扔仍日戎茸蓉荣融熔溶容绒冗揉柔肉茹蠕儒孺如辱乳汝入褥软阮蕊瑞锐闰润若弱撒洒萨腮鳃塞赛三叁伞散桑嗓丧搔骚扫嫂瑟色涩森僧莎砂杀刹沙纱傻啥煞筛晒珊苫杉山删煽衫闪陕擅赡膳善汕扇缮墒伤商赏晌上尚裳梢捎稍烧芍勺韶少哨邵绍奢赊蛇舌舍赦摄射慑涉社设砷申呻伸身深娠绅神沈审婶甚肾慎渗声生甥牲升绳省盛剩胜圣师失狮施湿诗尸虱十石拾时什食蚀实识史矢使屎驶始式示士世柿事拭誓逝势是嗜噬适仕侍释饰氏市恃室视试收手首守寿授售受瘦兽蔬枢梳殊抒输叔舒淑疏书赎孰熟薯暑曙署蜀黍鼠属术述树束戍竖墅庶数漱恕刷耍摔衰甩帅栓拴霜双爽谁水睡税吮瞬顺舜说硕朔烁斯撕嘶思私司丝死肆寺嗣四伺似饲巳松耸怂颂送宋讼诵搜艘擞嗽苏酥俗素速粟僳塑溯宿诉肃酸蒜算虽隋随绥髓碎岁穗遂隧祟孙损笋蓑梭唆缩琐索锁所塌他它她塔獭挞蹋踏胎苔抬台泰酞太态汰坍摊贪瘫滩坛檀痰潭谭谈坦毯袒碳探叹炭汤塘搪堂棠膛唐糖倘躺淌趟烫掏涛滔绦萄桃逃淘陶讨套特藤腾疼誊梯剔踢锑提题蹄啼体替嚏惕涕剃屉天添填田甜恬舔腆挑条迢眺跳贴铁帖厅听烃汀廷停亭庭挺艇通桐酮瞳同铜彤童桶捅筒统痛偷投头透凸秃突图徒途涂屠土吐兔湍团推颓腿蜕褪退吞屯臀拖托脱鸵陀驮驼椭妥拓唾挖哇蛙洼娃瓦袜歪外豌弯湾玩顽丸烷完碗挽晚皖惋宛婉万腕汪王亡枉网往旺望忘妄威巍微危韦违桅围唯惟为潍维苇萎委伟伪尾纬未蔚味畏胃喂魏位渭谓尉慰卫瘟温蚊文闻纹吻稳紊问嗡翁瓮挝蜗涡窝我斡卧握沃巫呜钨乌污诬屋无芜梧吾吴毋武五捂午舞伍侮坞戊雾晤物勿务悟误昔熙析西硒矽晰嘻吸锡牺稀息希悉膝夕惜熄烯溪汐犀檄袭席习媳喜铣洗系隙戏细瞎虾匣霞辖暇峡侠狭下厦夏吓掀锨先仙鲜纤咸贤衔舷闲涎弦嫌显险现献县腺馅羡宪陷限线相厢镶香箱襄湘乡翔祥详想响享项巷橡像向象萧硝霄削哮嚣销消宵淆晓小孝校肖啸笑效楔些歇蝎鞋协挟携邪斜胁谐写械卸蟹懈泄泻谢屑薪芯锌欣辛新忻心信衅星腥猩惺兴刑型形邢行醒幸杏性姓兄凶胸匈汹雄熊休修羞朽嗅锈秀袖绣墟戌需虚嘘须徐许蓄酗叙旭序畜恤絮婿绪续轩喧宣悬旋玄选癣眩绚靴薛学穴雪血勋熏循旬询寻驯巡殉汛训讯逊迅压押鸦鸭呀丫芽牙蚜崖衙涯雅哑亚讶焉咽阉烟淹盐严研蜒岩延言颜阎炎沿奄掩眼衍演艳堰燕厌砚雁唁彦焰宴谚验殃央鸯秧杨扬佯疡羊洋阳氧仰痒养样漾邀腰妖瑶摇尧遥窑谣姚咬舀药要耀椰噎耶爷野冶也页掖业叶曳腋夜液一壹医揖铱依伊衣颐夷遗移仪胰疑沂宜姨彝椅蚁倚已乙矣以艺抑易邑屹亿役臆逸肄疫亦裔意毅忆义益溢诣议谊译异翼翌绎茵荫因殷音阴姻吟银淫寅饮尹引隐印英樱婴鹰应缨莹萤营荧蝇迎赢盈影颖硬映哟拥佣臃痈庸雍踊蛹咏泳涌永恿勇用幽优悠忧尤由邮铀犹油游酉有友右佑釉诱又幼迂淤于盂榆虞愚舆余俞逾鱼愉渝渔隅予娱雨与屿禹宇语羽玉域芋郁吁遇喻峪御愈欲狱育誉浴寓裕预豫驭鸳渊冤元垣袁原援辕园员圆猿源缘远苑愿怨院曰约越跃钥岳粤月悦阅耘云郧匀陨允运蕴酝晕韵孕匝砸杂栽哉灾宰载再在咱攒暂赞赃脏葬遭糟凿藻枣早澡蚤躁噪造皂灶燥责择则泽贼怎增憎曾赠扎喳渣札轧铡闸眨栅榨咋乍炸诈摘斋宅窄债寨瞻毡詹粘沾盏斩辗崭展蘸栈占战站湛绽樟章彰漳张掌涨杖丈帐账仗胀瘴障招昭找沼赵照罩兆肇召遮折哲蛰辙者锗蔗这浙珍斟真甄砧臻贞针侦枕疹诊震振镇阵蒸挣睁征狰争怔整拯正政帧症郑证芝枝支吱蜘知肢脂汁之织职直植殖执值侄址指止趾只旨纸志挚掷至致置帜峙制智秩稚质炙痔滞治窒中盅忠钟衷终种肿重仲众舟周州洲诌粥轴肘帚咒皱宙昼骤珠株蛛朱猪诸诛逐竹烛煮拄瞩嘱主著柱助蛀贮铸筑住注祝驻抓爪拽专砖转撰赚篆桩庄装妆撞壮状椎锥追赘坠缀谆准捉拙卓桌琢茁酌啄着灼浊兹咨资姿滋淄孜紫仔籽滓子自渍字鬃棕踪宗综总纵邹走奏揍租足卒族祖诅阻组钻纂嘴醉最罪尊遵昨左佐柞做作坐座";
const PY_INITIALS = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddeeeeeeeeeeeeeeeeeeeeeefffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnooooooooppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz";
let PY_MAP = null;

/** 取字符串的拼音首字母；非汉字保留字母数字 */
function pyInitials(text) {
  if (!PY_MAP) {
    PY_MAP = new Map();
    for (let i = 0; i < PY_CHARS.length; i += 1) PY_MAP.set(PY_CHARS[i], PY_INITIALS[i]);
  }
  let out = "";
  for (const ch of String(text)) {
    const hit = PY_MAP.get(ch);
    if (hit) out += hit;
    else if (/[a-z0-9]/i.test(ch)) out += ch.toLowerCase();
  }
  return out;
}
const DEFAULT_CARDS = ["hero", "quick", "recent", "sites", "stats", "tasks"].join("\n");

/* 最近修改默认排除：目录写目录名，文件名写文件名 */
const DEFAULT_EXCLUDES = ["40 附件", "90 模板", "交接.md", "首页"].join("\n");

/* 统计/任务扫描结果缓存 30 秒；库一改动就作废 */
const CACHE_MS = 30000;

const DEFAULT_SETTINGS = {
  openOnStartup: false,
  searchContent: false,
  quickLinksText: DEFAULT_QUICK_LINKS,
  sitesText: DEFAULT_SITES,
  cardsText: DEFAULT_CARDS,
  recentExcludes: DEFAULT_EXCLUDES,
  taskInbox: "任务.md",
};

/* ——— 解析配置 ——— */

/* 卡片顺序：每行一个 id，未知 id 忽略，注释行跳过 */
const CARD_IDS = ["hero", "quick", "recent", "sites", "stats", "tasks"];

function parseCards(text) {
  const ids = [];
  for (const raw of String(text || "").split(/\r?\n/)) {
    const id = raw.trim().toLowerCase();
    if (!id || id.startsWith("#")) continue;
    if (CARD_IDS.includes(id) && !ids.includes(id)) ids.push(id);
  }
  return ids.length ? ids : CARD_IDS.slice();
}

function parseQuickLinks(text) {
  const out = [];
  for (const raw of String(text || "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const parts = line.split("|").map((s) => s.trim());
    if (parts.length < 3) continue;
    const [icon, label, target] = parts;
    if (!label || !target) continue;
    const isCommand = target.startsWith("command:");
    out.push({
      icon: icon || "file",
      label,
      type: isCommand ? "command" : "path",
      value: isCommand ? target.slice("command:".length) : target,
    });
  }
  return out;
}

function parseSites(text) {
  const groups = new Map();
  for (const raw of String(text || "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const parts = line.split("|").map((s) => s.trim());
    if (parts.length < 3) continue;
    const [group, label, url] = parts;
    if (!label || !url) continue;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push({ label, url });
  }
  return [...groups.entries()].map(([group, items]) => ({ group, items }));
}

/* 最近修改的排除项：写目录名（如 40 附件）就整目录排除，写文件名（如 交接.md）就排除那篇 */
function parseExcludes(text) {
  const out = [];
  for (const raw of String(text || "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    out.push(line.replace(/\/+$/, ""));
  }
  return out;
}

/* 把标题里命中的那一段包成 <strong> */
function hiliteTitle(el, text, needle) {
  const idx = needle ? text.toLowerCase().indexOf(String(needle).toLowerCase()) : -1;
  if (idx < 0) {
    el.setText(text);
    return;
  }
  el.appendText(text.slice(0, idx));
  el.createEl("strong", { text: text.slice(idx, idx + needle.length) });
  el.appendText(text.slice(idx + needle.length));
}

/* ——— 工具函数 ——— */

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "夜深了";
  if (h < 9) return "早上好";
  if (h < 12) return "上午好";
  if (h < 14) return "中午好";
  if (h < 18) return "下午好";
  if (h < 23) return "晚上好";
  return "夜深了";
}

function pad2(n) {
  return n < 10 ? "0" + n : String(n);
}

function todayLabel() {
  const d = new Date();
  const week = ["日", "一", "二", "三", "四", "五", "六"][d.getDay()];
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} 周${week}`;
}

function clockLabel() {
  const d = new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function stripMd(text) {
  return text
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .replace(/#[^\s#]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function relativeTime(ts) {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1) return "刚刚";
  if (min < 60) return min + " 分钟前";
  const hour = Math.floor(min / 60);
  if (hour < 24) return hour + " 小时前";
  const day = Math.floor(hour / 24);
  if (day < 30) return day + " 天前";
  return Math.floor(day / 30) + " 个月前";
}

const TASK_LINE_RE = /^[ \t]*(?:[-*+]|\d+\.)[ \t]+\[([ xX/-])\][ \t]+(.+)$/;

/* ——— 视图 ——— */

class DashboardView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }

  getViewType() {
    return VIEW_TYPE;
  }

  getDisplayText() {
    return "工作台";
  }

  getIcon() {
    return "layout-dashboard";
  }

  onClose() {
    this.selectedTask = null;
  }

  /* 命令面板用：把当前选中的任务挪到指定状态 */
  async moveSelected(mark) {
    const item = this.selectedTask;
    if (!item) {
      new Notice("先在任务看板上点一条任务选中它，再执行这条命令");
      return false;
    }
    const ok = await this.setTaskMark(item, mark);
    return !!ok;
  }

  async onOpen() {
    /* Mod+K 聚焦搜索框：View 没有自带 scope，自建一个挂在 app 的 scope 下 */
    try {
      this.scope = new Scope(this.app.scope);
      this.scope.register(["Mod"], "k", (evt) => {
        const input = this.contentEl.querySelector(".dsh-search-input");
        if (!input) return true;
        evt.preventDefault();
        input.focus();
        input.select();
        return false;
      });
    } catch (e) {
      console.warn("[dsh-dashboard] Mod+K 注册失败，退化为按钮入口", e);
    }
    await this.render();
  }

  async render() {
    const root = this.contentEl;
    root.empty();
    root.addClass("dsh-dash");
    this.quickFooter = null;
    this._taskCounts = null;
    this.recentList = null;
    this.recentBadge = null;
    this.tasksPanel = null;

    try {
      const grid = root.createDiv({ cls: "dsh-grid" });
      const order = parseCards(this.plugin.settings.cardsText);
      const jobs = [];

      for (const id of order) {
        if (id === "hero") this.renderHero(grid);
        else if (id === "quick") this.renderQuick(grid);
        else if (id === "recent") jobs.push(this.renderRecent(grid));
        else if (id === "sites") this.renderSites(grid);
        else if (id === "stats") jobs.push(this.renderStats(grid));
        else if (id === "tasks") jobs.push(this.renderTasks(grid));
      }

      await Promise.all(jobs);

      /* 今日条：等任务扫描完再填；没扫到（任务卡被隐藏）就显示「当前没有任务」 */
      if (this.quickFooter) {
        const c = this._taskCounts;
        this.renderFooter(this.quickFooter, c ? c.done : 0, c ? c.total : 0);
      }
    } catch (e) {
      console.error("[dsh-dashboard] 渲染失败", e);
      root.empty();
      root.addClass("dsh-dash");
      const box = root.createDiv({ cls: "dsh-error" });
      box.createDiv({ cls: "dsh-error-title", text: "工作台渲染出错" });
      box.createDiv({ cls: "dsh-error-msg", text: String((e && e.message) || e) });
      const btn = box.createEl("button", { cls: "mod-cta", text: "重试" });
      btn.addEventListener("click", () => this.render());
    }
  }

  renderHero(grid) {
    const card = grid.createDiv({ cls: "dsh-card dsh-hero" });
    const left = card.createDiv({ cls: "dsh-hero-left" });
    left.createDiv({ cls: "dsh-hero-greet", text: greeting() });

    const files = this.app.vault.getMarkdownFiles();
    const tags = Object.keys(this.app.metadataCache.getTags()).length;
    const meta = left.createDiv({ cls: "dsh-hero-meta" });
    meta.createSpan({ text: `${files.length} 篇笔记` });
    meta.createSpan({ cls: "dsh-dot", text: "·" });
    meta.createSpan({ text: `${tags} 个标签` });

    const right = card.createDiv({ cls: "dsh-hero-right" });
    right.createDiv({ cls: "dsh-hero-clock", text: clockLabel() });
    right.createDiv({ cls: "dsh-hero-date", text: todayLabel() });
  }

  renderQuick(grid) {
    const links = parseQuickLinks(this.plugin.settings.quickLinksText);
    const card = grid.createDiv({ cls: "dsh-card" });
    card.setAttr("data-w", "6");
    this.cardHead(card, "快捷入口", `${links.length} 个`, "rabbit");

    /* 搜索 + 磁贴统一放进一个内嵌容器 */
    const panel = card.createDiv({ cls: "dsh-panel" });

    /* 顶部搜索：边打边筛库内笔记 */
    const searchRow = panel.createDiv({ cls: "dsh-search-row" });
    const search = searchRow.createDiv({ cls: "dsh-search" });
    const input = search.createEl("input", {
      cls: "dsh-search-input",
      attr: { type: "search", placeholder: "搜索笔记，回车看全部…", spellcheck: "false" },
    });

    /* 搜正文开关 */
    const toggle = searchRow.createEl("button", {
      cls: "dsh-search-toggle",
      text: "正文",
      attr: { type: "button", "aria-pressed": String(!!this.plugin.settings.searchContent) },
    });
    if (this.plugin.settings.searchContent) toggle.addClass("is-on");
    toggle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      const next = !this.plugin.settings.searchContent;
      this.plugin.settings.searchContent = next;
      toggle.toggleClass("is-on", next);
      toggle.setAttr("aria-pressed", String(next));
      this.plugin.saveSettings();
      if (input.value.trim()) run();
      input.focus();
    });

    const results = search.createDiv({ cls: "dsh-search-results" });
    results.hide();

    let hits = [];
    let active = -1;
    let token = 0;

    const paint = () => {
      results.empty();
      if (!hits.length) {
        results.hide();
        return;
      }
      results.show();
      const q = input.value.trim();
      const needle = q.replace(/^[#>]/, "").trim().toLowerCase();
      hits.forEach((hit, i) => {
        const row = results.createDiv({ cls: "dsh-search-item" });
        if (i === active) row.addClass("is-active");
        const iconEl = row.createDiv({ cls: "dsh-search-icon" });
        setIcon(iconEl, hit.command ? "terminal" : hit.file ? "file-text" : "hash");
        const body = row.createDiv({ cls: "dsh-search-body" });

        if (hit.command) {
          body.createDiv({ cls: "dsh-search-title", text: hit.command.name });
          body.createDiv({ cls: "dsh-search-path", text: hit.command.id });
        } else {
          const titleEl = body.createDiv({ cls: "dsh-search-title" });
          hiliteTitle(titleEl, hit.file.basename, needle);
          const dir = hit.file.parent ? hit.file.parent.path : "";
          const sub = hit.snippet || (dir && dir !== "/" ? dir : "");
          if (sub) body.createDiv({ cls: "dsh-search-path", text: sub });
        }

        row.addEventListener("mousedown", (e) => {
          e.preventDefault();
          this.activateHit(hit);
        });
      });
    };

    const run = async () => {
      const q = input.value.trim();
      const my = ++token;
      active = -1;

      /* #标签：按标签筛 */
      if (q.startsWith("#")) {
        hits = this.searchTags(q.slice(1).trim()).map((h) => ({ file: h.file, snippet: h.tags }));
        paint();
        return;
      }

      /* >命令：走命令面板 */
      if (q.startsWith(">")) {
        hits = this.searchCommands(q.slice(1).trim()).map((command) => ({ command }));
        paint();
        return;
      }

      hits = q ? this.searchFiles(q).map((file) => ({ file })) : [];
      paint();
      if (!q || !this.plugin.settings.searchContent) return;

      const extra = await this.searchContent(q, hits.map((h) => h.file), 8 - hits.length);
      if (my !== token || input.value.trim() !== q) return; /* 结果过期 */
      if (extra.length) {
        hits = hits.concat(extra);
        paint();
      }
    };

    let timer = null;
    input.addEventListener("input", () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(run, 80);
    });

    input.addEventListener("keydown", (evt) => {
      const q = input.value.trim();
      if (evt.key === "ArrowDown" && hits.length) {
        evt.preventDefault();
        active = (active + 1) % hits.length;
        paint();
      } else if (evt.key === "ArrowUp" && hits.length) {
        evt.preventDefault();
        active = (active - 1 + hits.length) % hits.length;
        paint();
      } else if (evt.key === "Enter") {
        evt.preventDefault();
        if (!q) return;
        const hit = active >= 0 ? hits[active] : q.startsWith(">") ? hits[0] : null;
        if (hit) this.activateHit(hit);
        else if (!q.startsWith(">") && !q.startsWith("#")) this.openSearch(q);
      } else if (evt.key === "Escape") {
        hits = [];
        active = -1;
        input.value = "";
        paint();
      }
    });

    input.addEventListener("blur", () => {
      window.setTimeout(() => {
        if (document.activeElement && document.activeElement.closest && document.activeElement.closest(".dsh-search-toggle")) return;
        hits = [];
        active = -1;
        paint();
      }, 120);
    });

    const wrap = panel.createDiv({ cls: "dsh-tiles" });
    for (const item of links) {
      const tile = wrap.createDiv({ cls: "dsh-tile" });
      const iconEl = tile.createDiv({ cls: "dsh-tile-icon" });
      setIcon(iconEl, item.icon || "file");
      tile.createDiv({ cls: "dsh-tile-label", text: item.label });

      if (item.type === "command") {
        tile.addClass("is-action");
        tile.setAttr("aria-label", "执行命令 " + item.value);
        tile.addEventListener("click", () => {
          const ok = this.app.commands.executeCommandById(item.value);
          if (!ok) console.warn("[dsh-dashboard] 命令不存在:", item.value);
        });
      } else {
        tile.addEventListener("click", () => {
          const file = this.app.vault.getAbstractFileByPath(item.value);
          if (!file) return;
          if (file.children) {
            /* 目录点开它自己的同名索引页（本库约定） */
            const index = this.app.vault.getAbstractFileByPath(
              `${item.value}/${item.value}.md`
            );
            if (index) this.app.workspace.getLeaf(false).openFile(index);
            return;
          }
          this.app.workspace.getLeaf(false).openFile(file);
        });
      }
    }

    /* 底部今日条：任务扫完后填数 */
    this.quickFooter = card.createDiv({ cls: "dsh-quick-footer" });
    this.renderFooterSkeleton(this.quickFooter);
  }

  /* 按文件名/路径粗筛，返回前 8 条 */
  searchFiles(query) {
    const needle = query.toLowerCase();
    if (!needle) return [];
    /* 纯字母查询时，额外按拼音首字母匹配（「fy」→ 翻译） */
    const byInitial = /^[a-z]+$/.test(needle);
    const hits = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      const name = file.basename.toLowerCase();
      const path = file.path.toLowerCase();
      let score = -1;
      if (name === needle) score = 100;
      else if (name.startsWith(needle)) score = 80;
      else if (name.includes(needle)) score = 60;
      else if (path.includes(needle)) score = 30;
      else if (byInitial) {
        const initials = pyInitials(file.basename);
        if (initials.startsWith(needle)) score = 50;
        else if (initials.includes(needle)) score = 20;
      }
      if (score >= 0) hits.push({ file, score });
    }
    hits.sort((a, b) => b.score - a.score || a.file.basename.length - b.file.basename.length);
    return hits.slice(0, 8).map((h) => h.file);
  }

  /* 正文匹配：只读缓存，跳过已命中与大文件，给出首处上下文 */
  async searchContent(query, exclude, limit) {
    if (limit <= 0) return [];
    const needle = query.toLowerCase();
    const skip = new Set((exclude || []).map((f) => f.path));
    const out = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (out.length >= limit) break;
      if (skip.has(file.path) || file.stat.size > 200 * 1024) continue;
      let text = "";
      try {
        text = await this.app.vault.cachedRead(file);
      } catch (e) {
        continue;
      }
      const at = text.toLowerCase().indexOf(needle);
      if (at < 0) continue;
      const head = text.lastIndexOf("\n", at - 1) + 1;
      let tail = text.indexOf("\n", at + needle.length);
      if (tail < 0) tail = text.length;
      let line = text.slice(head, tail).trim();
      if (line.length > 60) line = line.slice(0, 60) + "…";
      out.push({ file, snippet: line || "正文命中" });
    }
    return out;
  }

  /* 点/回车命中：命令就执行，笔记就打开 */
  activateHit(hit) {
    if (hit.command) {
      const ok = this.app.commands.executeCommandById(hit.command.id);
      if (!ok) console.warn("[dsh-dashboard] 命令不存在:", hit.command.id);
      return;
    }
    this.openFile(hit.file);
  }

  /* #标签：按标签筛笔记（含 frontmatter tags） */
  searchTags(query) {
    const needle = String(query || "").toLowerCase();
    const out = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      const cache = this.app.metadataCache.getFileCache(file);
      if (!cache) continue;
      const tags = [];
      const push = (t) => {
        const s = String(t || "").replace(/^#/, "").toLowerCase();
        if (s && tags.indexOf(s) < 0) tags.push(s);
      };
      if (cache.tags) cache.tags.forEach((t) => push(t.tag));
      const fm = cache.frontmatter && cache.frontmatter.tags;
      if (fm) (Array.isArray(fm) ? fm : String(fm).split(/[,\s]+/)).forEach(push);
      const matched = needle ? tags.filter((t) => t.includes(needle)) : tags;
      if (matched.length) {
        out.push({ file, tags: matched.slice(0, 3).map((t) => "#" + t).join(" ") });
      }
    }
    out.sort((a, b) => a.file.basename.localeCompare(b.file.basename, "zh"));
    return out.slice(0, 8);
  }

  /* >命令：搜命令面板里的命令 */
  searchCommands(query) {
    const needle = String(query || "").toLowerCase();
    const all = this.app.commands.commands || {};
    const out = [];
    for (const id of Object.keys(all)) {
      const cmd = all[id] || {};
      const name = String(cmd.name || id);
      if (!needle || name.toLowerCase().includes(needle) || id.toLowerCase().includes(needle)) {
        out.push({ id, name });
      }
    }
    out.sort((a, b) => {
      const sa = needle && a.name.toLowerCase().startsWith(needle) ? 0 : 1;
      const sb = needle && b.name.toLowerCase().startsWith(needle) ? 0 : 1;
      return sa - sb || a.name.length - b.name.length;
    });
    return out.slice(0, 8);
  }

  openFile(file) {
    if (!file) return;
    this.app.workspace.getLeaf(false).openFile(file);
  }

  /* 打开带关键词的全局搜索（新标签页） */
  async openSearch(query) {
    try {
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.setViewState({ type: "search", state: { query } });
      this.app.workspace.revealLeaf(leaf);
    } catch (e) {
      console.warn("[dsh-dashboard] 搜索视图打开失败:", e);
    }
  }

  /* 今日条骨架（任务扫描完成前） */
  renderFooterSkeleton(el) {
    el.empty();
    const today = el.createDiv({ cls: "dsh-today" });
    const head = today.createDiv({ cls: "dsh-today-head" });
    head.createSpan({ cls: "dsh-today-label", text: "今日" });
    head.createSpan({ cls: "dsh-today-num", text: "统计中…" });
    today.createDiv({ cls: "dsh-progress" }).createDiv({ cls: "dsh-progress-bar" });

    const heat = el.createDiv({ cls: "dsh-heat" });
    heat.createDiv({ cls: "dsh-heat-label", text: "近 7 天" });
    const cells = heat.createDiv({ cls: "dsh-heat-cells" });
    for (let i = 0; i < 7; i++) cells.createDiv({ cls: "dsh-heat-cell" });
  }

  /* 今日条填数 */
  renderFooter(el, done, total) {
    el.empty();
    const today = el.createDiv({ cls: "dsh-today" });
    const head = today.createDiv({ cls: "dsh-today-head" });
    head.createSpan({ cls: "dsh-today-label", text: "今日" });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    head.createSpan({
      cls: "dsh-today-num",
      text: total > 0 ? `完成 ${done} / ${total} · ${pct}%` : "当前没有任务",
    });
    const bar = today.createDiv({ cls: "dsh-progress" }).createDiv({ cls: "dsh-progress-bar" });
    bar.style.width = pct + "%";

    /* 近 7 天：按每天修改的笔记数着色 */
    const files = this.app.vault.getMarkdownFiles();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      days.push(d);
    }
    const counts = days.map((d) => {
      const start = d.getTime();
      const end = start + 86400000;
      return files.filter((f) => {
        const m = f.stat?.mtime || 0;
        return m >= start && m < end;
      }).length;
    });
    const max = Math.max(1, ...counts);

    const heat = el.createDiv({ cls: "dsh-heat" });
    heat.createDiv({ cls: "dsh-heat-label", text: "近 7 天" });
    const cells = heat.createDiv({ cls: "dsh-heat-cells" });
    days.forEach((d, i) => {
      const cell = cells.createDiv({ cls: "dsh-heat-cell" });
      const ratio = counts[i] / max;
      if (counts[i] > 0) cell.addClass("is-on");
      cell.style.opacity = counts[i] === 0 ? "0.18" : String(0.35 + ratio * 0.65);
      cell.setAttr("title", `${d.getMonth() + 1}-${d.getDate()} · ${counts[i]} 篇`);
    });
  }

  renderSites(grid) {
    const groups = parseSites(this.plugin.settings.sitesText);
    const total = groups.reduce((n, g) => n + g.items.length, 0);

    const card = grid.createDiv({ cls: "dsh-card" });
    card.setAttr("data-w", "6");
    this.cardHead(card, "常用网站", `${total} 个`, "globe");

    const panel = card.createDiv({ cls: "dsh-panel dsh-panel-flush" });
    for (const group of groups) {
      const row = panel.createDiv({ cls: "dsh-site-row" });
      row.createDiv({ cls: "dsh-site-group", text: group.group });
      const chips = row.createDiv({ cls: "dsh-chips" });
      for (const site of group.items) {
        const a = chips.createEl("a", { cls: "dsh-chip", text: site.label, href: site.url });
        a.setAttr("target", "_blank");
        a.setAttr("rel", "noopener");
      }
    }
  }

  /* 最近修改：取出要显示的 8 篇（排除规则 + 按 mtime 倒序） */
  recentFiles() {
    const excludes = parseExcludes(this.plugin.settings.recentExcludes);
    const excluded = (f) =>
      excludes.some((ex) => {
        /* 带点的当文件名，其余当目录名；文件名要连 .md 一起比 */
        if (ex.indexOf(".") >= 0) return f.path === ex || f.path.endsWith("/" + ex);
        return f.path === ex || f.path.startsWith(ex + "/") || f.basename === ex;
      });

    return this.app.vault
      .getMarkdownFiles()
      .filter((f) => !excluded(f))
      .sort((a, b) => (b.stat?.mtime || 0) - (a.stat?.mtime || 0))
      .slice(0, 8);
  }

  /* 把列表填满：有新的进来，最旧的自然被挤出，永远只有 8 行 */
  fillRecent(list) {
    list.empty();
    const files = this.recentFiles();
    if (!files.length) {
      list.createDiv({ cls: "dsh-empty", text: "还没有笔记" });
      return files;
    }
    for (const f of files) {
      const row = list.createDiv({ cls: "dsh-row" });
      row.createDiv({ cls: "dsh-row-name", text: f.basename });
      row.createDiv({ cls: "dsh-row-time", text: relativeTime(f.stat?.mtime || Date.now()) });
      row.setAttr("aria-label", f.path);
      row.addEventListener("click", () => this.app.workspace.getLeaf(false).openFile(f));
    }
    return files;
  }

  async renderRecent(grid) {
    const card = grid.createDiv({ cls: "dsh-card" });
    card.setAttr("data-w", "6");
    this.recentBadge = this.cardHead(card, "最近修改", "0 篇", "history");

    const list = card.createDiv({ cls: "dsh-list dsh-panel dsh-panel-flush" });
    this.recentList = list;
    this.refreshRecent();
  }

  /* 库里有增删改时被调用：只重画这一块，不动其它卡 */
  refreshRecent() {
    const list = this.recentList;
    if (!list || !list.isConnected) return;
    const files = this.fillRecent(list);
    if (this.recentBadge) this.recentBadge.setText(`${files.length} 篇`);
  }

  async renderTasks(grid) {
    const card = grid.createDiv({ cls: "dsh-card" });
    card.setAttr("data-w", "12");
    this.cardHead(card, "任务看板", "全库扫描", "list-todo");

    /* 卡片头右侧的「新增待办」按钮 */
    const head = card.querySelector(".dsh-card-head");
    if (head) {
      const addBtn = head.createDiv({ cls: "dsh-head-act" });
      setIcon(addBtn, "plus");
      addBtn.setAttr("aria-label", "新增待办");
      addBtn.setAttr("title", "新增待办");
      addBtn.addEventListener("click", (evt) => {
        evt.stopPropagation();
        if (!this.tasksPanel) return;
        /* 再点一次就收回输入行（原来是只能 Esc） */
        if (this._addOpen) this.closeAddRow(this.tasksPanel);
        else this.showAddRow(this.tasksPanel);
      });
    }

    const panel = card.createDiv({ cls: "dsh-panel dsh-panel-board" });
    this.tasksPanel = panel;
    await this.fillBoard(panel);
  }

  /* 看板顶部拉一条输入行：回车落盘，Esc 或再点一次 ＋ 收起；右侧可以给这条待办挂一个笔记链接 */
  showAddRow(panel) {
    this._addOpen = true;
    const addBtn = panel.parentElement?.querySelector(".dsh-head-act");
    if (addBtn) addBtn.classList.add("is-active");
    const exist = panel.querySelector(".dsh-add-input");
    if (exist) {
      exist.focus();
      return;
    }
    const row = panel.createDiv({ cls: "dsh-add-row" });
    const input = row.createEl("input", {
      cls: "dsh-add-input",
      type: "text",
      placeholder: `加一条待办，回车保存到 ${this.plugin.settings.taskInbox || "任务.md"}，Esc 取消`,
    });

    const linkBtn = row.createDiv({ cls: "dsh-add-link" });
    const renderLinkBtn = () => {
      linkBtn.empty();
      if (this._addLink) {
        linkBtn.addClass("is-set");
        linkBtn.setAttr("title", `已链接 ${this._addLink}，点 × 取消`);
        linkBtn.createSpan({ cls: "dsh-add-link-name", text: `[[${this._addLink}]]` });
        const x = linkBtn.createSpan({ cls: "dsh-add-link-x", text: "×" });
        x.addEventListener("click", (evt) => {
          evt.stopPropagation();
          this._addLink = "";
          renderLinkBtn();
        });
      } else {
        linkBtn.removeClass("is-set");
        linkBtn.setAttr("title", "给这条待办挂一个笔记链接");
        const ic = linkBtn.createSpan({ cls: "dsh-add-link-ic" });
        setIcon(ic, "link");
        linkBtn.createSpan({ text: "链接笔记" });
      }
    };
    renderLinkBtn();

    panel.insertBefore(row, panel.firstChild);
    input.focus();

    linkBtn.addEventListener("click", (evt) => {
      evt.stopPropagation();
      this.toggleLinkPicker(row, renderLinkBtn, input);
    });

    /* 输入框里直接打 `[[` 也能就地选笔记：下拉提示，↑↓ 选择、回车确认 */
    const suggest = { box: null, list: [], active: 0, idx: -1, pos: -1 };

    const closeSuggest = () => {
      if (suggest.box) {
        suggest.box.remove();
        suggest.box = null;
      }
      suggest.list = [];
      suggest.idx = -1;
    };

    const drawSuggest = () => {
      if (!suggest.box) {
        suggest.box = row.createDiv({ cls: "dsh-add-suggest" });
        const rr = row.getBoundingClientRect();
        if (window.innerHeight - rr.bottom < 260) {
          suggest.box.style.top = "auto";
          suggest.box.style.bottom = "calc(100% + 4px)";
        }
      }
      suggest.box.empty();
      suggest.list.forEach((f, i) => {
        const item = suggest.box.createDiv({
          cls: "dsh-suggest-item" + (i === suggest.active ? " is-active" : ""),
        });
        item.createSpan({ cls: "dsh-suggest-name", text: f.basename });
        item.addEventListener("mousedown", (evt) => {
          evt.preventDefault();
          evt.stopPropagation();
          applySuggest(i);
        });
      });
    };

    const applySuggest = (i) => {
      const f = suggest.list[i];
      if (!f) return;
      const value = input.value;
      input.value = `${value.slice(0, suggest.idx)}[[${f.basename}]]${value.slice(suggest.pos)}`;
      const caret = suggest.idx + f.basename.length + 4;
      closeSuggest();
      input.focus();
      input.setSelectionRange(caret, caret);
    };

    const updateSuggest = () => {
      const pos = input.selectionStart || 0;
      const before = input.value.slice(0, pos);
      const idx = before.lastIndexOf("[[");
      if (idx < 0) return closeSuggest();
      const query = before.slice(idx + 2);
      if (query.includes("]]") || query.includes("[")) return closeSuggest();
      const keyword = query.toLowerCase();
      const list = this.app.vault
        .getMarkdownFiles()
        .filter((f) => f.basename.toLowerCase().includes(keyword))
        .sort((a, b) => (b.stat?.mtime || 0) - (a.stat?.mtime || 0))
        .slice(0, 8);
      if (!list.length) return closeSuggest();
      suggest.list = list;
      suggest.active = 0;
      suggest.idx = idx;
      suggest.pos = pos;
      drawSuggest();
    };

    input.addEventListener("input", updateSuggest);
    input.addEventListener("click", updateSuggest);

    input.addEventListener("keydown", async (evt) => {
      /* 提示开着时，方向键和回车归提示框用，不提交 */
      if (suggest.list.length) {
        if (evt.key === "ArrowDown" || evt.key === "ArrowUp") {
          evt.preventDefault();
          const step = evt.key === "ArrowDown" ? 1 : -1;
          suggest.active = (suggest.active + step + suggest.list.length) % suggest.list.length;
          drawSuggest();
          return;
        }
        if (evt.key === "Enter") {
          evt.preventDefault();
          applySuggest(suggest.active);
          return;
        }
        if (evt.key === "Escape") {
          evt.preventDefault();
          closeSuggest();
          return;
        }
      }
      if (evt.key === "Escape") {
        evt.preventDefault();
        const pop = row.querySelector(".dsh-link-pop");
        if (pop) {
          pop.remove();
          return;
        }
        this.closeAddRow(row.parentElement);
        return;
      }
      if (evt.key !== "Enter") return;
      evt.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      await this.addTask(text);
      /* 落盘会触发整块重画；这里主动重画一次，让输入行立刻回到焦点上继续录入 */
      if (panel.isConnected) {
        await this.fillBoard(panel);
        const next = panel.querySelector(".dsh-add-input");
        if (next) next.focus();
      }
    });
  }

  /* 收起输入行：＋ 再点一次、Esc 都走这里，顺便清掉没落盘的链接 */
  closeAddRow(panel) {
    this._addOpen = false;
    this._addLink = "";
    const row = panel?.querySelector(".dsh-add-row");
    if (row) row.remove();
    const addBtn = panel?.parentElement?.querySelector(".dsh-head-act");
    if (addBtn) addBtn.classList.remove("is-active");
  }

  /* 输入行右侧的笔记选择：弹出一个小列表，点一条就挂上链接 */
  toggleLinkPicker(row, renderLinkBtn, input) {
    const exist = row.querySelector(".dsh-link-pop");
    if (exist) {
      exist.remove();
      return;
    }
    const pop = row.createDiv({ cls: "dsh-link-pop" });
    /* 输入行贴着页面底部时，向下开会掉到视口外——空间不够就翻到上方 */
    const rowRect = row.getBoundingClientRect();
    if (window.innerHeight - rowRect.bottom < 300) {
      pop.style.top = "auto";
      pop.style.bottom = "calc(100% + 4px)";
    }
    const filter = pop.createEl("input", {
      cls: "dsh-link-filter",
      type: "text",
      placeholder: "筛选笔记…",
    });
    const list = pop.createDiv({ cls: "dsh-link-list" });

    const onDoc = (evt) => {
      if (!row.contains(evt.target)) close();
    };
    const close = () => {
      pop.remove();
      document.removeEventListener("mousedown", onDoc, true);
    };

    const draw = (query) => {
      list.empty();
      const keyword = query.toLowerCase();
      const files = this.app.vault
        .getMarkdownFiles()
        .filter((f) => !keyword || f.basename.toLowerCase().includes(keyword))
        .sort((a, b) => (b.stat?.mtime || 0) - (a.stat?.mtime || 0))
        .slice(0, 40);
      if (!files.length) {
        list.createDiv({ cls: "dsh-link-empty", text: "没有匹配的笔记" });
        return;
      }
      for (const f of files) {
        const item = list.createDiv({ cls: "dsh-link-item" });
        item.createSpan({ cls: "dsh-link-item-name", text: f.basename });
        if (f.parent && f.parent.path !== "/") {
          item.createSpan({ cls: "dsh-link-item-path", text: f.parent.path });
        }
        item.addEventListener("mousedown", (evt) => {
          evt.preventDefault();
          evt.stopPropagation();
          this._addLink = f.basename;
          close();
          renderLinkBtn();
          input.focus();
        });
      }
    };

    draw("");
    filter.addEventListener("input", () => draw(filter.value.trim()));
    filter.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape") {
        evt.stopPropagation();
        close();
        input.focus();
      }
    });
    document.addEventListener("mousedown", onDoc, true);
    setTimeout(() => filter.focus(), 0);
  }

  /* 把一条待办追加到配置的收件文件末尾；挂了链接就写成 `- [ ] [[笔记]] 文本` */
  async addTask(text) {
    const path = String(this.plugin.settings.taskInbox || "任务.md").trim() || "任务.md";
    const link = (this._addLink || "").trim();
    /* 文字里已经手打了 [[笔记]] 开头，就不再重复加前缀 */
    const line = /^\[\[[^\]]+\]\]/.test(text) ? text : link ? `[[${link}]] ${text}` : text;
    let file = this.app.vault.getAbstractFileByPath(path);
    if (!file) {
      const slash = path.lastIndexOf("/");
      if (slash > 0) await this.app.vault.createFolder(path.slice(0, slash)).catch(() => {});
      file = await this.app.vault.create(path, "");
    }
    await this.app.vault.process(file, (data) => {
      const body = data.replace(/\s*$/, "");
      return `${body}${body ? "\n" : ""}- [ ] ${line}\n`;
    });
    this.plugin.invalidateCache();
    new Notice(link ? `已加入待办并链接 [[${link}]]` : `已加入待办：${text.slice(0, 24)}`);
    this._addLink = "";
  }

  /* 只重建任务看板这一块：任务状态一变就调它，不动页面其它卡 */
  async fillBoard(panel) {
    panel.empty();
    const board = panel.createDiv({ cls: "dsh-board" });

    const main = board.createDiv({ cls: "dsh-col" });
    const mainHead = main.createDiv({ cls: "dsh-col-head" });
    mainHead.createSpan({ text: "待办" });
    const mainCount = mainHead.createSpan({ cls: "dsh-col-count", text: "0" });
    const mainList = main.createDiv({ cls: "dsh-tasks" });

    const side = board.createDiv({ cls: "dsh-col dsh-col-side" });
    /* 进行中、已完成各成一块等高的小板块，各自带滚动条 */
    const doingBlock = side.createDiv({ cls: "dsh-side-block" });
    const doingHead = doingBlock.createDiv({ cls: "dsh-col-head" });
    doingHead.createSpan({ text: "进行中" });
    const doingCount = doingHead.createSpan({ cls: "dsh-col-count", text: "0" });
    const doingList = doingBlock.createDiv({ cls: "dsh-side-list" });

    const doneBlock = side.createDiv({ cls: "dsh-side-block" });
    const doneHead = doneBlock.createDiv({ cls: "dsh-col-head" });
    doneHead.createSpan({ text: "已完成" });
    const doneCount = doneHead.createSpan({ cls: "dsh-col-count", text: "0" });
    const doneList = doneBlock.createDiv({ cls: "dsh-side-list" });

    let buckets;
    const cached = this.plugin.cache.tasks;
    if (cached && Date.now() - cached.at <= CACHE_MS) {
      buckets = cached.buckets;
    } else {
      buckets = { todo: [], doing: [], done: [] };
      for (const f of this.app.vault.getMarkdownFiles()) {
        let content;
        try {
          content = await this.app.vault.cachedRead(f);
        } catch (e) {
          continue;
        }
        const lines = content.split("\n");
        let inFence = false;
        for (let i = 0; i < lines.length; i += 1) {
          const raw = lines[i];
          if (/^\s*(```|~~~)/.test(raw)) {
            inFence = !inFence;
            continue;
          }
          if (inFence) continue;
          const m = raw.match(TASK_LINE_RE);
          if (!m) continue;
          const text = stripMd(m[2]);
          if (!text) continue;
          const mark = m[1];
          const lm = m[2].match(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/);
          const link = lm ? lm[1].trim() : "";
          const bucket = mark === "x" || mark === "X" ? "done" : mark === "/" ? "doing" : "todo";
          buckets[bucket].push({ text, file: f, line: i, mark, link });
        }
      }
      this.plugin.cache.tasks = { at: Date.now(), buckets };
    }

    this._taskCounts = {
      done: buckets.done.length,
      total: buckets.todo.length + buckets.doing.length + buckets.done.length,
    };

    mainCount.setText(String(buckets.todo.length));
    doingCount.setText(String(buckets.doing.length));
    doneCount.setText(String(buckets.done.length));

    const mkTask = (parent, item, compact, bucket) => {
      const el = parent.createDiv({ cls: compact ? "dsh-task is-compact" : "dsh-task" });

      /* 勾选框：点一下写回文件 */
      const check = el.createDiv({ cls: "dsh-task-check" });
      if (item.mark === "x" || item.mark === "X") check.addClass("is-done");
      check.setAttr("aria-label", item.mark === "x" || item.mark === "X" ? "标记未完成" : "标记完成");
      check.addEventListener("click", (evt) => {
        evt.stopPropagation();
        this.toggleTask(item);
      });

      /* 行内带 [[目标]] 时：来源显示目标名，点击跳目标笔记，文字去掉重复的前缀 */
      const linkTarget = item.link || "";
      let shownText = item.text;
      if (linkTarget) {
        const name = linkTarget.split("/").pop().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        shownText = shownText.replace(new RegExp(`^${name}\\s*`), "").trim() || shownText;
      }

      const body = el.createDiv({ cls: "dsh-task-body" });
      body.createDiv({ cls: "dsh-task-text", text: shownText || linkTarget });
      body.createDiv({
        cls: linkTarget ? "dsh-task-src is-linked" : "dsh-task-src",
        text: linkTarget || item.file.basename,
      });

      /* 悬停动作：按所在列给不同入口，点一下改写那一行的标记 */
      const acts = el.createDiv({ cls: "dsh-task-actions" });
      const act = (icon, label, mark) => {
        const btn = acts.createDiv({ cls: "dsh-act" });
        setIcon(btn, icon);
        btn.setAttr("aria-label", label);
        btn.setAttr("title", label);
        btn.addEventListener("click", (evt) => {
          evt.stopPropagation();
          this.setTaskMark(item, mark);
        });
      };
      if (bucket === "todo") {
        act("play", "开始（挪到进行中）", "/");
        act("check", "完成", "x");
      } else if (bucket === "doing") {
        act("check", "完成", "x");
        act("undo-2", "退回待办", " ");
      } else {
        act("undo-2", "退回待办", " ");
      }

      /* 点文字：选中它（供命令面板操作），再跳目标笔记或那一行 */
      el.addEventListener("click", () => {
        this.selectedTask = item;
        panel.querySelectorAll(".dsh-task.is-selected").forEach((n) => n.removeClass("is-selected"));
        el.addClass("is-selected");
        if (linkTarget) this.openLinked(item, linkTarget);
        else this.openTask(item);
      });
    };

    const todo = buckets.todo.slice(0, 50);
    if (!todo.length) mainList.createDiv({ cls: "dsh-empty", text: "没有待办，清静。" });
    else todo.forEach((item) => mkTask(mainList, item, false, "todo"));

    if (!buckets.doing.length) doingList.createDiv({ cls: "dsh-empty", text: "暂无进行中" });
    else buckets.doing.slice(0, 50).forEach((item) => mkTask(doingList, item, true, "doing"));

    /* 已完成倒序：刚完成的排最上面 */
    const doneItems = buckets.done.slice().reverse();
    if (!doneItems.length) doneList.createDiv({ cls: "dsh-empty", text: "还没有完成项" });
    else doneItems.slice(0, 50).forEach((item) => mkTask(doneList, item, true, "done"));

    /* 今日条的完成数跟着变 */
    if (this.quickFooter) {
      const c = this._taskCounts;
      this.renderFooter(this.quickFooter, c ? c.done : 0, c ? c.total : 0);
    }

    /* 输入行开着就别被重画关掉 */
    if (this._addOpen && panel.isConnected) this.showAddRow(panel);
  }

  /* 跳到任务所在行 */
  openTask(item) {
    this.app.workspace
      .getLeaf(false)
      .openFile(item.file, { eState: { line: item.line } });
  }

  /* 任务行里写了 [[目标]] 就跳那篇：先按链接解析，找不到再退回原文件 */
  openLinked(item, target) {
    const file = this.app.metadataCache.getFirstLinkpathDest(target, item.file.path);
    if (file) this.app.workspace.getLeaf(false).openFile(file);
    else this.openTask(item);
  }

  /* 勾选/取消：写完就整块重画，任务会自己换列 */
  async toggleTask(item) {
    const done = item.mark === "x" || item.mark === "X";
    await this.setTaskMark(item, done ? " " : "x");
  }

  /* 改写那一行的标记：待办 " " / 进行中 "/" / 已完成 "x"；opts.undo === false 时不出撤销提示 */
  async setTaskMark(item, mark, opts = {}) {
    const prev = item.mark;
    if (prev === mark) return false;
    await this.app.vault.process(item.file, (data) => {
      const lines = data.split("\n");
      const raw = lines[item.line] || "";
      const m = raw.match(TASK_LINE_RE);
      if (!m) return data;
      lines[item.line] = raw.replace(/\[[ xX/-]\]/, `[${mark}]`);
      return lines.join("\n");
    });
    item.mark = mark;
    this.plugin.invalidateCache();
    if (this.tasksPanel && this.tasksPanel.isConnected) await this.fillBoard(this.tasksPanel);
    if (opts.undo !== false) this.offerUndo(item, prev, mark);
    return true;
  }

  /* 改完给 6 秒可点的提示：勾错了点一下就回到原来的状态 */
  offerUndo(item, prev, mark) {
    const name = (m) => (m === "x" || m === "X" ? "已完成" : m === "/" ? "进行中" : "待办");
    const notice = new Notice(`已标记${name(mark)} · 点这里撤销`, 6000);
    notice.noticeEl.addClass("dsh-undo-notice");
    notice.noticeEl.addEventListener("click", async () => {
      notice.hide();
      const back = await this.setTaskMark(item, prev, { undo: false });
      if (back) new Notice(`已撤销，回到${name(prev)}`);
    });
  }

  async renderStats(grid) {
    const card = grid.createDiv({ cls: "dsh-card" });
    card.setAttr("data-w", "6");
    this.cardHead(card, "库统计", "缓存 30s", "database");

    const body = card.createDiv({ cls: "dsh-stats" });
    const tiles = [
      { key: "notes", label: "笔记" },
      { key: "tags", label: "标签" },
      { key: "words", label: "字数" },
      { key: "files", label: "附件" },
    ];
    const els = {};
    for (const t of tiles) {
      const box = body.createDiv({ cls: "dsh-stat" });
      els[t.key] = box.createDiv({ cls: "dsh-stat-value", text: "—" });
      box.createDiv({ cls: "dsh-stat-label", text: t.label });
    }

    let data = this.plugin.cache.stats;
    if (!data || Date.now() - data.at > CACHE_MS) {
      const files = this.app.vault.getMarkdownFiles();
      let chars = 0;
      for (const f of files) {
        try {
          chars += (await this.app.vault.cachedRead(f)).replace(/\s+/g, "").length;
        } catch (e) {
          /* ignore */
        }
      }
      data = {
        at: Date.now(),
        notes: files.length,
        tags: Object.keys(this.app.metadataCache.getTags()).length,
        chars,
        attachments: this.app.vault.getAllLoadedFiles().filter((f) => !f.children && f.extension !== "md").length,
      };
      this.plugin.cache.stats = data;
    }

    els.notes.setText(String(data.notes));
    els.tags.setText(String(data.tags));
    els.words.setText(data.chars > 10000 ? Math.round(data.chars / 1000) + "K" : String(data.chars));
    els.files.setText(String(data.attachments));
  }

  cardHead(card, title, badge, icon) {
    const head = card.createDiv({ cls: "dsh-card-head" });
    const left = head.createDiv({ cls: "dsh-card-title" });
    if (icon) {
      const ic = left.createDiv({ cls: "dsh-card-icon" });
      setIcon(ic, icon);
    }
    left.createSpan({ text: title });
    let badgeEl = null;
    if (badge) badgeEl = head.createDiv({ cls: "dsh-card-badge", text: badge });
    return badgeEl;
  }
}

/* ——— 设置面板 ——— */

class DashboardSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("启动时打开工作台")
      .setDesc("Obsidian 启动后自动在工作台标签页里打开这个视图。")
      .addToggle((tg) =>
        tg.setValue(this.plugin.settings.openOnStartup).onChange(async (v) => {
          this.plugin.settings.openOnStartup = v;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("搜索包含正文")
      .setDesc("打开后搜索框除文件名外也匹配笔记正文（读缓存，大文件会跳过）。")
      .addToggle((tg) =>
        tg.setValue(this.plugin.settings.searchContent).onChange(async (v) => {
          this.plugin.settings.searchContent = v;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        })
      );

    new Setting(containerEl)
      .setName("新待办写到哪")
      .setDesc("看板上点 ＋ 新增的待办会以 `- [ ] …` 追加到这个文件末尾；文件不存在会自动新建。")
      .addText((tx) =>
        tx.setPlaceholder("任务.md").setValue(this.plugin.settings.taskInbox || "").onChange(async (v) => {
          this.plugin.settings.taskInbox = v.trim() || "任务.md";
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("搜索语法")
      .setDesc("普通词搜笔记；# 开头按标签筛（如 #学习）；> 开头搜命令（如 > 移动）。↑↓ 选择，回车打开。");

    this.rowsEditor(containerEl, {
      name: "快捷入口",
      desc: "图标用 lucide 名（如 inbox）；目标是库内路径，或 command:命令ID（如 command:steam-launch:open）。",
      key: "quickLinksText",
      cols: [
        { placeholder: "图标", width: "76px" },
        { placeholder: "显示名", width: "120px" },
        { placeholder: "目标路径 / command:ID" },
      ],
    });

    this.rowsEditor(containerEl, {
      name: "常用网站",
      desc: "同一分组会排在一起；改动即时生效。",
      key: "sitesText",
      cols: [
        { placeholder: "分组", width: "110px" },
        { placeholder: "显示名", width: "130px" },
        { placeholder: "https://…" },
      ],
    });

    this.cardsEditor(containerEl);

    new Setting(containerEl)
      .setName("最近修改排除")
      .setDesc("每行一个：写目录名就排除整个目录（40 附件），写文件名就排除那一篇（交接.md）。")
      .addTextArea((ta) => {
        ta.inputEl.rows = 4;
        ta.inputEl.addClass("dsh-settings-textarea");
        ta.setValue(this.plugin.settings.recentExcludes).onChange(async (v) => {
          this.plugin.settings.recentExcludes = v;
          await this.plugin.saveSettings();
          this.plugin.refreshViews();
        });
      });
  }

  /* 把 text 里非空、非注释的行切成数组 */
  lines(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith("#"));
  }

  /* 快速入口 / 常用网站：一行三个输入框 + 上下移 + 删 */
  rowsEditor(containerEl, cfg) {
    const rows = this.lines(this.plugin.settings[cfg.key]).map((line) => {
      const parts = line.split("|").map((s) => s.trim());
      while (parts.length < 3) parts.push("");
      return parts.slice(0, 3);
    });

    const block = containerEl.createDiv({ cls: "dsh-set-block" });
    new Setting(block).setName(cfg.name).setDesc(cfg.desc);
    const list = block.createDiv({ cls: "dsh-set-rows" });

    const save = () => {
      this.plugin.settings[cfg.key] = rows
        .map((r) => r.map((s) => String(s || "").trim()).join(" | "))
        .filter((line) => line.split("|").map((s) => s.trim()).filter(Boolean).length >= 2)
        .join("\n");
      this.plugin.saveSettings();
      this.plugin.refreshViews();
    };

    const paint = () => {
      list.empty();
      rows.forEach((values, i) => {
        const row = list.createDiv({ cls: "dsh-set-row" });
        cfg.cols.forEach((col, ci) => {
          const input = row.createEl("input", {
            cls: "dsh-set-input",
            attr: { type: "text", placeholder: col.placeholder },
          });
          input.value = values[ci] || "";
          if (col.width) input.style.width = col.width;
          let timer = null;
          input.addEventListener("input", () => {
            values[ci] = input.value;
            window.clearTimeout(timer);
            timer = window.setTimeout(save, 400);
          });
        });
        this.rowButtons(row, rows, i, paint, save);
      });

      const add = list.createEl("button", {
        cls: "dsh-set-add",
        attr: { type: "button" },
        text: "+ 添加一行",
      });
      add.addEventListener("click", () => {
        rows.push(cfg.cols.map(() => ""));
        paint();
        save();
      });
    };
    paint();
  }

  /* 卡片顺序：只显名字，上下移 + 隐藏，底部下拉添加 */
  cardsEditor(containerEl) {
    const LABELS = {
      hero: "问候",
      quick: "快捷入口",
      recent: "最近修改",
      sites: "常用网站",
      stats: "库统计",
      tasks: "任务看板",
    };
    let ids = this.lines(this.plugin.settings.cardsText)
      .map((s) => s.toLowerCase())
      .filter((id) => CARD_IDS.includes(id));
    if (!ids.length) ids = CARD_IDS.slice();

    const block = containerEl.createDiv({ cls: "dsh-set-block" });
    new Setting(block)
      .setName("卡片顺序")
      .setDesc("用 ↑ ↓ 调顺序，点 × 隐藏；隐藏了的卡会出现在底部下拉里。");
    const list = block.createDiv({ cls: "dsh-set-rows" });

    const save = () => {
      this.plugin.settings.cardsText = ids.join("\n");
      this.plugin.saveSettings();
      this.plugin.refreshViews();
    };

    const paint = () => {
      list.empty();
      ids.forEach((id, i) => {
        const row = list.createDiv({ cls: "dsh-set-row" });
        row.createDiv({ cls: "dsh-set-name", text: LABELS[id] || id });
        this.rowButtons(row, ids, i, paint, save);
      });

      const hidden = CARD_IDS.filter((id) => !ids.includes(id));
      if (hidden.length) {
        const addRow = list.createDiv({ cls: "dsh-set-row dsh-set-addrow" });
        const sel = addRow.createEl("select", { cls: "dsh-set-select" });
        sel.createEl("option", { text: "+ 添加卡片…", value: "" });
        hidden.forEach((id) => sel.createEl("option", { text: LABELS[id] || id, value: id }));
        sel.addEventListener("change", () => {
          if (!sel.value) return;
          ids.push(sel.value);
          paint();
          save();
        });
      }
    };
    paint();
  }

  /* 上移 / 下移 / 删除 三个小按钮 */
  rowButtons(row, rows, i, paint, save) {
    const mk = (icon, title, fn) => {
      const b = row.createEl("button", {
        cls: "dsh-set-btn",
        attr: { type: "button", "aria-label": title },
      });
      setIcon(b, icon);
      b.addEventListener("click", fn);
    };
    mk("chevron-up", "上移", () => {
      if (i <= 0) return;
      [rows[i - 1], rows[i]] = [rows[i], rows[i - 1]];
      paint();
      save();
    });
    mk("chevron-down", "下移", () => {
      if (i >= rows.length - 1) return;
      [rows[i + 1], rows[i]] = [rows[i], rows[i + 1]];
      paint();
      save();
    });
    mk("trash-2", "删除", () => {
      rows.splice(i, 1);
      paint();
      save();
    });
  }
}

/* ——— 插件 ——— */

module.exports = class DshDashboardPlugin extends Plugin {
  async onload() {
    await this.loadSettings();
    this.cache = { stats: null, tasks: null };

    /* 库一改动就让统计/任务缓存作废，并让「最近修改」跟着换人 */
    this.recentTimer = null;
    this.tasksTimer = null;
    const bust = () => {
      this.invalidateCache();
      if (this.recentTimer) window.clearTimeout(this.recentTimer);
      this.recentTimer = window.setTimeout(() => {
        this.recentTimer = null;
        this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach((leaf) => {
          const v = leaf.view;
          if (v && typeof v.refreshRecent === "function") v.refreshRecent();
        });
      }, 400);
      /* 任务看板也跟着重画：别的笔记里改了 checkbox 也能立刻看到 */
      if (this.tasksTimer) window.clearTimeout(this.tasksTimer);
      this.tasksTimer = window.setTimeout(() => {
        this.tasksTimer = null;
        this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach((leaf) => {
          const v = leaf.view;
          if (v && v.tasksPanel && v.tasksPanel.isConnected) v.fillBoard(v.tasksPanel);
        });
      }, 800);
    };
    this.registerEvent(this.app.vault.on("modify", bust));
    this.registerEvent(this.app.vault.on("create", bust));
    this.registerEvent(this.app.vault.on("delete", bust));
    this.registerEvent(this.app.vault.on("rename", bust));

    this.registerView(VIEW_TYPE, (leaf) => new DashboardView(leaf, this));
    this.addRibbonIcon("layout-dashboard", "打开工作台", () => this.activateView());

    this.addCommand({
      id: "open",
      name: "打开工作台",
      callback: () => this.activateView(),
    });

    this.addCommand({
      id: "move-selected-to-doing",
      name: "把选中的任务挪到进行中",
      callback: () => this.withView((v) => v.moveSelected("/")),
    });

    this.addCommand({
      id: "move-selected-to-todo",
      name: "把选中的任务退回待办",
      callback: () => this.withView((v) => v.moveSelected(" ")),
    });

    this.addSettingTab(new DashboardSettingTab(this.app, this));

    this.app.workspace.onLayoutReady(() => {
      if (this.settings.openOnStartup) this.activateView();
    });
  }

  onunload() {
    if (this.recentTimer) window.clearTimeout(this.recentTimer);
    if (this.tasksTimer) window.clearTimeout(this.tasksTimer);
  }

  invalidateCache() {
    this.cache.stats = null;
    this.cache.tasks = null;
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  refreshViews() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view && typeof leaf.view.render === "function") leaf.view.render();
    }
  }

  /* 命令面板用：拿到工作台视图再操作；没有打开就先提示 */
  async withView(fn) {
    const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf || !leaf.view) {
      new Notice("先打开工作台（命令：DSH Dashboard: 打开工作台）");
      return;
    }
    await fn(leaf.view);
  }

  async activateView() {
    const { workspace } = this.app;
    const existing = workspace.getLeavesOfType(VIEW_TYPE);
    if (existing.length) {
      workspace.setActiveLeaf(existing[0], { focus: true });
      return;
    }
    const leaf = workspace.getLeaf("tab");
    await leaf.setViewState({ type: VIEW_TYPE, active: true });
    workspace.revealLeaf(leaf);
  }
};
