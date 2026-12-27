// ข้อสอบ 15 ข้อต่อ 1 lecture  X(ชุด, หมวดในบทเรียน, โจทย์, รูปหรือ 0, สรุปท้ายข้อ, [คำตอบที่ถูก,เหตุผล], [ตัวลวง,เหตุผล] x3)
// ตรวจก่อน push ทุกครั้ง: node tools/check.js
const EXAM=[];
const X=(p,t,q,img,ap,...o)=>EXAM.push({p,t,q,ap,o,...(img?{img}:{})});

// ===== 06-1 Brain tumors =====
X("p1","Intra vs Extra","ก้อนติด falx, T2 ดำ, enhance ชัด, มี edema รอบๆ อ่านเบื้องต้นเป็น meningioma แต่ T2 coronal เห็น cortical gray matter อยู่<b>ทั้งสองด้าน</b>ของก้อน Diagnosis ใดเข้ากันที่สุด?",0,"Gray matter ล้อมก้อน = intra-axial แม้ก้อนจะติด falx",
["Melanoma metastasis","ถูก: intra-axial + T2 ดำจาก melanin"],["Atypical meningioma","Extra-axial ต้องดัน gray matter ไปด้านเดียว"],["Dural metastasis","อยู่ extra-axial เช่นกัน"],["Solitary fibrous tumor","Extra-axial, dural-based"]);
X("p1","CPA","CPA mass สัญญาณเหมือน CSF บน T1 และ T2 แต่ FLAIR ไม่ถูกกดเต็มที่ และไม่ enhance ควรใช้ sequence ใดแยกจาก arachnoid cyst และจะเห็นอย่างไร?",0,"Epidermoid restrict diffusion; arachnoid cyst เหมือน CSF ทุก sequence",
["DWI เห็น restricted diffusion","ถูก: เข้ากับ epidermoid"],["SWI เห็น blooming ที่ขอบก้อน","บอก blood/calcium ไม่ใช่ลักษณะของ epidermoid"],["T1+C เห็น mural nodule enhance","เข้ากับ hemangioblastoma หรือ pilocytic astrocytoma"],["Fat-sat T1 เห็นสัญญาณลดลง","บอก fat เช่น dermoid หรือ lipoma"]);
X("p1","Sella","ชายอายุ 50 ปี ตามัว ก้อน suprasellar enhance homogeneous MRI เห็น pituitary gland ปกติถูกดันลงล่าง ข้อใดถูกตัดออกจาก DDx ได้มากที่สุด?",0,"ขั้นแรกของ sellar mass คือหา normal pituitary ให้เจอ",
["Pituitary macroadenoma","ถูก: ก้อนเกิดจากต่อมเอง จึงไม่ควรเห็นต่อมปกติแยกอยู่ใต้ก้อน"],["Tuberculum sellae meningioma","ดัน gland ลงได้"],["Hypothalamic-chiasmatic glioma","อยู่เหนือ sella ดัน gland ลงได้"],["Papillary craniopharyngioma","Suprasellar ในผู้ใหญ่ ดัน gland ลงได้"]);
X("p1","Sella","ก่อนส่ง biopsy ก้อน parasellar กลม ขอบเรียบ T2 ดำมาก enhance จัด มี pulsation artifact ใน phase-encoding direction ควรทำอะไรต่อ?",0,"Sellar/parasellar mass ต้องนึกถึง aneurysm ก่อนลงมือเสมอ",
["CTA หรือ MRA หา aneurysm ก่อน biopsy","ถูก: flow void + pulsation artifact ชี้ aneurysm"],["Dynamic pituitary MRI หา microadenoma","ช่วยหา microadenoma ไม่ตอบคำถามเรื่อง aneurysm"],["MR spectroscopy","ไม่ช่วยตัด aneurysm"],["FDG PET/CT","ไม่ช่วยตัด aneurysm"]);
X("p1","T2 dark","ก้อน periventricular ที่ NECT hyperdense, T2 ค่อนข้างดำ, DWI restrict และ enhance homogeneous ในผู้ป่วยภูมิคุ้มกันปกติ ลักษณะทั้งหมดนี้อธิบายด้วยอะไร?",0,"Primary diffuse large B-cell lymphoma of the CNS (old: primary CNS lymphoma)",
["High cellularity ทำให้น้ำในก้อนน้อย","ถูก: N/C ratio สูง น้ำน้อย จึง CT ขาว T2 ดำ และ DWI restrict"],["Psammomatous calcification ทั่วทั้งก้อน","CT ขาวได้ แต่ไม่อธิบาย DWI restrict และตำแหน่งนี้"],["Intratumoral hemorrhage","ไม่ enhance homogeneous แบบนี้"],["High mucin content","ไม่ใช่กลไกของ lymphoma"]);
X("p1","DWI","Glioma ก้อนหนึ่ง enhance น้อยมาก แต่ rCBV สูงบางส่วน ข้อใดเป็นการแปลผลที่เหมาะสม?",0,"Enhancement = BBB เสีย; perfusion = vascularity จึงสัมพันธ์กับ grade ได้ดีกว่า",
["สงสัย high grade ควร biopsy จุด rCBV สูง","ถูก: เลือกจุดที่น่าจะ grade สูงสุด"],["Low grade แน่นอน เพราะแทบไม่ enhance","High-grade glioma บางส่วนไม่ enhance"],["rCBV แปลผลไม่ได้ถ้า BBB ยังไม่เสีย","กลับกัน BBB เสียทำให้ค่า rCBV คลาดเคลื่อน"],["เข้ากับ radiation necrosis มากกว่า tumor","Radiation necrosis มัก rCBV ต่ำ"]);
X("p1","Mimic","ก้อน white matter 3 cm ในหญิงอายุ 30 ปี edema และ mass effect น้อยกว่าขนาดก้อน enhance เป็นวงแหว่ง โดยด้านที่แหว่งหันเข้า cortex คิดถึงอะไรมากที่สุด?",0,"Open ring: ด้านที่ enhance อยู่ฝั่ง white matter ด้านที่เปิดหันเข้า gray matter",
["Tumefactive demyelination","ถูก: open ring + mass effect น้อย"],["Glioblastoma, IDH-wildtype","ขอบหนาไม่เรียบ วงปิด mass effect มาก"],["Pyogenic cerebral abscess","ขอบบางเรียบ วงปิด DWI restrict ตรงกลาง"],["Toxoplasma encephalitis","มักหลายก้อนใน BG/GM-WM junction และผู้ป่วย HIV"]);
X("p1","DWI","Ring-enhancing lesion สองราย: A ตรงกลาง DWI สว่าง ADC ต่ำ; B ตรงกลาง DWI ดำ ADC สูง ข้อใดเหมาะที่สุด?",0,"Pus หนืดจึง restrict; necrosis เป็นน้ำจึงไม่ restrict",
["A = abscess, B = necrotic metastasis","ถูก"],["A = necrotic metastasis, B = abscess","กลับกัน"],["A = epidermoid, B = arachnoid cyst","ทั้งคู่ไม่ใช่ ring-enhancing lesion"],["A = lymphoma, B = pyogenic abscess","Abscess ต้อง restrict ตรงกลาง"]);
X("p1","Ventricle","เด็ก 4 ปี ก้อนใน 4th ventricle มี calcification ยื่นออกทาง foramen of Luschka เข้า CPA และลงไปทาง foramen magnum คิดถึงอะไรมากที่สุด?",0,"Ependymoma โตแบบ plastic ลอดออกตาม foramina",
["Ependymoma","ถูก: ลอด Luschka/Magendie"],["Medulloblastoma","มักเกิดจาก vermis, hyperdense, restrict และไม่ค่อยลอด foramina"],["Pilocytic astrocytoma","มักเป็น cyst + nodule ใน cerebellar hemisphere"],["Choroid plexus papilloma","ในเด็กมักอยู่ lateral ventricle, enhance จัดแบบ frond-like"]);
X("p1","Ventricle","ผู้ใหญ่อายุ 60 ปี พบก้อนเดี่ยว intra-axial ที่ cerebellum enhance จัด ควรนึกถึงอะไรเป็นอันดับแรก?",0,"ก้อนเดี่ยว posterior fossa ในผู้ใหญ่: metastasis มาก่อน; primary ที่พบบ่อยสุดคือ hemangioblastoma",
["Metastasis","ถูก: พบบ่อยสุดโดยรวม และครึ่งหนึ่งของ metastasis เป็นก้อนเดี่ยวได้"],["Hemangioblastoma","พบบ่อยสุดเฉพาะกลุ่ม primary intra-axial"],["Medulloblastoma","พบบ่อยในเด็ก"],["Glioblastoma","พบน้อยใน cerebellum"]);
X("p1","Multifocal","หญิงอายุ 28 ปี มีก้อนใน IAC ทั้ง 2 ข้าง และก้อน dural-based อีกสองก้อน ควรตรวจภาพส่วนใดเพิ่มเพื่อหา lesion ที่สัมพันธ์กัน?",0,"NF2-related schwannomatosis (old: neurofibromatosis type 2): schwannoma, meningioma, spinal ependymoma",
["MRI whole spine หา ependymoma/schwannoma","ถูก: NF2-SWN"],["MRI orbit หา optic pathway glioma","เป็นของ NF1"],["MRI abdomen หา RCC และ pancreatic cyst","เป็นของ von Hippel-Lindau"],["CT chest หา lymphangioleiomyomatosis","เป็นของ tuberous sclerosis"]);
X("p1","Calcification","ก้อน intra-axial มี calcification จากสถิติแล้วคิดถึง astrocytoma มากกว่า oligodendroglioma ทั้งที่ oligodendroglioma มี calcification ถึงราว 90% เพราะอะไร?",0,"โอกาสของโรคขึ้นกับทั้ง sensitivity ของ sign และความชุกของโรค",
["Astrocytoma พบบ่อยกว่ามาก","ถูก: 20% ของโรคที่พบบ่อยยังได้จำนวนมากกว่า"],["Astrocytoma มี calcification หนาแน่นกว่า","ไม่ใช่เหตุผลทางสถิติ"],["Oligodendroglioma เห็น calcification เฉพาะ MRI","CT เห็น calcification ดีกว่า MRI"],["Oligodendroglioma มักอยู่ extra-axial","เป็น intra-axial cortical tumor"]);
X("p1","Pineal","เด็กชาย 12 ปี upward gaze palsy CT เห็น calcification ของ pineal ถูก<b>ล้อมอยู่ตรงกลาง</b>ก้อน hyperdense, enhance homogeneous Diagnosis?",0,"Germinoma engulfs, pineocytoma/pineoblastoma explodes",
["Germinoma","ถูก: engulfed calcification ในเด็กชาย"],["Pineoblastoma","ดัน calcification กระจายไปรอบนอก (exploded)"],["Pineocytoma","Exploded calcification พบในผู้ใหญ่"],["Tectal glioma","อยู่ที่ tectum มักไม่ enhance"]);
X("p1","Skull base","ก้อนที่ petroclival fissure ค่อนไปด้านข้าง T2 สว่างมาก CT เห็น ring-and-arc matrix คิดถึงอะไร?",0,"Chordoma midline; chondrosarcoma off-midline + chondroid matrix",
["Chondrosarcoma","ถูก: off-midline + chondroid matrix"],["Chordoma","T2 สว่างมากเหมือนกัน แต่อยู่ midline และไม่มี chondroid matrix"],["Plasmacytoma","Lytic, T2 ไม่สว่างมาก ไม่มี matrix"],["Jugular paraganglioma","อยู่ jugular foramen, moth-eaten, flow voids"]);
X("p1","Mimic","ผู้ป่วยหลังฉายรังสี GBM มี enhancing lesion ใหม่ลาม corpus callosum ข้อมูลใดสนับสนุน radiation necrosis มากกว่า tumor recurrence?",0,"ทั้งสองข้าม midline และ enhance ได้ ต้องใช้ perfusion/MRS ช่วย",
["rCBV ต่ำใน enhancing part","ถูก"],["Lesion ข้าม midline ทาง corpus callosum","พบได้ทั้งสองภาวะ"],["Choline/NAA ratio สูงขึ้นชัดเจน","สนับสนุน recurrence"],["ADC ต่ำใน enhancing solid part","สนับสนุน tumor ที่ cellular สูง"]);

