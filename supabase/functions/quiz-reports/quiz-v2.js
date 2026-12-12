/* 原创情境选择题；网络人设趣味探索，非心理诊断量表。 */
(function(root){
  const types=[
  {
    "id": "gravity",
    "name": "重力系",
    "en": "GRAVITY",
    "color": "#7152b9",
    "bg": "#e9e1ff",
    "symbol": "◎",
    "tag": "爱意有重量，也想被坚定选择",
    "keywords": [
      "浓烈",
      "执着",
      "唯一感"
    ],
    "intro": "你对重要关系的投入常常很深，也格外在意自己是否被坚定地选择。一点温柔可能被你记很久，关系的不确定也容易占据很多心力。",
    "strength": "你愿意认真回应感情，不轻易把重要的人当作可有可无的过客。清楚边界后，这份专注可以成为长期经营的动力。",
    "friction": "投入越多，你可能越难承受对方暂时把注意力放在别处，容易用反复确认换取短暂安心。浓烈的爱意也需要给彼此留出自主空间。",
    "need": "清楚的态度、可兑现的约定，以及双方都愿意承担的投入。",
    "phrase": "“我很珍惜我们，也想知道，你愿意用什么方式一起经营这段关系？”",
    "action": "把最在意的一项期待说具体，例如“临时改变约定时，请提前告诉我”，给对方可回应的空间。",
    "measure": "感情投入的强度、对唯一感的重视，以及难以放下的执着；与守护系的实际照料、依赖系的日常陪伴需求分别观察。"
  },
  {
    "id": "buoyancy",
    "name": "浮力系",
    "en": "BUOYANCY",
    "color": "#207a83",
    "bg": "#daf2ee",
    "symbol": "◡",
    "tag": "可以靠近，也保有自己的轻盈",
    "keywords": [
      "松弛",
      "自由",
      "不强求"
    ],
    "intro": "你可以享受一段关系，也希望彼此仍能自由呼吸。你不习惯用紧密捆绑证明在意，更倾向让感情以舒服的节奏自然发生。",
    "strength": "你较少把每一次关心变成需要偿还的负担，也愿意让对方拥有自己的生活。适度的松弛让相处更有余地。",
    "friction": "当你很少解释自己的投入方式，对方可能误以为你随时都能离开。给空间之外，也需要把真实的在意说清楚。",
    "need": "轻松的日常、允许偶尔出错的关系，以及不把每件小事都升级的沟通。",
    "phrase": "“我希望我们轻松一点，但这件事我也想认真聊十分钟。”",
    "action": "下一次想用玩笑带过难受时，先用一句话描述真实感受，再决定是否需要解决。",
    "measure": "关系中的松弛、不强求和独立空间；它与轻浮系的调情、玩笑和营造暧昧感并不是同一件事。"
  },
  {
    "id": "signal",
    "name": "电波系",
    "en": "SIGNAL",
    "color": "#6952b3",
    "bg": "#eee6ff",
    "symbol": "ϟ",
    "tag": "有自己的频道，也等待同频的人",
    "keywords": [
      "独特",
      "跳跃",
      "私人世界"
    ],
    "intro": "你的想法和表达可能有一套独有的逻辑。别人眼里平常的细节，会被你连成奇妙的联想；遇到能接住这种跳跃的人，你会格外珍惜。",
    "strength": "你能为相处带来新视角和创造力，让交流不止停留在“今天吃什么”。被你理解，会有一种被认出来的感觉。",
    "friction": "当对方没有接住暗号，你可能很快判断“我们不是一路人”，忽略了表达方式不同也可能慢慢磨合。",
    "need": "有来有往的交流、对兴趣的尊重，以及愿意追问而不是急着否定的人。",
    "phrase": "“我刚才那个说法有点跳，我真正想表达的是……”",
    "action": "把一个只有自己懂的暗示翻译成直接的话，看看对方能否在更清楚的信息下回应你。",
    "measure": "独特而跳跃的联想、私人化的表达，以及对同频理解的重视；并非只要爱聊天就属于电波系。"
  },
  {
    "id": "ocean",
    "name": "深海系",
    "en": "DEEP SEA",
    "color": "#295278",
    "bg": "#dfeaf7",
    "symbol": "≈",
    "tag": "表面安静，心里有很深的回声",
    "keywords": [
      "内敛",
      "细腻",
      "慢慢信任"
    ],
    "intro": "你的感受常常比说出口的多。你倾向先在心里整理，再选择合适的时机让重要的人看见。",
    "strength": "你对关系的理解有层次，也愿意认真消化彼此经历过的事情。建立信任后，你的表达往往很真诚。",
    "friction": "沉默有时会被误读成冷淡。你想等想清楚再说，对方却可能在等待里越来越不确定。",
    "need": "不被逼迫的表达空间，以及对方愿意听完、允许停顿的耐心。",
    "phrase": "“我现在还没整理好，但我在意这件事。我想明晚再和你聊。”",
    "action": "不用一次讲清全部，先告诉对方“我有感受，需要一点时间”，并约定重新沟通的时间。",
    "measure": "外在平静与内在情绪深度之间的落差，以及把感受留在心里消化的习惯。"
  },
  {
    "id": "moon",
    "name": "月光系",
    "en": "MOONLIGHT",
    "color": "#76608b",
    "bg": "#eee4f4",
    "symbol": "☾",
    "tag": "温柔地照见你，也保留一点距离",
    "keywords": [
      "温柔",
      "克制",
      "距离感"
    ],
    "intro": "你愿意给人理解和安慰，却不一定愿意把整个自己交出去。你的善意是真实的，对距离和私人空间的需要也同样真实。",
    "strength": "你能够温和地陪伴，不急着占有或要求回报，也常能给对方恰到好处的理解。",
    "friction": "当你习惯照顾别人，却始终不让对方靠近自己的需要，关系可能停在单向理解里。温柔不代表你必须永远难以触及。",
    "need": "对个人节奏的尊重、无需立刻交出全部的信任，以及适度而不逼迫的靠近。",
    "phrase": "“我愿意陪你，也需要一些独处。不是你做错了什么，我想按自己的节奏更靠近。”",
    "action": "在一次倾听之后，也分享一件自己的小事，让对方有机会认识提供温柔的你。",
    "measure": "温柔陪伴与克制距离同时存在的倾向；与守护系主动承担、解决实际问题分开观察。"
  },
  {
    "id": "landmine",
    "name": "地雷系",
    "en": "SENSITIVE",
    "color": "#af466f",
    "bg": "#f9e0eb",
    "symbol": "✳",
    "tag": "细微的信号，可能掀起很大的情绪",
    "keywords": [
      "敏感",
      "起伏",
      "确认感"
    ],
    "intro": "你可能对关系信号特别敏感，外在看起来平常的小变化，也会在你心里激起明显波动。这里仅观察互动中的反应，不把穿搭风格或健康状况当作判断依据。",
    "strength": "你能很快察觉互动里的变化，也常比别人更早发现需要被关心的情绪。",
    "friction": "受到触动时，情绪可能先于解释出现。还没有确认对方的意思，你就已经经历了一次很真实的委屈或生气。",
    "need": "稳定而清晰的回应、可理解的边界，以及能够直接询问而不被嘲笑的氛围。",
    "phrase": "“我注意到今天聊天少了，有些不安。你是忙，还是有事情想和我说？”",
    "action": "把“我观察到了什么”和“我猜测这意味着什么”分开写，再用一个具体问题求证。",
    "measure": "因细微信号被迅速触动的情绪起伏；与郁娇系偏向持续低落、自我内耗的表现作区分。"
  },
  {
    "id": "utsu",
    "name": "郁娇系",
    "en": "HIDDEN NEEDS",
    "color": "#6d6685",
    "bg": "#e9e6f2",
    "symbol": "☁",
    "tag": "难过留给自己，仍想被温柔接住",
    "keywords": [
      "低落",
      "内耗",
      "渴望理解"
    ],
    "intro": "关系里的失落容易在你心里停留，你也可能先怀疑是不是自己不够好。你想得到理解，却常把脆弱藏起来。这里借用网络角色标签，不用于判断抑郁或其他健康状况。",
    "strength": "你能留意到那些没有被轻松化解的感受，也较能体会一个人欲言又止、想被接住的时刻。",
    "friction": "如果总把相处的不顺归到自己身上，或等待对方读懂没有说出的需要，内耗就可能持续下去。",
    "need": "被允许提出请求，以及提出后能得到真诚回应的体验。",
    "phrase": "“我嘴上说没事，其实有点失落。我希望你今天能多陪我聊一会儿。”",
    "action": "挑一件小事练习直接请求，例如“今晚可以陪我散步吗”，让被理解从可见的需要开始。",
    "measure": "关系失落后持续的低落、自我否定，以及想被理解却不容易表达需要的矛盾。"
  },
  {
    "id": "tsunkure",
    "name": "傲沉系",
    "en": "GUARDED HEART",
    "color": "#477461",
    "bg": "#deeee6",
    "symbol": "◇",
    "tag": "话先变硬，心却在事后往下沉",
    "keywords": [
      "嘴硬",
      "自责",
      "反复回想"
    ],
    "intro": "你有时会先用强硬或冷淡保护自己，事后却又反复回想，担心自己的话伤到了在意的人。比起单纯的害羞，强硬之后的自责更能描述你的矛盾。",
    "strength": "你能回头看见自己的表达对别人造成的影响，也有把后悔转化为修复行动的可能。",
    "friction": "如果自责一直留在心里，对方只接收到强硬，你则独自承担后悔，误解就容易持续。",
    "need": "允许你放下防御的氛围，以及能把道歉、在意和真实需要直接说出的机会。",
    "phrase": "“刚才我说得很冲，后来一直后悔。那不是我真正想表达的，我其实很在意你。”",
    "action": "挑出一句让你后悔的话，用“刚才的表达＋真实感受＋具体请求”重新说一遍。",
    "measure": "先强硬或嘴硬、之后消沉和自责的先后过程；不只观察是否口是心非或容易害羞。"
  },
  {
    "id": "clear",
    "name": "清醒系",
    "en": "CLARITY",
    "color": "#99723a",
    "bg": "#f7ecd6",
    "symbol": "◈",
    "tag": "心动的时候，也记得自己",
    "keywords": [
      "边界",
      "判断",
      "自我照顾"
    ],
    "intro": "你允许自己心动，也会观察这段相处是否适合。你倾向把感受和现实放在一起看，不只依赖一时的热烈。",
    "strength": "你能辨认自己的底线，愿意讨论边界和长期是否合适，也较少把所有生活重心都交给一段关系。",
    "friction": "太快进入评估模式时，对方可能还没感受到你的喜欢，就先感到了被审视。理性也需要温度来传达。",
    "need": "边界被尊重、期待能商量，以及双方都保有自己的生活。",
    "phrase": "“我很喜欢和你相处，同时也想把彼此在意的边界聊清楚。”",
    "action": "提出一条边界时，也补上一个积极意愿，例如“我需要独处，但很期待周六和你见面”。",
    "measure": "心动时仍保有自我判断、现实考虑和边界意识；不把理性视为没有感情。"
  },
  {
    "id": "guard",
    "name": "守护系",
    "en": "CARE",
    "color": "#ad6b3a",
    "bg": "#ffe7d6",
    "symbol": "⌂",
    "tag": "把喜欢，做成日常的小事",
    "keywords": [
      "照顾",
      "责任",
      "行动"
    ],
    "intro": "你很自然地想让在意的人过得好一点。提醒吃饭、记住安排、在忙乱时搭一把手，都是你的表达方式。",
    "strength": "你善于发现实际需要，也愿意把时间花在具体的照顾上。你的关心常常让人感到踏实。",
    "friction": "当“帮忙”慢慢变成替对方决定，你容易疲惫，对方也可能失去参与感。被需要不应成为你唯一的价值来源。",
    "need": "照顾被看见、责任能共同承担，以及你也可以休息的空间。",
    "phrase": "“我愿意帮你。你希望我陪着、给建议，还是一起处理其中一件事？”",
    "action": "提供帮助前先问对方需要什么，同时保留一项今天只为自己安排的事。",
    "measure": "主动照顾、承担责任和解决实际困难的倾向；不以替别人做所有决定作为理想表现。"
  },
  {
    "id": "depend",
    "name": "依赖系",
    "en": "CLOSENESS",
    "color": "#a95c51",
    "bg": "#fce4df",
    "symbol": "∞",
    "tag": "分享日常，就是靠近的方式",
    "keywords": [
      "亲密",
      "分享",
      "共同参与"
    ],
    "intro": "你喜欢把小事分享给重要的人，也享受生活里有很多“我们”。稳定的联系和共同经历，会让你感到亲近。",
    "strength": "你愿意邀请对方进入生活，不吝于分享和回应，让关系有持续的互动与参与感。",
    "friction": "如果把每一次独处都理解为疏远，你可能越来越难安心。亲密也需要给彼此留下独立活动的余地。",
    "need": "可预期的联系、共同安排，以及对方愿意说明需要空间的原因。",
    "phrase": "“我喜欢和你分享日常。我们能不能商量一个都舒服的联系节奏？”",
    "action": "除了约定一次共同活动，也为自己安排一次喜欢的独立活动，让安全感有多个来源。",
    "measure": "通过频繁联系、共享日常和对方的回应获得安定感；与重力系追求唯一感、浓烈执着的侧重点不同。"
  },
  {
    "id": "flirt",
    "name": "轻浮系",
    "en": "PLAYFUL SPARK",
    "color": "#b46a31",
    "bg": "#fff0cf",
    "symbol": "✦",
    "tag": "暧昧很拿手，认真却不一定直说",
    "keywords": [
      "玩味",
      "暧昧",
      "轻快表达"
    ],
    "intro": "你可能很会制造心动的气氛，用打趣、夸赞和轻快的互动拉近距离。不过把气氛聊热，与清楚表达承诺，是两件不同的事；这里不据此判断忠诚或品格。",
    "strength": "你愿意创造惊喜，也容易让普通相处变得有趣。你的主动和幽默，能让关系多一些活力。",
    "friction": "当认真和玩笑的界线不清楚，对方可能难以判断你的真实意图。新鲜感也需要与清楚的约定一起存在。",
    "need": "有趣的互动、明确的相处边界，以及能直说是否认真的交流。",
    "phrase": "“我会开玩笑，但这句话是认真的：我想继续了解你。”",
    "action": "在一次轻松互动之后，补上一句不带玩笑的真实态度，给对方可以信任的信息。",
    "measure": "轻快调情、玩味表达与对严肃表态的回避；不将它与有边界感、不给关系施压的浮力系混为一谈。"
  }
];
  const questions=[
  {
    "id": "cancel-date",
    "scene": "约会变化",
    "text": "你已经出门，对方却临时取消了今晚的约会，只说“今天不太方便”。你更可能怎么做？",
    "options": [
      {
        "text": "先问清取消的原因，还想确认对方是不是仍然很想见我。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "问能不能晚点通个电话，不见面也想有一点陪伴。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "先问是不是遇到了麻烦，看看有什么能帮忙处理。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "回一句“先照顾好自己”，把今晚留给自己，不再追问。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "表面说“好，下次吧”，回去后独自反复想这次取消。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "说“没事”，却逐渐怀疑是不是和我见面让人觉得麻烦。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      }
    ]
  },
  {
    "id": "sharp-remark",
    "scene": "争执之后",
    "text": "聊天时你语气有点重，对方停了几秒，说“你刚才那句话让我不舒服”。你接下来会？",
    "options": [
      {
        "text": "先放软语气听对方说，但暂时不讲自己刚才为什么难受。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "先停下来，等独处时理顺感受，再找机会解释。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "很快觉得是自己又把事情弄坏了，之后也没什么心情说话。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "脱口而出“我不是那个意思”，越解释越硬，事后又很后悔。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "立刻觉得自己的委屈也没被看见，语气和情绪一起上来。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "问清哪句话伤到了对方，先想办法把这个误会补上。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      }
    ]
  },
  {
    "id": "unanswered",
    "scene": "等待回应",
    "text": "你认真分享了一件事，对方看过后只回了一个表情，接着去忙别的了。你会？",
    "options": [
      {
        "text": "回一句“行，你忙”，看起来不在乎，之后却后悔太冷淡。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "马上问“你是不是不想听”，很难压住当下的失落。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "等对方不忙时，直接说我想要的是认真听完，而不只是表情。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "先去做自己的事，等有别的想聊的内容时再自然接上。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "也回个表情结束聊天，把没说完的感受先留在心里。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "不再继续讲，想着可能自己的分享本来就没什么意思。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      }
    ]
  },
  {
    "id": "public-joke",
    "scene": "公开场合",
    "text": "聚会时，对方拿你的一件小糗事开玩笑，大家笑了起来。你当下更可能？",
    "options": [
      {
        "text": "觉得只是一个插曲，换个话题后就继续玩，不想再追究。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "顺势开个更俏皮的玩笑，把对方也拉进这个互动里。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "把这件事编成一个离奇的角色设定，用自己的怪梗接住。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "硬邦邦地反击一句，回去后又担心自己让对方下不来台。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "笑不出来，马上表现出不高兴，希望对方当场意识到。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "直接说这个话题让我不舒服，哪怕现场会安静一下。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      }
    ]
  },
  {
    "id": "separate-weekend",
    "scene": "独处与陪伴",
    "text": "周末你想约对方，对方却说想一个人过，暂时也没有补约的打算。你会？",
    "options": [
      {
        "text": "想知道为什么宁愿独处也不见我，需要一个更确定的解释。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "问能不能保留十分钟通话，完全不联系会让我有点不踏实。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "说明我原本的期待，再约定彼此都能接受的见面频率。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "理解这种需要，立刻安排自己的周末，不急着把下次定下来。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "半开玩笑地说“那我去找别的乐子啦”，看看对方的反应。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "提议各自过一天，再交换一份“独处探险报告”，也算连接。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      }
    ]
  },
  {
    "id": "ambiguous-invite",
    "scene": "暧昧试探",
    "text": "你想约一个有好感的人，对方问“怎么突然想见我？”你最自然的回答是？",
    "options": [
      {
        "text": "“觉得你可能需要放松一下。不过你想独处也完全可以。”",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "“因为今天的我很好看，不见一下可惜了。”先把气氛聊热。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "“我给你留了一个现场才能解锁的隐藏剧情。”用自己的暗号邀约。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "“我最近一直想见你，也希望你能专门为我留出这段时间。”",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "“没什么大事，就是想和你一起吃饭、待一会儿。”",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "“你不是说最近很累吗，想带你吃点好的，顺便听你聊聊。”",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      }
    ]
  },
  {
    "id": "busy-month",
    "scene": "忙碌阶段",
    "text": "对方接下来一个月会很忙，能分给你的时间明显减少。你首先会做什么？",
    "options": [
      {
        "text": "商量一个固定的小联系，比如每天睡前说几句话。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "记下对方最忙的时间，想办法分担吃饭、跑腿等小事。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "告诉对方需要时可以找我，同时不把自己的生活完全挪过去。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "不主动增加压力，把想念写下来，等对方有空再慢慢说。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "尽量不打扰，却会越来越觉得自己的需要不值得被提起。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "确认这段时间自己在对方心里的位置，会不会也跟着退后。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      }
    ]
  },
  {
    "id": "hard-day",
    "scene": "难过的一晚",
    "text": "晚上对方说“今天很糟，但我现在也说不清”。你更可能给出哪种回应？",
    "options": [
      {
        "text": "分享一段自己相似的经历，用更深一点的交流接近对方。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "很想安慰，却担心说错，最后只发几句试探的关心。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "说“早跟你说别太逞强”，发出去后又懊恼自己不够温柔。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "因为对方不愿说清楚而着急，很快追问是不是也在躲着我。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "“我能替你做哪件事？要不要我帮你把明天的安排理一理？”",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "“不想说也没关系，我陪你坐会儿，之后再各自休息。”",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      }
    ]
  },
  {
    "id": "need-space",
    "scene": "关系节奏",
    "text": "对方说“最近有点太黏了，我想把联系减少一些”。你听完最可能？",
    "options": [
      {
        "text": "马上觉得自己被推开了，急着追问这是不是分开的前兆。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "问清“减少”具体指什么，同时说出我能够接受的范围。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "同意各自松一松，联系自然减少也不急着给它下结论。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "先接受这个安排，真实的难受等自己想清楚后再表达。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "答应少联系，之后很长时间都在想是不是自己太令人厌烦。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "说“随便，我本来也没多想聊”，挂掉后却开始自责。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      }
    ]
  },
  {
    "id": "missed-hint",
    "scene": "暗示落空",
    "text": "你精心发了一条带暗示的动态，对方却只评论“照片拍得不错”。你会？",
    "options": [
      {
        "text": "回复“只夸照片，不夸我吗”，继续把话题往暧昧里带。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "再丢一个同系列暗号，想看看对方究竟能不能对上频道。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "回“也没特意拍”，之后又懊恼自己把示好的机会挡回去了。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "一下子有些生气，觉得对方明明应该看出我想表达什么。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "换成私聊直接表达意思，不再让一条动态承担试探的任务。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "没接住也就算了，发动态的快乐并不全取决于这个回应。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      }
    ]
  },
  {
    "id": "different-interest",
    "scene": "兴趣差异",
    "text": "你喜欢的小众作品，对方看了十分钟就说“完全不知道哪里好看”。你会？",
    "options": [
      {
        "text": "换成对方也有兴趣的内容，我更想要一起做点什么。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "问对方不喜欢什么，也说明我希望兴趣被尊重，不要求一起喜欢。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "那就各看各的，这点喜好不同并不妨碍其他相处。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "说“那你负责看我，我负责看它”，先用调侃让对方留下。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "特别想解释其中独特的逻辑，希望对方至少能接住那个关键点。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "比作品更在意对方愿不愿意为了我继续了解这件事。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      }
    ]
  },
  {
    "id": "new-friend",
    "scene": "在意与吃醋",
    "text": "聚会后，对方很兴奋地提起刚认识的人，说“我们太聊得来了”。你第一反应是？",
    "options": [
      {
        "text": "笑着问“有我会聊吗”，把一点吃醋包装成调情。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "好奇他们聊到了什么，想试试那个人能不能接住我的奇怪话题。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "想确认那种投契会不会让自己不再是最特别的那一个。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "提议下次带上我，也想参与对方正在感兴趣的生活。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "先问这次聚会玩得累不累，顺着对方的开心继续听。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "认真听对方分享，但不会因为这段兴奋就立刻追求更紧的绑定。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      }
    ]
  },
  {
    "id": "your-bad-day",
    "scene": "表达需要",
    "text": "轮到你今天状态很差，对方问“要不要我做点什么？”你最可能怎么回答？",
    "options": [
      {
        "text": "“先帮我处理一件眼前的小事吧。”有具体分担才比较能放松。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "“陪我聊一小会儿就好，之后我想自己待着。”",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "“让我先缓一下，等我组织好语言再告诉你发生了什么。”",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "明明想被安慰，却还是说“没事，不用管我”，然后独自低落。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "“我想确认不管状态怎样，你都还是站在我这边的。”",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "“能陪我待一会儿吗？做什么都行，有你在就好一点。”",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      }
    ]
  },
  {
    "id": "repair-after-conflict",
    "scene": "收到道歉",
    "text": "争执后对方认真道歉，说“我想把这件事处理好”。你最想马上做什么？",
    "options": [
      {
        "text": "接受道歉，却还是反复想着自己是不是也不值得被好好对待。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "嘴上仍说“现在才知道”，之后又后悔没有接住对方的示好。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "一时还压不住委屈，先把刚才没有说完的不满都讲出来。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "一起列出接下来能调整的小事，让道歉变成实际的改变。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "先让对方知道我听见了，但不急着把自己全部的伤心讲出来。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "要一点时间整理，再把这次争执触动的旧感受一并说清。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      }
    ]
  },
  {
    "id": "overnight-silence",
    "scene": "联络中断",
    "text": "你们平时会道晚安，今晚对方忘了，第二天只说昨晚太困。你会？",
    "options": [
      {
        "text": "说我在意这个习惯，商量困的时候能否提前简单说一声。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "偶尔少一句没什么，继续聊今天的新鲜事，不想补做解释。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "说理解，没被接住的那一点情绪会自己放在心里留很久。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "不再提起，却忍不住想是不是我对这段关系的分量判断错了。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "说“我也没等你”，其实等了很久，事后又觉得自己很别扭。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "早上就忍不住质问，昨晚的等待已经让情绪积起来了。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      }
    ]
  },
  {
    "id": "teasing-seriousness",
    "scene": "玩笑与认真",
    "text": "你半认真地说想念，对方笑着问“你对谁都这么说吗？”你会？",
    "options": [
      {
        "text": "用一个只有我们知道的细节作回答，相信对方懂就会懂。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "回“爱信不信”，回头又担心对方真的以为我不认真。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "觉得自己的心意被轻视，马上变得不高兴，追问为什么不相信。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "直接说明这句是认真的，也希望知道对方怎么看待我们。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "不急着证明，保持舒服的互动，关系以后怎么走再看。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "回“那你想不想当那个例外”，继续享受这轮拉扯。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      }
    ]
  },
  {
    "id": "friends-or-date",
    "scene": "时间分配",
    "text": "你和朋友的活动与一次临时约会撞了时间，两边都没有提前约定。你更倾向？",
    "options": [
      {
        "text": "比较两边的安排和承诺，再清楚告诉另一边自己为什么这样选。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "按当下最想去的选，不把这一次选择看成感情轻重的证明。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "先轻松周旋一下，看看能不能把两边都安排得有趣。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "设计一个特别的折中玩法，把这次撞期变成新的共同经历。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "更想选约会，也希望对方遇到同样情况时会优先选择我。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "哪边能让我和在意的人多相处一会儿，就更想选哪边。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      }
    ]
  },
  {
    "id": "small-gift",
    "scene": "表达好感",
    "text": "没有节日，你想送对方一个小礼物。哪种做法更像你？",
    "options": [
      {
        "text": "做一个只有对方能破译的东西，藏进你们共同的细节。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "选能长期贴身留着的物件，希望成为对方生活里特殊的记号。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "买一对能一起用的东西，让日常多一些“我们”。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "留意对方最近缺什么，送一件真的能派上用场的物品。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "送一个轻巧不造成负担的东西，不期待它换来更多亲密。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "挑一个能用来打趣的礼物，附一句让人心跳的玩笑。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      }
    ]
  },
  {
    "id": "forgotten-plan",
    "scene": "被遗忘的约定",
    "text": "你提起之前说好的小计划，对方愣了一下：“原来我们说过这个？”你会？",
    "options": [
      {
        "text": "温和提醒一下，如果对方不方便，也不会继续推着实现。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "表面说只是随口一提，心里却一直记得自己当时有多期待。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "觉得是自己把一句客套话看得太重，慢慢不想再提要求。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "认真翻出当时的聊天，想知道为什么这件事对双方分量不同。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "先重新约一个确定的时间，只要之后还能一起完成就好。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "把需要准备的事情理好，给对方一个容易参与的新安排。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      }
    ]
  },
  {
    "id": "talk-or-fix",
    "scene": "陪伴方式",
    "text": "对方连续抱怨同一件事，却迟迟不采取行动。你比较容易怎么做？",
    "options": [
      {
        "text": "忍不住说“那你倒是做啊”，说完又为太尖锐而后悔。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "在重复里逐渐烦躁，情绪一上来就把自己的不满也倒出来。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "再帮着拆一次问题，甚至想替对方先做掉最麻烦的一步。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "继续听，但会留出自己的休息时间，不把全部情绪接过来。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "问这件事到底触动了什么，愿意一起聊更深的原因。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "担心自己一直安慰得不好，对方才始终没有好起来。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      }
    ]
  },
  {
    "id": "share-everything",
    "scene": "亲密边界",
    "text": "对方希望你把每天的行程都告诉他，理由是“这样才有安全感”。你会？",
    "options": [
      {
        "text": "不太愿意把联系变成汇报，自然想说时会说，不想形成制度。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "愿意讲生活，但有些私人情绪和细节还是想先留给自己。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "担心拒绝会让对方失望，勉强答应后又觉得自己很疲惫。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "先回“你管那么多干嘛”，之后又怕这句话让对方不安。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "立刻觉得自己被怀疑，忍不住在当下激烈地反问回去。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "明确说哪些可以分享、哪些需要保留，接受不了时也会坚持。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      }
    ]
  },
  {
    "id": "define-flirting",
    "scene": "暧昧被点破",
    "text": "朋友当着对方的面问：“你俩到底有没有意思？”你最可能？",
    "options": [
      {
        "text": "脱口否认，之后却反复担心对方因此不再靠近。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "紧张到情绪明显变化，很在意对方此刻的每一个表情。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "不替对方表态，但会清楚承认自己的想法。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "说相处舒服就先相处，不觉得现在必须给出一个确定身份。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "接一句“这得问他给不给机会”，把气氛继续停在心动边缘。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "给你们的关系起个只有两个人听得懂的奇怪代号。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      }
    ]
  },
  {
    "id": "trip-conflict",
    "scene": "共同计划",
    "text": "一起旅行时，你很想去的地方对方毫无兴趣，还想临时分开行动。你会？",
    "options": [
      {
        "text": "各自玩想玩的，晚点汇合就好，不觉得分开会破坏这次旅行。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "用撒娇或打趣争取一下，让对方改变主意的过程也有点好玩。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "想一个出乎意料的新去处，看看能不能同时勾起两个人的兴趣。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "希望对方这次为我留下，同行本身对我比景点还重要。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "更愿意跟着对方走，错过景点也不想独自玩半天。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "把双方最看重的项目排清楚，接受有些行程确实需要取舍。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      }
    ]
  },
  {
    "id": "after-good-date",
    "scene": "约会之后",
    "text": "一次约会很愉快，但分开后对方没有主动聊起下一次。你会先怎么做？",
    "options": [
      {
        "text": "直接想约下一次，只有再次被选择，今天的快乐才更踏实。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "找个日常小话题继续聊，不想这次见面结束后就断了连接。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "问对方是否安全到家，记着今天提过的需求，再找机会照顾。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "真诚说今天很开心，然后给双方一点空白，不主动填满。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "发一句俏皮的回味，把气氛重新点起来，先不急着问关系。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "发一首歌、一张图或一个梗，延续今天那个独有的小世界。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      }
    ]
  },
  {
    "id": "distance-months",
    "scene": "距离变化",
    "text": "对方可能去别的城市几个月，问你怎么看。哪种回应更接近你的真实想法？",
    "options": [
      {
        "text": "需要一点时间才能讲出这件事带来的复杂情绪。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "不想拖累对方，嘴上支持，心里却越来越担心自己会被落下。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "最想先确认关系是否仍然坚定，距离可以谈，位置不能模糊。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "最关心以后怎么见面、怎么联系，怕日常参与感突然变少。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "先一起查出行和生活安排，想把陌生环境里的麻烦降下来。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "支持对方的选择，也会保留自己的节奏，不承诺随时在线。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      }
    ]
  },
  {
    "id": "repeated-disagreement",
    "scene": "分歧反复",
    "text": "你们第三次为了同一件事争执。此时你更可能采取哪种做法？",
    "options": [
      {
        "text": "这次很难只谈眼前的一件事，之前积累的委屈会一起涌上来。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "先改一个具体安排，哪怕由我多承担一点，也想让问题停下来。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "先让对方把感受讲完，但会说我今晚能聊到几点。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "回到第一次争执时的感受，想找出一直没被说透的那部分。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "越来越觉得是自己不适合被亲近，连继续解释也有些没力气。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "先把话说得更绝，冷静后又被自己的态度折磨。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      }
    ]
  },
  {
    "id": "asked-inner-world",
    "scene": "暴露脆弱",
    "text": "对方说“你总在听我说，但我好像不太知道你心里在想什么”。你会？",
    "options": [
      {
        "text": "挑一段真正重要的经历慢慢讲，宁愿说少一点，也想说得深。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "想说却先担心那些消极想法会把对方吓走，仍会缩回去。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "回“有什么好知道的”，之后却很懊恼自己又把门关上了。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "马上感到不被理解，先反问是不是之前的表达都不算数。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "说清哪些我愿意分享、哪些暂时还不准备好，约个合适的时间。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "先讲当下正在想的小事，不急着挖很深，也不觉得必须交换全部。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      }
    ]
  },
  {
    "id": "invitation-declined",
    "scene": "邀请被拒",
    "text": "你鼓起勇气发出邀请，对方说这次不去，但没有表现出别的不满。你最容易？",
    "options": [
      {
        "text": "当下明显冷下来，对方简单的拒绝会被我感受成一种推开。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "接受这次拒绝，再根据之后是否有来有往决定要不要继续邀请。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "马上换个安排，没去成也不影响我享受今天。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "回一句“错过这次，下次可要排队”，用轻快的话保留火花。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "换一个更奇特的小邀请，想试试是不是只有原来的活动没对上。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "说“我也就随便问问”，随后反复后悔自己表现得太生硬。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      }
    ]
  },
  {
    "id": "same-frequency",
    "scene": "心动取舍",
    "text": "你可以和喜欢的人多相处一晚，但安排只能由一方来定。你最想争取的是？",
    "options": [
      {
        "text": "留一点游戏感和意外，让今晚出现几次互相试探的心动。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "做一件足够特别、以后能变成你们独家暗号的事。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "让这一晚明确只属于彼此，不被其他人或临时安排打断。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "不挑具体内容，只要能一直一起行动就会觉得满足。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "先把彼此的时间和界限讲清，避免开心之后留下不舒服的勉强。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "不用安排得太满，想走就走、想坐就坐，舒服地待着就好。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      }
    ]
  },
  {
    "id": "future-question",
    "scene": "关系去向",
    "text": "对方问“你希望我们以后是什么样？”你第一句更想说什么？",
    "options": [
      {
        "text": "“想有很多普通的日常可以一起过，大小事都能互相说。”",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "“希望你遇到事情时知道能找我，也希望我们能照顾好彼此。”",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "“希望我们互相理解，也不因为靠近就失去自己的空间。”",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "先轻轻逗一句，看看对方露出的态度，再决定讲多少认真。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "描述一个很私人、可能有点奇怪的共同生活画面。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "“我想成为你明确选择、不会轻易放手的那个人。”",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      }
    ]
  },
  {
    "id": "costly-choice",
    "scene": "重要抉择",
    "text": "如果这段关系只能优先满足一件事，其他方面暂时要让步，你最难放弃哪一件？",
    "options": [
      {
        "text": "难过时仍然愿意接住我。热闹少一点可以，但不想脆弱一出现就被嫌弃。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "被明确放在特别的位置。少一点轻松可以，但不想一直猜自己重不重要。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "足够的日常陪伴。安排普通一点可以，但不想很久都参与不了彼此。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "遇事能切实照顾彼此。甜话少一点可以，但不想困难时各自承担。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "温柔又不被过度侵入。热烈少一点可以，但不想每件心事都必须交出。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "内心能被深刻理解。表达慢一点可以，但不想重要感受永远停在表面。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      }
    ]
  },
  {
    "id": "hurt-and-move",
    "scene": "受伤后的第一步",
    "text": "你确定自己被一句话伤到了，但对方还没察觉。你更容易先做哪件事？",
    "options": [
      {
        "text": "先想怎么把局面修好，之后再找机会说自己的不舒服。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "仍然温和相处，同时给自己留一点距离，暂时不要求解释。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "把那句话和自己的感受写下来，等理解清楚再决定怎么说。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      },
      {
        "text": "反复把问题归到自己身上，越来越不想打扰别人。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "先冷硬地顶回去，随后又为自己的反应后悔。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "当下的委屈会直接表现出来，很难先装作什么都没发生。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      }
    ]
  },
  {
    "id": "unresolved-ending",
    "scene": "没聊完的夜晚",
    "text": "一次重要谈话暂时没有结论，对方说“明天再聊吧”。你离开后最可能？",
    "options": [
      {
        "text": "越来越往坏处想，觉得可能是自己不够好，难以从低落中抽离。",
        "primary": "utsu",
        "weights": {
          "utsu": 3,
          "ocean": 1
        }
      },
      {
        "text": "回想自己那些嘴硬的话，越想越后悔，却仍不容易先发消息。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "很快又忍不住追发消息，悬而未决的感觉让情绪明显起伏。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      },
      {
        "text": "确认明天什么时候聊，然后按约定暂停，不连夜逼出答案。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "先睡一觉做自己的事，相信有些事情不需要在今晚被彻底解决。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "表面平静，独自把整段谈话从头想一遍，找真正卡住的感受。",
        "primary": "ocean",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      }
    ]
  },
  {
    "id": "after-defense",
    "scene": "放下防御",
    "text": "你很在意对方，却一直没有说清楚。这次对方终于直问：“你到底在不在乎？”你会？",
    "options": [
      {
        "text": "直接说在乎，也把能承诺和不能承诺的部分一起说明白。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "坦诚说喜欢相处，但不想让一个态度变成必须随时证明的任务。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "先用一句撩人的话回应，等气氛轻松一点再讲认真。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "用你们之间最独特的细节回答，比套用标准告白更自然。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "先说“这还用问”，话一出口就后悔，之后才想补上真实心意。",
        "primary": "tsunkure",
        "weights": {
          "tsunkure": 3,
          "landmine": 1
        }
      },
      {
        "text": "情绪一下上来，先追问为什么自己的在意还会被怀疑。",
        "primary": "landmine",
        "weights": {
          "landmine": 3,
          "tsunkure": 1
        }
      }
    ]
  },
  {
    "id": "what-to-risk",
    "scene": "靠近的代价",
    "text": "继续靠近一个人，总要承受一点不舒服。下面哪一种取舍，你更愿意接受？",
    "options": [
      {
        "text": "宁可有些表达暂时不被理解，也想让对方看到我真正独特的一面。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "宁可承担更重的牵挂，也想要一段彼此都认定的特别关系。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "宁可压缩一点独处时间，也想把更多日常交给两个人一起过。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "text": "宁可暂时少一点亲密，也要先确认边界和期待能否谈拢。",
        "primary": "clear",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      },
      {
        "text": "宁可少一点确定性，也不想为了安心把彼此的生活绑得太紧。",
        "primary": "buoyancy",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "text": "宁可晚一点给关系下定义，也想保留互动里轻快的试探。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      }
    ]
  },
  {
    "id": "last-response",
    "scene": "最后一个情境",
    "text": "对方问：“如果我只能先学会一种爱你的方式，你最希望是哪一种？”你会选？",
    "options": [
      {
        "text": "在我真的需要时和我一起处理事情，也愿意接受我对你的照顾。",
        "primary": "guard",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "text": "温柔地理解我，同时允许我有不必解释、暂时独处的部分。",
        "primary": "moon",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "text": "陪我保留一点调情和新鲜感，不要太快把相处变成例行公事。",
        "primary": "flirt",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "text": "听懂我那些不按常理的表达，愿意走进只有我们懂的小世界。",
        "primary": "signal",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "text": "坚定地选择我，让我知道我在你的心里不是随时可以被替换的。",
        "primary": "gravity",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "text": "稳定地出现在我的日常里，让分享、见面和回应有持续的连接。",
        "primary": "depend",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      }
    ]
  }
];

  const decisionOrder=questions.map((_,i)=>questions.length-1-i);
  function isValidAnswer(index,value){return Number.isInteger(value)&&value>=0&&value<questions[index].options.length;}
  function calculate(answers){
    if(!Array.isArray(answers)||answers.length!==questions.length||Array.from(answers).some((v,i)=>!isValidAnswer(i,v)))throw new Error('请完成全部情境题后再生成报告。');
    const selected=answers.map((v,i)=>questions[i].options[v]);
    const raw=Object.fromEntries(types.map(t=>[t.id,0]));
    selected.forEach(option=>Object.entries(option.weights).forEach(([id,points])=>raw[id]+=points));
    // 优先比较最后六个取舍情境，再回看其他题的具体选择。
    // 同一道题的3分主倾向与1分次倾向不会产生相同的证据向量。
    const compareEvidence=(a,b)=>{
      for(const i of decisionOrder){const diff=(selected[i].weights[b.id]||0)-(selected[i].weights[a.id]||0);if(diff)return diff;}
      return a.index-b.index;
    };
    const ranked=types.map((t,index)=>({...t,index,raw:raw[t.id],bonus:0,score:raw[t.id]}));
    ranked.sort((a,b)=>b.raw-a.raw||compareEvidence(a,b));
    const decisionBonusUsed=ranked[0].raw===ranked[1].raw;
    // 主分相同才按具体情境证据确定主系，计入2分判别分，绝不随机抽取。
    if(decisionBonusUsed){ranked[0].bonus=2;ranked[0].score+=2;}
    ranked.sort((a,b)=>b.score-a.score||compareEvidence(a,b));
    const total=ranked.reduce((sum,t)=>sum+t.score,0);
    ranked.forEach(t=>{t.exact=t.score/total*1000;t.units=Math.floor(t.exact);});
    const byRemainder=[...ranked].sort((a,b)=>(b.exact-b.units)-(a.exact-a.units)||ranked.indexOf(a)-ranked.indexOf(b));
    const remaining=1000-ranked.reduce((sum,t)=>sum+t.units,0);
    for(let i=0;i<remaining;i++)byRemainder[i].units++;
    ranked.forEach(t=>t.percent=t.units/10);
    return {ranked,primary:ranked[0],secondary:ranked[1],total,decisionBonusUsed,close:ranked[0].raw-ranked[1].raw<=2};
  }
  root.FeelingQuizLegacy={version:2,types,questions,isValidAnswer,calculate};
  if(typeof module!=='undefined')module.exports=root.FeelingQuizLegacy;

})(typeof globalThis!=='undefined'?globalThis:this);
