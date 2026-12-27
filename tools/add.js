// เพิ่มชุดข้อสอบ 1 lecture: node tools/add.js ชุด.json   แก้ชุดเดิม: ใส่ --replace
// ตรวจกติกาทั้งหมดก่อน ถ้าไม่ผ่านจะคืนไฟล์เดิมให้
const fs=require("fs"),path=require("path"),vm=require("vm"),{spawnSync}=require("child_process");
const D=path.join(__dirname,"../data/"),F=D+"added.js",die=m=>{console.error(m);process.exit(1)};
const s=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),rep=process.argv.includes("--replace");
const old=fs.readFileSync(F,"utf8"),lines=old.split("\n").filter(Boolean),mine=l=>l.startsWith(`ADD({"id":${JSON.stringify(s.id)},`);
const c={};vm.createContext(c);
vm.runInContext(["neuro","chest","nuclear","imgs","exam","map"].map(f=>fs.readFileSync(D+f+".js","utf8")).join("\n")+"\n"+lines.filter(l=>!mine(l)).join("\n")+"\n;this.R=ROT;this.S=SETNAME;this.W=WMCASES",c);
if(!/^[a-z][a-z0-9]{3,30}$/.test(s.id||""))die("id ต้องเป็น a-z0-9 ยาว 4-31 ตัว เช่น s05neonatalchest");
if(c.S[s.id])die("id ซ้ำกับชุดเดิม: "+s.id);
if(lines.some(mine)&&!rep)die("มีชุดนี้แล้ว ใช้ --replace ถ้าต้องการแก้");
const r=c.R.find(x=>x[0]===s.rot);if(!r)die("rot ต้องเป็น 01-12");
if(!/^[1-9]\d?$/.test(s.no||""))die('no ต้องเป็นเลขหัวข้อหลัก เช่น "2"');
const txt=(x,n)=>typeof x==="string"&&x.trim()&&x.length<=n;
if(!txt(s.topic,60)||!txt(s.name,60)||/[<>]/.test(s.topic+s.name)||!/^\d{4}-\d\d-\d\d$/.test(s.date||""))die("topic, name หรือ date ไม่ถูกต้อง");
const t=r[2].find(x=>x[0]===s.no);if(t&&t[1]!==s.topic)die(`เลข ${s.no} ใน ${r[1]} คือ "${t[1]}" ใช้ topic ชื่อนี้ หรือเลือกเลขใหม่`);
if(!Array.isArray(s.lessons)||!s.lessons.length||s.lessons.some(l=>!txt(l.t,40)||!txt(l.h,80)||!txt(l.b,6000)||/[<>]/.test(l.t+l.h)))die("lessons ต้องมี t, h, b");
const TAG=/<(?!\/?(b|i|br|sub|sup|p|ul|ol|li|table|tr|th|td)>)[a-z!\/]/i;if(s.lessons.some(l=>TAG.test(l.b)))die("lessons มี HTML ที่ไม่อนุญาต");
if(!Array.isArray(s.q)||s.q.some(q=>!txt(q.t,40)||!txt(q.q,700)||!txt(q.ap,500)||!Array.isArray(q.o)))die("ข้อสอบต้องมี t, q, ap, o");
const imgs=s.imgs||{};
for(const n in imgs){const m=imgs[n];
  if(!/^[a-z][a-z0-9_]{2,40}$/.test(n)||!n.startsWith(s.id+"_"))die("ชื่อรูปต้องขึ้นต้นด้วย "+s.id+"_ : "+n);
  if(!txt(m.tag,60)||!txt(m.cap,200)||!txt(m.cr,200)||!/^(CC (BY|BY-SA|BY-NC|BY-NC-SA|0)( \d\.\d)?|ลิขสิทธิ์ของต้นฉบับ)$/.test(m.lic||"")||/[<>"]/.test(m.tag+m.cap+m.cr))die("รูปต้องมี tag, cap, cr และ lic เป็น CC หรือ ลิขสิทธิ์ของต้นฉบับ: "+n);
  if(!fs.existsSync(path.join(__dirname,"../img",n+".jpg")))die("ไม่มีไฟล์ img/"+n+".jpg");
  if(!s.q.some(q=>q.img===n))die("รูปไม่ได้ใช้ในข้อสอบ: "+n)}
const {id,rot,no,topic,name,date}=s,q=s.q.map(({t,q,ap,o,img})=>img?{t,q,ap,o,img}:{t,q,ap,o}),lessons=s.lessons.map(({t,h,b})=>({t,h,b}));
const line="ADD("+JSON.stringify(Object.keys(imgs).length?{id,rot,no,topic,name,date,imgs,lessons,q}:{id,rot,no,topic,name,date,lessons,q}).replace(/\u2028|\u2029/g," ")+");";
const i=lines.findIndex(mine);i<0?lines.push(line):lines[i]=line;
fs.writeFileSync(F,lines.join("\n")+"\n");
const k=spawnSync(process.execPath,[path.join(__dirname,"check.js")],{encoding:"utf8"});
if(k.status){fs.writeFileSync(F,old);die((k.stdout||"")+(k.stderr||"")+"\nไม่ผ่าน ยังไม่ได้เพิ่ม")}
console.log("เพิ่มแล้ว: "+rot+" "+r[1]+" > "+no+" "+topic+" / "+name);
