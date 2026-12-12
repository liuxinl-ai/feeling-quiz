// Each block covers all 20 primary tendencies once. Choices describe ordinary reactions,
// not diagnoses or a scale from 'good partner' to 'bad partner'.
const option = (primary, text) => ({ primary, text });
export const scenarios = [
  {
    id:'slow-reply', scene:'聊天节奏',
    text:'你给在意的人发了条日常消息，过了几小时还没回复。你通常先怎么做？',
    options:[
      option('landmine','看看对方是不是只没回我，心情会被这个小变化牵动。'),
      option('buoyancy','先忙自己的事，等对方有空再接着聊。'),
      option('depend','再分享一件小事或问一句在忙吗，想把联系接回来。'),
      option('quiet','先放着；即使心里在意，通常也不会再发什么。')
    ]
  },
  {
    id:'free-afternoon', scene:'一起安排',
    text:'你们终于都有半天空闲，但还没定去哪儿。你更可能怎么推进？',
    options:[
      option('control','先把时间和路线排出来，后面最好就照这个方案走。'),
      option('clear','各说一个想去的地方，再谈预算和时间，一起选。'),
      option('yandere','去哪儿都行，更想确认这半天只留给我们，不再约别人。'),
      option('guard','先了解对方最近累不累，找个省心、舒服的安排。')
    ]
  },
  {
    id:'friends-tease', scene:'被人起哄',
    text:'朋友当着对方的面打趣：“你是不是特别在意这个人？”你的第一反应更像哪种？',
    options:[
      option('tsundere','嘴上说“哪有”，但还是会悄悄留意对方的反应。'),
      option('explosive','立刻有点急，叫朋友别起哄，缓下来又会偷偷关心对方。'),
      option('contrast','在人前先收着，等只有我们时又会明显亲近起来。'),
      option('natural','认真回答自己在意哪些地方，后来才意识到大家是在起哄。')
    ]
  },
  {
    id:'cancel-meeting', scene:'临时改约',
    text:'对方临时取消了你很期待的一次见面，说今天实在抽不开身。你更常怎么回应？',
    options:[
      option('gravity','告诉对方自己有多期待，再认真约一个能兑现的时间。'),
      option('utsu','先说没事，之后却容易想，是不是跟我见面不够有意思。'),
      option('tsunkure','当下回得有点硬，过后又后悔自己是不是说重了。'),
      option('ocean','先接受改期，把失落留在心里，想清楚后再慢慢说。')
    ]
  },
  {
    id:'old-photo', scene:'旧日片段',
    text:'整理手机时，你翻到一张和重要的人一起拍的旧照片。你更容易做什么？',
    options:[
      option('signal','从照片里的小细节想起有趣的故事，想和对方接着聊只有我们懂的回忆。'),
      option('flirt','发给对方，配句玩笑，看看还能不能逗出一点心动。'),
      option('moon','安静地笑一下、把照片收好，珍惜那段温暖，也不急着打扰。'),
      option('regret','想起当时没说完的话，忍不住设想如果那次做法不同会怎样。')
    ]
  },
  {
    id:'plan-changes', scene:'计划有变',
    text:'原本说好的活动临时变了，你们需要重新决定接下来做什么。你通常会？',
    options:[
      option('buoyancy','就地看看还有什么好玩的，换一种安排也可以。'),
      option('control','马上重新排好后续步骤，不太愿意边走边临时决定。'),
      option('guard','先处理大家眼前的不方便，比如找地方休息或解决交通。'),
      option('explosive','先急着抱怨两句，情绪过去后再一起想办法。')
    ]
  },
  {
    id:'someone-cares', scene:'收到关心',
    text:'你有些累，对方主动问你还好吗，想陪你聊聊。你更可能怎么回应？',
    options:[
      option('quiet','简短说一下自己的状态，很难一下子讲出很多感受。'),
      option('tsundere','说“也没那么严重”，但会接受陪伴，心里其实很受用。'),
      option('depend','顺势多聊一会儿，有人陪着就会舒服不少。'),
      option('moon','谢谢对方的体贴，聊一点就好，剩下的想自己安静待会儿。')
    ]
  },
  {
    id:'after-gathering', scene:'人前人后',
    text:'一次聚会结束后，只剩你和比较亲近的人一起走。你的状态通常有什么变化？',
    options:[
      option('contrast','会切换得很明显：在人前收着的黏人、话多或孩子气都出来了。'),
      option('flirt','找个轻松的话头，逗一逗对方，让气氛更亲近。'),
      option('ocean','慢慢聊聚会里真正触动自己的部分，不一定马上打开话匣子。'),
      option('tsunkure','会回想自己刚才有没有故作冷淡，说了什么让人不舒服的话。')
    ]
  },
  {
    id:'new-friend', scene:'注意力分配',
    text:'对方提起一位最近很聊得来的新朋友。你更接近哪种反应？',
    options:[
      option('yandere','会特别留意那个人和对方的亲近程度，想把注意力拉回我们之间。'),
      option('gravity','会在意自己是否仍被重视，想确认我们之间的关系和投入。'),
      option('clear','正常听对方分享，有涉及彼此边界的地方再直接聊清楚。'),
      option('landmine','会捕捉对方提起那个人时的语气，情绪可能一下子有点变化。')
    ]
  },
  {
    id:'hidden-hint', scene:'话里的意思',
    text:'对方忽然说：“以前那家店，我好久没去了。”你通常最先想到什么？',
    options:[
      option('natural','先顺着字面聊那家店，未必马上听出是在暗示一起去。'),
      option('signal','想起那家店关联的歌、画面或小故事，话题一下跳出去。'),
      option('regret','想起上次在那里没说完、没做好的事，心里会多停留一会儿。'),
      option('utsu','如果最近相处不太顺，会先担心对方是不是在怀念以前更好的时候。')
    ]
  },
  {
    id:'small-disagreement', scene:'意见不一致',
    text:'你认真提出一个想法，对方却不太赞同。你最常见的后续是？',
    options:[
      option('clear','先听听不同意的原因，再说自己在意什么，看看哪里能调整。'),
      option('tsunkure','当下先坚持自己的说法，过后又惦记着语气是不是太硬。'),
      option('explosive','会马上急起来，语气先变重，平静下来才能好好讨论。'),
      option('utsu','先把话收回去，容易想是不是自己的想法本来就不值得被认真听。')
    ]
  },
  {
    id:'closer-connection', scene:'想更亲近',
    text:'你想和一个人更亲近一些。哪种相处节奏让你更自然？',
    options:[
      option('moon','先温柔地陪着、听着，自己的私事想一点点再交出去。'),
      option('yandere','想多创造只有我们两个人的时段，也会在意这种亲近是否独属于我。'),
      option('buoyancy','有空就见、聊得来就聊，不必很快规定频率和进度。'),
      option('depend','让分享日常和固定联系慢慢变多，生活里有更多一起做的事。')
    ]
  },
  {
    id:'show-affection', scene:'表达在意',
    text:'对方问：“你平时是怎么表达在意的？”哪个回答更贴近你？',
    options:[
      option('signal','分享一个特别的梗、歌或小东西，希望对方能接住我的频道。'),
      option('quiet','表达通常很简短，即使很在意，语气和表情也未必有明显变化。'),
      option('tsundere','直接说喜欢有些别扭，常嘴上淡淡的，行动上却很上心。'),
      option('contrast','别人面前和私下很不一样，亲近的人才能看到我另一套相处模式。')
    ]
  },
  {
    id:'missed-call', scene:'暂时联系不上',
    text:'你想找对方聊一件事，电话没接通，暂时也没收到解释。你更可能怎么做？',
    options:[
      option('gravity','留一句这件事对我很重要，希望对方有空后认真回应。'),
      option('landmine','会留意有没有其他动态，忍不住猜是不是在避开我。'),
      option('natural','先当作没听见或不方便接，把要说的事直接留言就好。'),
      option('control','想约定以后联系不上的处理方式，最好有个能照着做的规则。')
    ]
  },
  {
    id:'friend-unhappy', scene:'对方心情不好',
    text:'在意的人告诉你，今天过得很不顺。你更容易先怎么回应？',
    options:[
      option('guard','问眼下有什么能帮上的，想替对方解决一件具体的小麻烦。'),
      option('ocean','认真听完，慢慢理解那些没直接说出来的委屈。'),
      option('regret','会想到自己以前也有类似的遗憾，讲着讲着又回到那段往事。'),
      option('flirt','先用熟悉的玩笑或打趣让气氛松一点，再接着陪对方聊。')
    ]
  },
  {
    id:'busy-week', scene:'各自忙碌',
    text:'接下来一周你们都会比较忙，见面和聊天都可能变少。你最想怎么安排？',
    options:[
      option('depend','每天留一点能稳定联系的时间，哪怕只分享几件小事。'),
      option('buoyancy','先各自忙，有空再自然接上，不想让联系变成额外任务。'),
      option('utsu','嘴上答应没问题，心里却容易失落，担心自己慢慢没那么重要。'),
      option('yandere','想先约好一段只属于我们的时间，不希望那点空闲又被别人占去。')
    ]
  },
  {
    id:'direct-compliment', scene:'被认真夸奖',
    text:'对方认真夸你，说和你相处很开心。你更常有什么反应？',
    options:[
      option('tsundere','有点不好意思，嘴上淡化一下，过后却会偷偷开心很久。'),
      option('contrast','在人前可能很克制，私下却会一下变得爱撒娇或特别话多。'),
      option('quiet','回应一句谢谢，表情变化不大，不太会接着讲很多。'),
      option('gravity','会认真回应对方有多重要，也想让对方知道自己的投入。')
    ]
  },
  {
    id:'forgot-promise', scene:'约定被忘记',
    text:'一个不算严重、但你记着的小约定被对方忘了。你更倾向怎么处理？',
    options:[
      option('landmine','心里会先被刺一下，容易从这件小事联想到对方在不在意。'),
      option('regret','会反复想当初说好时的情景，这个没完成的小遗憾不容易翻篇。'),
      option('control','想把约定记下来，设提醒或定个规则，减少以后再发生。'),
      option('clear','直接提醒这件事对自己有意义，再商量补上或调整约定。')
    ]
  },
  {
    id:'small-surprise', scene:'准备小惊喜',
    text:'你准备送对方一个不贵的小惊喜。你的做法更像哪一种？',
    options:[
      option('guard','挑对方最近正好用得上的东西，实用、贴心最重要。'),
      option('natural','直接问喜欢什么；问完才反应过来，好像把惊喜提前说破了。'),
      option('signal','找一个和共同记忆或私人梗有关的东西，别人未必看得懂。'),
      option('explosive','被提前猜中时会急着说“别问了”，其实还在很认真地准备。')
    ]
  },
  {
    id:'after-argument', scene:'分歧之后',
    text:'一次小争执已经结束，日常相处也恢复了。你更常出现哪种后续？',
    options:[
      option('tsunkure','还在后悔自己刚才的语气，想修复，又有点难开口。'),
      option('ocean','表面恢复平静，心里仍需要时间把整件事慢慢消化。'),
      option('moon','会温柔回应对方，但暂时留一点距离，让自己缓一缓。'),
      option('flirt','找个轻松话题、逗对方一下，先把重新靠近的气氛带回来。')
    ]
  },
  {
    id:'your-priority', scene:'留给关系的时间',
    text:'一周很满，终于有一小段可以自己安排的时间。关于在意的人，你更接近哪种想法？',
    options:[
      option('gravity','想认真留给对方，让这段关系得到实实在在的投入。'),
      option('buoyancy','先看当天想做什么，能自然碰上就好，不一定提前占满。'),
      option('utsu','想约对方，又容易担心自己会打扰，犹豫着先把邀请放回心里。'),
      option('regret','会想拿这段时间补上以前错过的约定，总惦记那个没完成的片段。')
    ]
  },
  {
    id:'separate-evening', scene:'对方有别的安排',
    text:'对方这晚想单独去参加自己的活动，不能陪你。哪种反应更接近你？',
    options:[
      option('yandere','会很在意活动里有哪些人，想让对方更偏向选择和我待在一起。'),
      option('control','想把去哪里、几点结束和怎么联系先说定，不太喜欢完全没安排。'),
      option('depend','可以各自活动，但希望结束后聊一会儿、分享一下彼此的晚上。'),
      option('moon','温柔地祝对方玩得开心，自己也留一点不被打扰的安静时间。')
    ]
  },
  {
    id:'others-see-you', scene:'熟悉你的人',
    text:'熟悉的人和不太熟的人，对你的评价会是什么样？选更接近的一种。',
    options:[
      option('contrast','差别挺大，亲近后才会发现我还有很不一样的一面。'),
      option('quiet','大多都觉得我话少、表情淡，不容易从外在看出心情。'),
      option('natural','都说我比较直，有时别人绕了弯，我还在认真按字面理解。'),
      option('tsundere','熟悉的人知道我嘴硬，越在意，越不容易直接承认。')
    ]
  },
  {
    id:'feeling-left-out', scene:'没被接住的瞬间',
    text:'你说了一件很在意的事，对方当时反应很淡。哪种后续更常发生在你身上？',
    options:[
      option('landmine','会马上留意对方的态度变化，委屈或生气来得比较快。'),
      option('clear','换个说法讲清自己想被怎样回应，不方便就约个时间再聊。'),
      option('explosive','先急着追问“你到底有没有在听”，情绪出来后才说得清自己在意什么。'),
      option('tsunkure','回一句硬话把自己撑住，之后又后悔没把真实感受好好讲出来。')
    ]
  },
  {
    id:'comfortable-connection', scene:'最自然的靠近',
    text:'抛开特殊情况，下面哪种日常互动最像你主动靠近一个人的方式？',
    options:[
      option('guard','留意对方需要什么，做点能帮上忙、让生活轻松的小事。'),
      option('signal','分享有趣的联想、爱好和暗号，看看对方能不能接住我的频道。'),
      option('flirt','用打趣、夸赞和一点暧昧，把平常的聊天变得有火花。'),
      option('ocean','先认真听、慢慢了解，信任够了再讲自己心里比较深的部分。')
    ]
  }
];
