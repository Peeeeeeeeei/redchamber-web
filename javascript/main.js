const CHARACTERS = [
  {
    id: "baoyu",
    name: "賈寶玉",
    title: "榮國府公子 ‧ 癡情情不情",
    poem: [
      "情不情，癡公子大觀園續夢。",
      "無故尋愁覓恨，有時似傻如狂。"
    ],
    description: "榮國府公子，全書主角。神瑛侍者轉世，含玉而誕。性格叛逆、多情、厭惡功名。他對大觀園中的女子充滿敬意與同情心，主張「女兒是水做的骨肉」，是一位具有現代人文關懷的癡情公子。",
    residence: {
      name: "怡紅院",
      description: "紅香綠玉，富麗堂皇，院中芭蕉吐綠，西府海棠綻紅，內部隔斷精巧如迷宮，展現了他受盡寵愛的生活狀態。",
      vibe: "芭蕉染綠，海棠噴紅，華麗溫柔而迷離的青春夢境。",
      image: "../image/yihongyuan.jpg" 
    },
    featuredItems: [
      {
        name: "通靈寶玉",
        symbolism: "超凡神性與凡俗沉淪",
        description: "出生時口中啣落的五彩晶瑩之玉。它連接了他的魂魄與神性，失去了玉，他便失去了理智與靈性。"
      }
    ],
    themeColorName: "胭脂紅",
    colorHex: "#B22222",
    glowColor: "rgba(178, 34, 34, 0.4)",
    secondaryColorName: "牙白色",
    secondaryColorHex: "#F9F6EE"
  },
  {
    id: "daiyu",
    name: "林黛玉",
    title: "絳珠仙子 ‧ 詠絮之才",
    poem: [
      "兩地生孤木，寄生寄不生。",
      "堪憐詠絮才，玉帶林中掛。"
    ],
    description: "賈母的外孫女。性格聰慧敏感、才華出眾、多愁善感。前世為三生石畔之絳珠草，轉世凡間以一生眼淚償還恩情，是寶玉的知己與摯愛，代表了純潔執著的赤子之心。",
    residence: {
      name: "瀟湘館",
      description: "一帶粉垣，數楹修舍。院內鳳尾森森，龍吟細細，種滿了翠竹，代表了她高潔、孤傲、多淚的性格特質。",
      vibe: "風吹翠竹，竹淚與墨香交織，幽靜中帶著一絲淒清。",
      image: "../image/xiaoxiangguan.jpg"
    },
    featuredItems: [
      {
        name: "花鋤與花囊",
        symbolism: "落英繽紛的生命自省",
        description: "用以掃集落花並掩埋。黛玉不願花朵落入污溝，反映出她對生命無常的悲劇感與純潔追求。"
      }
    ],

    themeColorName: "黛色",
    colorHex: "#202E25",
    glowColor: "rgba(32, 46, 37, 0.4)"
  },
  {
    id: "baochai",
    name: "薛寶釵",
    title: "薛家千金 ‧ 停機之德",
    poem: [
      "都道是金玉良姻，俺只念木石前盟。",
      "空對著，山中高士晶瑩雪。"
    ],
    description: "薛家小姐。性格穩重端莊、圓融世故，恪守封建禮教。她極具世俗大智慧，懂得人情世故，處事周全。與具有通靈寶玉的寶玉形成了「金玉良姻」，並在最後與寶玉成婚。",
    residence: {
      name: "蘅蕪苑",
      description: "無花卉之斑斕，唯有奇草仙藤，清香撲鼻。室內雪洞一般，極其樸素，正暗示了她守真志滿、冷香自持的作風。",
      vibe: "藤蔓清香，素室無塵，空寂中隱含無聲的忍耐與自省。",
      image: "../image/hengwuyuan.jpg"
    },
    featuredItems: [
      {
        name: "金鎖",
        symbolism: "世俗禮法與宿命的枷鎖",
        description: "刻有「不離不棄，仙壽恆昌」的鏨金鎖。既是富貴的象徵，也是與寶玉宿命的約束。"
      }
    ],
    
    themeColorName: "蜜合色",
    colorHex: "#DFD2A5",
    glowColor: "rgba(223, 210, 165, 0.3)",
    secondaryColorName: "秋香色",
    secondaryColorHex: "#8A8B54"
  },
  {
    id: "xifeng",
    name: "王熙鳳",
    title: "榮府總管 ‧ 鳳辣子",
    poem: [
      "凡鳥偏從末世來，都知愛慕此生才。",
      "一朝漂泊落尋常，哭向金陵事更哀。"
    ],
    description: "賈璉之妻，寶玉的堂嫂。性格精明幹練、善於管理，代理掌握榮、寧兩府大權，威重一方。但其手段刁鑽狡黠、機深禍深，在極盡繁榮的時期播下了賈府覆滅的導火線。",
    residence: {
      name: "榮國府正房",
      description: "陳設極其奢華，充斥著金銀器具、琉璃擺飾。她的活動中心在代表世俗權力的榮禧堂一側，表現了她完全入世的功利主義。",
      vibe: "權謀機變，金玉碰撞，在紅塵權慾中燃燒的光芒。",
      image: "../image/rongxitang.jpg"
    },
    featuredItems: [
      {
        name: "夾金夾銀算盤",
        symbolism: "世俗欲望與精明權謀",
        description: "王熙鳳算盡賈府資產的算盤。象徵她一生為財富與權力計算，最終「機關算盡太聰明」。"
      }
    ],
    
    themeColorName: "石青色",
    colorHex: "#2C3E5B",
    glowColor: "rgba(44, 62, 91, 0.4)",
    secondaryColorName: "胭脂紅",
    secondaryColorHex: "#B22222"
  },
  {
    id: "jiamu",
    name: "賈母",
    title: "史老太君 ‧ 家族支柱",
    poem: [
      "享福人福深還禱福，痴兒女痴了又添痴。"
    ],
    description: "賈府最高長輩，寶玉的祖母。性格慈祥威嚴、疼愛晚輩，是大觀園眾人的最強保護傘，也是賈府百年的活見證。她的存在維持著整個家族表面的繁華與秩序。",
    residence: {
      name: "榮慶堂",
      description: "賈府中最為尊貴的廳堂，終日歡聲笑語，晚輩們晨昏定省之處。象徵著家族至高無上的傳統與權威。",
      vibe: "富貴莊嚴，兒孫繞膝，暮年歲月裡的極致繁華。",
      image: "../image/rongqingtang.jpg" 
    },
    featuredItems: [
      {
        name: "沉香拐杖",
        symbolism: "無上的家族權威",
        description: "賈母常持之物，代表了她在賈府說一不二的至高地位。"
      }
    ],
    
    themeColorName: "秋香色",
    colorHex: "#8A8B54",
    glowColor: "rgba(138, 139, 84, 0.4)",
    secondaryColorName: "石青色",
    secondaryColorHex: "#2C3E5B"
  },
  {
    id: "xiren",
    name: "襲人",
    title: "怡紅院首席 ‧ 溫柔和順",
    poem: [
      "枉自溫柔和順，空雲似桂如蘭。",
      "堪羨優伶有福，誰知公子無緣。"
    ],
    description: "寶玉的大丫鬟。性格溫柔體貼、穩重忠誠。她克盡職守，處處為寶玉的聲名與未來著想，是最受寶玉信任的丫鬟，也深得王夫人等長輩的倚重。",
    residence: {
      name: "怡紅院西廂房",
      description: "作為首席大丫鬟，她的居所緊鄰寶玉，打理著寶玉的飲食起居，房內井然有序，一塵不染。",
      vibe: "細緻妥帖，安靜無聲，充滿著世俗的溫暖與守護。",
      image: "../image/xiren_room.jpg" 
    },
    featuredItems: [
      {
        name: "桃花籤",
        symbolism: "命中注定的平庸與安穩",
        description: "夜宴時抽中的「武陵別景」花籤，暗示她最終離開大觀園，嫁與蔣玉菡的歸宿。"
      }
    ],

    themeColorName: "蔥黃色",
    colorHex: "#D0DEAA",
    glowColor: "rgba(208, 222, 170, 0.4)"
  },
  {
    id: "qingwen",
    name: "晴雯",
    title: "芙蓉花神 ‧ 勇烈真性",
    poem: [
      "霽月難逢，彩雲易散。",
      "心比天高，身為下賤。風流靈巧招人怨。"
    ],
    description: "寶玉的丫鬟。性格美麗率真、性格剛烈。她女紅極佳，但口齒伶俐不饒人，不願向權貴低頭，深受寶玉欣賞，卻也因此招致毀謗，最終含冤被逐。",
    residence: {
      name: "怡紅院暖閣",
      description: "在寶玉房內，她擁有一席之地。病補雀金裘便是在此發生，留下了一段忠勇剛烈的動人故事。",
      vibe: "明艷潑辣，針線翻飛，寧為玉碎不為瓦全的烈火性情。",
      image: "../image/qingwen_room.jpg"
    },
    featuredItems: [
      {
        name: "雀金裘",
        symbolism: "燃燒生命的忠烈回報",
        description: "寶玉燒破的名貴裘衣，晴雯重病中咬牙熬夜補好，是她真性情與高超技藝的最高展現。"
      }
    ],

    themeColorName: "蔥綠色",
    colorHex: "#438259",
    glowColor: "rgba(67, 130, 89, 0.4)"
  },
  {
    id: "xiangyun",
    name: "史湘雲",
    title: "枕霞舊友 ‧ 豪爽開朗",
    poem: [
      "富貴又何為，襁褓之間父母違。",
      "展眼吊斜暉，湘江水逝楚雲飛。"
    ],
    description: "賈母的姪孫女。性格豪爽開朗、才思敏捷，不拘小節。雖自幼父母雙亡，寄人籬下，但始終保持著樂觀豁達的名士風度，是寶玉極好的玩伴與好友。",
    residence: {
      name: "大觀園客居 (常常借住)",
      description: "每逢來到賈府，多與寶釵或黛玉同住。她曾在芍藥欄中醉眠，留下了大觀園中最唯美灑脫的畫面。",
      vibe: "魏晉風度，英氣勃勃，落花飛舞中的酣醉與嬌憨。",
      image: "../image/xiangyun_room.jpg"
    },
    featuredItems: [
      {
        name: "金麒麟",
        symbolism: "陰陽雙星與良緣暗示",
        description: "與寶玉的金麒麟恰好是一對，曾引發黛玉的微酸，也暗示了她未來的姻緣歸宿。"
      }
    ],
    themeColorName: "酡紅色",
    colorHex: "#D56C68",
    glowColor: "rgba(213, 108, 104, 0.4)"
  },
  {
    id: "tanchun",
    name: "賈探春",
    title: "大觀園改革家 ‧ 敏探春",
    poem: [
      "才自精明志自高，生於末世運偏消。",
      "清明涕送江邊望，千里東風一夢遙。"
    ],
    description: "賈府三小姐，寶玉同父異母的妹妹。性格聰明果斷、有管理能力。富有剛烈果敢的氣魄，曾在王熙鳳生病期間代理主持大觀園改革，是試圖挽救家族隳敗的主動改革者。",
    residence: {
      name: "秋爽齋",
      description: "三間開敞，大氣磅礡。房中置有巨大的楠木條案，擺滿法帖古玩，窗明几淨，絕無一般女兒家的軟弱氣息。",
      vibe: "大開大闔，墨香古器，散發著一派大氣不凡的政治襟懷。",
      image: "../image/qiushuangzhai.jpg" 
    },
    featuredItems: [
      {
        name: "宣紙與端硯",
        symbolism: "高遠的才華遠見",
        description: "秋爽齋中的筆墨，代表她熱愛書法及不遜於男子的政治胸襟，也是大觀園海棠詩社發起的象徵。"
      }
    ],
    themeColorName: "松花綠",
    colorHex: "#345541",
    glowColor: "rgba(52, 85, 65, 0.4)"
  },
  {
    id: "yuanchun",
    name: "賈元春",
    title: "賢德貴妃 ‧ 家族榮枯",
    poem: [
      "二十年來辨是非，榴花開處照宮闈。",
      "三春爭及初春景，虎兔相逢大夢歸。"
    ],
    description: "寶玉姐姐，後封為賢德貴妃。性格尊貴賢淑。她是賈府最高政治靠山，大觀園便是為了迎接她省親而建。她的得寵與薨逝，是賈府盛衰的最重要象徵。",
    residence: {
      name: "大觀樓 (省親別墅正殿)",
      description: "皇家氣派，金碧輝煌。只有在她省親的那個夜晚，這裡才短暫地迎來了真正的主人，其餘時間皆是大門緊閉。",
      vibe: "烈火烹油，鮮花著錦，在極致富貴中透出的宮闈悲涼。",
      image: "../image/daguanlou.jpg" 
    },
    featuredItems: [
      {
        name: "紅麝香珠",
        symbolism: "皇權的恩賜與指婚暗示",
        description: "端午節賜下的節禮，只有寶玉與寶釵的禮物一樣，引發了家族對「金玉良姻」的政治揣測。"
      }
    ],
    themeColorName: "杏黃色",
    colorHex: "#ECA43B",
    glowColor: "rgba(236, 164, 59, 0.4)"
  }
];