// ===== 06-2 Vascular & stroke =====
X("v","Infarct patterns","DWI (ภาพ) เห็นจุด restrict เรียงเป็นแถวในผู้ป่วยความดันตกหลังผ่าตัด ควรตรวจอะไรต่อเพื่อหาสาเหตุที่น่าจะเป็นที่สุด?","watershed","Internal watershed = hemodynamic → หา severe ICA stenosis",
["CTA หรือ MRA ของคอและสมอง","ถูก: หา ICA stenosis/occlusion"],["Echocardiogram หา left atrial thrombus","Embolic มักเป็น wedge หลาย territory"],["MRV หา cerebral venous thrombosis","Venous infarct ไม่เรียงแบบนี้ มักมีเลือดออก"],["Vessel wall MRI หา CNS vasculitis","ไม่ใช่ขั้นแรกของ pattern นี้"]);
X("v","CoW variants","ผู้ป่วย coma, CT (ภาพ) เห็น lesion ที่ thalamus ข้อใดถ้าพบเพิ่มจะ<b>ค้าน</b> artery of Percheron และชี้ไปทาง deep venous thrombosis?","percheron","Percheron: paramedian thalamus ± midbrain V sign; deep CVT: thalami + BG, เลือดออก, dense ICV",
["Lesion ลาม basal ganglia และมีเลือดออก","ถูก: เข้ากับ deep CVT"],["Midbrain เห็น FLAIR สว่างเป็นรูปตัว V","สนับสนุน Percheron"],["Lesion อยู่ชิด midline ทั้งสองข้าง","เป็นตำแหน่งของ Percheron"],["DWI restrict ชัดและขอบเขตชัดเจน","พบใน arterial infarct"]);
X("v","CoW variants","Infarct ที่ occipital lobe ขวาอย่างเดียว VA และ basilar ปกติ แต่ ICA ขวามี ulcerated plaque อธิบายด้วยอะไร?",0,"Fetal PCA: PCA รับเลือดจาก ICA ผ่าน PCom ใหญ่",
["Fetal-type PCA","ถูก: emboli จาก ICA ไป PCA ได้"],["Azygos ACA","อุดแล้วเกิด bilateral ACA infarct"],["Basilar fenestration","เสี่ยง aneurysm ไม่ได้ต่อ ICA กับ PCA"],["Artery of Percheron","เกี่ยวกับ bilateral thalamic infarct"]);
X("v","CoW variants","MRA (ภาพ) เห็น vessel ที่ลูกศรชี้ ก่อนฉีดยาเข้า ICA ใน Wada test ต้องระวังอะไรจาก variant นี้?","pta","Persistent trigeminal artery ต่อ cavernous ICA กับ basilar",
["ยาไหลเข้า posterior circulation","ถูก: เสี่ยงกด brainstem"],["ยาไหลย้อนเข้า ECA branches","PTA ไม่ได้ต่อกับ ECA"],["ยาไหลลงสู่ anterior spinal artery เท่านั้น","PTA ต่อเข้า basilar ไม่ใช่ ASA โดยตรง"],["ยาไม่ไปถึง MCA ข้างเดียวกัน","MCA ยังรับเลือดจาก ICA ตามปกติ"]);
X("v","Small vessel disease","หญิงอายุ 42 ปี migraine with aura พ่อเป็น stroke ตั้งแต่อายุน้อย ตำแหน่ง WMH ใดช่วยแยก CADASIL จาก hypertensive SVD ได้ดีที่สุด?",0,"CADASIL (NOTCH3): anterior temporal pole + external capsule",
["Anterior temporal pole","ถูก: จำเพาะกว่าตำแหน่งอื่น"],["Periventricular frontal cap","พบได้ใน SVD ทั่วไปและผู้สูงอายุ"],["Central pons","พบบ่อยใน hypertensive SVD"],["Centrum semiovale","ไม่จำเพาะ"]);
X("v","Small vessel disease","ชายอายุ 78 ปี SWI เห็น microbleeds ที่ cortex/subcortex ร่วมกับ superficial siderosis ไม่มีที่ BG หรือ pons ความเสี่ยงที่สำคัญที่สุดคืออะไร?",0,"Lobar microbleeds + superficial siderosis = CAA; มีผลต่อการตัดสินใจเรื่อง antithrombotic",
["Lobar hemorrhage ซ้ำ","ถูก: CAA"],["Thalamic hemorrhage ซ้ำ","เป็นของ hypertensive vasculopathy"],["Aneurysmal SAH","Siderosis ใน CAA ไม่ได้มาจาก aneurysm"],["Seizure จาก cavernoma","ไม่มีก้อน popcorn"]);
X("v","Vascular malformations","SWI (ภาพ) พบโดยบังเอิญ ข้างๆ มี lesion เล็ก bloom มากและมีเลือดออกใหม่ ศัลยแพทย์จะผ่าตัด ควรแนะนำอย่างไร?","dva","DVA ระบายสมองปกติ; มักพบร่วม cavernous malformation ซึ่งเป็นตัวที่เลือดออก",
["ตัด cavernoma และเก็บ DVA ไว้","ถูก: ตัด DVA เสี่ยง venous infarct"],["ตัด DVA และเก็บ cavernoma ไว้","DVA ระบายสมองปกติ ไม่ใช่ตัวที่เลือดออก"],["ตัดทั้ง DVA และ cavernoma ออก","เสี่ยง venous infarct"],["Embolize DVA ก่อนแล้วค่อยผ่าตัด","DVA ไม่ใช่ shunt ห้ามอุด"]);
X("v","Vascular malformations","Dural AVF ที่ transverse sinus สองราย ข้อใดทำให้รายหนึ่งต้องรีบรักษากว่า?",0,"Cortical venous reflux คือตัวกำหนดความเสี่ยงเลือดออก (Borden/Cognard)",
["มี cortical venous reflux","ถูก"],["มี pulsatile tinnitus ดังมาก","รบกวนผู้ป่วยแต่ไม่ได้บอกความเสี่ยงเลือดออก"],["รับเลือดจาก occipital artery","เป็น feeder ที่พบบ่อย ไม่บอกความเสี่ยง"],["Drain ลง sinus แบบ antegrade","เป็นชนิดความเสี่ยงต่ำ"]);
X("v","Cavernous sinus","Trauma 3 สัปดาห์ก่อน ตาโปน แดง มี bruit CTA เห็น SOV โป่งและ cavernous sinus สว่างใน arterial phase Cranial nerve ใดมักเสียก่อน และเพราะอะไร?",0,"Direct CCF; CN VI อยู่ใน sinus ติด ICA ส่วน III, IV, V1, V2 อยู่ใน lateral wall",
["CN VI เพราะอยู่ใน sinus ติดกับ ICA","ถูก"],["CN III เพราะอยู่บนสุดของ lateral wall","มี dura ของ lateral wall หุ้ม มักเสียทีหลัง"],["CN IV เพราะเป็นเส้นที่เล็กที่สุด","อยู่ใน lateral wall"],["CN V2 เพราะอยู่ล่างสุดของ lateral wall","ทำให้ชาหน้า ไม่ใช่เส้นแรกที่เสีย"]);
X("v","Cavernous sinus","ก้อนใน cavernous sinus ล้อม ICA เกือบรอบ ข้อใดช่วยแยก meningioma จาก PitNET (old: pituitary adenoma) ได้ดีที่สุด?",0,"Meningioma ทำให้ ICA แคบ; PitNET ห่อแต่ไม่ค่อยทำให้แคบ",
["ICA lumen แคบลง","ถูก: ชี้ meningioma"],["ก้อน enhance หลังฉีด Gd","Enhance ได้ทั้งคู่"],["ก้อนล้อม ICA เกิน 50%","พบได้ทั้งคู่"],["ก้อนลามเข้าใน sella","พบได้ทั้งคู่"]);
X("v","Hemorrhage","Hematoma ที่ thalamus: T1 สว่าง T2 สว่าง SWI มีขอบดำ อายุประมาณเท่าใด และ hemoglobin อยู่ในรูปใด?",0,"T1 สว่างตั้งแต่ methemoglobin; T2 สว่างเมื่อ RBC แตก (extracellular)",
["Late subacute, extracellular methemoglobin","ถูก"],["Early subacute, intracellular methemoglobin","T1 สว่างแต่ T2 ดำ"],["Acute, intracellular deoxyhemoglobin","T1 iso T2 ดำ"],["Hyperacute, intracellular oxyhemoglobin","T1 iso T2 สว่าง"]);
X("v","Hemorrhage","3 สัปดาห์หลัง MCA infarct เห็น T1 สว่างตาม gyrus SWI ไม่ bloom และ CT ไม่ขาว ควรรายงานว่าอะไร?",0,"Cortical laminar necrosis: T1 สว่างจาก protein/lipid-laden macrophages ไม่ใช่เลือด",
["Cortical laminar necrosis","ถูก"],["Petechial hemorrhagic transformation","SWI ต้อง bloom"],["Cortical superficial siderosis","SWI ดำตามผิว cortex"],["Gyral calcification","CT ต้องขาว"]);
X("v","Post-thrombectomy","หลัง thrombectomy dual-energy CT เห็น BG hyperdense: iodine map สว่าง VNC ปกติ แปลผลและทำอย่างไร?",0,"VNC สว่าง = เลือด; iodine map สว่างอย่างเดียว = contrast staining",
["Contrast staining ติดตาม CT ที่ 24 ชม.","ถูก"],["PH2 ต้องหยุดยาและปรึกษาผ่าตัด","PH2 ต้องสว่างบน VNC และมี mass effect"],["HI1 ให้ reversal agent ทันที","ไม่ใช่เลือด"],["Calcification ไม่ต้องติดตามเพิ่ม","Calcium จะสว่างบน VNC"]);
X("v","Lymphoma","ผู้ป่วย HIV มี ring-enhancing lesion ก้อนเดียวติด ependyma ข้อใดสนับสนุน lymphoma มากกว่า toxoplasmosis?",0,"Lymphoma: perfusion สูงกว่า, thallium/PET จับ, subependymal spread; toxo: eccentric target, perfusion ต่ำ",
["Thallium-201 SPECT uptake สูง","ถูก"],["มี eccentric target sign","สนับสนุน toxoplasmosis"],["rCBV ต่ำกว่าสมองปกติ","สนับสนุน toxoplasmosis"],["ยุบลงใน 2 สัปดาห์หลังให้ยา anti-toxo","สนับสนุน toxoplasmosis"]);
X("v","Hemorrhage","หญิงอายุ 38 ปี thunderclap headache หลายครั้งใน 1 สัปดาห์ CT เห็น SAH เฉพาะ convexity sulcus ข้างเดียว CTA เห็น beading หลายเส้น คิดถึงอะไร?",0,"Convexity SAH: อายุน้อย = RCVS, ผู้สูงอายุ = CAA",
["RCVS","ถูก: thunderclap ซ้ำ + beading"],["PACNS","ปวดหัวค่อยเป็นค่อยไป infarct หลายอายุ CSF ผิดปกติ"],["Ruptured ACom aneurysm","เลือดเด่นที่ basal/interhemispheric cistern"],["Perimesencephalic SAH","เลือดอยู่หน้า midbrain/pons และ CTA ปกติ"]);

