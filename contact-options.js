(() => {
  const trigger = document.getElementById('emailLink');
  if (!trigger || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const address = trigger.getAttribute('href').slice(7);
  const dialog = document.createElement('dialog');
  dialog.id = 'mailChoices';
  dialog.setAttribute('aria-labelledby', 'mailHeading');
  dialog.innerHTML = `
    <style>
    #mailChoices {
      --mc-bg:#fff;--mc-text:#101724;--mc-muted:#465670;--mc-rule:#dce2ef;--mc-hover:#ebefff;--mc-focus:#294de7;
      position:fixed;inset:0;margin:auto;width:min(390px,calc(100vw - 28px));max-height:90vh;
      box-sizing:border-box;overflow:auto;overscroll-behavior:contain;padding:22px;
      font:500 15px/1.45 Manrope,system-ui,sans-serif;
      color:var(--mc-text);background:var(--mc-bg);border:1px solid var(--mc-rule);border-radius:24px;
      box-shadow:0 18px 64px #030e2838;text-align:left;
    }
    html[data-theme=dark] #mailChoices {
      --mc-bg:#15223b;--mc-text:#f4f7ff;--mc-muted:#c3cfe3;--mc-rule:#405778;--mc-hover:#24385c;--mc-focus:#a9bfff;
    }
    #mailChoices::backdrop{background:rgba(4,12,31,.6)}
    #mailChoices #mailHeading{font:800 24px/1.3 Manrope,system-ui,sans-serif;letter-spacing:-.04em;color:inherit;margin:0 40px 0 0}
    #mailChoices #mailAddress{display:block;font:inherit;color:var(--mc-muted);overflow-wrap:anywhere;margin:5px 0 20px;user-select:all}
    #mailChoices :is(a,button){box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:8px;
      font:700 14px/1.4 Manrope,system-ui,sans-serif;color:var(--mc-text);background:transparent;text-decoration:none;
      cursor:pointer;border:1px solid var(--mc-rule);border-radius:14px;padding:13px 15px;margin:9px 0 0;width:100%;text-align:left}
    #mailChoices #mailClose{position:absolute;right:14px;top:14px;border:0;border-radius:50%;margin:0;padding:0;width:40px;height:40px;justify-content:center}
    #mailChoices :is(a,button):hover{background:var(--mc-hover)}
    #mailChoices :is(a,button):focus-visible{outline:2px solid var(--mc-focus);outline-offset:2px}
    #mailChoices #mailGmail{background:#294de7;color:white;border-color:#294de7}
    #mailChoices #mailGmail:hover{background:#193abe}
    #mailChoices svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    #mailChoices [role=status]:not(:empty){margin-top:14px;color:var(--mc-muted);font-weight:600;font-size:14px}
     
    #mailChoices #mailCopy.copied{background:var(--mc-hover);border-color:#32b787}
    #mailCopy .mailTick,#mailCopy.copied .copySheets{display:none}
    #mailCopy.copied .mailTick{display:block;stroke:#147951;stroke-width:2.6}
    html[data-theme=dark] #mailCopy.copied .mailTick{stroke:#66e6bb}
    #mailChoices #mailCopy.copied{background:#d8faeb;color:#095a40}
    #mailChoices #mailCopy.copied .mailTick{stroke:#095a40}
    #mailChoices #mailDefault.moving{background:var(--mc-hover);border-color:var(--mc-focus)}
    @media(prefers-reduced-motion:no-preference){
      #mailChoices[open] :is(#mailGmail,#mailCopy,#mailDefault){animation:mailRise .45s cubic-bezier(.2,.8,.2,1) backwards}
      #mailChoices[open] #mailCopy{animation-delay:.08s}
      #mailChoices[open] #mailDefault{animation-delay:.16s}
      #mailChoices[open] :is(#mailGmail,#mailDefault).moving,#mailChoices[open] #mailCopy.copied{animation:mailPress .42s ease-out}
      #mailChoices #mailCopy.copied .mailTick{animation:mailPop .65s ease-out}
      #mailChoices #mailCopy.copied .mailTick path{stroke-dasharray:25;animation:mailDraw .5s ease-out}
      @keyframes mailPress{0%{transform:scale(.96)}55%{transform:scale(1.025)}100%{transform:none}}
      @keyframes mailPop{0%{transform:scale(.3)}55%{transform:scale(1.35)}100%{transform:none}}
      @keyframes mailRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
      #mailChoices[open]{animation:mailEnter .22s ease-out}
      #mailChoices[open]::backdrop{animation:mailFade .18s ease-out}
      #mailChoices :is(a,button){transition:background-color .18s,transform .15s,border-color .18s}
      #mailChoices :is(a,button):active{transform:scale(.975)}
      #mailChoices #mailGmail.moving svg{animation:mailLaunch .46s ease-out}
      #mailChoices #mailDefault.moving svg{animation:mailTilt .5s ease-out}

      #mailChoices [role=status]:not(:empty){animation:mailEnter .22s ease-out}
      @keyframes mailEnter{from{opacity:0;transform:translateY(9px) scale(.98)}to{opacity:1;transform:none}}
      @keyframes mailFade{from{opacity:0}to{opacity:1}}
      @keyframes mailLaunch{40%{transform:translate(15px,-15px);opacity:0}41%{transform:translate(-12px,12px);opacity:0}100%{transform:none;opacity:1}}
      @keyframes mailTilt{30%{transform:translateY(-8px) rotate(-22deg)}65%{transform:rotate(8deg)}100%{transform:none}}
      @keyframes mailDraw{from{stroke-dashoffset:25}to{stroke-dashoffset:0}}
    }
    </style>
    <div id="mailHeading">Email Athul</div>
    <button id="mailClose" type="button" aria-label="Close email options"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18L18 6"/></svg></button>
    <span id="mailAddress"></span>
    <a id="mailGmail" target="_blank" rel="noopener noreferrer">Compose in Gmail<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5M6 5h13v13"/></svg></a>
    <button id="mailCopy" type="button">Copy email address<svg class="mailTick" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12l6 6L21 6"/></svg><svg class="copySheets" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"/></svg></button>
    <a id="mailDefault">Open default mail app<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M3 7l9 6 9-6"/></svg></a>
    <div role="status" aria-live="polite"></div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const text = find('#mailAddress'), status = find('[role=status]');
  text.textContent = address;
  find('#mailGmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address);
  find('#mailDefault').href = trigger.href;
  const copyButton=find('#mailCopy');
  const gmail=find('#mailGmail'), mail=find('#mailDefault');
  let pending;
  function reset(){
    clearTimeout(pending);
    for(const el of [gmail,mail,copyButton]){
      el.classList.remove('moving','copied');
      el.firstChild.nodeValue=el.dataset.label;
    }
    status.textContent='';
  }
  for(const el of [gmail,mail,copyButton])el.dataset.label=el.firstChild.nodeValue;
  dialog.addEventListener('close',reset);
  for(const link of [mail,gmail]){
    link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.defaultPrevented)return;
      reset();
      void link.offsetWidth;
      link.classList.add('moving');
      const web=link===gmail;
      link.firstChild.nodeValue=web?'Opening Gmail…':'Opening mail app…';
      function finish(){
        reset();
        status.textContent=web?'If Gmail didn’t open, try copying the address.':'If your mail app doesn’t open, use Gmail or copy the address.';
      }
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){
        pending=setTimeout(finish,800);
        return;
      }
      event.preventDefault();
      pending=setTimeout(()=>{
        if(!dialog.open)return;
        pending=setTimeout(finish,700);
        if(web){
          const tab=window.open('about:blank','_blank');
          if(tab){tab.opener=null;tab.location.replace(link.href);}
          else location.assign(link.href);
        }else location.assign(link.href);
      },460);
    });
  }
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls',dialog.id);
  trigger.addEventListener('click', event => {
    event.preventDefault();
    status.textContent = '';
    copyButton.classList.remove('copied');
    dialog.showModal();
  });
  find('#mailClose').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  copyButton.onclick = async () => {
    reset();
    void copyButton.offsetWidth;
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
    }
    if(copied){copyButton.classList.add('copied');copyButton.firstChild.nodeValue='Copied!';}
    status.textContent = copied ? 'Email copied!' : 'Select the address above and copy it manually.';
  };
})();