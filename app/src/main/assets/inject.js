(() => {
  if(window.twoLingo) return;
  const selector='form input[aria-label="Message"],form input[enterkeyhint="send"],form textarea[aria-label="Message"],form textarea[enterkeyhint="send"]';
  const bubble='ol[aria-label="Messages"] li button > span.whitespace-pre-wrap,li .group button > span.break-words.whitespace-pre-wrap,[data-testid="message-text"]';
  const states=new WeakMap(), controls=new WeakMap();
  let field,row,button,undo,hint,pending,saved,revision=0,root;
  let options={out:'الإنجليزية',inc:'العربية',style:'طبيعي',profile:0,tap:true,ownButtons:false,glass:true,size:15};
  const theme=`
    :root{--tl-panel:rgba(255,255,255,.70);--tl-edge:#45668035;--tl-ink:#123048;--tl-sub:#4e6175;--tl-accent:#00645e;--tl-tint:#c6f4ecaa;--tl-self:linear-gradient(125deg,#c5f7eb,#bcdafd);--tl-sky:radial-gradient(ellipse at 4% 18%,#bdedec,transparent 54%),radial-gradient(ellipse at 95% 86%,#dcd5fe,transparent 55%),#edf3fb}
    :root.dark{--tl-panel:rgba(32,45,69,.65);--tl-edge:#c3ddff32;--tl-ink:#f4f8ff;--tl-sub:#b1c4de;--tl-accent:#8df6e1;--tl-tint:#62e9cf16;--tl-self:linear-gradient(120deg,#1f5d64cc,#244d74dd);--tl-sky:radial-gradient(ellipse at -10% 8%,#134755,transparent 56%),radial-gradient(ellipse at 102% 87%,#312758,transparent 56%),#0c1426}
    [data-tl-glass]{background:var(--tl-sky)!important;color:var(--tl-ink)!important}
    [data-tl-glass] > .shrink-0.bg-surface,[data-tl-glass] [data-tl-footer]{background:var(--tl-panel)!important;border-color:var(--tl-edge)!important;backdrop-filter:none}
    [data-tl-glass] > .bg-surface.border-b{z-index:15}
    [data-tl-glass] .text-on-surface-variant,[data-tl-glass] .text-center .font-label{color:var(--tl-sub)!important}
    [data-tl-glass] .text-on-surface{color:var(--tl-ink)!important}
    [data-tl-glass] .text-center .font-body.text-on-surface{color:var(--tl-ink)!important}
    [data-tl-glass] [data-tl-bubble], [data-tl-glass] [data-tl-footer] form :is(button,input,textarea):not([role=menuitem]){
      border:1px solid var(--tl-edge)!important;background:var(--tl-panel)!important;color:var(--tl-ink)!important;border-radius:15px!important;box-shadow:inset 0 1px 0 #ffffff15,0 4px 12px #0914280b
    }
    [data-tl-bubble]{min-width:0;overflow-wrap:anywhere}
    [data-tl-bubble] > span:not(.sr-only){font-size:var(--tl-size,15px)!important;line-height:1.5!important;overflow-wrap:anywhere}
    [data-tl-glass] [data-tl-bubble]{border-radius:18px 18px 18px 5px!important;padding:9px 14px!important;backdrop-filter:none}
    [data-tl-glass] .items-end [data-tl-bubble],[data-tl-glass] .flex-row-reverse [data-tl-bubble]{background:var(--tl-self)!important;border-radius:18px 18px 5px 18px!important}
    [data-tl-glass] [data-tl-footer] form :is(input,textarea)::placeholder{color:var(--tl-sub)}
    [data-tl-glass] [data-tl-footer] form button[type=submit]:enabled,.tl-action.tl-draft{background:linear-gradient(115deg,#92f4dd,#80cfee)!important;color:#082933!important;border-color:#adfff3aa!important}
    .tl-action{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:none;font:600 13px/1.4 system-ui,sans-serif;white-space:nowrap;direction:rtl;cursor:pointer;touch-action:manipulation;border-radius:22px;padding:0 11px;min-height:36px;color:var(--tl-accent);border:1px solid var(--tl-edge);background:var(--tl-tint);backdrop-filter:none;box-shadow:inset 0 1px 0 #ffffff17;transition:transform .15s}
    .tl-action[hidden]{display:none!important}
    .tl-action:active{transform:scale(.96)}
    .tl-action:focus-visible{outline:2px solid var(--tl-accent)}
    .tl-action svg{width:17px;height:17px}
    .tl-action[aria-busy=true] svg{animation:tlspin 1s linear infinite}
    @keyframes tlspin{to{transform:rotate(360deg)}}
    .tl-tools{display:flex;align-items:center;gap:7px;direction:rtl;max-width:680px;margin:auto;padding:9px 15px 2px;font:13px system-ui,sans-serif;color:var(--tl-sub)}
    .tl-tools .tl-tone{margin-inline-start:auto;font-weight:500;color:var(--tl-ink);background:var(--tl-panel);min-width:0;overflow:hidden;justify-content:start}

    .tl-tone svg{flex:none}
    [data-tl-glass] [data-tl-footer] form :is(input,textarea):focus{outline:2px solid var(--tl-accent)!important;outline-offset:0}
    [data-tl-glass] ol[aria-label="Messages"] > li{max-width:96%!important}
    [data-tl-glass] [data-tl-bubble]:has([dir=auto]){text-align:start}
    [data-tl-bubble] span[dir=auto]{display:block;text-align:start}
    .tl-message{border-color:transparent;box-shadow:none}
    .tl-message[data-icon=back]{color:var(--tl-sub);background:transparent;border-color:var(--tl-edge)}
    [data-tl-glass] .group:has(> [data-tl-bubble]){column-gap:6px}
    [data-tl-footer] :is(input,textarea):focus{box-shadow:none!important;transition:none!important}
    [data-tl-footer] .tl-tools{contain:layout paint}
    [data-tl-footer] form textarea[enterkeyhint=send]{min-height:44px}
    [data-tl-glass] [data-tl-footer] form {padding-top:7px}
    [data-tl-glass] [data-tl-footer] form button[type=submit]:disabled{opacity:.56}
    [data-tl-glass] .tl-message{backdrop-filter:none}
    [data-tl-glass] .tl-tools .tl-tone{color:var(--tl-ink);background:transparent}
    
    .tl-message[aria-busy=true]{font-size:12px}
    .tl-action[aria-busy=true]{pointer-events:none}

    .tl-tools .tl-undo{margin-inline-start:auto}
    .tl-draft{min-height:38px;padding:0 15px;font-size:14px}
    @media(max-width:365px){.tl-action{padding:0 8px}.tl-tools{padding-inline:10px}.tl-tools .tl-tone{font-size:12px}}
    @media(prefers-reduced-motion:reduce){.tl-action[aria-busy=true] svg{animation:none}}
  `;
  // Keep basic geometry independent of the decorative sheet on older WebViews.
  try{
    const sheet=new CSSStyleSheet();
    sheet.replaceSync(theme);
    document.adoptedStyleSheets=[...document.adoptedStyleSheets,sheet];
  }catch(unsupported){}
  function layout(node,props){
    for(const [key,value] of Object.entries(props))node.style.setProperty(key,value,'important');
  }
  function toolbar(el){
    layout(el,{display:'flex','align-items':'center','justify-content':'space-between',
      direction:'rtl',gap:'8px','box-sizing':'border-box',width:'100%','max-width':'680px',
      'margin-inline':'auto',padding:'7px 12px 0',height:'47px',overflow:'hidden'});
  }
  function buttonLayout(b,kind){
    const message=kind==='message',draft=kind==='draft';
    layout(b,{display:'inline-flex','align-items':'center','justify-content':'center',
      gap:'6px',direction:'rtl','box-sizing':'border-box',height:message?'36px':'40px',
      'min-height':'0','max-height':'40px','min-width':'0','white-space':'nowrap',
      overflow:'hidden',flex:message?'0 0 auto':'0 1 auto',
      'max-width':message?'72px':draft?'61%':'38%',
      'font-size':draft?'14px':'13px','line-height':'18px',
      'border-radius':'22px',padding:message?'0 10px':'0 12px',
      'font-weight':draft?'600':'500','touch-action':'manipulation'});
    if(message){
      b.style.background='var(--tl-tint,rgba(66,167,156,.14))';
      b.style.color='var(--tl-accent,inherit)';
    }else if(draft){
      b.style.background='linear-gradient(120deg,#90f1df,#8ed7fb)';
      b.style.color='#092b36';
    }
  }
  function visible(b,on){
    if(b.hidden===!on && b.style.display===(on?'inline-flex':'none'))return;
    b.hidden=!on;
    b.style.setProperty('display',on?'inline-flex':'none','important');
  }
  const icons={
    translate:'M3 5h12M9 2v3M13 5c-1 6-5 10-10 12M6 9c1 2 3 4 5 5M12 21l5-12 5 12M14 17h6',
    tone:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    back:'M4 10h10a6 6 0 0 1 0 12h-3M9 5l-5 5 5 5',
    wait:'M21 12a9 9 0 1 1-9-9'
  };
  function label(b,title,icon='translate'){
    if(b.dataset.label===title && b.dataset.icon===icon)return;
    b.dataset.label=title;b.dataset.icon=icon;
    b.setAttribute('aria-busy',String(icon==='wait'));
    const message=b.classList.contains('tl-message');
    b.replaceChildren();
    b.setAttribute('aria-label',title);
    if(!message){
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
      for(const [k,v] of Object.entries({width:17,height:17,viewBox:'0 0 24 24','aria-hidden':'true',
        fill:'none',stroke:'currentColor','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round'}))svg.setAttribute(k,v);
      layout(svg,{width:'17px',height:'17px','max-width':'17px','max-height':'17px',flex:'0 0 17px'});
      path.setAttribute('d',icons[icon]);svg.append(path);b.append(svg);
    }
    const caption=document.createElement('span');
    caption.textContent=title;
    layout(caption,{'white-space':'nowrap',overflow:'hidden','text-overflow':'ellipsis','min-width':'0'});
    b.append(caption);
  }
  function make(action){
    const b=document.createElement('button');
    b.type='button';b.className='tl-action';
    b.onpointerdown=e=>e.preventDefault();
    b.onclick=e=>{e.preventDefault();e.stopPropagation();if(e.isTrusted)action()};
    return b;
  }
  function paint(el){
    const b=controls.get(el),s=states.get(el);
    const own=el.closest('.items-end.self-end,.flex-row-reverse');
    visible(b,!own||options.ownButtons||!!s?.shown||pending?.el===el);
    if(pending?.el===el)label(b,'…','wait');
    else if(s?.shown)label(b,'الأصل','back');
    else label(b,'ترجم');
  }
  function bind(el){
    if(el.children.length)return;
    const container=el.closest('button')||el;
    if(!container.hasAttribute('data-tl-bubble'))container.setAttribute('data-tl-bubble','');
    let b=controls.get(el);
    if(!b){
      b=make(()=>toggle(el));controls.set(el,b);
      b.classList.add('tl-message');b.source=el;buttonLayout(b,'message');
    }
    if(!b.isConnected||b.parentElement!==container.parentElement)container.after(b);
    if(!el.hasAttribute('dir'))el.dir='auto';
    const s=states.get(el);
    if(s && el.textContent!==(s.shown?s.after:s.before))states.delete(el);
    paint(el);
  }
  // Full traversal is reserved for initial setup and changes to button visibility.
  const listSelector='ol[aria-label="Messages"],ol.swipes';
  const rowSelector='li[data-message],ol[aria-label="Messages"] li,ol.swipes li';
  let currentForm;
  function invalidateDraft(){
    revision++;
    if(!saved)return;
    saved=null;
    visible(undo,false);visible(hint,true);
    if(pending?.el!==field)label(button,replyTitle());
  }
  function syncComposer(){
    const input=document.querySelector(selector);
    root=input?.closest('.visible-viewport')||document.querySelector(listSelector)?.closest('.visible-viewport');
    if(root)root.toggleAttribute('data-tl-glass',options.glass);
    if(input!==field || (input&&(!row?.isConnected||input.form!==currentForm||row.parentElement!==input.form?.parentElement))){
      field?.removeEventListener('input',invalidateDraft);
      currentForm?.removeEventListener('submit',invalidateDraft,true);
      currentForm=input?.form;
      row?.remove();field=input;revision++;saved=null;
      if(!input||!currentForm)return;
      row=document.createElement('div');row.className='tl-tools';toolbar(row);
      button=make(()=>{if(!input.disabled && input.value.trim())start(input,true);else input.focus()});
      button.classList.add('tl-draft');buttonLayout(button,'draft');
      undo=make(()=>{if(saved && saved.after===input.value && !input.disabled)set(input,saved.before)});
      label(undo,'تراجع','back');buttonLayout(undo,'undo');visible(undo,false);
      undo.classList.add('tl-undo');
      hint=make(()=>{if(!pending)prompt('TwoLingo',JSON.stringify({action:'style'}))});
      hint.classList.add('tl-tone');buttonLayout(hint,'tone');hint.title='أسلوب الرد';
      row.append(button,undo,hint);
      input.addEventListener('input',invalidateDraft);
      input.form.parentElement.setAttribute('data-tl-footer','');
      currentForm.addEventListener('submit',invalidateDraft,true);
      input.form.before(row);
    }
    if(input){
      if(pending?.el===field)label(button,'جارٍ الترجمة…','wait');
      else label(button,replyTitle());
      label(hint,options.style,'tone');
      if(saved&&(saved.after!==input.value||(saved.anchor&&!saved.anchor.isConnected))){saved=null;visible(undo,false);visible(hint,true);label(button,replyTitle())}
    }
  }
  function set(input,value){
    const proto=input instanceof HTMLInputElement?HTMLInputElement.prototype:HTMLTextAreaElement.prototype;
    Object.getOwnPropertyDescriptor(proto,'value').set.call(input,value);
    input.dispatchEvent(new Event('input',{bubbles:true}));input.dir='auto';
  }
  // Use the original text of a received bubble, never a translated rendering.
  function original(el){
    const state=states.get(el);
    return state?.shown && state.after===el.textContent ? state.before : el.textContent;
  }
  function sampleForReply(){
    const list=field?.closest('.visible-viewport')?.querySelector(listSelector);
    if(!list)return null;
    const messages=list.querySelectorAll(bubble);
    let seen=0;
    for(let i=messages.length-1;i>=0&&seen<4;i--){
      const el=messages[i];
      if(!el.closest('li.items-start')||el.closest('.items-end,.flex-row-reverse,.self-end'))continue;
      seen++;
      const value=original(el).replace(/(?:https?:\/\/|www\.)\S+|\S+@\S+|@[\w.]+|[+\d][\d ()-]{5,}/gi,' ')
        .replace(/\s+/g,' ').trim().slice(0,160).replace(/[\uD800-\uDBFF]$/,'');
      const letters=value.match(/\p{L}/gu)||[];
      if(letters.length<4&&!(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(value)&&letters.length>=2))continue;
      if(/^(hi+|hey+|ok(ay)?|ha(ha)+|lol+|هههه+)\W*$/i.test(value))continue;
      return {el,value,original:original(el)};
    }
    return null;
  }
  function replyTitle(){
    if(!options.auto)return 'ترجم إلى '+options.out;
    if(saved?.language&&saved.anchor?.isConnected)return 'تمت · '+saved.language;
    return 'ترجم تلقائيًا';
  }
  function start(el,draft){
    if(pending){
      const b=draft?button:controls.get(el);
      if(b&&pending.el!==el){
        label(b,'انتظر…','wait');
        setTimeout(()=>{if(b.isConnected&&b.dataset.label==='انتظر…'){if(draft)syncComposer();else paint(el)}},800);
      }
      return;
    }
    const text=draft?el.value:el.textContent;
    if(!text.trim())return;
    const id=Math.random().toString(36).slice(2);
    const source=draft&&options.auto?sampleForReply():null;
    const request={id,draft,text};
    if(source)request.sample=source.value;
    pending={el,draft,text,id,revision,profile:options.profile,source};
    if(draft)label(button,'جارٍ الترجمة…','wait');else paint(el);
    if(prompt('TwoLingo',JSON.stringify(request))!=='ok')finish(id,'');
  }
  function show(el,s,shown){
    s.shown=shown;el.textContent=shown?s.after:s.before;
    if(shown)el.dir='auto';
    else if(s.dir==null)el.removeAttribute('dir');else el.dir=s.dir;
    paint(el);
  }
  function toggle(el){
    if(pending?.el===el)return;
    const s=states.get(el);
    if(s?.shown&&el.textContent===s.after)show(el,s,false);
    else if(s&&el.textContent===s.before&&s.profile===options.profile)show(el,s,true);
    else start(el,false);
  }
  function finish(id,result,language=""){
    if(!pending||pending.id!==id)return;
    const {el,draft,text,revision:rev,profile,source}=pending;
    pending=null;
    if(draft)syncComposer();
    else if(el.isConnected&&controls.has(el))paint(el);
    if(!el.isConnected)return;
    if(draft){
      if(field!==el||rev!==revision||el.value!==text||el.disabled)return;
      if(source&&(!source.el.isConnected||original(source.el)!==source.original))return;
      if(language==='?')return 'uncertain';
      if(!result)return;
      if(el.maxLength>=0&&result.length>el.maxLength)return 'long';
      set(el,result);saved={before:text,after:result,language,anchor:source?.el};label(button,replyTitle());visible(hint,false);visible(undo,true);
    }else if(result && el.textContent===text && el.matches(bubble)){
      const s={before:text,after:result,profile,dir:el.getAttribute('dir')};
      states.set(el,s);show(el,s,true);
    }
  }
  document.addEventListener('click',e=>{
    if(!options.tap||!e.isTrusted||!window.getSelection().isCollapsed||e.target.closest('a,.tl-action'))return;
    const el=e.target.closest(bubble)||e.target.closest('button[data-tl-bubble]')?.querySelector(bubble);
    if(!el||el.children.length)return;
    if(!controls.has(el))bind(el);
    e.preventDefault();e.stopPropagation();toggle(el);
  },true);
  const dirtyRows=new Set();
  let composerDirty=false;
  function refreshRow(item){
    if(!item.isConnected)return;
    item.querySelectorAll('.tl-message').forEach(b=>{
      if(!b.source?.isConnected||!b.source.matches(bubble)||!b.parentElement.contains(b.source))b.remove();
    });
    if(item.matches(bubble))bind(item);
    else item.querySelectorAll(bubble).forEach(bind);
  }
  function flush(){
    if(composerDirty){composerDirty=false;syncComposer()}
    for(const item of dirtyRows)refreshRow(item);
    dirtyRows.clear();
  }
  function observeChanges(records){
    if(field&&(!field.isConnected||!row?.isConnected||field.form!==currentForm||
        currentForm?.parentElement!==row.parentElement))composerDirty=true;
    if(saved?.anchor&&!saved.anchor.isConnected)composerDirty=true;
    for(const record of records){
      const host=record.target.nodeType===1?record.target:record.target.parentElement;
      // Controlled textarea text, counters, keyboard composition and our own
      // button labels should never trigger a scan of chat history.
      if(!host||host===field||host===row||host.closest('.tl-action,.tl-tools'))continue;
      if(currentForm?.contains(host)&&field?.isConnected)continue;
      const item=host.closest(rowSelector);
      if(item){
        if(record.type==='childList'&&!record.removedNodes.length&&record.addedNodes.length===1&&
            record.addedNodes[0].classList?.contains('tl-message'))continue;
        dirtyRows.add(item);
        continue;
      }
      if(record.type!=='childList')continue;
      if(host.matches(bubble))dirtyRows.add(host);
      for(const node of record.addedNodes){
        if(node.nodeType!==1||node.matches('.tl-tools,.tl-action'))continue;
        if(node.matches(rowSelector)||node.matches(bubble)){dirtyRows.add(node);continue}
        if(!field&&(node.matches(selector)||node.querySelector(selector)))composerDirty=true;
        if(node.matches(listSelector))composerDirty=true;
        // A whole list can arrive with a route change. Walk only its new subtree.
        node.querySelectorAll(bubble).forEach(el=>dirtyRows.add(el.closest(rowSelector)||el));
      }
    }
    if(composerDirty||dirtyRows.size)flush();
  }
  window.twoLingo={finish,config(next){
    const previous=options.ownButtons;
    Object.assign(options,next);
    document.documentElement.style.setProperty('--tl-size',options.size+'px');
    if(previous!==options.ownButtons)document.querySelectorAll(bubble).forEach(bind);
    syncComposer();
  }};
  syncComposer();
  document.querySelectorAll(bubble).forEach(bind);
  new MutationObserver(observeChanges).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
