(function(){
  'use strict';
  const Q=FeelingQuiz, app=document.getElementById('app'), dialog=document.getElementById('info-dialog');
  const TOTAL=Q.questions.length;
  const KEY='feeling-twenty-v3';
  let legacyReport=null;
  try{const old=JSON.parse(localStorage.getItem('feeling-twelve-v2'));if(old?.version===2)legacyReport=FeelingQuizLegacy.calculate(old.answers);}catch{}
  let answers=Array(Q.questions.length).fill(null), current=0, storageOK=true, exportURL=null;
  const h=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const style=t=>`--color:${t.color};--tint:${t.bg}`;
  const complete=()=>answers.every((v,i)=>Q.isValidAnswer(i,v));
  try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved&&saved.version===Q.version&&Array.isArray(saved.answers)&&saved.answers.length===Q.questions.length&&saved.answers.every((v,i)=>v===null||Q.isValidAnswer(i,v))){answers=saved.answers;current=Number.isInteger(saved.current)?Math.min(TOTAL-1,Math.max(0,saved.current)):0;}}catch{storageOK=false;}
  function save(){try{localStorage.setItem(KEY,JSON.stringify({version:Q.version,answers,current}));}catch{storageOK=false;}}
  function go(screen){if(location.hash==='#'+screen)render();else location.hash=screen;}
  function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3200);}
  function modal(title,body){document.getElementById('dialog-title').textContent=title;document.getElementById('dialog-body').innerHTML=body;if(!dialog.open)dialog.showModal();}
  function close(){dialog.close();if(exportURL){URL.revokeObjectURL(exportURL);exportURL=null;}}
  function describe(id){const t=Q.types.find(t=>t.id===id);if(!t)return;modal(t.name,`<div class="type-detail" style="${style(t)}"><div class="type-symbol type-detail-symbol" aria-hidden="true">${t.symbol}</div><h3>${h(t.tag)}</h3><p>${h(t.intro)}</p><div class="tag-row">${t.keywords.map(k=>`<span class="tag" style="background:${t.bg}">${h(k)}</span>`).join('')}</div><details><summary>进一步了解这种人设</summary><h3>相处优势</h3><p>${h(t.strength)}</p><h3>容易卡住的地方</h3><p>${h(t.friction)}</p><h3>你想被怎样对待</h3><p>${h(t.need)}</p><h3>可以试着这样说</h3><p>${h(t.phrase)}</p><h3>给自己的一个小练习</h3><p>${h(t.action)}</p></details><p class="microcopy">这是网络人设的趣味介绍，不是对现实人物的定性。</p></div>`);}
  function home(){const count=answers.filter(v=>v!==null).length;
    return `<section class="hero entry-hero" aria-labelledby="entry-title"><div class="hero-copy entry-copy"><p class="eyebrow">TWENTY WAYS TO FEEL</p><h1 id="entry-title">20种<em>情感人设</em>测试</h1><p class="hero-description">你会是哪一系？点开看看，有没有你。</p></div><div class="entry-types"><p class="entry-type-caption">20种情感底色<span>点开人设，看看含义</span></p><div class="type-grid" aria-label="20种情感人设">${Q.types.map(t=>`<button class="type-card" data-type="${t.id}" style="${style(t)}" aria-label="${t.name}：${h(t.tag)}"><span class="persona-label"><span class="type-symbol" aria-hidden="true">${t.symbol}</span><strong>${t.name}</strong></span><span class="persona-hint">${h(t.keywords[0])}</span></button>`).join('')}</div></div><div class="entry-actions"><div class="actions"><button class="primary" id="start">${count&&!complete()?`继续答题 · ${count}/${TOTAL}`:'开始测试'}</button>${complete()?'<button class="secondary" id="last-result">上次报告</button>':''}</div><p class="microcopy">${TOTAL} 道情境题 · 约 3–5 分钟 · 无需登录</p>${legacyReport?'<button class="text-button legacy-link" id="legacy-result">查看旧版12系报告</button>':''}<p class="entry-disclaimer">仅供趣味娱乐与自我探索，不构成心理诊断或专业建议。</p></div></section><section class="intro-section"><div><p class="section-kicker">不止一个标签</p><h2>读懂你，也读懂<br>你的相处方式。</h2><p class="section-description">你可以很清醒，也会想依赖。不同倾向可以同时存在，不必把自己装进单一的人设。</p></div><div class="feature-grid"><article class="feature"><div class="feature-icon" aria-hidden="true">◒</div><h3>20系倾向分布</h3><p>看见最突出的倾向，以及同时存在的另一面。</p></article><article class="feature"><div class="feature-icon" aria-hidden="true">✳</div><h3>具体的相处解读</h3><p>了解自己的优势、需求和容易卡住的地方。</p></article><article class="feature"><div class="feature-icon" aria-hidden="true">▧</div><h3>可保存的结果卡</h3><p>留下这一次的情感侧写，作为认识自己的起点。</p></article></div></section><aside class="notice"><strong>给开始前的你</strong>请参考最近一段时间真实的相处习惯。题目中的“对方”可以是伴侣、有好感的人或亲近的朋友；选最接近自己的反应即可。网络人设只是趣味表达，本测试未经心理学信效度验证，不作诊断或配对结论。</aside>`;
  }
  function test(){const q=Q.questions[current],count=answers.filter(v=>v!==null).length;
    return `<section class="quiz-wrap"><div class="quiz-top"><button class="text-button" id="back-home">稍后继续</button><span>已完成 ${count} / ${Q.questions.length} 题</span></div><div class="progress-track" role="progressbar" aria-label="答题进度" aria-valuemin="0" aria-valuemax="${TOTAL}" aria-valuenow="${count}"><div class="progress-fill" style="width:${count/TOTAL*100}%"></div></div><article class="question-card scenario-card"><p class="question-label">${h(q.scene)} · ${current+1} / ${TOTAL}</p><h1 id="question-heading" tabindex="-1">${h(q.text)}</h1><p class="question-tip">选最接近你第一反应的一项，细节不必完全吻合；没有经历过，可以参考亲近的朋友或想象相近情境。</p><fieldset class="options"><legend>此时，你更可能怎么做？</legend>${q.options.map((option,i)=>`<label class="option scenario-option"><input type="radio" name="answer" value="${i}" ${answers[current]===i?'checked':''}><span class="option-letter" aria-hidden="true">${String.fromCharCode(65+i)}</span><span class="option-copy">${h(option.text)}</span></label>`).join('')}</fieldset><div class="question-actions"><button class="secondary" id="prev" ${current===0?'disabled':''}>上一题</button><button class="primary" id="next" ${answers[current]===null?'disabled':''}>${current===TOTAL-1?'生成我的报告':'下一题'}</button></div></article><p class="saved-note">${storageOK?'新题库进度保存在当前浏览器，可随时回来继续。':'此浏览器未开启本地保存，请在本次页面中完成答题。'}</p></section>`;
  }
  function cloudCard(){
    if(!window.FeelingCloud?.enabled)return '';
    return '<aside class="cloud-card"><div><strong>留一份这次的情感侧写</strong><p>可选的云端备份，仅保存结果摘要。当前浏览器可再次查看。</p></div><div class="actions"><button class="secondary" id="cloud-save">备份本次报告</button><button class="text-button" id="report-history">查看云端报告</button></div><p class="microcopy" id="cloud-status" role="status" aria-live="polite"></p></aside>';
  }
  function openStoredSummary(row){
    const bank=row.quiz_version===2?FeelingQuizLegacy:Q;
    const type=bank.types.find(t=>t.id===row.primary_type);if(!type)return;
    const ranking=bank.types.map(t=>({...t,score:Number(row.scores?.[t.id])||0,percent:Number(row.percentages?.[t.id])||0})).sort((a,b)=>b.score-a.score||b.percent-a.percent);
    const aux=bank.types.find(t=>t.id===row.secondary_type)||ranking.find(t=>t.id!==type.id);
    modal('报告摘要','<p class="microcopy">'+(row.quiz_version===2?'旧版12系 · 36题':'20系 · 25题')+'</p><p>主系</p><h3>'+h(type.name)+' · '+(Number(row.percentages[type.id])||0).toFixed(1)+'%</h3><p>辅系：'+h(aux.name)+' · '+(Number(row.percentages[aux.id])||0).toFixed(1)+'%</p><p>'+h(type.intro)+'</p><div class="cloud-summary">'+ranking.map(t=>'<p><span>'+h(t.name)+'</span><strong>'+t.percent.toFixed(1)+'%</strong></p>').join('')+'</div><p class="microcopy">仅供趣味娱乐与自我探索，不构成心理诊断或专业建议。</p><button class="secondary" id="history-return">查看云端报告</button>');
    document.getElementById('history-return').onclick=showCloudHistory;
  }
  async function showCloudHistory(){
    modal('我的云端报告','<p role="status">正在读取……</p>');
    try{
      const {reports}=await FeelingCloud.list();
      if(!dialog.open)return;
      modal('我的云端报告','<p>凭证保存在当前浏览器，清理浏览器数据或换设备后无法找回。这里保存的是结果摘要。</p>'+(reports.length?'<div class="cloud-list">'+reports.map(row=>{
        const bank=row.quiz_version===2?FeelingQuizLegacy:Q;const type=bank.types.find(t=>t.id===row.primary_type);if(!type)return '';
        return '<article class="cloud-item"><strong>'+h(type.name)+'</strong><small>'+(row.quiz_version===2?'旧版12系 · 36题':'20系 · 25题')+'</small><span>'+h(new Date(row.created_at).toLocaleString('zh-CN'))+'</span><div class="actions"><button class="secondary" data-report="'+h(row.id)+'">查看摘要</button><button class="text-button" data-delete-report="'+h(row.id)+'">删除</button></div></article>';
      }).join('')+'</div>':'<p>这里还没有备份。完成测试后，可在报告页选择“备份本次报告”。</p>'));
      dialog.querySelectorAll('[data-report]').forEach(button=>button.onclick=()=>{
        openStoredSummary(reports.find(r=>r.id===button.dataset.report));
      });
      dialog.querySelectorAll('[data-delete-report]').forEach(button=>button.onclick=()=>{
        const id=button.dataset.deleteReport;
        modal('删除这份云端报告？','<p>删除后无法恢复，当前本地答题进度仍会保留。</p><div class="dialog-buttons"><button class="primary" id="confirm-cloud-delete">删除报告</button><button class="secondary" id="cancel-cloud-delete">保留报告</button></div>');
        document.getElementById('cancel-cloud-delete').onclick=showCloudHistory;
        document.getElementById('confirm-cloud-delete').onclick=async e=>{
          e.target.disabled=true;
          try{await FeelingCloud.remove(id);toast('这份云端报告已删除');showCloudHistory();}
          catch(error){toast(error.message);e.target.disabled=false;}
        };
      });
    }catch(error){if(dialog.open)modal('暂时无法读取','<p>'+h(error.message)+'</p>');}
  }
  function askCloudSave(){
    const snapshot=answers.slice();
    modal('备份本次报告','<p>确认后，本次选择会发送到云端进行计分校验；数据库仅保存主系、辅系、20系分数、占比和时间，不保存逐题选择。</p><p>无需填写姓名或手机号。系统会生成匿名凭证并保存在当前浏览器；清理浏览器数据、切换网址或换设备后，无法找回这些云端报告。需要长期留存时，也请保存结果卡。</p><p>你可以在“我的云端报告”中删除已备份的摘要。网络不通时，答题和本地报告仍可正常使用。</p><div class="dialog-buttons"><button class="primary" id="confirm-cloud-save">同意并备份</button><button class="secondary" id="cancel-cloud-save">暂不备份</button></div>');
    document.getElementById('cancel-cloud-save').onclick=close;
    document.getElementById('confirm-cloud-save').onclick=async e=>{
      const button=e.target;button.disabled=true;button.textContent='正在备份……';
      try{await FeelingCloud.save(snapshot);close();toast('报告摘要已备份，可在当前浏览器再次查看');const status=document.getElementById('cloud-status');if(status)status.textContent='本次报告已备份。相同作答重复备份不会新增记录。';}
      catch(error){button.disabled=false;button.textContent='重试备份';toast(error.message);}
    };
  }
  function result(){const r=Q.calculate(answers),top=r.primary,second=r.secondary,reading=FeelingReading.build(r);
    const overview=r.close?`你的前几种倾向比较接近。结合关键情境中的具体选择，本次更偏向${top.name}；${second.name}是紧随其后的侧面。`:`这次选择中，${top.name}最突出；同时也带有${second.name}的侧面。${second.tag}，也是你可能展现的相处方式。`;
    return `<section class="report"><div class="print-title">20种情感人设测试 · 探索报告</div><div class="report-top"><button class="text-button" id="back-home">回到首页</button><p>20种情感人设测试 · 本次报告</p></div><section class="result-hero" style="${style(top)}"><p class="eyebrow">你的主要情感人设</p><div class="result-heading"><span class="type-symbol" aria-hidden="true">${top.symbol}</span><div><h1 id="result-heading" tabindex="-1">${top.name}</h1><p class="tagline">${h(top.tag)}</p></div></div><div class="tag-row">${top.keywords.map(k=>`<span class="tag">${h(k)}</span>`).join('')}</div><div class="result-pair"><div class="primary-share"><span>主系占比</span><strong>${top.percent.toFixed(1)}%</strong></div><button class="auxiliary-card" data-type="${second.id}" style="${style(second)}"><span>你的辅系</span><strong>${second.name}</strong><span>${second.percent.toFixed(1)}%</span></button></div><p class="intro">${h(top.intro)}</p><p class="mixed">${h(overview)}</p></section><div class="report-actions"><button class="primary" id="export">保存结果卡</button><button class="secondary" id="copy">复制结果</button><button class="secondary" id="print">打印报告</button></div>${cloudCard()}<div class="report-grid">${reading.slice(0,2).map(s=>`<article class="reading-card full"><h2>${h(s.title)}</h2><p>${h(s.text)}</p></article>`).join('')}<article class="reading-card"><p class="card-label">你带给关系的</p><h2>相处优势</h2><p>${h(top.strength)}</p></article><article class="reading-card"><p class="card-label">值得留意的</p><h2>容易卡住的地方</h2><p>${h(top.friction)}</p></article><article class="reading-card full"><p class="card-label">比人设更重要的</p><h2>你想被怎样对待</h2><p>${h(top.need)}</p></article><article class="reading-card full phrase"><p class="card-label">下次，试着这样说</p><p>${h(top.phrase)}</p></article><article class="reading-card full"><p class="card-label">给自己一个小练习</p><h2>从一件小事开始</h2><p>${h(top.action)}</p></article></div><section class="distribution"><h2>你的20系倾向排序</h2><p class="distribution-intro">根据本次情境选择计算相对占比，合计 100%。它不代表人群排名、患病概率或心理学测量值；条形按最高项等比显示。</p><div class="bar-list">${r.ranked.map((t,i)=>`<div class="bar-item" style="${style(t)}"><div class="bar-head"><button data-type="${t.id}">${t.name}${i===0?' · 主系':i===1?' · 辅系':''}</button><span>${t.percent.toFixed(1)}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${t.score/top.score*100}%"></div></div></div>`).join('')}</div></section><details><summary>这份结果如何产生？</summary><p>25 道日常情境，每题 4 种不同反应。每个选项给主要倾向 3 分、相关倾向 1 分。20种人设各有5次主要、5次相关计分机会，A—D位置均衡分布。主系、辅系分别显示排序前两位，完整占比合计100%。</p><p>主分相同时，依次比较主要倾向命中次数、五组情境中的选择证据及具体作答，给确定的主系计入1分判别分。每次只有一个主系，辅系是紧随其后的另一面，不随机抽取。占比按最终得分计算，显示一位小数并调整舍入，使合计为 100%。分数接近时，报告仍会提醒你还有其他明显侧面。</p><p>这些名称来自网络人设语境，含义并不完全统一。题目、计分和解读由本测试独立编写，未经专业量表的信效度验证。结果会受情境、近期经历和作答方式影响。</p></details><details><summary>可以据此判断别人或决定关系吗？</summary><p>这份报告适合打开一次自我观察或沟通。它不用于判断心理健康、忠诚度、道德品质，也不能计算两个人是否“命中注定”。请以真实相处和直接沟通为准。</p></details><div class="result-bottom"><p>人设是一个观察角度，你的生活比标签更丰富。</p><button class="secondary" id="restart">重新测试</button></div></section>`;
  }

  function restart(){modal('开始一次新的测试？','<p>这会重置本次25题进度。你可以先保存结果卡，已备份的云端摘要仍可查看。</p><div class="dialog-buttons"><button class="primary" id="confirm-restart">开始新测试</button><button class="secondary" id="cancel-restart">保留进度</button></div>');document.getElementById('confirm-restart').onclick=()=>{answers=Array(TOTAL).fill(null);current=0;save();close();go('test');};document.getElementById('cancel-restart').onclick=close;}
  function render(){let screen=location.hash.slice(1)||'home';if(screen==='report'&&!complete())screen='home';if(!['home','test','report'].includes(screen))screen='home';app.innerHTML=screen==='test'?test():screen==='report'?result():home();document.title=screen==='test'?`第 ${current+1} 题 · 20种情感人设测试`:screen==='report'?'我的报告 · 20种情感人设测试':'20种情感人设测试';window.scrollTo({top:0,behavior:'instant'});
    app.querySelectorAll('[data-type]').forEach(el=>el.onclick=()=>describe(el.dataset.type));
    const bind=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn;};
    bind('start',()=>{if(complete())restart();else go('test');});bind('last-result',()=>go('report'));bind('legacy-result',()=>openStoredSummary({quiz_version:2,primary_type:legacyReport.primary.id,secondary_type:legacyReport.secondary.id,scores:Object.fromEntries(legacyReport.ranked.map(t=>[t.id,t.score])),percentages:Object.fromEntries(legacyReport.ranked.map(t=>[t.id,t.percent]))}));bind('back-home',()=>go('home'));bind('restart',restart);
    if(screen==='test'){app.querySelectorAll('input[name="answer"]').forEach(el=>el.onchange=()=>{answers[current]=Number(el.value);save();document.getElementById('next').disabled=false;});bind('prev',()=>{current=Math.max(0,current-1);save();render();});bind('next',()=>{if(answers[current]===null)return;if(current===TOTAL-1){if(!complete()){current=answers.findIndex(v=>v===null);save();render();toast('请完成这一题后再生成报告。');}else go('report');}else{current++;save();render();}});document.getElementById('question-heading').focus({preventScroll:true});}
    if(screen==='report'){bind('cloud-save',askCloudSave);bind('report-history',showCloudHistory);bind('export',exportCard);bind('copy',async()=>{const r=Q.calculate(answers);const msg=`我的20种情感人设测试结果：${r.primary.name}。\n${r.ranked.slice(0,3).map(t=>t.name+' '+t.percent.toFixed(1)+'%').join(' · ')}\n趣味探索，仅代表本次作答。`;try{await navigator.clipboard.writeText(msg);toast('结果文案已复制');}catch{modal('复制结果',`<p>当前浏览器不支持自动复制，请长按选择下面的文字：</p><p style="user-select:text">${h(msg).replace(/\n/g,'<br>')}</p>`);}});bind('print',()=>window.print());document.getElementById('result-heading').focus({preventScroll:true});}
  }
  function wrapText(ctx,text,x,y,maxWidth,lineHeight){let line='';for(const char of text){if(ctx.measureText(line+char).width>maxWidth&&line){ctx.fillText(line,x,y);line=char;y+=lineHeight;}else line+=char;}if(line){ctx.fillText(line,x,y);y+=lineHeight;}return y;}
  async function exportCard(){
    try{
      const r=Q.calculate(answers),top=r.primary,aux=r.secondary,reading=FeelingReading.build(r),canvas=document.createElement('canvas');
      canvas.width=900;
      const ctx=canvas.getContext('2d');if(!ctx)throw Error('canvas');
      const font='"Microsoft YaHei", "PingFang SC", sans-serif',bodySize=26,lineHeight=42;
      const lines=(text,maxWidth)=>{let line='',result=[];for(const char of text){if(ctx.measureText(line+char).width>maxWidth&&line){result.push(line);line=char;}else line+=char;}if(line)result.push(line);return result;};
      ctx.font=bodySize+'px '+font;
      const introLines=lines(top.intro,715),blocks=reading.map(s=>({...s,lines:lines(s.text,715)}));
      const readingStart=540+introLines.length*lineHeight+44;
      const readingHeight=blocks.reduce((sum,s)=>sum+58+s.lines.length*lineHeight+30,0);
      const chartTop=readingStart+readingHeight+22,footerTop=chartTop+910,height=footerTop+210;
      canvas.height=height;
      ctx.fillStyle='#f5f6fb';ctx.fillRect(0,0,900,height);ctx.fillStyle=top.bg;ctx.beginPath();ctx.roundRect(45,45,810,height-90,35);ctx.fill();
      ctx.fillStyle='#20283f';ctx.font='bold 31px '+font;ctx.fillText('20种情感人设测试',90,115);
      ctx.fillStyle=top.color;ctx.font='24px '+font;ctx.fillText('主系 · '+top.percent.toFixed(1)+'%',90,175);
      ctx.font='88px Georgia, serif';ctx.fillText(top.symbol,90,290);ctx.fillStyle='#20283f';ctx.font='bold 64px '+font;ctx.fillText(top.name,230,282);
      ctx.font='28px '+font;wrapText(ctx,top.tag,90,358,715,40);
      ctx.fillStyle='#ffffffb0';ctx.beginPath();ctx.roundRect(90,410,715,100,18);ctx.fill();ctx.fillStyle='#596178';ctx.font='23px '+font;ctx.fillText('辅系',115,451);
      ctx.fillStyle=aux.color;ctx.font='bold 31px '+font;ctx.fillText(aux.name,190,454);ctx.textAlign='right';ctx.fillText(aux.percent.toFixed(1)+'%',780,454);ctx.textAlign='left';
      ctx.fillStyle='#596178';ctx.font='22px '+font;wrapText(ctx,aux.tag,115,489,665,30);
      ctx.fillStyle='#525b70';ctx.font=bodySize+'px '+font;introLines.forEach((line,i)=>ctx.fillText(line,90,560+i*lineHeight));
      let cursor=readingStart;
      for(const block of blocks){
        ctx.strokeStyle='#20283f22';ctx.beginPath();ctx.moveTo(90,cursor);ctx.lineTo(805,cursor);ctx.stroke();
        ctx.fillStyle='#20283f';ctx.font='bold 28px '+font;ctx.fillText(block.title,90,cursor+43);
        ctx.fillStyle='#525b70';ctx.font=bodySize+'px '+font;block.lines.forEach((line,i)=>ctx.fillText(line,90,cursor+91+i*lineHeight));
        cursor+=58+block.lines.length*lineHeight+30;
      }
      ctx.fillStyle='#20283f';ctx.font='bold 29px '+font;ctx.fillText('你的20系完整占比',90,chartTop+40);
      ctx.fillStyle='#596178';ctx.font='21px '+font;ctx.fillText('本次选择的相对分布 · 合计100% · 从左列到右列排序',90,chartTop+82);
      r.ranked.forEach((t,i)=>{
        const x=i<10?90:475,y=chartTop+140+(i%10)*76,width=330;
        ctx.fillStyle='#20283f';ctx.font='bold 24px '+font;ctx.fillText(t.name+(i===0?' · 主':i===1?' · 辅':''),x,y);
        ctx.textAlign='right';ctx.font='23px '+font;ctx.fillText(t.percent.toFixed(1)+'%',x+width,y);ctx.textAlign='left';
        ctx.fillStyle='#ffffffb0';ctx.fillRect(x,y+17,width,9);ctx.fillStyle=t.color;ctx.fillRect(x,y+17,width*t.score/top.score,9);
      });
      ctx.strokeStyle='#20283f33';ctx.beginPath();ctx.moveTo(90,footerTop);ctx.lineTo(805,footerTop);ctx.stroke();ctx.fillStyle='#596178';ctx.font='22px '+font;wrapText(ctx,'仅供趣味娱乐与自我探索，不构成心理诊断或专业建议。',90,footerTop+50,715,34);ctx.fillText('25道情境题 · 本次作答侧写 · 每个人都不止一个标签',90,footerTop+120);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('encode');if(exportURL)URL.revokeObjectURL(exportURL);exportURL=URL.createObjectURL(blob);
      modal('保存你的情感侧写','<p>手机可长按图片保存，也可以点击下载。长图包含主辅系详细解读、相处优势、关系需求、具体建议与20种人设占比，不包含逐题答案。</p><img class="export-image" src="'+exportURL+'" alt="主系、辅系与20系完整占比结果卡"><div class="dialog-buttons"><a class="primary" href="'+exportURL+'" download="20种情感人设测试-结果卡.png">下载图片</a></div>');
    }catch{toast('图片生成失败，请使用截图或打印报告。');}
  }
  document.getElementById('close-dialog').onclick=close;dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});dialog.addEventListener('cancel',()=>{if(exportURL){URL.revokeObjectURL(exportURL);exportURL=null;}});
  document.getElementById('brand').onclick=e=>{e.preventDefault();go('home');};document.getElementById('privacy').onclick=()=>modal('隐私与测试说明','<p>无需注册、手机号或姓名；当前版本没有收款、兑换码核销、统计追踪或第三方广告。</p><p>答题进度保存在当前浏览器；普通答题与生成本地报告不会上传答案。只有你确认“备份本次报告”后，本次选择才会发送到 Supabase 后端校验；数据库仅保存报告摘要，不保存逐题选择。匿名凭证保存在当前浏览器，清理浏览器数据、切换网址或换设备后无法找回云端报告。你可在“我的云端报告”中删除摘要。网站托管及云服务仍可能产生基础访问日志。</p><p>20种类型是网络人设标签，不是临床分类。本测试以日常相处情境作娱乐性探索，不评估抑郁、依恋障碍或其他健康问题。名称也不用于推断现实中的性别、品格或危险程度。</p><p>“重新测试”会覆盖本地答题记录；你也可以点击下面的按钮清除并返回首页。</p><div class="dialog-buttons"><button class="secondary" id="clear-data">清除我的本地记录</button></div>');
  dialog.addEventListener('click',e=>{if(e.target.id==='clear-data'){try{localStorage.removeItem(KEY);localStorage.removeItem('feeling-twelve-v2');legacyReport=null;}catch{}answers=Array(TOTAL).fill(null);current=0;close();go('home');toast('本地答题记录已清除');}});
  if(window.FeelingCloud?.enabled){const historyButton=document.getElementById('cloud-history');historyButton.hidden=false;historyButton.onclick=showCloudHistory;}
  window.addEventListener('hashchange',render);render();
})();