const CLASSICAL_COLORS = [
  {
    name: "黛色",
    hex: "#202E25",
    origin: "「黛」乃古代女子化妝畫眉之青黑色礦物，亦是黛玉靈性之色。",
    personalityHint: "高潔、清澈、敏感而哀傷的靈魂。這是一種類似於雨後深竹的色澤，隱喻黛玉如修竹般挺拔不俗，又如竹影般清冷朦朧、隨風動搖的命運。",
    exampleApparel: "《紅樓夢》中瀟湘館粉牆之側的「鳳尾森森」翠竹，黛玉於翠色深處撫琴，淚灑竹竿成斑竹。暗示大觀園中最純淨、不與俗同的悲劇詩魂。",
    characters: ["林黛玉"]
  },
  {
    name: "蜜合色",
    hex: "#DFD2A5",
    origin: "指蜜與其他調料混合而成的淺黃白中微帶紅潤之色，是大觀園中極其高雅溫潤的中庸之色。",
    personalityHint: "端莊持重、溫和圓融卻深藏機心。這款顏色絕不耀眼奪目，卻能與任何背景水乳交融，符合寶釵「處乾坤之大而守其中」的社交智慧與圓滑性格。",
    exampleApparel: "第八回中寶釵在家裡穿著：「蜜合色棉襖，玫瑰紫二色金銀鼠比肩褂，蔥黃綠棉裙」。色調完全不張揚，在樸素溫和中透出高貴不凡的大家風範。",
    characters: ["薛寶釵"]
  },
  {
    name: "胭脂紅",
    hex: "#B22222",
    origin: "胭脂由紅花製成，是濃烈無比的硃砂亮紅，代表大觀園中青春、情愛與世俗至高尊榮的意象。",
    personalityHint: "熱烈、痴情、權慾與生命的繁華。紅色是大觀園的基調，然而盛極必衰，胭脂紅往往也意味著如煙火般絢爛後迅速熄滅的悲劇與塵世繁華的幻影。",
    exampleApparel: "賈寶玉極其喜愛紅色，平時愛吃丫鬟嘴上的胭脂；而怡紅院中「海棠噴紅」，寶玉一身猩紅大氅，與王熙鳳耀眼喧囂的紅塵權欲互相呼應。",
    characters: ["賈寶玉", "王熙鳳"]
  },
  {
    name: "秋香色",
    hex: "#8A8B54",
    origin: "綠中帶黃，黃中藏綠，既有春綠的餘溫，又有秋黃的淡雅。如秋日落葉與大地之香，古典深邃。",
    personalityHint: "沉穩、老練、內斂與悲涼的衰落。秋香色代表了繁華暮色、青春過渡到滄桑的轉折，是大馬金刀的賈母與沉穩老練的僕役們穿戴的沉重色澤。",
    exampleApparel: "賈母曾拿出一種名為「軟煙羅」的紗羅，其中有一款「秋香色」，用來糊窗，在暮色下發出煙霧般迷離的美，正是百年氏族走向黃昏的底色。",
    characters: ["賈母", "薛寶釵"]
  },
  {
    name: "松花綠",
    hex: "#345541",
    origin: "指松樹初生嫩芽、新葉之蒼翠，但比普通的翠綠更為沉靜古典，象徵大觀園中青年女性不屈的朝氣。",
    personalityHint: "剛烈、獨立與希望。松花綠在大觀園中，代表那些力圖打破庸俗、在絕境中尋求發展，即便走向悲劇也不屈服的清醒改革者力量。",
    exampleApparel: "探春在秋爽齋中，窗櫫皆用松花綠的紗糊著，配上巨大的向陽窗，象徵著她一派生機，如蒼松般在賈府末世試圖以改革中興家業的壯志。",
    characters: ["賈探春"]
  },
  {
    name: "牙白色",
    hex: "#F9F6EE",
    origin: "如象牙般的白，帶有一絲乳黃的溫暖，不似純白那般蒼白刺眼，有溫潤儒雅、淡薄名利的隱士質感。",
    personalityHint: "高潔出塵、無欲無求與萬境皆空。牙白色是遠離賈府權力核心、超然於大觀園繁華之外，或者歷經一切繁華後的寂滅與皈依。",
    exampleApparel: "寶玉最後看破紅塵出家時，在漫天落雪下的牙白袈裟色，以及大觀園最終「落了片白茫茫大地真乾淨」的宇宙哲思。",
    characters: ["賈寶玉"]
  },
  {
    name: "蔥黃色",
    hex: "#D0DEAA",
    origin: "蔥心初生之黃綠色，帶著陽光的暖意，溫和而不刺眼。",
    personalityHint: "溫柔隨和，平易近人，默默奉獻。這是一種不具攻擊性的顏色，象徵著對周遭環境極強的適應力與包容心。",
    exampleApparel: "襲人身為寶玉身邊最親近的大丫鬟，其性格便如蔥黃般溫暖妥帖。書中丫鬟們常以蔥黃搭配柳綠，展現青春卻不過分張揚的安分守己。",
    characters: ["襲人"]
  },
  {
    name: "酡紅色",
    hex: "#D56C68",
    origin: "飲酒後臉頰泛起的紅暈，比正紅多了一份嬌柔，比粉紅多了一分肆意。",
    personalityHint: "豪爽嬌憨，天真浪漫，富有魏晉名士的灑脫風度。這是不拘泥於世俗禮教、盡情釋放生命熱情的色彩。",
    exampleApparel: "史湘雲曾在芍藥欄中醉眠，滿身落花，面帶酡紅。這抹紅暈是她在寄人籬下的身世中，依然能保持爽朗明快的生命力寫照。",
    characters: ["史湘雲"]
  },
  {
    name: "蔥綠色",
    hex: "#438259",
    origin: "青蔥的鮮綠色，色彩飽和，生機勃勃，在視覺上極具跳躍感。",
    personalityHint: "鮮活潑辣，心比天高，生命力旺盛卻也容易折損。這是一種極具個性、無法被忽視，卻也容易招致非議的銳利色彩。",
    exampleApparel: "晴雯為寶玉補雀金裘時，常穿著蔥綠色的襖子。那抹刺眼的綠，對應著她「風流靈巧招人怨」的剛烈與寧折不彎的悲劇宿命。",
    characters: ["晴雯"]
  },
  {
    name: "石青色",
    hex: "#2C3E5B",
    origin: "石青是一種珍貴的礦物顏料，顏色深邃偏暗藍，莊重而肅穆。",
    personalityHint: "沉穩大氣，具有不可僭越的階級威嚴與正統。它壓抑了所有的活潑，代表著封建大家族最核心的宗法與規矩。",
    exampleApparel: "賈母與王熙鳳等掌握實權的夫人們，在出席元春省親等正式大典時，皆需按品級穿著「石青色」的刻絲外褂，以彰顯賈府的赫赫威儀。",
    characters: ["賈母", "王熙鳳"]
  },
  {
    name: "杏黃色",
    hex: "#ECA43B",
    origin: "熟透的杏子之色，明亮耀眼，在古代是極其接近皇家御用的高貴色彩。",
    personalityHint: "尊貴榮華，至高無上的權力，卻又帶著一絲盛極而衰的哀愁與孤獨。",
    exampleApparel: "賈元春省親時，皇家儀仗與華麗的宮闈服飾中，點綴著代表天家威儀的黃色調。這抹杏黃照亮了賈府，卻也預示了「三春爭及初春景」的短暫幻夢。",
    characters: ["賈元春"]
  }
];