// ===== 06-3 CSF & CCJ =====
X("c","Hydrocephalus","ชายอายุ 74 ปี เดินซอยเท้า Evans index 0.36 ข้อใดสนับสนุน NPH มากกว่า brain atrophy?",0,"DESH: sulci ที่ vertex แน่น แต่ Sylvian กว้าง + callosal angle < 90°",
["Sulci ที่ vertex แคบแต่ Sylvian fissure กว้าง","ถูก: DESH"],["Sulci กว้างทั่วทั้งสมองพร้อม ventricle","เข้ากับ atrophy"],["Callosal angle วัดได้ 125 องศา","NPH มัก < 90°"],["Hippocampus ฝ่อทั้ง 2 ข้างชัดเจน","เข้ากับ Alzheimer/atrophy"]);
X("c","Hydrocephalus","Lateral และ 3rd ventricle โต 4th ventricle ปกติ 3rd ventricle floor โป่งลง ไม่มีก้อน ผู้ป่วยอายุ 25 ปี sequence ใดยืนยันสาเหตุได้ดีที่สุด?",0,"Aqueductal stenosis: เห็น web/ตีบและไม่มี flow void ที่ aqueduct",
["Sagittal CISS/FIESTA midline","ถูก: เห็น web ที่ aqueduct"],["Axial SWI ผ่าน midbrain","ไม่เห็น web บางๆ"],["Coronal FLAIR ผ่าน hippocampus","ใช้ดู mesial temporal"],["Axial DWI ผ่าน pons","ไม่ตอบคำถามเรื่องอุดตัน"]);
X("c","ICP","หญิงอายุ 29 ปี BMI 34 ปวดหัว ตามัว MRI เห็น empty sella และ transverse sinus แคบ 2 ข้าง ต้องตัดภาวะใดออกก่อนวินิจฉัย IIH?",0,"Papilledema + ICP สูง ต้องตัด venous sinus thrombosis ก่อน",
["Cerebral venous thrombosis","ถูก: อาการและภาพคล้ายกัน ต้องทำ MRV"],["Spontaneous intracranial hypotension","ICP ต่ำ ภาพตรงข้าม"],["Pituitary apoplexy","Sella ต้องเต็มและมีเลือด"],["Normal pressure hydrocephalus","ผู้สูงอายุ ventricle โต"]);
X("c","ICP","ผู้ป่วยปวดหัวเวลานั่ง MRI (ภาพ) มีผู้อ่านว่า Chiari I เพราะ tonsils ต่ำ ข้อใดค้านการวินิจฉัยนั้นได้ดีที่สุด?","sih","SEEPS: Subdural fluid, Enhancement, Engorged veins, Pituitary hyperemia, Sagging",
["Pachymeningeal enhancement แบบเรียบทั่วไป","ถูก: ชี้ SIH การผ่าตัด Chiari จะผิดโรค"],["Tonsils ต่ำกว่า foramen magnum 6 mm","พบได้ทั้งคู่"],["Ventricles ขนาดปกติหรือเล็ก","ไม่ช่วยแยก"],["Posterior fossa CSF space แคบลง","พบได้ทั้งคู่"]);
X("c","ICP","ยืนยัน SIH แล้ว brain MRI ชัดเจน ขั้นตอนใดช่วยหาตำแหน่งรั่วเพื่อรักษาแบบเจาะจงได้ดีที่สุด?",0,"SIH เกือบทั้งหมดมาจาก spinal leak หรือ CSF-venous fistula",
["Spine MRI แล้วต่อด้วย myelography","ถูก"],["HRCT temporal bone หา tegmen defect","Skull base leak ทำให้ rhinorrhea/otorrhea ไม่ใช่สาเหตุปกติของ SIH"],["HRCT paranasal sinus หา cribriform defect","เช่นเดียวกัน"],["MRV หา transverse sinus stenosis","ใช้ใน IIH"]);
X("c","CSF leak","หญิงอ้วนมี CSF rhinorrhea HRCT เห็น lateral recess ของ sphenoid pneumatize มากและมี defect ที่ผนัง พร้อม soft tissue ยื่นเข้าไป ภาวะพื้นฐานที่พบร่วมบ่อยคืออะไร?",0,"Lateral sphenoid recess meningocele สัมพันธ์กับ ICP สูงเรื้อรัง (IIH)",
["Idiopathic intracranial hypertension","ถูก"],["Spontaneous intracranial hypotension","เกิดจาก spinal leak"],["Chiari II malformation","สัมพันธ์กับ myelomeningocele"],["Fibrous dysplasia ของ sphenoid","กระดูกหนา ground-glass ไม่ใช่ defect"]);
X("c","Extra-axial fluid","CT (ภาพ) ผู้ป่วยเริ่มรู้ตัวดีแล้วซึมลง ถ้าใน hematoma มีบริเวณ hypodense ปน (swirl sign) หมายถึงอะไร?","edh","EDH: MMA + fracture, ไม่ข้าม suture; swirl sign = active bleeding",
["ยังมีเลือดออกอยู่","ถูก: เลือดใหม่ที่ยังไม่แข็งตัว"],["เลือดเก่าหลายสัปดาห์","Chronic hematoma จะ hypodense ทั้งก้อนมากกว่า"],["มี CSF ปนจาก dural tear","ไม่ใช่ความหมายของ swirl sign"],["มีหนองจากการติดเชื้อ","เป็น empyema ดูด้วย DWI"]);
X("c","Extra-axial fluid","ชายอายุ 18 ปี sinusitis ไข้ ชัก MRI เห็น crescentic collection ตาม falx DWI สว่าง ADC ต่ำ ขอบ enhance ควรสื่อสารอย่างไร?",0,"Subdural empyema เป็น neurosurgical emergency",
["Subdural empyema แจ้งด่วนเพื่อระบาย","ถูก"],["Subacute SDH ติดตามใน 1-2 สัปดาห์","ประวัติและ rim enhancement + ADC ต่ำชี้ติดเชื้อ"],["Reactive effusion ให้ยาและติดตาม","Effusion ไม่ restrict"],["Subdural hygroma ไม่ต้องรักษา","สัญญาณต้องเหมือน CSF"]);
X("c","Extra-axial fluid","ผู้สูงอายุ CT เห็นน้ำรอบ frontal lobe สองข้าง สงสัย subdural hygroma หรือ atrophy sign ใดบอกว่าน้ำอยู่ใน subarachnoid space?",0,"Cortical vein sign",
["Cortical veins วิ่งผ่านในชั้นน้ำ","ถูก: subarachnoid space กว้าง"],["Cortical veins ถูกดันชิดผิวสมอง","ชี้ subdural collection"],["Sulci ใต้ชั้นน้ำแบนลงข้างเดียว","ชี้ว่ามีแรงกดจาก subdural"],["ชั้นน้ำมี density สูงกว่า CSF","ชี้ chronic SDH"]);
X("c","Cystic lesions","จุด CSF-like ขนาด 8 mm ที่ BG ข้อใดบอกว่าเป็น lacune ไม่ใช่ perivascular space?",0,"Lacune: มัก > 3 mm มี FLAIR hyperintense rim; PVS ขอบเรียบ วิ่งตาม vessel",
["FLAIR มีขอบสว่างรอบโพรง","ถูก: gliosis"],["เป็นเส้นยาวเมื่อดูอีกระนาบ","ชี้ PVS ที่วิ่งตาม perforator"],["อยู่รอบ anterior commissure","ตำแหน่ง PVS type 1"],["สัญญาณเหมือน CSF ทุก sequence","พบได้ใน PVS"]);
X("c","Cystic lesions","ผู้ป่วยชัก MRI เห็น cyst 1 cm มีจุดข้างใน ผนัง enhance และมี edema รอบๆ (CT เดิมปีก่อนเห็น cyst ไม่มี edema) ระยะนี้บอกอะไร?",0,"NCC: vesicular (ไม่มี edema) → colloidal vesicular (ring + edema) → granular nodular → calcified",
["ตัวอ่อนกำลังตาย กระตุ้นการอักเสบ","ถูก: colloidal vesicular stage"],["ตัวอ่อนยังมีชีวิต ร่างกายไม่ตอบสนอง","Vesicular stage ไม่มี edema"],["ตัวอ่อนตายนานแล้ว เหลือแต่ calcium","Calcified stage ไม่เป็น cyst"],["Cyst ติดเชื้อแบคทีเรียซ้อนจนเป็นหนอง","จุดข้างในคือ scolex เข้ากับ NCC มากกว่า"]);
X("c","Chiari","MRI (ภาพ) ผู้ป่วยไอแล้วปวดท้ายทอย การตรวจใดสำคัญที่สุดก่อนวางแผนรักษา?","chiari1","Chiari I: ต้องหา syrinx และตัด SIH/ก้อน",
["MRI spine หา syrinx","ถูก: มีผลต่อการตัดสินใจผ่าตัด"],["MR angiography หา aneurysm","ไม่สัมพันธ์กัน"],["CT temporal bone หา dehiscence","ไม่สัมพันธ์กัน"],["MR spectroscopy ที่ cerebellum","ไม่มีบทบาท"]);
X("c","Chiari","ทารก (ภาพ) มี hydrocephalus ข้อใดเป็นสิ่งที่คาดว่าจะพบร่วมด้วย?","chiari2","Chiari II เกือบทุกรายมี myelomeningocele; tectal beaking, posterior fossa เล็ก",
["Lumbosacral myelomeningocele","ถูก"],["Occipital encephalocele","เป็นของ Chiari III"],["Cystic dilatation ของ 4th ventricle","เป็นของ Dandy-Walker ซึ่ง posterior fossa ใหญ่"],["Syringomyelia ที่ไม่มี tonsillar descent","เป็นนิยามของ Chiari 0"]);
X("c","CCJ","CT sagittal: dens tip อยู่เหนือ Chamberlain line 8 mm, atlas เชื่อมกับ occiput และมี Klippel-Feil เรียกภาวะนี้ว่าอะไร?",0,"Invagination = congenital; impression = กระดูกนิ่ม (Paget, RA, OI)",
["Basilar invagination","ถูก: จาก congenital anomaly"],["Basilar impression","ใช้เมื่อกระดูกฐานกะโหลกนิ่มภายหลัง"],["Atlantoaxial subluxation","วัดจาก ADI"],["Platybasia","วัดจาก basal angle"]);
X("c","CCJ","ผู้ป่วย RA อายุ 60 ปี ADI ท่าก้ม 8 mm ท่าเงย 2 mm แปลผลอย่างไร?",0,"ADI ผู้ใหญ่ > 3 mm ผิดปกติ; เปลี่ยนตามท่า = instability",
["Atlantoaxial instability","ถูก: transverse ligament ไม่มั่นคง"],["ค่าปกติของผู้ใหญ่","ปกติ ≤ 3 mm"],["Atlantooccipital dissociation","วัดจาก BDI/CCI ไม่ใช่ ADI"],["Fixed rotatory subluxation","ต้องดูการหมุนที่ค้างบน dynamic CT"]);

