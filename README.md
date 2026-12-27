# Radiology Quiz Card

โหมดเรียน + ข้อสอบ แยกตาม 12 rotation เลขหัวข้อตรงกับ Notion "สรุป Radiology lecture"

- `index.html` หน้าแอพ
- `data/map.js` สารบัญ rotation, ชื่อชุด, รายการอัปเดต
- `data/neuro.js`, `data/chest.js`, `data/nuclear.js` บทเรียนและรูป
- `data/exam.js` ข้อสอบ
- `pdf/` ตัวลดขนาด PDF ก่อนส่งเข้าบอท LINE ทำงานในเครื่องผู้ใช้ ใช้ [pdf-lib](https://pdf-lib.js.org) (MIT)

## กติกาออกข้อสอบ

- 1 lecture = 15 ข้อ
- ถามแบบเคสหรือคิดสองชั้น ไม่ถามนิยามตรงๆ
- ตัวลวงต้องเป็นโรคหรือคำตอบที่ต้องแยกกันจริง ไม่ใส่ "ไม่มีผล" หรือ "ถูกทุกข้อ"
- ความยาวช้อยส์ใกล้กัน คำตอบยาวที่สุดได้ไม่เกิน 5 ใน 15 ข้อ
- ทุกช้อยส์มีเหตุผลสั้นๆ
- repo นี้เป็น public: เขียนด้วยคำของตัวเอง ห้ามใส่ภาพสไลด์ใหม่ ข้อมูลผู้ป่วย หรือลิงก์ Drive

## เพิ่มชุดใหม่

เขียนไฟล์ JSON นอก repo แล้วรัน `node tools/add.js ชุด.json` คำสั่งนี้ตรวจกติกา เพิ่มลง `data/added.js` และขึ้นในสารบัญกับหน้า "มีอะไรใหม่" ให้เอง ไม่ต้องแก้ไฟล์อื่น

```json
{"id":"s05neonatalchest","rot":"05","no":"1","topic":"Neonatal chest","name":"Neonatal chest imaging","date":"2026-12-27",
 "lessons":[{"t":"หมวด","h":"หัวเรื่อง","b":"<ul><li>เนื้อหาย่อ</li></ul>"}],
 "q":[{"t":"หมวดเดียวกับ lessons","q":"โจทย์","ap":"สรุปท้ายข้อ","o":[["คำตอบที่ถูก (อยู่ตัวแรกเสมอ)","เหตุผล"],["ตัวลวง","เหตุผล"],["ตัวลวง","เหตุผล"],["ตัวลวง","เหตุผล"]]}]}
```

`rot` และ `no` ตรงกับเลขใน Notion ถ้าเลขนั้นมีหัวข้ออยู่แล้วใน `data/map.js` ต้องใช้ `topic` ชื่อเดิม

แก้ชุดเดิมให้ใส่ `--replace` ตรวจทั้งแอพด้วย `node tools/check.js`

Images: Radiopaedia.org cases, CC BY-NC-SA 3.0, contributor credited under each image.