const RED_CHAMBER_FOODS = [
  {
    name: "茄鯗",
    pinyin: "Qié Xiǎng",
    originQuote: "鳳姐兒笑道：『這也不難。你把才下來的茄子把皮籤了，只要淨肉，切成碎釘子，用雞油炸了...』",
    extravagance: 5,
    description: "《紅樓夢》中名氣最大、最極致奢華的菜餚。看似普通的茄子，卻需要用十來隻雞來配，經過繁複的工序加工。這道菜是賈府極致奢華、烈火烹油般『食不厭精，膾不厭細』精緻飲食文化的縮影，也是向劉姥姥展現家族尊貴的標誌性展品。",
    ingredients: ["新鮮嫩茄子", "母雞", "香菌", "新筍", "蘑菇", "五香豆腐乾", "各色乾果", "雞油"],
    recipeBrief: "將茄子切碎，用雞油炸透，再用雞脯肉及各色菌筍一併炒熟，加入雞湯煨乾，再拌入五香豆腐乾、乾果，裝入瓷罐密封。吃時用炒好的雞瓜子拌勻即成。",
    association: "王熙鳳、劉姥姥",
    atmosphere: "榮府奢華 / 食不厭精的極致繁榮"
  },
  {
    name: "棗泥山藥糕",
    pinyin: "Zǎo Ní Shān Yào Gāo",
    originQuote: "秦氏拉著鳳姐兒的手，勉強笑道：『昨日老太太賞的那棗泥山藥糕，我倒吃了兩塊，倒像克化得動。』",
    extravagance: 3,
    description: "第十一回中，寧國府秦可卿重病纏身、全無食慾時，賈母特意賞賜的精美點心。山藥健脾祛濕、紅棗補血安神，口感軟糯香甜、極易消化，充滿了長輩對晚輩的關懷與大家族中溫情、細緻的一面。",
    ingredients: ["懷山藥", "金絲紅棗", "糯米粉", "冰糖", "桂花蜜"],
    recipeBrief: "將山藥蒸熟去皮搗泥，拌入適量糖與糯米粉。紅棗煮爛去皮去核，慢火炒製成甜糯棗泥。最後將山藥泥包裹棗泥，用精美花模壓製成形，上鍋蒸透即可。",
    association: "秦可卿、賈母",
    atmosphere: "長輩溫情 / 體貼精細的食療養生"
  },
  {
    name: "酸筍雞皮湯",
    pinyin: "Suān Sǔn Jī Pí Tāng",
    originQuote: "寶玉痛快喝了兩碗，道：『這酸筍雞皮湯，怪開胃的！』",
    extravagance: 3,
    description: "第八回中，寶玉在薛姨媽家裡，先是喝了幾杯燙熱的黃酒，隨後薛姨媽特地為他準備了這道湯。酸筍清熱消積、雞皮滑嫩鮮美、湯頭滾燙微酸，既可以醒酒、又十分開胃，反映出大觀園精緻生活的起居細節與薛家對寶玉的貼心款待。",
    ingredients: ["新鮮酸筍", "滑嫩雞皮", "高湯", "生薑", "香菜"],
    recipeBrief: "酸筍切薄絲，與雞皮共同放入老雞高湯中，加薑絲、少許老酒，慢火細燉至雞皮膠質溢出、湯汁鮮美，最後撒上香菜提味。此湯最宜熱飲醒酒。",
    association: "賈寶玉、薛姨媽",
    atmosphere: "家常款待 / 醒酒開胃的精緻起居"
  },
  {
    name: "豆腐皮包子",
    pinyin: "Dòu Fu Pí Bāo Zi",
    originQuote: "寶玉道：『前兒我打那天天香樓過，看見那豆腐皮包子好，特意叫他們做給晴雯吃的。怎麼沒了？』",
    extravagance: 2,
    description: "豆腐皮性涼、營養豐富。大觀園中人日常飲食中，這是一道極具心意與親密感的點心。寶玉自己不愛吃外頭油膩的大餐，卻總惦記著自己在大觀園裡最心愛的丫鬟晴雯，並吩咐廚房特製、親自小心帶回。字裡行間洋溢著他對丫鬟平等而深厚的憐惜與感情。",
    ingredients: ["優質豆腐皮", "木耳絲", "香菇丁", "春筍碎", "蝦仁"],
    recipeBrief: "將香菇、木耳、春筍焯熟切細，加入碎肉或蝦仁，調入香油，用薄如蟬翼的豆腐皮小心包裹成精緻的小包子形狀，用小葱紮口，上氣蒸十分鐘。鮮嫩多汁，外皮清爽。",
    association: "賈寶玉、晴雯、李嬤嬤",
    atmosphere: "主僕深情 / 平等與憐惜的青春情懷"
  },
  {
    name: "御田胭脂米粥",
    pinyin: "Yù Tián Yān Zhī Mǐ Zhōu",
    originQuote: "賈母說：『把這胭脂米粥給送兩碗去，給林姑娘和寶玉。』",
    extravagance: 4,
    description: "胭脂米是一種極為罕見的紅稻米，因色澤紅潤如胭脂而得名，曾是皇家貢米。在賈府中也是稀罕之物，連身居高位的尤氏來吃飯也未能保證天天享用。賈母得到此米，第一時間卻是命人煮粥送給寶玉和黛玉，展現了祖孫至親之間至高無上的寵溺與關懷。",
    ingredients: ["御田胭脂貢米", "山泉水", "冰糖"],
    recipeBrief: "胭脂米極難煮爛，需用溫水細細浸泡一宿。隨後用紫砂砂鍋，注入微甜山泉水，文火慢燉三小時，直到米粒開花、湯汁化為一鍋濃滑透亮的絳紅色米油與米粥，異香撲鼻。",
    association: "賈母、林黛玉、賈寶玉",
    atmosphere: "皇家貢品 / 疼愛晚輩的祖孫真情"
  }
];

