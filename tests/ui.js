const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const p=await browser.newPage({viewport:{width:360,height:680},hasTouch:true,isMobile:true});
 p.setDefaultTimeout(3500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const html=`<html class="dark"><meta name="viewport" content="width=device-width, initial-scale=1">
 <body><div class="visible-viewport flex flex-col bg-surface text-on-surface">
 <header class="border-b border-outline-variant bg-surface shrink-0"><div class="px-page-margin h-14 flex items-center gap-gutter-sm"><b>🇲🇾 Malaysia</b></div></header>
 <main class="flex-1 overflow-y-auto"><div class="w-full max-w-[680px] mx-auto px-page-margin py-gutter-md flex flex-col min-h-full">
 <div class="text-center pb-gutter-md"><p class="font-body text-[14px] text-on-surface">You're chatting with 🇲🇾 Malaysia. Say hi!</p><p class="font-body text-[13px] text-on-surface-variant">Be kind, and keep personal details to yourself.</p></div>
 <ol class="flex flex-col" aria-label="Messages"></ol></div></main>
 <footer class="bg-surface border-t shrink-0"><form class="max-w-[680px] mx-auto px-page-margin py-gutter-sm flex items-center gap-gutter-xs"><button type="button" class="px-gutter-md h-11">Skip</button><button type="button" class="w-11 h-11">+</button><input type=text aria-label="Message" placeholder="Say something…" class="flex-1 min-w-0 h-11 px-gutter-md" maxlength="1000"><button class="w-11 h-11" type="submit">➤</button></form></footer></div></body></html>`;
 const fs=require("node:fs");
 const policy=process.env.HEADERS ? fs.readFileSync(process.env.HEADERS,'utf8').match(/^content-security-policy: (.*)$/im)[1].trim() : "default-src 'self'; style-src 'self'; script-src 'self'";
 await p.route('https://twostranger.com/**',r=>r.request().url().endsWith('/test.css') ?
    r.fulfill({contentType:'text/css',body:process.env.CSS?fs.readFileSync(process.env.CSS,'utf8'):''}) :
    r.fulfill({contentType:'text/html; charset=utf-8',headers:{'content-security-policy':policy},body:html.replace('<body>', '<link rel="stylesheet" href="/test.css"><body>')}));
 await p.goto('https://twostranger.com/');
 await p.evaluate(()=>{window.violations=[];document.addEventListener('securitypolicyviolation',e=>violations.push(e.violatedDirective))});
 await p.evaluate(()=>{
   window.prompt=(m,d)=>{window.req=JSON.parse(d);window.calls++;return 'ok'};
   window.calls=0;window.sends=0;window.reacts=0;
   document.querySelector('form').onsubmit=e=>{e.preventDefault();sends++};
   window.add=(text,mine=false)=>{
     const li=document.createElement('li');
     li.className='flex flex-col max-w-[85%] mt-gutter-sm '+(mine?'items-end self-end':'items-start');
     li.innerHTML='<div class="group flex items-center gap-1 max-w-full '+(mine?'flex-row-reverse':'')+'"><button type=button class="text-left px-gutter-md py-gutter-sm"><span class="sr-only">User: </span><span class="font-body text-pretty break-words whitespace-pre-wrap"></span></button><button type=button class="shrink-0 w-7 h-7" aria-label="React to this message">☺</button></div>';
     li.querySelector('.break-words').textContent=text;
     li.querySelectorAll('button').forEach(btn=>btn.onclick=()=>reacts++);
     document.querySelector('ol').append(li);
   };
   add('hi');add("hey! 👋 how’s it going?",true);
 });
 if(process.env.FALLBACK)await p.evaluate(()=>{window.CSSStyleSheet=undefined});
 await p.evaluate(fs.readFileSync(process.env.SCRIPT||'app/src/main/assets/inject.js','utf8'));
 await p.waitForTimeout(120);
 console.log(await p.evaluate(()=>[violations,document.querySelector('.tl-draft svg')?.getBoundingClientRect().width,document.querySelector('.tl-tools').offsetHeight]));
 if(process.env.BASELINE)return;
 assert.equal(await p.locator('.tl-draft svg').evaluate(el=>el.getBoundingClientRect().width),17);
 assert.equal(await p.locator('.tl-tools').evaluate(el=>el.offsetHeight),47);
 assert.equal(await p.locator('.tl-message').nth(1).isVisible(),false);
 await p.evaluate(()=>twoLingo.config({ownButtons:true}));
 assert.equal(await p.locator('.tl-message').nth(1).isVisible(),true);
 await p.evaluate(()=>twoLingo.config({ownButtons:false}));
 assert.deepEqual(await p.evaluate(()=>violations),[]);
 await p.evaluate(()=>{twoLingo.config({out:'الإنجليزية',inc:'العربية',style:'ودّي'});add('halloo')});
 const msg=p.locator('.break-words').first(),input=p.locator('input'),translate=p.getByText('ترجم إلى الإنجليزية');
 const done=t=>p.evaluate(s=>twoLingo.finish(req.id,s),t);
 const btn=p.locator('.tl-message').first();
 await p.locator('.tl-message').nth(2).waitFor();
 assert.equal(await p.locator('.tl-message').count(),3);
 await btn.tap();assert.equal(await p.evaluate(()=>req.text),'hi');await done('مرحباً');
 assert.equal(await msg.textContent(),'مرحباً');assert.equal(await btn.textContent(),'الأصل');
 await btn.tap();assert.equal(await msg.textContent(),'hi');
 await msg.tap();assert.equal(await msg.textContent(),'مرحباً');assert.equal(await p.evaluate(()=>calls),1);
 assert.equal(await p.evaluate(()=>reacts),0);await p.locator('[aria-label="React to this message"]').first().tap();assert.equal(await p.evaluate(()=>reacts),1);
 await p.evaluate(()=>twoLingo.config({tap:false,profile:1}));await msg.tap();assert.equal(await p.evaluate(()=>reacts),2);
 await btn.tap();await btn.tap();assert.equal(await p.evaluate(()=>calls),2);await done('أهلًا');
 await input.fill('أهلا');await translate.tap();await done('Hello');assert.equal(await input.inputValue(),'Hello');
 await p.getByText('تراجع').tap();assert.equal(await input.inputValue(),'أهلا');
 await translate.tap();await input.fill('جديد');await done('Old');assert.equal(await input.inputValue(),'جديد');
 await translate.tap();assert.equal(await done('a'.repeat(1001)),'long');assert.equal(await input.inputValue(),'جديد');
 await translate.tap();await done('');assert.equal(await input.inputValue(),'جديد');
 assert.equal(await p.evaluate(()=>sends),0);
 await p.locator('.tl-tone').tap();assert.equal(await p.evaluate(()=>req.action),'style');
 await p.evaluate(()=>add('Yesterday I was thinking about travelling. What about you?'));
 await p.locator('.tl-message').nth(3).waitFor();
 await p.evaluate(()=>{
   twoLingo.config({tap:true});
   add("أخبارك؟",true);
   add("I’m good, thanks. How’s your day going?");
 });
 for(const width of [320,390,409]){
   await p.setViewportSize({width,height:width===409?818:678});
   await p.evaluate(w=>document.documentElement.classList.toggle('dark',w>=390),width);
   if(process.env.CSS){
     if(!process.env.FALLBACK)await p.screenshot({path:'/tmp/tl'+width+'.png'});
     assert(await p.evaluate(()=>{const b=document.querySelector('.tl-draft').getBoundingClientRect(),t=document.querySelector('.tl-tone').getBoundingClientRect();return t.right<=b.left && b.height<=40 && t.height<=40;}));
     assert(await p.evaluate(()=>[...document.querySelectorAll('.tl-action,form button')].every(b=>b.hidden||b.getBoundingClientRect().left>=0&&b.getBoundingClientRect().right<=innerWidth)));
   }
 }
 await p.evaluate(()=>twoLingo.config({out:'Português (Brasil)',style:'عامية فلسطينية'}));
 assert.equal(await p.locator('.tl-draft').textContent(),'ترجم إلى Português (Brasil)');
 await p.setViewportSize({width:320,height:360});
 assert(await p.evaluate(()=>{const b=document.querySelector('.tl-draft').getBoundingClientRect(),t=document.querySelector('.tl-tone').getBoundingClientRect();return t.right<=b.left && t.left>=0 && b.right<=320;}));
 await p.locator('.tl-message').last().tap();
 await p.evaluate(()=>{document.querySelector('ol').replaceChildren();add('new chat')});
 await done('stale');assert.equal(await msg.textContent(),'new chat');assert.equal(await p.locator('.tl-message').count(),1);
 await p.evaluate(()=>twoLingo.config({glass:false,size:19}));
 assert.equal(await p.locator('[data-tl-glass]').count(),0);
 const draft=p.locator('.tl-draft');
 const reply=(text,lang)=>p.evaluate(([a,b])=>twoLingo.finish(req.id,a,b),[text,lang]);
 const sample=()=>p.evaluate(()=>req.sample);
 await p.evaluate(()=>{twoLingo.config({auto:true,out:'تلقائي'});document.querySelector('ol').replaceChildren();add('Hi');add('This is my own message',true)});
 await input.fill('بخير');await draft.tap();assert.equal(await sample(),undefined);
 assert.equal(await reply('','?'),'uncertain');assert.equal(await input.inputValue(),'بخير');
 await p.evaluate(()=>{add('Comment ça va ? https://example.com test@example.com');add('OK');add('Where are you?',true)});
 await p.locator('li').nth(2).locator('.tl-message').tap();assert.equal(await sample(),undefined);
 await done('كيف الحال؟');
 await draft.tap();assert.equal(await sample(),'Comment ça va ?');
 await reply('Je vais bien','الفرنسية');assert.equal(await input.inputValue(),'Je vais bien');
 assert.equal(await draft.textContent(),'تمت · الفرنسية');
 await p.locator('.tl-undo').tap();assert.equal(await input.inputValue(),'بخير');
 await draft.tap();await input.fill('مسودة جديدة');await reply('stale','الفرنسية');
 assert.equal(await input.inputValue(),'مسودة جديدة');
 await draft.tap();
 await p.evaluate(()=>{document.querySelector('ol').replaceChildren();add('Wie geht es dir?')});
 await reply('stale','الفرنسية');assert.equal(await input.inputValue(),'مسودة جديدة');
 await draft.tap();assert.equal(await sample(),'Wie geht es dir?');
 await reply('','?');assert.equal(await input.inputValue(),'مسودة جديدة');
 await p.evaluate(()=>add('Guten Morgen '.repeat(25)));await draft.tap();assert((await sample()).length<=160);await done('');
 await p.evaluate(()=>twoLingo.config({auto:false,out:'English'}));await draft.tap();
 assert.equal(await sample(),undefined);await done('New draft');
 assert.equal(await input.inputValue(),'New draft');assert.equal(await p.evaluate(()=>sends),0);
 console.log('Passed auto language tests');
 assert.deepEqual(errors,[]);console.log('Passed touch, reactions, settings, draft, rerender and navigation tests');
 }finally{await browser.close()}
})();