// ===== 06-4 Dementia & demyelination =====
X("d","Dementia","ผู้ป่วยหกล้มบ่อย มองลงไม่ได้ MRI (ภาพ) การวัดใดช่วยแยกโรคนี้จาก Parkinson disease ได้ดีที่สุด?","psp","PSP: midbrain ฝ่อ → hummingbird, midbrain/pons area ratio ลดลง",
["Midbrain-to-pons area ratio ลดลง","ถูก"],["Callosal angle น้อยกว่า 90 องศา","ใช้ใน NPH"],["Medial temporal atrophy score สูง","ใช้ใน Alzheimer"],["Evans index มากกว่า 0.3","บอก ventriculomegaly"]);
X("d","Dementia","MRI (ภาพ) sign นี้เกิดจากการเสื่อมของโครงสร้างใด?","msa","Hot cross bun: transverse pontocerebellar fibers และ median raphe เสื่อม โดย tegmentum/corticospinal tract ยังอยู่",
["Transverse pontocerebellar fibers","ถูก"],["Corticospinal tracts","ถูกเว้นไว้ จึงเห็นเป็นกากบาทล้อม"],["Medial longitudinal fasciculus","เกี่ยวกับ INO"],["Superior cerebellar peduncles","ฝ่อใน PSP"]);
X("d","Dementia","ชายอายุ 63 ปี สมองเสื่อมเร็วใน 3 เดือน มี myoclonus DWI (ภาพ) sequence/ค่าใดที่คาดว่าจะพบ?","cjd","sCJD: DWI เด่นกว่า FLAIR, ADC ต่ำ, ไม่ enhance",
["ADC ต่ำ และไม่ enhance","ถูก"],["ADC สูง และไม่ enhance","ADC สูงชี้ vasogenic edema"],["ADC ต่ำ และ enhance แบบ gyral","ชี้ subacute infarct หรือ encephalitis"],["ADC สูง และ enhance แบบ ring","ชี้ necrotic tumor"]);
X("d","Dementia","Alzheimer กับ dementia with Lewy bodies อาการคล้ายกันมาก การตรวจใดแยกได้ดีที่สุด?",0,"DLB: dopamine transporter ลดลงที่ striatum; medial temporal ค่อนข้างปกติ",
["DaT-SPECT","ถูก: DLB ผิดปกติ AD ปกติ"],["Amyloid PET","DLB เป็นบวกได้บ่อย จึงแยกไม่ดี"],["CT perfusion","ไม่จำเพาะ"],["MR spectroscopy","ไม่จำเพาะ"]);
X("d","Dementia","FDG PET: metabolism ลดที่ posterior cingulate/precuneus และ temporoparietal โดย sensorimotor cortex ปกติ เข้ากับโรคใด?",0,"AD: posterior cingulate ลดก่อน; DLB ลด occipital และ cingulate island sign",
["Alzheimer disease","ถูก"],["Dementia with Lewy bodies","Occipital ลด แต่ posterior cingulate ค่อนข้างเหลือ"],["Behavioral variant FTD","Frontal และ anterior temporal ลด"],["Corticobasal degeneration","ไม่สมมาตร และรวม sensorimotor cortex/BG"]);
X("d","Dementia","ผู้ป่วยพูดไม่คล่องและลืมความหมายของคำ MRI เห็น left anterior temporal pole ฝ่อแบบ knife-blade ชัดกว่าส่วนหลัง คิดถึงอะไร?",0,"Semantic variant PPA อยู่ในกลุ่ม FTLD: anterior temporal ข้างซ้ายเด่น มี anterior-posterior gradient",
["Semantic variant PPA (FTLD)","ถูก"],["Logopenic variant PPA (AD)","ฝ่อที่ left temporoparietal junction"],["Posterior cortical atrophy","ฝ่อที่ parieto-occipital"],["Typical amnestic AD","ฝ่อที่ hippocampus 2 ข้าง ไม่มี gradient ชัดแบบนี้"]);
X("d","Demyelinating","Sagittal FLAIR (ภาพ) ผู้ป่วยมีอาการครั้งแรก ข้อใดช่วยยืนยัน dissemination in time จาก MRI ครั้งเดียว?","ms","DIT: enhancing + non-enhancing พร้อมกัน, lesion ใหม่ หรือใช้ OCB แทน",
["มีทั้ง lesion ที่ enhance และไม่ enhance","ถูก"],["มี lesion ทั้ง periventricular และ infratentorial","นั่นคือ DIS"],["มี lesion มากกว่า 9 จุดใน white matter","จำนวนไม่ใช่เกณฑ์ DIT"],["มี T1 black holes หลายจุด","บอก chronic damage ไม่ใช่เกณฑ์ DIT"]);
X("d","Demyelinating","White matter lesion หลายจุดในหญิงอายุ 45 ปีที่ปวดหัว migraine ลักษณะใดชี้ MS มากกว่า small vessel disease/migraine?",0,"Central vein sign, callososeptal, juxtacortical (U-fiber), cord",
["Central vein sign ใน lesion ส่วนใหญ่","ถูก: จำเพาะต่อ MS"],["จุดเล็กใน deep WM ไม่ติด ventricle","พบใน migraine/SVD"],["Lesion ที่ central pons สมมาตร","พบใน SVD"],["Lacunes ร่วมกับ deep microbleeds","พบใน hypertensive SVD"]);
X("d","Demyelinating","สะอึกและอาเจียนไม่หยุด 2 สัปดาห์ ต่อมาขาอ่อนแรง ตำแหน่ง lesion ในสมองที่อธิบายอาการแรกคือ?",0,"Area postrema syndrome → NMOSD (AQP4-IgG)",
["Dorsal medulla","ถูก: area postrema"],["Middle cerebellar peduncle","พบใน MOGAD, MS, FXTAS ไม่ทำให้สะอึก"],["Optic chiasm","ทำให้ตามัว"],["Hypothalamus","NMOSD พบได้ แต่ทำให้ง่วงผิดปกติ"]);
X("d","Demyelinating","Optic neuritis 2 ข้าง ข้อใดชี้ MOGAD มากกว่า NMOSD?",0,"MOGAD: anterior, disc edema, perineural; NMOSD: posterior + chiasm",
["Optic sheath enhance และ disc บวม","ถูก"],["Lesion ลามถึง optic chiasm","ชี้ NMOSD"],["Lesion ยาวเกินครึ่ง optic nerve","พบได้ทั้งสองโรค"],["Cord lesion ยาวเกิน 3 segments","พบได้ทั้งสองโรค"]);
X("d","Demyelinating","LETM ข้อใดชี้ NMOSD มากกว่า MOGAD?",0,"NMOSD: bright spotty lesion, central cord, enhance บ่อย; MOGAD: conus, H sign",
["Bright spotty lesion บน T2","ถูก"],["Lesion เด่นที่ conus medullaris","ชี้ MOGAD"],["H sign จำกัดใน gray matter","ชี้ MOGAD"],["Lesion หายสนิทเมื่อติดตาม","ชี้ MOGAD"]);
X("d","Demyelinating","เด็กหลังติดเชื้อไวรัส มี lesion หลายจุดขอบไม่ชัด สับสน ข้อใดทำให้<b>ไม่ควร</b>วินิจฉัยว่าเป็น MS ในครั้งนี้?",0,"ADEM: ต้องมี encephalopathy, monophasic, ไม่มี T1 black holes",
["มี encephalopathy และไม่มี T1 black hole","ถูก: เข้ากับ ADEM"],["มี lesion ที่ infratentorial ร่วมด้วย","พบได้ทั้งคู่"],["มี lesion ที่ enhance หลังฉีด Gd","พบได้ทั้งคู่"],["มี lesion ที่ spinal cord ร่วมด้วย","พบได้ทั้งคู่"]);
X("d","Demyelinating","ผู้ป่วย MS ได้ natalizumab 3 ปี มี lesion ใหม่ที่ subcortical WM ขนาดใหญ่ ข้อใดชี้ PML มากกว่า MS plaque ใหม่?",0,"PML: U-fiber, ขอบด้านในไม่ชัด, DWI สว่างที่ขอบ, ไม่ค่อยมี mass effect",
["ลาม U-fibers ขอบด้านในไม่ชัด","ถูก"],["รูปไข่ ตั้งฉากกับ ventricle","ชี้ MS"],["Open-ring enhancement ชัดเจน","ชี้ demyelination"],["Central vein sign ใน lesion","ชี้ MS"]);
X("d","Demyelinating","ผู้ป่วยติดสุรา Na จาก 108 เป็น 128 ใน 24 ชม. อีก 3 วันพูดไม่ได้ แต่ MRI วันนั้นปกติ ควรทำอย่างไร?",0,"ODS: conventional MRI อาจช้ากว่าอาการ 1-2 สัปดาห์; DWI ไวกว่า",
["ทำ MRI ซ้ำพร้อม DWI ใน 1-2 สัปดาห์","ถูก"],["ตัด ODS ออกได้เพราะ MRI ปกติ","MRI ระยะแรกปกติได้"],["ทำ CTA หา basilar occlusion อย่างเดียว","ควรคิดถึง แต่ไม่ได้ตัด ODS ออก"],["ทำ MRI ซ้ำเมื่ออาการแย่ลงเท่านั้น","เสียโอกาสวินิจฉัย"]);
X("d","Demyelinating","ODS ที่ลามนอก pons (extrapontine) มักพบที่ใดแบบสมมาตร?",0,"EPM: BG (caudate, putamen), thalamus; globus pallidus มักถูกเว้น",
["Caudate และ putamen","ถูก"],["Globus pallidus อย่างเดียว","ชี้ CO poisoning"],["Mammillary bodies และ periaqueductal","ชี้ Wernicke encephalopathy"],["Splenium อย่างเดียว","ชี้ CLOCC เช่นจากยากันชักหรือน้ำตาลต่ำ"]);

// ===== 06-5 Orbit & CN =====
X("o","Cranial nerves","ผู้ป่วยหนังตาตก pupil โตไม่ตอบสนองต่อแสง ปวดหัว เหตุผลที่ต้องรีบทำ CTA คืออะไร?",0,"Parasympathetic fibers อยู่ผิวนอกของ CN III จึงถูกกดก่อน; ischemia กระทบแกนใน",
["Pupil fibers อยู่ผิวนอก ถูก PCom aneurysm กดก่อน","ถูก"],["Pupil fibers อยู่แกนใน ขาดเลือดก่อนใน vasculopathy","กลับกัน ischemic palsy มัก spare pupil"],["Pupil fibers วิ่งกับ CN IV ผ่าน ambient cistern","ไม่ใช่ทางเดินของ parasympathetic"],["Pupil fibers วิ่งกับ CN VI ผ่าน Dorello canal","ไม่ใช่ทางเดินของ parasympathetic"]);
X("o","Cranial nerves","Diplopia แนวตั้งเวลามองลง (ลงบันได) หลังศีรษะกระแทก CT ปกติ เส้นประสาทใด และเพราะอะไรจึงเปราะบาง?",0,"CN IV ออกด้านหลัง ทางใน cistern ยาวสุด วิ่งชิดขอบ tentorium",
["CN IV: cisternal course ยาว ชิดขอบ tentorium","ถูก"],["CN VI: วิ่งผ่าน Dorello canal ใต้ petroclinoid lig.","ทำให้ diplopia แนวนอน"],["CN III: วิ่งระหว่าง PCA กับ SCA","ทำให้หนังตาตกและตาเหล่ออกนอก"],["CN II: อยู่ใน optic canal ติดกระดูก","ทำให้ตามัว ไม่ใช่ diplopia"]);
X("o","Cranial nerves","Retro-orbital pain + CN VI palsy + otitis media ตำแหน่งที่ต้องดูให้ละเอียดคือ?",0,"Gradenigo syndrome = petrous apicitis",
["Petrous apex","ถูก"],["Orbital apex","จะมี CN II, III, IV ร่วม"],["Superior orbital fissure","มักมี III, IV, V1 ร่วม"],["Foramen ovale","เป็นทางของ V3"]);
X("o","Cranial nerves","CN III, IV, V1, VI palsy <b>ร่วมกับตามัว</b> lesion น่าจะอยู่ที่ใด?",0,"SOF: III, IV, V1, VI; เพิ่ม CN II = orbital apex; เพิ่ม V2 = cavernous sinus",
["Orbital apex","ถูก: มี CN II ร่วม"],["Superior orbital fissure","ไม่มี CN II"],["Cavernous sinus","มักมี V2 และ Horner มากกว่าตามัว"],["Petrous apex","CN VI กับ V เป็นหลัก"]);
X("o","Orbital mass","Coronal CT (ภาพ) ข้อใดเป็นตำแหน่งที่ต้องรายงานเพราะเสี่ยงตาบอด?","ted","TED: muscle belly โต tendon ปกติ; compressive optic neuropathy ที่ apex",
["Crowding ที่ orbital apex","ถูก: กด optic nerve"],["Fat เพิ่มใน extraconal space","ทำให้ตาโปน ไม่ใช่ตัวบอก optic neuropathy"],["Lacrimal gland เลื่อนมาด้านหน้า","พบได้ แต่ไม่ทำให้ตาบอด"],["Lamina papyracea โค้งเข้าใน","ช่วยลดแรงดัน (spontaneous decompression)"]);
X("o","Orbital mass","กล้ามเนื้อตาโตมัดเดียว ปวด enhance รวมถึง tendon insertion ตอบสนองเร็วต่อ steroid คิดถึงอะไร?",0,"Tendon involved = myositis; tendon spared = TED",
["Orbital myositis","ถูก"],["Thyroid eye disease","Tendon ปกติ มักหลายมัด ไม่ค่อยปวด"],["Orbital lymphoma","ไม่ปวด mold ตาม globe"],["Muscle metastasis","มักเป็น nodular ไม่ตอบสนองเร็วต่อ steroid"]);
X("o","Orbital mass","Intraconal mass ขอบชัดในหญิงอายุ 45 ปี dynamic MRI เห็น enhance เริ่มจากจุดเดียวแล้วเต็มช้าๆ ข้อใดช่วยแยกจาก schwannoma?",0,"Cavernous venous malformation: จุดเดียวแล้ว fill-in; schwannoma: เริ่มเป็นบริเวณกว้าง",
["เริ่ม enhance จากจุดเดียวแล้วค่อยเต็ม","ถูก: ชี้ cavernous venous malformation"],["ก้อนรูปไข่ขอบเรียบใน intraconal space","พบได้ทั้งคู่"],["T2 สัญญาณสูงกว่ากล้ามเนื้อตา","พบได้ทั้งคู่"],["ดัน optic nerve โดยไม่ลามเข้า nerve","พบได้ทั้งคู่"]);
X("o","Orbital mass","Lesion ใน orbit โตขึ้นเวลาเบ่ง ควรสั่งตรวจเพิ่มแบบใดจึงจะวินิจฉัยได้?",0,"Orbital varix อาจมองไม่เห็นตอนพัก ต้องทำท่าที่เพิ่ม venous pressure",
["CT/MRI ขณะ Valsalva หรือท่าคว่ำ","ถูก"],["CT ช้า 10 นาทีในท่านอนหงาย","ไม่เพิ่ม venous pressure"],["MRI fat-sat หลังฉีด Gd ท่าปกติ","อาจเห็นปกติ"],["DSA ของ ophthalmic artery","Varix ไม่มี arterial feeder"]);
X("o","Orbital mass","เด็ก 5 ปี ตาโปนขึ้นทันทีหลังเป็นหวัด MRI เห็น multiloculated cyst ลามหลาย compartment มี fluid-fluid levels คิดถึงอะไร?",0,"Venolymphatic malformation: trans-spatial, เลือดออกใน cyst",
["Venolymphatic malformation","ถูก"],["Orbital rhabdomyosarcoma","Solid mass โตเร็ว ไม่ใช่ fluid levels หลายช่อง"],["Infantile hemangioma","Solid, flow voids, พบในปีแรก"],["Ruptured dermoid cyst","มี fat อยู่ใกล้ suture ไม่ trans-spatial"]);
X("o","Orbital mass","ก้อน lacrimal gland ปวด โตเร็วใน 6 เดือน กระดูกข้างเคียงถูกทำลาย ลามไป apex คิดถึงอะไร และต้องหาอะไรเพิ่ม?",0,"Adenoid cystic carcinoma: ปวด, bone destruction, perineural spread",
["Adenoid cystic CA: หา perineural spread","ถูก"],["Pleomorphic adenoma: หา capsule แตก","ไม่ปวด โตช้า กระดูกแค่ remodel"],["Lymphoma: หา bone destruction","มัก mold ไม่ทำลายกระดูก"],["Dacryoadenitis: หา bone remodeling","อักเสบเฉียบพลัน ไม่ทำลายกระดูก"]);
X("o","Orbital mass","เด็ก 2 ปี leukocoria CT เห็นก้อนมี calcification ใน globe MRI ต้องประเมินตำแหน่งใดซึ่งมีผลต่อ staging มากที่สุด?",0,"Retinoblastoma: optic nerve (retrolaminar), choroid, pineal/suprasellar (trilateral)",
["Retrolaminar optic nerve","ถูก: ทางลามเข้าสมอง"],["Extraocular muscle tendons","ไม่ใช่ทางลามหลัก"],["Lacrimal gland","ไม่ใช่ทางลามหลัก"],["Superior ophthalmic vein","ไม่ใช่ตัวกำหนด staging"]);
X("o","Orbital mass","ผู้ใหญ่มีก้อนใน globe T1 สว่าง T2 ดำ ไม่มี calcification คิดถึงอะไร และอวัยวะใดต้องหา metastasis?",0,"Uveal melanoma แพร่ไปตับบ่อยที่สุด",
["Uveal melanoma, ตับ","ถูก"],["Uveal melanoma, ต่อมน้ำเหลืองคอ","Uvea ไม่มี lymphatic มักไปทางเลือด"],["Retinoblastoma, กระดูก","พบในเด็กและมี calcification"],["Choroidal hemangioma, ปอด","Benign, T2 สว่าง"]);
X("o","Optic neuropathy","Tram-track enhancement รอบ optic nerve ในหญิงอายุ 50 ปี ตามัวช้าๆ CT เห็น calcification เป็นเส้นขนาน ตัว optic nerve เองเป็นอย่างไร?",0,"Optic nerve sheath meningioma: sheath enhance, nerve ตรงกลางไม่ enhance",
["ไม่ enhance และอยู่ตรงกลาง","ถูก"],["โตแบบ fusiform และคด","เป็นของ optic pathway glioma"],["Enhance จัดและบวมเป็นช่วง","เป็นของ optic neuritis"],["DWI restrict แต่ไม่ enhance","เป็นของ PION"]);
X("o","Optic neuropathy","เด็ก NF1 มี optic nerve โต fusiform และหักงอ (kinking) ควรดูอะไรต่อในสมอง?",0,"Optic pathway glioma: ดู chiasm, hypothalamus; NF1 FASI",
["Chiasm และ hypothalamus","ถูก: อาจลามต่อเนื่อง"],["IAC ทั้ง 2 ข้าง","เป็นของ NF2-SWN"],["Caudothalamic groove","ดู SEGA ใน tuberous sclerosis"],["Cerebellar hemisphere","ดู hemangioblastoma ใน VHL"]);
X("o","Optic neuropathy","ตื่นจากผ่าตัด spine นาน ตามัว 2 ข้าง fundus ปกติ pupil ไม่ตอบสนอง แยก PION จาก cortical blindness อย่างไร?",0,"PION: pupil ผิดปกติ, DWI ที่ optic nerve; cortical blindness: pupil ปกติ, occipital infarct",
["Pupil ผิดปกติ + DWI สว่างที่ optic nerve","ถูก: PION"],["Pupil ปกติ + DWI สว่างที่ optic nerve","PION ทั้งสองข้างต้องมี pupil ผิดปกติ"],["Pupil ผิดปกติ + DWI สว่างที่ occipital","Pupil reflex ไม่ผ่าน occipital"],["Disc บวม + DWI ปกติทั้งหมด","เข้ากับ AION มากกว่า"]);