const TIMELINE_EVENTS = [
  {
    title: "烈火烹油 ‧ 元春省親",
    chapter: "第十七至十八回",
    extravaganceIndex: 100,
    description: "賈政長女元春晉封賢德妃，恩准省親。賈府傾盡財政巨資，斥巨資建造了驚天地、泣鬼神的奢華皇家園林——大觀園。金碧輝煌的宮殿與奇花異草將賈府的權勢與富貴推向了歷史的至高點，成為大觀園傳奇故事的宏偉舞台。",
    keyQuote: "『省親別墅』牌坊高聳入雲，金碧輝煌。真乃烈火烹油，鮮花著錦之盛！",
    symbolism: "大觀園由省親而起，是大觀園繁華夢境的起點，也是賈家財政危機、盛極而衰的根源。",
    yearStatus: "一品盛世"
  },
  {
    title: "鮮花著錦 ‧ 怡紅詩宴",
    chapter: "第三十七、六十三回",
    extravaganceIndex: 85,
    description: "大觀園建立诗社（海棠社、桃花社），群芳齊聚，才華噴湧。在賈寶玉的生日晚上，大觀園中人在怡紅院開夜宴，行酒令、抽花簽。每一根花簽都暗喻了在座姑娘們的命運與性格，大家在純潔乾淨的青春夢境中享盡極致的美好與天真爛漫。",
    keyQuote: "『壽怡紅群芳開夜宴』。開壇共飲，極致風雅，忘卻世俗愁苦。",
    symbolism: "這是大觀園中最美好、最無瑕的黃金時代。青春在絕美的詩意中綻放，短暫地抵禦了外在世俗社會的腐朽與壓力。",
    yearStatus: "群芳吐艷"
  },
  {
    title: "風雨漸起 ‧ 抄檢大觀園",
    chapter: "第七十四回",
    extravaganceIndex: 45,
    description: "因為在園中撿到一個绣有春宮圖的香囊，王夫人大怒，挑起奸邪僕役，在深夜對大觀園各房丫鬟和小姐的住所進行了野蠻的抄家式強行搜檢。美好的大觀園從內部開始瓦解，晴雯被逐含冤而死，探春悲憤痛斥『百足之蟲，死而不僵』，敲響了悲劇的警鐘。",
    keyQuote: "探春冷笑道：『你們今日抄，明日抄，天天抄！可知這樣大族人家，若從外頭殺來，一時是殺不死的...必須先自家人自殺自滅起來，才能隳敗呢！』",
    symbolism: "象徵著大觀園內部世界秩序的崩壞。純潔的伊甸園被外部世俗的骯髒偏見、權力鬥爭徹底踐踏摧毀，走向分崩離析。",
    yearStatus: "家國微崩"
  },
  {
    title: "白茫茫大地 ‧ 萬境歸空",
    chapter: "第九十五至一百二十回",
    extravaganceIndex: 10,
    description: "元春溘然長逝，保護傘傾倒；隨後，賈府因包攬訴訟、重利盤剝等罪行，被朝廷降旨抄家，財產充公。林黛玉在寶玉成婚之夜焚稿斷癡情、淚盡夭亡；賈寶玉最終看破紅塵，在漫天大雪中，身披一襲硃紅斗篷，向父親作揖告別，出家當了和尚，歸於白茫茫大地。",
    keyQuote: "『落了片白茫茫大地真乾淨』。回首荒涼，繁華若夢，萬境俱歸於無。",
    symbolism: "完成了《紅樓夢》空、色、情、悟的終極哲學悲劇。繁華、美貌、權勢、才情，最終皆在大難臨頭時化為虛無，留下了永恆的生命自省。",
    yearStatus: "萬境歸空"
  }
];


