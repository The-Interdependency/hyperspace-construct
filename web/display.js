(function(root) {
  'use strict';
  const D=root.HCDisplay, data=root.HCBearingData, key=D.schema;
  const $=id=>document.getElementById(id);
  const settings=$('bearing-settings'), controls=$('bearing-controls'), panels=$('bearing-panels');
  const strip=$('bearing-occurrences'), detail=$('bearing-reading');
  const selects={};
  let recipe={...D.defaults}, unlocked=false, first=null, selected=null, scope=null, text='', glyphs=[], interior=null;
  function preferences() {return {profile:D.schema,unlocked,recipe:{...recipe}};}
  function validatePrefs(p) {
    if (p?.profile!==D.schema || typeof p.unlocked!=='boolean') throw Error('Unsupported display profile.');
    const value=D.validate(p.recipe);
    if (!p.unlocked && Object.keys(value).some(k=>value[k]!==D.defaults[k])) throw Error('Invalid introductory view.');
    return {unlocked:p.unlocked,recipe:value};
  }
  function persist() {try {localStorage.setItem(key,JSON.stringify(preferences()));} catch {}}
  function restore(p) {
    const clean=validatePrefs(p);
    unlocked=clean.unlocked;recipe=clean.recipe;first=null;scope=null;settings.open=false;
  }
  try {const saved=localStorage.getItem(key); if(saved) restore(JSON.parse(saved));} catch {}
  function svg(tag,attrs={}) {
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
    return n;
  }
  function label(g) {
    if (g===' ') return 'SPACE';
    return /[\p{C}\p{Z}]/u.test(g) ? 'U+'+g.codePointAt(0).toString(16).toUpperCase().padStart(4,'0') : g;
  }
  const categoryLabels={
    Lu:'Uppercase letter',Ll:'Lowercase letter',Lt:'Titlecase letter',Lm:'Modifier letter',Lo:'Other letter',
    Mn:'Nonspacing mark',Mc:'Spacing mark',Me:'Enclosing mark',Nd:'Decimal digit',Nl:'Letter number',No:'Other number',
    Pc:'Connector punctuation',Pd:'Dash punctuation',Ps:'Opening punctuation',Pe:'Closing punctuation',
    Pi:'Initial punctuation',Pf:'Final punctuation',Po:'Other punctuation',Sm:'Math symbol',Sc:'Currency symbol',
    Sk:'Modifier symbol',So:'Other symbol',Zs:'Space separator',Zl:'Line separator',Zp:'Paragraph separator',
    Cc:'Control',Cf:'Format',Cs:'Surrogate',Co:'Private use',Cn:'Unassigned'
  };
  function select(i) {
    selected=i;
    if (!unlocked) {
      if (first!==null && glyphs[first]!==glyphs[i]) {
        unlocked=true;
        persist();
      } else if (first===null) first=i;
    }
    paint();
  }
  for (const [field,title] of Object.entries({layout:'View',order:'Bearing order',corpus:'Frequency corpus',property:'Property circle',plane:'Projection'})) {
    const wrapper=document.createElement('label'), input=document.createElement('select');
    wrapper.textContent=title;input.id='bearing-'+field;input.setAttribute('aria-label',title);
    for (const [value,name] of Object.entries(D.choices[field])) input.add(new Option(name,value));
    input.onchange=()=>{recipe={...recipe,[field]:input.value};persist();paint();};
    wrapper.append(input);controls.append(wrapper);selects[field]=input;
  }
  $('bearing-reset').onclick=()=>{recipe={...D.defaults};persist();paint();};
  function draw(order,caption) {
    const fig=document.createElement('figure'),head=document.createElement('figcaption');
    head.textContent=caption;
    const diagram=svg('svg',{viewBox:'-115 -115 230 230',role:'img','aria-label':caption+' for current text'});
    const depth=interior ? Math.min(...interior.map(row=>row[1])) : 0;
    const scale=100 * 2**depth;
    diagram.append(svg('circle',{r:100,class:'reference-ring'}),svg('path',{d:'M0 -106v10 M-4 0h8 M0 -4v8',class:'datum'}));
    const depths=interior?new Set(interior.map(row=>row[1])):new Set();
    for (const d of depths) diagram.append(svg('circle',{r:scale*2**-d,class:'occurrence-ring'}));
    const projected=glyphs.map((g,i)=>D.project(g,interior?.[i][1]??0,{...recipe,order}));
    const coords=p=>p.position.map(n=>scale*n);
    const points=projected.filter(Boolean).map(p=>coords(p).join(',')).join(' ');
    diagram.append(svg('polyline',{points,class:'reading-order'}));
    for (const [i,p] of projected.entries()) {
      if (!p) continue;
      const [x,y]=coords(p);
      const mark=svg('circle',{cx:x,cy:y,r:2.4,class:'bearing-point'});
      mark.onclick=()=>select(i);
      diagram.append(mark);
    }
    if (selected!==null && projected[selected]) {
      const [x,y]=coords(projected[selected]);
      diagram.append(svg('circle',{cx:x,cy:y,r:5,class:'bearing-active','pointer-events':'none'}));
    }
    fig.append(diagram,head);return fig;
  }
  function paint() {
    settings.hidden=!unlocked;
    for(const [k,s] of Object.entries(selects)) s.value=recipe[k];
    selects.order.disabled=recipe.layout==='three';
    selects.corpus.disabled=recipe.layout==='single' && ['alphabet','scalar'].includes(recipe.order);
    panels.classList.toggle('triptych',recipe.layout==='three');
    const orders=recipe.layout==='three'?['left','even','right']:[recipe.order];
    panels.replaceChildren(...orders.map(o=>draw(o,unlocked?D.choices.order[o]:'Glyph bearings')));
    for (const [i,b] of Array.from(strip.children).entries()) b.setAttribute('aria-pressed',String(i===selected));
    if(selected===null) {
      detail.textContent=glyphs.length?'Select a character to inspect its bearing.':'Apply text to see its bearings.';
      return;
    }
    const g=glyphs[selected], order=recipe.layout==='three'?'even':recipe.order;
    const p=D.project(g,interior?.[selected][1]??0,{...recipe,order});
    const path=interior?.[selected][0]??'occurrence '+(selected+1);
    const code='U+'+g.codePointAt(0).toString(16).toUpperCase().padStart(4,'0');
    if (!p) {detail.textContent=code+' · retained unpaired surrogate; no Unicode scalar bearing.';return;}
    const turns=orders.map(o=>(orders.length>1?D.choices.order[o]+' ':'')+D.bearing(g,o,recipe.corpus).join('/')+' turn');
    const count=D.frequency(g,recipe.corpus);
    const decoded=D.decodeProperty(recipe.property,p.property.turn);
    const propertyName=recipe.property==='category'?categoryLabels[decoded]:decoded;
    detail.textContent=[code,path,...turns,propertyName+' · '+p.property.turn.join('/')+' property turn',
      ...(interior?['radius 1/'+2**interior[selected][1]]:[]),
      ...(count===0?['Unobserved in this corpus']:[])].join('  ·  ');
  }
  function render(frameId,source) {
    if(frameId===scope && source===text) return;
    scope=frameId;text=source;glyphs=Array.from(source);first=null;selected=null;
    interior=Object.hasOwn(data.examples,source)?data.examples[source]:null;
    $('bearing-source').textContent=interior?'Construction 01 · outer radius 1/'+2**Math.min(...interior.map(row=>row[1])):'Scalar occurrences · unit radius';
    strip.replaceChildren(...glyphs.map((g,i)=>{
      const b=document.createElement('button');b.type='button';b.textContent=label(g);
      b.setAttribute('aria-label',label(g)+', occurrence '+(i+1));b.onclick=()=>select(i);return b;
    }));
    paint();
  }
  root.HCBearingView={render,preferences,validatePrefs,restore,persist};
})(window);
