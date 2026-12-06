// Labeled step chips. <div class="prog" data-step="N"></div>: steps before N are done (ticked), N is current, after N are upcoming.
(function(){
  const steps=['Account','Profile','Rate','Screening'];
  const tick='<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.querySelectorAll('.prog[data-step]').forEach(el=>{
    const cur=+el.dataset.step;
    el.setAttribute('role','list');el.setAttribute('aria-label','Sign-up steps');
    el.innerHTML=steps.map((s,i)=>{
      const n=i+1,state=n<cur?'done':n===cur?'now':'todo';
      const lead=state==='done'?tick:'<span class="n">'+n+'</span>';
      const sr=state==='done'?' (done)':state==='now'?' (current step)':'';
      return '<span class="c '+state+'" role="listitem"'+(state==='now'?' aria-current="step"':'')+'>'+lead+s+'<span class="sr">'+sr+'</span></span>';
    }).join('');
  });
})();
