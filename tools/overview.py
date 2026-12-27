#!/usr/bin/env python3
"""แผ่น overview 1 หน้า (1920x1080 PNG) สำหรับวางบนสุดของหน้าเลกเชอร์
ใช้: python3 overview.py บท.json ออก.png
JSON: {"rot":"04","title":"HYPERPARATHYROIDISM",
 "map":[{"h":"หัวกลุ่ม","items":[["คำ","คำอธิบายสั้น"]]}],          3-6 กลุ่ม กลุ่มละไม่เกิน 6 บรรทัด
 "rows":[{"label":"Radiograph","imgs":[{"src":"a.jpg","box":[0,0,1,1],"tag":"XR","cap":"คำบรรยายสั้น"}]}],   ไม่มีรูปก็ไม่ต้องใส่
 "table":[["เห็น","นึกถึง","จุดแยก"]], "cite":"ที่มารูป"}
**คำ** = สีเน้น   cap ไม่เกิน 4 คำ   box = ครอปเป็นสัดส่วน [ซ้าย,บน,ขวา,ล่าง]   imgh = ความสูงรูป (px)

กติกา
- ข้อความน้อย เห็นภาพรวมทั้งบท ไม่ใช่สรุปละเอียด: แผนผัง 3-6 กลุ่ม, รูป 4-8 รูป, ตาราง 2-5 แถว
- ภาษาไทยปนศัพท์แพทย์อังกฤษ ชื่อโรค WHO ปัจจุบัน ชื่อบทเป็นอังกฤษตัวใหญ่ ไม่มี subtitle ไม่ใช้การเปรียบเปรย
- รูปจากเลกเชอร์หรือหน้า Notion นั้นเท่านั้น แยกแถวตาม modality ครอปให้เห็นจุดสำคัญ ห้ามมีข้อมูลผู้ป่วย ไม่มีรูปก็ใช้แผนผังกับตาราง
- เนื้อหาต้องมีในหน้าสรุป เปิด PNG ดูก่อนใช้ทุกครั้ง
- JSON, รูป และ PNG เก็บนอก repo
ต้องมี playwright, pillow และฟอนต์ @fontsource manrope/anuphan/jetbrains-mono (ลงให้เองด้วย npm pack)"""
import sys,json,re,io,base64,html,subprocess,glob
from pathlib import Path
from PIL import Image
AC={"01":"#4CC9F0","02":"#EF4444","03":"#F59E0B","04":"#FF8A5B","05":"#A3D65C","06":"#A78BFA","07":"#F472B6","08":"#FDA4AF","09":"#FACC15","10":"#34D399","11":"#60A5FA","12":"#CBD5E1"}
FD=Path.home()/".cache/radx-fonts"
def fonts():
    o=[]
    for slug,fam,ws,subs in(("manrope","Manrope",(500,700,800),("latin",)),("anuphan","Anuphan",(500,700),("thai","latin")),("jetbrains-mono","JetBrains Mono",(500,),("latin",))):
        d=FD/slug
        if not d.exists():
            d.mkdir(parents=True);subprocess.run(f"npm pack @fontsource/{slug} --silent && tar xzf *.tgz --strip-components=1",shell=True,cwd=d,check=True)
        for w in ws:
            for s in subs:
                b=base64.b64encode((d/f"files/{slug}-{s}-{w}-normal.woff2").read_bytes()).decode()
                r="unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC;" if s=="thai" else ""
                o.append(f"@font-face{{font-family:'{fam}';font-weight:{w};{r}src:url(data:font/woff2;base64,{b}) format('woff2')}}")
    return "".join(o)
def T(s):return re.sub(r"\*\*(.+?)\*\*",r"<b class=a>\1</b>",html.escape(s))
def img(i,base):
    im=Image.open(base/i["src"]).convert("RGB");w,h=im.size;b=i.get("box",[0,0,1,1])
    im=im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h)));im.thumbnail((900,900));f=io.BytesIO();im.save(f,"JPEG",quality=88)
    return "data:image/jpeg;base64,"+base64.b64encode(f.getvalue()).decode()