// ===== 06-7 Head & neck =====
X("h","Thyroid","ผู้ป่วย papillary thyroid CA ต้องทำ CT คอก่อนผ่าตัดเพราะก้อนติด trachea และวางแผน RAI หลังผ่าตัด ข้อใดเหมาะที่สุด?",0,"Iodinated contrast เลื่อน RAI ออกไปเป็นสัปดาห์ แต่ไม่ใช่ข้อห้าม; ต้องสแกนถึง carina",
["ทำ CECT ถึง carina และวางแผนเลื่อน RAI","ถูก"],["ทำ NECT ถึง clavicle เพื่อไม่ให้กระทบ RAI","เสียข้อมูล invasion และไม่เห็น level VII"],["ทำ CECT ถึง cricoid แล้วให้ RAI ตามเดิม","ไม่พอ และ RAI uptake จะลดลง"],["งด CT เพราะ contrast ทำให้เกิด thyroid storm","ไม่ใช่ข้อห้ามใน papillary CA"]);
X("h","Thyroid","Node ที่ level III เป็น cyst มี calcification จุดเล็ก และ T1 สว่าง primary ที่ควรหาก่อนคือ?",0,"Papillary thyroid CA: cystic node, microcalcification, T1 สว่างจาก thyroglobulin/เลือด",
["Papillary thyroid carcinoma","ถูก"],["HPV+ oropharyngeal SCC","Cystic node ได้ แต่ไม่มี calcification และมักอยู่ level II"],["Nasopharyngeal carcinoma","มัก solid/necrotic ที่ retropharyngeal, level II, V"],["Supraglottic SCC","Necrotic ไม่มี calcification ก่อนรักษา"]);
X("h","Carotid space","CTA (ภาพ) ผู้ป่วยมีก้อนแบบเดียวกันอีกข้าง และพี่ชายเป็นด้วย ควรนึกถึงความผิดปกติของ gene กลุ่มใด?","cbt","Carotid body paraganglioma แบบ familial/multicentric สัมพันธ์กับ SDHx",
["SDHx","ถูก: hereditary paraganglioma"],["NF2","Schwannoma, meningioma"],["PTCH1","Gorlin syndrome: OKC, medulloblastoma"],["TSC1/2","Tuberous sclerosis"]);
X("h","Carotid space","Carotid space mass ที่ suprahyoid ดัน ICA ไป anteromedial มี flow voids ไม่ถ่าง ICA-ECA และมีเสียงแหบ คิดถึงอะไร?",0,"Glomus vagale: สูงกว่า bifurcation, มี flow voids; schwannoma: ไม่มี flow voids",
["Glomus vagale paraganglioma","ถูก"],["Carotid body paraganglioma","ถ่าง ICA-ECA ที่ bifurcation"],["Vagal schwannoma","ตำแหน่งคล้ายกัน แต่ไม่มี flow voids"],["Parotid deep lobe adenoma","อยู่ prestyloid ดัน ICA ไปด้านหลัง"]);
X("h","Sinonasal","MRI (ภาพ) CT เห็น focal hyperostosis ที่จุดหนึ่งของผนัง sinus จุดนี้บอกอะไรแก่ศัลยแพทย์?","ip","Inverted papilloma: hyperostosis = attachment site ต้องกรอออก; มี SCC ร่วมได้",
["จุดเกาะของก้อนที่ต้องกรอออก","ถูก: ลด recurrence"],["จุดที่กลายเป็น SCC แล้ว","SCC มักทำลายกระดูกและเสีย CCP"],["จุดที่มี fungal ball ร่วม","Fungal ball เป็น calcification ใน sinus"],["จุดที่ควรเจาะ biopsy อย่างเดียว","ต้องตัดก้อนพร้อมฐานออก"]);
X("h","Sinonasal","วัยรุ่นชายเลือดกำเดาไหล pterygopalatine fossa กว้าง ผนังหลัง maxillary sinus โค้งไปหน้า ก่อนผ่าตัดควรทำอะไร?",0,"JNA: ห้าม biopsy; embolize feeders (sphenopalatine/internal maxillary, vidian)",
["Preoperative embolization","ถูก"],["Endoscopic biopsy ในห้องตรวจ","เสี่ยงเลือดออกรุนแรง"],["Induction chemotherapy","ไม่ใช่ malignant tumor"],["Antifungal นำ 2 สัปดาห์","ไม่ใช่การติดเชื้อ"]);
X("h","Sinonasal","Sinus ผู้ป่วย asthma: CT hyperdense, T2 ดำสนิทจนดูเหมือนมีลม กับดักของการอ่าน MRI อย่างเดียวคืออะไร?",0,"Allergic fungal sinusitis: fungal/protein/metal ทำให้ T2 signal void",
["อ่านว่า sinus ปกติมีอากาศ","ถูก: ต้องดู CT หรือ T1 ร่วม"],["อ่านว่าเป็น retention cyst","Cyst T2 สว่าง"],["อ่านว่าเป็น mucocele ที่มีน้ำ","Mucocele ที่เป็นน้ำ T2 สว่าง"],["อ่านว่าเป็น inverted papilloma","IP มี cerebriform และ enhance"]);
X("h","Sinonasal","ผู้ป่วย DKA ปวดหน้า CT mucosa หนาเล็กน้อย sign ใดบอก acute invasive fungal sinusitis ได้เร็วที่สุด?",0,"Fat stranding รอบ sinus มาก่อน bone destruction; MRI: black turbinate",
["Periantral fat stranding","ถูก: ลามนอก sinus แม้กระดูกยังดี"],["Air-fluid level ใน maxillary sinus","Acute sinusitis ทั่วไป"],["Hyperdense content เต็ม sinus","ชี้ allergic fungal sinusitis"],["ผนัง sinus หนา sclerotic","ชี้ chronic sinusitis"]);
X("h","Cystic neck","ชายอายุ 58 ปี cystic mass level II ผนังบาง FNA ได้น้ำ ไม่พบเซลล์มะเร็ง ขั้นต่อไป?",0,"ผู้ใหญ่ > 40: cystic neck mass = metastasis จนกว่าจะพิสูจน์ได้ (HPV+ OPSCC)",
["หา primary ที่ tonsil และ tongue base","ถูก: FNA ของ cystic node มี false negative"],["สรุปเป็น branchial cleft cyst แล้วติดตาม","อันตรายในอายุนี้"],["ผ่าตัด Sistrunk procedure","ใช้กับ thyroglossal duct cyst"],["ฉีด sclerotherapy","ใช้กับ lymphatic malformation"]);
X("h","Cystic neck","Abscess ที่ thyroid lobe ซ้ายเป็นซ้ำ 3 ครั้งในเด็ก สาเหตุและการตรวจที่เหมาะสม?",0,"3rd/4th branchial (pyriform sinus) anomaly มักอยู่ซ้าย ทำให้ suppurative thyroiditis ซ้ำ",
["Pyriform sinus fistula: barium swallow","ถูก: ทำหลังการอักเสบสงบ"],["2nd branchial cyst: sialography","อยู่มุม mandible ไม่ผ่าน thyroid"],["1st branchial cyst: CT temporal bone","อยู่ใกล้ parotid/EAC"],["Thyroglossal duct cyst: thyroid scan","อยู่ midline ใกล้ hyoid"]);
X("h","Suprahyoid spaces","Cyst ใน submandibular space มีหางชี้ไปที่ sublingual space โครงสร้างใดเป็นตัวแบ่งสอง space นี้?",0,"Plunging ranula: tail sign; ผ่านขอบหลังหรือ defect ของ mylohyoid",
["Mylohyoid muscle","ถูก"],["Hyoglossus muscle","แบ่งใน sublingual space (lingual a. อยู่ลึก, duct อยู่ตื้น)"],["Anterior belly of digastric","แบ่ง submental กับ submandibular"],["Platysma muscle","อยู่ตื้นกว่า"]);
X("h","Salivary","Parotid mass: T2 สว่างมาก ขอบ lobulated มี capsule ดำ ADC สูง คิดถึงอะไร และทำไมไม่ควร core/ผ่าแบบคว้าน?",0,"Pleomorphic adenoma: เซลล์หกทำให้ recur หลายก้อน; มี malignant transformation ได้",
["Pleomorphic adenoma: เสี่ยง recur หลายก้อน","ถูก: ไม่ควร enucleation"],["Warthin tumor: เสี่ยงติดเชื้อเข้ากระดูก","T2 ไม่สว่างมาก ADC ต่ำ"],["Adenoid cystic CA: เสี่ยงเลือดออกมาก","เด่นเรื่อง perineural spread"],["Lymphoma: เสี่ยง facial nerve palsy ถาวร","ADC ต่ำ มักหลายก้อน"]);
X("h","Salivary","ก้อน parotid ชาหน้าและ facial palsy MRI ต้องตามดูทางลามของ CN VII กับ V3 ที่ใด?",0,"CN VII → stylomastoid foramen; V3 (auriculotemporal n.) → foramen ovale",
["Stylomastoid foramen และ foramen ovale","ถูก"],["Jugular foramen และ hypoglossal canal","CN IX-XII"],["Foramen rotundum และ vidian canal","V2 และ vidian nerve"],["Superior orbital fissure และ optic canal","III, IV, V1, VI และ II"]);
X("h","Jaw","Cyst ใน mandible หลายตำแหน่งในผู้ป่วยอายุ 17 ปี โตตามยาวกระดูก DWI restrict มี falx calcification เสี่ยงต่อ tumor ใด?",0,"Gorlin (basal cell nevus) syndrome: OKC หลายก้อน, falx Ca, medulloblastoma, BCC",
["Medulloblastoma","ถูก: Gorlin syndrome"],["Vestibular schwannoma","NF2-SWN"],["Hemangioblastoma","von Hippel-Lindau"],["Optic pathway glioma","NF1"]);
X("h","Jaw","Lucent lesion รอบ crown ของฟันกรามล่างที่ยังไม่ขึ้น แต่มี enhancing mural nodule และดัน cortex ออก เปลี่ยน diagnosis จาก dentigerous cyst เป็นอะไร?",0,"Ameloblastoma: solid enhance, expansile, root resorption; unicystic type เลียนแบบ dentigerous cyst",
["Ameloblastoma","ถูก: มี solid component"],["Radicular cyst","อยู่ปลายรากฟันที่ตาย"],["Odontogenic keratocyst","ไม่มี enhancing nodule โตตามยาว ดัน cortex น้อย"],["Stafne defect","ใต้ mandibular canal ใกล้มุม ไม่ expansile"]);

