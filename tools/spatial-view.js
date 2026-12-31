#!/usr/bin/env node
'use strict';
/* Build a self-contained offline inspector from emitted bytes, not examples
 * reconstructed by the viewer: node tools/spatial-view.js [OUTPUT.html]. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const dir=path.join(root,'spatial/generated'),files={};
for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.gnl')).sort())files[name]=fs.readFileSync(path.join(dir,name)).toString('hex');
const data='const HCExamples='+JSON.stringify({table:JSON.parse(read('spatial/data/frequency_even_235.json')),files}).replaceAll('<','\\u003c')+';';
let html=read('spatial/viewer-template.html');
for(const [tag,value]of Object.entries({BITS:read('src/gnl-bits.js'),GNL:read('src/gnl.js'),BEARINGS:read('src/bearings.js'),SPATIAL:read('src/spatial.js'),DATA:data,VIEWER:read('web/spatial-viewer.js')}))html=html.replace('/*__'+tag+'__*/',()=>value.replaceAll('</script','<\\/script'));
const output=path.resolve(process.argv[2]||path.join(dir,'Spatial-Construction.html'));
fs.writeFileSync(output,html,{mode:0o600});console.log(output);
