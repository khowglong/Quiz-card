# Radiology Quiz Card

โหมดเรียน + ข้อสอบ แยกตาม 12 rotation เลขหัวข้อตรงกับ Notion "สรุป Radiology lecture"

- `index.html` หน้าแอพ
- `data/map.js` สารบัญ rotation, ชื่อชุด, รายการอัปเดต
- `data/neuro.js`, `data/chest.js`, `data/nuclear.js` บทเรียนและรูป
- `data/exam.js` ข้อสอบ

## กติกาออกข้อสอบ

- 1 lecture = 15 ข้อ
- ถามแบบเคสหรือคิดสองชั้น ไม่ถามนิยามตรงๆ
- ตัวลวงต้องเป็นโรคหรือคำตอบที่ต้องแยกกันจริง ไม่ใส่ "ไม่มีผล" หรือ "ถูกทุกข้อ"
- ความยาวช้อยส์ใกล้กัน คำตอบยาวที่สุดได้ไม่เกิน 5 ใน 15 ข้อ
- ทุกช้อยส์มีเหตุผลสั้นๆ
- เพิ่มชุดใหม่แล้วใส่ใน `data/map.js` และ `PS` ใน `index.html`
- รัน `node tools/check.js` ให้ผ่านก่อน push ทุกครั้ง

Images: Radiopaedia.org cases, CC BY-NC-SA 3.0, contributor credited under each image.
