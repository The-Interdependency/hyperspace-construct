// Versioned display choices. Native word geometry and source text remain inputs.
(function (root) {
  'use strict';
  const data = root.HCBearingData;
  const grid = 0x110000;
  const size = data.frequency.length;
  const counts = new Map(data.frequency.map(([cp,a,b])=>[cp,{combined:a+b,ewt:a,gum:b}]));
  const schema = 'hc.display.unicode15.1.ewt-gum235/1';
  const choices = {
    order:{even:'Frequency-even',left:'Widdershins',right:'Clockwise',alphabet:'Alphabetical',scalar:'Unicode scalar'},
    corpus:{combined:'EWT + written GUM',ewt:'English Web Treebank',gum:'Written GUM'},
    property:{category:'Unicode category',case:'Case',script:'Script',ideographic:'Ideographic',logic:'Logic symbols'},
    plane:{xy:'Glyph bearings (XY)',mixed:'Glyph + property (XY + UV)',uv:'Property bearings (UV)'},
    layout:{single:'Single circle',three:'Three frequency views'}
  };
  const defaults = Object.freeze({order:'even',corpus:'combined',property:'category',plane:'xy',layout:'single'});
  const corpusMaps = {};
  const alphabet = ' abcdefghijklmnopqrstuvwxyz';
  const logic = ['Other','Negation','Conjunction','Disjunction','Implication','Equivalence','Universal','Existential'];
  const operators = new Map(Array.from('¬∧∨⇒⇔∀∃', (g,i)=>[g,i+1]));
  function validate(recipe) {
    if (!recipe || Object.keys(recipe).length !== Object.keys(choices).length ||
        !Object.keys(choices).every(k=>Object.hasOwn(recipe,k) && Object.hasOwn(choices[k],recipe[k]))) {
      throw Error('Unknown projection settings.');
    }
    return {...recipe};
  }
  function corpusMap(corpus) {
    if (corpusMaps[corpus]) return corpusMaps[corpus];
    const count = row => corpus==='ewt' ? row[1] : corpus==='gum' ? row[2] : row[1]+row[2];
    const rows = data.frequency.filter(row=>row[0]!==32 && count(row)>0)
      .sort((a,b)=>count(b)-count(a) || a[0]-b[0]);
    const maps = new Map([[32,{right:0,left:0,even:0}]]);
    rows.forEach((row,i)=>{
      const rank = i+1, pair = Math.floor(i/2);
      const left = rank%2===1;
      const start = left ? 107 : 91;
      const side = ((start-1-19*pair)%117+117)%117+1;
      const even = left ? size-side : side;
      if (corpus==='combined' && even!==row[3]) throw Error('Frequency placement differs from pinned table.');
      maps.set(row[0],{right:rank,left:size-rank,even});
    });
    corpusMaps[corpus]=maps;
    return maps;
  }
  function bearing(g,order,corpus) {
    const cp=g.codePointAt(0);
    if (cp>=0xd800 && cp<=0xdfff) return null;
    if (order==='alphabet' && alphabet.includes(g)) return [alphabet.indexOf(g),27];
    if (['even','left','right'].includes(order)) {
      const row=corpusMap(corpus).get(cp);
      if (row) return [row[order],size];
    }
    return [(cp-32+grid)%grid,grid];
  }
  function propertyValue(g,kind) {
    const cp=g.codePointAt(0);
    if (kind==='logic') {
      const index=operators.get(g) || 0;
      return {label:logic[index],turn:[index,logic.length]};
    }
    const table=data[kind];
    let lo=0, hi=table.starts.length;
    while (lo+1<hi) {
      const mid=Math.floor((lo+hi)/2);
      if (Math.floor(table.starts[mid]/256)<=cp) lo=mid;
      else hi=mid;
    }
    const i=table.starts[lo]%256;
    if (kind==='case') {
      if (propertyValue(g,'category').label==='Lt') return {label:'Titlecase',turn:[table.names.length,table.names.length+1]};
      return {label:table.names[i],turn:[i,table.names.length+1]};
    }
    return {label:table.names[i],turn:[i,table.names.length]};
  }
  function unit(turn) {
    const angle=Math.PI*2*turn[0]/turn[1];
    return [Math.sin(angle),-Math.cos(angle)];
  }
  function project(g,depth,recipe) {
    const xy=bearing(g,recipe.order,recipe.corpus);
    if (!xy) return null;
    const property=propertyValue(g,recipe.property);
    const [x,y]=unit(xy), [u,v]=unit(property.turn);
    const radius=2**-depth;
    // The mixed camera uses two orthogonal 4D axes; fit its bounds to the same disk.
    const p=recipe.plane==='uv' ? [u,v] : recipe.plane==='mixed' ? [(x+u)/2,(y+v)/2] : [x,y];
    return {xy,property,position:p.map(t=>radius*t),radius};
  }
  function decodeProperty(kind,turn) {
    const labels=kind==='logic' ? logic : data[kind].names;
    const names=kind==='case' ? [...labels,'Titlecase'] : labels;
    if (turn[1]!==names.length || !Number.isInteger(turn[0]) || turn[0]<0 || turn[0]>=names.length) {
      throw Error('Off the selected property circle.');
    }
    return names[turn[0]];
  }
  function frequency(g,corpus) {return counts.get(g.codePointAt(0))?.[corpus] ?? 0;}
  root.HCDisplay={schema,choices,defaults,validate,bearing,propertyValue,decodeProperty,frequency,project};
})(globalThis);