CSS="""*{box-sizing:border-box;margin:0}body{width:1920px;height:1080px;background:#121417;color:#ECEDEE;font:500 23px/1.38 Manrope,Anuphan,sans-serif;padding:52px 64px 0;position:relative;overflow:hidden}
.a{color:var(--a)}h1{font:800 44px/1 Manrope,Anuphan;letter-spacing:.01em;padding-bottom:22px}
#m{display:grid;grid-template-columns:repeat(var(--n),1fr);column-gap:28px;border-top:3px solid var(--a)}
.g{position:relative;padding-top:26px}.g:before{content:"";position:absolute;left:0;top:0;width:3px;height:18px;background:var(--a)}
.g h2{font:700 26px/1.25 Manrope,Anuphan;color:var(--a);margin-bottom:10px}.i{padding:5px 0}.i b{font-weight:700}.i span{color:#B4B9C0;display:block;font-size:21px;line-height:1.35}
#r{display:flex;gap:28px;min-height:0}.w{display:flex;flex-direction:column;min-width:0}.w>h3,#t th{font:500 17px/1.3 'JetBrains Mono',Anuphan,monospace;color:#8C939C;text-align:left}.w>h3{margin-bottom:8px}
.ps{display:flex;gap:10px}.p{min-width:0}.p div{background:#000;height:var(--h);display:flex;align-items:center;justify-content:center;overflow:hidden}.p img{width:100%;height:100%;object-fit:cover}.p p{font-size:19px;line-height:1.3;color:#D5D8DC;padding-top:9px}
#t{width:100%;border-collapse:collapse}#t th{padding:0 18px 8px 0;border-bottom:1px solid #3A3F46}#t td{padding:10px 18px 10px 0;border-bottom:1px solid #2A2E34;vertical-align:top;font-size:22px;line-height:1.35}#t tr:last-child td{border:0;padding-bottom:0}#t td:first-child{font-weight:700;width:23%}#t td:nth-child(2){width:29%}
#c{display:flex;flex-direction:column;justify-content:space-between;height:898px}#f{position:absolute;left:64px;right:64px;bottom:24px;display:flex;justify-content:space-between;font:500 15px/1.3 'JetBrains Mono',Anuphan,monospace;color:#7C838C}"""
BIG='.i{padding:9px 0}.i b{font-size:25px}.i span{font-size:23px}.g h2{font-size:28px;margin-bottom:14px}#t td{font-size:25px;padding:22px 18px 22px 0}'
def build(d,base):
    m="".join(f"<div class=g><h2>{T(g['h'])}</h2>"+"".join(f"<div class=i><b>{T(a)}</b><span>{T(b)}</span></div>" for a,b in g["items"])+"</div>" for g in d["map"])
    r=""
    if d.get("rows"):
        r="<div id=r>"+"".join(f"<div class=w style='flex:{len(w['imgs'])}'><h3>{T(w['label'])}</h3><div class=ps>"+"".join(f"<div class=p style='flex:1'><div><img style='object-position:{i.get('pos','center')}' src='{img(i,base)}'></div><p>{T(i['cap'])}</p></div>" for i in w["imgs"])+"</div></div>" for w in d["rows"])+"</div>"
    t="<table id=t><tr><th>เห็น</th><th>นึกถึง</th><th>จุดแยก</th></tr>"+"".join("<tr>"+"".join(f"<td>{T(c)}</td>" for c in x)+"</tr>" for x in d["table"])+"</table>"
    return f"<!doctype html><meta charset=utf-8><style>{fonts()}{CSS}:root{{--a:{AC[d['rot']]};--n:{len(d['map'])};--h:{d.get('imgh',300)}px}}{'' if d.get('rows') else BIG}</style><h1>{T(d['title'])}</h1><div id=c><div id=m>{m}</div>{r}<div>{t}</div></div><div id=f><span>KW Jirachai</span><span>{T(d.get('cite',''))}</span></div>"
if __name__=="__main__":
    from playwright.sync_api import sync_playwright
    p=Path(sys.argv[1]);d=json.loads(p.read_text())
    with sync_playwright() as w:
        b=w.chromium.launch();g=b.new_page(viewport={"width":1920,"height":1080});g.set_content(build(d,p.parent));g.evaluate("document.fonts.ready")
        k=g.evaluate("""()=>{const c=document.getElementById('c'),r=[...c.children].map(e=>e.getBoundingClientRect());return{sum:r.reduce((a,x)=>a+x.height,0),gap:r.slice(1).map((x,i)=>Math.round(x.top-r[i].bottom)),wide:[...document.querySelectorAll('.g,.p,td')].filter(e=>e.scrollWidth>e.clientWidth+1).length}}""")
        g.screenshot(path=sys.argv[2]);b.close()
    print(sys.argv[2],"ใช้",round(k["sum"]),"/ 898 px ช่องว่าง",k["gap"],"ล้นแนวนอน",k["wide"])
    if k["sum"]>868 or k["wide"]:sys.exit("ล้นหน้า: ตัดข้อความหรือลด imgh")
