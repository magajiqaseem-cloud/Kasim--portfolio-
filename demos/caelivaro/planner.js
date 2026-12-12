'use strict';
(() => {
 const models=[
  ['s6','Caelivaro S6','Light jet',6,'2,000 nm','Club seating','A compact club cabin for short business trips.',3400],
  ['g10','Caelivaro G10','Super-midsize jet',10,'3,500 nm','Club seats and galley','A longer cabin with a separate refreshment galley.',5900],
  ['x14','Caelivaro X14','Ultra-long-range jet',14,'6,800 nm','Dining lounge and private suite','An overnight cabin with a private rest suite.',9800]
 ];
 const ports=[['DXB','Dubai','United Arab Emirates'],['RUH','Riyadh','Saudi Arabia'],['KWI','Kuwait City','Kuwait'],['LTN','London','United Kingdom'],['LBG','Paris','France'],['TEB','New York area','United States'],['HKG','Hong Kong','China'],['PVG','Shanghai','China']];
 const el=id=>document.getElementById(id);
 const from=el('trip-from'),to=el('trip-to'),jet=el('trip-jet'),pax=el('trip-pax'),hours=el('trip-hours'),legs=el('trip-legs');
 const err=el('trip-error'),out=el('trip-result'),detail=el('trip-detail'),use=el('trip-use'),form=el('charter-form'),draft=el('enquiry-draft'),estatus=el('enquiry-status'),itinerary=el('enquiry-itinerary');
 const cards=el('fleet-cards'),pick=el('fleet-pick'),tbl=el('fleet-table'),dest=el('destination-cards');
 const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
 let current=null;
 models.forEach(([id,name,cl,guests,range,cabin,blurb],n)=>{
  cards.insertAdjacentHTML('beforeend',`<article class="aircraft"><img src="assets/${id}.webp" width="640" height="360" alt="Fictional ${name} business jet" loading="lazy" decoding="async"><p class="eyebrow">0${n+1} / ${cl}</p><h3>${name}</h3><p class="fine">${blurb}</p><dl><div><dt>Guests</dt><dd>Up to ${guests}</dd></div><div><dt>Concept range</dt><dd>${range}</dd></div></dl><a class="button outline" data-jet="${id}" href="#charter" aria-label="Estimate with ${name}">Estimate this jet →</a></article>`);
  jet.add(new Option(name,id));pick.insertAdjacentHTML('beforeend',`<label><input value="${id}" type="checkbox" checked>${name}</label>`);
 });
 ports.forEach(([code,city,country])=>{
  const label=`${city} (${code})`;from.add(new Option(label,code));to.add(new Option(label,code));
  dest.insertAdjacentHTML('beforeend',`<article class="dest"><b aria-hidden="true">${code}</b><h3>${city}</h3><p class="fine">${country}</p><a data-port="${code}" href="#charter" aria-label="Set ${city} as your destination">Plan a sample trip ↗︎</a></article>`);
 });to.value='RUH';
 function compare(){
  const chosen=models.filter(m=>pick.querySelector('input[value="'+m[0]+'"]').checked);
  tbl.hidden=!chosen.length;el('compare-msg').textContent=chosen.length?chosen.length+' of 3 aircraft shown.':'Select at least one aircraft.';
  tbl.innerHTML=`<thead><tr><th scope="col">Aircraft</th>${chosen.map(m=>'<th scope="col">'+m[1]+'</th>').join('')}</tr></thead><tbody>${['Class','Guests','Concept range','Cabin'].map((l,n)=>'<tr><th scope="row">'+l+'</th>'+chosen.map(m=>'<td>'+m[n+2]+'</td>').join('')+'</tr>').join('')}</tbody>`;
 }
 pick.addEventListener('change',compare);compare();
 function reset(){current=null;err.hidden=true;out.textContent='Ready to estimate';use.hidden=true;detail.textContent='Enter your own flight time. This demo does not calculate routes or check aircraft suitability.';draft.hidden=true;estatus.textContent='';itinerary.textContent='No estimate selected.';}
 form.addEventListener('input',reset);
 cards.addEventListener('click',e=>{const target=e.target.closest('[data-jet]');if(target){jet.value=target.dataset.jet;reset();}});
 dest.addEventListener('click',e=>{const target=e.target.closest('[data-port]');if(target){let old=to.value;to.value=target.dataset.port;if(from.value===to.value)from.value=old===to.value?ports.find(p=>p[0]!==to.value)[0]:old;reset();}});
 form.addEventListener('submit',e=>{
  e.preventDefault();reset();const m=models.find(m=>m[0]===jet.value),n=pax.valueAsNumber,h=hours.valueAsNumber,l=Number(legs.value);
  const fail=(input,message)=>{err.textContent=message;err.hidden=false;input.focus();};
  if(from.value===to.value){fail(to,'Choose different departure and destination airports.');return;}
  if(!m||!Number.isInteger(n)||n<1||n>m[3]){fail(pax,m?m[1]+' seats up to '+m[3]+' guests. Try a larger cabin.':'Choose an aircraft.');return;}
  if(!Number.isFinite(h)||h<.5||h>18)return;
  const cost=h*l*m[7],amount=usd.format(Math.floor(cost*.88/100)*100)+' – '+usd.format(Math.ceil(cost*1.18/100)*100);
  const summary=from.selectedOptions[0].text+' → '+to.selectedOptions[0].text+' · '+(l===2?'Round trip':'One way')+' · '+m[1]+' · '+n+' guest'+(n===1?'':'s');
  current={amount,summary};out.textContent=amount;detail.textContent=summary+' · '+h+' hours per leg';itinerary.textContent=summary;use.hidden=false;
 });
 el('enquiry-form').addEventListener('input',()=>{draft.hidden=true;estatus.textContent='';});
 el('enquiry-form').addEventListener('submit',e=>{
  e.preventDefault();
  const name=el('enquiry-name').value.trim(),date=el('enquiry-date').value;
  const body=['Hello KEDG,','I tried your aviation website concept. This is not a booking.',current?'Sample: '+current.summary+'\nIllustrative range: '+current.amount+' USD':'',date?'Sample date: '+date:'',name?'Name: '+name:''].filter(Boolean).join('\n\n');
  draft.href='mailto:hello@kasimempire.com?subject='+encodeURIComponent('KEDG aviation concept enquiry')+'&body='+encodeURIComponent(body);
  draft.hidden=false;estatus.textContent='Sample prepared. Nothing was sent. You can open a draft and decide whether to send it.';
 });
})();
