// CSV column count per line, honoring quoted commas and escaped quotes
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"fs";
const d=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const f=readdirSync(d).sort()[0];
const t=f?readFileSync(d+"/"+f,"utf8"):"";
let ls=t.split("\n");if(ls[ls.length-1]==="")ls.pop();
const r=ls.map(l=>{let n=1,q=false;for(let i=0;i<l.length;i++){const c=l[i];if(q){if(c==='"'){if(l[i+1]==='"')i++;else q=false;}}else if(c==='"')q=true;else if(c===",")n++;}return String(n);});
mkdirSync(o,{recursive:true});writeFileSync(o+"/entry.txt",r.length?r.join("\n")+"\n":"");