// ===== 06-8 Head arteries =====
X("a","Picture ID","ภาพ: หมายเลข 8 อุดตันอย่างเดียว ผู้ป่วยจะมาด้วยอะไร?","gm519","หมายเลข 8 = labyrinthine a. (มักจาก AICA) เป็น end artery ของ inner ear",
["หูดับเฉียบพลันร่วมกับ vertigo","ถูก"],["ตามัวข้างเดียวทันที ไม่ปวด","Central retinal a."],["ชาซีกตรงข้ามอย่างเดียว","Thalamogeniculate aa."],["แขนขาอ่อนแรง 2 ข้าง locked-in","Basilar/pontine perforators"]);
X("a","Picture ID","ภาพ: aneurysm ที่จุดกำเนิดของหมายเลข 5 ทำให้เกิดอาการใดบ่อยที่สุด?","gm519","หมายเลข 5 = PCom",
["Ptosis และ pupil โต","ถูก: กด CN III"],["Bitemporal hemianopia","จาก superior hypophyseal/ophthalmic aneurysm หรือ sellar mass"],["Trigeminal neuralgia","SCA loop กด CN V"],["Hemifacial spasm","AICA/PICA loop กด CN VII"]);
X("a","Picture ID","ภาพ: หมายเลข 10 อุด ผู้ป่วยมี vertigo กลืนลำบาก Horner และชาไขว้ (หน้าข้างเดียวกัน ตัวข้างตรงข้าม) ตำแหน่ง infarct คือ?","gm519","หมายเลข 10 = PICA → Wallenberg",
["Lateral medulla","ถูก"],["Medial medulla","ASA: ลิ้นอ่อนแรง + hemiparesis"],["Lateral pons","AICA: หูดับ + facial palsy"],["Ventral pons","Basilar perforators: locked-in"]);
X("a","Picture ID","ภาพ: หมายเลข 8 ผ่านรูใดเข้ากะโหลก และเกี่ยวกับ hematoma ชนิดใด?","gm511","หมายเลข 8 = middle meningeal a.",
["Foramen spinosum, epidural","ถูก"],["Foramen ovale, subdural","Ovale เป็นทาง accessory meningeal a.; SDH จาก bridging veins"],["Foramen rotundum, epidural","เป็นทางของ V2"],["Foramen lacerum, subarachnoid","MMA ไม่ผ่าน"]);
X("a","Picture ID","ภาพ: posterior epistaxis ห้ามเลือดด้วย packing ไม่อยู่ ควร embolize หมายเลขใด?","gm511","หมายเลข 3 = sphenopalatine a. (terminal ของ maxillary a.)",
["หมายเลข 3","ถูก: sphenopalatine a."],["หมายเลข 8","Middle meningeal a."],["หมายเลข 15","Inferior alveolar a."],["หมายเลข 14","Masseteric a."]);
X("a","ECA branches","Embolize glomus tympanicum ผ่าน ascending pharyngeal a. ภาวะแทรกซ้อนใดต้องระวังที่สุดจาก anastomosis และ territory ของเส้นนี้?",0,"APA เลี้ยง CN IX-XII และต่อกับ vertebral/petrous ICA",
["Lower CN palsy และ posterior circulation stroke","ถูก"],["Facial palsy และ necrosis ของหนังศีรษะ","Posterior auricular/STA"],["Blindness จาก central retinal occlusion","เสี่ยงกับ MMA, facial, STA มากกว่า"],["Tongue necrosis และ airway obstruction จากเลือด","Lingual a."]);
X("a","Ophthalmic a.","Epistaxis จาก anterior septum ส่วนบน embolize maxillary a. แล้วยังออก เพราะรับเลือดจากเส้นใด และทำไมไม่ embolize ต่อ?",0,"Anterior ethmoidal a. มาจาก ophthalmic (ICA) → เสี่ยงตาบอด ต้อง ligate",
["Anterior ethmoidal a.: เสี่ยงตาบอด","ถูก"],["Greater palatine a.: เสี่ยง palate necrosis","มาจาก maxillary a. อุดไปแล้ว"],["Superior labial a.: เสี่ยง lip necrosis","มาจาก facial a. embolize ได้"],["Posterior ethmoidal a.: เสี่ยง facial palsy","มาจาก ophthalmic เช่นกัน แต่ความเสี่ยงคือตาบอด"]);
X("a","ICA segments","Tentorial meningioma DSA เห็นเส้นเลือดโตวิ่งตามขอบ tentorium มาจากส่วนใด?",0,"Bernasconi-Cassinari จาก meningohypophyseal trunk (C4)",
["Cavernous ICA","ถูก: MHT"],["Petrous ICA","ให้ caroticotympanic และ vidian"],["Supraclinoid ICA","ให้ PCom และ AChA"],["Distal basilar","ให้ SCA"]);
X("a","ICA segments","Hemiparesis + hemisensory loss + homonymous hemianopia จาก lesion เล็กที่ posterior limb IC ส่วนล่าง โดย cortex ปกติ เส้นใดอุด?",0,"AChA: posterior limb IC, optic tract, LGB",
["Anterior choroidal a.","ถูก"],["Lateral lenticulostriate aa.","Putamen, IC ส่วนบน ไม่มี hemianopia"],["Recurrent a. of Heubner","Caudate head, anterior limb IC"],["Thalamogeniculate aa.","VPL/VPM: pure sensory"]);
X("a","ACA","หลัง clip ACom aneurysm มี infarct ที่ caudate head และ anterior limb IC เส้นใดบาดเจ็บ?",0,"Heubner ออกใกล้ ACom ย้อนกลับขนาน A1",
["Recurrent a. of Heubner","ถูก"],["Callosomarginal a.","Paracentral lobule: ขาอ่อนแรง"],["Anterior choroidal a.","Posterior limb IC"],["Lateral lenticulostriate aa.","มาจาก M1 เลี้ยง putamen"]);
X("a","MCA","พูดคล่องแต่ไม่มีความหมาย ไม่เข้าใจคำสั่ง และเห็นภาพหายด้านบนขวา ไม่มีแขนขาอ่อนแรง ควรหา occlusion ที่ใดบน CTA?",0,"Inferior division M2 ซ้าย: Wernicke + Meyer loop",
["Left M2 inferior division","ถูก"],["Left M2 superior division","Broca + face/arm weakness"],["Left M1 proximal","มี hemiparesis และ global aphasia"],["Left P2","Hemianopia ไม่มี Wernicke aphasia"]);
X("a","Vertebrobasilar & PCA","อ่านไม่ออกแต่เขียนได้ ร่วมกับ right homonymous hemianopia lesion อยู่ที่ใด?",0,"Alexia without agraphia: left PCA + splenium",
["Left occipital lobe และ splenium","ถูก"],["Left angular gyrus และ Wernicke area","จะมี agraphia ร่วม"],["Right occipital lobe และ splenium","Hemianopia จะเป็นด้านซ้าย"],["Left thalamus และ posterior limb IC","ไม่ทำให้ alexia"]);
X("a","Vertebrobasilar & PCA","Sudden deafness + facial palsy + ataxia ข้างเดียวกัน แยก AICA infarct จาก PICA infarct ด้วยอาการใด?",0,"AICA: lateral pons + labyrinthine → หูดับ + CN VII; PICA: dysphagia/hoarseness",
["Deafness และ facial palsy","ถูก: ชี้ AICA"],["Horner syndrome","พบได้ทั้งคู่"],["Ipsilateral limb ataxia","พบได้ทั้งคู่"],["Crossed sensory loss","พบได้ทั้งคู่"]);
X("a","Variants & meningeal","Temporal bone CT ไม่เห็น foramen spinosum ข้างซ้าย และ tympanic facial canal กว้าง คือ variant ใด?",0,"Persistent stapedial a. ผ่าน stapes แทน MMA",
["Persistent stapedial a.","ถูก"],["Aberrant ICA อย่างเดียว","Foramen spinosum ปกติ carotid canal แนวตั้งหายไป"],["Persistent hypoglossal a.","Hypoglossal canal กว้าง"],["High-riding jugular bulb","เป็น vein อยู่สูงถึง hypotympanum"]);
X("a","Arch & neck","แขนซ้ายอ่อนล้าเวลาใช้งาน เวียนหัว BP สองแขนต่างกัน Doppler เห็น left vertebral ไหลย้อน lesion อยู่ที่ใด?",0,"Subclavian steal: stenosis proximal ต่อจุดออกของ vertebral",
["Left subclavian ก่อนถึงจุดออกของ vertebral","ถูก"],["Left subclavian หลังจุดออกของ vertebral","Vertebral จะไม่ไหลย้อน"],["Left vertebral ที่จุดออกจาก subclavian","Flow ลดลง แต่ไม่ไหลย้อนไปแขน"],["Left common carotid ที่จุดออกจาก arch","ไม่ทำให้ BP แขนต่างกัน"]);

