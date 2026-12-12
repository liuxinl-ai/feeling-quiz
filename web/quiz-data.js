(function(root){
'use strict';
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
  },
  {
    "id": "yandere",
    "name": "病娇系",
    "en": "EXCLUSIVE ATTACHMENT",
    "color": "#a84062",
    "bg": "#f8dfeb",
    "symbol": "♥",
    "tag": "很想成为唯一，也需要给彼此留出空间",
    "keywords": [
      "排他",
      "执念",
      "优先感"
    ],
    "intro": "你可能格外在意自己是不是对方最特别的人。当注意力被分走时，比起单纯少聊几句，你更容易被“这份亲近还属于我吗”牵动。这里借用网络角色标签描述本次选择中的排他倾向。",
    "strength": "你重视关系的独特性，也愿意记住属于彼此的细节。把这份认真变成清楚、双方自愿的约定，会比反复争取优先更踏实。",
    "friction": "想被放在首位，容易慢慢变成想占满对方的时间和注意力。关系中的在意需要与双方的自主、社交和边界并存。",
    "need": "明确的关系定位、真诚的承诺，以及能够谈不安而不靠限制对方换安心的沟通。",
    "phrase": "“我有点在意自己是不是被重视。我们可以聊聊彼此期待的优先级吗？”",
    "action": "下次想确认对方和谁在一起时，先把真实需要说成一句具体请求，给对方保留自主回应的空间。",
    "measure": "对独占亲近、优先地位的重视；与重力系愿意投入经营、依赖系需要日常陪伴、控制系干预安排分别观察。"
  },
  {
    "id": "control",
    "name": "控制系",
    "en": "TAKING THE LEAD",
    "color": "#6c558d",
    "bg": "#e9e1f2",
    "symbol": "⌘",
    "tag": "想把节奏握稳，也需要让对方参与",
    "keywords": [
      "主导",
      "安排",
      "规则"
    ],
    "intro": "遇到不确定，你更容易先想好方案、约定规则，希望相处按可预期的方式推进。你在关系里常主动掌握节奏，也可能对临时变化比较不适应。",
    "strength": "你愿意规划和推动事情，能够把模糊的想法变成具体安排。让双方共同参与时，这份组织能力很有用。",
    "friction": "计划做得越完整，越容易把不同意见听成对安排的打乱。替对方省事之前，也要确认对方是否愿意按你的方式来。",
    "need": "可沟通的计划、提前说明的变化，以及双方都有选择权的约定。",
    "phrase": "“我有一个安排，你愿意一起看看吗？不合适的地方我们可以改。”",
    "action": "下一次提出方案时，留出至少一个真正由对方决定的部分，练习把主导变成协作。",
    "measure": "面对不确定时主导规则和安排的倾向；与守护系解决实际需要、清醒系守住自己的边界分开观察。"
  },
  {
    "id": "regret",
    "name": "残念系",
    "en": "UNFINISHED FEELINGS",
    "color": "#887048",
    "bg": "#f3eadb",
    "symbol": "↺",
    "tag": "故事已经向前，心里仍有没说完的话",
    "keywords": [
      "遗憾",
      "念旧",
      "未竟心事"
    ],
    "intro": "一些错过的约定、没说出口的话或没有好好结束的片段，容易在你心里停留。你可能反复回想“如果当时换一种做法”，希望把未完成的部分补回来。",
    "strength": "你珍惜共同经历，也愿意认真对待关系的来路。过去的经验经过整理，可以成为理解当下的线索。",
    "friction": "如果一直试图用现在补齐过去，你可能忽略了眼前的人和关系已经变化。遗憾需要被承认，也需要留出往前走的空间。",
    "need": "对过去的理解、能够说完的话，以及给没有答案的故事一个自己的收尾。",
    "phrase": "“那件事我其实还记着。我想把当时没表达清楚的感受说完。”",
    "action": "写下那段遗憾中仍能做的一件事和已经无法改变的一件事，把行动留给前者。",
    "measure": "本测试中的残念特指对错过和未完成关系的留恋，重点是过去的遗憾，而非单纯近期的低落。"
  },
  {
    "id": "quiet",
    "name": "三无系",
    "en": "QUIET EXPRESSION",
    "color": "#5b7082",
    "bg": "#e4ecf2",
    "symbol": "· ·",
    "tag": "表情和话语很少，心事有自己的音量",
    "keywords": [
      "少言",
      "淡表情",
      "难表露"
    ],
    "intro": "你更习惯简短、必要的回应，情绪也未必会明显写在脸上。熟悉你的人，可能需要从小动作和持续的相处里慢慢读懂你的在意。",
    "strength": "你的表达节制、直接，较少为了迎合场面勉强自己。稳定而细小的回应，也能让亲近的人认识真实的你。",
    "friction": "你觉得已经表达过了，对方却可能只接收到一个很淡的回应。重要时刻多说一句，能减少许多猜测。",
    "need": "允许少言的相处方式，以及愿意直接询问、认真听你简短回答的人。",
    "phrase": "“我表达得比较少，但这件事我很在意，也有在认真听。”",
    "action": "挑一个平常只回“嗯”的时刻，补上一句自己的感受或打算，让回应更容易被看见。",
    "measure": "言语、表情和外显反馈较少的表达方式；与深海系先深入消化再分享的内在过程分开观察。"
  },
  {
    "id": "contrast",
    "name": "反差系",
    "en": "ANOTHER SIDE",
    "color": "#87609a",
    "bg": "#f0e2f4",
    "symbol": "◐",
    "tag": "再熟一点，你会看见我的另一面",
    "keywords": [
      "反差",
      "私下解锁",
      "切换"
    ],
    "intro": "初见时和熟悉后，你可能给人很不一样的感觉。公开场合收着的活泼、黏人或孩子气，常在真正亲近的人面前才自然出现。",
    "strength": "你有丰富而多面的表达，也会在信任中逐渐展示更多自己。亲近你，是一个不断认识新侧面的过程。",
    "friction": "如果两种状态差别很大，又很少解释，对方可能一时不清楚该怎样靠近。你可以慢慢说明哪些场合让自己更自在。",
    "need": "被允许有不同侧面，以及无需始终维持第一印象的亲近感。",
    "phrase": "“在人多的时候我会收着一点，和你单独相处时才比较放松。”",
    "action": "主动分享一个与你第一印象不同的小爱好或习惯，让另一面有一个自然的入口。",
    "measure": "随熟悉程度、对象或公开私下场景出现的明显表达差异；不把任何一次嘴硬或情绪变化都算作反差。"
  },
  {
    "id": "tsundere",
    "name": "傲娇系",
    "en": "SHY AFFECTION",
    "color": "#b56572",
    "bg": "#f9e3e7",
    "symbol": "⌁",
    "tag": "嘴上轻轻否认，关心却先露了馅",
    "keywords": [
      "嘴硬",
      "害羞",
      "心软"
    ],
    "intro": "被看穿在意时，你可能先否认、淡化，或说一句带点刺的话。真正的心意却常在记住细节、愿意陪伴和顺手帮忙时流露出来。",
    "strength": "你的关心常藏在具体行动里，建立信任后也能显露柔软和可爱的一面。把行动和清楚的表达配在一起，会更容易被理解。",
    "friction": "你想掩饰害羞，对方却可能把否认当成真的拒绝。关心不必每次都让别人猜出来。",
    "need": "不被当众戳破的体贴，以及可以慢慢练习直接表达的安全氛围。",
    "phrase": "“我刚才有点不好意思。其实我确实挺想和你待在一起的。”",
    "action": "下次准备淡化好感时，保留一句直白的肯定，再用你习惯的方式继续相处。",
    "measure": "掩饰好感时的否认与害羞；与傲沉系事后自责消沉、暴娇系当下的强烈外放反应分别观察。"
  },
  {
    "id": "natural",
    "name": "天然系",
    "en": "UNGUARDED EASE",
    "color": "#568064",
    "bg": "#e1f0df",
    "symbol": "✿",
    "tag": "顺着真心说话，偶尔慢半拍才懂暗示",
    "keywords": [
      "直白",
      "自然",
      "慢半拍"
    ],
    "intro": "你常按话语本来的意思回应，很少预先设计每句话会带来什么效果。别人觉得暧昧或需要绕个弯的时刻，你可能正自然地表达自己的想法。",
    "strength": "你的坦率和少设防能让相处轻松，也常带来意料之外的可爱和真诚。",
    "friction": "太依赖字面意思时，可能错过对方没有直接说出的邀请或不舒服。遇到拿不准的氛围，补问一句会更稳妥。",
    "need": "清楚直白的沟通，以及可以坦然询问“你刚才是什么意思”的关系。",
    "phrase": "“我可能没听懂你的暗示，你是想让我陪你一起去吗？”",
    "action": "在一次拿不准的对话里，直接确认对方的期待，再决定自己的回应。",
    "measure": "不刻意设计的直白表达、对暗示的字面理解；与清醒系在理解情境后主动权衡边界分开观察。"
  },
  {
    "id": "explosive",
    "name": "暴娇系",
    "en": "FIERY EXPRESSION",
    "color": "#b86741",
    "bg": "#fbe5d7",
    "symbol": "ϟ·",
    "tag": "语气先急了，柔软还藏在后面",
    "keywords": [
      "急切",
      "外放",
      "藏着软心"
    ],
    "intro": "在意被戳中或事情突然变化时，你可能先着急、语气变强，平静下来后又想靠近和关心。这个标签在本测试里关注强烈表达与柔软心意并存的方式。",
    "strength": "你的反应直接、能量充足，也愿意为在意的事立即行动。把这股能量用在说明需要和修复相处上，会更有力量。",
    "friction": "强硬的表达容易盖住真实的关心，让对方先感到被冲撞。情绪可以被表达，双方的尊重和安全也需要被守住。",
    "need": "能暂停、能重新说一遍的沟通空间，以及双方都明确的表达边界。",
    "phrase": "“我有点急，刚才语气太重。我缓一下，再把在意的事说清楚。”",
    "action": "察觉自己声音变强时，先暂停几次呼吸，用一句“我希望……”替换质问的开头。",
    "measure": "当下急切、易怒或强硬的外放表达；与地雷系被细微信号触动、傲娇系害羞否认区分。"
  }
];
const questions=[
  {
    "id": "slow-reply",
    "scene": "聊天节奏",
    "text": "你给在意的人发了条日常消息，过了几小时还没回复。你通常先怎么做？",
    "options": [
      {
        "primary": "quiet",
        "text": "先放着；即使心里在意，通常也不会再发什么。",
        "weights": {
          "quiet": 3,
          "moon": 1
        }
      },
      {
        "primary": "buoyancy",
        "text": "先忙自己的事，等对方有空再接着聊。",
        "weights": {
          "buoyancy": 3,
          "natural": 1
        }
      },
      {
        "primary": "landmine",
        "text": "看看对方是不是只没回我，心情会被这个小变化牵动。",
        "weights": {
          "landmine": 3,
          "utsu": 1
        }
      },
      {
        "primary": "depend",
        "text": "再分享一件小事或问一句在忙吗，想把联系接回来。",
        "weights": {
          "depend": 3,
          "yandere": 1
        }
      }
    ]
  },
  {
    "id": "free-afternoon",
    "scene": "一起安排",
    "text": "你们终于都有半天空闲，但还没定去哪儿。你更可能怎么推进？",
    "options": [
      {
        "primary": "guard",
        "text": "先了解对方最近累不累，找个省心、舒服的安排。",
        "weights": {
          "guard": 3,
          "gravity": 1
        }
      },
      {
        "primary": "control",
        "text": "先把时间和路线排出来，后面最好就照这个方案走。",
        "weights": {
          "control": 3,
          "landmine": 1
        }
      },
      {
        "primary": "yandere",
        "text": "去哪儿都行，更想确认这半天只留给我们，不再约别人。",
        "weights": {
          "yandere": 3,
          "depend": 1
        }
      },
      {
        "primary": "clear",
        "text": "各说一个想去的地方，再谈预算和时间，一起选。",
        "weights": {
          "clear": 3,
          "buoyancy": 1
        }
      }
    ]
  },
  {
    "id": "friends-tease",
    "scene": "被人起哄",
    "text": "朋友当着对方的面打趣：“你是不是特别在意这个人？”你的第一反应更像哪种？",
    "options": [
      {
        "primary": "natural",
        "text": "认真回答自己在意哪些地方，后来才意识到大家是在起哄。",
        "weights": {
          "natural": 3,
          "signal": 1
        }
      },
      {
        "primary": "tsundere",
        "text": "嘴上说“哪有”，但还是会悄悄留意对方的反应。",
        "weights": {
          "tsundere": 3,
          "tsunkure": 1
        }
      },
      {
        "primary": "explosive",
        "text": "立刻有点急，叫朋友别起哄，缓下来又会偷偷关心对方。",
        "weights": {
          "explosive": 3,
          "control": 1
        }
      },
      {
        "primary": "contrast",
        "text": "在人前先收着，等只有我们时又会明显亲近起来。",
        "weights": {
          "contrast": 3,
          "flirt": 1
        }
      }
    ]
  },
  {
    "id": "cancel-meeting",
    "scene": "临时改约",
    "text": "对方临时取消了你很期待的一次见面，说今天实在抽不开身。你更常怎么回应？",
    "options": [
      {
        "primary": "gravity",
        "text": "告诉对方自己有多期待，再认真约一个能兑现的时间。",
        "weights": {
          "gravity": 3,
          "guard": 1
        }
      },
      {
        "primary": "ocean",
        "text": "先接受改期，把失落留在心里，想清楚后再慢慢说。",
        "weights": {
          "ocean": 3,
          "quiet": 1
        }
      },
      {
        "primary": "utsu",
        "text": "先说没事，之后却容易想，是不是跟我见面不够有意思。",
        "weights": {
          "utsu": 3,
          "regret": 1
        }
      },
      {
        "primary": "tsunkure",
        "text": "当下回得有点硬，过后又后悔自己是不是说重了。",
        "weights": {
          "tsunkure": 3,
          "explosive": 1
        }
      }
    ]
  },
  {
    "id": "old-photo",
    "scene": "旧日片段",
    "text": "整理手机时，你翻到一张和重要的人一起拍的旧照片。你更容易做什么？",
    "options": [
      {
        "primary": "moon",
        "text": "安静地笑一下、把照片收好，珍惜那段温暖，也不急着打扰。",
        "weights": {
          "moon": 3,
          "clear": 1
        }
      },
      {
        "primary": "flirt",
        "text": "发给对方，配句玩笑，看看还能不能逗出一点心动。",
        "weights": {
          "flirt": 3,
          "tsundere": 1
        }
      },
      {
        "primary": "signal",
        "text": "从照片里的小细节想起有趣的故事，想和对方接着聊只有我们懂的回忆。",
        "weights": {
          "signal": 3,
          "contrast": 1
        }
      },
      {
        "primary": "regret",
        "text": "想起当时没说完的话，忍不住设想如果那次做法不同会怎样。",
        "weights": {
          "regret": 3,
          "ocean": 1
        }
      }
    ]
  },
  {
    "id": "plan-changes",
    "scene": "计划有变",
    "text": "原本说好的活动临时变了，你们需要重新决定接下来做什么。你通常会？",
    "options": [
      {
        "primary": "buoyancy",
        "text": "就地看看还有什么好玩的，换一种安排也可以。",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "primary": "guard",
        "text": "先处理大家眼前的不方便，比如找地方休息或解决交通。",
        "weights": {
          "guard": 3,
          "gravity": 1
        }
      },
      {
        "primary": "control",
        "text": "马上重新排好后续步骤，不太愿意边走边临时决定。",
        "weights": {
          "control": 3,
          "landmine": 1
        }
      },
      {
        "primary": "explosive",
        "text": "先急着抱怨两句，情绪过去后再一起想办法。",
        "weights": {
          "explosive": 3,
          "tsundere": 1
        }
      }
    ]
  },
  {
    "id": "someone-cares",
    "scene": "收到关心",
    "text": "你有些累，对方主动问你还好吗，想陪你聊聊。你更可能怎么回应？",
    "options": [
      {
        "primary": "depend",
        "text": "顺势多聊一会儿，有人陪着就会舒服不少。",
        "weights": {
          "depend": 3,
          "natural": 1
        }
      },
      {
        "primary": "moon",
        "text": "谢谢对方的体贴，聊一点就好，剩下的想自己安静待会儿。",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      },
      {
        "primary": "tsundere",
        "text": "说“也没那么严重”，但会接受陪伴，心里其实很受用。",
        "weights": {
          "tsundere": 3,
          "contrast": 1
        }
      },
      {
        "primary": "quiet",
        "text": "简短说一下自己的状态，很难一下子讲出很多感受。",
        "weights": {
          "quiet": 3,
          "ocean": 1
        }
      }
    ]
  },
  {
    "id": "after-gathering",
    "scene": "人前人后",
    "text": "一次聚会结束后，只剩你和比较亲近的人一起走。你的状态通常有什么变化？",
    "options": [
      {
        "primary": "ocean",
        "text": "慢慢聊聚会里真正触动自己的部分，不一定马上打开话匣子。",
        "weights": {
          "ocean": 3,
          "quiet": 1
        }
      },
      {
        "primary": "contrast",
        "text": "会切换得很明显：在人前收着的黏人、话多或孩子气都出来了。",
        "weights": {
          "contrast": 3,
          "signal": 1
        }
      },
      {
        "primary": "tsunkure",
        "text": "会回想自己刚才有没有故作冷淡，说了什么让人不舒服的话。",
        "weights": {
          "tsunkure": 3,
          "utsu": 1
        }
      },
      {
        "primary": "flirt",
        "text": "找个轻松的话头，逗一逗对方，让气氛更亲近。",
        "weights": {
          "flirt": 3,
          "buoyancy": 1
        }
      }
    ]
  },
  {
    "id": "new-friend",
    "scene": "注意力分配",
    "text": "对方提起一位最近很聊得来的新朋友。你更接近哪种反应？",
    "options": [
      {
        "primary": "clear",
        "text": "正常听对方分享，有涉及彼此边界的地方再直接聊清楚。",
        "weights": {
          "clear": 3,
          "moon": 1
        }
      },
      {
        "primary": "gravity",
        "text": "会在意自己是否仍被重视，想确认我们之间的关系和投入。",
        "weights": {
          "gravity": 3,
          "regret": 1
        }
      },
      {
        "primary": "landmine",
        "text": "会捕捉对方提起那个人时的语气，情绪可能一下子有点变化。",
        "weights": {
          "landmine": 3,
          "explosive": 1
        }
      },
      {
        "primary": "yandere",
        "text": "会特别留意那个人和对方的亲近程度，想把注意力拉回我们之间。",
        "weights": {
          "yandere": 3,
          "control": 1
        }
      }
    ]
  },
  {
    "id": "hidden-hint",
    "scene": "话里的意思",
    "text": "对方忽然说：“以前那家店，我好久没去了。”你通常最先想到什么？",
    "options": [
      {
        "primary": "utsu",
        "text": "如果最近相处不太顺，会先担心对方是不是在怀念以前更好的时候。",
        "weights": {
          "utsu": 3,
          "tsunkure": 1
        }
      },
      {
        "primary": "signal",
        "text": "想起那家店关联的歌、画面或小故事，话题一下跳出去。",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "primary": "regret",
        "text": "想起上次在那里没说完、没做好的事，心里会多停留一会儿。",
        "weights": {
          "regret": 3,
          "yandere": 1
        }
      },
      {
        "primary": "natural",
        "text": "先顺着字面聊那家店，未必马上听出是在暗示一起去。",
        "weights": {
          "natural": 3,
          "depend": 1
        }
      }
    ]
  },
  {
    "id": "small-disagreement",
    "scene": "意见不一致",
    "text": "你认真提出一个想法，对方却不太赞同。你最常见的后续是？",
    "options": [
      {
        "primary": "tsunkure",
        "text": "当下先坚持自己的说法，过后又惦记着语气是不是太硬。",
        "weights": {
          "tsunkure": 3,
          "tsundere": 1
        }
      },
      {
        "primary": "explosive",
        "text": "会马上急起来，语气先变重，平静下来才能好好讨论。",
        "weights": {
          "explosive": 3,
          "contrast": 1
        }
      },
      {
        "primary": "clear",
        "text": "先听听不同意的原因，再说自己在意什么，看看哪里能调整。",
        "weights": {
          "clear": 3,
          "control": 1
        }
      },
      {
        "primary": "utsu",
        "text": "先把话收回去，容易想是不是自己的想法本来就不值得被认真听。",
        "weights": {
          "utsu": 3,
          "regret": 1
        }
      }
    ]
  },
  {
    "id": "closer-connection",
    "scene": "想更亲近",
    "text": "你想和一个人更亲近一些。哪种相处节奏让你更自然？",
    "options": [
      {
        "primary": "moon",
        "text": "先温柔地陪着、听着，自己的私事想一点点再交出去。",
        "weights": {
          "moon": 3,
          "quiet": 1
        }
      },
      {
        "primary": "yandere",
        "text": "想多创造只有我们两个人的时段，也会在意这种亲近是否独属于我。",
        "weights": {
          "yandere": 3,
          "gravity": 1
        }
      },
      {
        "primary": "buoyancy",
        "text": "有空就见、聊得来就聊，不必很快规定频率和进度。",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      },
      {
        "primary": "depend",
        "text": "让分享日常和固定联系慢慢变多，生活里有更多一起做的事。",
        "weights": {
          "depend": 3,
          "landmine": 1
        }
      }
    ]
  },
  {
    "id": "show-affection",
    "scene": "表达在意",
    "text": "对方问：“你平时是怎么表达在意的？”哪个回答更贴近你？",
    "options": [
      {
        "primary": "signal",
        "text": "分享一个特别的梗、歌或小东西，希望对方能接住我的频道。",
        "weights": {
          "signal": 3,
          "flirt": 1
        }
      },
      {
        "primary": "quiet",
        "text": "表达通常很简短，即使很在意，语气和表情也未必有明显变化。",
        "weights": {
          "quiet": 3,
          "ocean": 1
        }
      },
      {
        "primary": "contrast",
        "text": "别人面前和私下很不一样，亲近的人才能看到我另一套相处模式。",
        "weights": {
          "contrast": 3,
          "natural": 1
        }
      },
      {
        "primary": "tsundere",
        "text": "直接说喜欢有些别扭，常嘴上淡淡的，行动上却很上心。",
        "weights": {
          "tsundere": 3,
          "explosive": 1
        }
      }
    ]
  },
  {
    "id": "missed-call",
    "scene": "暂时联系不上",
    "text": "你想找对方聊一件事，电话没接通，暂时也没收到解释。你更可能怎么做？",
    "options": [
      {
        "primary": "landmine",
        "text": "会留意有没有其他动态，忍不住猜是不是在避开我。",
        "weights": {
          "landmine": 3,
          "yandere": 1
        }
      },
      {
        "primary": "natural",
        "text": "先当作没听见或不方便接，把要说的事直接留言就好。",
        "weights": {
          "natural": 3,
          "buoyancy": 1
        }
      },
      {
        "primary": "gravity",
        "text": "留一句这件事对我很重要，希望对方有空后认真回应。",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "primary": "control",
        "text": "想约定以后联系不上的处理方式，最好有个能照着做的规则。",
        "weights": {
          "control": 3,
          "guard": 1
        }
      }
    ]
  },
  {
    "id": "friend-unhappy",
    "scene": "对方心情不好",
    "text": "在意的人告诉你，今天过得很不顺。你更容易先怎么回应？",
    "options": [
      {
        "primary": "flirt",
        "text": "先用熟悉的玩笑或打趣让气氛松一点，再接着陪对方聊。",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "primary": "regret",
        "text": "会想到自己以前也有类似的遗憾，讲着讲着又回到那段往事。",
        "weights": {
          "regret": 3,
          "tsunkure": 1
        }
      },
      {
        "primary": "guard",
        "text": "问眼下有什么能帮上的，想替对方解决一件具体的小麻烦。",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      },
      {
        "primary": "ocean",
        "text": "认真听完，慢慢理解那些没直接说出来的委屈。",
        "weights": {
          "ocean": 3,
          "utsu": 1
        }
      }
    ]
  },
  {
    "id": "busy-week",
    "scene": "各自忙碌",
    "text": "接下来一周你们都会比较忙，见面和聊天都可能变少。你最想怎么安排？",
    "options": [
      {
        "primary": "yandere",
        "text": "想先约好一段只属于我们的时间，不希望那点空闲又被别人占去。",
        "weights": {
          "yandere": 3,
          "control": 1
        }
      },
      {
        "primary": "utsu",
        "text": "嘴上答应没问题，心里却容易失落，担心自己慢慢没那么重要。",
        "weights": {
          "utsu": 3,
          "regret": 1
        }
      },
      {
        "primary": "depend",
        "text": "每天留一点能稳定联系的时间，哪怕只分享几件小事。",
        "weights": {
          "depend": 3,
          "landmine": 1
        }
      },
      {
        "primary": "buoyancy",
        "text": "先各自忙，有空再自然接上，不想让联系变成额外任务。",
        "weights": {
          "buoyancy": 3,
          "natural": 1
        }
      }
    ]
  },
  {
    "id": "direct-compliment",
    "scene": "被认真夸奖",
    "text": "对方认真夸你，说和你相处很开心。你更常有什么反应？",
    "options": [
      {
        "primary": "contrast",
        "text": "在人前可能很克制，私下却会一下变得爱撒娇或特别话多。",
        "weights": {
          "contrast": 3,
          "flirt": 1
        }
      },
      {
        "primary": "quiet",
        "text": "回应一句谢谢，表情变化不大，不太会接着讲很多。",
        "weights": {
          "quiet": 3,
          "clear": 1
        }
      },
      {
        "primary": "tsundere",
        "text": "有点不好意思，嘴上淡化一下，过后却会偷偷开心很久。",
        "weights": {
          "tsundere": 3,
          "tsunkure": 1
        }
      },
      {
        "primary": "gravity",
        "text": "会认真回应对方有多重要，也想让对方知道自己的投入。",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      }
    ]
  },
  {
    "id": "forgot-promise",
    "scene": "约定被忘记",
    "text": "一个不算严重、但你记着的小约定被对方忘了。你更倾向怎么处理？",
    "options": [
      {
        "primary": "regret",
        "text": "会反复想当初说好时的情景，这个没完成的小遗憾不容易翻篇。",
        "weights": {
          "regret": 3,
          "ocean": 1
        }
      },
      {
        "primary": "clear",
        "text": "直接提醒这件事对自己有意义，再商量补上或调整约定。",
        "weights": {
          "clear": 3,
          "moon": 1
        }
      },
      {
        "primary": "control",
        "text": "想把约定记下来，设提醒或定个规则，减少以后再发生。",
        "weights": {
          "control": 3,
          "yandere": 1
        }
      },
      {
        "primary": "landmine",
        "text": "心里会先被刺一下，容易从这件小事联想到对方在不在意。",
        "weights": {
          "landmine": 3,
          "explosive": 1
        }
      }
    ]
  },
  {
    "id": "small-surprise",
    "scene": "准备小惊喜",
    "text": "你准备送对方一个不贵的小惊喜。你的做法更像哪一种？",
    "options": [
      {
        "primary": "guard",
        "text": "挑对方最近正好用得上的东西，实用、贴心最重要。",
        "weights": {
          "guard": 3,
          "gravity": 1
        }
      },
      {
        "primary": "explosive",
        "text": "被提前猜中时会急着说“别问了”，其实还在很认真地准备。",
        "weights": {
          "explosive": 3,
          "tsundere": 1
        }
      },
      {
        "primary": "natural",
        "text": "直接问喜欢什么；问完才反应过来，好像把惊喜提前说破了。",
        "weights": {
          "natural": 3,
          "buoyancy": 1
        }
      },
      {
        "primary": "signal",
        "text": "找一个和共同记忆或私人梗有关的东西，别人未必看得懂。",
        "weights": {
          "signal": 3,
          "contrast": 1
        }
      }
    ]
  },
  {
    "id": "after-argument",
    "scene": "分歧之后",
    "text": "一次小争执已经结束，日常相处也恢复了。你更常出现哪种后续？",
    "options": [
      {
        "primary": "flirt",
        "text": "找个轻松话题、逗对方一下，先把重新靠近的气氛带回来。",
        "weights": {
          "flirt": 3,
          "signal": 1
        }
      },
      {
        "primary": "tsunkure",
        "text": "还在后悔自己刚才的语气，想修复，又有点难开口。",
        "weights": {
          "tsunkure": 3,
          "utsu": 1
        }
      },
      {
        "primary": "ocean",
        "text": "表面恢复平静，心里仍需要时间把整件事慢慢消化。",
        "weights": {
          "ocean": 3,
          "quiet": 1
        }
      },
      {
        "primary": "moon",
        "text": "会温柔回应对方，但暂时留一点距离，让自己缓一缓。",
        "weights": {
          "moon": 3,
          "guard": 1
        }
      }
    ]
  },
  {
    "id": "your-priority",
    "scene": "留给关系的时间",
    "text": "一周很满，终于有一小段可以自己安排的时间。关于在意的人，你更接近哪种想法？",
    "options": [
      {
        "primary": "gravity",
        "text": "想认真留给对方，让这段关系得到实实在在的投入。",
        "weights": {
          "gravity": 3,
          "depend": 1
        }
      },
      {
        "primary": "utsu",
        "text": "想约对方，又容易担心自己会打扰，犹豫着先把邀请放回心里。",
        "weights": {
          "utsu": 3,
          "landmine": 1
        }
      },
      {
        "primary": "regret",
        "text": "会想拿这段时间补上以前错过的约定，总惦记那个没完成的片段。",
        "weights": {
          "regret": 3,
          "tsunkure": 1
        }
      },
      {
        "primary": "buoyancy",
        "text": "先看当天想做什么，能自然碰上就好，不一定提前占满。",
        "weights": {
          "buoyancy": 3,
          "clear": 1
        }
      }
    ]
  },
  {
    "id": "separate-evening",
    "scene": "对方有别的安排",
    "text": "对方这晚想单独去参加自己的活动，不能陪你。哪种反应更接近你？",
    "options": [
      {
        "primary": "control",
        "text": "想把去哪里、几点结束和怎么联系先说定，不太喜欢完全没安排。",
        "weights": {
          "control": 3,
          "guard": 1
        }
      },
      {
        "primary": "depend",
        "text": "可以各自活动，但希望结束后聊一会儿、分享一下彼此的晚上。",
        "weights": {
          "depend": 3,
          "gravity": 1
        }
      },
      {
        "primary": "moon",
        "text": "温柔地祝对方玩得开心，自己也留一点不被打扰的安静时间。",
        "weights": {
          "moon": 3,
          "ocean": 1
        }
      },
      {
        "primary": "yandere",
        "text": "会很在意活动里有哪些人，想让对方更偏向选择和我待在一起。",
        "weights": {
          "yandere": 3,
          "regret": 1
        }
      }
    ]
  },
  {
    "id": "others-see-you",
    "scene": "熟悉你的人",
    "text": "熟悉的人和不太熟的人，对你的评价会是什么样？选更接近的一种。",
    "options": [
      {
        "primary": "tsundere",
        "text": "熟悉的人知道我嘴硬，越在意，越不容易直接承认。",
        "weights": {
          "tsundere": 3,
          "explosive": 1
        }
      },
      {
        "primary": "natural",
        "text": "都说我比较直，有时别人绕了弯，我还在认真按字面理解。",
        "weights": {
          "natural": 3,
          "signal": 1
        }
      },
      {
        "primary": "quiet",
        "text": "大多都觉得我话少、表情淡，不容易从外在看出心情。",
        "weights": {
          "quiet": 3,
          "buoyancy": 1
        }
      },
      {
        "primary": "contrast",
        "text": "差别挺大，亲近后才会发现我还有很不一样的一面。",
        "weights": {
          "contrast": 3,
          "flirt": 1
        }
      }
    ]
  },
  {
    "id": "feeling-left-out",
    "scene": "没被接住的瞬间",
    "text": "你说了一件很在意的事，对方当时反应很淡。哪种后续更常发生在你身上？",
    "options": [
      {
        "primary": "explosive",
        "text": "先急着追问“你到底有没有在听”，情绪出来后才说得清自己在意什么。",
        "weights": {
          "explosive": 3,
          "contrast": 1
        }
      },
      {
        "primary": "landmine",
        "text": "会马上留意对方的态度变化，委屈或生气来得比较快。",
        "weights": {
          "landmine": 3,
          "yandere": 1
        }
      },
      {
        "primary": "clear",
        "text": "换个说法讲清自己想被怎样回应，不方便就约个时间再聊。",
        "weights": {
          "clear": 3,
          "control": 1
        }
      },
      {
        "primary": "tsunkure",
        "text": "回一句硬话把自己撑住，之后又后悔没把真实感受好好讲出来。",
        "weights": {
          "tsunkure": 3,
          "utsu": 1
        }
      }
    ]
  },
  {
    "id": "comfortable-connection",
    "scene": "最自然的靠近",
    "text": "抛开特殊情况，下面哪种日常互动最像你主动靠近一个人的方式？",
    "options": [
      {
        "primary": "ocean",
        "text": "先认真听、慢慢了解，信任够了再讲自己心里比较深的部分。",
        "weights": {
          "ocean": 3,
          "quiet": 1
        }
      },
      {
        "primary": "signal",
        "text": "分享有趣的联想、爱好和暗号，看看对方能不能接住我的频道。",
        "weights": {
          "signal": 3,
          "natural": 1
        }
      },
      {
        "primary": "flirt",
        "text": "用打趣、夸赞和一点暧昧，把平常的聊天变得有火花。",
        "weights": {
          "flirt": 3,
          "tsundere": 1
        }
      },
      {
        "primary": "guard",
        "text": "留意对方需要什么，做点能帮上忙、让生活轻松的小事。",
        "weights": {
          "guard": 3,
          "moon": 1
        }
      }
    ]
  }
];
const reverseQuestions=questions.map((_,i)=>questions.length-1-i);
function isValidAnswer(index,value){return Number.isInteger(index)&&index>=0&&index<questions.length&&Number.isInteger(value)&&value>=0&&value<questions[index].options.length;}
function calculate(answers){
  if(!Array.isArray(answers)||answers.length!==questions.length||Array.from(answers).some((v,i)=>!isValidAnswer(i,v)))throw new Error('请完成全部25道情境题后再生成报告。');
  const selected=answers.map((v,i)=>questions[i].options[v]);
  const raw=Object.fromEntries(types.map(t=>[t.id,0]));
  const primaryHits=Object.fromEntries(types.map(t=>[t.id,0]));
  const blocks=Object.fromEntries(types.map(t=>[t.id,Array(5).fill(0)]));
  selected.forEach((option,i)=>{
    primaryHits[option.primary]++;
    for(const [id,points] of Object.entries(option.weights)){raw[id]+=points;blocks[id][Math.floor(i/5)]+=points;}
  });
  const compareEvidence=(a,b)=>{
    let diff=primaryHits[b.id]-primaryHits[a.id];if(diff)return diff;
    // Every five-question block offers every type one primary and one secondary opportunity.
    for(let block=4;block>=0;block--){diff=blocks[b.id][block]-blocks[a.id][block];if(diff)return diff;}
    for(const i of reverseQuestions){diff=(selected[i].weights[b.id]||0)-(selected[i].weights[a.id]||0);if(diff)return diff;}
    return a.index-b.index;
  };
  const ranked=types.map((t,index)=>({...t,index,raw:raw[t.id],primaryHits:primaryHits[t.id],bonus:0,score:raw[t.id]}));
  ranked.sort((a,b)=>b.raw-a.raw||compareEvidence(a,b));
  const decisionBonusUsed=ranked[0].raw===ranked[1].raw;
  if(decisionBonusUsed){ranked[0].bonus=1;ranked[0].score++;}
  ranked.sort((a,b)=>b.score-a.score||compareEvidence(a,b));
  const total=ranked.reduce((sum,t)=>sum+t.score,0);
  ranked.forEach(t=>{t.exact=t.score/total*1000;t.units=Math.floor(t.exact);});
  const byRemainder=[...ranked].sort((a,b)=>(b.exact-b.units)-(a.exact-a.units)||ranked.indexOf(a)-ranked.indexOf(b));
  const remaining=1000-ranked.reduce((sum,t)=>sum+t.units,0);
  for(let i=0;i<remaining;i++)byRemainder[i].units++;
  ranked.forEach(t=>t.percent=t.units/10);
  return {ranked,primary:ranked[0],secondary:ranked[1],total,decisionBonusUsed,close:ranked[0].raw-ranked[1].raw<=2};
}
root.FeelingQuiz={version:3,title:'20种情感人设测试',types,questions,isValidAnswer,calculate};
if(typeof module!=='undefined')module.exports=root.FeelingQuiz;

})(typeof globalThis!=='undefined'?globalThis:this);
