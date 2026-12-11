"use strict";
class SourcePanel {
 constructor(root,functions){
  this.root=root;this.lines=root.querySelector("#lines");
  this.offset=0;this.cycle=1;this.hovering=false;this.focused=false;this.manualUntil=0;
  this.sources=functions.map(fn=>({name:fn.name,text:Function.prototype.toString.call(fn)}));
  root.setAttribute("tabindex","0");
  root.setAttribute("aria-label","Source excerpts. Hover to pause; scroll or use arrow keys to explore.");
  root.setAttribute("aria-description","Selected functions used by this artwork, shown verbatim. Gutter numbers refer to this excerpt, not execution steps.");
  this.lines.replaceChildren();
  for(let copy=0;copy<2;copy++){
   const stream=document.createElement("div");stream.className="source-copy";
   if(copy)stream.setAttribute("aria-hidden","true");
   let lineNumber=1;
   for(const source of this.sources){
    const block=document.createElement("div");block.className="source-block";block.dataset.function=source.name;
    source.text.split("\n").forEach(raw=>{
     const line=document.createElement("div");line.className="line";
     const number=document.createElement("span");number.className="number";number.textContent=String(lineNumber++).padStart(3,"0");number.setAttribute("aria-hidden","true");
     const code=document.createElement("code");code.className="code-text";
     this.highlight(code,raw);line.append(number,code);block.append(line);
    });
    stream.append(block);
   }
   this.lines.append(stream);
  }
  this.measure=()=>{this.cycle=this.lines.firstElementChild.getBoundingClientRect().height||1;this.paint()};
  new ResizeObserver(this.measure).observe(root);this.measure();
  root.addEventListener("pointerenter",()=>{this.hovering=true});
  root.addEventListener("pointerleave",()=>{this.hovering=false});
  root.addEventListener("focus",()=>{this.focused=true});
  root.addEventListener("blur",()=>{this.focused=false});
  root.addEventListener("wheel",e=>{e.preventDefault();this.scroll(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?root.clientHeight:1))},{passive:false});
  root.addEventListener("keydown",e=>{
   const moves={ArrowDown:24,ArrowUp:-24,PageDown:root.clientHeight*.7,PageUp:-root.clientHeight*.7,Space:root.clientHeight*.7};
   if(e.code==="Home"){e.preventDefault();e.stopPropagation();this.reset()}
   else if(e.code in moves){e.preventDefault();e.stopPropagation();this.scroll(moves[e.code])}
  });
 }
 highlight(node,text){
  const keywords=new Set(["function","const","let","for","if","return","new","else","true","false"]);
  const tokens=/\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:function|const|let|for|if|return|new|else|true|false)\b|\b\d+(?:\.\d+)?\b|\.\d+\b|\b[A-Za-z_$][\w$]*(?=\s*\()/g;
  let start=0;
  for(const match of text.matchAll(tokens)){
   node.append(document.createTextNode(text.slice(start,match.index)));
   const span=document.createElement("span"),token=match[0];
   span.className=token.startsWith("//")?"syntax-comment":keywords.has(token)?"syntax-keyword":/^['"]/.test(token)?"syntax-string":/^[\d.]/.test(token)?"syntax-number":"syntax-function";
   span.textContent=token;node.append(span);start=match.index+token.length;
  }
  node.append(document.createTextNode(text.slice(start)));
 }
 scroll(amount){this.offset+=amount;this.manualUntil=performance.now()+6000;this.paint()}
 paint(){
  this.offset=((this.offset%this.cycle)+this.cycle)%this.cycle;
  this.lines.style.transform=`translate3d(0,${-this.offset}px,0)`;
  this.root.style.setProperty("--read-progress",String(this.offset/this.cycle));
 }
 reset(){this.offset=0;this.manualUntil=0;this.paint()}
 update(dt,playing,theme){
  if(!this.root.clientWidth)return;
  if(this.root.dataset.palette!==String(theme))this.root.dataset.palette=String(theme);
  if(playing&&!this.hovering&&!this.focused&&performance.now()>this.manualUntil){this.offset+=dt*9;this.paint()}
 }
}
