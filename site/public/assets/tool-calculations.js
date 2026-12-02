(() => {
  const format = (n, lang) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {style:'currency',currency:'EUR',maximumFractionDigits:2}).format(n);
  const functions = {
    energy(v) { return [1,2].map(i=>v.distance * v['consumption'+i] * v['price'+i] / 100); },
    finance(v) { return [1,2].map(i=>v['upfront'+i] + v['payment'+i] * v['months'+i] + v['extra'+i] - v['resale'+i]); },
    ownership(v) { return [(v.purchase - v.resale + v.finance) / v.months + v.ongoing / 12]; },
    depreciation(v) { return [v.purchase - v.resale, (v.purchase - v.resale) / v.months]; }
  };
  const labels = {
    energy:[['Énergie annuelle, offre 1','Énergie annuelle, offre 2'],['Annual energy, offer 1','Annual energy, offer 2']],
    finance:[['Coût net, offre 1','Coût net, offre 2'],['Net cost, offer 1','Net cost, offer 2']],
    ownership:[['Coût mensuel estimé'],['Estimated monthly cost']],
    depreciation:[['Perte de valeur totale estimée','Perte de valeur mensuelle estimée'],['Estimated total value loss','Estimated monthly value loss']]
  };
  const lang=document.documentElement.lang.startsWith('en')?'en':'fr';
  for(const form of document.querySelectorAll('form[data-tool]')){
    const calc=functions[form.dataset.tool];
    if (!calc) continue;
    const out=form.querySelector('output');
    form.hidden=false;
    form.addEventListener('input',()=>{out.replaceChildren();});
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if (!form.reportValidity()) return;
      const v=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,Number(value)]));
      const values=calc(v);
      if (values.some(n=>!Number.isFinite(n))) {
        out.textContent=lang==='fr'?'Montants hors limites. Vérifiez vos chiffres.':'Figures out of range. Check your inputs.';
        return;
      }
      out.replaceChildren(...values.map((n,i)=>{
        const row=document.createElement('span');
        row.textContent=labels[form.dataset.tool][lang==='fr'?0:1][i]+' · '+format(n,lang);
        return row;
      }));
    });
  }
})();
