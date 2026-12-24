const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']});
 try {
  const page=await browser.newPage({viewport:{width:390,height:660},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setContent(`<meta name="viewport" content="width=device-width"><div class="visible-viewport flex flex-col"><main class="flex-1 overflow-y-auto"><ol aria-label="Messages" class="swipes"></ol></main>
  <footer class="shrink-0 bg-surface"><form><textarea rows="1" aria-label="Message" enterkeyhint="send" maxlength="1000"></textarea><button type="submit">Send</button><output></output></form></footer></div>`);
  if(process.env.CSS)await page.addStyleTag({path:process.env.CSS});
  await page.evaluate(()=>{
   const list=document.querySelector('ol'), field=document.querySelector('textarea');
   window.add=i=>{
    const li=document.createElement('li');li.dataset.message=i;li.className='items-start';
    li.innerHTML='<div class="group flex"><button type="button"><span class="whitespace-pre-wrap break-words"></span></button></div>';
    li.querySelector('span').textContent='رسالة تجريبية '+i;list.append(li);
   };
   for(let i=0;i<500;i++)add(i);
   // Model a controlled textarea and a live character count.
   field.oninput=()=>{
    field.defaultValue=field.value;
    document.querySelector('output').textContent=field.value.length;
   };
   window.calls=0;window.prompt=()=>{calls++;return ''};
   window.frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  });
  await page.evaluate(fs.readFileSync(process.env.SCRIPT||'app/src/main/assets/inject.js','utf8'));
  const result=await page.evaluate(async()=>{
   const field=document.querySelector('textarea');field.focus();await frame();await frame();
   const toolbar=document.querySelector('.tl-tools');
   const query=Document.prototype.querySelectorAll;
   let scans=0,visits=0;
   Document.prototype.querySelectorAll=function(s){
    const result=query.call(this,s);
    if(s.includes('.tl-message')||s.includes('whitespace-pre-wrap')){scans++;visits+=result.length}
    return result;
   };
   const content='مرحبا كيف الحال '.repeat(3);
   for(const c of content){
    field.value+=c;
    field.dispatchEvent(new InputEvent('input',{bubbles:true,data:c,isComposing:true}));
    await frame();
   }
   await frame();await frame();
   const typed={length:content.length,scans,visits,consistent:field.value===content&&document.activeElement===field&&toolbar===document.querySelector('.tl-tools'),calls};
   scans=visits=0;
   add(501);await frame();await frame();
   const last=document.querySelector('li:last-child'), newButton=!!last.querySelector('.tl-message');
   const addedScans=scans;
   last.querySelector('span').textContent='updated';
   await frame();await frame();
   const one=last.querySelectorAll('.tl-message').length;
   field.replaceWith(field.cloneNode(true));await frame();await frame();
   const toolbars=document.querySelectorAll('.tl-tools').length;
   Document.prototype.querySelectorAll=query;
   return {typed,addedScans,newButton,one,toolbars};
  });
  console.log(JSON.stringify(result));
  assert.deepEqual(errors,[]);assert(result.typed.consistent);assert.equal(result.typed.calls,0);
  if(!process.env.BASELINE){assert.equal(result.typed.scans,0);assert.equal(result.addedScans,0)}
  assert(result.newButton);assert.equal(result.one,1);assert.equal(result.toolbars,1);
 }finally{await browser.close()}
})();
