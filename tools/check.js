// ตรวจข้อสอบก่อน push: node tools/check.js
const fs=require("fs"),path=require("path"),vm=require("vm");
const c={};vm.createContext(c);
vm.runInContext(["neuro","chest","nuclear","imgs","exam","map","added"].map(f=>fs.readFileSync(path.join(__dirname,"../data",f+".js"),"utf8")).join("\n")+"\n;this.E=EXAM;this.L=LESSONS;this.I=IMG;this.W=WMCASES.filter((_,i)=>!WM_DROP.includes(i+1))",c);
const TAG=/<(?!\/?(b|i|br|sub|sup|p|ul|ol|li|table|tr|th|td)>)[a-z!\/]/i;
const len=t=>t.replace(/<[^>]+>/g,"").length,S={},bad=[];
c.E.forEach((q,i)=>{const s=S[q.p]=S[q.p]||{n:0,long:0,short:0};s.n++;const l=q.o.map(o=>len(o[0])),r=l.slice(1),id=q.p+"-"+s.n;
  if(l[0]>Math.max(...r))s.long++;if(l[0]<Math.min(...r))s.short++;
  if(l[0]>Math.max(...r)*1.2&&l[0]-Math.max(...r)>=4)bad.push(id+" คำตอบยาวเด่น: "+q.o[0][0]);
  if(q.o.length!==4||q.o.some(o=>o.length!==2||!o[1]))bad.push(id+" ช้อยส์ไม่ครบ 4 หรือไม่มีเหตุผล");
  if(new Set(q.o.map(o=>o[0])).size<4)bad.push(id+" ช้อยส์ซ้ำ");
  if([q.q,q.ap,...q.o.flat()].some(x=>TAG.test(x)))bad.push(id+" มี HTML ที่ไม่อนุญาต");
  if(!q.img)bad.push(id+" ยังไม่มีรูป");
  if(q.img&&!fs.existsSync(path.join(__dirname,"../img",q.img+".jpg")))bad.push(id+" ไม่มีไฟล์ img/"+q.img+".jpg");
  if(q.img&&!c.I[q.img])bad.push(id+" ไม่มีรูป "+q.img);
  if(!(c.L[q.p]||[]).some(x=>x.t===q.t))bad.push(id+" หมวดไม่ตรงบทเรียน: "+q.t)});
for(const p in S){const s=S[p];console.log(p,s.n+" ข้อ","ถูก=ยาวสุด "+s.long,"ถูก=สั้นสุด "+s.short);if(s.n!==15)bad.push(p+" ไม่ใช่ 15 ข้อ");if(s.long>5)bad.push(p+" คำตอบยาวสุดเกิน 5 ข้อ");if(s.short>6)bad.push(p+" คำตอบสั้นสุดเกิน 6 ข้อ")}
console.log("w",c.W.length,"เคส");
if(c.W.length!==15)bad.push("w ไม่ใช่ 15 เคส");
if(bad.length){console.log(bad.join("\n"));process.exit(1)}console.log("ผ่าน");
