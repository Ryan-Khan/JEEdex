import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const dir=new URL('./',import.meta.url);
const source=f=>fs.readFileSync(new URL(f,dir),'utf8');
function check(scripts, label){
 const store=new Map();let instance,tree, nodes, error;
 const document={getElementById:()=>({}),querySelectorAll:()=>[],documentElement:{dataset:{}},createElement:()=>({}),};
 const ctx=vm.createContext({console,document,location:{hash:'#home',protocol:'file:'},navigator:{},window:{scrollTo(){},showStartupError(e){error=e}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},addEventListener(){},removeEventListener(){},setTimeout(){},clearTimeout(){},setInterval(){return 1},clearInterval(){},confirm:()=>true});
 function walk(v){if(v==null||typeof v==='boolean'||typeof v==='number'||typeof v==='string')return;if(Array.isArray(v)){v.forEach(walk);return}assert(ctx.React.isValidElement(v), 'invalid child');assert(typeof v.type==='string'||typeof v.type==='function',`invalid element type ${v.type}`);if(typeof v.type==='function'){walk(v.type(v.props));return}nodes.push(v);walk(v.props.children)}
 function draw(){tree=instance.render();nodes=[];walk(tree);assert.equal(tree.type,'div');assert(nodes.length>10);}
 for (const [i,script] of scripts.entries()){
  vm.runInContext(script,ctx,{filename:`${label}-${i}.js`});
  if(i===1){ctx.ReactDOM.render=e=>{instance=new e.type(e.props);instance.forceUpdate=()=>{draw();instance.componentDidUpdate()};draw();instance.componentDidMount()}}
 }
 assert(!error,error);assert(instance,'not mounted');
 const text=v=>v==null?'':Array.isArray(v)?v.map(text).join(' '):typeof v==='object'?text(v.props?.children):String(v);
 const button=t=>{const n=nodes.find(n=>n.type==='button'&&text(n.props.children).includes(t));assert(n,`button missing: ${t}`);return n};
 assert(text(tree).includes('MARKS POTENTIAL'));button('Full roadmap').props.onClick();assert(text(tree).includes('Your roadmap.'));const ch=nodes.find(n=>n.props.className==='chapter-head');ch.props.onClick();const checks=nodes.filter(n=>n.type==='input'&&n.props.type==='checkbox'&&n.props.tabIndex===0);assert(checks.length>0);checks.forEach(n=>n.props.onChange({target:{checked:true}}));assert(JSON.parse(store.get('jee-focus-v1')).done['Physics:0:0']);
 instance.values[1]='home';draw();assert(!text(tree).includes('0.0 / 300'),'score not updated');button('Start studying').props.onClick();assert(text(tree).includes('Ready to study'));button('Start focus').props.onClick();assert(text(tree).includes('Studying'));button('Pause').props.onClick();assert(text(tree).includes('Paused'));button('Save & finish').props.onClick();assert(text(tree).includes('Ready to study'));
 console.log(`${label}: dashboard, chapter completion, score update, focus timer and saving render-tree checks passed`);
}
const files=['react.production.min.js','react-dom.production.min.js','data.js','model.js','rewards.js','pokemon-model.js','app.js'];check(files.map(source),'Source');
if(process.argv[2]){const html=fs.readFileSync(process.argv[2],'utf8');const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);assert.equal(scripts.length,8);check(scripts.slice(1,7),'Standalone HTML');}