// ===== 06-9 Head veins =====
X("n","Picture ID","ภาพ: หมายเลข 3 อุดตัน จะเห็น edema ที่ใดเด่นที่สุด?","gm488","หมายเลข 3 = straight sinus รับ deep veins",
["Thalami และ basal ganglia 2 ข้าง","ถูก: deep CVT"],["Parasagittal frontoparietal 2 ข้าง","SSS thrombosis"],["Temporal lobe ข้างเดียว","Transverse/vein of Labbé"],["Cerebellar hemisphere ข้างเดียว","Transverse/sigmoid หรือ petrosal vein"]);
X("n","Picture ID","ภาพ: การเก็บเลือดเพื่อแยก Cushing disease จาก ectopic ACTH ใส่สายเข้าหมายเลขใด?","gm488","หมายเลข 8 = inferior petrosal sinus (IPSS)",
["หมายเลข 8","ถูก: inferior petrosal sinus"],["หมายเลข 9","Superior petrosal sinus ระบายไป transverse-sigmoid"],["หมายเลข 4","Superior ophthalmic vein"],["หมายเลข 10","Sigmoid sinus"]);
X("n","Picture ID","ภาพ: cavernous sinus thrombosis ทำให้ CN VI เสียก่อน หมายเลขใดคือ CN VI และอยู่ติดกับอะไร?","gm571","หมายเลข 6 = CN VI อยู่ใน sinus ด้านข้าง ICA (1)",
["หมายเลข 6 ติดกับ ICA","ถูก"],["หมายเลข 3 ใน lateral wall","CN III"],["หมายเลข 5 ใน lateral wall","V1"],["หมายเลข 7 ใกล้ foramen rotundum","V2"]);
X("n","Picture ID","ภาพ: หมายเลข 1 โป่งข้างเดียว ร่วมกับตาแดงและ bruit เส้นนี้ระบายเข้าโครงสร้างใดตามปกติ?","gm570","หมายเลข 1 = superior ophthalmic vein; ใน CCF ไหลย้อนกลับ",
["Cavernous sinus","ถูก"],["Pterygoid plexus","รับจาก inferior ophthalmic vein"],["Sphenoparietal sinus","รับจาก SMCV"],["Superior petrosal sinus","เป็นทางออกของ cavernous ไม่ได้รับ SOV"]);
X("n","Dural sinuses","CECT เห็นสามเหลี่ยมขอบสว่าง ตรงกลางดำ ที่ปลายหลังของ SSS คู่กับ NECT เดิมที่เห็นสามเหลี่ยมขาว แปลว่าอะไร?",0,"Dense triangle (NECT) + empty delta (CECT) = SSS thrombosis",
["SSS thrombosis","ถูก"],["High splitting torcular","เห็นคล้าย empty delta ได้ แต่ NECT ไม่ขาว"],["Arachnoid granulation","Filling defect กลม density เท่า CSF"],["Tentorial subdural hematoma","ไม่มี filling defect ใน sinus"]);
X("n","Dural sinuses","MRV ไม่เห็น left transverse sinus ข้อใดสนับสนุนว่าเป็น hypoplasia ไม่ใช่ thrombosis?",0,"Hypoplasia: groove และ jugular foramen เล็กไปด้วย",
["Jugular foramen ซ้ายเล็กบน CT","ถูก"],["GRE เห็น blooming ตามแนว sinus","ชี้ thrombus"],["T1 สัญญาณสูงตามแนว sinus","ชี้ subacute thrombus"],["มี collateral veins จำนวนมาก","ชี้ occlusion"]);
X("n","Dural sinuses","เด็ก otomastoiditis ไข้สูง ปวดหัว sinus ใดอยู่ติดกับ mastoid และเสี่ยงอุดที่สุด?",0,"Sigmoid sinus อยู่หลัง mastoid ติดผ่าน sigmoid plate และ mastoid emissary vein",
["Sigmoid sinus","ถูก"],["Cavernous sinus","ลามจากหน้า/sphenoid sinusitis"],["Straight sinus","อยู่ midline"],["Occipital sinus","อยู่ใน falx cerebelli"]);
X("n","Cortical veins","Temporal lobe hemorrhage ไม่ตรง arterial territory หลังผ่าตัด temporal approach เส้นใดน่าจะบาดเจ็บ และระบายไปไหน?",0,"Labbé = Lower → transverse; Trolard = Top → SSS",
["Vein of Labbé → transverse sinus","ถูก"],["Vein of Trolard → SSS","ทำให้ parietal venous infarct"],["Basal vein of Rosenthal → vein of Galen","เป็น deep vein เลี้ยง medial temporal/BG"],["SMCV → sphenoparietal sinus","อยู่ตาม Sylvian fissure"]);
X("n","Cortical veins","ผู้สูงอายุ brain atrophy ล้มเบาๆ แล้วมี SDH อธิบายด้วยกลไกใด?",0,"Bridging veins ข้าม subdural space ถูกยืดเมื่อสมองฝ่อ",
["Bridging veins ถูกยืดเมื่อสมองฝ่อ","ถูก"],["MMA ฉีกจาก temporal fracture","เป็น EDH"],["Diploic veins แตกเข้า subdural","ไม่ใช่กลไกหลัก"],["Arachnoid granulations ฉีก","ทำให้ CSF รั่ว ไม่ใช่กลไกหลัก"]);
X("n","Cortical veins","Isolated cortical vein thrombosis MRV ปกติ sequence ใดไวที่สุด?",0,"Cord sign บน SWI/GRE; MRV มองไม่เห็นเพราะ cortical veins เล็กและแปรผัน",
["SWI/GRE","ถูก: เห็นเส้น blooming"],["TOF MRA","ดู artery"],["T2 FLAIR","เห็น edema แต่ไม่จำเพาะ"],["ASL perfusion","ไม่เห็น thrombus"]);
X("n","Deep veins","NECT เห็นเส้นขาวคู่บนหลังคา 3rd ventricle และ thalami สองข้างบวม เส้นขาวคืออะไร?",0,"ICV อยู่คู่ใน velum interpositum; hyperdense = deep CVT",
["Internal cerebral veins","ถูก"],["Pericallosal arteries","อยู่บน corpus callosum"],["Basal veins of Rosenthal","วนรอบ midbrain ใน ambient cistern"],["Posterior choroidal arteries","ไม่ใช่เส้นคู่เด่นแบบนี้"]);
X("n","Deep veins","ทารกแรกเกิดหัวใจวาย US เห็นโพรงมี flow หลัง 3rd ventricle โครงสร้างที่โป่งในทางตัวอ่อนวิทยาคืออะไร?",0,"VGAM: จริงๆ คือ median prosencephalic vein of Markowski โป่ง",
["Median prosencephalic vein","ถูก: precursor ของ vein of Galen"],["Internal cerebral vein","ไม่ได้ต่อโดยตรงใน VGAM แท้"],["Inferior sagittal sinus","อยู่ขอบล่าง falx"],["Precentral cerebellar vein","อยู่หน้า vermis"]);
X("n","Emissary & orbit","สิวที่ข้างจมูกอักเสบ ต่อมาตาบวม 2 ข้าง CN VI palsy ทางลามที่สั้นที่สุดคือ?",0,"Danger triangle: venous system ไม่มี valve",
["Angular vein → SOV → cavernous sinus","ถูก"],["Facial vein → IJV → sigmoid sinus","ไหลลงคอ ไม่เข้า cavernous โดยตรง"],["Mastoid emissary vein → sigmoid sinus","ทางลามจากหู"],["Pterygoid plexus → maxillary vein → EJV","ไหลออกนอกกะโหลก"]);
X("n","Neck veins","ไข้ เจ็บคอ 1 สัปดาห์ แล้วมี septic emboli ในปอด CT คอต้องหาอะไร?",0,"Lemierre syndrome: Fusobacterium",
["IJV thrombophlebitis","ถูก"],["Carotid pseudoaneurysm","Emboli จะไปสมอง ไม่ใช่ปอด"],["Retropharyngeal edema อย่างเดียว","ไม่อธิบาย septic emboli"],["Brachiocephalic artery stenosis","ไม่เกี่ยวกับการติดเชื้อ"]);
X("n","Neck veins","ก้อนสีน้ำเงินหลังแก้วหู pulsatile tinnitus CT ข้อใดชี้ dehiscent jugular bulb มากกว่า glomus jugulare?",0,"Jugular bulb: ขอบกระดูกเรียบ ต่อเนื่องกับ IJV; glomus: moth-eaten",
["Jugular foramen กว้างแต่ขอบเรียบ","ถูก: dehiscence โดยไม่มีการทำลาย"],["Jugular foramen กว้างและขอบ moth-eaten","ชี้ glomus jugulare"],["ก้อนวางบน cochlear promontory","ชี้ glomus tympanicum"],["ICA วิ่งผ่าน hypotympanum","ชี้ aberrant ICA"]);

// ===== 01-3 Chest signs =====
X("cs","Chest signs","PA CXR เห็น left hilar mass ใหญ่ แต่ยังเห็น hilar vessels ผ่านก้อนชัด และขอบก้อนหายไปเหนือ clavicle ก้อนอยู่ที่ใด?",0,"Hilum overlay = ไม่อยู่ที่ hilum; cervicothoracic: ขอบหายเหนือ clavicle = anterior",
["Anterior mediastinum","ถูก: ใช้ 2 signs ร่วมกัน"],["Posterior mediastinum","ขอบต้องยังชัดเหนือ clavicle"],["Left hilum","Hilar vessels ต้องถูกกลืน"],["Left lower lobe","ไม่ขึ้นไปถึงเหนือ clavicle"]);
X("cs","Chest signs","ขอบก้อนที่ right paratracheal ยังเห็นชัด<b>เหนือ</b> clavicle diagnosis ใดเข้ากับตำแหน่งนั้น?",0,"Cervicothoracic sign: ขอบชัดเหนือ clavicle = posterior mediastinum",
["Schwannoma","ถูก: posterior mediastinum"],["Thymoma","Anterior mediastinum"],["Mature teratoma","Anterior mediastinum"],["Hodgkin lymphoma","มัก anterior mediastinum"]);
X("cs","Chest signs","Minor fissure โค้งขึ้นด้านข้างและโป่งลงใกล้ hilum ใน CXR ผู้ป่วยสูบบุหรี่ สิ่งที่ต้องทำต่อคือ?",0,"Golden S: RUL collapse + central mass",
["CECT chest และ bronchoscopy","ถูก: หา central carcinoma"],["CXR ซ้ำหลังให้ antibiotics 6 สัปดาห์","เสียเวลา ภาพชี้ก้อนอุด bronchus"],["CTPA หา pulmonary embolism","ไม่ใช่ sign ของ PE"],["HRCT หา bronchiectasis","ไม่ตอบ central mass"]);
X("cs","Chest signs","CXR: เสี้ยวดำข้าง aortic arch ซ้าย ปอดซ้ายส่วนบนขาวจางๆ left heart border หาย lobe ใด collapse และเสี้ยวดำคืออะไร?",0,"Luftsichel: superior segment ของ LLL ที่ hyperinflated",
["LUL collapse, LLL superior segment","ถูก"],["LLL collapse, LUL ที่ overinflated","LLL collapse ให้ flat waist และเงาหลังหัวใจ"],["LUL collapse, apical pneumothorax","ไม่มี pleural line"],["Lingula collapse, RUL herniation","ไม่ใช่กลไกของ luftsichel"]);
X("cs","Chest signs","Left heart border แบนตรง และมีเงาสามเหลี่ยมหลังหัวใจ เกิดจากอะไร?",0,"Flat waist sign: หัวใจหมุนจาก LLL volume loss",
["LLL collapse","ถูก"],["LUL collapse","ให้ luftsichel, เสีย left heart border"],["Left atrial enlargement","ขอบ waist จะนูน ไม่แบน"],["Pericardial effusion","หัวใจโตทรงขวดน้ำ"]);
X("cs","Chest signs","ผู้ป่วย trauma นอนหงาย CXR เห็น left costophrenic angle ลึกและดำ BP ต่ำ ข้อใดเหมาะที่สุด?",0,"Deep sulcus = pneumothorax ในท่านอนหงาย ลมอยู่ anteromedial/basal",
["Pneumothorax: รักษาทันทีถ้าอาการเข้ากับ tension","ถูก: ไม่รอ CT"],["Hemothorax: รอ CT เพื่อประเมินปริมาณเลือด","น้ำในท่านอนทำให้ขาวจางๆ ไม่ใช่ดำ"],["Emphysema: เทียบกับ CXR เก่าก่อนรักษา","ไม่เกิดเฉียบพลันข้างเดียว"],["Diaphragm rupture: ใส่ NG tube แล้วถ่ายซ้ำ","จะเห็น bowel ในอก"]);
X("cs","Chest signs","Trauma รุนแรง ใส่ chest tube แล้วปอดไม่ขยาย และปอดที่แฟบ<b>ตกลงล่าง-ข้าง</b> คิดถึงอะไร?",0,"Fallen lung: ปอดหลุดจาก hilum; pneumothorax ปกติแฟบเข้าหา hilum",
["Main bronchus rupture","ถูก"],["Tension pneumothorax ธรรมดา","ปอดแฟบเข้าหา hilum และดีขึ้นหลังใส่ tube"],["Esophageal rupture","Pneumomediastinum + effusion ซ้าย"],["Diaphragm rupture","อวัยวะในท้องขึ้นมา"]);
X("cs","Chest signs","ผู้ป่วย neutropenia มีไข้ CT เห็น nodule ล้อมด้วย GGO ต่อมา 3 สัปดาห์ WBC ขึ้น เกิดเสี้ยวอากาศใน nodule แปลว่า?",0,"Halo ระยะแรก (เลือดออกรอบๆ) → air crescent เมื่อ neutrophil ฟื้น",
["Angioinvasive aspergillosis กำลังฟื้น","ถูก"],["Angioinvasive aspergillosis แย่ลง","Air crescent มาพร้อม WBC ฟื้น เป็นสัญญาณดี"],["Aspergilloma ในโพรงเดิม","ต้องมีโพรงอยู่ก่อน ผู้ป่วยไม่ neutropenic"],["ABPA ที่มี mucoid impaction","ให้ gloved finger ในผู้ป่วย asthma"]);
X("cs","Chest signs","GGO ตรงกลางล้อมด้วย consolidation เป็นวงใน<b>ผู้ป่วยเบาหวาน DKA</b> diagnosis ใดต้องรีบตัดออกก่อน?",0,"Reverse halo: COP พบบ่อย แต่ใน immunocompromised/DKA คิด mucormycosis",
["Pulmonary mucormycosis","ถูก"],["Cryptogenic organizing pneumonia","ภาพเหมือนกัน แต่ไม่เร่งด่วนเท่าในบริบทนี้"],["Invasive aspergillosis","มักเป็น halo ไม่ใช่ reverse halo"],["Pulmonary sarcoidosis","Reverse halo ได้แต่ไม่เข้ากับบริบท"]);
X("cs","Chest signs","CECT: ก้อนน้ำรูปเลนส์ ผนังสองชั้นหนา enhance แยกจากกัน ทำมุมป้านกับผนังอก ควรรักษาแบบใด?",0,"Split pleura = empyema → ระบาย; lung abscess กลม มุมแหลม → antibiotics",
["ระบายด้วย chest tube","ถูก"],["Antibiotics อย่างเดียว 4-6 สัปดาห์","เป็นแนวทางของ lung abscess"],["Bronchoscopy เพื่อดูดหนอง","ไม่ใช่โพรงในปอด"],["Percutaneous biopsy ผนัง","ไม่ใช่ขั้นแรก"]);
X("cs","Chest signs","Consolidation เรื้อรัง 3 เดือนไม่ตอบสนอง antibiotics CECT เห็น vessels สว่างวิ่งผ่านเนื้อที่ density ต่ำ ควรทำอะไร?",0,"CT angiogram sign: invasive mucinous adenocarcinoma, lymphoma, lipoid pneumonia",
["Biopsy หา mucinous adenocarcinoma","ถูก"],["CTPA หา pulmonary infarction","ไม่ใช่ filling defect"],["เปลี่ยน antibiotics แล้วรออีก 3 เดือน","ช้าเกินไป"],["Embolize pulmonary AVM","ไม่มี feeding artery กับ draining vein เข้าก้อน"]);
X("cs","Chest signs","HRCT expiratory เห็น 3 density ปนกันใน lobe เดียว ประวัติใดต้องถามมากที่สุด?",0,"Three-density (headcheese) → hypersensitivity pneumonitis",
["เลี้ยงนกหรือสัมผัสเชื้อรา","ถูก"],["ทำงานกับแร่ใยหินหรือซิลิกา","ให้ pleural plaque / asbestosis"],["ปวดข้อและ Raynaud","ชี้ CTD-ILD"],["สูบบุหรี่หนักมาก","ชี้ RB-ILD, LCH, emphysema"]);
X("cs","Chest signs","Subpleural mass 4 cm ติด pleura ที่หนา vessels โค้งเข้าหาก้อน มี volume loss ในคนงานเก่าโรงงาน asbestos ควรทำอย่างไร?",0,"Rounded atelectasis: comet tail + pleural thickening + volume loss ครบ → ติดตามได้",
["ติดตาม CT เพราะเข้ากับ rounded atelectasis","ถูก: ครบทุกข้อ"],["ผ่าตัด lobectomy เพราะเข้ากับ lung CA","ครบเกณฑ์ rounded atelectasis ไม่ต้องผ่าตัดก่อน"],["Drain เพราะเข้ากับ loculated empyema","เป็น solid enhance ไม่ใช่น้ำ"],["Anticoagulant เพราะเข้ากับ infarction","ไม่มี filling defect และไม่มี comet tail"]);
X("cs","Chest signs","CTPA เห็น filling defect สองแบบ แบบใดเป็น <b>acute</b> PE?",0,"Acute: central, polo mint, มุมแหลม; chronic: eccentric, มุมป้าน, web",
["อยู่กลางเส้น มี contrast ล้อมรอบ","ถูก: polo mint"],["ติดผนัง ทำมุมป้านกับผนัง","Chronic PE"],["เป็นเส้นบางขวางใน lumen","Web ของ chronic PE"],["Artery เล็กลงพร้อม recanalization","Chronic PE"]);
X("cs","Chest signs","Fibrosis ที่ lung bases ขอบบนตัดตรงบน coronal CT ไม่ลามขึ้นด้านข้าง ร่วมกับ fibrosis ที่ anterior upper lobe ควรส่งตรวจอะไร?",0,"Straight edge + anterior upper lobe → CTD-ILD มากกว่า IPF",
["Autoimmune serology","ถูก"],["Serum ACE และ calcium","ชี้ sarcoidosis"],["Precipitin ต่อ avian antigen","ชี้ HP"],["Alpha-1 antitrypsin level","ชี้ panlobular emphysema"]);