let currentCharacterId = sessionStorage.getItem("savedCharacterId") || "daiyu";
let currentCharacterSubtab = "profile";
let currentColorsId = "黛色";
let currentFoodName = "茄鯗";
let currentTimelineIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  const urlParams = new URLSearchParams(window.location.search);
  
  const colorParam = urlParams.get('color');
  if (colorParam) {
    currentColorsId = colorParam;
  }

  const charParam = urlParams.get('char');
  if (charParam) {
    currentCharacterId = charParam;
    sessionStorage.setItem("savedCharacterId", charParam); 
  }
  //展廳一：群芳圖鑑
  if (document.getElementById("character-list")) {
    renderCharacterListList();
    selectCharacter(currentCharacterId);
  }

  //展廳二：古典色譜
  if (document.getElementById("color-list-container")) {
    renderColorButtons();
    selectColor(currentColorsId);
  }

  //展廳三：舌尖紅樓
  if (document.getElementById("food-plate-outer-loop")) {
    renderFoodPlates();
    selectFood(currentFoodName);
  }

  //展廳四：盛衰軌跡
  if (document.getElementById("prosperity-nodes-box")) {
    renderTimelineSVGNodes();
    selectTimelineStage(currentTimelineIndex);
  }
});


function renderCharacterListList() {
  const listContainer = document.getElementById("character-list");
  listContainer.innerHTML = "";

  CHARACTERS.forEach(char => {
    const btn = document.createElement("button");
    btn.id = "btn-char-" + char.id;
    btn.className = `flex-shrink-0 lg:w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all duration-300 cursor-pointer ${
      char.id === currentCharacterId 
        ? "bg-amber-950/20 border-amber-600/40 text-amber-300" 
        : "bg-stone-900/40 border-stone-850 text-stone-300 hover:border-stone-700 hover:bg-stone-905"
    }`;

    btn.onclick = () => selectCharacter(char.id);
    btn.innerHTML = `
      <div class="flex items-center gap-2.5">
        <span class="h-2 w-2 rounded-full" style="background-color: ${char.colorHex}"></span>
        <span class="font-serif font-medium text-sm md:text-base">${char.name}</span>
      </div>
      <i data-lucide="chevron-right" class="h-4 w-4 opacity-50 hidden lg:block"></i>
    `;
    listContainer.appendChild(btn);
  });
  if (typeof lucide !== 'undefined') lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
}

