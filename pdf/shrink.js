// ลดขนาด PDF ในเครื่อง: ย่อเฉพาะรูปข้างใน ข้อความและลายเส้นคงเดิม
const LEVELS=[[2200,.85],[1800,.8],[1500,.74],[1250,.68],[1050,.6],[900,.52],[760,.45]];
const {PDFDocument,PDFName,PDFRawStream,PDFDict,PDFArray,PDFNumber,PDFRef,PDFStream}=PDFLib;
const N=s=>PDFName.of(s),pause=()=>new Promise(r=>setTimeout(r));
const pipe=async(u8,S,t)=>new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new S(t))).arrayBuffer());
async function inflate(u8){try{return await pipe(u8,DecompressionStream,"deflate")}catch(e){return null}}
const deflate=u8=>pipe(u8,CompressionStream,"deflate");
const num=(d,k)=>{const v=d.lookup(N(k));return v instanceof PDFNumber?v.asNumber():undefined};
const nameOf=v=>v instanceof PDFName?v.decodeText():"";
function filters(d){const f=d.lookup(N("Filter"));if(!f)return[];return f instanceof PDFArray?f.asArray().map(x=>nameOf(d.context.lookup(x))):[nameOf(f)]}
function jpegComps(b){let i=2;while(i<b.length-9){if(b[i]!==255){i++;continue}const m=b[i+1];if(m===255){i++;continue}if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC)return b[i+9];if(m===0xD8||m===1||(m>=0xD0&&m<=0xD7)){i+=2;continue}i+=2+(b[i+2]<<8|b[i+3])}return 0}
async function space(d,cs){ // → {n, pal}
  cs=d.context.lookup(cs);const s=nameOf(cs);if(s==="DeviceRGB")return{n:3};if(s==="DeviceGray")return{n:1};
  if(!(cs instanceof PDFArray))return null;const t=nameOf(cs.lookup(0));
  if(t==="CalRGB")return{n:3};if(t==="CalGray")return{n:1};
  if(t==="ICCBased"){const n=num(cs.lookup(1).dict,"N");return n===1||n===3?{n}:null}
  if(t==="Indexed"){const base=await space(d,cs.get(1));if(!base||base.pal)return null;const l=cs.lookup(3);let p;
    if(l instanceof PDFRawStream){const f=filters(l.dict);p=!f.length?l.contents:f.length===1&&f[0]==="FlateDecode"?await inflate(l.contents):null}else if(l&&l.asBytes)p=l.asBytes();
    return p?{n:1,pal:p,pn:base.n}:null}
  return null}