// ===== 10-1 NM overview =====
X("nm","Thyroid","ผู้ป่วย thyrotoxicosis ทำ CT chest แบบ CECT เมื่อ 10 วันก่อน แพทย์สั่ง thyroid scan ตามโน้ตควรทำอย่างไร?",0,"Contrast เว้น 6 สัปดาห์; MMI/PTU 7 วัน; อาหาร iodine สูง ≥ 2 สัปดาห์",
["เลื่อน scan ให้ครบ 6 สัปดาห์","ถูก: iodine จาก contrast กด uptake"],["ทำได้เลย เพราะพ้น 7 วันแล้ว","7 วันใช้กับ MMI/PTU"],["เลื่อนอีก 4 วันให้ครบ 2 สัปดาห์","2 สัปดาห์ใช้กับอาหาร iodine สูง"],["ทำได้เลย แต่เพิ่ม activity ของ tracer","ไม่แก้ปัญหา NIS ถูกแย่งด้วย iodine"]);
X("nm","Thyroid","Uptake ต่ำมาก background สูง ในผู้ป่วยที่เพิ่งได้ CECT 2 สัปดาห์ก่อน กับดักของการแปลผลคือ?",0,"Low uptake: thyroiditis, exogenous hormone, iodine load",
["อ่านเป็น thyroiditis ทั้งที่อาจเป็น Graves","ถูก: iodine load ทำให้ uptake ต่ำปลอม"],["อ่านเป็น Graves ทั้งที่อาจเป็น thyroiditis","Uptake ต่ำไม่ทำให้อ่านเป็น Graves"],["อ่านเป็น toxic adenoma ทั้งที่เป็น cyst","ไม่มีจุด hot"],["อ่านเป็น ectopic thyroid ทั้งที่ปกติ","ต้องเห็น uptake นอกตำแหน่ง"]);
X("nm","Thyroid","หญิงอายุ 30 ปี low TSH ปวดคอ ไข้ต่ำ หลัง URI scan แทบไม่เห็น thyroid ข้อใดเหมาะที่สุด?",0,"Subacute (de Quervain) thyroiditis: hormone รั่วจากการอักเสบ ไม่ใช่สร้างเพิ่ม",
["ให้ NSAID/beta-blocker ไม่ใช้ MMI","ถูก"],["ให้ MMI เพื่อลดการสร้าง hormone","ไม่ได้สร้างเพิ่ม จึงไม่ได้ผล"],["ให้ I-131 เพื่อทำลาย thyroid","ไม่จับ iodine จึงไม่ได้ผล"],["ผ่าตัด thyroidectomy ก่อนอาการแย่ลง","มักหายเอง"]);
X("nm","Thyroid","Thyrotoxicosis + uptake ต่ำ ไม่ปวดคอ ค่าใดช่วยแยก exogenous hormone จาก painless thyroiditis?",0,"Thyroglobulin: ต่ำใน exogenous, สูงใน thyroiditis",
["Serum thyroglobulin","ถูก"],["Serum free T4 และ T3","สูงได้ทั้งคู่"],["Serum TSH","ต่ำทั้งคู่"],["24-hr RAIU ซ้ำใน 1 สัปดาห์","ต่ำทั้งคู่"]);
X("nm","Thyroid","Thyroid scan เห็น hot nodule เดี่ยว ส่วนที่เหลือแทบไม่เห็น อธิบายส่วนที่เหลืออย่างไร?",0,"Toxic adenoma กด TSH → เนื้อปกติหยุดจับ และฟื้นได้หลังรักษา",
["ถูกกดจาก TSH ต่ำ และฟื้นกลับมาได้","ถูก"],["ถูกทำลายจากการอักเสบ และไม่ฟื้น","เป็นแนวคิดของ thyroiditis"],["ถูกแทนที่ด้วย tumor และต้อง biopsy","ไม่ใช่กลไก"],["ไม่มีมาแต่กำเนิด (hemiagenesis)","Hemiagenesis เห็น lobe เดียวปกติ TSH ปกติ"]);
X("nm","Thyroid","Tc-99m pertechnetate เห็น hot nodule แต่ I-123 ที่ 24 ชม. เห็นเป็น cold ข้อใดถูก?",0,"Discordant nodule: trap ได้แต่ organify ไม่ได้ → ต้องประเมิน malignancy",
["Trap ได้แต่ไม่ organify ต้องพิจารณา FNA","ถูก"],["เป็น toxic adenoma ไม่ต้องประเมินเพิ่ม","Toxic adenoma ต้อง hot ทั้งคู่"],["เป็นผลจาก contrast ให้ทำ scan ซ้ำ","Iodine load ลดทั้งต่อม"],["เป็น cyst เพราะ I-123 ไม่เข้าน้ำ","Cyst ต้อง cold ทั้งคู่"]);
X("nm","Thyroid","Low TSH US เห็น nodule 2 ก้อน: A hot, B cold บน scan ควร FNA ก้อนใด?",0,"Cold nodule เสี่ยง malignancy 5-15%; hot nodule < 1%",
["B โดยดู US features ร่วมด้วย","ถูก"],["A เพราะทำงานมากผิดปกติ","Hot nodule แทบไม่เป็น malignancy"],["ทั้ง A และ B เสมอ","A ไม่จำเป็น"],["ไม่ต้องทำทั้งคู่เพราะ TSH ต่ำ","B ยังต้องประเมิน"]);
X("nm","Thyroid","ผู้ป่วย low TSH ข้อใดแยก Graves disease จาก toxic multinodular goiter บน scan ได้ดีที่สุด?",0,"Graves: diffuse homogeneous, pyramidal lobe; TMNG: heterogeneous",
["Uptake สม่ำเสมอและเห็น pyramidal lobe","ถูก: ชี้ Graves"],["Thyroid โตทั้งสอง lobe เมื่อเทียบ marker","พบได้ทั้งคู่"],["24-hr RAIU สูงกว่าค่าปกติเล็กน้อย","พบได้ทั้งคู่"],["Background ต่ำกว่าผู้ป่วยทั่วไป","พบได้ทั้งคู่"]);
X("nm","Thyroid","Whole-body I-131 หลัง thyroidectomy ก่อน scan ต้องทำให้ TSH สูงเพราะอะไร?",0,"TSH กระตุ้น NIS ในเซลล์ DTC; ใช้การหยุด thyroxine หรือ rhTSH",
["กระตุ้นให้เซลล์ DTC จับ iodine","ถูก"],["กดไม่ให้เซลล์ปกติจับ iodine","TSH สูงกระตุ้นทั้งคู่"],["เพิ่มการขับ I-131 ทางไต","ไม่ใช่ผลของ TSH"],["ลด uptake ที่ต่อมน้ำลาย","ต่อมน้ำลายไม่ขึ้นกับ TSH"]);
X("nm","Thyroid","ผู้ป่วยหลังผ่าตัด DTC: thyroglobulin สูงขึ้น แต่ I-131 whole-body scan ปกติ การตรวจใดเหมาะที่สุด?",0,"TENIS: dedifferentiated tumor เสีย NIS แต่จับ FDG",
["FDG PET/CT","ถูก"],["Tc-99m sestamibi parathyroid scan","ใช้หา parathyroid adenoma"],["Tc-99m pertechnetate scan","ใช้ NIS เหมือน I-131"],["I-123 MIBG scan","ใช้กับ neuroendocrine tumor"]);
X("nm","Thyroid","ผู้ป่วย medullary thyroid carcinoma calcitonin สูงขึ้น ทำไม I-131 scan ไม่ช่วย?",0,"MTC มาจาก parafollicular C cells ไม่มี NIS",
["มาจาก C cells ซึ่งไม่จับ iodine","ถูก"],["มาจาก follicular cells ที่ถูกกด TSH","MTC ไม่ได้มาจาก follicular cells"],["I-131 ถูก calcitonin ยับยั้ง","ไม่ใช่กลไก"],["ก้อนเล็กกว่า resolution เสมอ","ไม่ใช่เหตุผลหลัก"]);
X("nm","Parathyroid","Dual-phase sestamibi: early เห็นจุดที่ขั้วล่างซ้าย delayed จุดนั้น<b>จางหายไปพร้อม thyroid</b> แต่ PTH สูง แปลผลอย่างไร?",0,"Adenoma ที่ washout เร็ว (oxyphil cell น้อย) ให้ false negative",
["ยังตัด adenoma ไม่ได้ ทำ SPECT/CT หรือ US","ถูก"],["ตัด parathyroid adenoma ออกได้เลย","False negative จาก washout เร็ว"],["เป็น parathyroid carcinoma แน่นอน","Scan แยก carcinoma ไม่ได้"],["เป็น thyroid carcinoma ที่ washout เร็ว","ไม่มีข้อมูลสนับสนุน"]);
X("nm","Parathyroid","Delayed sestamibi เห็น focal retention ใน thyroid lobe ขวา สาเหตุ false positive ที่พบบ่อยที่สุดคือ?",0,"Thyroid nodule (โดยเฉพาะ Hürthle/oncocytic) จับ sestamibi ค้างได้",
["Thyroid nodule","ถูก: เทียบกับ US หรือ pertechnetate"],["Submandibular gland","จับปกติ แต่อยู่คนละตำแหน่ง"],["Carotid artery","ไม่ค้างใน delayed phase"],["Esophageal activity","อยู่ midline/ซ้าย และเลื่อนได้"]);
X("nm","Parathyroid","Persistent hyperparathyroidism หลังผ่าตัดคอ สแกนต้องครอบคลุมบริเวณใดเสมอ?",0,"Ectopic: superior gland มักไป tracheoesophageal groove/retropharyngeal; inferior gland ไป thymus/mediastinum",
["มุม mandible ถึง mediastinum","ถูก: หา ectopic gland"],["Hyoid ถึง clavicle","ไม่เห็น mediastinum"],["Cricoid ถึง sternal notch","ไม่เห็น ectopic gland"],["Skull base ถึง thyroid cartilage","ไม่เห็น lower neck และ mediastinum"]);
X("nm","Parathyroid","Dual-tracer subtraction ได้เปรียบ dual-phase ในกรณีใดมากที่สุด?",0,"Subtraction ลบ thyroid ออก ไม่ต้องพึ่ง differential washout",
["Adenoma ที่ washout เร็วเท่า thyroid","ถูก"],["ผู้ป่วยที่เพิ่งได้ iodinated contrast","Thyroid ไม่จับ tracer จึงลบไม่ได้ดี"],["ผู้ป่วยที่ขยับตัวระหว่างถ่าย","Misregistration ทำให้แย่ลง"],["ผู้ป่วยที่ตัด thyroid ออกหมดแล้ว","ไม่มี thyroid ให้ลบ"]);

// บทเรียน Brain tumors รวมเป็นชุดเดียว
LESSONS.p1=["p1","p2","p3","p4","p5","p6"].flatMap(p=>LESSONS[p]||[]);
// White matter cases: เก็บ 15 เคสที่ต้องแยกโรคยาก (id เดิม)
const WM_DROP=[1,8,9,11,12,14];