function selectCharacter(id) {
  currentCharacterId = id;
  sessionStorage.setItem("savedCharacterId", id);
  const char = CHARACTERS.find(c => c.id === id);
  if (!char) return;

  CHARACTERS.forEach(c => {
    const btn = document.getElementById("btn-char-" + c.id);
    if (btn) {
      if (c.id === id) {
        btn.className = "flex-shrink-0 lg:w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all duration-300 cursor-pointer bg-amber-950/20 border-amber-600/40 text-amber-300 scale-[1.02] ring-1 ring-amber-505/20";
      } else {
        btn.className = "flex-shrink-0 lg:w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all duration-300 cursor-pointer bg-stone-900/40 border-stone-850 text-stone-300 hover:border-stone-700 hover:bg-stone-905";
      }
    }
  });

  document.getElementById("char-name").innerText = char.name;
  document.getElementById("char-title").innerText = char.title;
  document.getElementById("char-residence-badge").innerHTML = `<i data-lucide="compass" class="h-3.5 w-3.5 text-amber-500 mr-1 inline"></i>居所：${char.residence.name}`;
  
  const poemBox = document.getElementById("char-poem");
  playTypewriter(poemBox, char.poem);
  
  const glow = document.getElementById("char-glow");
  glow.style.backgroundColor = char.colorHex;

  switchCharSubTab(currentCharacterSubtab);
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function switchCharSubTab(subtab) {
  currentCharacterSubtab = subtab;
  
  const tabs = ["profile", "residence", "items"];
  tabs.forEach(t => {
    const btn = document.getElementById("btn-sub-" + t);
    if (btn) {
      if (t === subtab) {
        btn.className = "subtab-btn flex items-center gap-2 px-5 py-3 border-b-2 text-sm transition-all cursor-pointer border-amber-500 text-amber-400 bg-stone-850/20";
      } else {
        btn.className = "subtab-btn flex items-center gap-2 px-5 py-3 border-b-2 text-sm transition-all cursor-pointer border-transparent text-stone-400 hover:text-stone-200";
      }
    }
  });

  const char = CHARACTERS.find(c => c.id === currentCharacterId);
  if (!char) return;

  const container = document.getElementById("char-subtab-container");
  container.innerHTML = "";

  if (subtab === "profile") {
    
    let secondaryColorBlock = "";
    if (char.secondaryColorName) {
      secondaryColorBlock = `
        <a href="../page2/page2.html?color=${encodeURIComponent(char.secondaryColorName)}" class="block p-4 bg-stone-950/40 border border-stone-850 rounded-xl flex items-center justify-between group hover:border-amber-600/50 hover:bg-stone-900/60 transition-all duration-300 cursor-pointer shadow-sm">
          <div class="flex items-center gap-3">
            <span class="h-5 w-5 rounded shadow flex-shrink-0" style="background-color: ${char.secondaryColorHex}"></span>
            <div class="text-xs">
              <span class="text-stone-500 font-serif block group-hover:text-amber-500/80 transition-colors">古典命運底色:</span>
              <span class="font-serif text-amber-400 font-semibold text-sm group-hover:text-amber-300 transition-colors">${char.secondaryColorName}</span>
            </div>
          </div>
          <div class="flex items-center gap-1 text-[10px] text-stone-600 group-hover:text-amber-500 font-sans tracking-widest transition-colors">
            前往色譜 <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i>
          </div>
        </a>
      `;
    }

    container.innerHTML = `
      <div class="space-y-4 animate-fade-in">
        <h4 class="text-xs uppercase tracking-widest text-stone-500 font-serif font-bold">【 人生風範 】</h4>
        <p class="text-stone-300 text-sm leading-relaxed">${char.description}</p>
        
        <!-- 使用 space-y-3 讓多個顏色區塊保持間距 -->
        <div class="space-y-3">
          <a href="../page2/page2.html?color=${encodeURIComponent(char.themeColorName)}" class="block p-4 bg-stone-950/40 border border-stone-850 rounded-xl flex items-center justify-between group hover:border-amber-600/50 hover:bg-stone-900/60 transition-all duration-300 cursor-pointer shadow-sm">
            <div class="flex items-center gap-3">
              <span class="h-5 w-5 rounded shadow flex-shrink-0" style="background-color: ${char.colorHex}"></span>
              <div class="text-xs">
                <span class="text-stone-500 font-serif block group-hover:text-amber-500/80 transition-colors">古典命運底色:</span>
                <span class="font-serif text-amber-400 font-semibold text-sm group-hover:text-amber-300 transition-colors">${char.themeColorName}</span>
              </div>
            </div>
            <div class="flex items-center gap-1 text-[10px] text-stone-600 group-hover:text-amber-500 font-sans tracking-widest transition-colors">
              前往色譜 <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i>
            </div>
          </a>
          
          <!-- 在這裡嵌入第二個顏色區塊 -->
          ${secondaryColorBlock}
        </div>
      </div>
    `;
  } else if (subtab === "residence") {
    container.innerHTML = `
      <div class="space-y-5 animate-fade-in flex flex-col">
        
        <div class="w-full space-y-4">
          <div class="flex items-center gap-2">
            <i data-lucide="home" class="h-4.5 w-4.5 text-amber-500"></i>
            <h4 class="text-base font-serif font-semibold text-amber-200">${char.residence.name}</h4>
          </div>
          <p class="text-stone-300 text-sm leading-relaxed">${char.residence.description}</p>
          <div class="p-4 bg-amber-950/5 border border-amber-900/10 rounded-xl">
            <strong class="text-xs text-amber-600 uppercase block mb-1 font-serif">氣息意境</strong>
            <p class="text-xs text-stone-400 font-serif italic">${char.residence.vibe}</p>
          </div>
        </div>
        
        <div class="w-full flex-shrink-0 mt-2">
          <div class="rounded-xl overflow-hidden border border-stone-800 bg-stone-900/50 w-full aspect-video relative flex items-center justify-center shadow-inner">
            ${char.residence.image 
              ? `<img src="${char.residence.image}" alt="${char.residence.name}" class="w-full h-full object-cover opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-500 cursor-pointer">` 
              : `<span class="text-stone-600 text-xs font-serif">暫無圖片資料</span>`
            }
          </div>
        </div>

      </div>
    `;
  } else if (subtab === "items") {
    const itemCards = char.featuredItems.map(item => `
      <div class="p-4 bg-stone-950/40 border border-stone-850 rounded-xl space-y-1">
        <span class="text-xs font-serif font-semibold text-amber-300 block">${item.name}</span>
        <span class="text-[10px] text-stone-500 font-sans block uppercase font-medium tracking-wide">象徵：${item.symbolism}</span>
        <p class="text-stone-300 text-xs leading-relaxed mt-2 font-sans">${item.description}</p>
      </div>
    `).join("");

    container.innerHTML = `
      <div class="space-y-4 animate-fade-in">
        <h4 class="text-xs uppercase tracking-widest text-stone-500 font-serif font-bold">【 精選命運與靈性宿品 】</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${itemCards}
        </div>
      </div>
    `;
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderColorButtons() {
  const container = document.getElementById("color-list-container");
  container.innerHTML = "";

  CLASSICAL_COLORS.forEach(color => {
    const btn = document.createElement("button");
    btn.id = "btn-color-" + color.name;
    btn.className = `flex items-center justify-between p-3 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
      color.name === currentColorsId
        ? "bg-stone-850/60 border-amber-600/30 ring-1 ring-amber-500/20"
        : "bg-stone-950/30 border-stone-850 hover:border-stone-750"
    }`;
    btn.onclick = () => selectColor(color.name);

    btn.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="h-7 w-7 rounded-lg border shadow-sm transition-transform" style="background-color: ${color.hex}"></span>
        <div>
          <span class="text-xs font-serif font-semibold text-amber-100 block">${color.name}</span>
          
        </div>
      </div>
      <span class="text-[10px] font-mono text-stone-500">${color.hex}</span>
    `;
    container.appendChild(btn);
  });
}

function selectColor(colorName) {
  currentColorsId = colorName;
  const col = CLASSICAL_COLORS.find(c => c.name === colorName);
  if (!col) return;

  CLASSICAL_COLORS.forEach(c => {
    const btn = document.getElementById("btn-color-" + c.name);
    if (btn) {
      if (c.name === colorName) {
        btn.className = "flex items-center justify-between p-3 rounded-xl border transition-all duration-300 cursor-pointer text-left bg-stone-850/60 border-amber-500/50 ring-1 ring-amber-500/20 scale-[1.01]";
      } else {
        btn.className = "flex items-center justify-between p-3 rounded-xl border transition-all duration-300 cursor-pointer text-left bg-stone-950/30 border-stone-850 hover:border-stone-750";
      }
    }
  });

  const detailCard = document.getElementById("color-detail-card");
  if (detailCard) {
    detailCard.style.background = `linear-gradient(135deg, ${col.hex}4D 0%, rgba(28, 25, 23, 0.9) 70%)`; 
    detailCard.style.borderColor = col.hex + "66";     
    detailCard.style.boxShadow = `0 15px 40px -10px ${col.hex}40, inset 0 1px 0 0 ${col.hex}4D`; 
  }

  document.getElementById("detail-color-indicator").style.backgroundColor = col.hex;
  document.getElementById("detail-color-name").innerText = col.name;
  document.getElementById("detail-color-hex").innerText = col.hex;
  document.getElementById("detail-color-origin").innerText = col.origin;
  document.getElementById("detail-color-hint").innerText = col.personalityHint;
  document.getElementById("detail-color-apparel").innerText = col.exampleApparel;

  const badgeContainer = document.getElementById("detail-color-characters");
  badgeContainer.innerHTML = col.characters.map(charName => {
    const characterData = CHARACTERS.find(c => c.name === charName);
    const charId = characterData ? characterData.id : "";

    return `
      <a href="../page1/page1.html?char=${charId}" class="group flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full font-serif font-medium border border-stone-800 bg-stone-950 text-amber-400 hover:bg-amber-900/40 hover:border-amber-500/50 hover:text-amber-200 transition-all cursor-pointer shadow-sm">
        ${charName}
        <i data-lucide="external-link" class="h-3 w-3 opacity-70 group-hover:opacity-100 transition-opacity"></i>
      </a>
    `;
  }).join("");

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function switchDietView(viewId) {
  const tableSec = document.getElementById("diet-view-table-section");
  const netSec = document.getElementById("diet-view-network-section");
  const tabTable = document.getElementById("diet-tab-table");
  const tabNet = document.getElementById("diet-tab-network");

  if (viewId === "table") {
    tableSec.classList.remove("hidden");
    netSec.classList.add("hidden");

    tabTable.className = "flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-serif transition-all cursor-pointer bg-amber-900/40 text-amber-400 font-semibold border border-amber-800/40 shadow-inner";
    tabNet.className = "flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-serif transition-all cursor-pointer text-stone-400 hover:text-stone-250 border border-transparent";
  } else {
    tableSec.classList.add("hidden");
    netSec.classList.remove("hidden");

    tabTable.className = "flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-serif transition-all cursor-pointer text-stone-400 hover:text-stone-250 border border-transparent";
    tabNet.className = "flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-serif transition-all cursor-pointer bg-amber-900/40 text-amber-400 font-semibold border border-amber-800/40 shadow-inner";
    
    if (window.Flourish && typeof window.Flourish.init === "function") {
      try {
        window.Flourish.init();
      } catch(e) {}
    }
  }
}

function renderFoodPlates() {
  const outerLoop = document.getElementById("food-plate-outer-loop");
  outerLoop.innerHTML = "";

  const total = RED_CHAMBER_FOODS.length;
  RED_CHAMBER_FOODS.forEach((food, index) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    const radius = 115;
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);

    const plateBtn = document.createElement("button");
    plateBtn.id = "btn-food-" + food.name;
    plateBtn.className = `absolute h-18 w-18 md:h-20 md:w-20 rounded-full border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer p-1.5 shadow-md ${
      food.name === currentFoodName
        ? "bg-amber-950/40 border-amber-500 scale-110 ring-2 ring-amber-500/30 z-20"
        : "bg-stone-900 border-stone-850 hover:border-stone-600 hover:bg-stone-850 z-10"
    }`;
    plateBtn.style.left = "calc(50% - 40px)";
    plateBtn.style.top = "calc(50% - 40px)";
    plateBtn.style.transform = `translate(${x}px, ${y}px)`;

    plateBtn.onclick = () => selectFood(food.name);

    plateBtn.innerHTML = `
      <div class="h-2 w-2 rounded-full absolute top-1.5" style="background-color: ${food.name === currentFoodName ? '#ea580c' : '#78716c'}"></div>
      <span class="text-xs font-serif font-semibold text-stone-300 mt-1 food-name-span transition-colors">${food.name}</span>
    `;

    outerLoop.appendChild(plateBtn);
  });
}

function selectFood(foodName) {
  currentFoodName = foodName;
  const food = RED_CHAMBER_FOODS.find(f => f.name === foodName);
  if (!food) return;

  RED_CHAMBER_FOODS.forEach((f, index) => {
    const btn = document.getElementById("btn-food-" + f.name);
    if (btn) {
      const isSelected = f.name === foodName;
      const total = RED_CHAMBER_FOODS.length;
      const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
      const radius = isSelected ? 120 : 115;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);

      btn.style.transform = `translate(${x}px, ${y}px)`;
      if (isSelected) {
        btn.className = "absolute h-18 w-18 md:h-20 md:w-20 rounded-full border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer p-1.5 shadow-md bg-amber-950/40 border-amber-500 scale-110 ring-2 ring-amber-500/30 z-20";
        btn.querySelector(".food-name-span").className = "text-xs font-serif font-semibold text-amber-400 text-sm food-name-span transition-colors mt-1";
        btn.querySelector(".h-2").style.backgroundColor = "#ea580c";
      } else {
        btn.className = "absolute h-18 w-18 md:h-20 md:w-20 rounded-full border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer p-1.5 shadow-md bg-stone-900 border-stone-850 hover:border-stone-600 hover:bg-stone-850 z-10";
        btn.querySelector(".food-name-span").className = "text-xs font-serif font-semibold text-stone-300 food-name-span transition-colors mt-1";
        btn.querySelector(".h-2").style.backgroundColor = "#78716c";
      }
    }
  });

  document.getElementById("food-name").innerText = food.name;
  document.getElementById("food-atmosphere").innerText = food.atmosphere;
  document.getElementById("food-character-badge").innerText = food.association;
  document.getElementById("food-quote").innerText = food.originQuote;
  document.getElementById("food-description").innerText = food.description;
  document.getElementById("food-recipe").innerText = food.recipeBrief;

  const starsContainer = document.getElementById("food-stars-container");
  starsContainer.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const star = document.createElement("i");
    star.setAttribute("data-lucide", "award");
    star.className = `h-4.5 w-4.5 ${i < food.extravagance ? 'text-amber-500 fill-current' : 'text-stone-700'}`;
    starsContainer.appendChild(star);
  }

  const ingContainer = document.getElementById("food-ingredients-container");
  ingContainer.innerHTML = food.ingredients.map(ing => `
    <span class="text-xs text-stone-300 bg-stone-900 px-2.5 py-1 rounded border border-stone-850 flex items-center gap-1 font-sans">
      <i data-lucide="leaf" class="h-3 w-3 text-emerald-600"></i>
      ${ing}
    </span>
  `).join("");

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderTimelineSVGNodes() {
  const nodesBox = document.getElementById("prosperity-nodes-box");
  nodesBox.innerHTML = "";

  const tabsIndicator = document.getElementById("prosperity-tabs-indicator");
  tabsIndicator.innerHTML = "";

  TIMELINE_EVENTS.forEach((ev, idx) => {
    const btn = document.createElement("button");
    btn.className = "relative h-full flex flex-col items-center justify-center cursor-pointer pointer-events-auto group focus:outline-none";
    btn.onclick = () => selectTimelineStage(idx);

    const isSelected = idx === currentTimelineIndex;
    btn.innerHTML = `
      <div class="h-6 w-6 rounded-full border-2 border-stone-900 flex items-center justify-center transition-all duration-300 ${
        isSelected ? 'bg-amber-500 scale-125 shadow-lg shadow-amber-500/40' : 'bg-stone-800 group-hover:bg-stone-700'
      }">
        <span class="text-[9px] font-mono leading-none font-bold ${isSelected ? 'text-stone-950':'text-stone-400'}">${idx+1}</span>
      </div>
      <span class="absolute bottom-1 text-[8px] font-serif text-stone-500 mt-2 truncate max-w-[65px] h-[12px] overflow-hidden">${ev.yearStatus}</span>
    `;
    nodesBox.appendChild(btn);

    const tabSelect = document.createElement("button");
    tabSelect.onclick = () => selectTimelineStage(idx);
    tabSelect.className = `py-1.5 px-1 rounded text-center font-serif text-[10px] md:text-xs transition-colors cursor-pointer ${
      isSelected ? 'bg-amber-900/40 text-amber-400 border border-amber-800/40 font-medium' : 'bg-stone-950/40 text-stone-500 border border-stone-850 hover:text-stone-300'
    }`;
    tabSelect.innerText = ev.yearStatus;
    tabsIndicator.appendChild(tabSelect);
  });
}

function selectTimelineStage(index) {
  if (index < 0 || index >= TIMELINE_EVENTS.length) return;
  currentTimelineIndex = index;

  const ev = TIMELINE_EVENTS[index];

  renderTimelineSVGNodes();

  const detailRoom = document.getElementById("timeline-event-content");
  detailRoom.innerHTML = `
    <div class="animate-fade-in space-y-4">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800 pb-3">
        <div>
          <span class="text-[10px] text-amber-500 font-mono tracking-widest uppercase block mb-1">典籍章名：${ev.chapter}</span>
          <h2 class="text-2xl font-serif text-amber-250 tracking-wider font-semibold">${ev.title}</h2>
        </div>
        <div class="flex flex-col items-end flex-shrink-0">
          <span class="text-[9px] text-stone-500 uppercase font-semibold">家族繁華/奢侈點數</span>
          <div class="h-2 w-28 bg-stone-900 rounded-full overflow-hidden mt-1 border border-stone-800">
            <div class="h-full bg-gradient-to-r from-amber-600 to-rose-600 rounded-full transition-all duration-700" style="width: ${ev.extravaganceIndex}%"></div>
          </div>
        </div>
      </div>

      <div class="p-4 bg-stone-950/40 border border-stone-850 rounded-xl relative">
        <strong id="quote-marker" class="text-[10px] text-stone-500 font-bold tracking-wider block mb-1 uppercase">【 原文精彩片段 】</strong>
        <p class="text-sm text-stone-200 font-serif italic leading-relaxed font-medium">「 ${ev.keyQuote} 」</p>
      </div>

      <div class="space-y-4">
        <div>
          <h4 class="text-xs uppercase tracking-widest text-stone-500 font-bold mb-1 font-serif">【 歷史情境分析 】</h4>
          <p class="text-stone-300 text-sm leading-relaxed">${ev.description}</p>
        </div>
        <div>
          <h4 class="text-xs uppercase tracking-widest text-stone-500 font-bold mb-1 font-serif">【 命運動亂暗示與象徵 】</h4>
          <p class="text-stone-300 text-sm leading-relaxed">${ev.symbolism}</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById("timeline-pagination-text").innerText = `展程 ${index + 1} / ${TIMELINE_EVENTS.length}`;

  const prevBtn = document.getElementById("btn-timeline-prev");
  const nextBtn = document.getElementById("btn-timeline-next");

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === TIMELINE_EVENTS.length - 1;

  prevBtn.className = `text-xs font-serif px-3 py-2 rounded-lg border transition-all cursor-pointer ${
    index === 0 ? 'border-stone-900 text-stone-700 pointer-events-none' : 'border-stone-800 text-stone-300 hover:bg-stone-850'
  }`;

  nextBtn.className = `text-xs font-serif px-3 py-2 rounded-lg border transition-all cursor-pointer ${
    index === TIMELINE_EVENTS.length - 1 ? 'border-stone-900 text-stone-700 pointer-events-none' : 'border-stone-800 text-stone-300 hover:bg-stone-850'
  }`;
}

function navigateTimeline(direction) {
  const nextIdx = currentTimelineIndex + direction;
  selectTimelineStage(nextIdx);
}

document.addEventListener("DOMContentLoaded", () => {
  const glowLayer = document.createElement('div');
  glowLayer.style.position = 'fixed';
  glowLayer.style.top = '0';
  glowLayer.style.left = '0';
  glowLayer.style.width = '100vw';
  glowLayer.style.height = '100vh';
  glowLayer.style.pointerEvents = 'none';
  glowLayer.style.zIndex = '9999';
  glowLayer.style.transition = 'background 0.1s ease';
  document.body.appendChild(glowLayer);

  document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    glowLayer.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(251, 191, 36, 0.04), transparent 40%)`;
  });
});

let typewriterTimer;

function playTypewriter(element, lines) {
  element.innerHTML = "";
  clearTimeout(typewriterTimer);

  let lineIndex = 0;
  let charIndex = 0;

  function typeNextChar() {
    if (lineIndex >= lines.length) return;

    if (charIndex === 0) {
      const p = document.createElement("p");
      p.className = "text-sm text-stone-200 font-serif leading-relaxed font-semibold min-h-[24px]";
      element.appendChild(p);
    }

    const currentP = element.lastElementChild;
    currentP.innerHTML += lines[lineIndex][charIndex];
    charIndex++;

    if (charIndex < lines[lineIndex].length) {
      typewriterTimer = setTimeout(typeNextChar, 70); 
    } else {
      lineIndex++;
      charIndex = 0;
      typewriterTimer = setTimeout(typeNextChar, 400); 
    }
  }

  typeNextChar();
}