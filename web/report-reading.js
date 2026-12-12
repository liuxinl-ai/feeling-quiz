(function(root){
  'use strict';
  // Original relationship-language descriptions, not clinical interpretations.
  const facets={
    gravity:{focus:'认真投入，并确认彼此在关系里的重要性',side:'遇到真正重要的人，你仍会投入很深，希望彼此坚定选择'},
    buoyancy:{focus:'让亲近与各自的自由同时存在',side:'相处变得紧绷时，你也需要退回轻松、可以各忙各的节奏'},
    signal:{focus:'找到能接住自己联想和兴趣的同频感',side:'独特的爱好、联想或小暗号，也可能比常规表达更能传递你的喜欢'},
    ocean:{focus:'先在心里消化感受，再逐渐向信任的人表达',side:'有些感受你会先放在心里，等想清楚、信任足够后再分享'},
    moon:{focus:'温柔地关心对方，同时保留一点自己的距离',side:'你也有温柔而克制的一面，愿意陪伴，却不一定把所有心事都说出'},
    landmine:{focus:'留意互动里的细微信号，确认自己有没有被重视',side:'回复、语气或约定中的小变化，也可能牵动你的情绪'},
    utsu:{focus:'把难过留给自己，并等待被理解和接住',side:'失落时你也可能先把原因归到自己身上，想被安慰却不容易开口'},
    tsunkure:{focus:'在意时先撑住语气，事后再反复回想自己的表达',side:'话说得硬一点之后，你也可能回头懊恼，担心自己把人推远了'},
    clear:{focus:'在心动中保留判断，也照顾自己的边界',side:'即使很在意，你也会留出一部分判断，观察这段相处是否适合自己'},
    guard:{focus:'通过解决实际需要、照顾日常来表达在意',side:'你也会用行动补上关心，留意对方眼前真正需要什么'},
    depend:{focus:'通过日常分享和持续陪伴获得亲近感',side:'与你亲近的人保持联系、分享小事，也能让你更踏实'},
    flirt:{focus:'用打趣、夸赞和暧昧让关系产生火花',side:'你也会用轻松的玩笑试探距离，让亲近多一点心动的趣味'},
    yandere:{focus:'确认这份亲近的独特性，希望自己被优先选择',side:'当注意力被分走时，你也可能格外在意自己是不是最特别的那个'},
    control:{focus:'先建立计划和规则，让相处更可预期',side:'面对不确定，你也可能想主动定下安排，借清晰的节奏让自己安心'},
    regret:{focus:'珍惜过去，并试图补上没有说完或做完的片段',side:'旧约定、没说出口的话和未完成的故事，也可能在你心里停留较久'},
    quiet:{focus:'用少量、必要的回应表达自己',side:'有些时刻你的在意不太写在脸上，也需要别人从细小回应里慢慢读懂'},
    contrast:{focus:'随熟悉程度和场合，逐渐展现不同侧面',side:'真正放松以后，你也可能展现与第一印象很不一样的亲近方式'},
    tsundere:{focus:'把害羞藏进轻轻的否认，再用行动露出关心',side:'被看穿好感时，你也可能先淡化在意，关心却仍从行动里流露出来'},
    natural:{focus:'顺着真心直接回应，不刻意设计每句话的效果',side:'你也有顺着字面和真心回应的一面，遇到暗示时可能需要再确认一句'},
    explosive:{focus:'在被触动时直接反应，缓下来再表达柔软',side:'在意被戳中时，你也可能先着急、语气变强，平静后才把关心说清楚'}
  };
  function build(result){
    const main=result.primary,aux=result.secondary;
    if(!main||!aux||main.id===aux.id||!facets[main.id]||!facets[aux.id])throw Error('invalid_report');
    const pair='你更倾向'+facets[main.id].focus+'；与此同时，'+facets[aux.id].side+'。';
    const closeness=result.close?'两项得分接近，说明本次作答里两种反应都比较明显，可以对照不同情境来看。':'主系是本次更突出的倾向，辅系补充另一种反应；它们可能随对象和情境切换。';
    return [
      {id:'pair',title:main.name+' × '+aux.name+' · 主辅解读',text:pair+closeness},
      {id:'auxiliary',title:'辅系带来的另一面',text:aux.intro},
      {id:'strength',title:'你带给关系的优势',text:main.strength},
      {id:'friction',title:'容易卡住的地方',text:main.friction},
      {id:'needs',title:'你想被怎样对待',text:main.need+' 辅系也提示，你可能需要：'+aux.need},
      {id:'phrase',title:'下次，试着这样说',text:main.phrase},
      {id:'action',title:'给自己的一个小练习',text:main.action}
    ];
  }
  root.FeelingReading={build};
  if(typeof module!=='undefined')module.exports=root.FeelingReading;
})(typeof window!=='undefined'?window:globalThis);