function unpredict(b,d,n,w,h){let p=d.lookup(N("DecodeParms"));if(p instanceof PDFArray)p=p.lookup(0);const k=p instanceof PDFDict?num(p,"Predictor")||1:1,row=w*n;
  if(k===1)return b.length>=row*h?b:null;
  if((num(p,"Columns")||1)!==w||(num(p,"Colors")||1)!==n)return null;
  if(k===2){for(let y=0;y<h;y++)for(let x=n;x<row;x++)b[y*row+x]+=b[y*row+x-n];return b}
  if(b.length<(row+1)*h)return null;const o=new Uint8Array(row*h);
  for(let y=0;y<h;y++){const t=b[y*(row+1)],s=y*(row+1)+1,q=y*row;for(let x=0;x<row;x++){const a=x>=n?o[q+x-n]:0,u=y?o[q+x-row]:0,c=y&&x>=n?o[q+x-row-n]:0;let v=b[s+x];
    if(t===1)v+=a;else if(t===2)v+=u;else if(t===3)v+=(a+u)>>1;else if(t===4){const e=a+u-c,pa=Math.abs(e-a),pb=Math.abs(e-u),pc=Math.abs(e-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?u:c}o[q+x]=v}}
  return o}
// คืน bitmap หรือ null ถ้าเป็นชนิดที่ไม่ควรแตะ
async function decode(st){const d=st.dict,f=filters(d),w=num(d,"Width"),h=num(d,"Height");
  const dc=d.lookup(N("Decode"));if((dc instanceof PDFArray&&dc.asArray().some((v,i)=>String(v)!==String(i%2)))||String(d.lookup(N("ImageMask")))==="true"||d.lookup(N("Mask"))instanceof PDFArray)return null;
  const last=f[f.length-1];let b=st.contents;
  if(last==="DCTDecode"){if(f.length===2&&f[0]==="FlateDecode")b=await inflate(b);else if(f.length!==1)return null;if(!b)return null;
    const n=jpegComps(b);if(n!==1&&n!==3)return null;const bl=new Blob([b],{type:"image/jpeg"});
    try{return await createImageBitmap(bl,{imageOrientation:"none",colorSpaceConversion:"none"})}catch(e){return null}}
  if(f.length>1||(f.length&&last!=="FlateDecode")||num(d,"BitsPerComponent")!==8||!w||!h||w*h>6e7)return null;
  const cs=await space(d,d.get(N("ColorSpace")));if(!cs)return null;
  if(f.length)b=await inflate(b);if(!b)return null;b=unpredict(b,d,cs.n,w,h);if(!b)return null;
  const im=new ImageData(w,h),o=im.data;for(let i=0,j=0;i<w*h;i++,j+=4){if(cs.pal){const p=b[i]*cs.pn;o[j]=cs.pal[p];o[j+1]=cs.pal[p+(cs.pn>1?1:0)];o[j+2]=cs.pal[p+(cs.pn>1?2:0)]}else if(cs.n===3){o[j]=b[i*3];o[j+1]=b[i*3+1];o[j+2]=b[i*3+2]}else o[j]=o[j+1]=o[j+2]=b[i];o[j+3]=255}
  return createImageBitmap(im)}
const cv=document.createElement("canvas");
function draw(bm,max){const k=Math.min(1,max/Math.max(bm.width,bm.height)),w=Math.max(1,Math.round(bm.width*k)),h=Math.max(1,Math.round(bm.height*k));cv.width=w;cv.height=h;const c=cv.getContext("2d",{willReadFrequently:true});c.imageSmoothingQuality="high";c.drawImage(bm,0,0,w,h);return[w,h,c]}
async function encode(im,lv){const bm=await decode(im.st);if(!bm)return null;const[w,h,c]=draw(bm,LEVELS[lv][0]);bm.close();
  if(im.mask){const a=c.getImageData(0,0,w,h).data,g=new Uint8Array(w*h);for(let i=0;i<g.length;i++)g[i]=a[i*4];return{w,h,b:await deflate(g),mask:1}}
  const bl=await new Promise(r=>cv.toBlob(r,"image/jpeg",LEVELS[lv][1]));if(!bl)throw new Error("เครื่องนี้หน่วยความจำไม่พอ");return{w,h,b:new Uint8Array(await bl.arrayBuffer())}}
function sweep(ctx){ // ทิ้งของที่ไม่มีใครอ้างถึง
  const seen=new Set(),q=Object.values(ctx.trailerInfo);
  while(q.length){const o=q.pop();if(!o)continue;if(o instanceof PDFRef){if(seen.has(o.tag))continue;seen.add(o.tag);q.push(ctx.lookup(o))}
    else if(o instanceof PDFStream)q.push(o.dict);else if(o instanceof PDFDict)o.entries().forEach(e=>q.push(e[1]));else if(o instanceof PDFArray)o.asArray().forEach(x=>q.push(x))}
  ctx.enumerateIndirectObjects().forEach(([r])=>{if(!seen.has(r.tag))ctx.delete(r)})}
async function shrinkPdf(buf,target,say){
  say("กำลังอ่านไฟล์",0);await pause();
  let doc;try{doc=await PDFDocument.load(buf,{updateMetadata:false,parseSpeed:500})}catch(e){throw new Error(/encrypt/i.test(e.message)?"ไฟล์ติดรหัสผ่าน ต้องปลดก่อน":"เปิดไฟล์ไม่ได้ ไฟล์อาจเสีย")}
  const ctx=doc.context,pages=doc.getPageCount(),inSize=buf.byteLength;sweep(ctx);
  const masks=new Set(),imgs=[];let fixed=0;const all=ctx.enumerateIndirectObjects().filter(([,o])=>o instanceof PDFRawStream);
  all.forEach(([,o])=>{const m=o.dict.get(N("SMask"));if(m instanceof PDFRef)masks.add(m.tag)});
  for(const[r,o]of all){const d=o.dict;
    if(nameOf(d.lookup(N("Subtype")))==="Image"&&o.contents.length>15000&&!(masks.has(r.tag)&&d.lookup(N("Matte"))))imgs.push({r,st:o,mask:masks.has(r.tag),n:o.contents.length});
    else if(!d.get(N("Filter"))&&o.contents.length>1000&&nameOf(d.lookup(N("Type")))!=="Metadata"){const z=await deflate(o.contents);if(z.length<o.contents.length){const c=d.clone(ctx);c.set(N("Filter"),N("FlateDecode"));c.delete(N("DecodeParms"));ctx.assign(r,PDFRawStream.of(c,z))}}}
  const imgBytes=imgs.reduce((a,x)=>a+x.n,0);fixed=(await doc.save({useObjectStreams:true})).length-imgBytes;
  let lv=0;
  if(imgBytes+fixed>target&&imgs.length){ // ลองกับรูปตัวอย่างเพื่อเลือกระดับ
    const s=[...imgs].sort((a,b)=>b.n-a.n),step=Math.max(1,Math.floor(s.length/10)),pick=s.filter((_,i)=>i%step===0).slice(0,12),pn=pick.reduce((a,x)=>a+x.n,0);
    for(;lv<LEVELS.length-1;lv++){let t=0;for(const x of pick){const e=await encode(x,lv);t+=e?Math.min(e.b.length,x.n):x.n;say("กำลังเลือกความละเอียด",.05);await pause()}if(fixed+t/pn*imgBytes<=target*.95)break}}
  else if(inSize<=target)return{same:true,pages,size:inSize};
  for(;;){let skip=0;
    for(let i=0;i<imgs.length;i++){const x=imgs[i],e=await encode(x,lv);if(!e)skip++;
      if(e&&e.b.length<x.n){const d=x.st.dict.clone(ctx);d.set(N("Width"),PDFNumber.of(e.w));d.set(N("Height"),PDFNumber.of(e.h));d.set(N("BitsPerComponent"),PDFNumber.of(8));d.set(N("ColorSpace"),N(e.mask?"DeviceGray":"DeviceRGB"));d.set(N("Filter"),N(e.mask?"FlateDecode":"DCTDecode"));d.delete(N("DecodeParms"));d.delete(N("Decode"));ctx.assign(x.r,PDFRawStream.of(d,e.b))}else ctx.assign(x.r,x.st);
      say(`กำลังย่อรูป ${i+1}/${imgs.length}`,.1+.85*(i+1)/imgs.length);await pause()}
    say("กำลังบันทึก",.97);await pause();sweep(ctx);const out=await doc.save({useObjectStreams:true});
    if(out.length<=target||lv===LEVELS.length-1||!imgs.length){if(out.length>=inSize)return{same:true,pages,size:inSize,over:inSize>target};return{out,pages,size:out.length,px:LEVELS[lv][0],skip,over:out.length>target,low:lv>=5}}
    lv++}}
