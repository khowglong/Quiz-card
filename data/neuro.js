// a = correct option is always the FIRST in o[]; order shuffled at runtime
// o: [text, explanation]   ap: approach note shown after answering
const DATA=[
// ===================== p1 : APPROACH FRAMEWORK =====================
{p:"p1",t:"Framework",q:"When analyzing a potential brain tumor, what is the <b>first</b> factor to establish?",
 o:[["Age of the patient","Tumor แต่ละชนิดมี age group เฉพาะ → age ตัด DDx ได้มากที่สุดตั้งแต่แรก"],
    ["Contrast enhancement pattern","สำคัญ แต่มาทีหลัง location และ tissue characteristics"],
    ["Perfusion (rCBV)","ใช้ประเมิน grade ไม่ใช่ขั้นแรกของ approach"],
    ["DWI signal","เป็นส่วนหนึ่งของ CT/MR characteristics ขั้นที่ 3"]],
 ap:"Age → Localization → CT/MR characteristics → Enhancement → Effect on surroundings → Solitary/Multiple → Pseudotumor?"},
{p:"p1",t:"Framework",q:"After age, the next step of the systematic approach is:",
 o:[["Localization: intra- vs extra-axial, which compartment, midline crossing","Localization คือขั้นที่ 2 — intra/extra-axial, compartment (sellar, CPA, pineal, 4th ventricle…), midline crossing"],
    ["Search for tumor mimics","ขั้นสุดท้ายของ approach (Pseudotumor?)"],
    ["Assess mass effect and edema","Effect on surrounding structures มาหลัง enhancement"],
    ["Solitary vs multiple","มาหลัง effect on surroundings"]],
 ap:"Localization มี 3 คำถาม: (1) Intra- vs extra-axial (2) What compartment (3) Midline crossing"},
{p:"p1",t:"Framework",q:"Which group of features belongs to the <b>CT and MR characteristics</b> step?",
 o:[["Calcification, fat, cystic component, T1/T2/DWI signal","ตาม slide approach: Calcification, Fat, Cystic + T1, T2, DWI"],
    ["Mass effect and edema","อยู่ในขั้น Effect on surrounding structures"],
    ["Intra-/extra-axial location and midline crossing","อยู่ในขั้น Localization"],
    ["Solitary vs multiple","เป็นขั้นแยกต่างหาก"]],
 ap:"CT/MR step: Ca – Fat – Cyst (CT/MR) + T1, T2, DWI signal; hyperdense on CT ด้วย"},
{p:"p1",t:"Framework",q:"Most brain tumors have which MR signal pattern?",
 o:[["Low on T1WI, high on T2WI","Tumor ส่วนใหญ่ water content สูง → T1 low / T2 high; ดังนั้น <b>T1 high หรือ T2 low = clue</b> สำคัญ"],
    ["High on T1WI, low on T2WI","เป็น exception ที่ช่วยให้ narrow DDx (เช่น melanoma met)"],
    ["High on both T1WI and T2WI","pattern ของ fat หรือ subacute (extracellular methemoglobin) blood"],
    ["Low on both T1WI and T2WI","พบใน calcification / flow void ไม่ใช่ pattern ทั่วไป"]],
 ap:"จำ rule: T1 low + T2 high = ปกติของ tumor → มองหา exception (T1 bright, T2 dark) เพื่อ narrow DDx"},
{p:"p1",t:"Framework",q:"Which of the following is listed as a <b>pseudotumor</b> (tumor mimic) to consider at the end of the approach?",
 o:[["Infarct with luxury perfusion","Mimics: abscess, MS plaque, vascular malformation, aneurysm, infarct with luxury perfusion"],
    ["Hemangioblastoma","เป็น true tumor (most common primary intra-axial infratentorial tumor in adult)"],
    ["Germinoma","เป็น germ cell tumor จริง"],
    ["Chordoma","เป็น skull base bone tumor จริง"]],
 ap:"ขั้นสุดท้ายเสมอ: Pseudotumor? — abscess, tumefactive MS, vascular malformation/DAVF, aneurysm, infarct, HSV encephalitis"},
{p:"p1",t:"Incidence",q:"In the classic distribution of CNS tumors (original article), the proportions are roughly:",
 o:[["1/3 metastases, 1/3 gliomas, 1/3 non-glial tumors","ตามบทความ; ปัจจุบัน <b>metastases outnumber primary tumors</b> แล้วและเพิ่มขึ้นตาม cancer survival"],
    ["2/3 gliomas, 1/3 metastases","ไม่ถูก"],
    ["1/2 meningiomas, 1/2 gliomas","ไม่ถูก"],
    ["90% metastases","สูงเกินจริง; ใน adult ประมาณ 50% ของ CNS lesions"]],
 ap:"Incidence pie: Glial (astrocytoma >> oligo) / Non-glial (meningioma > schwannoma > pituitary > pineal > lymphoma) / Mets (lung, breast, melanoma, renal, colon)"},
{p:"p1",t:"Incidence",q:"Glioblastoma accounts for approximately what proportion of all astrocytomas?",
 o:[["50%","GBM = most common type of astrocytoma (~50%)"],
    ["10%","ต่ำเกินไป"],
    ["25%","25% คือ gliomas ในตาราง supratentorial adult"],
    ["90%","90% คือ calcification rate ของ oligodendroglioma / craniopharyngioma"]],
 ap:"Astrocytoma = most common glioma: pilocytic (grade 1) → astrocytoma IDH-mutant grade 2–4 (old: diffuse/anaplastic astrocytoma) → glioblastoma IDH-wildtype (old: GBM multiforme, 50%)"},
{p:"p1",t:"Incidence",q:"The most common <b>non-glial</b> primary CNS tumor is:",
 o:[["Meningioma","Non-glial group ใหญ่และ heterogeneous — meningioma พบมากที่สุด"],
    ["Schwannoma","อันดับรองลงมาใน pie chart"],
    ["Pituitary adenoma","รองจาก meningioma และ schwannoma"],
    ["Primary diffuse large B-cell lymphoma of the CNS (old: primary CNS lymphoma)","ส่วนน้อยของ non-glial"]],
 ap:"Extra-axial lesion ~80% = meningioma หรือ schwannoma"},
{p:"p1",t:"Age",q:"In adults, about what percentage of all CNS (tumor) lesions are metastases?",
 o:[["About 50%","Adult: ~50% ของ CNS lesions เป็น metastases"],
    ["About 5%","ต่ำเกินไป; 5% ไม่ใช่ตัวเลขในบทความ"],
    ["About 25%","25% คือสัดส่วน gliomas ใน supratentorial adult table"],
    ["About 90%","สูงเกินไป"]],
 ap:"Adult intra-axial tumor = metastasis หรือ astrocytoma ใน 75% ของ cases"},
{p:"p1",t:"Age",q:"What proportion of brain metastases are <b>solitary</b>?",
 o:[["50%","50% of metastases are solitary → solitary mass ใน adult ยังต้องคิด met เสมอ"],
    ["5%","ไม่ถูก — solitary met พบบ่อยกว่านี้มาก"],
    ["20%","ไม่ถูก"],
    ["Almost none – metastases are nearly always multiple","ผิด — multiplicity ช่วยแต่ solitary ไม่ exclude met"]],
 ap:"Solitary ≠ primary tumor; โดยเฉพาะ posterior fossa ให้ใส่ met ใน top 3 DDx"},
{p:"p1",t:"Age",q:"An adult has a solitary intra-axial mass in the <b>posterior fossa</b>. Which tumor must be in the top 3 of the differential?",
 o:[["Metastasis","Infratentorial adult: Metastases ++++ ; ต้องอยู่ top 3 เสมอ"],
    ["Medulloblastoma","เป็น pediatric posterior fossa tumor เป็นหลัก"],
    ["Pilocytic astrocytoma","pediatric (juvenile pilocytic) เป็นหลัก"],
    ["Oligodendroglioma","supratentorial, cortical-based"]],
 ap:"Adult infratentorial: Metastases ++++ → Hemangioblastoma"},
{p:"p1",t:"Age",q:"The most common <b>primary intra-axial</b> tumor of the posterior fossa in adults is:",
 o:[["Hemangioblastoma","Uncommon tumor แต่เป็น most common primary intra-axial infratentorial tumor ใน adult"],
    ["Medulloblastoma","pediatric"],
    ["Ependymoma","พบได้ แต่ไม่ใช่คำตอบในตาราง adult"],
    ["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","supratentorial เป็นหลัก"]],
 ap:"Adult infratentorial table: Metastases ++++, Hemangioblastoma"},
{p:"p1",t:"Age",q:"Where are most pediatric brain tumors located?",
 o:[["Infratentorial","Children: most tumors อยู่ infratentorial (posterior fossa)"],
    ["Supratentorial cortex","ไม่ใช่ส่วนใหญ่"],
    ["Extra-axial convexity","pattern ของ meningioma ใน adult"],
    ["Skull base","ไม่ใช่ตำแหน่งหลัก"]],
 ap:"Peds infratentorial: pilocytic astrocytoma (old: juvenile pilocytic astrocytoma), medulloblastoma (old: PNET-MB), ependymoma, diffuse midline glioma, H3 K27-altered (old: brainstem astrocytoma) | Peds supratentorial: astrocytoma, PXA, embryonal tumor (old: PNET), DNET, ganglioglioma"},
{p:"p1",t:"Age",q:"Which tumors are characteristic under the age of 2?",
 o:[["Choroid plexus papilloma, high-grade astrocytoma (old: anaplastic astrocytoma), teratoma","Specific tumors < 2 ปี: choroid plexus papilloma, high-grade astrocytoma (old: anaplastic astrocytoma), teratoma"],
    ["Meningioma, schwannoma, pituitary adenoma","เป็น adult tumors"],
    ["Glioblastoma, metastasis, lymphoma","เป็น older adult tumors"],
    ["Hemangioblastoma, chordoma, colloid cyst","young–middle adult"]],
 ap:"Age chart: CPP/teratoma (infant) → medullo, ependymoma, craniopharyngioma (1st decade) → colloid cyst, hemangioblastoma (20–40) → meningioma, mets, GBM (older)"},
{p:"p1",t:"Age",q:"Metastases are very rare in the first decade. When they do occur, the most frequent primary is:",
 o:[["Neuroblastoma","ตามบทความ: metastases ในเด็กส่วนใหญ่มาจาก neuroblastoma"],
    ["Lung carcinoma","adult primary"],
    ["Melanoma","adult primary"],
    ["Breast carcinoma","adult primary"]],
 ap:"1st decade: medulloblastoma, astrocytoma, ependymoma, craniopharyngioma — mets rare"},
{p:"p1",t:"Effect",q:"Why do primary brain tumors often show <b>less mass effect than expected for their size</b>?",
 o:[["Infiltrative growth along brain tissue","Primary (glial) tumors infiltrate → mass effect น้อยเทียบกับขนาด"],
    ["They lack a blood-brain barrier","อธิบาย enhancement ของ extra-axial tumors ไม่ใช่ mass effect"],
    ["They are usually calcified","calcification ไม่ได้ลด mass effect"],
    ["They are always low grade","GBM ก็ infiltrative ได้"]],
 ap:"Effect on surroundings: <b>Infiltrative</b> (glioma) = little mass effect | <b>Expansive</b> (metastasis, meningioma, schwannoma) = more mass effect"},
{p:"p1",t:"Effect",q:"Which lesions typically show <b>more</b> mass effect due to expansive growth?",
 o:[["Metastases and extra-axial tumors (meningioma, schwannoma)","Expansive growth → mass effect มาก"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","infiltrative, mass effect น้อย"],
    ["Diffuse glioma with gliomatosis cerebri pattern (old: gliomatosis cerebri)","diffuse infiltrative"],
    ["Oligodendroglioma","infiltrating tumor, limited mass effect"]],
 ap:"Large tumor + minimal mass effect → คิด infiltrating glioma"},
{p:"p1",t:"Location",q:"In an adult, an <b>intra-axial</b> tumor is a metastasis or astrocytoma in about what percentage of cases?",
 o:[["75%","Adult intra-axial = metastasis หรือ astrocytoma ~75%"],
    ["25%","ต่ำเกินไป"],
    ["50%","50% คือ mets ทั้งหมดใน adult CNS lesions"],
    ["95%","สูงเกินไป"]],
 ap:"Intra-axial adult → Met / Astrocytoma | Extra-axial → Meningioma / Schwannoma (80%)"},

// ===================== p2 : LOCATION & SPREAD =====================
{p:"p2",t:"Intra vs Extra",q:"Which finding indicates an <b>INTRA-axial</b> location?",
 o:[["Gray matter on both sides of (surrounding) the lesion","ถ้า extra-axial gray matter ต้องถูก<b>ดันออกไป</b> ไม่ใช่ล้อมรอบ lesion"],
    ["CSF cleft between mass and brain","sign of extra-axial"],
    ["Displaced subarachnoid vessels","sign of extra-axial"],
    ["Broad dural base","sign of extra-axial"]],
 ap:"Signs of extra-axial: CSF cleft, displaced subarachnoid vessels, cortical gray between mass & WM, displaced/expanded subarachnoid space, broad dural base, bony reaction"},
{p:"p2",t:"Intra vs Extra",q:"Cortical gray matter located <b>between the mass and the white matter</b> indicates:",
 o:[["Extra-axial location","Mass อยู่นอกสมอง ดัน cortex เข้าไป → gray matter คั่นระหว่าง mass กับ white matter"],
    ["Intra-axial location","ถ้า intra-axial mass จะอยู่ใน white matter หรือมี gray matter ล้อมรอบ"],
    ["Cortical-based tumor","cortical-based tumor อยู่ใน gray matter เอง"],
    ["Subarachnoid seeding","ไม่เกี่ยว"]],
 ap:"Schwannoma CPA example: CSF cleft + displaced vessels + gray between lesion & WM + widened subarachnoid space"},
{p:"p2",t:"Intra vs Extra",q:"About 80% of extra-axial lesions are:",
 o:[["Meningioma or schwannoma","Extra-axial lesion ไม่ใช่ brain tumor แท้ แต่มาจาก lining/structure รอบสมอง — 80% = meningioma/schwannoma"],
    ["Metastasis or astrocytoma","คู่นี้คือ adult intra-axial (75%)"],
    ["Epidermoid or arachnoid cyst","พบได้ แต่ส่วนน้อย"],
    ["Chordoma or chondrosarcoma","skull base bone tumors"]],
 ap:"Step 2: Extra-axial? → think meningioma/schwannoma first"},
{p:"p2",t:"Intra vs Extra",q:"In the cerebellopontine angle, what percentage of extra-axial tumors are schwannomas?",
 o:[["90%","CPA region: 90% ของ extra-axial tumors = schwannoma"],
    ["50%","ต่ำเกินไป"],
    ["25%","ต่ำเกินไป"],
    ["10%","ต่ำเกินไป"]],
 ap:"CPA DDx: Schwannoma, Meningioma, Epidermoid, Arachnoid cyst, Paraganglioma, Metastasis"},
{p:"p2",t:"Intra vs Extra",q:"A dural tail with hyperostosis of adjacent bone and homogeneous enhancement is typical of:",
 o:[["Meningioma","Broad dural base + dural tail + hyperostosis + homogeneous enhancement = meningioma"],
    ["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","intra-axial, patchy/ring enhancement"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","no enhancement"],
    ["Epidermoid","no enhancement, DWI restriction"]],
 ap:"Extra-axial tumors ไม่มี BBB → most enhance homogeneously; dural tail พบใน extra-axial tumor อื่นได้แต่น้อยกว่า"},
{p:"p2",t:"Intra vs Extra",q:"Bony changes as a sign of extra-axial origin: which tumors cause <b>primary</b> bone involvement (arise from bone)?",
 o:[["Chordoma, chondrosarcoma, metastasis","Bone tumors เอง; ส่วน meningioma ทำให้เกิด bony change แบบ <b>secondary</b> (hyperostosis)"],
    ["Meningioma, schwannoma","bony change แบบ secondary (hyperostosis / canal widening)"],
    ["Oligodendroglioma, ganglioglioma","intra-axial cortical tumors"],
    ["Lymphoma, germinoma","ไม่ใช่ bone tumors"]],
 ap:"Bony reaction = extra-axial sign: primary (chordoma, chondrosarcoma, mets) vs secondary (meningioma hyperostosis)"},
{p:"p2",t:"Intra vs Extra",q:"A falcine mass, hypointense on T2 with adjacent edema, was presumed to be a meningioma. Gray matter is seen on its anteromedial and posteromedial sides. The final diagnosis was:",
 o:[["Melanoma metastasis (intra-axial)","Gray matter ล้อม lesion → intra-axial; T2 dark จาก melanin → melanoma met"],
    ["Falcine meningioma","ถ้า extra-axial gray matter ต้องถูกดันออก"],
    ["Schwannoma","ไม่เกิดที่ falx"],
    ["Epidermoid","T2 bright, DWI restriction"]],
 ap:"บางครั้งแยก intra/extra ยาก → ใช้ multiplanar imaging และดูความสัมพันธ์กับ gray matter"},
{p:"p2",t:"Local spread",q:"Astrocytomas spread along which path, making the tumor larger than seen on MR?",
 o:[["White matter tracts (not respecting lobar boundaries)","Infiltrative growth ตาม white matter tracts → tumor จริงใหญ่กว่าที่เห็นบน MR"],
    ["Subarachnoid space only","pattern ของ seeding"],
    ["Along the dura","pattern ของ meningioma"],
    ["Through the foramina of the 4th ventricle","pattern ของ ependymoma"]],
 ap:"Local spread: Astrocytoma → WM tracts | Ependymoma (4th V) → Magendie/Luschka | Oligodendroglioma → cortex"},
{p:"p2",t:"Local spread",q:"A child's 4th ventricle tumor extends into the cisterna magna/foramen magnum and to the cerebellopontine angle. Most typical tumor:",
 o:[["Ependymoma","4th ventricle ependymoma ในเด็ก: ผ่าน foramen of Magendie → cisterna magna และ foramina of Luschka → CPA ('plastic tumor')"],
    ["Pilocytic astrocytoma","cerebellar hemisphere cyst + mural nodule; ไม่ squeeze ผ่าน foramina"],
    ["Medulloblastoma","vermis/roof of 4th V, hyperdense, seeding — แต่การยื่นผ่าน foramina เป็นลักษณะ ependymoma"],
    ["Hemangioblastoma","adult tumor"]],
 ap:"Ependymoma extension: prepontine area + foramen magnum (figure in article)"},
{p:"p2",t:"Local spread",q:"Which tumor typically shows extension to the <b>cortex</b>?",
 o:[["Oligodendroglioma","Oligodendroglioma: extension to cortex + calcification = typical"],
    ["Meningioma","extra-axial, ไม่ใช่ intra-axial extension"],
    ["Lymphoma","periventricular / near midline"],
    ["Medulloblastoma","posterior fossa"]],
 ap:"Cortical-based tumors: oligodendroglioma, ganglioglioma, DNET"},
{p:"p2",t:"Seeding",q:"Which tumor is <b>NOT</b> listed among tumors showing subarachnoid seeding?",
 o:[["Meningioma","Seeding list: embryonal tumors (old: PNET — medulloblastoma, pineoblastoma), ependymoma, GBM, lymphoma, oligodendroglioma, choroid plexus papilloma"],
    ["Medulloblastoma (old: PNET-MB)","อยู่ใน list"],
    ["Choroid plexus papilloma","อยู่ใน list"],
    ["Lymphoma","อยู่ใน list"]],
 ap:"Seeding tumors → ต้อง image ทั้ง brain และ spinal cord (drop mets)"},
{p:"p2",t:"Extent",q:"A homogeneously enhancing cavernous sinus meningioma with a broad dural tail is seen in a patient with multiple cranial nerve palsies. Main lesson from this case?",
 o:[["Review all images to define the true extent (pterygopalatine fossa, orbit, middle cranial fossa)","บทบาทสำคัญของ imaging คือ <b>extent</b>; ในเคสนี้ tumor ลามไป pterygopalatine fossa, orbit และ middle cranial fossa"],
    ["Cavernous sinus meningiomas never extend beyond the sinus","ผิด"],
    ["Homogeneous enhancement excludes meningioma","ผิด — homogeneous typical"],
    ["CT is never needed","ผิด"]],
 ap:"หลังได้ diagnosis แล้ว อย่าหยุด → ประเมิน extent และ effect on surroundings"},
{p:"p2",t:"Midline",q:"Glioblastoma crosses the midline mainly via:",
 o:[["The corpus callosum white matter tracts","GBM infiltrate ผ่าน corpus callosum → 'butterfly glioma'"],
    ["The subarachnoid space","pattern ของ epidermoid"],
    ["The meninges","pattern ของ meningioma"],
    ["The ventricles","ไม่ใช่ทางหลัก"]],
 ap:"Midline crossing: GBM, radiation necrosis, meningioma, lymphoma, epidermoid, MS"},
{p:"p2",t:"Midline",q:"An <b>epidermoid</b> crosses the midline via:",
 o:[["The subarachnoid space","Epidermoid ค่อยๆ แทรกตาม subarachnoid space/cisterns ข้ามไปอีกข้าง"],
    ["The corpus callosum","GBM"],
    ["The dura/meninges","meningioma"],
    ["Hematogenous spread","ไม่ใช่"]],
 ap:"Midline-crossing list (6): GBM, radiation necrosis, meningioma, lymphoma, epidermoid, MS"},
{p:"p2",t:"Midline",q:"Which non-neoplastic process can cross the midline and mimic recurrent GBM?",
 o:[["Radiation necrosis","Radiation necrosis looks like recurrent GBM and can cross midline"],
    ["Arachnoid cyst","ไม่ใช่"],
    ["Colloid cyst","ไม่ใช่"],
    ["Cavernous malformation","ไม่ใช่"]],
 ap:"Radiation necrosis: patchy enhancement + can cross midline → DDx recurrent GBM (perfusion ช่วยแยก)"},
{p:"p2",t:"Midline",q:"Which tumor is typically located <b>near the midline</b> (periventricular/corpus callosum)?",
 o:[["Primary diffuse large B-cell lymphoma of the CNS (old: primary CNS lymphoma)","Lymphoma is usually located near the midline; homogeneous vivid enhancement"],
    ["Oligodendroglioma","cortical"],
    ["Chondrosarcoma","off-midline skull base"],
    ["Schwannoma","CPA"]],
 ap:"Midline/corpus callosum mass DDx: GBM, lymphoma, MS (tumefactive)"},
{p:"p2",t:"Multifocal",q:"Multiple brain tumors usually indicate:",
 o:[["Metastatic disease","Multiple tumors → think metastases first"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","single region"],
    ["Ganglioglioma","single"],
    ["Pilocytic astrocytoma","single"]],
 ap:"Multifocal primary: lymphoma, multicentric GBM, gliomatosis cerebri pattern | Seeding: medullo, ependymoma, GBM, oligo | Phakomatoses | Non-tumor: SVD, septic emboli/abscess, MS"},
{p:"p2",t:"Multifocal",q:"Which <b>primary</b> brain tumors can be multifocal?",
 o:[["Lymphoma, multicentric glioblastoma, diffuse glioma with gliomatosis cerebri pattern (old: gliomatosis cerebri)","ตามบทความ: primary tumors ส่วนใหญ่ single region ยกเว้น 3 ตัวนี้"],
    ["Pilocytic astrocytoma, ganglioglioma, DNET","มักเป็น solitary"],
    ["Colloid cyst, Rathke cyst, arachnoid cyst","ไม่ใช่ tumor ส่วนใหญ่ และ single"],
    ["Chordoma, chondrosarcoma, paraganglioma","skull base single lesions"]],
 ap:"Solitary vs Multiple step: multiple → mets > lymphoma/multicentric GBM/gliomatosis > phakomatosis > non-tumor"},
{p:"p2",t:"Multifocal",q:"Multiple meningiomas and a schwannoma in one patient suggest:",
 o:[["NF2-related schwannomatosis (old: neurofibromatosis type II)","NF2-SWN: meningiomas, (bilateral vestibular) schwannomas, ependymomas, choroid plexus papillomas"],
    ["Neurofibromatosis type I","optic glioma, astrocytoma"],
    ["Tuberous sclerosis","tubers, SEGA (old: giant cell astrocytoma)"],
    ["von Hippel-Lindau","hemangioblastoma"]],
 ap:"Phakomatoses: NF1 optic glioma/astro | NF2-SWN meningioma, schwannoma, ependymoma, CPP | TS tubers, SEGA, ependymoma | VHL hemangioblastoma"},
{p:"p2",t:"Multifocal",q:"Multiple hemangioblastomas suggest which syndrome?",
 o:[["von Hippel-Lindau","VHL → hemangioblastomas"],
    ["Neurofibromatosis type I","optic glioma"],
    ["NF2-related schwannomatosis (old: neurofibromatosis type II)","meningioma, schwannoma"],
    ["Tuberous sclerosis","SEGA (old: giant cell astrocytoma)"]],
 ap:"Multiple tumors + young patient → think phakomatosis"},
{p:"p2",t:"Multifocal",q:"Subependymal tubers and an intraventricular SEGA (old: giant cell astrocytoma) are features of:",
 o:[["Tuberous sclerosis","TS: subependymal tubers, intraventricular SEGA (old: giant cell astrocytoma), ependymomas"],
    ["Neurofibromatosis type I","optic glioma, astrocytoma"],
    ["von Hippel-Lindau","hemangioblastoma"],
    ["NF2-related schwannomatosis (old: neurofibromatosis type II)","meningioma, schwannoma"]],
 ap:"Phakomatosis table — จำเป็นคู่"},
{p:"p2",t:"Multifocal",q:"Optic glioma is associated with:",
 o:[["Neurofibromatosis type I","NF1: optic gliomas and astrocytomas"],
    ["NF2-related schwannomatosis (old: neurofibromatosis type II)","meningiomas, schwannomas, ependymomas"],
    ["Tuberous sclerosis","SEGA"],
    ["von Hippel-Lindau","hemangioblastoma"]],
 ap:"NF1 = glioma (optic) | NF2-SWN = MSME (multiple schwannoma, meningioma, ependymoma)"},
{p:"p2",t:"Cortical",q:"The differential diagnosis of a <b>cortical-based</b> tumor includes:",
 o:[["Oligodendroglioma, ganglioglioma, DNET","Cortical-based tumors (present with complex seizures)"],
    ["Lymphoma, GBM, metastasis","white matter / periventricular / GM-WM junction"],
    ["Meningioma, schwannoma, epidermoid","extra-axial"],
    ["Medulloblastoma, ependymoma, pilocytic astrocytoma","posterior fossa pediatric"]],
 ap:"Most intra-axial tumors = white matter; cortical tumor → Oligo / Ganglioglioma / DNET; mimics: cerebritis, HSV, infarct, post-ictal"},
{p:"p2",t:"Cortical",q:"Patients with a cortically based tumor usually present with:",
 o:[["Complex seizures","Cortical involvement → seizure (complex partial)"],
    ["Hydrocephalus","pattern ของ intraventricular / posterior fossa tumors"],
    ["Upward gaze palsy","pineal region (Parinaud)"],
    ["Hearing loss","CPA"]],
 ap:"Clinical clue + location: seizure → cortex; gaze palsy → pineal; hearing loss → CPA; visual loss → sella"},
{p:"p2",t:"Cortical",q:"Which is a <b>non-tumorous</b> mimic of a cortical-based tumor?",
 o:[["Herpes simplex encephalitis","Mimics: cerebritis, HSV encephalitis, infarction, post-ictal change"],
    ["DNET","true tumor"],
    ["Ganglioglioma","true tumor"],
    ["Oligodendroglioma","true tumor"]],
 ap:"Always ask: Pseudotumor? — especially for cortical/temporal lesions"},
{p:"p2",t:"Cortical",q:"A DNET is best described as:",
 o:[["A rare benign neoplasm, usually cortical and temporal","DNET: rare benign, cortical + temporal location, seizures"],
    ["A high-grade periventricular tumor","ผิด"],
    ["An extra-axial dural-based tumor","ผิด"],
    ["A posterior fossa tumor of infancy","ผิด"]],
 ap:"Cortical-based triad: oligodendroglioma, ganglioglioma, DNET"},

// ===================== p3 : CT / MR CHARACTERISTICS =====================
{p:"p3",t:"Fat",q:"Fat in an intracranial lesion appears as:",
 o:[["Low density on CT (≈ −100 HU), high signal on T1WI and T2WI","Fat: CT −100 HU; MR high T1 + high T2; ยืนยันด้วย fat-sat หรือ chemical shift artefact"],
    ["High density on CT, low on T1WI","pattern ของ calcification"],
    ["Low density on CT, low on T1WI","pattern ของ CSF/cyst"],
    ["High density on CT, high on T1WI","pattern ของ subacute blood"]],
 ap:"High T1 → ใช้ fat suppression แยก fat จาก subacute hematoma, melanin, slow flow"},
{p:"p3",t:"Fat",q:"When you see high signal on T1WI, which artefact indicates the presence of fat?",
 o:[["Chemical shift artefact (in the frequency-encoding direction)","Alternating bright/dark bands ที่ขอบ lesion เฉพาะ frequency-encoding direction"],
    ["Susceptibility blooming","บอก blood products / calcium"],
    ["Motion artefact in phase direction","ไม่จำเพาะ"],
    ["Flow-related enhancement","บอก slow flow"]],
 ap:"High T1 → ถามเสมอ: fat? (chemical shift / fat-sat) blood? melanin? protein? flow?"},
{p:"p3",t:"Fat",q:"Fat within an intracranial lesion is seen in:",
 o:[["Lipoma, dermoid, teratoma","Fat-containing lesions = lipoma, dermoid cyst, teratoma"],
    ["Epidermoid, arachnoid cyst, colloid cyst","ไม่มี fat"],
    ["Meningioma, schwannoma, chordoma","ไม่มี fat"],
    ["Lymphoma, germinoma, embryonal tumor (old: PNET)","hypercellular"]],
 ap:"Ruptured dermoid: fat droplets high T1 ใน subarachnoid space/ventricles + low density on CT"},
{p:"p3",t:"Density",q:"Which tumors are typically <b>hyperdense</b> on non-contrast CT?",
 o:[["Lymphoma, colloid cyst, medulloblastoma (old: PNET-MB)","Hyperdense: hypercellular (lymphoma, embryonal tumor (old: PNET)) หรือ proteinaceous (colloid cyst)"],
    ["Astrocytoma IDH-mutant grade 2 (old: low-grade astrocytoma), epidermoid, arachnoid cyst","hypodense"],
    ["Lipoma, dermoid, teratoma","fat = hypodense"],
    ["Pilocytic astrocytoma, hemangioblastoma, DNET","cystic/hypodense"]],
 ap:"Hyperdense + T2 dark = hypercellular (high N/C ratio) → lymphoma / embryonal tumor (old: PNET)"},
{p:"p3",t:"Calcification",q:"A calcified intra-axial tumor is found. Statistically, which tumor is <b>more likely</b>?",
 o:[["Astrocytoma","Oligo calcify ~90% แต่ astrocytoma (Ca ~20%) พบบ่อยกว่ามาก → calcified intra-axial tumor มีโอกาสเป็น astrocytoma มากกว่า"],
    ["Oligodendroglioma","calcify บ่อยสุด แต่ prevalence ต่ำกว่า"],
    ["Medulloblastoma","ไม่ใช่"],
    ["Lymphoma","แทบไม่ calcify (untreated)"]],
 ap:"Calcified intra-axial → 'think oligodendroglioma' แต่ต้องใส่ astrocytoma ใน DDx เสมอ (prevalence)"},
{p:"p3",t:"Calcification",q:"Which tumor pair has the highest calcification rate (~90%)?",
 o:[["Oligodendroglioma and craniopharyngioma","Intra-axial: oligo 90% | Extra-axial: craniopharyngioma 90%"],
    ["Astrocytoma and meningioma","20% และ 25%"],
    ["Ependymoma and ganglioglioma","50% และ 40%"],
    ["Choroid plexus papilloma and chordoma","25% และ (variable)"]],
 ap:"Calcification table: Astro 20%, Oligo 90%, Mets, Ependymoma 50%, CPP 25%, Ganglioglioma 40% | Meningioma 25%, Craniopharyngioma 90%, Chordoma, Chondrosarcoma"},
{p:"p3",t:"Calcification",q:"Approximately what percentage of ependymomas calcify?",
 o:[["50%","Ependymoma ~50% calcify"],
    ["90%","oligo/craniopharyngioma"],
    ["20%","astrocytoma"],
    ["40%","ganglioglioma"]],
 ap:"Posterior fossa child: calcification ช่วยชี้ไป ependymoma"},
{p:"p3",t:"Calcification",q:"What is the relationship between pineocytoma and pineal calcification?",
 o:[["Pineocytoma does not calcify itself but 'explodes' pineal gland calcifications peripherally","ต่างจาก germinoma ที่ 'engulfs' calcification (เป็นจุดสอนเปรียบเทียบที่พบบ่อย)"],
    ["Pineocytoma always has central dense calcification","ผิด"],
    ["Pineocytoma never coexists with calcification","ผิด"],
    ["Pineocytoma calcifies only after radiation","ผิด"]],
 ap:"Pineal region: ดู pattern ของ Ca + age/sex + enhancement"},
{p:"p3",t:"Calcification",q:"A calcified suprasellar mass causes obstructive hydrocephalus in a child. Most likely diagnosis:",
 o:[["Craniopharyngioma","Suprasellar + calcified (90%) + cystic + child → craniopharyngioma (จาก Rathke cleft remnant)"],
    ["Pituitary macroadenoma","ไม่ค่อย calcify, adult"],
    ["Meningioma","adult, dural base"],
    ["Germinoma","pineal/suprasellar แต่ Ca ไม่ใช่ลักษณะเด่นแบบนี้"]],
 ap:"Craniopharyngioma: slow-growing extra-axial squamous epithelial, Ca + cyst + enhancing solid/rim; peak in children + 2nd small peak older adults"},
{p:"p3",t:"Calcification",q:"Why can CT be essential even after MRI shows a sellar meningioma?",
 o:[["Dense calcification may be missed on MR but changes surgical planning","Case: booked for decompression; CT showed densely calcified tumor → resect โดยไม่เสีย vision ไม่ได้"],
    ["CT shows the dural tail better","ไม่ใช่"],
    ["CT is better for enhancement","ไม่ใช่"],
    ["MR cannot show the sella","ไม่ใช่"]],
 ap:"Calcification: CT >> MR (small Ca ของ oligo ก็เห็นบน CT แต่ไม่เห็นบน MR)"},
{p:"p3",t:"Cyst",q:"Which feature favors a true cyst over tumor necrosis?",
 o:[["Content isointense to CSF on T1, T2 and FLAIR","Tumor necrosis ไม่เคย isointense กับ CSF ทุก sequence"],
    ["Thick irregular enhancing wall","favor necrotic tumor (เช่น GBM)"],
    ["Patchy internal enhancement","tumor"],
    ["Low signal on FLAIR with surrounding edema","edema → tumor/infection"]],
 ap:"Cyst checklist: morphology, fluid-fluid level, CSF-isointense T1/T2/FLAIR, DWI (restriction → epidermoid/abscess)"},
{p:"p3",t:"Cyst",q:"Which cystic lesion is isointense to CSF on <b>all</b> sequences?",
 o:[["Arachnoid cyst","Arachnoid cyst = CSF ทุก sequence, no enhancement, no DWI restriction"],
    ["Epidermoid","FLAIR ไม่ suppress เต็มที่ + DWI restriction"],
    ["Dermoid","fat signal"],
    ["Colloid cyst","T1 bright/T2 dark ได้จาก protein/cholesterol"]],
 ap:"Cystic mimics: epidermoid, dermoid, arachnoid, neuroenteric, neuroglial cyst, enlarged Virchow-Robin spaces"},
{p:"p3",t:"Cyst",q:"Which is listed as a cystic lesion that can <b>simulate</b> a CNS tumor?",
 o:[["Enlarged Virchow-Robin perivascular spaces","Mimics: epidermoid, dermoid, arachnoid, neuroenteric, neuroglial cysts และ enlarged VR spaces"],
    ["Glioblastoma with central necrosis","เป็น tumor จริง"],
    ["Hemangioblastoma","tumor จริง (cyst + nodule)"],
    ["Pilocytic astrocytoma","tumor จริง"]],
 ap:"Cyst-like lesion → ก่อนเรียก tumor ให้เช็ค CSF isointensity + DWI"},
{p:"p3",t:"T1 bright",q:"A sellar mass in a patient with apoplexy shows high signal on T1WI. Cause of the high signal:",
 o:[["Hemorrhage (methemoglobin) in a pituitary macroadenoma","Methemoglobin → pituitary apoplexy"],
    ["Melanin","melanoma met"],
    ["Fat","lipoma/dermoid"],
    ["Cholesterol","colloid cyst"]],
 ap:"High T1 table: Methemoglobin (apoplexy, hemorrhagic tumor/met, thrombosed aneurysm) | Protein (neuroenteric, dermoid) | Fat | Cholesterol (colloid) | Melanin | Flow | Paramagnetic cations (Cu, Mn)"},
{p:"p3",t:"T1 bright",q:"A metastasis that is <b>high on T1WI and low on T2WI</b> without hemorrhage is most likely from:",
 o:[["Melanoma","Melanin → T1 bright, T2 dark"],
    ["Lung adenocarcinoma","มัก T1 low/T2 high (mucinous อาจ T2 dark)"],
    ["Renal cell carcinoma","hemorrhagic ได้ แต่ไม่ใช่ melanin effect"],
    ["Breast carcinoma","ไม่จำเพาะ"]],
 ap:"T1 bright + T2 dark → melanin (melanoma) หรือ blood"},
{p:"p3",t:"T1 bright",q:"The high T1 signal of a colloid cyst is attributed in the table to:",
 o:[["Cholesterol","High intensity on T1 table: Cholesterol → colloid cyst"],
    ["Melanin","melanoma"],
    ["Methemoglobin","hemorrhage"],
    ["Fat","lipoma/dermoid"]],
 ap:"Colloid cyst: hyperdense CT + T1 bright + T2 dark (protein) — foramen of Monro"},
{p:"p3",t:"T1 bright",q:"On post-contrast gradient-echo T1WI, a bright vessel-like signal is seen without a pre-contrast scan. Pitfall?",
 o:[["Slow flow can be bright on T1 and mimic enhancement","ถ้าทำแค่ enhanced scan: high signal ≠ enhancement เสมอ → ต้องมี pre-contrast T1"],
    ["Bright signal always means BBB breakdown","ผิด"],
    ["Gradient echo cannot show flow","ผิด"],
    ["Calcification is always bright on T1","Ca ส่วนใหญ่ dark; บาง matrix bright ได้"]],
 ap:"High T1 causes ต้องแยกจาก enhancement: blood, fat, melanin, protein, Ca (บางชนิด), slow flow"},
{p:"p3",t:"T2 dark",q:"Why are CNS lymphoma and embryonal tumor (old: PNET) dark on T2WI?",
 o:[["Hypercellularity with high nuclear-cytoplasmic ratio (low water content)","Dense hypercellular → T2 dark และ hyperdense CT"],
    ["Hemosiderin deposition","paramagnetic effect — ไม่ใช่เหตุหลัก"],
    ["Flow voids","pattern ของ hemangioblastoma/AVM"],
    ["Fat content","fat T2 bright"]],
 ap:"Low T2 table: Hypercellularity (lymphoma, meningioma, embryonal tumor (old: PNET), germinoma, GBM, oligo, mucinous adeno mets) | Ca | Blood | Protein (colloid) | Melanin | Flow void (hemangioblastoma, AVM)"},
{p:"p3",t:"T2 dark",q:"Which tumor is <b>NOT</b> in the hypercellular (T2-dark) list?",
 o:[["Pilocytic astrocytoma","Pilocytic = cystic + T2 bright; ไม่อยู่ใน hypercellular list"],
    ["Germinoma","อยู่ใน list"],
    ["Meningioma","อยู่ใน list (dense/fibrous)"],
    ["Mucinous adenocarcinoma metastasis","อยู่ใน list (GI, lung, breast, GU)"]],
 ap:"Hypercellular T2-dark: Lymphoma, Meningioma, embryonal tumor (old: PNET), Germinoma, GBM, Oligodendroglioma, Mucinous mets"},
{p:"p3",t:"T2 dark",q:"Flow voids within a tumor on T2WI suggest:",
 o:[["Hemangioblastoma (or a vascular malformation)","Flow voids = vessels → hemangioblastoma; non-tumor: vascular malformation"],
    ["Epidermoid","ไม่มี flow void"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","ไม่มี"],
    ["Colloid cyst","ไม่มี"]],
 ap:"T2 dark: ถาม 6 ข้อ — cellular? Ca? blood? protein? melanin? flow?"},
{p:"p3",t:"T2 dark",q:"Why can mucinous metastases be low on T2WI?",
 o:[["They often contain calcifications (and are hypercellular)","บทความ: mucinous mets มัก T2 low เพราะมี calcification"],
    ["They contain melanin","melanoma"],
    ["They contain fat","ไม่ใช่"],
    ["They always bleed","ไม่ใช่"]],
 ap:"Mucinous adeno mets: GI, lung, breast, GU"},
{p:"p3",t:"T2 dark",q:"Meningioma signal on T2WI is best described as:",
 o:[["Variable – mostly intermediate; high if watery, low if dense/hypercellular or calcified","Meningioma signal varies ตาม water content, cellularity และ Ca"],
    ["Always very high (CSF-like)","ผิด"],
    ["Always very low","ผิด"],
    ["Always identical to fat","ผิด"]],
 ap:"T2-dark extra-axial mass with dural tail → meningioma (fibrous/calcified)"},
{p:"p3",t:"DWI",q:"Restricted diffusion is typically seen in:",
 o:[["Abscess, epidermoid cyst, acute infarction","Abscess (viscous pus), epidermoid, acute infarct (cytotoxic edema)"],
    ["Most necrotic tumors","ส่วนใหญ่ no restriction แม้ใน necrotic/cystic part"],
    ["Arachnoid cyst","no restriction"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","no restriction"]],
 ap:"DWI bright: abscess / epidermoid / acute infarct (+ hypercellular tumor เช่น lymphoma ในความรู้ทั่วไป)"},
{p:"p3",t:"DWI",q:"Two ring-enhancing lesions: one has bright DWI in the center, the other dark central DWI. Best interpretation:",
 o:[["Bright center = abscess; dark center = necrotic metastasis (e.g., lung)","Pus viscous → restriction; tumor necrosis → no restriction"],
    ["Bright center = metastasis; dark center = abscess","กลับกัน"],
    ["Both are abscesses","ไม่ใช่"],
    ["DWI cannot separate them","DWI เป็นตัวแยกหลัก"]],
 ap:"Ring-enhancing lesion → DWI ทุกครั้ง (abscess vs met vs GBM)"},
{p:"p3",t:"DWI",q:"Restricted diffusion in a cerebral abscess is probably due to:",
 o:[["Viscosity of pus","บทความ: diffusion restricted จาก viscosity ของ pus"],
    ["Cytotoxic edema","สาเหตุใน acute infarct"],
    ["Calcification","ไม่ใช่"],
    ["Hemosiderin","ไม่ใช่"]],
 ap:"Abscess mimics metastasis → DWI + clinical"},
{p:"p3",t:"Perfusion",q:"Which statement about perfusion imaging in brain tumors is correct?",
 o:[["Perfusion reflects tumor vascularity and correlates better with grade than contrast enhancement","Perfusion ไม่ขึ้นกับ BBB breakdown แต่สะท้อน angiogenesis → correlate กับ grade ดีกว่า enhancement"],
    ["Perfusion depends entirely on BBB breakdown","ผิด — enhancement ต่างหากที่ขึ้นกับ BBB"],
    ["Perfusion cannot help with grading","ผิด"],
    ["Perfusion and enhancement are always identical","ผิด"]],
 ap:"Grade: Perfusion (rCBV) > Enhancement; ช่วยแยก recurrence vs radiation necrosis ได้"},

// ===================== p4 : ENHANCEMENT =====================
{p:"p4",t:"BBB",q:"Why do extra-axial tumors like meningioma and schwannoma enhance?",
 o:[["They are not derived from brain cells and have no blood-brain barrier","Extra-axial ไม่มี BBB → enhance (ส่วนใหญ่ homogeneous)"],
    ["They are always high grade","ไม่ใช่ — ส่วนใหญ่ benign"],
    ["They are calcified","ไม่เกี่ยว"],
    ["They have restricted diffusion","ไม่เกี่ยว"]],
 ap:"Enhancement = BBB disruption (intra-axial) หรือ no BBB (extra-axial, pituitary, pineal, choroid plexus)"},
{p:"p4",t:"BBB",q:"Which regions normally have <b>no</b> blood-brain barrier?",
 o:[["Pituitary, pineal and choroid plexus regions","→ tumors ในบริเวณนี้ enhance (เช่น germinoma homogeneous)"],
    ["Corpus callosum and internal capsule","มี BBB"],
    ["Cerebellar hemispheres","มี BBB"],
    ["Basal ganglia","มี BBB"]],
 ap:"Pineal region tumor + homogeneous enhancement = expected"},
{p:"p4",t:"BBB",q:"Which non-tumoral lesions enhance by breaking down the BBB and can simulate tumor?",
 o:[["Infection, demyelination (MS), infarction","Contrast enhancement table: non-tumoral = infection, abscess, MS, infarction"],
    ["Arachnoid cyst, epidermoid, dermoid","no enhancement"],
    ["Lipoma and chronic infarct","no enhancement"],
    ["Normal cortex","no enhancement"]],
 ap:"Enhancing lesion list: extra-axial tumors, high-grade glioma, ganglioglioma/pilocytic, lymphoma, mets, non-tumoral (infection, abscess, MS, infarct)"},
{p:"p4",t:"Grade",q:"In gliomas, enhancement usually indicates:",
 o:[["Higher grade of malignancy","Glioma: enhance → higher grade; LGG เริ่ม enhance ใน follow-up = malignant transformation"],
    ["Benign course","ผิด"],
    ["Calcification","ไม่เกี่ยว"],
    ["Extra-axial origin","ไม่เกี่ยว"]],
 ap:"Glioma follow-up: new enhancement → malignant transformation"},
{p:"p4",t:"Grade",q:"Which <b>low-grade</b> tumors enhance vividly (exceptions to the glioma rule)?",
 o:[["Ganglioglioma and pilocytic astrocytoma","Low-grade แต่ enhance vividly"],
    ["Glioblastoma IDH-wildtype and astrocytoma IDH-mutant grade 3 (old: GBM and anaplastic astrocytoma)","high grade"],
    ["Astrocytoma IDH-mutant grade 2 (old: low-grade fibrillary astrocytoma) and DNET","มัก non-enhancing"],
    ["Epidermoid and arachnoid cyst","no enhancement"]],
 ap:"Exceptions to 'enhancement = high grade': ganglioglioma, pilocytic astrocytoma"},
{p:"p4",t:"Extent",q:"In infiltrating gliomas, where can tumor cells be found?",
 o:[["Beyond the enhancing margin, beyond any MR signal change and even beyond the edema","Tumor cells blend กับ normal brain ที่ BBB ยัง intact"],
    ["Only within the enhancing rim","ผิด"],
    ["Only within the FLAIR abnormality","ผิด — เกิน edema ได้"],
    ["Only in the necrotic center","ผิด"]],
 ap:"Contrast ไม่แสดง full extent ของ infiltrating glioma"},
{p:"p4",t:"Technique",q:"Optimal timing of gadolinium for interstitial tumor enhancement:",
 o:[["Give contrast at the start; acquire enhanced T1WI at the end (≈30 min optimal)","ยิ่งรอนาน interstitial enhancement ยิ่งดี"],
    ["Acquire immediately (<30 s) after injection","ไม่ optimal สำหรับ interstitial enhancement"],
    ["Wait 24 hours","นานเกินไป"],
    ["Timing has no effect","ผิด"]],
 ap:"Protocol tip: contrast early, post-contrast T1 last"},
{p:"p4",t:"Pattern",q:"Which lesions show <b>no</b> enhancement?",
 o:[["Astrocytoma IDH-mutant grade 2 (old: low-grade astrocytoma), dermoid, epidermoid, arachnoid cyst","No enhancement list"],
    ["Meningioma, schwannoma, lymphoma","homogeneous"],
    ["GBM, oligodendroglioma, radiation necrosis","patchy"],
    ["Abscess, metastasis, MS","ring"]],
 ap:"Enhancement patterns: None / Homogeneous / Patchy / Ring"},
{p:"p4",t:"Pattern",q:"Which tumor does <b>NOT</b> typically show homogeneous enhancement?",
 o:[["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","GBM = patchy / ring (heterogeneous)"],
    ["Germinoma","homogeneous (pineal, no BBB)"],
    ["Pituitary macroadenoma","homogeneous"],
    ["Schwannoma","homogeneous"]],
 ap:"Homogeneous: mets, lymphoma, germinoma/pineal tumors, macroadenoma, pilocytic & hemangioblastoma (solid part), ganglioglioma, meningioma, schwannoma"},
{p:"p4",t:"Pattern",q:"In pilocytic astrocytoma and hemangioblastoma, homogeneous enhancement applies to:",
 o:[["Only the solid component (mural nodule)","Cyst + enhancing nodule; homogeneous เฉพาะ solid part"],
    ["The cyst wall only","ไม่ใช่"],
    ["The entire cyst content","cyst content ไม่ enhance"],
    ["Neither enhances","ผิด"]],
 ap:"Cyst + mural nodule: peds → pilocytic; adult → hemangioblastoma"},
{p:"p4",t:"Pattern",q:"<b>Patchy</b> enhancement is seen in:",
 o:[["Metastasis, oligodendroglioma, GBM, radiation necrosis","Patchy list"],
    ["Meningioma, schwannoma, macroadenoma","homogeneous"],
    ["Dermoid, epidermoid, arachnoid cyst","none"],
    ["Pilocytic astrocytoma nodule only","homogeneous solid part"]],
 ap:"Large hemispheric tumor + little mass effect + heterogeneous T2/FLAIR + patchy enhancement → GBM"},
{p:"p4",t:"Pattern",q:"Which lesion is <b>NOT</b> in the ring-enhancement list?",
 o:[["Meningioma","Ring: metastasis, GBM, abscess/infection, MS, chronic hematoma"],
    ["Abscess","in list"],
    ["Chronic hematoma","in list"],
    ["Multiple sclerosis","in list (incomplete ring)"]],
 ap:"Ring-enhancing → DWI: abscess restrict; met/GBM no; MS open ring"},
{p:"p4",t:"Leptomeningeal",q:"Leptomeningeal metastases are usually:",
 o:[["Not visible without intravenous contrast","Enhancement along brainstem, cerebellar folia, cranial nerves (เช่น CN V)"],
    ["Best seen on non-contrast T1","ผิด"],
    ["Always calcified","ผิด"],
    ["Always DWI bright","ผิด"]],
 ap:"Gadolinium เพิ่ม conspicuity: leptomeningeal mets, small meningiomas/schwannomas ใน NF2-SWN"},
{p:"p4",t:"Leptomeningeal",q:"In the NF2-SWN example, what is the value of gadolinium?",
 o:[["Improved conspicuity – meningiomas and schwannoma become easily seen","Gd → small extra-axial tumors เห็นชัด"],
    ["It differentiates fat from blood","fat-sat ต่างหาก"],
    ["It measures perfusion only","ไม่ใช่"],
    ["It shows calcification","CT ต่างหาก"]],
 ap:"Suspected NF2-SWN / mets → post-contrast เสมอ"},

// ===================== p5 : REGION DDx =====================
{p:"p5",t:"Skull base",q:"Classic location distinction at the skull base:",
 o:[["Chordoma – midline (clivus); chondrosarcoma – off-midline","Exceptions มีได้แต่ rare"],
    ["Chordoma – off-midline; chondrosarcoma – midline","กลับกัน"],
    ["Both always midline","ผิด"],
    ["Both always in the CPA","ผิด"]],
 ap:"Skull base table: chordoma, chondrosarcoma, olfactory neuroblastoma (old: esthesioneuroblastoma), lymphoma, metastases, myeloma, paraganglioma, sinonasal carcinoma"},
{p:"p5",t:"Skull base",q:"Midline tumor arising from the clivus: DDx in the article includes chordoma plus:",
 o:[["Metastasis and chondrosarcoma","Midline clivus → chordoma; DDx metastasis, chondrosarcoma"],
    ["Epidermoid and arachnoid cyst","ไม่ใช่"],
    ["Germinoma and pineocytoma","pineal"],
    ["Ganglioglioma and DNET","cortical"]],
 ap:"Off-midline skull base → chondrosarcoma; DDx metastasis, paraganglioma"},
{p:"p5",t:"Skull base",q:"Normal clivus on T1WI appears:",
 o:[["Bright, due to fatty bone marrow","→ 'Black clivus' on T1 = marrow replacement/sclerosis"],
    ["Dark, due to cortical bone","ผิด"],
    ["Isointense to CSF","ผิด"],
    ["It is invisible on MR","ผิด"]],
 ap:"Black clivus + sclerotic clivus on CT + mass anterior to clivus → nasopharyngeal carcinoma intracranial extension"},
{p:"p5",t:"Skull base",q:"Which tumor is <b>NOT</b> in the common skull base tumor table?",
 o:[["Ependymoma","ependymoma = ventricular/posterior fossa"],
    ["Olfactory neuroblastoma (old: esthesioneuroblastoma)","in table"],
    ["Myeloma","in table"],
    ["Paraganglioma","in table"]],
 ap:"Skull base tumors arise from extracranial structures (sinonasal) or skull base itself (chordoma, chondrosarcoma, fibrous dysplasia)"},
{p:"p5",t:"Sella",q:"In the sellar/parasellar region, which lesion must <b>always</b> be kept in the differential?",
 o:[["Aneurysm","Biopsy aneurysm = disaster → always consider aneurysm"],
    ["Medulloblastoma","posterior fossa"],
    ["DNET","cortical"],
    ["Ependymoma","ventricular"]],
 ap:"Sella table: pituitary adenoma, craniopharyngioma, meningioma, Rathke cyst, chiasmatic glioma, dermoid, epidermoid, germinoma, schwannoma, metastasis (+ aneurysm!)"},
{p:"p5",t:"Sella",q:"A suprasellar mass with a <b>normal pituitary gland displaced inferiorly</b>. What does this exclude?",
 o:[["Pituitary macroadenoma","ถ้าเห็น pituitary ปกติแยกต่างหาก → mass ไม่ได้มาจาก pituitary"],
    ["Craniopharyngioma","ยังเป็นไปได้ (final dx ในเคส)"],
    ["Meningioma","ยังเป็น DDx"],
    ["Astrocytoma (chiasmatic/hypothalamic)","ยังเป็น DDx"]],
 ap:"Sellar mass: first find the normal pituitary gland"},
{p:"p5",t:"Sella",q:"Suprasellar mass: calcium on NECT, a non-enhancing T1-hyperintense (cystic) part, enhancing solid parts and hydrocephalus. Diagnosis:",
 o:[["Craniopharyngioma","Ca + cyst (T1 bright protein/cholesterol) + enhancing solid + hydrocephalus = very specific"],
    ["Pituitary macroadenoma","Ca rare"],
    ["Rathke cleft cyst","no solid enhancing component"],
    ["Germinoma","ไม่ตรง pattern"]],
 ap:"Suprasellar 'Ca + cyst + solid' = craniopharyngioma"},
{p:"p5",t:"CPA",q:"Which lesion is <b>NOT</b> in the common CP-angle table?",
 o:[["Pineocytoma","pineal region"],
    ["Epidermoid","in table"],
    ["Paraganglioma","in table"],
    ["Arachnoid cyst","in table"]],
 ap:"CPA: Schwannoma (90% of extra-axial), Meningioma, Epidermoid, Arachnoid cyst, Paraganglioma, Metastasis"},
{p:"p5",t:"CPA",q:"52-year-old with right hearing loss: cystic CPA mass with enhancing septations and enhancement in the internal acoustic canal. Most likely <b>imaging</b> diagnosis?",
 o:[["Cystic schwannoma","IAC involvement → schwannoma most likely; แต่เคสนี้ pathology = <b>cystic meningioma</b> (uncommon) — จำว่า cystic CPA mass อาจเป็น meningioma"],
    ["Epidermoid","ไม่ enhance, DWI restriction"],
    ["Arachnoid cyst","no septal enhancement, CSF-like"],
    ["Paraganglioma","jugular foramen, flow voids"]],
 ap:"Cystic CPA lesion: schwannoma > meningioma (atypical cystic)"},
{p:"p5",t:"Pineal",q:"12-year-old boy with upward gaze paralysis: calcified pineal region tumor with homogeneous enhancement. Most likely:",
 o:[["Germinoma","Young boy + pineal + gaze palsy (Parinaud) + homogeneous enhancement → germinoma"],
    ["Meningioma","adult"],
    ["Pineocytoma","adult; explodes Ca"],
    ["Ruptured dermoid","fat droplets, no homogeneous solid enhancement"]],
 ap:"Pineal: Age + sex + enhancement + Ca pattern"},
{p:"p5",t:"Pineal",q:"Which lesion is <b>NOT</b> in the pineal region table?",
 o:[["Schwannoma","not listed for pineal"],
    ["Tectal glioma","in table"],
    ["Pineoblastoma (old: pineal PNET)","in table"],
    ["Arachnoid cyst","in table"]],
 ap:"Pineal: Pineocytoma, Germ cell tumors, pineoblastoma (old: pineal PNET), Tectal glioma, Meningioma, Dermoid, Arachnoid cyst"},
{p:"p5",t:"Ventricle",q:"Which tumor is <b>NOT</b> in the intraventricular tumor table?",
 o:[["Chordoma","skull base"],
    ["Central neurocytoma","in table"],
    ["Subependymoma","in table"],
    ["Colloid cyst","in table"]],
 ap:"Intraventricular: Ependymoma, Subependymoma, Choroid plexus papilloma, Central neurocytoma, Colloid cyst, Meningioma, SEGA (old: giant cell astrocytoma)"},
{p:"p5",t:"Ventricle",q:"Calcified tumor in the 3rd ventricle region (article example). Diagnosis:",
 o:[["Subependymal giant cell astrocytoma, SEGA (old: giant cell astrocytoma)","Article: tumor 3rd ventricle + calcification → SEGA (old: giant cell astrocytoma) (TS association)"],
    ["Colloid cyst","no Ca, hyperdense round"],
    ["Medulloblastoma","4th ventricle"],
    ["Schwannoma","CPA"]],
 ap:"Intraventricular calcified + TS → SEGA (old: giant cell astrocytoma) near foramen of Monro"},
{p:"p5",t:"4th ventricle",q:"In <b>children</b>, the order of frequency for 4th ventricle tumors is:",
 o:[["Astrocytoma > medulloblastoma > ependymoma > brainstem glioma (dorsal exophytic)","ตามบทความ"],
    ["Metastasis > hemangioblastoma > choroid plexus papilloma","adult order"],
    ["Ependymoma > metastasis > meningioma","ผิด"],
    ["Medulloblastoma only","ผิด"]],
 ap:"4th V peds: Astro, Medullo (old: PNET-MB), Ependymoma, Brainstem glioma | adult: Mets, Hemangioblastoma, CPP, dermoid/epidermoid"},
{p:"p5",t:"4th ventricle",q:"In <b>adults</b>, the most frequent 4th ventricle tumor is:",
 o:[["Metastasis","Adult 4th V tumors uncommon: mets > hemangioblastoma > CPP > dermoid/epidermoid"],
    ["Medulloblastoma","peds"],
    ["Pilocytic astrocytoma","peds"],
    ["Germinoma","pineal/suprasellar"]],
 ap:"Adult posterior fossa → met first"},
{p:"p5",t:"Mimic",q:"An enhancing mass-like lesion in the white matter/corpus callosum, often with an incomplete ring, in a young adult may be:",
 o:[["Tumefactive multiple sclerosis","MS can present as enhancing mass (tumefactive MS) and can cross midline"],
    ["Meningioma","extra-axial"],
    ["Chordoma","skull base"],
    ["Colloid cyst","foramen of Monro"]],
 ap:"Pseudotumor list: abscess (mimics met), tumefactive MS, aneurysm (parasellar), HSV encephalitis, dural AVF"},
{p:"p5",t:"Mimic",q:"Which mimic is shown as resembling a <b>metastasis</b> (ring enhancement in the cerebellum)?",
 o:[["Cerebellar abscess","Abscess mimics metastasis → DWI restriction ช่วยแยก"],
    ["Dural AV fistula","enhancing/congested vessels"],
    ["Herpes encephalitis","temporal cortex"],
    ["Aneurysm","parasellar"]],
 ap:"Tumor mimics figure: cerebellar abscess, MS, aneurysm, herpes encephalitis, dural AVF"},
{p:"p5",t:"Mimic",q:"A temporal lobe cortical T2/FLAIR lesion may mimic a cortical tumor. The mimic shown in the article is:",
 o:[["Herpes simplex encephalitis","HSV: temporal/limbic cortex, mimics cortical-based tumor"],
    ["Pituitary apoplexy","sellar"],
    ["Colloid cyst","3rd ventricle"],
    ["Arachnoid cyst","extra-axial CSF"]],
 ap:"Cortical lesion: Oligo/Ganglioglioma/DNET vs HSV, cerebritis, infarct, post-ictal"},

// ===================== p6 : CASES (full approach) =====================
{p:"p6",t:"Case",q:"45-year-old woman, stable complex-partial seizures for 15 years. MRI: a <b>non-enhancing, cortically based</b> tumor. Most likely diagnosis?",
 o:[["Ganglioglioma","Final dx ganglioglioma; DDx DNET, pilocytic astrocytoma"],
    ["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","จะ enhance, mass effect, ไม่ stable 15 ปี"],
    ["Metastasis","enhance, ไม่ใช่ long seizure history"],
    ["Meningioma","extra-axial, enhancing"]],
 ap:"<ol><li><b>Age</b>: adult middle-age</li><li><b>Location</b>: intra-axial, <b>cortical-based</b></li><li><b>Clinical</b>: long-standing complex seizure → slow-growing cortical tumor</li><li><b>Enhancement</b>: none (ganglioglioma enhance ได้แต่ไม่เสมอ)</li><li><b>DDx cortical</b>: oligodendroglioma, ganglioglioma, DNET (+pilocytic)</li><li><b>Mimics</b>: cerebritis, HSV, infarct, post-ictal</li></ol>"},
{p:"p6",t:"Case",q:"52-year-old woman, 1-year headache and neck pain, recent tonic-clonic seizures. CT: a large <b>calcified</b> mass extending to the <b>cortex</b> with only limited mass effect. Most likely?",
 o:[["Oligodendroglioma","Calcification + cortical extension + infiltrative (limited mass effect) = oligodendroglioma; DDx malignant astrocytoma/GBM"],
    ["Meningioma","extra-axial, expansive mass effect"],
    ["Metastasis","expansive, rarely calcified"],
    ["Epidermoid","no Ca/infiltration"]],
 ap:"<ol><li><b>Age</b>: adult</li><li><b>Location</b>: intra-axial, reaching cortex</li><li><b>CT</b>: calcification (oligo 90%)</li><li><b>Effect</b>: large but little mass effect → infiltrating</li><li><b>DDx</b>: oligodendroglioma > astrocytoma/GBM</li></ol>"},
{p:"p6",t:"Case",q:"Adult with a diffusely infiltrating intra-axial lesion of the right temporal lobe involving cortex and much of the hemisphere, <b>minimal mass effect</b>, <b>no enhancement</b>. Most likely?",
 o:[["Astrocytoma, IDH-mutant, grade 2 (old: low-grade diffuse astrocytoma)","Infiltrative + minimal mass effect + no enhancement = astrocytoma IDH-mutant grade 2 (old: LGA)"],
    ["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","would enhance (patchy/ring)"],
    ["Lymphoma","homogeneous vivid enhancement"],
    ["Metastasis","expansive, enhancing"]],
 ap:"<ol><li><b>Location</b>: intra-axial, white matter + cortex</li><li><b>Effect</b>: big lesion, little mass effect → infiltrating glioma</li><li><b>Enhancement</b>: none → low grade</li><li>Note: tumor cells extend beyond signal abnormality → complete resection ไม่ได้</li></ol>"},
{p:"p6",t:"Case",q:"Large right hemispheric tumor with limited mass effect, <b>heterogeneous</b> T2/FLAIR, <b>patchy enhancement</b> and a cystic component with ring enhancement. Diagnosis?",
 o:[["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","Infiltrative + heterogeneous + patchy/ring enhancement = GBM; 'virtually no other tumor behaves this way'"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","no enhancement"],
    ["Meningioma","extra-axial homogeneous"],
    ["Pilocytic astrocytoma","peds posterior fossa cyst + nodule"]],
 ap:"<ol><li><b>Age</b>: older adult</li><li><b>Location</b>: intra-axial hemispheric (may cross corpus callosum)</li><li><b>Signal</b>: heterogeneous T2/FLAIR</li><li><b>Enhancement</b>: patchy + ring → high grade</li><li><b>Effect</b>: limited mass effect → infiltrative</li><li>Tumor extends beyond FLAIR edema</li></ol>"},
{p:"p6",t:"Case",q:"Progressive visual loss. MRI: large mass centered on the sella with a broad dural base, extending into the sella; booked for decompression. CT then shows the tumor is <b>densely calcified</b>. Diagnosis?",
 o:[["Calcified meningioma","Broad dural base + dense Ca; CT changed plan (cannot resect while preserving vision)"],
    ["Pituitary macroadenoma","no dural base, Ca rare"],
    ["Craniopharyngioma","cystic + Ca, child/older peak — but broad dural base favors meningioma"],
    ["Germinoma","no"]],
 ap:"<ol><li><b>Location</b>: sellar/suprasellar, extra-axial (broad dural base)</li><li><b>CT</b>: dense calcification — missed on MR</li><li><b>DDx sella</b>: adenoma, craniopharyngioma, meningioma, Rathke, glioma, aneurysm…</li><li>Lesson: get CT for Ca</li></ol>"},
{p:"p6",t:"Case",q:"33-year-old woman: severe morning headache, reduced visual acuity/fields, papilledema. Suprasellar mass on CT; MRI shows the <b>normal pituitary displaced inferiorly</b>. Diagnosis?",
 o:[["Craniopharyngioma","Normal separate pituitary → not macroadenoma; dx craniopharyngioma (DDx astrocytoma, meningioma)"],
    ["Pituitary macroadenoma","excluded by normal separate gland"],
    ["Pituitary apoplexy","no"],
    ["Rathke cleft cyst","usually intrasellar, non-enhancing, small"]],
 ap:"<ol><li><b>Location</b>: suprasellar</li><li><b>Key</b>: find the normal pituitary</li><li><b>Clinical</b>: raised ICP (hydrocephalus) + visual loss</li><li><b>DDx</b>: craniopharyngioma, astrocytoma (hypothalamic/chiasmatic), meningioma; always aneurysm</li></ol>"},
{p:"p6",t:"Case",q:"58-year-old man: gradual right facial pain/numbness, recent diplopia. CT: enhancing mass anterior to the skull base and in the right cavernous sinus, <b>sclerotic clivus</b>. MRI: <b>black clivus</b> on T1, enhancement through foramen ovale. Diagnosis?",
 o:[["Nasopharyngeal carcinoma with intracranial extension","Sclerotic/black clivus + mass anterior to clivus + perineural spread via foramen ovale"],
    ["Chordoma","midline clival destruction, T2 very bright; not a nasopharyngeal mass"],
    ["Cavernous sinus meningioma","unusual spread pattern"],
    ["Pituitary macroadenoma","sellar origin"]],
 ap:"<ol><li><b>Location</b>: skull base, extracranial origin (nasopharynx) → intracranial</li><li><b>CT</b>: sclerosis of clivus</li><li><b>T1</b>: loss of fatty marrow → black clivus</li><li><b>Spread</b>: foramen ovale (V3) → cavernous sinus</li><li><b>DDx</b>: skull base met, lymphoma, chronic infection, meningioma</li></ol>"},
{p:"p6",t:"Case",q:"Patient presents with apoplexy. A sellar mass shows <b>high T1 signal</b>. Diagnosis?",
 o:[["Hemorrhagic pituitary macroadenoma","Methemoglobin → T1 bright; apoplexy"],
    ["Colloid cyst","3rd ventricle"],
    ["Lipoma","no apoplexy; fat signal"],
    ["Melanoma metastasis","not sellar apoplexy"]],
 ap:"<ol><li><b>Location</b>: sella</li><li><b>T1 bright</b>: blood vs fat vs protein vs melanin → fat-sat</li><li><b>Clinical</b>: sudden headache/visual loss = apoplexy</li></ol>"},
{p:"p6",t:"Case",q:"12-year-old boy with <b>upward gaze paralysis</b>. Pineal region tumor containing calcifications, homogeneous enhancement. Diagnosis?",
 o:[["Germinoma","Age + sex + location + homogeneous enhancement"],
    ["Pineocytoma","adult"],
    ["Meningioma","adult"],
    ["Tectal glioma","non-enhancing tectal plate"]],
 ap:"<ol><li><b>Age/sex</b>: young boy</li><li><b>Location</b>: pineal (no BBB → enhances)</li><li><b>Clinical</b>: Parinaud</li><li><b>DDx pineal</b>: pineocytoma, germ cell, pineoblastoma (old: pineal PNET), tectal glioma, meningioma, dermoid, arachnoid cyst</li></ol>"},
{p:"p6",t:"Case",q:"Child with a 4th ventricle tumor that extends to the <b>prepontine</b> area and into the <b>foramen magnum</b>. Diagnosis?",
 o:[["Ependymoma","Extension through foramina of Luschka/Magendie"],
    ["Hemangioblastoma","adult"],
    ["Meningioma","extra-axial adult"],
    ["Oligodendroglioma","supratentorial cortical"]],
 ap:"<ol><li><b>Age</b>: child → posterior fossa</li><li><b>Location</b>: 4th ventricle</li><li><b>Spread</b>: through foramina → ependymoma</li><li><b>Other clues</b>: Ca 50%; seeding → image spine</li></ol>"},
{p:"p6",t:"Case",q:"42-year-old man, mild head trauma. Incidental left temporal T2 lesion, <b>no enhancement</b>, normal DWI; slight growth on follow-up. Diagnosis?",
 o:[["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","Non-enhancing, slowly growing intra-axial lesion"],
    ["Acute infarct","DWI restriction"],
    ["Abscess","ring enhancement + DWI restriction"],
    ["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","enhancing, rapid"]],
 ap:"<ol><li><b>Location</b>: intra-axial temporal</li><li><b>Enhancement</b>: none → low grade</li><li><b>DWI</b>: normal (not infarct/abscess)</li><li><b>Follow-up</b>: growth → tumor; infiltrating cells in normal-appearing brain</li></ol>"},
{p:"p6",t:"Case",q:"Coronal T1WI shows multiple T1-hyperintense droplets in the subarachnoid space; NECT shows fat-density foci. Diagnosis?",
 o:[["Ruptured dermoid cyst","Fat: high T1 + low density CT, scattered after rupture"],
    ["Subarachnoid hemorrhage","hyperdense on CT"],
    ["Leptomeningeal metastases","enhancement, not fat"],
    ["Epidermoid","no fat, DWI restriction"]],
 ap:"<ol><li><b>CT/MR</b>: fat (−100 HU, T1 bright)</li><li>Confirm: fat-sat / chemical shift</li><li><b>Fat lesions</b>: lipoma, dermoid, teratoma</li></ol>"},
{p:"p6",t:"Case",q:"Patient with multiple homogeneously enhancing extra-axial masses: two dural-based and one along a cranial nerve. Best unifying diagnosis?",
 o:[["NF2-related schwannomatosis (old: NF2) with meningiomas and schwannoma","Multiple meningiomas + schwannoma = NF2-SWN"],
    ["Multiple metastases","usually intra-axial at GM-WM junction"],
    ["Multicentric GBM","intra-axial"],
    ["Tuberous sclerosis","tubers, SEGA"]],
 ap:"<ol><li><b>Location</b>: extra-axial (multiple)</li><li><b>Solitary/multiple</b>: multiple → phakomatosis</li><li><b>Enhancement</b>: homogeneous (no BBB)</li><li>Gd improves conspicuity</li></ol>"},
{p:"p6",t:"Case",q:"Off-midline skull base tumor (petroclival region) with chondroid features. Most likely?",
 o:[["Chondrosarcoma","Off-midline → chondrosarcoma; DDx metastasis, paraganglioma"],
    ["Chordoma","midline (clivus)"],
    ["Pituitary adenoma","sellar"],
    ["Medulloblastoma","4th ventricle"]],
 ap:"<ol><li><b>Location</b>: skull base, off-midline</li><li><b>Primary bone tumor</b> (bony change = extra-axial)</li><li><b>DDx</b>: chondrosarcoma, metastasis, paraganglioma</li></ol>"},
{p:"p6",t:"Case",q:"Ring-enhancing lesion with surrounding edema; central portion is <b>bright on DWI</b>. Most likely?",
 o:[["Cerebral abscess","Pus viscosity → restricted diffusion"],
    ["Necrotic lung metastasis","necrosis = no restriction"],
    ["Glioblastoma, IDH-wildtype (old: glioblastoma multiforme)","necrosis no restriction, thick irregular wall"],
    ["Astrocytoma, IDH-mutant, grade 2 (old: low-grade astrocytoma)","no enhancement"]],
 ap:"<ol><li><b>Enhancement</b>: ring → met, GBM, abscess, MS, hematoma</li><li><b>DWI</b>: central restriction → abscess</li><li><b>Pseudotumor?</b> yes</li></ol>"}
];

// pools: v Vascular · c CSF/CCJ · d Dementia/Demyelinating · o Orbit/CN · h Head & Neck
const DATA2=[
// ===================== v : VASCULAR & STROKE =====================
{p:"v",t:"Infarct patterns",img:"watershed",q:"DWI ของผู้ป่วยที่มี severe ICA stenosis ข้างขวา เห็นจุด restrict เรียงเป็นแถวใน centrum semiovale ขนานกับ lateral ventricle. Pattern นี้คือ:",
 o:[["Internal (deep) watershed infarct","จุดเรียงเป็นแถว (rosary / string of beads) ที่ corona radiata/centrum semiovale = รอยต่อ deep perforators กับ medullary arteries; กลไก hemodynamic"],
    ["Lacunar infarct","lacune เป็นจุดเดียว < 15 mm ที่ BG/thalamus/internal capsule/pons ไม่เรียงเป็นแถว"],
    ["Embolic territorial infarct","wedge-shaped กิน cortex ตาม territory หรือหลาย territory"],
    ["Venous infarct","ไม่ตรง arterial territory, มักมีเลือดออก, สัมพันธ์กับ sinus thrombosis"]],
 ap:"Infarct pattern: territorial (wedge, cortex) · lacunar (deep, <15 mm) · watershed (external cortical wedge / internal rosary) · venous (non-arterial, hemorrhagic) · global HIE"},
{p:"v",t:"Infarct patterns",q:"Watershed infarct ทั้ง 2 ข้างที่รอยต่อ ACA–MCA ทำให้เกิดอาการแบบไหน?",
 o:[["Man-in-a-barrel syndrome (แขนอ่อนแรง 2 ข้าง ขาปกติ)","ACA–MCA border zone คุม proximal arm ทั้ง 2 ข้าง"],
    ["Locked-in syndrome","pons (basilar)"],
    ["Parinaud syndrome","dorsal midbrain / pineal"],
    ["Wallenberg syndrome","lateral medulla (PICA/VA)"]],
 ap:"External (cortical) watershed = ACA–MCA, MCA–PCA; internal = deep WM"},
{p:"v",t:"Infarct patterns",q:"Internal watershed infarct มีกลไกหลักและต้องไล่หาอะไรต่อ?",
 o:[["Hemodynamic (hypoperfusion) → หา severe ICA stenosis/occlusion","internal border zone ไวต่อ perfusion ลดลงมากที่สุด"],
    ["Cardioembolism → echo หา thrombus","กลไกของ territorial / multi-territory infarct"],
    ["Venous thrombosis → MRV","กลไกของ venous infarct"],
    ["Vasculitis → biopsy","ไม่ใช่กลไกหลัก"]],
 ap:"เห็น watershed → CTA/MRA carotid + ประวัติ hypotension"},
{p:"v",t:"Infarct patterns",q:"Hemorrhagic infarct บริเวณ parasagittal ทั้ง 2 ข้าง ไม่ตรงกับ arterial territory ใด. คิดถึง:",
 o:[["Superior sagittal sinus thrombosis","venous infarct parasagittal 2 ข้าง → SSS; ดู empty delta sign / MRV"],
    ["Bilateral ACA embolism","ACA infarct เป็น wedge ตาม territory ไม่ใช่ hemorrhagic venous pattern"],
    ["Hypertensive hemorrhage","ตำแหน่ง deep (BG, thalamus, pons, cerebellum)"],
    ["Watershed infarct","ไม่ใช่ hemorrhagic เป็นหลัก"]],
 ap:"Venous infarct: parasagittal → SSS · bilateral thalami → deep veins/straight sinus · temporal → transverse sinus/vein of Labbé"},
{p:"v",t:"CoW variants",img:"percheron",q:"ผู้ป่วยซึม coma + vertical gaze palsy. CT: hypodensity ที่ paramedian thalamus ทั้ง 2 ข้าง (ภาพ). Vessel ที่อุดน่าจะเป็น:",
 o:[["Artery of Percheron","perforator เส้นเดียวจาก P1 เลี้ยง paramedian thalamus 2 ข้าง ± rostral midbrain"],
    ["Fetal-type PCA","ทำให้ ICA emboli ไป PCA territory (occipital) ไม่ใช่ bilateral paramedian thalami"],
    ["Persistent trigeminal artery","carotid–basilar anastomosis; ไม่ใช่ perforator ของ thalamus"],
    ["Anterior choroidal artery","เลี้ยง posterior limb internal capsule ข้างเดียว"]],
 ap:"Bilateral thalamic lesion DDx: artery of Percheron (paramedian, symmetric) vs deep venous thrombosis (thalami + BG, hemorrhage, hyperdense ICV/straight sinus) vs top of basilar"},
{p:"v",t:"CoW variants",q:"Bilateral thalamic lesion ข้อใดชี้ว่าเป็น <b>deep cerebral venous thrombosis</b> มากกว่า artery of Percheron?",
 o:[["Hyperdense internal cerebral veins/straight sinus + มีเลือดออก + ลาม basal ganglia","venous: thalami ทั้งก้อน + BG, hemorrhagic, เห็น clot ใน deep veins"],
    ["Lesion จำกัดเฉพาะ paramedian thalamus + V sign ที่ midbrain","pattern ของ Percheron"],
    ["DWI restrict ตาม PCA territory occipital","PCA infarct"],
    ["ไม่มีอาการ","ไม่ช่วยแยก"]],
 ap:"สองข้างที่ thalamus → ดู venous sinus ทุกครั้ง"},
{p:"v",t:"CoW variants",q:"Fetal-type PCA สำคัญทางคลินิกอย่างไร?",
 o:[["Emboli จาก ICA ทำให้เกิด PCA (occipital) infarct ได้","PCA ได้เลือดจาก ICA ผ่าน PCom ใหญ่, P1 เล็ก"],
    ["ทำให้ basilar อุดง่าย","ไม่เกี่ยว"],
    ["เป็นสาเหตุ Moyamoya","ไม่เกี่ยว"],
    ["เป็นภาวะผิดปกติที่ต้องผ่าตัด","เป็น normal variant"]],
 ap:"PCA variants: hypoplastic PCom (บ่อยสุด) · fetal PCA · artery of Percheron · persistent carotid–basilar anastomoses"},
{p:"v",t:"CoW variants",img:"pta",q:"MRA (ลูกศร) เห็น vessel วิ่งจาก cavernous ICA ไปต่อกับ basilar artery. คือ:",
 o:[["Persistent trigeminal artery","carotid–basilar anastomosis ที่พบบ่อยที่สุด; sagittal MRA เห็นรูป trident/tau"],
    ["Persistent hypoglossal artery","จาก cervical ICA ผ่าน hypoglossal canal ไป basilar"],
    ["Fetal-type PCA","ICA → PCA ผ่าน PCom ไม่ได้ต่อ basilar โดยตรง"],
    ["Basilar fenestration","basilar แยกเป็น 2 ช่องแล้วรวมกัน"]],
 ap:"Persistent carotid–basilar anastomoses (บนลงล่าง): trigeminal > otic > hypoglossal > proatlantal"},
{p:"v",t:"CoW variants",q:"Azygos ACA สำคัญเพราะ:",
 o:[["ACA เส้นเดียวเลี้ยงสองข้าง → อุดแล้วเกิด bilateral ACA infarct","สัมพันธ์กับ holoprosencephaly ด้วย"],
    ["ทำให้ PCA infarct","ไม่เกี่ยว"],
    ["เป็นสาเหตุ CCF","ไม่เกี่ยว"],
    ["ไม่มีความสำคัญ","มีความสำคัญเรื่อง territory"]],
 ap:"Anterior variants: A1 hypoplasia, ACom fenestration/duplication, azygos ACA"},
{p:"v",t:"Small vessel disease",q:"WMH ใน anterior temporal pole + external capsule ในผู้ป่วยอายุ 40 ปีที่มี migraine with aura และประวัติครอบครัว stroke. คิดถึง:",
 o:[["CADASIL (NOTCH3)","anterior temporal + external capsule เป็น clue สำคัญ"],
    ["Hypertensive arteriolosclerosis","ไม่ค่อยเป็นที่ temporal pole, อายุมากกว่า"],
    ["Cerebral amyloid angiopathy","ผู้สูงอายุ, lobar microbleeds/hemorrhage"],
    ["Multiple sclerosis","Dawson fingers, juxtacortical, ไม่ใช่ temporal pole pattern"]],
 ap:"SVD: sporadic (deep microbleeds) · CAA (lobar) · genetic (CADASIL temporal pole/ext capsule, CARASIL, COL4A1) · inflammatory (vasculitis, Susac)"},
{p:"v",t:"Small vessel disease",q:"Microbleeds กระจายแบบ <b>lobar/cortical</b> + cortical superficial siderosis ในผู้สูงอายุ บ่งชี้:",
 o:[["Cerebral amyloid angiopathy","Boston criteria 2.0"],
    ["Hypertensive vasculopathy","microbleeds แบบ deep (BG, thalamus, pons)"],
    ["Cavernous malformations","ก้อน popcorn มี hemosiderin rim"],
    ["Diffuse axonal injury","หลัง trauma, gray–white junction, CC, brainstem"]],
 ap:"Microbleed location: deep = HTN · lobar = CAA"},
{p:"v",t:"Vascular malformations",img:"ccm",q:"Lesion ที่ bloom มากบน SWI (ภาพ), T2 แบบ popcorn มี hemosiderin rim, angiography ปกติ. คือ:",
 o:[["Cavernous malformation (CCM)","angiographically occult, มักอยู่คู่ DVA, หลายก้อน = familial"],
    ["AVM","มี nidus + early draining vein, flow voids, angiogram เห็นชัด"],
    ["Capillary telangiectasia","enhance จางๆ brush-like ที่ pons, ไม่มี popcorn/hemosiderin rim หนา"],
    ["Hemorrhagic metastasis","มี enhancement + edema มาก, ไม่มี rim สมบูรณ์"]],
 ap:"Vascular malformations 5 ชนิด: AVM · DAVF · DVA · capillary telangiectasia · CCM"},
{p:"v",t:"Vascular malformations",img:"dva",q:"SWI เห็น veins เล็กๆ หลายเส้นรวมเข้าสู่ collector vein เส้นเดียว (ภาพ). ข้อใดถูกต้อง?",
 o:[["เป็น DVA ซึ่งระบายเลือดจากสมองปกติ → ห้ามตัด","caput medusae; normal variant; อาจมี CCM อยู่ข้างๆ"],
    ["เป็น AVM ต้อง embolize","AVM มี nidus + arterial feeder"],
    ["เป็น DAVF เสี่ยงเลือดออก","DAVF อยู่ที่ dura ไม่ใช่ caput medusae ในเนื้อสมอง"],
    ["เป็น venous sinus thrombosis","ไม่ใช่"]],
 ap:"DVA = caput medusae · normal variant · don't resect"},
{p:"v",t:"Vascular malformations",q:"ลักษณะใดของ DAVF ที่บอกว่าเสี่ยงเลือดออกสูง?",
 o:[["Cortical venous reflux","Borden/Cognard: ถ้ามี cortical venous drainage = high risk"],
    ["อยู่ที่ transverse sinus","ตำแหน่งที่พบบ่อยแต่ไม่ได้บอก risk"],
    ["มี pulsatile tinnitus","อาการทั่วไป"],
    ["ขนาด shunt เล็ก","ไม่ใช่"]],
 ap:"AVM มี nidus; DAVF ไม่มี nidus, shunt ที่ dura"},
{p:"v",t:"Vascular malformations",q:"Lesion ที่ pons enhance จางๆ แบบ brush-like, SWI ดำเล็กน้อย, ไม่มี mass effect, ไม่มี edema. คือ:",
 o:[["Capillary telangiectasia","incidental, ไม่ต้องรักษา"],
    ["Pontine glioma","มี mass effect, T2 สว่าง, pons ขยาย"],
    ["Cavernous malformation","popcorn + hemosiderin rim"],
    ["Osmotic demyelination","T2 สว่างกลาง pons รูป trident, ไม่ enhance แบบ brush"]],
 ap:"Vascular malformations: ดู flow voids / nidus / caput medusae / popcorn / brush-like"},
{p:"v",t:"Cavernous sinus",q:"Proptosis + chemosis + bruit, CTA เห็น superior ophthalmic vein โป่งและ cavernous sinus enhance ใน arterial phase. ข้อใดถูก?",
 o:[["CCF; CN VI มักเสียก่อนเพราะอยู่ใน sinus ติด ICA","CN III, IV, V1, V2 อยู่ที่ lateral dural wall"],
    ["CCF; CN III เสียก่อนเพราะอยู่ใน sinus","CN III อยู่ lateral wall"],
    ["Cavernous sinus thrombosis; SOV แฟบ","thrombosis ก็ทำ SOV โป่งได้แต่ไม่ enhance ใน arterial phase"],
    ["Thyroid eye disease","ไม่มี early sinus enhancement"]],
 ap:"Cavernous sinus: lateral wall = III, IV, V1, V2 · ใน sinus = ICA + VI"},
{p:"v",t:"Cavernous sinus",q:"CCF แบบ direct (Barrow A) ต่างจาก indirect อย่างไร?",
 o:[["Direct: ICA แตกเข้า sinus หลัง trauma, high flow, อาการเร็ว","Indirect (B–D): dural branches, low flow, ผู้สูงอายุ/หญิง"],
    ["Direct: dural branches, low flow","กลับกัน"],
    ["Direct: เกิดเองในผู้หญิงสูงอายุ","นั่นคือ indirect"],
    ["ไม่ต่างกัน","ต่างกัน"]],
 ap:"CCF: direct vs indirect (Barrow A vs B–D)"},
{p:"v",t:"Cavernous sinus",q:"Cavernous sinus mass ห่อ ICA และ<b>ทำให้ ICA แคบลง</b> + dural tail. คิดถึง:",
 o:[["Meningioma","meningioma ทำให้ ICA แคบ; PitNET ห่อแต่ไม่ค่อยทำให้แคบ"],
    ["PitNET invasion","ห่อ ICA แต่ ICA มักไม่แคบ"],
    ["Schwannoma (CN V)","ไม่ค่อยทำให้ ICA แคบ, มี cyst"],
    ["Tolosa–Hunt","inflammation เล็ก ตอบ steroid"]],
 ap:"Cavernous sinus lesions: CCF, thrombosis, meningioma, schwannoma, PitNET, aneurysm, Tolosa–Hunt, lymphoma/mets/perineural"},
{p:"v",t:"Hemorrhage",q:"Hematoma ที่ T1 สว่าง และ T2 ดำ อยู่ในระยะใด?",
 o:[["Early subacute (intracellular methemoglobin)","3–7 วัน"],
    ["Late subacute (extracellular methemoglobin)","T1 สว่าง + T2 สว่าง"],
    ["Acute (deoxyhemoglobin)","T1 iso + T2 ดำ"],
    ["Hyperacute (oxyhemoglobin)","T1 iso + T2 สว่าง"]],
 ap:"จำ: hyperacute iso/bright · acute iso/dark · early subacute bright/dark · late subacute bright/bright · chronic dark/dark rim"},
{p:"v",t:"Hemorrhage",q:"T1 สว่างเป็นเส้นตาม gyrus หลัง infarct แต่ SWI ไม่ bloom. คือ:",
 o:[["Cortical laminar necrosis","ไม่ใช่เลือด จึงไม่ bloom"],
    ["Hemorrhagic transformation","จะ bloom บน SWI"],
    ["Cortical superficial siderosis","bloom บน SWI"],
    ["Subarachnoid hemorrhage","bloom / FLAIR สว่างใน sulci"]],
 ap:"Gyriform T1 bright: เลือด (bloom) vs laminar necrosis (ไม่ bloom)"},
{p:"v",t:"Hemorrhage",q:"ICH ตำแหน่งใดเข้ากับ hypertensive hemorrhage มากที่สุด?",
 o:[["Putamen / thalamus / pons / cerebellum","deep locations"],
    ["Lobar frontal ในผู้สูงอายุ","คิด CAA"],
    ["Parasagittal 2 ข้าง","คิด venous infarct (SSS)"],
    ["Convexity sulci","คิด RCVS, CAA, PRES"]],
 ap:"ICH: deep = HTN · lobar = CAA/AVM/tumor/venous · gyral = venous/HT/CAA"},
{p:"v",t:"Lymphoma",q:"Multiple DWI-restricting lesions หลาย territory ต่างอายุ เกิดซ้ำเรื่อยๆ, LDH สูง, subacute dementia. คิดถึง:",
 o:[["Intravascular lymphoma","lymphoma cell อุด small vessel; วินิจฉัยด้วย random skin/brain biopsy"],
    ["Primary CNS lymphoma","เป็นก้อน periventricular homogeneous enhancement"],
    ["Cardioembolic stroke","ไม่มี LDH สูงและไม่เกิดต่อเนื่องแบบนี้"],
    ["CJD","DWI ที่ cortex/striatum ไม่ใช่ infarcts หลาย territory"]],
 ap:"CNS lymphoma: PCNSL (DLBCL) · immunocompromised (ring) · secondary (leptomeningeal) · intravascular · lymphomatoid granulomatosis"},
{p:"v",t:"Lymphoma",q:"ผู้ป่วย HIV มี ring-enhancing lesion. ข้อใดสนับสนุน toxoplasmosis มากกว่า lymphoma?",
 o:[["Eccentric target sign + perfusion ต่ำ","lymphoma มักอยู่ periventricular/ependymal และ perfusion/thallium uptake สูงกว่า"],
    ["อยู่ติด ependyma + subependymal spread","เข้ากับ lymphoma"],
    ["DWI restrict ใน solid part","เข้ากับ lymphoma"],
    ["ก้อนเดียวใหญ่ใน corpus callosum","เข้ากับ lymphoma"]],
 ap:"HIV ring lesion: toxo (basal ganglia, eccentric target) vs lymphoma (periventricular, high perfusion)"},
{p:"v",t:"Post-thrombectomy",q:"Dual energy CT หลัง thrombectomy: บริเวณ hyperdense ยังสว่างบน VNC (virtual non-contrast). หมายความว่า:",
 o:[["Hemorrhage","เลือดยังสว่างแม้ลบ iodine ออก"],
    ["Contrast staining","iodine map สว่าง แต่ VNC ไม่สว่าง"],
    ["Calcification artifact","ไม่ใช่คำตอบหลัก"],
    ["Normal","ไม่ปกติ"]],
 ap:"Iodine map + VNC: iodine only = staining (หาย 24–72 ชม.) · VNC bright = blood"},
{p:"v",t:"Post-thrombectomy",q:"Hemorrhagic transformation แบบ PH2 คือ:",
 o:[["Hematoma > 30% ของ infarct + mass effect ชัด","สัมพันธ์กับอาการแย่ลง"],
    ["Petechiae เล็กๆ ตามขอบ infarct","HI1"],
    ["Petechiae รวมกัน ไม่มี mass effect","HI2"],
    ["Hematoma ≤ 30% mass effect น้อย","PH1"]],
 ap:"ECASS: HI1, HI2, PH1, PH2"},

// ===================== c : CSF, HYDROCEPHALUS & CCJ =====================
{p:"c",t:"Hydrocephalus",q:"Ventricle ส่วนใดโตก่อนใน hydrocephalus และช่วยแยกจาก atrophy?",
 o:[["Temporal horns","atrophy ทำให้ temporal horn โตน้อยเมื่อเทียบ"],
    ["Fourth ventricle","โตเฉพาะเมื่ออุดหลัง 4th V หรือ communicating"],
    ["Septum pellucidum cavum","ไม่เกี่ยว"],
    ["Occipital horn","ไม่ใช่ clue หลัก"]],
 ap:"Hydrocephalus: Evans > 0.3, temporal horns, rounded 3rd ventricle recesses, periventricular edema"},
{p:"c",t:"Hydrocephalus",q:"NPH ข้อใดเป็น imaging feature ที่สำคัญ?",
 o:[["DESH + callosal angle < 90°","Sylvian fissure กว้างแต่ high-convexity sulci แคบ"],
    ["Sulci ทุกที่กว้างเท่าๆ กัน","เข้ากับ atrophy"],
    ["Temporal horn เล็ก","ไม่ใช่"],
    ["Callosal angle > 120°","พบใน atrophy/ปกติ"]],
 ap:"NPH triad: gait + dementia + incontinence"},
{p:"c",t:"Hydrocephalus",q:"Lateral + 3rd ventricles โต แต่ 4th ventricle ปกติ. จุดอุดอยู่ที่:",
 o:[["Cerebral aqueduct","obstructive hydrocephalus: ventricle ก่อนจุดอุดโต"],
    ["Foramen of Monro","จะโตแค่ lateral ventricle"],
    ["Foramina of Luschka/Magendie","4th ventricle จะโตด้วย"],
    ["Arachnoid granulations","communicating → ทุก ventricle โต"]],
 ap:"Obstructive: หาจุดที่ ventricle เปลี่ยนจากโต → ปกติ"},
{p:"c",t:"ICP",img:"sih",q:"ผู้ป่วยปวดหัวเวลาลุกนั่ง ดีขึ้นเมื่อนอน. MRI sagittal T1+C (ภาพ). Diagnosis?",
 o:[["Spontaneous intracranial hypotension","SEEPS: subdural fluid, pachymeningeal enhancement, venous engorgement, pituitary hyperemia, sagging brain"],
    ["Chiari I malformation","ไม่มี pachymeningeal enhancement / venous engorgement — ต้องแยกก่อนเรียก Chiari"],
    ["Idiopathic intracranial hypertension","ปวดหัว + papilledema, empty sella, globe flattening"],
    ["Leptomeningeal carcinomatosis","enhancement ตาม sulci/pial ไม่ใช่ smooth pachymeningeal"]],
 ap:"Low ICP = SEEPS (หา spinal CSF leak) · High ICP = empty sella, globe flattening, TS stenosis"},
{p:"c",t:"ICP",q:"ข้อใด<b>ไม่ใช่</b> sign ของ idiopathic intracranial hypertension?",
 o:[["Diffuse smooth pachymeningeal enhancement","เป็น sign ของ intracranial hypotension"],
    ["Partially empty sella","IIH sign"],
    ["Posterior globe flattening","IIH sign"],
    ["Bilateral transverse sinus stenosis","IIH sign"]],
 ap:"IIH: empty sella, flat globe, optic sheath กว้าง, tortuous ON, TS stenosis, meningocele"},
{p:"c",t:"CSF leak",q:"Spontaneous CSF rhinorrhea จาก lateral recess ของ sphenoid sinus เกี่ยวกับ structure ใด?",
 o:[["Sternberg canal (lateral craniopharyngeal canal)","มักร่วมกับ IIH"],
    ["Cribriform plate","ตำแหน่งรั่วบ่อยแต่ไม่ใช่ sphenoid lateral recess"],
    ["Tegmen tympani","CSF otorrhea"],
    ["Dorello canal","CN VI"]],
 ap:"CSF leak: rhinorrhea (cribriform, ethmoid roof, sphenoid lateral recess) · otorrhea (tegmen) · spinal (SIH); ยืนยันด้วย β2-transferrin"},
{p:"c",t:"Extra-axial fluid",img:"edh",q:"CT หลัง trauma (ภาพ): collection รูป biconvex. ข้อใดถูก?",
 o:[["EDH: ไม่ข้าม suture, มักมาจาก MMA + skull fracture","biconvex (lens); swirl sign = active bleed"],
    ["SDH: ข้าม suture แต่ไม่ข้าม falx","รูป crescent"],
    ["Subdural hygroma","CSF density, crescent"],
    ["Subdural empyema","DWI restrict, rim enhance, หลัง sinusitis"]],
 ap:"EDH lens ไม่ข้าม suture · SDH crescent ข้าม suture ไม่ข้าม falx/tentorium"},
{p:"c",t:"Extra-axial fluid",q:"Fluid density รอบสมองผู้สูงอายุ เห็น cortical veins วิ่งผ่าน fluid. หมายความว่า:",
 o:[["Fluid อยู่ใน subarachnoid space (atrophy) ไม่ใช่ subdural","cortical vein sign"],
    ["Subdural hygroma","veins จะถูกดันเข้าไปติดผิวสมอง"],
    ["Chronic SDH","veins ถูกดัน ไม่วิ่งผ่าน"],
    ["EDH","ไม่ใช่"]],
 ap:"Hygroma vs atrophy: cortical vein sign"},
{p:"c",t:"Extra-axial fluid",q:"Crescentic collection หลัง sinusitis มี DWI restrict + rim enhancement. คือ:",
 o:[["Subdural empyema → emergency","pus restrict"],
    ["Chronic SDH","ไม่ restrict แบบนี้"],
    ["Subdural hygroma","CSF signal"],
    ["Pachymeningitis จาก SIH","smooth enhancement ไม่มี collection restrict"]],
 ap:"Extra-axial: EDH, SDH, hygroma, empyema, SAH, BESS"},
{p:"c",t:"Cystic lesions",q:"ข้อใดช่วยแยก lacune จาก perivascular space ได้ดีที่สุด?",
 o:[["Lacune มี FLAIR hyperintense rim (gliosis) และมักใหญ่กว่า 3 mm","PVS = CSF ทุก sequence ไม่มี rim"],
    ["PVS restrict DWI","ไม่ restrict"],
    ["Lacune enhance","ไม่ enhance"],
    ["PVS อยู่แต่ cortex","อยู่ BG ส่วนล่าง, centrum semiovale, midbrain"]],
 ap:"CSF-like lesions: PVS, lacune, arachnoid, epidermoid (DWI), neuroglial, porencephalic, NCC (scolex)"},
{p:"c",t:"Cystic lesions",q:"Cyst ในสมองมีจุดเล็กๆ ข้างใน (scolex). Diagnosis?",
 o:[["Neurocysticercosis","vesicular → colloidal (enhance + edema) → calcified"],
    ["Epidermoid","DWI restrict, ไม่มี scolex"],
    ["Arachnoid cyst","extra-axial, ไม่มีจุดข้างใน"],
    ["Hydatid cyst","cyst ใหญ่ มี daughter cysts"]],
 ap:"Scolex = NCC"},
{p:"c",t:"Chiari",img:"chiari1",q:"Sagittal T2 (ภาพ): cerebellar tonsils ต่ำกว่า foramen magnum ~7–8 mm, รูป peg-like, ไม่มี myelomeningocele. Diagnosis?",
 o:[["Chiari I malformation","≥ 5 mm ต่ำกว่า McRae line; ต้องดู syrinx"],
    ["Chiari II","มี myelomeningocele, tectal beaking, vermis ลงด้วย"],
    ["Intracranial hypotension","มี SEEPS ร่วม"],
    ["Chiari 0","ไม่มี tonsillar herniation"]],
 ap:"Chiari spectrum: 0 (syrinx, no herniation) · I (tonsils ≥5 mm) · 1.5 (+ brainstem/obex) · II (+ vermis, MMC) · III (+ encephalocele)"},
{p:"c",t:"Chiari",img:"chiari2",q:"ทารกแรกเกิด: posterior fossa เล็ก, hindbrain เลื่อนลง, hydrocephalus และมี lumbosacral myelomeningocele (ภาพ). Diagnosis?",
 o:[["Chiari II malformation","myelomeningocele เกือบทุกราย + tectal beaking"],
    ["Chiari I","ไม่มี myelomeningocele"],
    ["Chiari III","มี occipital/high cervical encephalocele"],
    ["Dandy–Walker","posterior fossa ใหญ่, vermis hypoplasia, 4th V cystic"]],
 ap:"Chiari II: MMC, small PF, tectal beaking, callosal dysgenesis, hydrocephalus"},
{p:"c",t:"Chiari",q:"Tonsillar descent + pachymeningeal enhancement + venous sinus engorgement. ควรเรียกว่า:",
 o:[["Acquired tonsillar descent จาก intracranial hypotension","อย่าเรียก Chiari I — รักษาที่ CSF leak"],
    ["Chiari I","ไม่มี SEEPS"],
    ["Chiari 1.5","ไม่ใช่"],
    ["Normal variant","ไม่ใช่"]],
 ap:"pseudo-Chiari: SIH, mass, LP shunt"},
{p:"c",t:"CCJ",q:"Basilar invagination กับ basilar impression ต่างกันอย่างไร?",
 o:[["Invagination = congenital (C1 assimilation, Klippel–Feil); impression = acquired จากกระดูกนิ่ม (Paget, RA, OI)","ทั้งสองทำให้ dens ยื่นเข้า foramen magnum"],
    ["Invagination = acquired; impression = congenital","กลับกัน"],
    ["ทั้งสองคือ platybasia","platybasia คือ skull base แบนลง"],
    ["Impression พบเฉพาะในเด็ก","ไม่ใช่"]],
 ap:"CCJ: invagination, impression, platybasia, C1 assimilation, os odontoideum, AAI, cranial settling"},
{p:"c",t:"CCJ",q:"Chamberlain line: dens tip อยู่เหนือเส้นเกินเท่าไรถือว่าผิดปกติ?",
 o:[["> 5 mm (ปกติไม่เกิน 3 mm)","Chamberlain = posterior hard palate → opisthion"],
    ["> 4.5 mm","McGregor line"],
    ["อยู่เหนือเส้นเลย","McRae line"],
    ["> 10 mm","ไม่ใช่"]],
 ap:"McRae (basion–opisthion) dens ต้องอยู่ใต้ · Chamberlain ≤ 3 mm (>5 ผิดปกติ) · McGregor ≤ 4.5 mm"},
{p:"c",t:"CCJ",q:"Atlanto-dental interval (ADI) ในผู้ใหญ่ เกินเท่าไรบ่งชี้ atlantoaxial instability?",
 o:[["> 3 mm","เด็ก > 5 mm"],
    ["> 1 mm","น้อยไป"],
    ["> 7 mm","มากไป"],
    ["> 5 mm","ค่าของเด็ก"]],
 ap:"AAI: RA, Down syndrome, trauma, os odontoideum"},

// ===================== d : DEMENTIA & DEMYELINATING =====================
{p:"d",t:"Dementia",img:"cjd",q:"Rapidly progressive dementia + myoclonus. DWI (ภาพ) สว่างที่ caudate/putamen และ cortex. Diagnosis?",
 o:[["Creutzfeldt–Jakob disease","cortical ribboning + striatum; vCJD = pulvinar sign"],
    ["Hypoxic-ischemic injury","มีประวัติ arrest, มักลาม BG + cortex แบบ symmetric"],
    ["Herpes encephalitis","medial temporal/insula, spare BG"],
    ["Hypoglycemia","ประวัติน้ำตาลต่ำ; cortex, hippocampus, internal capsule"]],
 ap:"Dementia patterns: AD (MTA) · FTD (frontal/ant temporal) · DLB (MT spared) · VaD · PSP · MSA · CJD (DWI) · NPH"},
{p:"d",t:"Dementia",img:"psp",q:"Parkinsonism + vertical gaze palsy + ล้มบ่อย. Sagittal T2 (ภาพ). Sign และโรคคือ:",
 o:[["Hummingbird sign → PSP","midbrain tegmentum ฝ่อ, pons ปกติ; midbrain/pons ratio ต่ำ"],
    ["Hot cross bun sign → MSA-C","pons ฝ่อ + T2 cross ใน pons"],
    ["Hockey stick sign → vCJD","DWI ที่ pulvinar + dorsomedial thalamus"],
    ["Knife-blade gyri → FTD","frontal/temporal atrophy"]],
 ap:"PSP = midbrain · MSA-C = pons + cerebellum"},
{p:"d",t:"Dementia",img:"msa",q:"Ataxia + autonomic failure. Axial T2 ที่ pons (ภาพ). Sign และโรคคือ:",
 o:[["Hot cross bun sign → MSA-C","degeneration ของ transverse pontocerebellar fibers + median raphe"],
    ["Hummingbird sign → PSP","sagittal midbrain"],
    ["Trident sign → osmotic demyelination","central pons ไม่ใช่ cross"],
    ["Wallerian degeneration","ข้างเดียวตาม corticospinal tract"]],
 ap:"Hot cross bun ไม่ pathognomonic (SCA ก็มีได้)"},
{p:"d",t:"Dementia",q:"Alzheimer disease มี atrophy pattern เด่นที่:",
 o:[["Medial temporal lobe (hippocampus) + precuneus/posterior cingulate","ให้คะแนนด้วย MTA score"],
    ["Frontal + anterior temporal ไม่สมมาตร","FTD"],
    ["Midbrain","PSP"],
    ["Pons + cerebellum","MSA-C"]],
 ap:"MTA (Scheltens 0–4) บน coronal T1"},
{p:"d",t:"Dementia",q:"Dementia + visual hallucination + parkinsonism. MRI: medial temporal ค่อนข้างปกติ. คิดถึง:",
 o:[["Dementia with Lewy bodies","MT relatively preserved ต่างจาก AD"],
    ["Alzheimer disease","MT atrophy มาก"],
    ["FTD","frontal/temporal atrophy"],
    ["CJD","DWI ผิดปกติ"]],
 ap:"DLB: MT spared"},
{p:"d",t:"Demyelinating",img:"ms",q:"Sagittal FLAIR (ภาพ) เห็น lesion รูปไข่ตั้งฉากกับ lateral ventricle. Sign และโรค:",
 o:[["Dawson fingers → multiple sclerosis","perivenular inflammation ตาม medullary veins"],
    ["Small vessel disease","WMH ไม่ตั้งฉากแบบนี้, ไม่ค่อยอยู่ callososeptal interface"],
    ["NMOSD","periependymal, area postrema, ไม่ใช่ Dawson fingers"],
    ["PML","subcortical U-fibers, ไม่มี Dawson"]],
 ap:"MS lesion: ovoid, Dawson fingers, juxtacortical, callososeptal, infratentorial, cord สั้น peripheral"},
{p:"d",t:"Demyelinating",q:"McDonald criteria: DIS คือ",
 o:[["T2 lesion ≥ 1 ใน ≥ 2 ตำแหน่ง (periventricular, cortical/juxtacortical, infratentorial, spinal cord)","revision ล่าสุดเพิ่ม optic nerve"],
    ["Enhancing + non-enhancing lesion พร้อมกัน","นั่นคือ DIT"],
    ["CSF oligoclonal bands","ใช้แทน DIT ได้"],
    ["Lesion ใหม่ตอน follow-up","DIT"]],
 ap:"DIS = space · DIT = time (หรือ OCB)"},
{p:"d",t:"Demyelinating",q:"Cord lesion ยาว ≥ 3 vertebral segments อยู่ central + อาเจียน/สะอึกไม่หยุด. คิดถึง:",
 o:[["NMOSD (AQP4-IgG)","LETM + area postrema syndrome"],
    ["Multiple sclerosis","cord lesion สั้น peripheral"],
    ["MOGAD","LETM ได้แต่ชอบ conus; area postrema ไม่ใช่ลักษณะเด่น"],
    ["ADEM","เด็ก monophasic, brain lesions หลายจุด"]],
 ap:"MS vs NMOSD vs MOGAD: ดู optic nerve, cord length/location, brain pattern"},
{p:"d",t:"Demyelinating",q:"Optic neuritis 2 ข้าง ส่วน anterior มี optic disc บวม + perineural (optic sheath) enhancement. คิดถึง:",
 o:[["MOGAD","anterior, long, perineuritis"],
    ["NMOSD","posterior + chiasm"],
    ["MS","สั้น anterior–mid ข้างเดียว"],
    ["PION","DWI restrict, ไม่ enhance"]],
 ap:"Optic nerve: MS short · NMOSD posterior/chiasm · MOGAD anterior + perineural"},
{p:"d",t:"Demyelinating",q:"เด็กหลัง viral infection มี lesion หลายจุด 2 ข้างไม่สมมาตร ขอบไม่ชัด ลาม deep gray, enhance พร้อมกันทุกก้อน. คิดถึง:",
 o:[["ADEM","monophasic, lesion อายุเท่ากัน"],
    ["MS","lesion ต่างอายุ (DIT)"],
    ["PML","immunocompromised, ไม่ enhance"],
    ["Leukodystrophy","symmetric, ไม่ enhance แบบนี้"]],
 ap:"ADEM vs MS: same age vs different age"},
{p:"d",t:"Demyelinating",q:"ก้อน white matter 3 cm มี open-ring (incomplete ring) enhancement, mass effect น้อย. คิดถึง:",
 o:[["Tumefactive demyelination","open ring หันไปทาง cortex"],
    ["Glioblastoma","ring หนาไม่เรียบ closed, mass effect มาก"],
    ["Abscess","ring เรียบบาง complete + DWI restrict ตรงกลาง"],
    ["Metastasis","complete ring + edema มาก"]],
 ap:"Open ring = demyelination"},
{p:"d",t:"Demyelinating",q:"ผู้ป่วยได้รับการแก้ hyponatremia อย่างรวดเร็ว แล้วมี T2 สว่างกลาง pons (spare periphery). คือ:",
 o:[["Osmotic demyelination (central pontine myelinolysis)","รูป trident; อาจมี extrapontine BG"],
    ["Pontine glioma","pons ขยาย, mass effect"],
    ["MSA-C","hot cross bun + atrophy"],
    ["Pontine infarct","ข้างเดียว paramedian ตาม basilar perforators"]],
 ap:"ODS, Marchiafava–Bignami (CC, alcohol), PML (U-fibers)"},
{p:"d",t:"Demyelinating",q:"ผู้ป่วย immunocompromised มี WM lesion ที่ subcortical U-fibers ลามเรื่อยๆ ไม่ enhance ไม่มี mass effect. คือ:",
 o:[["PML (JC virus)","U-fibers, no enhancement, no mass effect"],
    ["HIV encephalopathy","symmetric periventricular, spare U-fibers"],
    ["Lymphoma","enhance, mass effect"],
    ["Toxoplasmosis","ring lesion BG"]],
 ap:"PML vs HIV encephalopathy: U-fibers vs periventricular symmetric"},

// ===================== o : ORBIT & CRANIAL NERVES =====================
{p:"o",t:"Cranial nerves",q:"CN III palsy แบบ pupil-involving ต้องหาอะไรด่วน?",
 o:[["PCOM aneurysm (CTA/MRA)","compressive lesion กด pupillomotor fibers ที่อยู่ผิวนอก"],
    ["Microvascular ischemia จาก DM","มัก pupil-sparing"],
    ["MS plaque","ไม่ใช่สาเหตุเร่งด่วนหลัก"],
    ["Thyroid eye disease","restrictive myopathy ไม่ใช่ CN III"]],
 ap:"Pupil-involving = compressive · pupil-sparing = ischemic (vasa nervorum, แกนกลาง nerve)"},
{p:"o",t:"Cranial nerves",q:"CN VI palsy ใน raised ICP เรียกว่า false localizing sign เพราะ:",
 o:[["CN VI วิ่งยาวผ่าน petrous apex (Dorello canal) ถูกยืด/กดง่าย","ไม่ได้บอกตำแหน่งของ lesion จริง"],
    ["CN VI อยู่ใน lateral wall ของ cavernous sinus","อยู่ใน sinus ติด ICA"],
    ["CN VI ออกด้านหลัง brainstem","นั่นคือ CN IV"],
    ["CN VI ไม่มี myelin","ไม่ใช่"]],
 ap:"CN VI: petrous apex (Gradenigo), clivus, cavernous sinus"},
{p:"o",t:"Cranial nerves",q:"Cranial nerve ใดออกจาก<b>ด้านหลัง</b>ของ brainstem และมีทางใน cistern ยาวที่สุด?",
 o:[["CN IV (trochlear)","บาดเจ็บง่ายจาก trauma"],
    ["CN III","ออก interpeduncular fossa ด้านหน้า"],
    ["CN VI","ออก pontomedullary junction ด้านหน้า"],
    ["CN V","ออกด้านข้าง pons"]],
 ap:"ดู CN ทั้งเส้น: nucleus → cistern → foramen/sinus → ปลายทาง"},
{p:"o",t:"Orbital mass",img:"ted",q:"Coronal CT (ภาพ): extraocular muscles โตหลายมัด 2 ข้าง โดยเฉพาะ IR และ MR, tendon ไม่โต. Diagnosis?",
 o:[["Thyroid eye disease","I'M SLOW: IR > MR > SR > LR > obliques; spare tendon (Coca-Cola bottle)"],
    ["Orbital myositis","ปวด, ข้างเดียว, tendon โตด้วย"],
    ["Orbital lymphoma","ก้อน molding, homogeneous, DWI restrict"],
    ["Carotid-cavernous fistula","muscle โตได้แต่มี SOV โป่ง + proptosis + bruit"]],
 ap:"Conal: TED (tendon spared) vs myositis (tendon involved, painful)"},
{p:"o",t:"Orbital mass",q:"Lacrimal gland mass: ตาม 50 rule ข้อใดถูก?",
 o:[["50% inflammatory/lymphoid, 50% epithelial; epithelial = 50% pleomorphic adenoma, 50% malignant (adenoid cystic มากสุด)","bilateral → คิด inflammatory/lymphoma/IgG4"],
    ["ส่วนใหญ่เป็น metastasis","ไม่ใช่"],
    ["Malignant epithelial ที่พบบ่อยสุดคือ SCC","adenoid cystic carcinoma"],
    ["Pleomorphic adenoma ทำลายกระดูก","remodel ไม่ทำลาย"]],
 ap:"Lacrimal: oblong/molding = inflammatory/lymphoma · round + bone destruction = adenoid cystic"},
{p:"o",t:"Orbital mass",q:"Intraconal mass ในผู้ใหญ่ T2 สว่าง enhance แบบค่อยๆ เติมเต็ม (progressive fill-in). คือ:",
 o:[["Cavernous venous malformation (old: cavernous hemangioma)","orbital mass ที่พบบ่อยสุดในผู้ใหญ่"],
    ["Schwannoma","enhance heterogeneous ไม่ fill-in แบบนี้"],
    ["Optic nerve sheath meningioma","tram-track ล้อม nerve"],
    ["Lymphoma","homogeneous, DWI restrict"]],
 ap:"Orbit compartments: globe · intraconal · conal · extraconal"},
{p:"o",t:"Orbital mass",q:"Optic nerve lesion แบบ tram-track enhancement/Ca ล้อม nerve ในผู้หญิงวัยกลางคน. คือ:",
 o:[["Optic nerve sheath meningioma","sheath enhance, nerve ตรงกลางไม่ enhance"],
    ["Optic pathway glioma","nerve โต fusiform, เด็ก/NF1"],
    ["Optic neuritis","nerve enhance, ไม่ใช่ tram-track Ca"],
    ["Orbital lymphoma","molding mass"]],
 ap:"Compressive optic neuropathy: ONSM, glioma, TED apical crowding"},
{p:"o",t:"Optic neuropathy",q:"หลังผ่าตัด spine นานในท่า prone เสียเลือดมาก ตื่นมาตามัว 2 ข้าง, disc ปกติ, MRI DWI restrict ใน optic nerve. คือ:",
 o:[["Posterior ischemic optic neuropathy (PION)","disc ปกติช่วงแรก; DWI restrict; ไม่ค่อย enhance"],
    ["Anterior ischemic optic neuropathy","disc บวมเห็นจาก fundoscopy"],
    ["Optic neuritis","ปวดเวลากลอกตา, enhance"],
    ["Cortical blindness","pupil reflex ปกติ, occipital lesion"]],
 ap:"Optic neuropathy: neuritis · ischemic (AION/PION) · compressive · infiltrative · traumatic · toxic"},
{p:"o",t:"Orbital mass",q:"เด็กมี leukocoria, CT เห็น mass ใน globe มี calcification. คิดถึง:",
 o:[["Retinoblastoma","Ca ใน globe ของเด็ก = retinoblastoma จนกว่าจะพิสูจน์ได้ว่าไม่ใช่"],
    ["Uveal melanoma","ผู้ใหญ่, T1 สว่าง T2 ดำ"],
    ["Coats disease","ไม่ค่อยมี Ca"],
    ["Persistent fetal vasculature","microphthalmia, ไม่มี Ca"]],
 ap:"Globe: retinoblastoma (เด็ก, Ca) vs uveal melanoma (ผู้ใหญ่, melanin)"},
{p:"o",t:"Orbital mass",q:"Orbital lesion โตขึ้นเวลา Valsalva หรือก้มหน้า. คือ:",
 o:[["Orbital varix","distensible venous lesion; ทำ imaging ขณะ Valsalva"],
    ["Venolymphatic malformation","fluid–fluid levels, ไม่ค่อยเปลี่ยนตาม Valsalva"],
    ["Cavernous venous malformation","ไม่เปลี่ยนขนาด"],
    ["Dermoid","fat, superotemporal"]],
 ap:"Varix vs lymphatic malformation"},

// ===================== h : HEAD & NECK =====================
{p:"h",t:"Thyroid",q:"CT สำหรับ thyroid cancer ต้องสแกนลงถึงระดับใด และทำไม?",
 o:[["ถึง carina เพื่อเห็น level VII (superior mediastinal nodes)","CT neck ปกติถึง thoracic inlet"],
    ["ถึง hyoid","ไม่พอ"],
    ["ถึง cricoid","ไม่พอ"],
    ["ถึง diaphragm เสมอ","ไม่จำเป็นทุกราย"]],
 ap:"Nodal levels: I submental/submandibular · II–IV jugular (hyoid, cricoid) · V posterior · VI central · VII superior mediastinum"},
{p:"h",t:"Thyroid",q:"การให้ iodinated contrast ก่อนการรักษา papillary thyroid cancer มีผลอย่างไร?",
 o:[["เลื่อนการรักษาด้วย radioactive iodine ออกไปหลายสัปดาห์","iodine ในร่างกายแย่ง uptake → คุยกับทีมก่อน"],
    ["ทำให้ thyroid storm ทุกราย","ไม่ใช่"],
    ["ไม่มีผล","มีผล"],
    ["ห้ามทำ CT ทุกกรณี","ทำได้แต่ต้องวางแผน"]],
 ap:"Thyroid CA: papillary (node cystic/Ca) · follicular (bone/lung) · medullary (calcitonin, MEN2) · anaplastic · lymphoma"},
{p:"h",t:"Carotid space",img:"cbt",q:"CTA 3D (ภาพ): hypervascular mass ที่ carotid bifurcation ถ่าง ICA กับ ECA ออกจากกัน. Diagnosis?",
 o:[["Carotid body paraganglioma (lyre sign)","enhance มาก, flow voids (salt-and-pepper) บน MRI"],
    ["Glomus vagale","สูงกว่า bifurcation, ดัน ICA anteromedial ไม่ถ่าง ICA–ECA"],
    ["Vagal schwannoma","ไม่มี flow voids, enhance น้อยกว่า, ดัน ICA โดยไม่ถ่าง"],
    ["Necrotic lymph node","อยู่นอก carotid sheath, ไม่ hypervascular แบบนี้"]],
 ap:"Carotid space mass: ดูตำแหน่งเทียบ bifurcation + ICA/ECA ถูกถ่าง/ดัน + flow voids"},
{p:"h",t:"Carotid space",q:"Carotid space mass ไม่มี flow voids, T2 heterogeneous มี target sign, ดัน ICA ไปด้านหน้าโดยไม่ถ่าง ICA–ECA. คิดถึง:",
 o:[["Schwannoma (vagus / sympathetic chain)","no flow voids ต่างจาก paraganglioma"],
    ["Carotid body tumor","ถ่าง ICA–ECA + flow voids"],
    ["Glomus vagale","มี flow voids"],
    ["ICA aneurysm","เป็น vessel เอง ไม่ใช่ mass แยก"]],
 ap:"Paraganglioma = flow voids · schwannoma = target sign"},
{p:"h",t:"Sinonasal",img:"ip",q:"Unilateral nasal mass ที่ lateral nasal wall, MRI (ภาพ) เห็น convoluted cerebriform pattern, CT มี focal hyperostosis ตรงจุดเกาะ. Diagnosis?",
 o:[["Inverted papilloma","CCP + focal hyperostosis; malignant transformation ~5–15%"],
    ["Juvenile nasopharyngeal angiofibroma","วัยรุ่นชาย, sphenopalatine foramen, flow voids"],
    ["Sinonasal SCC","bone destruction, ไม่มี CCP"],
    ["Antrochoanal polyp","จาก maxillary sinus ยื่นไป choana, ไม่มี CCP"]],
 ap:"CCP หายไป + bone destruction → สงสัย SCC"},
{p:"h",t:"Sinonasal",q:"วัยรุ่นชาย เลือดกำเดาไหลซ้ำๆ, mass จาก sphenopalatine foramen ทำให้ pterygopalatine fossa กว้าง, enhance มาก. ข้อใดถูก?",
 o:[["JNA — ห้าม biopsy","hypervascular, เลือดออกมาก"],
    ["Inverted papilloma — biopsy ได้","ไม่ใช่ demographic นี้"],
    ["Olfactory neuroblastoma","cribriform plate, dumbbell"],
    ["Lymphoma","ไม่ hypervascular แบบนี้"]],
 ap:"Sinonasal mass: inflammatory · IP · JNA · SCC · adenoCA · ONB · lymphoma · melanoma"},
{p:"h",t:"Sinonasal",q:"Sinus opacified CT hyperdense, MRI T2 ดำมาก ในผู้ป่วย allergy/asthma. คิดถึง:",
 o:[["Allergic fungal sinusitis","fungal elements + Ca/Mn → T2 dark"],
    ["Acute invasive fungal sinusitis","DM/immunocompromised, ลามออกนอก sinus"],
    ["Mucocele","sinus ขยาย, content signal ตาม protein"],
    ["Inverted papilloma","CCP"]],
 ap:"T2 dark sinus content = fungus / inspissated secretions"},
{p:"h",t:"Sinonasal",q:"Mass ที่ cribriform plate ลามขึ้น anterior cranial fossa รูป dumbbell มี cyst ที่ขอบบนก้อน. คือ:",
 o:[["Olfactory neuroblastoma (old: esthesioneuroblastoma)","peripheral tumor cysts ที่ขอบ intracranial"],
    ["Meningioma ของ olfactory groove","ไม่มี sinonasal component ใหญ่แบบนี้"],
    ["SCC","maxillary sinus เป็นหลัก"],
    ["JNA","sphenopalatine foramen"]],
 ap:"ONB = cribriform + dumbbell + cysts"},
{p:"h",t:"Cystic neck",q:"ผู้ชายอายุ 55 ปี มี cystic mass ที่ level II ผนังบาง. ข้อใดควรคิดก่อน?",
 o:[["Cystic nodal metastasis จาก HPV+ oropharyngeal SCC","adult > 40 + cystic neck mass = met จนกว่าจะพิสูจน์"],
    ["2nd branchial cleft cyst","พบในคนอายุน้อย; ในผู้ใหญ่ต้องแยก met ก่อน"],
    ["Thyroglossal duct cyst","midline ติด hyoid"],
    ["Lymphatic malformation","เด็ก, multiloculated"]],
 ap:"Cystic neck mass: met (HPV OPSCC, papillary thyroid) · branchial cleft · TGDC · LM · ranula · laryngocele · abscess"},
{p:"h",t:"Cystic neck",q:"2nd branchial cleft cyst อยู่ตำแหน่งใด?",
 o:[["ใต้มุม mandible, หน้า SCM, หลัง submandibular gland, ข้าง carotid space","classic location"],
    ["Midline ติด hyoid","TGDC"],
    ["ใกล้ parotid / EAC","1st branchial cleft"],
    ["ด้านซ้ายล่างใกล้ thyroid","3rd/4th branchial"]],
 ap:"Branchial cleft 1 (parotid/EAC) · 2 (มุม mandible) · 3/4 (low left, thyroid)"},
{p:"h",t:"Suprahyoid spaces",q:"Plunging ranula ไปถึง submandibular space ได้อย่างไร?",
 o:[["ผ่าน posterior free edge ของ mylohyoid หรือ mylohyoid boutonnière (defect)","tail sign ชี้กลับไป sublingual space"],
    ["ผ่าน parotid duct","ไม่ใช่"],
    ["ผ่าน carotid sheath","ไม่ใช่"],
    ["ทะลุ hyoid bone","ไม่ใช่"]],
 ap:"Sublingual (เหนือ mylohyoid) · submandibular (ใต้, lateral) · submental (ใต้, midline)"},
{p:"h",t:"Salivary",q:"ทำไม sialolith พบที่ submandibular gland ~80%?",
 o:[["น้ำลาย mucinous ข้น, ด่าง, calcium สูง และ Wharton duct วิ่งขึ้นต้านแรงโน้มถ่วง","non-contrast CT ดีที่สุด"],
    ["Stensen duct ยาวกว่า","parotid duct"],
    ["Submandibular gland เป็น serous ล้วน","เป็น mixed"],
    ["ไม่มีเหตุผล","มีเหตุผล"]],
 ap:"Duct: Wharton (submandibular) · Stensen (parotid) · Rivinus/Bartholin (sublingual)"},
{p:"h",t:"Salivary",q:"Parotid mass ชายสูงอายุสูบบุหรี่ หลายก้อน 2 ข้างที่ tail of parotid มี cystic part. คือ:",
 o:[["Warthin tumor","multifocal/bilateral, smoker, cystic"],
    ["Pleomorphic adenoma","ก้อนเดียว T2 สว่างมาก lobulated"],
    ["Mucoepidermoid carcinoma","malignant parotid ที่พบบ่อยสุด"],
    ["Adenoid cystic carcinoma","perineural spread"]],
 ap:"ต่อมยิ่งเล็ก โอกาส malignant ยิ่งสูง (parotid < submandibular < sublingual/minor)"},
{p:"h",t:"Jaw",q:"Cyst ใน mandible โตไปตามความยาวกระดูก ขยายออกด้านข้างน้อย content density สูงกว่าน้ำ (keratin), recur บ่อย. คือ:",
 o:[["Odontogenic keratocyst","หลายก้อน = Gorlin syndrome"],
    ["Dentigerous cyst","ล้อม crown ของฟันที่ยังไม่ขึ้น"],
    ["Ameloblastoma","multilocular soap bubble, expansile, มี solid enhance"],
    ["Radicular cyst","ที่ปลายรากฟันตาย"]],
 ap:"Jaw: radicular · dentigerous · OKC · ameloblastoma · Stafne · fibrous dysplasia"}
,{p:"p5",t:"CPA",img:"vs",q:"Axial T1+C (ภาพ): enhancing mass ที่ CPA ยื่นเข้า IAC. Sign และ diagnosis:",
 o:[["Ice-cream cone → vestibular schwannoma","IAC = cone, CPA = ice cream; porus กว้าง, ไม่มี Ca/dural tail"],
    ["Dural tail → meningioma","meningioma broad base, eccentric ต่อ IAC, Ca, hyperostosis"],
    ["DWI restrict → epidermoid","ไม่ enhance"],
    ["Salt-and-pepper → paraganglioma","jugular foramen"]],
 ap:"CPA: schwannoma 90% · meningioma · epidermoid · arachnoid cyst · paraganglioma · met"}
];

const DATA3=[
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Brachiocephalic trunk</b> แยกมาจากอะไร?",
"o": [
[
"Aortic arch — branch แรก (ขวาสุด)",
"ถูก — เลี้ยง Right CCA + right subclavian a."
],
[
"Aortic arch — branch ที่ 2",
"นี่คือ origin ของ Left common carotid a."
],
[
"Aortic arch — branch สุดท้าย (หลัง L subclavian)",
"นี่คือ origin ของ Aberrant right subclavian a."
],
[
"Aortic arch — branch ที่ 3",
"นี่คือ origin ของ Left subclavian a."
]
],
"ap": "<b>Brachiocephalic trunk</b><br>มาจาก: Aortic arch — branch แรก (ขวาสุด)<br>เลี้ยง: Right CCA + right subclavian a.<br>⚠️ ผิดปกติ: Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)<br>🧠 ลำดับ arch: BCT → L CCA → L subclavian"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Brachiocephalic trunk</b> เลี้ยงบริเวณใด?",
"o": [
[
"Right CCA + right subclavian a.",
"ถูก — มาจาก Aortic arch — branch แรก (ขวาสุด)"
],
[
"Left ICA + left ECA (แยกที่ C3–C4)",
"นี่คือ territory ของ Left common carotid a."
],
[
"Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar",
"นี่คือ territory ของ Vertebral a."
],
[
"Right arm, right vertebral",
"นี่คือ territory ของ Aberrant right subclavian a."
]
],
"ap": "<b>Brachiocephalic trunk</b><br>มาจาก: Aortic arch — branch แรก (ขวาสุด)<br>เลี้ยง: Right CCA + right subclavian a.<br>⚠️ ผิดปกติ: Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)<br>🧠 ลำดับ arch: BCT → L CCA → L subclavian"
},
{
"p": "a",
"t": "Arch & neck",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Right CCA + right subclavian a.”</i>",
"o": [
[
"Brachiocephalic trunk",
"ถูก — มาจาก Aortic arch — branch แรก (ขวาสุด)"
],
[
"Left subclavian a.",
"Left subclavian a. เลี้ยง Left vertebral a., arm, thyrocervical trunk"
],
[
"Left common carotid a.",
"Left common carotid a. เลี้ยง Left ICA + left ECA (แยกที่ C3–C4)"
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a. เลี้ยง Right arm, right vertebral"
]
],
"ap": "<b>Brachiocephalic trunk</b><br>มาจาก: Aortic arch — branch แรก (ขวาสุด)<br>เลี้ยง: Right CCA + right subclavian a.<br>⚠️ ผิดปกติ: Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)<br>🧠 ลำดับ arch: BCT → L CCA → L subclavian"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ถ้า <b>Brachiocephalic trunk</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Common origin กับ left CCA = 'bovine arch' (variant พบบ่อยสุด)",
"ถูก"
],
[
"Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum",
"นี่คือของ Aberrant right subclavian a."
],
[
"Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant",
"นี่คือของ Vertebral a."
],
[
"Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)",
"นี่คือของ Left subclavian a."
]
],
"ap": "<b>Brachiocephalic trunk</b><br>มาจาก: Aortic arch — branch แรก (ขวาสุด)<br>เลี้ยง: Right CCA + right subclavian a.<br>⚠️ ผิดปกติ: Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)<br>🧠 ลำดับ arch: BCT → L CCA → L subclavian"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)”</i>",
"o": [
[
"Brachiocephalic trunk",
"ถูก — Brachiocephalic trunk เลี้ยง Right CCA + right subclavian a."
],
[
"Left subclavian a.",
"Left subclavian a.: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
],
[
"Vertebral a.",
"Vertebral a.: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant"
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a.: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
]
],
"ap": "<b>Brachiocephalic trunk</b><br>มาจาก: Aortic arch — branch แรก (ขวาสุด)<br>เลี้ยง: Right CCA + right subclavian a.<br>⚠️ ผิดปกติ: Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)<br>🧠 ลำดับ arch: BCT → L CCA → L subclavian"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Left common carotid a.</b> แยกมาจากอะไร?",
"o": [
[
"Aortic arch — branch ที่ 2",
"ถูก — เลี้ยง Left ICA + left ECA (แยกที่ C3–C4)"
],
[
"Aortic arch — branch สุดท้าย (หลัง L subclavian)",
"นี่คือ origin ของ Aberrant right subclavian a."
],
[
"Aortic arch — branch แรก (ขวาสุด)",
"นี่คือ origin ของ Brachiocephalic trunk"
],
[
"Subclavian a. — branch แรก (ทั้ง 2 ข้าง)",
"นี่คือ origin ของ Vertebral a."
]
],
"ap": "<b>Left common carotid a.</b><br>มาจาก: Aortic arch — branch ที่ 2<br>เลี้ยง: Left ICA + left ECA (แยกที่ C3–C4)<br>⚠️ ผิดปกติ: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Left common carotid a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Left ICA + left ECA (แยกที่ C3–C4)",
"ถูก — มาจาก Aortic arch — branch ที่ 2"
],
[
"Left vertebral a., arm, thyrocervical trunk",
"นี่คือ territory ของ Left subclavian a."
],
[
"Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar",
"นี่คือ territory ของ Vertebral a."
],
[
"Right arm, right vertebral",
"นี่คือ territory ของ Aberrant right subclavian a."
]
],
"ap": "<b>Left common carotid a.</b><br>มาจาก: Aortic arch — branch ที่ 2<br>เลี้ยง: Left ICA + left ECA (แยกที่ C3–C4)<br>⚠️ ผิดปกติ: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
},
{
"p": "a",
"t": "Arch & neck",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Left ICA + left ECA (แยกที่ C3–C4)”</i>",
"o": [
[
"Left common carotid a.",
"ถูก — มาจาก Aortic arch — branch ที่ 2"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk เลี้ยง Right CCA + right subclavian a."
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a. เลี้ยง Right arm, right vertebral"
],
[
"Left subclavian a.",
"Left subclavian a. เลี้ยง Left vertebral a., arm, thyrocervical trunk"
]
],
"ap": "<b>Left common carotid a.</b><br>มาจาก: Aortic arch — branch ที่ 2<br>เลี้ยง: Left ICA + left ECA (แยกที่ C3–C4)<br>⚠️ ผิดปกติ: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ถ้า <b>Left common carotid a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation",
"ถูก"
],
[
"Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum",
"นี่คือของ Aberrant right subclavian a."
],
[
"Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant",
"นี่คือของ Vertebral a."
],
[
"Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)",
"นี่คือของ Left subclavian a."
]
],
"ap": "<b>Left common carotid a.</b><br>มาจาก: Aortic arch — branch ที่ 2<br>เลี้ยง: Left ICA + left ECA (แยกที่ C3–C4)<br>⚠️ ผิดปกติ: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation”</i>",
"o": [
[
"Left common carotid a.",
"ถูก — Left common carotid a. เลี้ยง Left ICA + left ECA (แยกที่ C3–C4)"
],
[
"Vertebral a.",
"Vertebral a.: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk: Common origin กับ left CCA = 'bovine arch' (variant พบบ่อยสุด)"
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a.: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
]
],
"ap": "<b>Left common carotid a.</b><br>มาจาก: Aortic arch — branch ที่ 2<br>เลี้ยง: Left ICA + left ECA (แยกที่ C3–C4)<br>⚠️ ผิดปกติ: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Left subclavian a.</b> แยกมาจากอะไร?",
"o": [
[
"Aortic arch — branch ที่ 3",
"ถูก — เลี้ยง Left vertebral a., arm, thyrocervical trunk"
],
[
"Subclavian a. — branch แรก (ทั้ง 2 ข้าง)",
"นี่คือ origin ของ Vertebral a."
],
[
"Aortic arch — branch แรก (ขวาสุด)",
"นี่คือ origin ของ Brachiocephalic trunk"
],
[
"Aortic arch — branch ที่ 2",
"นี่คือ origin ของ Left common carotid a."
]
],
"ap": "<b>Left subclavian a.</b><br>มาจาก: Aortic arch — branch ที่ 3<br>เลี้ยง: Left vertebral a., arm, thyrocervical trunk<br>⚠️ ผิดปกติ: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Left subclavian a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Left vertebral a., arm, thyrocervical trunk",
"ถูก — มาจาก Aortic arch — branch ที่ 3"
],
[
"Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar",
"นี่คือ territory ของ Vertebral a."
],
[
"Left ICA + left ECA (แยกที่ C3–C4)",
"นี่คือ territory ของ Left common carotid a."
],
[
"Right arm, right vertebral",
"นี่คือ territory ของ Aberrant right subclavian a."
]
],
"ap": "<b>Left subclavian a.</b><br>มาจาก: Aortic arch — branch ที่ 3<br>เลี้ยง: Left vertebral a., arm, thyrocervical trunk<br>⚠️ ผิดปกติ: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
},
{
"p": "a",
"t": "Arch & neck",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Left vertebral a., arm, thyrocervical trunk”</i>",
"o": [
[
"Left subclavian a.",
"ถูก — มาจาก Aortic arch — branch ที่ 3"
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a. เลี้ยง Right arm, right vertebral"
],
[
"Left common carotid a.",
"Left common carotid a. เลี้ยง Left ICA + left ECA (แยกที่ C3–C4)"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk เลี้ยง Right CCA + right subclavian a."
]
],
"ap": "<b>Left subclavian a.</b><br>มาจาก: Aortic arch — branch ที่ 3<br>เลี้ยง: Left vertebral a., arm, thyrocervical trunk<br>⚠️ ผิดปกติ: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ถ้า <b>Left subclavian a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)",
"ถูก"
],
[
"Common origin กับ left CCA = 'bovine arch' (variant พบบ่อยสุด)",
"นี่คือของ Brachiocephalic trunk"
],
[
"Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum",
"นี่คือของ Aberrant right subclavian a."
],
[
"Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation",
"นี่คือของ Left common carotid a."
]
],
"ap": "<b>Left subclavian a.</b><br>มาจาก: Aortic arch — branch ที่ 3<br>เลี้ยง: Left vertebral a., arm, thyrocervical trunk<br>⚠️ ผิดปกติ: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)”</i>",
"o": [
[
"Left subclavian a.",
"ถูก — Left subclavian a. เลี้ยง Left vertebral a., arm, thyrocervical trunk"
],
[
"Vertebral a.",
"Vertebral a.: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant"
],
[
"Left common carotid a.",
"Left common carotid a.: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk: Common origin กับ left CCA = 'bovine arch' (variant พบบ่อยสุด)"
]
],
"ap": "<b>Left subclavian a.</b><br>มาจาก: Aortic arch — branch ที่ 3<br>เลี้ยง: Left vertebral a., arm, thyrocervical trunk<br>⚠️ ผิดปกติ: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Vertebral a.</b> แยกมาจากอะไร?",
"o": [
[
"Subclavian a. — branch แรก (ทั้ง 2 ข้าง)",
"ถูก — เลี้ยง Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar"
],
[
"Aortic arch — branch แรก (ขวาสุด)",
"นี่คือ origin ของ Brachiocephalic trunk"
],
[
"Aortic arch — branch ที่ 2",
"นี่คือ origin ของ Left common carotid a."
],
[
"Aortic arch — branch ที่ 3",
"นี่คือ origin ของ Left subclavian a."
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Vertebral a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar",
"ถูก — มาจาก Subclavian a. — branch แรก (ทั้ง 2 ข้าง)"
],
[
"Left vertebral a., arm, thyrocervical trunk",
"นี่คือ territory ของ Left subclavian a."
],
[
"Right CCA + right subclavian a.",
"นี่คือ territory ของ Brachiocephalic trunk"
],
[
"Right arm, right vertebral",
"นี่คือ territory ของ Aberrant right subclavian a."
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural"
},
{
"p": "a",
"t": "Arch & neck",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar”</i>",
"o": [
[
"Vertebral a.",
"ถูก — มาจาก Subclavian a. — branch แรก (ทั้ง 2 ข้าง)"
],
[
"Left subclavian a.",
"Left subclavian a. เลี้ยง Left vertebral a., arm, thyrocervical trunk"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk เลี้ยง Right CCA + right subclavian a."
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a. เลี้ยง Right arm, right vertebral"
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Vertebral a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Transverse foramina C6→C1 → foramen magnum",
"ถูก"
],
[
"วิ่งหลัง esophagus",
"นี่คือทางของ Aberrant right subclavian a."
],
[
"Hypoglossal canal (ขยาย)",
"นี่คือทางของ Persistent hypoglossal a."
],
[
"Anterior perforated substance",
"นี่คือทางของ Lateral lenticulostriate aa."
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ถ้า <b>Vertebral a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant",
"ถูก"
],
[
"Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum",
"นี่คือของ Aberrant right subclavian a."
],
[
"Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation",
"นี่คือของ Left common carotid a."
],
[
"Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)",
"นี่คือของ Left subclavian a."
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant”</i>",
"o": [
[
"Vertebral a.",
"ถูก — Vertebral a. เลี้ยง Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar"
],
[
"Aberrant right subclavian a.",
"Aberrant right subclavian a.: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
],
[
"Left subclavian a.",
"Left subclavian a.: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
],
[
"Left common carotid a.",
"Left common carotid a.: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Aberrant right subclavian a.</b> แยกมาจากอะไร?",
"o": [
[
"Aortic arch — branch สุดท้าย (หลัง L subclavian)",
"ถูก — เลี้ยง Right arm, right vertebral"
],
[
"Subclavian a. — branch แรก (ทั้ง 2 ข้าง)",
"นี่คือ origin ของ Vertebral a."
],
[
"Aortic arch — branch ที่ 3",
"นี่คือ origin ของ Left subclavian a."
],
[
"Aortic arch — branch ที่ 2",
"นี่คือ origin ของ Left common carotid a."
]
],
"ap": "<b>Aberrant right subclavian a.</b><br>มาจาก: Aortic arch — branch สุดท้าย (หลัง L subclavian)<br>เลี้ยง: Right arm, right vertebral<br>ทางเดิน/รู: วิ่งหลัง esophagus<br>⚠️ ผิดปกติ: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Aberrant right subclavian a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Right arm, right vertebral",
"ถูก — มาจาก Aortic arch — branch สุดท้าย (หลัง L subclavian)"
],
[
"Left vertebral a., arm, thyrocervical trunk",
"นี่คือ territory ของ Left subclavian a."
],
[
"Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar",
"นี่คือ territory ของ Vertebral a."
],
[
"Left ICA + left ECA (แยกที่ C3–C4)",
"นี่คือ territory ของ Left common carotid a."
]
],
"ap": "<b>Aberrant right subclavian a.</b><br>มาจาก: Aortic arch — branch สุดท้าย (หลัง L subclavian)<br>เลี้ยง: Right arm, right vertebral<br>ทางเดิน/รู: วิ่งหลัง esophagus<br>⚠️ ผิดปกติ: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
},
{
"p": "a",
"t": "Arch & neck",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Right arm, right vertebral”</i>",
"o": [
[
"Aberrant right subclavian a.",
"ถูก — มาจาก Aortic arch — branch สุดท้าย (หลัง L subclavian)"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk เลี้ยง Right CCA + right subclavian a."
],
[
"Left subclavian a.",
"Left subclavian a. เลี้ยง Left vertebral a., arm, thyrocervical trunk"
],
[
"Left common carotid a.",
"Left common carotid a. เลี้ยง Left ICA + left ECA (แยกที่ C3–C4)"
]
],
"ap": "<b>Aberrant right subclavian a.</b><br>มาจาก: Aortic arch — branch สุดท้าย (หลัง L subclavian)<br>เลี้ยง: Right arm, right vertebral<br>ทางเดิน/รู: วิ่งหลัง esophagus<br>⚠️ ผิดปกติ: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
},
{
"p": "a",
"t": "Arch & neck",
"q": "<b>Aberrant right subclavian a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"วิ่งหลัง esophagus",
"ถูก"
],
[
"Transverse foramina C6→C1 → foramen magnum",
"นี่คือทางของ Vertebral a."
],
[
"Alveolar foramina ที่ maxillary tuberosity",
"นี่คือทางของ Posterior superior alveolar a."
],
[
"เข้า optic nerve ~1 cm หลัง globe",
"นี่คือทางของ Central retinal a."
]
],
"ap": "<b>Aberrant right subclavian a.</b><br>มาจาก: Aortic arch — branch สุดท้าย (หลัง L subclavian)<br>เลี้ยง: Right arm, right vertebral<br>ทางเดิน/รู: วิ่งหลัง esophagus<br>⚠️ ผิดปกติ: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ถ้า <b>Aberrant right subclavian a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum",
"ถูก"
],
[
"Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant",
"นี่คือของ Vertebral a."
],
[
"Common origin กับ left CCA = 'bovine arch' (variant พบบ่อยสุด)",
"นี่คือของ Brachiocephalic trunk"
],
[
"Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)",
"นี่คือของ Left subclavian a."
]
],
"ap": "<b>Aberrant right subclavian a.</b><br>มาจาก: Aortic arch — branch สุดท้าย (หลัง L subclavian)<br>เลี้ยง: Right arm, right vertebral<br>ทางเดิน/รู: วิ่งหลัง esophagus<br>⚠️ ผิดปกติ: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
},
{
"p": "a",
"t": "Arch & neck",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum”</i>",
"o": [
[
"Aberrant right subclavian a.",
"ถูก — Aberrant right subclavian a. เลี้ยง Right arm, right vertebral"
],
[
"Left subclavian a.",
"Left subclavian a.: Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)"
],
[
"Left common carotid a.",
"Left common carotid a.: Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation"
],
[
"Brachiocephalic trunk",
"Brachiocephalic trunk: Common origin กับ left CCA = 'bovine arch' (variant พบบ่อยสุด)"
]
],
"ap": "<b>Aberrant right subclavian a.</b><br>มาจาก: Aortic arch — branch สุดท้าย (หลัง L subclavian)<br>เลี้ยง: Right arm, right vertebral<br>ทางเดิน/รู: วิ่งหลัง esophagus<br>⚠️ ผิดปกติ: Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Superior thyroid a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — branch แรก, anterior",
"ถูก — เลี้ยง Thyroid ขั้วบน, larynx (superior laryngeal a.)"
],
[
"ECA — anterior ระดับ hyoid",
"นี่คือ origin ของ Lingual a."
],
[
"ECA — anterior (เหนือ lingual)",
"นี่คือ origin ของ Facial a."
],
[
"ECA — medial/posterior surface (เล็กสุด)",
"นี่คือ origin ของ Ascending pharyngeal a."
]
],
"ap": "<b>Superior thyroid a.</b><br>มาจาก: ECA — branch แรก, anterior<br>เลี้ยง: Thyroid ขั้วบน, larynx (superior laryngeal a.)<br>⚠️ ผิดปกติ: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy<br>🧠 S ใน &#x27;Some Anatomists Like…&#x27;"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Superior thyroid a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Thyroid ขั้วบน, larynx (superior laryngeal a.)",
"ถูก — มาจาก ECA — branch แรก, anterior"
],
[
"ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.",
"นี่คือ territory ของ Facial a."
],
[
"Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)",
"นี่คือ territory ของ Maxillary a."
],
[
"หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)",
"นี่คือ territory ของ Occipital a."
]
],
"ap": "<b>Superior thyroid a.</b><br>มาจาก: ECA — branch แรก, anterior<br>เลี้ยง: Thyroid ขั้วบน, larynx (superior laryngeal a.)<br>⚠️ ผิดปกติ: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy<br>🧠 S ใน &#x27;Some Anatomists Like…&#x27;"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Thyroid ขั้วบน, larynx (superior laryngeal a.)”</i>",
"o": [
[
"Superior thyroid a.",
"ถูก — มาจาก ECA — branch แรก, anterior"
],
[
"Occipital a.",
"Occipital a. เลี้ยง หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)"
],
[
"Facial a.",
"Facial a. เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
],
[
"Transverse facial a.",
"Transverse facial a. เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
]
],
"ap": "<b>Superior thyroid a.</b><br>มาจาก: ECA — branch แรก, anterior<br>เลี้ยง: Thyroid ขั้วบน, larynx (superior laryngeal a.)<br>⚠️ ผิดปกติ: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy<br>🧠 S ใน &#x27;Some Anatomists Like…&#x27;"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Superior thyroid a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy",
"ถูก"
],
[
"Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk",
"นี่คือของ Lingual a."
],
[
"Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed",
"นี่คือของ Facial a."
],
[
"Posterior epistaxis → embolize distal maxillary/sphenopalatine",
"นี่คือของ Maxillary a."
]
],
"ap": "<b>Superior thyroid a.</b><br>มาจาก: ECA — branch แรก, anterior<br>เลี้ยง: Thyroid ขั้วบน, larynx (superior laryngeal a.)<br>⚠️ ผิดปกติ: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy<br>🧠 S ใน &#x27;Some Anatomists Like…&#x27;"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy”</i>",
"o": [
[
"Superior thyroid a.",
"ถูก — Superior thyroid a. เลี้ยง Thyroid ขั้วบน, larynx (superior laryngeal a.)"
],
[
"Facial a.",
"Facial a.: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed"
],
[
"Maxillary a.",
"Maxillary a.: Posterior epistaxis → embolize distal maxillary/sphenopalatine"
],
[
"Superficial temporal a.",
"Superficial temporal a.: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass"
]
],
"ap": "<b>Superior thyroid a.</b><br>มาจาก: ECA — branch แรก, anterior<br>เลี้ยง: Thyroid ขั้วบน, larynx (superior laryngeal a.)<br>⚠️ ผิดปกติ: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy<br>🧠 S ใน &#x27;Some Anatomists Like…&#x27;"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Ascending pharyngeal a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — medial/posterior surface (เล็กสุด)",
"ถูก — เลี้ยง Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII"
],
[
"ECA — branch แรก, anterior",
"นี่คือ origin ของ Superior thyroid a."
],
[
"ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle",
"นี่คือ origin ของ Maxillary a."
],
[
"ECA — posterior",
"นี่คือ origin ของ Occipital a."
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Ascending pharyngeal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII",
"ถูก — มาจาก ECA — medial/posterior surface (เล็กสุด)"
],
[
"Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)",
"นี่คือ territory ของ Maxillary a."
],
[
"หลังหู, scalp; stylomastoid a. → CN VII + middle ear",
"นี่คือ territory ของ Posterior auricular a."
],
[
"Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.",
"นี่คือ territory ของ Superficial temporal a."
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII”</i>",
"o": [
[
"Ascending pharyngeal a.",
"ถูก — มาจาก ECA — medial/posterior surface (เล็กสุด)"
],
[
"Lingual a.",
"Lingual a. เลี้ยง ลิ้น, floor of mouth, sublingual gland"
],
[
"Transverse facial a.",
"Transverse facial a. เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
],
[
"Facial a.",
"Facial a. เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Ascending pharyngeal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Jugular foramen, hypoglossal canal",
"ถูก"
],
[
"ขนาน zygomatic arch",
"นี่คือทางของ Transverse facial a."
],
[
"ข้ามขอบ mandible หน้า masseter",
"นี่คือทางของ Facial a."
],
[
"Infratemporal → pterygopalatine fossa",
"นี่คือทางของ Maxillary a."
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Ascending pharyngeal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)",
"ถูก"
],
[
"Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy",
"นี่คือของ Posterior auricular a."
],
[
"Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed",
"นี่คือของ Facial a."
],
[
"Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus",
"นี่คือของ Occipital a."
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)”</i>",
"o": [
[
"Ascending pharyngeal a.",
"ถูก — Ascending pharyngeal a. เลี้ยง Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII"
],
[
"Transverse facial a.",
"Transverse facial a.: Feeder parotid/facial vascular malformation"
],
[
"Lingual a.",
"Lingual a.: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk"
],
[
"Posterior auricular a.",
"Posterior auricular a.: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy"
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Lingual a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — anterior ระดับ hyoid",
"ถูก — เลี้ยง ลิ้น, floor of mouth, sublingual gland"
],
[
"ECA — anterior (เหนือ lingual)",
"นี่คือ origin ของ Facial a."
],
[
"ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle",
"นี่คือ origin ของ Maxillary a."
],
[
"ECA — posterior",
"นี่คือ origin ของ Occipital a."
]
],
"ap": "<b>Lingual a.</b><br>มาจาก: ECA — anterior ระดับ hyoid<br>เลี้ยง: ลิ้น, floor of mouth, sublingual gland<br>ทางเดิน/รู: วิ่งลึกต่อ hyoglossus<br>⚠️ ผิดปกติ: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk<br>🧠 L"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Lingual a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"ลิ้น, floor of mouth, sublingual gland",
"ถูก — มาจาก ECA — anterior ระดับ hyoid"
],
[
"ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.",
"นี่คือ territory ของ Facial a."
],
[
"Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma",
"นี่คือ territory ของ Transverse facial a."
],
[
"Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)",
"นี่คือ territory ของ Maxillary a."
]
],
"ap": "<b>Lingual a.</b><br>มาจาก: ECA — anterior ระดับ hyoid<br>เลี้ยง: ลิ้น, floor of mouth, sublingual gland<br>ทางเดิน/รู: วิ่งลึกต่อ hyoglossus<br>⚠️ ผิดปกติ: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk<br>🧠 L"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“ลิ้น, floor of mouth, sublingual gland”</i>",
"o": [
[
"Lingual a.",
"ถูก — มาจาก ECA — anterior ระดับ hyoid"
],
[
"Maxillary a.",
"Maxillary a. เลี้ยง Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)"
],
[
"Superficial temporal a.",
"Superficial temporal a. เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
],
[
"Posterior auricular a.",
"Posterior auricular a. เลี้ยง หลังหู, scalp; stylomastoid a. → CN VII + middle ear"
]
],
"ap": "<b>Lingual a.</b><br>มาจาก: ECA — anterior ระดับ hyoid<br>เลี้ยง: ลิ้น, floor of mouth, sublingual gland<br>ทางเดิน/รู: วิ่งลึกต่อ hyoglossus<br>⚠️ ผิดปกติ: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk<br>🧠 L"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Lingual a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"วิ่งลึกต่อ hyoglossus",
"ถูก"
],
[
"ข้ามขอบ mandible หน้า masseter",
"นี่คือทางของ Facial a."
],
[
"หน้าหู ข้าม zygomatic arch",
"นี่คือทางของ Superficial temporal a."
],
[
"ขนาน zygomatic arch",
"นี่คือทางของ Transverse facial a."
]
],
"ap": "<b>Lingual a.</b><br>มาจาก: ECA — anterior ระดับ hyoid<br>เลี้ยง: ลิ้น, floor of mouth, sublingual gland<br>ทางเดิน/รู: วิ่งลึกต่อ hyoglossus<br>⚠️ ผิดปกติ: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk<br>🧠 L"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Lingual a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk",
"ถูก"
],
[
"Feeder parotid/facial vascular malformation",
"นี่คือของ Transverse facial a."
],
[
"Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed",
"นี่คือของ Facial a."
],
[
"Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy",
"นี่คือของ Posterior auricular a."
]
],
"ap": "<b>Lingual a.</b><br>มาจาก: ECA — anterior ระดับ hyoid<br>เลี้ยง: ลิ้น, floor of mouth, sublingual gland<br>ทางเดิน/รู: วิ่งลึกต่อ hyoglossus<br>⚠️ ผิดปกติ: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk<br>🧠 L"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk”</i>",
"o": [
[
"Lingual a.",
"ถูก — Lingual a. เลี้ยง ลิ้น, floor of mouth, sublingual gland"
],
[
"Maxillary a.",
"Maxillary a.: Posterior epistaxis → embolize distal maxillary/sphenopalatine"
],
[
"Superficial temporal a.",
"Superficial temporal a.: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass"
],
[
"Posterior auricular a.",
"Posterior auricular a.: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy"
]
],
"ap": "<b>Lingual a.</b><br>มาจาก: ECA — anterior ระดับ hyoid<br>เลี้ยง: ลิ้น, floor of mouth, sublingual gland<br>ทางเดิน/รู: วิ่งลึกต่อ hyoglossus<br>⚠️ ผิดปกติ: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk<br>🧠 L"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Facial a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — anterior (เหนือ lingual)",
"ถูก — เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
],
[
"ECA — medial/posterior surface (เล็กสุด)",
"นี่คือ origin ของ Ascending pharyngeal a."
],
[
"ECA — branch แรก, anterior",
"นี่คือ origin ของ Superior thyroid a."
],
[
"ECA — posterior (เหนือ occipital)",
"นี่คือ origin ของ Posterior auricular a."
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Facial a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.",
"ถูก — มาจาก ECA — anterior (เหนือ lingual)"
],
[
"Thyroid ขั้วบน, larynx (superior laryngeal a.)",
"นี่คือ territory ของ Superior thyroid a."
],
[
"หลังหู, scalp; stylomastoid a. → CN VII + middle ear",
"นี่คือ territory ของ Posterior auricular a."
],
[
"หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)",
"นี่คือ territory ของ Occipital a."
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.”</i>",
"o": [
[
"Facial a.",
"ถูก — มาจาก ECA — anterior (เหนือ lingual)"
],
[
"Superficial temporal a.",
"Superficial temporal a. เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
],
[
"Transverse facial a.",
"Transverse facial a. เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a. เลี้ยง Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII"
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Facial a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ข้ามขอบ mandible หน้า masseter",
"ถูก"
],
[
"ขนาน zygomatic arch",
"นี่คือทางของ Transverse facial a."
],
[
"วิ่งลึกต่อ hyoglossus",
"นี่คือทางของ Lingual a."
],
[
"Jugular foramen, hypoglossal canal",
"นี่คือทางของ Ascending pharyngeal a."
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Facial a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed",
"ถูก"
],
[
"Feeder parotid/facial vascular malformation",
"นี่คือของ Transverse facial a."
],
[
"Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk",
"นี่คือของ Lingual a."
],
[
"Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus",
"นี่คือของ Occipital a."
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed”</i>",
"o": [
[
"Facial a.",
"ถูก — Facial a. เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
],
[
"Maxillary a.",
"Maxillary a.: Posterior epistaxis → embolize distal maxillary/sphenopalatine"
],
[
"Transverse facial a.",
"Transverse facial a.: Feeder parotid/facial vascular malformation"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a.: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)"
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Occipital a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — posterior",
"ถูก — เลี้ยง หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)"
],
[
"ECA — anterior (เหนือ lingual)",
"นี่คือ origin ของ Facial a."
],
[
"ECA — posterior (เหนือ occipital)",
"นี่คือ origin ของ Posterior auricular a."
],
[
"ECA — branch แรก, anterior",
"นี่คือ origin ของ Superior thyroid a."
]
],
"ap": "<b>Occipital a.</b><br>มาจาก: ECA — posterior<br>เลี้ยง: หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)<br>⚠️ ผิดปกติ: Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus<br>🧠 O"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Occipital a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)",
"ถูก — มาจาก ECA — posterior"
],
[
"หลังหู, scalp; stylomastoid a. → CN VII + middle ear",
"นี่คือ territory ของ Posterior auricular a."
],
[
"Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma",
"นี่คือ territory ของ Transverse facial a."
],
[
"Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.",
"นี่คือ territory ของ Superficial temporal a."
]
],
"ap": "<b>Occipital a.</b><br>มาจาก: ECA — posterior<br>เลี้ยง: หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)<br>⚠️ ผิดปกติ: Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus<br>🧠 O"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)”</i>",
"o": [
[
"Occipital a.",
"ถูก — มาจาก ECA — posterior"
],
[
"Lingual a.",
"Lingual a. เลี้ยง ลิ้น, floor of mouth, sublingual gland"
],
[
"Facial a.",
"Facial a. เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
],
[
"Superior thyroid a.",
"Superior thyroid a. เลี้ยง Thyroid ขั้วบน, larynx (superior laryngeal a.)"
]
],
"ap": "<b>Occipital a.</b><br>มาจาก: ECA — posterior<br>เลี้ยง: หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)<br>⚠️ ผิดปกติ: Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus<br>🧠 O"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Occipital a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus",
"ถูก"
],
[
"Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass",
"นี่คือของ Superficial temporal a."
],
[
"Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)",
"นี่คือของ Ascending pharyngeal a."
],
[
"Feeder parotid/facial vascular malformation",
"นี่คือของ Transverse facial a."
]
],
"ap": "<b>Occipital a.</b><br>มาจาก: ECA — posterior<br>เลี้ยง: หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)<br>⚠️ ผิดปกติ: Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus<br>🧠 O"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus”</i>",
"o": [
[
"Occipital a.",
"ถูก — Occipital a. เลี้ยง หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)"
],
[
"Facial a.",
"Facial a.: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a.: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)"
],
[
"Lingual a.",
"Lingual a.: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk"
]
],
"ap": "<b>Occipital a.</b><br>มาจาก: ECA — posterior<br>เลี้ยง: หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)<br>⚠️ ผิดปกติ: Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus<br>🧠 O"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Posterior auricular a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — posterior (เหนือ occipital)",
"ถูก — เลี้ยง หลังหู, scalp; stylomastoid a. → CN VII + middle ear"
],
[
"ECA — terminal (เล็กกว่า) ใน parotid",
"นี่คือ origin ของ Superficial temporal a."
],
[
"ECA — posterior",
"นี่คือ origin ของ Occipital a."
],
[
"ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle",
"นี่คือ origin ของ Maxillary a."
]
],
"ap": "<b>Posterior auricular a.</b><br>มาจาก: ECA — posterior (เหนือ occipital)<br>เลี้ยง: หลังหู, scalp; stylomastoid a. → CN VII + middle ear<br>⚠️ ผิดปกติ: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy<br>🧠 P"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Posterior auricular a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"หลังหู, scalp; stylomastoid a. → CN VII + middle ear",
"ถูก — มาจาก ECA — posterior (เหนือ occipital)"
],
[
"Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.",
"นี่คือ territory ของ Superficial temporal a."
],
[
"ลิ้น, floor of mouth, sublingual gland",
"นี่คือ territory ของ Lingual a."
],
[
"หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)",
"นี่คือ territory ของ Occipital a."
]
],
"ap": "<b>Posterior auricular a.</b><br>มาจาก: ECA — posterior (เหนือ occipital)<br>เลี้ยง: หลังหู, scalp; stylomastoid a. → CN VII + middle ear<br>⚠️ ผิดปกติ: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy<br>🧠 P"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“หลังหู, scalp; stylomastoid a. → CN VII + middle ear”</i>",
"o": [
[
"Posterior auricular a.",
"ถูก — มาจาก ECA — posterior (เหนือ occipital)"
],
[
"Transverse facial a.",
"Transverse facial a. เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
],
[
"Facial a.",
"Facial a. เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
],
[
"Superficial temporal a.",
"Superficial temporal a. เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
]
],
"ap": "<b>Posterior auricular a.</b><br>มาจาก: ECA — posterior (เหนือ occipital)<br>เลี้ยง: หลังหู, scalp; stylomastoid a. → CN VII + middle ear<br>⚠️ ผิดปกติ: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy<br>🧠 P"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Posterior auricular a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy",
"ถูก"
],
[
"Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)",
"นี่คือของ Ascending pharyngeal a."
],
[
"Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk",
"นี่คือของ Lingual a."
],
[
"Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass",
"นี่คือของ Superficial temporal a."
]
],
"ap": "<b>Posterior auricular a.</b><br>มาจาก: ECA — posterior (เหนือ occipital)<br>เลี้ยง: หลังหู, scalp; stylomastoid a. → CN VII + middle ear<br>⚠️ ผิดปกติ: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy<br>🧠 P"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy”</i>",
"o": [
[
"Posterior auricular a.",
"ถูก — Posterior auricular a. เลี้ยง หลังหู, scalp; stylomastoid a. → CN VII + middle ear"
],
[
"Superficial temporal a.",
"Superficial temporal a.: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a.: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)"
],
[
"Lingual a.",
"Lingual a.: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk"
]
],
"ap": "<b>Posterior auricular a.</b><br>มาจาก: ECA — posterior (เหนือ occipital)<br>เลี้ยง: หลังหู, scalp; stylomastoid a. → CN VII + middle ear<br>⚠️ ผิดปกติ: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy<br>🧠 P"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Maxillary a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle",
"ถูก — เลี้ยง Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)"
],
[
"ECA — anterior ระดับ hyoid",
"นี่คือ origin ของ Lingual a."
],
[
"ECA — posterior (เหนือ occipital)",
"นี่คือ origin ของ Posterior auricular a."
],
[
"ECA — anterior (เหนือ lingual)",
"นี่คือ origin ของ Facial a."
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Maxillary a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)",
"ถูก — มาจาก ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle"
],
[
"หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)",
"นี่คือ territory ของ Occipital a."
],
[
"Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.",
"นี่คือ territory ของ Superficial temporal a."
],
[
"Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII",
"นี่คือ territory ของ Ascending pharyngeal a."
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)”</i>",
"o": [
[
"Maxillary a.",
"ถูก — มาจาก ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a. เลี้ยง Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII"
],
[
"Lingual a.",
"Lingual a. เลี้ยง ลิ้น, floor of mouth, sublingual gland"
],
[
"Posterior auricular a.",
"Posterior auricular a. เลี้ยง หลังหู, scalp; stylomastoid a. → CN VII + middle ear"
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Maxillary a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Infratemporal → pterygopalatine fossa",
"ถูก"
],
[
"วิ่งลึกต่อ hyoglossus",
"นี่คือทางของ Lingual a."
],
[
"ขนาน zygomatic arch",
"นี่คือทางของ Transverse facial a."
],
[
"Jugular foramen, hypoglossal canal",
"นี่คือทางของ Ascending pharyngeal a."
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Maxillary a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Posterior epistaxis → embolize distal maxillary/sphenopalatine",
"ถูก"
],
[
"Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass",
"นี่คือของ Superficial temporal a."
],
[
"Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy",
"นี่คือของ Superior thyroid a."
],
[
"Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed",
"นี่คือของ Facial a."
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Posterior epistaxis → embolize distal maxillary/sphenopalatine”</i>",
"o": [
[
"Maxillary a.",
"ถูก — Maxillary a. เลี้ยง Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)"
],
[
"Superior thyroid a.",
"Superior thyroid a.: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy"
],
[
"Occipital a.",
"Occipital a.: Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus"
],
[
"Lingual a.",
"Lingual a.: Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk"
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Superficial temporal a.</b> แยกมาจากอะไร?",
"o": [
[
"ECA — terminal (เล็กกว่า) ใน parotid",
"ถูก — เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
],
[
"ECA — branch แรก, anterior",
"นี่คือ origin ของ Superior thyroid a."
],
[
"ECA — posterior (เหนือ occipital)",
"นี่คือ origin ของ Posterior auricular a."
],
[
"ECA — anterior (เหนือ lingual)",
"นี่คือ origin ของ Facial a."
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Superficial temporal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.",
"ถูก — มาจาก ECA — terminal (เล็กกว่า) ใน parotid"
],
[
"Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII",
"นี่คือ territory ของ Ascending pharyngeal a."
],
[
"หลังหู, scalp; stylomastoid a. → CN VII + middle ear",
"นี่คือ territory ของ Posterior auricular a."
],
[
"หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)",
"นี่คือ territory ของ Occipital a."
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.”</i>",
"o": [
[
"Superficial temporal a.",
"ถูก — มาจาก ECA — terminal (เล็กกว่า) ใน parotid"
],
[
"Occipital a.",
"Occipital a. เลี้ยง หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)"
],
[
"Posterior auricular a.",
"Posterior auricular a. เลี้ยง หลังหู, scalp; stylomastoid a. → CN VII + middle ear"
],
[
"Lingual a.",
"Lingual a. เลี้ยง ลิ้น, floor of mouth, sublingual gland"
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Superficial temporal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"หน้าหู ข้าม zygomatic arch",
"ถูก"
],
[
"วิ่งลึกต่อ hyoglossus",
"นี่คือทางของ Lingual a."
],
[
"ข้ามขอบ mandible หน้า masseter",
"นี่คือทางของ Facial a."
],
[
"Jugular foramen, hypoglossal canal",
"นี่คือทางของ Ascending pharyngeal a."
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Superficial temporal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass",
"ถูก"
],
[
"Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus",
"นี่คือของ Occipital a."
],
[
"Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk",
"นี่คือของ Lingual a."
],
[
"Posterior epistaxis → embolize distal maxillary/sphenopalatine",
"นี่คือของ Maxillary a."
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass”</i>",
"o": [
[
"Superficial temporal a.",
"ถูก — Superficial temporal a. เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
],
[
"Facial a.",
"Facial a.: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a.: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)"
],
[
"Maxillary a.",
"Maxillary a.: Posterior epistaxis → embolize distal maxillary/sphenopalatine"
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Transverse facial a.</b> แยกมาจากอะไร?",
"o": [
[
"Superficial temporal a. (ใน parotid)",
"ถูก — เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
],
[
"ECA — anterior ระดับ hyoid",
"นี่คือ origin ของ Lingual a."
],
[
"ECA — medial/posterior surface (เล็กสุด)",
"นี่คือ origin ของ Ascending pharyngeal a."
],
[
"ECA — terminal (เล็กกว่า) ใน parotid",
"นี่คือ origin ของ Superficial temporal a."
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Transverse facial a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma",
"ถูก — มาจาก Superficial temporal a. (ใน parotid)"
],
[
"Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.",
"นี่คือ territory ของ Superficial temporal a."
],
[
"Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)",
"นี่คือ territory ของ Maxillary a."
],
[
"Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII",
"นี่คือ territory ของ Ascending pharyngeal a."
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation"
},
{
"p": "a",
"t": "ECA branches",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma”</i>",
"o": [
[
"Transverse facial a.",
"ถูก — มาจาก Superficial temporal a. (ใน parotid)"
],
[
"Ascending pharyngeal a.",
"Ascending pharyngeal a. เลี้ยง Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII"
],
[
"Superficial temporal a.",
"Superficial temporal a. เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
],
[
"Facial a.",
"Facial a. เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation"
},
{
"p": "a",
"t": "ECA branches",
"q": "<b>Transverse facial a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ขนาน zygomatic arch",
"ถูก"
],
[
"ข้ามขอบ mandible หน้า masseter",
"นี่คือทางของ Facial a."
],
[
"Infratemporal → pterygopalatine fossa",
"นี่คือทางของ Maxillary a."
],
[
"Jugular foramen, hypoglossal canal",
"นี่คือทางของ Ascending pharyngeal a."
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation"
},
{
"p": "a",
"t": "ECA branches",
"q": "ถ้า <b>Transverse facial a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder parotid/facial vascular malformation",
"ถูก"
],
[
"Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy",
"นี่คือของ Superior thyroid a."
],
[
"Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass",
"นี่คือของ Superficial temporal a."
],
[
"Posterior epistaxis → embolize distal maxillary/sphenopalatine",
"นี่คือของ Maxillary a."
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation"
},
{
"p": "a",
"t": "ECA branches",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder parotid/facial vascular malformation”</i>",
"o": [
[
"Transverse facial a.",
"ถูก — Transverse facial a. เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
],
[
"Superior thyroid a.",
"Superior thyroid a.: Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy"
],
[
"Facial a.",
"Facial a.: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed"
],
[
"Posterior auricular a.",
"Posterior auricular a.: Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy"
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Middle meningeal a. (MMA)</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary a. — 1st (mandibular) part",
"ถูก — เลี้ยง Dura middle cranial fossa + convexity, calvarium"
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Anterior tympanic & deep auricular a."
],
[
"Maxillary 3rd part (หรือ petrous ICA)",
"นี่คือ origin ของ Artery of pterygoid canal (vidian a.)"
],
[
"Maxillary 3rd part",
"นี่คือ origin ของ Infraorbital a."
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Middle meningeal a. (MMA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Dura middle cranial fossa + convexity, calvarium",
"ถูก — มาจาก Maxillary a. — 1st (mandibular) part"
],
[
"Hard + soft palate (greater/lesser palatine a.)",
"นี่คือ territory ของ Descending palatine a."
],
[
"Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน",
"นี่คือ territory ของ Infraorbital a."
],
[
"EAC, tympanic membrane, middle ear",
"นี่คือ territory ของ Anterior tympanic & deep auricular a."
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Dura middle cranial fossa + convexity, calvarium”</i>",
"o": [
[
"Middle meningeal a. (MMA)",
"ถูก — มาจาก Maxillary a. — 1st (mandibular) part"
],
[
"Muscular branches of 2nd part",
"Muscular branches of 2nd part เลี้ยง กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator"
],
[
"Infraorbital a.",
"Infraorbital a. เลี้ยง Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน"
],
[
"Descending palatine a.",
"Descending palatine a. เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Middle meningeal a. (MMA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Foramen spinosum",
"ถูก"
],
[
"Alveolar foramina ที่ maxillary tuberosity",
"นี่คือทางของ Posterior superior alveolar a."
],
[
"Petrotympanic fissure (anterior tympanic)",
"นี่คือทางของ Anterior tympanic & deep auricular a."
],
[
"Pterygoid (vidian) canal",
"นี่คือทางของ Artery of pterygoid canal (vidian a.)"
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Middle meningeal a. (MMA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"EDH (anterior branch ใต้ pterion); feeder meningioma & DAVF; recurrent meningeal br. ต่อ ophthalmic",
"ถูก"
],
[
"Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"นี่คือของ Accessory meningeal a."
],
[
"Anastomosis กับ sphenopalatine ที่ incisive canal",
"นี่คือของ Descending palatine a."
],
[
"ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"นี่คือของ Artery of pterygoid canal (vidian a.)"
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic”</i>",
"o": [
[
"Middle meningeal a. (MMA)",
"ถูก — Middle meningeal a. (MMA) เลี้ยง Dura middle cranial fossa + convexity, calvarium"
],
[
"Descending palatine a.",
"Descending palatine a.: Anastomosis กับ sphenopalatine ที่ incisive canal"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.): ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
],
[
"Anterior tympanic & deep auricular a.",
"Anterior tympanic & deep auricular a.: Minor feeder ของ glomus tympanicum"
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Accessory meningeal a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 1st part (หรือจาก MMA)",
"ถูก — เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Maxillary a. — 1st (mandibular) part",
"นี่คือ origin ของ Middle meningeal a. (MMA)"
],
[
"Maxillary 3rd part",
"นี่คือ origin ของ Infraorbital a."
],
[
"Maxillary 2nd (pterygoid) part",
"นี่คือ origin ของ Muscular branches of 2nd part"
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Accessory meningeal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Trigeminal ganglion, cavernous sinus region, pterygoid muscles",
"ถูก — มาจาก Maxillary 1st part (หรือจาก MMA)"
],
[
"Nasal cavity lateral wall + septum",
"นี่คือ territory ของ Sphenopalatine a."
],
[
"Pharynx ส่วนบน, eustachian tube, sphenoid sinus",
"นี่คือ territory ของ Artery of pterygoid canal (vidian a.)"
],
[
"Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน",
"นี่คือ territory ของ Infraorbital a."
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Trigeminal ganglion, cavernous sinus region, pterygoid muscles”</i>",
"o": [
[
"Accessory meningeal a.",
"ถูก — มาจาก Maxillary 1st part (หรือจาก MMA)"
],
[
"Anterior tympanic & deep auricular a.",
"Anterior tympanic & deep auricular a. เลี้ยง EAC, tympanic membrane, middle ear"
],
[
"Descending palatine a.",
"Descending palatine a. เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Accessory meningeal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Foramen ovale",
"ถูก"
],
[
"Inferior orbital fissure → infraorbital canal → foramen",
"นี่คือทางของ Infraorbital a."
],
[
"Foramen spinosum",
"นี่คือทางของ Middle meningeal a. (MMA)"
],
[
"Alveolar foramina ที่ maxillary tuberosity",
"นี่คือทางของ Posterior superior alveolar a."
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Accessory meningeal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"ถูก"
],
[
"Minor feeder ของ glomus tympanicum",
"นี่คือของ Anterior tympanic & deep auricular a."
],
[
"ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"นี่คือของ Artery of pterygoid canal (vidian a.)"
],
[
"Feeder masticator space tumor/AVM",
"นี่คือของ Muscular branches of 2nd part"
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA”</i>",
"o": [
[
"Accessory meningeal a.",
"ถูก — Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a.: Bleeding ใน maxillary sinus surgery"
],
[
"Anterior tympanic & deep auricular a.",
"Anterior tympanic & deep auricular a.: Minor feeder ของ glomus tympanicum"
],
[
"Descending palatine a.",
"Descending palatine a.: Anastomosis กับ sphenopalatine ที่ incisive canal"
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Inferior alveolar a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 1st part",
"ถูก — เลี้ยง ฟันล่าง, mandible, คาง (mental a.); mylohyoid br."
],
[
"Maxillary 2nd (pterygoid) part",
"นี่คือ origin ของ Muscular branches of 2nd part"
],
[
"Maxillary 3rd part — terminal branch",
"นี่คือ origin ของ Sphenopalatine a."
],
[
"Maxillary 1st part (หรือจาก MMA)",
"นี่คือ origin ของ Accessory meningeal a."
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Inferior alveolar a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.",
"ถูก — มาจาก Maxillary 1st part"
],
[
"ฟันกรามบน/premolar, maxillary sinus mucosa",
"นี่คือ territory ของ Posterior superior alveolar a."
],
[
"Pharynx ส่วนบน, eustachian tube, sphenoid sinus",
"นี่คือ territory ของ Artery of pterygoid canal (vidian a.)"
],
[
"Hard + soft palate (greater/lesser palatine a.)",
"นี่คือ territory ของ Descending palatine a."
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.”</i>",
"o": [
[
"Inferior alveolar a.",
"ถูก — มาจาก Maxillary 1st part"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.) เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Inferior alveolar a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Mandibular foramen → mandibular canal → mental foramen",
"ถูก"
],
[
"Sphenopalatine foramen",
"นี่คือทางของ Sphenopalatine a."
],
[
"Petrotympanic fissure (anterior tympanic)",
"นี่คือทางของ Anterior tympanic & deep auricular a."
],
[
"Inferior orbital fissure → infraorbital canal → foramen",
"นี่คือทางของ Infraorbital a."
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Inferior alveolar a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Bleeding หลัง mandibular surgery/extraction",
"ถูก"
],
[
"Bleeding ใน maxillary sinus surgery",
"นี่คือของ Posterior superior alveolar a."
],
[
"Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"นี่คือของ Accessory meningeal a."
],
[
"Minor feeder ของ glomus tympanicum",
"นี่คือของ Anterior tympanic & deep auricular a."
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Bleeding หลัง mandibular surgery/extraction”</i>",
"o": [
[
"Inferior alveolar a.",
"ถูก — Inferior alveolar a. เลี้ยง ฟันล่าง, mandible, คาง (mental a.); mylohyoid br."
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a.: Bleeding ใน maxillary sinus surgery"
],
[
"Sphenopalatine a.",
"Sphenopalatine a.: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.): ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Anterior tympanic &amp; deep auricular a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 1st part",
"ถูก — เลี้ยง EAC, tympanic membrane, middle ear"
],
[
"Maxillary 3rd part — terminal branch",
"นี่คือ origin ของ Sphenopalatine a."
],
[
"Maxillary 3rd part",
"นี่คือ origin ของ Infraorbital a."
],
[
"Maxillary 1st part (หรือจาก MMA)",
"นี่คือ origin ของ Accessory meningeal a."
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Anterior tympanic &amp; deep auricular a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"EAC, tympanic membrane, middle ear",
"ถูก — มาจาก Maxillary 1st part"
],
[
"Nasal cavity lateral wall + septum",
"นี่คือ territory ของ Sphenopalatine a."
],
[
"Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน",
"นี่คือ territory ของ Infraorbital a."
],
[
"Trigeminal ganglion, cavernous sinus region, pterygoid muscles",
"นี่คือ territory ของ Accessory meningeal a."
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“EAC, tympanic membrane, middle ear”</i>",
"o": [
[
"Anterior tympanic & deep auricular a.",
"ถูก — มาจาก Maxillary 1st part"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
],
[
"Descending palatine a.",
"Descending palatine a. เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Anterior tympanic &amp; deep auricular a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Petrotympanic fissure (anterior tympanic)",
"ถูก"
],
[
"Alveolar foramina ที่ maxillary tuberosity",
"นี่คือทางของ Posterior superior alveolar a."
],
[
"Pterygoid (vidian) canal",
"นี่คือทางของ Artery of pterygoid canal (vidian a.)"
],
[
"Mandibular foramen → mandibular canal → mental foramen",
"นี่คือทางของ Inferior alveolar a."
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Anterior tympanic &amp; deep auricular a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Minor feeder ของ glomus tympanicum",
"ถูก"
],
[
"Feeder masticator space tumor/AVM",
"นี่คือของ Muscular branches of 2nd part"
],
[
"ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"นี่คือของ Artery of pterygoid canal (vidian a.)"
],
[
"Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma",
"นี่คือของ Sphenopalatine a."
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Minor feeder ของ glomus tympanicum”</i>",
"o": [
[
"Anterior tympanic & deep auricular a.",
"ถูก — Anterior tympanic & deep auricular a. เลี้ยง EAC, tympanic membrane, middle ear"
],
[
"Muscular branches of 2nd part",
"Muscular branches of 2nd part: Feeder masticator space tumor/AVM"
],
[
"Descending palatine a.",
"Descending palatine a.: Anastomosis กับ sphenopalatine ที่ incisive canal"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.): ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Muscular branches of 2nd part</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 2nd (pterygoid) part",
"ถูก — เลี้ยง กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator"
],
[
"Maxillary 3rd (pterygopalatine) part",
"นี่คือ origin ของ Posterior superior alveolar a."
],
[
"Maxillary 3rd part",
"นี่คือ origin ของ Infraorbital a."
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Inferior alveolar a."
]
],
"ap": "<b>Muscular branches of 2nd part</b><br>มาจาก: Maxillary 2nd (pterygoid) part<br>เลี้ยง: กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator<br>⚠️ ผิดปกติ: Feeder masticator space tumor/AVM<br>🧠 2nd part = กล้ามเนื้อเคี้ยว"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Muscular branches of 2nd part</b> เลี้ยงบริเวณใด?",
"o": [
[
"กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator",
"ถูก — มาจาก Maxillary 2nd (pterygoid) part"
],
[
"Hard + soft palate (greater/lesser palatine a.)",
"นี่คือ territory ของ Descending palatine a."
],
[
"Trigeminal ganglion, cavernous sinus region, pterygoid muscles",
"นี่คือ territory ของ Accessory meningeal a."
],
[
"EAC, tympanic membrane, middle ear",
"นี่คือ territory ของ Anterior tympanic & deep auricular a."
]
],
"ap": "<b>Muscular branches of 2nd part</b><br>มาจาก: Maxillary 2nd (pterygoid) part<br>เลี้ยง: กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator<br>⚠️ ผิดปกติ: Feeder masticator space tumor/AVM<br>🧠 2nd part = กล้ามเนื้อเคี้ยว"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator”</i>",
"o": [
[
"Muscular branches of 2nd part",
"ถูก — มาจาก Maxillary 2nd (pterygoid) part"
],
[
"Inferior alveolar a.",
"Inferior alveolar a. เลี้ยง ฟันล่าง, mandible, คาง (mental a.); mylohyoid br."
],
[
"Descending palatine a.",
"Descending palatine a. เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.) เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
]
],
"ap": "<b>Muscular branches of 2nd part</b><br>มาจาก: Maxillary 2nd (pterygoid) part<br>เลี้ยง: กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator<br>⚠️ ผิดปกติ: Feeder masticator space tumor/AVM<br>🧠 2nd part = กล้ามเนื้อเคี้ยว"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Muscular branches of 2nd part</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder masticator space tumor/AVM",
"ถูก"
],
[
"Bleeding หลัง mandibular surgery/extraction",
"นี่คือของ Inferior alveolar a."
],
[
"Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"นี่คือของ Accessory meningeal a."
],
[
"Anastomosis กับ sphenopalatine ที่ incisive canal",
"นี่คือของ Descending palatine a."
]
],
"ap": "<b>Muscular branches of 2nd part</b><br>มาจาก: Maxillary 2nd (pterygoid) part<br>เลี้ยง: กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator<br>⚠️ ผิดปกติ: Feeder masticator space tumor/AVM<br>🧠 2nd part = กล้ามเนื้อเคี้ยว"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder masticator space tumor/AVM”</i>",
"o": [
[
"Muscular branches of 2nd part",
"ถูก — Muscular branches of 2nd part เลี้ยง กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator"
],
[
"Infraorbital a.",
"Infraorbital a.: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
],
[
"Descending palatine a.",
"Descending palatine a.: Anastomosis กับ sphenopalatine ที่ incisive canal"
],
[
"Middle meningeal a. (MMA)",
"Middle meningeal a. (MMA): EDH (anterior branch ใต้ pterion); feeder meningioma & DAVF; recurrent meningeal br. ต่อ ophthalmic"
]
],
"ap": "<b>Muscular branches of 2nd part</b><br>มาจาก: Maxillary 2nd (pterygoid) part<br>เลี้ยง: กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator<br>⚠️ ผิดปกติ: Feeder masticator space tumor/AVM<br>🧠 2nd part = กล้ามเนื้อเคี้ยว"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Posterior superior alveolar a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 3rd (pterygopalatine) part",
"ถูก — เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
],
[
"Maxillary 3rd part (หรือ petrous ICA)",
"นี่คือ origin ของ Artery of pterygoid canal (vidian a.)"
],
[
"Maxillary a. — 1st (mandibular) part",
"นี่คือ origin ของ Middle meningeal a. (MMA)"
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Inferior alveolar a."
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Posterior superior alveolar a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"ฟันกรามบน/premolar, maxillary sinus mucosa",
"ถูก — มาจาก Maxillary 3rd (pterygopalatine) part"
],
[
"Trigeminal ganglion, cavernous sinus region, pterygoid muscles",
"นี่คือ territory ของ Accessory meningeal a."
],
[
"ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.",
"นี่คือ territory ของ Inferior alveolar a."
],
[
"Pharynx ส่วนบน, eustachian tube, sphenoid sinus",
"นี่คือ territory ของ Artery of pterygoid canal (vidian a.)"
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“ฟันกรามบน/premolar, maxillary sinus mucosa”</i>",
"o": [
[
"Posterior superior alveolar a.",
"ถูก — มาจาก Maxillary 3rd (pterygopalatine) part"
],
[
"Middle meningeal a. (MMA)",
"Middle meningeal a. (MMA) เลี้ยง Dura middle cranial fossa + convexity, calvarium"
],
[
"Inferior alveolar a.",
"Inferior alveolar a. เลี้ยง ฟันล่าง, mandible, คาง (mental a.); mylohyoid br."
],
[
"Accessory meningeal a.",
"Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Posterior superior alveolar a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Alveolar foramina ที่ maxillary tuberosity",
"ถูก"
],
[
"Petrotympanic fissure (anterior tympanic)",
"นี่คือทางของ Anterior tympanic & deep auricular a."
],
[
"Foramen spinosum",
"นี่คือทางของ Middle meningeal a. (MMA)"
],
[
"Sphenopalatine foramen",
"นี่คือทางของ Sphenopalatine a."
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Posterior superior alveolar a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Bleeding ใน maxillary sinus surgery",
"ถูก"
],
[
"Minor feeder ของ glomus tympanicum",
"นี่คือของ Anterior tympanic & deep auricular a."
],
[
"Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma",
"นี่คือของ Sphenopalatine a."
],
[
"ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"นี่คือของ Artery of pterygoid canal (vidian a.)"
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Bleeding ใน maxillary sinus surgery”</i>",
"o": [
[
"Posterior superior alveolar a.",
"ถูก — Posterior superior alveolar a. เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
],
[
"Anterior tympanic & deep auricular a.",
"Anterior tympanic & deep auricular a.: Minor feeder ของ glomus tympanicum"
],
[
"Sphenopalatine a.",
"Sphenopalatine a.: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma"
],
[
"Descending palatine a.",
"Descending palatine a.: Anastomosis กับ sphenopalatine ที่ incisive canal"
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Infraorbital a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 3rd part",
"ถูก — เลี้ยง Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน"
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Anterior tympanic & deep auricular a."
],
[
"Maxillary 3rd part — terminal branch",
"นี่คือ origin ของ Sphenopalatine a."
],
[
"Maxillary 2nd (pterygoid) part",
"นี่คือ origin ของ Muscular branches of 2nd part"
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Infraorbital a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน",
"ถูก — มาจาก Maxillary 3rd part"
],
[
"ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.",
"นี่คือ territory ของ Inferior alveolar a."
],
[
"Pharynx ส่วนบน, eustachian tube, sphenoid sinus",
"นี่คือ territory ของ Artery of pterygoid canal (vidian a.)"
],
[
"Dura middle cranial fossa + convexity, calvarium",
"นี่คือ territory ของ Middle meningeal a. (MMA)"
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน”</i>",
"o": [
[
"Infraorbital a.",
"ถูก — มาจาก Maxillary 3rd part"
],
[
"Middle meningeal a. (MMA)",
"Middle meningeal a. (MMA) เลี้ยง Dura middle cranial fossa + convexity, calvarium"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Infraorbital a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Inferior orbital fissure → infraorbital canal → foramen",
"ถูก"
],
[
"Greater palatine canal",
"นี่คือทางของ Descending palatine a."
],
[
"Pterygoid (vidian) canal",
"นี่คือทางของ Artery of pterygoid canal (vidian a.)"
],
[
"Foramen ovale",
"นี่คือทางของ Accessory meningeal a."
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Infraorbital a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)",
"ถูก"
],
[
"Bleeding ใน maxillary sinus surgery",
"นี่คือของ Posterior superior alveolar a."
],
[
"Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"นี่คือของ Accessory meningeal a."
],
[
"Feeder masticator space tumor/AVM",
"นี่คือของ Muscular branches of 2nd part"
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)”</i>",
"o": [
[
"Infraorbital a.",
"ถูก — Infraorbital a. เลี้ยง Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.): ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
],
[
"Muscular branches of 2nd part",
"Muscular branches of 2nd part: Feeder masticator space tumor/AVM"
],
[
"Middle meningeal a. (MMA)",
"Middle meningeal a. (MMA): EDH (anterior branch ใต้ pterion); feeder meningioma & DAVF; recurrent meningeal br. ต่อ ophthalmic"
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Descending palatine a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 3rd part",
"ถูก — เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Maxillary 3rd part — terminal branch",
"นี่คือ origin ของ Sphenopalatine a."
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Anterior tympanic & deep auricular a."
],
[
"Maxillary 2nd (pterygoid) part",
"นี่คือ origin ของ Muscular branches of 2nd part"
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Descending palatine a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Hard + soft palate (greater/lesser palatine a.)",
"ถูก — มาจาก Maxillary 3rd part"
],
[
"Nasal cavity lateral wall + septum",
"นี่คือ territory ของ Sphenopalatine a."
],
[
"Dura middle cranial fossa + convexity, calvarium",
"นี่คือ territory ของ Middle meningeal a. (MMA)"
],
[
"Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน",
"นี่คือ territory ของ Infraorbital a."
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Hard + soft palate (greater/lesser palatine a.)”</i>",
"o": [
[
"Descending palatine a.",
"ถูก — มาจาก Maxillary 3rd part"
],
[
"Infraorbital a.",
"Infraorbital a. เลี้ยง Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Inferior alveolar a.",
"Inferior alveolar a. เลี้ยง ฟันล่าง, mandible, คาง (mental a.); mylohyoid br."
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Descending palatine a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Greater palatine canal",
"ถูก"
],
[
"Pterygoid (vidian) canal",
"นี่คือทางของ Artery of pterygoid canal (vidian a.)"
],
[
"Foramen spinosum",
"นี่คือทางของ Middle meningeal a. (MMA)"
],
[
"Petrotympanic fissure (anterior tympanic)",
"นี่คือทางของ Anterior tympanic & deep auricular a."
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Descending palatine a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anastomosis กับ sphenopalatine ที่ incisive canal",
"ถูก"
],
[
"Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)",
"นี่คือของ Infraorbital a."
],
[
"EDH (anterior branch ใต้ pterion); feeder meningioma & DAVF; recurrent meningeal br. ต่อ ophthalmic",
"นี่คือของ Middle meningeal a. (MMA)"
],
[
"Minor feeder ของ glomus tympanicum",
"นี่คือของ Anterior tympanic & deep auricular a."
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anastomosis กับ sphenopalatine ที่ incisive canal”</i>",
"o": [
[
"Descending palatine a.",
"ถูก — Descending palatine a. เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a.: Bleeding ใน maxillary sinus surgery"
],
[
"Sphenopalatine a.",
"Sphenopalatine a.: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma"
],
[
"Muscular branches of 2nd part",
"Muscular branches of 2nd part: Feeder masticator space tumor/AVM"
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Artery of pterygoid canal (vidian a.)</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 3rd part (หรือ petrous ICA)",
"ถูก — เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Inferior alveolar a."
],
[
"Maxillary a. — 1st (mandibular) part",
"นี่คือ origin ของ Middle meningeal a. (MMA)"
],
[
"Maxillary 3rd (pterygopalatine) part",
"นี่คือ origin ของ Posterior superior alveolar a."
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Artery of pterygoid canal (vidian a.)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Pharynx ส่วนบน, eustachian tube, sphenoid sinus",
"ถูก — มาจาก Maxillary 3rd part (หรือ petrous ICA)"
],
[
"ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.",
"นี่คือ territory ของ Inferior alveolar a."
],
[
"ฟันกรามบน/premolar, maxillary sinus mucosa",
"นี่คือ territory ของ Posterior superior alveolar a."
],
[
"Nasal cavity lateral wall + septum",
"นี่คือ territory ของ Sphenopalatine a."
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Pharynx ส่วนบน, eustachian tube, sphenoid sinus”</i>",
"o": [
[
"Artery of pterygoid canal (vidian a.)",
"ถูก — มาจาก Maxillary 3rd part (หรือ petrous ICA)"
],
[
"Descending palatine a.",
"Descending palatine a. เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Sphenopalatine a.",
"Sphenopalatine a. เลี้ยง Nasal cavity lateral wall + septum"
],
[
"Muscular branches of 2nd part",
"Muscular branches of 2nd part เลี้ยง กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator"
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Artery of pterygoid canal (vidian a.)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Pterygoid (vidian) canal",
"ถูก"
],
[
"Foramen ovale",
"นี่คือทางของ Accessory meningeal a."
],
[
"Mandibular foramen → mandibular canal → mental foramen",
"นี่คือทางของ Inferior alveolar a."
],
[
"Petrotympanic fissure (anterior tympanic)",
"นี่คือทางของ Anterior tympanic & deep auricular a."
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Artery of pterygoid canal (vidian a.)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"ถูก"
],
[
"Feeder masticator space tumor/AVM",
"นี่คือของ Muscular branches of 2nd part"
],
[
"Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"นี่คือของ Accessory meningeal a."
],
[
"Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)",
"นี่คือของ Infraorbital a."
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA”</i>",
"o": [
[
"Artery of pterygoid canal (vidian a.)",
"ถูก — Artery of pterygoid canal (vidian a.) เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Accessory meningeal a.",
"Accessory meningeal a.: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA"
],
[
"Infraorbital a.",
"Infraorbital a.: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)"
],
[
"Inferior alveolar a.",
"Inferior alveolar a.: Bleeding หลัง mandibular surgery/extraction"
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Sphenopalatine a.</b> แยกมาจากอะไร?",
"o": [
[
"Maxillary 3rd part — terminal branch",
"ถูก — เลี้ยง Nasal cavity lateral wall + septum"
],
[
"Maxillary 1st part (หรือจาก MMA)",
"นี่คือ origin ของ Accessory meningeal a."
],
[
"Maxillary 1st part",
"นี่คือ origin ของ Inferior alveolar a."
],
[
"Maxillary a. — 1st (mandibular) part",
"นี่คือ origin ของ Middle meningeal a. (MMA)"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Sphenopalatine a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Nasal cavity lateral wall + septum",
"ถูก — มาจาก Maxillary 3rd part — terminal branch"
],
[
"Hard + soft palate (greater/lesser palatine a.)",
"นี่คือ territory ของ Descending palatine a."
],
[
"Trigeminal ganglion, cavernous sinus region, pterygoid muscles",
"นี่คือ territory ของ Accessory meningeal a."
],
[
"Pharynx ส่วนบน, eustachian tube, sphenoid sinus",
"นี่คือ territory ของ Artery of pterygoid canal (vidian a.)"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Nasal cavity lateral wall + septum”</i>",
"o": [
[
"Sphenopalatine a.",
"ถูก — มาจาก Maxillary 3rd part — terminal branch"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.) เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "<b>Sphenopalatine a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Sphenopalatine foramen",
"ถูก"
],
[
"Foramen ovale",
"นี่คือทางของ Accessory meningeal a."
],
[
"Alveolar foramina ที่ maxillary tuberosity",
"นี่คือทางของ Posterior superior alveolar a."
],
[
"Pterygoid (vidian) canal",
"นี่คือทางของ Artery of pterygoid canal (vidian a.)"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ถ้า <b>Sphenopalatine a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma",
"ถูก"
],
[
"EDH (anterior branch ใต้ pterion); feeder meningioma & DAVF; recurrent meningeal br. ต่อ ophthalmic",
"นี่คือของ Middle meningeal a. (MMA)"
],
[
"Bleeding หลัง mandibular surgery/extraction",
"นี่คือของ Inferior alveolar a."
],
[
"Feeder masticator space tumor/AVM",
"นี่คือของ Muscular branches of 2nd part"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;"
},
{
"p": "a",
"t": "Maxillary a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma”</i>",
"o": [
[
"Sphenopalatine a.",
"ถูก — Sphenopalatine a. เลี้ยง Nasal cavity lateral wall + septum"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a.: Bleeding ใน maxillary sinus surgery"
],
[
"Muscular branches of 2nd part",
"Muscular branches of 2nd part: Feeder masticator space tumor/AVM"
],
[
"Descending palatine a.",
"Descending palatine a.: Anastomosis กับ sphenopalatine ที่ incisive canal"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Internal carotid a. (ICA)</b> แยกมาจากอะไร?",
"o": [
[
"CCA bifurcation (C3–C4), posterolateral",
"ถูก — เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
],
[
"ICA C7 (communicating segment)",
"นี่คือ origin ของ Posterior communicating a. (PCom)"
],
[
"Cavernous ICA (C4) — lateral",
"นี่คือ origin ของ Inferolateral trunk (ILT)"
],
[
"ICA C7 — distal ต่อ PCom",
"นี่คือ origin ของ Anterior choroidal a. (AChA)"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Internal carotid a. (ICA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)",
"ถูก — มาจาก CCA bifurcation (C3–C4), posterolateral"
],
[
"Middle ear",
"นี่คือ territory ของ Caroticotympanic a."
],
[
"CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus",
"นี่คือ territory ของ Inferolateral trunk (ILT)"
],
[
"Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn",
"นี่คือ territory ของ Anterior choroidal a. (AChA)"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)”</i>",
"o": [
[
"Internal carotid a. (ICA)",
"ถูก — มาจาก CCA bifurcation (C3–C4), posterolateral"
],
[
"Caroticotympanic a.",
"Caroticotympanic a. เลี้ยง Middle ear"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom) เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"Superior hypophyseal a.",
"Superior hypophyseal a. เลี้ยง Pituitary stalk, anterior pituitary, optic chiasm/nerve"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Internal carotid a. (ICA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus",
"ถูก"
],
[
"Caroticotympanic canaliculus",
"นี่คือทางของ Caroticotympanic a."
],
[
"Optic canal (ใต้ optic nerve)",
"นี่คือทางของ Ophthalmic a."
],
[
"Cribriform plate",
"นี่คือทางของ Anterior meningeal a."
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Internal carotid a. (ICA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner",
"ถูก"
],
[
"AChA infarct → hemiparesis + hemisensory + homonymous hemianopia",
"นี่คือของ Anterior choroidal a. (AChA)"
],
[
"Enlarged ใน tentorial meningioma / DAVF / CCF",
"นี่คือของ Meningohypophyseal trunk (MHT)"
],
[
"Superior hypophyseal aneurysm → visual field defect",
"นี่คือของ Superior hypophyseal a."
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C"
},
{
"p": "a",
"t": "ICA segments",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner”</i>",
"o": [
[
"Internal carotid a. (ICA)",
"ถูก — Internal carotid a. (ICA) เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom): PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum < 3 mm"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA): AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
],
[
"Inferolateral trunk (ILT)",
"Inferolateral trunk (ILT): Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Caroticotympanic a.</b> แยกมาจากอะไร?",
"o": [
[
"Petrous ICA (C2)",
"ถูก — เลี้ยง Middle ear"
],
[
"ICA ophthalmic segment (C6) — medial",
"นี่คือ origin ของ Superior hypophyseal a."
],
[
"ICA C7 — distal ต่อ PCom",
"นี่คือ origin ของ Anterior choroidal a. (AChA)"
],
[
"ICA C7 (communicating segment)",
"นี่คือ origin ของ Posterior communicating a. (PCom)"
]
],
"ap": "<b>Caroticotympanic a.</b><br>มาจาก: Petrous ICA (C2)<br>เลี้ยง: Middle ear<br>ทางเดิน/รู: Caroticotympanic canaliculus<br>⚠️ ผิดปกติ: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Caroticotympanic a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Middle ear",
"ถูก — มาจาก Petrous ICA (C2)"
],
[
"CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus",
"นี่คือ territory ของ Inferolateral trunk (ILT)"
],
[
"Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura",
"นี่คือ territory ของ Meningohypophyseal trunk (MHT)"
],
[
"เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus",
"นี่คือ territory ของ Posterior communicating a. (PCom)"
]
],
"ap": "<b>Caroticotympanic a.</b><br>มาจาก: Petrous ICA (C2)<br>เลี้ยง: Middle ear<br>ทางเดิน/รู: Caroticotympanic canaliculus<br>⚠️ ผิดปกติ: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Middle ear”</i>",
"o": [
[
"Caroticotympanic a.",
"ถูก — มาจาก Petrous ICA (C2)"
],
[
"Superior hypophyseal a.",
"Superior hypophyseal a. เลี้ยง Pituitary stalk, anterior pituitary, optic chiasm/nerve"
],
[
"Inferolateral trunk (ILT)",
"Inferolateral trunk (ILT) เลี้ยง CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus"
],
[
"Meningohypophyseal trunk (MHT)",
"Meningohypophyseal trunk (MHT) เลี้ยง Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura"
]
],
"ap": "<b>Caroticotympanic a.</b><br>มาจาก: Petrous ICA (C2)<br>เลี้ยง: Middle ear<br>ทางเดิน/รู: Caroticotympanic canaliculus<br>⚠️ ผิดปกติ: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Caroticotympanic a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Caroticotympanic canaliculus",
"ถูก"
],
[
"Optic canal (ใต้ optic nerve)",
"นี่คือทางของ Ophthalmic a."
],
[
"Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus",
"นี่คือทางของ Internal carotid a. (ICA)"
],
[
"Cingulate sulcus",
"นี่คือทางของ Callosomarginal a."
]
],
"ap": "<b>Caroticotympanic a.</b><br>มาจาก: Petrous ICA (C2)<br>เลี้ยง: Middle ear<br>ทางเดิน/รู: Caroticotympanic canaliculus<br>⚠️ ผิดปกติ: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Caroticotympanic a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA",
"ถูก"
],
[
"PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum < 3 mm",
"นี่คือของ Posterior communicating a. (PCom)"
],
[
"Enlarged ใน tentorial meningioma / DAVF / CCF",
"นี่คือของ Meningohypophyseal trunk (MHT)"
],
[
"ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner",
"นี่คือของ Internal carotid a. (ICA)"
]
],
"ap": "<b>Caroticotympanic a.</b><br>มาจาก: Petrous ICA (C2)<br>เลี้ยง: Middle ear<br>ทางเดิน/รู: Caroticotympanic canaliculus<br>⚠️ ผิดปกติ: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
},
{
"p": "a",
"t": "ICA segments",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA”</i>",
"o": [
[
"Caroticotympanic a.",
"ถูก — Caroticotympanic a. เลี้ยง Middle ear"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom): PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum < 3 mm"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA): AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
],
[
"Meningohypophyseal trunk (MHT)",
"Meningohypophyseal trunk (MHT): Enlarged ใน tentorial meningioma / DAVF / CCF"
]
],
"ap": "<b>Caroticotympanic a.</b><br>มาจาก: Petrous ICA (C2)<br>เลี้ยง: Middle ear<br>ทางเดิน/รู: Caroticotympanic canaliculus<br>⚠️ ผิดปกติ: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Meningohypophyseal trunk (MHT)</b> แยกมาจากอะไร?",
"o": [
[
"Cavernous ICA (C4) — posterior genu",
"ถูก — เลี้ยง Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura"
],
[
"Cavernous ICA (C4) — lateral",
"นี่คือ origin ของ Inferolateral trunk (ILT)"
],
[
"ICA C7 (communicating segment)",
"นี่คือ origin ของ Posterior communicating a. (PCom)"
],
[
"ICA ophthalmic segment (C6) — medial",
"นี่คือ origin ของ Superior hypophyseal a."
]
],
"ap": "<b>Meningohypophyseal trunk (MHT)</b><br>มาจาก: Cavernous ICA (C4) — posterior genu<br>เลี้ยง: Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura<br>⚠️ ผิดปกติ: Enlarged ใน tentorial meningioma / DAVF / CCF"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Meningohypophyseal trunk (MHT)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura",
"ถูก — มาจาก Cavernous ICA (C4) — posterior genu"
],
[
"CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus",
"นี่คือ territory ของ Inferolateral trunk (ILT)"
],
[
"Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa",
"นี่คือ territory ของ Ophthalmic a."
],
[
"Pituitary stalk, anterior pituitary, optic chiasm/nerve",
"นี่คือ territory ของ Superior hypophyseal a."
]
],
"ap": "<b>Meningohypophyseal trunk (MHT)</b><br>มาจาก: Cavernous ICA (C4) — posterior genu<br>เลี้ยง: Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura<br>⚠️ ผิดปกติ: Enlarged ใน tentorial meningioma / DAVF / CCF"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura”</i>",
"o": [
[
"Meningohypophyseal trunk (MHT)",
"ถูก — มาจาก Cavernous ICA (C4) — posterior genu"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA) เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
],
[
"Caroticotympanic a.",
"Caroticotympanic a. เลี้ยง Middle ear"
],
[
"Inferolateral trunk (ILT)",
"Inferolateral trunk (ILT) เลี้ยง CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus"
]
],
"ap": "<b>Meningohypophyseal trunk (MHT)</b><br>มาจาก: Cavernous ICA (C4) — posterior genu<br>เลี้ยง: Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura<br>⚠️ ผิดปกติ: Enlarged ใน tentorial meningioma / DAVF / CCF"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Meningohypophyseal trunk (MHT)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Enlarged ใน tentorial meningioma / DAVF / CCF",
"ถูก"
],
[
"ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA",
"นี่คือของ Caroticotympanic a."
],
[
"Superior hypophyseal aneurysm → visual field defect",
"นี่คือของ Superior hypophyseal a."
],
[
"Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)",
"นี่คือของ Ophthalmic a."
]
],
"ap": "<b>Meningohypophyseal trunk (MHT)</b><br>มาจาก: Cavernous ICA (C4) — posterior genu<br>เลี้ยง: Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura<br>⚠️ ผิดปกติ: Enlarged ใน tentorial meningioma / DAVF / CCF"
},
{
"p": "a",
"t": "ICA segments",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Enlarged ใน tentorial meningioma / DAVF / CCF”</i>",
"o": [
[
"Meningohypophyseal trunk (MHT)",
"ถูก — Meningohypophyseal trunk (MHT) เลี้ยง Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura"
],
[
"Internal carotid a. (ICA)",
"Internal carotid a. (ICA): ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA): AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
],
[
"Ophthalmic a.",
"Ophthalmic a.: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
]
],
"ap": "<b>Meningohypophyseal trunk (MHT)</b><br>มาจาก: Cavernous ICA (C4) — posterior genu<br>เลี้ยง: Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura<br>⚠️ ผิดปกติ: Enlarged ใน tentorial meningioma / DAVF / CCF"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Inferolateral trunk (ILT)</b> แยกมาจากอะไร?",
"o": [
[
"Cavernous ICA (C4) — lateral",
"ถูก — เลี้ยง CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus"
],
[
"Petrous ICA (C2)",
"นี่คือ origin ของ Caroticotympanic a."
],
[
"Cavernous ICA (C4) — posterior genu",
"นี่คือ origin ของ Meningohypophyseal trunk (MHT)"
],
[
"ICA C7 — distal ต่อ PCom",
"นี่คือ origin ของ Anterior choroidal a. (AChA)"
]
],
"ap": "<b>Inferolateral trunk (ILT)</b><br>มาจาก: Cavernous ICA (C4) — lateral<br>เลี้ยง: CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus<br>⚠️ ผิดปกติ: Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Inferolateral trunk (ILT)</b> เลี้ยงบริเวณใด?",
"o": [
[
"CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus",
"ถูก — มาจาก Cavernous ICA (C4) — lateral"
],
[
"เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus",
"นี่คือ territory ของ Posterior communicating a. (PCom)"
],
[
"Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura",
"นี่คือ territory ของ Meningohypophyseal trunk (MHT)"
],
[
"Pituitary stalk, anterior pituitary, optic chiasm/nerve",
"นี่คือ territory ของ Superior hypophyseal a."
]
],
"ap": "<b>Inferolateral trunk (ILT)</b><br>มาจาก: Cavernous ICA (C4) — lateral<br>เลี้ยง: CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus<br>⚠️ ผิดปกติ: Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus”</i>",
"o": [
[
"Inferolateral trunk (ILT)",
"ถูก — มาจาก Cavernous ICA (C4) — lateral"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom) เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA) เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
],
[
"Meningohypophyseal trunk (MHT)",
"Meningohypophyseal trunk (MHT) เลี้ยง Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura"
]
],
"ap": "<b>Inferolateral trunk (ILT)</b><br>มาจาก: Cavernous ICA (C4) — lateral<br>เลี้ยง: CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus<br>⚠️ ผิดปกติ: Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Inferolateral trunk (ILT)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)",
"ถูก"
],
[
"AChA infarct → hemiparesis + hemisensory + homonymous hemianopia",
"นี่คือของ Anterior choroidal a. (AChA)"
],
[
"Enlarged ใน tentorial meningioma / DAVF / CCF",
"นี่คือของ Meningohypophyseal trunk (MHT)"
],
[
"Superior hypophyseal aneurysm → visual field defect",
"นี่คือของ Superior hypophyseal a."
]
],
"ap": "<b>Inferolateral trunk (ILT)</b><br>มาจาก: Cavernous ICA (C4) — lateral<br>เลี้ยง: CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus<br>⚠️ ผิดปกติ: Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
},
{
"p": "a",
"t": "ICA segments",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)”</i>",
"o": [
[
"Inferolateral trunk (ILT)",
"ถูก — Inferolateral trunk (ILT) เลี้ยง CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus"
],
[
"Superior hypophyseal a.",
"Superior hypophyseal a.: Superior hypophyseal aneurysm → visual field defect"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom): PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum < 3 mm"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA): AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
]
],
"ap": "<b>Inferolateral trunk (ILT)</b><br>มาจาก: Cavernous ICA (C4) — lateral<br>เลี้ยง: CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus<br>⚠️ ผิดปกติ: Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Superior hypophyseal a.</b> แยกมาจากอะไร?",
"o": [
[
"ICA ophthalmic segment (C6) — medial",
"ถูก — เลี้ยง Pituitary stalk, anterior pituitary, optic chiasm/nerve"
],
[
"ICA C7 (communicating segment)",
"นี่คือ origin ของ Posterior communicating a. (PCom)"
],
[
"ICA C6 — branch intradural แรก, ใต้ optic nerve",
"นี่คือ origin ของ Ophthalmic a."
],
[
"Cavernous ICA (C4) — lateral",
"นี่คือ origin ของ Inferolateral trunk (ILT)"
]
],
"ap": "<b>Superior hypophyseal a.</b><br>มาจาก: ICA ophthalmic segment (C6) — medial<br>เลี้ยง: Pituitary stalk, anterior pituitary, optic chiasm/nerve<br>⚠️ ผิดปกติ: Superior hypophyseal aneurysm → visual field defect"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Superior hypophyseal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Pituitary stalk, anterior pituitary, optic chiasm/nerve",
"ถูก — มาจาก ICA ophthalmic segment (C6) — medial"
],
[
"Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa",
"นี่คือ territory ของ Ophthalmic a."
],
[
"Middle ear",
"นี่คือ territory ของ Caroticotympanic a."
],
[
"เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus",
"นี่คือ territory ของ Posterior communicating a. (PCom)"
]
],
"ap": "<b>Superior hypophyseal a.</b><br>มาจาก: ICA ophthalmic segment (C6) — medial<br>เลี้ยง: Pituitary stalk, anterior pituitary, optic chiasm/nerve<br>⚠️ ผิดปกติ: Superior hypophyseal aneurysm → visual field defect"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Pituitary stalk, anterior pituitary, optic chiasm/nerve”</i>",
"o": [
[
"Superior hypophyseal a.",
"ถูก — มาจาก ICA ophthalmic segment (C6) — medial"
],
[
"Ophthalmic a.",
"Ophthalmic a. เลี้ยง Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom) เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA) เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
]
],
"ap": "<b>Superior hypophyseal a.</b><br>มาจาก: ICA ophthalmic segment (C6) — medial<br>เลี้ยง: Pituitary stalk, anterior pituitary, optic chiasm/nerve<br>⚠️ ผิดปกติ: Superior hypophyseal aneurysm → visual field defect"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Superior hypophyseal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Superior hypophyseal aneurysm → visual field defect",
"ถูก"
],
[
"Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)",
"นี่คือของ Ophthalmic a."
],
[
"Enlarged ใน tentorial meningioma / DAVF / CCF",
"นี่คือของ Meningohypophyseal trunk (MHT)"
],
[
"ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA",
"นี่คือของ Caroticotympanic a."
]
],
"ap": "<b>Superior hypophyseal a.</b><br>มาจาก: ICA ophthalmic segment (C6) — medial<br>เลี้ยง: Pituitary stalk, anterior pituitary, optic chiasm/nerve<br>⚠️ ผิดปกติ: Superior hypophyseal aneurysm → visual field defect"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Ophthalmic a.</b> แยกมาจากอะไร?",
"o": [
[
"ICA C6 — branch intradural แรก, ใต้ optic nerve",
"ถูก — เลี้ยง Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa"
],
[
"ICA ophthalmic segment (C6) — medial",
"นี่คือ origin ของ Superior hypophyseal a."
],
[
"Cavernous ICA (C4) — lateral",
"นี่คือ origin ของ Inferolateral trunk (ILT)"
],
[
"Cavernous ICA (C4) — posterior genu",
"นี่คือ origin ของ Meningohypophyseal trunk (MHT)"
]
],
"ap": "<b>Ophthalmic a.</b><br>มาจาก: ICA C6 — branch intradural แรก, ใต้ optic nerve<br>เลี้ยง: Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa<br>ทางเดิน/รู: Optic canal (ใต้ optic nerve)<br>⚠️ ผิดปกติ: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Ophthalmic a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa",
"ถูก — มาจาก ICA C6 — branch intradural แรก, ใต้ optic nerve"
],
[
"Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn",
"นี่คือ territory ของ Anterior choroidal a. (AChA)"
],
[
"CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus",
"นี่คือ territory ของ Inferolateral trunk (ILT)"
],
[
"เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus",
"นี่คือ territory ของ Posterior communicating a. (PCom)"
]
],
"ap": "<b>Ophthalmic a.</b><br>มาจาก: ICA C6 — branch intradural แรก, ใต้ optic nerve<br>เลี้ยง: Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa<br>ทางเดิน/รู: Optic canal (ใต้ optic nerve)<br>⚠️ ผิดปกติ: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa”</i>",
"o": [
[
"Ophthalmic a.",
"ถูก — มาจาก ICA C6 — branch intradural แรก, ใต้ optic nerve"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom) เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA) เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
],
[
"Internal carotid a. (ICA)",
"Internal carotid a. (ICA) เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
]
],
"ap": "<b>Ophthalmic a.</b><br>มาจาก: ICA C6 — branch intradural แรก, ใต้ optic nerve<br>เลี้ยง: Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa<br>ทางเดิน/รู: Optic canal (ใต้ optic nerve)<br>⚠️ ผิดปกติ: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Ophthalmic a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Optic canal (ใต้ optic nerve)",
"ถูก"
],
[
"Caroticotympanic canaliculus",
"นี่คือทางของ Caroticotympanic a."
],
[
"Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus",
"นี่คือทางของ Internal carotid a. (ICA)"
],
[
"ขอบบน orbit ด้าน medial",
"นี่คือทางของ Supratrochlear (frontal) a."
]
],
"ap": "<b>Ophthalmic a.</b><br>มาจาก: ICA C6 — branch intradural แรก, ใต้ optic nerve<br>เลี้ยง: Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa<br>ทางเดิน/รู: Optic canal (ใต้ optic nerve)<br>⚠️ ผิดปกติ: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Ophthalmic a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)",
"ถูก"
],
[
"PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum < 3 mm",
"นี่คือของ Posterior communicating a. (PCom)"
],
[
"AChA infarct → hemiparesis + hemisensory + homonymous hemianopia",
"นี่คือของ Anterior choroidal a. (AChA)"
],
[
"ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA",
"นี่คือของ Caroticotympanic a."
]
],
"ap": "<b>Ophthalmic a.</b><br>มาจาก: ICA C6 — branch intradural แรก, ใต้ optic nerve<br>เลี้ยง: Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa<br>ทางเดิน/รู: Optic canal (ใต้ optic nerve)<br>⚠️ ผิดปกติ: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Posterior communicating a. (PCom)</b> แยกมาจากอะไร?",
"o": [
[
"ICA C7 (communicating segment)",
"ถูก — เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"ICA ophthalmic segment (C6) — medial",
"นี่คือ origin ของ Superior hypophyseal a."
],
[
"Cavernous ICA (C4) — posterior genu",
"นี่คือ origin ของ Meningohypophyseal trunk (MHT)"
],
[
"ICA C7 — distal ต่อ PCom",
"นี่คือ origin ของ Anterior choroidal a. (AChA)"
]
],
"ap": "<b>Posterior communicating a. (PCom)</b><br>มาจาก: ICA C7 (communicating segment)<br>เลี้ยง: เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus<br>⚠️ ผิดปกติ: PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Posterior communicating a. (PCom)</b> เลี้ยงบริเวณใด?",
"o": [
[
"เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus",
"ถูก — มาจาก ICA C7 (communicating segment)"
],
[
"Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)",
"นี่คือ territory ของ Internal carotid a. (ICA)"
],
[
"Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa",
"นี่คือ territory ของ Ophthalmic a."
],
[
"Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn",
"นี่คือ territory ของ Anterior choroidal a. (AChA)"
]
],
"ap": "<b>Posterior communicating a. (PCom)</b><br>มาจาก: ICA C7 (communicating segment)<br>เลี้ยง: เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus<br>⚠️ ผิดปกติ: PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus”</i>",
"o": [
[
"Posterior communicating a. (PCom)",
"ถูก — มาจาก ICA C7 (communicating segment)"
],
[
"Inferolateral trunk (ILT)",
"Inferolateral trunk (ILT) เลี้ยง CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus"
],
[
"Anterior choroidal a. (AChA)",
"Anterior choroidal a. (AChA) เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
],
[
"Meningohypophyseal trunk (MHT)",
"Meningohypophyseal trunk (MHT) เลี้ยง Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura"
]
],
"ap": "<b>Posterior communicating a. (PCom)</b><br>มาจาก: ICA C7 (communicating segment)<br>เลี้ยง: เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus<br>⚠️ ผิดปกติ: PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Posterior communicating a. (PCom)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum < 3 mm",
"ถูก"
],
[
"Superior hypophyseal aneurysm → visual field defect",
"นี่คือของ Superior hypophyseal a."
],
[
"AChA infarct → hemiparesis + hemisensory + homonymous hemianopia",
"นี่คือของ Anterior choroidal a. (AChA)"
],
[
"Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)",
"นี่คือของ Inferolateral trunk (ILT)"
]
],
"ap": "<b>Posterior communicating a. (PCom)</b><br>มาจาก: ICA C7 (communicating segment)<br>เลี้ยง: เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus<br>⚠️ ผิดปกติ: PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm"
},
{
"p": "a",
"t": "ICA segments",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm”</i>",
"o": [
[
"Posterior communicating a. (PCom)",
"ถูก — Posterior communicating a. (PCom) เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"Superior hypophyseal a.",
"Superior hypophyseal a.: Superior hypophyseal aneurysm → visual field defect"
],
[
"Caroticotympanic a.",
"Caroticotympanic a.: ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA"
],
[
"Inferolateral trunk (ILT)",
"Inferolateral trunk (ILT): Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)"
]
],
"ap": "<b>Posterior communicating a. (PCom)</b><br>มาจาก: ICA C7 (communicating segment)<br>เลี้ยง: เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus<br>⚠️ ผิดปกติ: PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Anterior choroidal a. (AChA)</b> แยกมาจากอะไร?",
"o": [
[
"ICA C7 — distal ต่อ PCom",
"ถูก — เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
],
[
"ICA ophthalmic segment (C6) — medial",
"นี่คือ origin ของ Superior hypophyseal a."
],
[
"ICA C6 — branch intradural แรก, ใต้ optic nerve",
"นี่คือ origin ของ Ophthalmic a."
],
[
"Petrous ICA (C2)",
"นี่คือ origin ของ Caroticotympanic a."
]
],
"ap": "<b>Anterior choroidal a. (AChA)</b><br>มาจาก: ICA C7 — distal ต่อ PCom<br>เลี้ยง: Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn<br>⚠️ ผิดปกติ: AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
},
{
"p": "a",
"t": "ICA segments",
"q": "<b>Anterior choroidal a. (AChA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn",
"ถูก — มาจาก ICA C7 — distal ต่อ PCom"
],
[
"CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus",
"นี่คือ territory ของ Inferolateral trunk (ILT)"
],
[
"Middle ear",
"นี่คือ territory ของ Caroticotympanic a."
],
[
"Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)",
"นี่คือ territory ของ Internal carotid a. (ICA)"
]
],
"ap": "<b>Anterior choroidal a. (AChA)</b><br>มาจาก: ICA C7 — distal ต่อ PCom<br>เลี้ยง: Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn<br>⚠️ ผิดปกติ: AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
},
{
"p": "a",
"t": "ICA segments",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn”</i>",
"o": [
[
"Anterior choroidal a. (AChA)",
"ถูก — มาจาก ICA C7 — distal ต่อ PCom"
],
[
"Internal carotid a. (ICA)",
"Internal carotid a. (ICA) เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
],
[
"Inferolateral trunk (ILT)",
"Inferolateral trunk (ILT) เลี้ยง CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus"
],
[
"Posterior communicating a. (PCom)",
"Posterior communicating a. (PCom) เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
]
],
"ap": "<b>Anterior choroidal a. (AChA)</b><br>มาจาก: ICA C7 — distal ต่อ PCom<br>เลี้ยง: Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn<br>⚠️ ผิดปกติ: AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
},
{
"p": "a",
"t": "ICA segments",
"q": "ถ้า <b>Anterior choroidal a. (AChA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"AChA infarct → hemiparesis + hemisensory + homonymous hemianopia",
"ถูก"
],
[
"Enlarged ใน tentorial meningioma / DAVF / CCF",
"นี่คือของ Meningohypophyseal trunk (MHT)"
],
[
"Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)",
"นี่คือของ Inferolateral trunk (ILT)"
],
[
"ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner",
"นี่คือของ Internal carotid a. (ICA)"
]
],
"ap": "<b>Anterior choroidal a. (AChA)</b><br>มาจาก: ICA C7 — distal ต่อ PCom<br>เลี้ยง: Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn<br>⚠️ ผิดปกติ: AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
},
{
"p": "a",
"t": "ICA segments",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“AChA infarct → hemiparesis + hemisensory + homonymous hemianopia”</i>",
"o": [
[
"Anterior choroidal a. (AChA)",
"ถูก — Anterior choroidal a. (AChA) เลี้ยง Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn"
],
[
"Ophthalmic a.",
"Ophthalmic a.: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)"
],
[
"Meningohypophyseal trunk (MHT)",
"Meningohypophyseal trunk (MHT): Enlarged ใน tentorial meningioma / DAVF / CCF"
],
[
"Superior hypophyseal a.",
"Superior hypophyseal a.: Superior hypophyseal aneurysm → visual field defect"
]
],
"ap": "<b>Anterior choroidal a. (AChA)</b><br>มาจาก: ICA C7 — distal ต่อ PCom<br>เลี้ยง: Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn<br>⚠️ ผิดปกติ: AChA infarct → hemiparesis + hemisensory + homonymous hemianopia"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Central retinal a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a. (branch แรก ๆ)",
"ถูก — เลี้ยง Inner retina — end artery"
],
[
"Ophthalmic a.",
"นี่คือ origin ของ Posterior ethmoidal a."
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Supratrochlear (frontal) a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Central retinal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Inner retina — end artery",
"ถูก — มาจาก Ophthalmic a. (branch แรก ๆ)"
],
[
"Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.",
"นี่คือ territory ของ Anterior ethmoidal a."
],
[
"Choroid, ciliary body, iris, optic disc",
"นี่คือ territory ของ Posterior ciliary arteries"
],
[
"สันจมูก, lacrimal sac",
"นี่คือ territory ของ Dorsal nasal a."
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Inner retina — end artery”</i>",
"o": [
[
"Central retinal a.",
"ถูก — มาจาก Ophthalmic a. (branch แรก ๆ)"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a. เลี้ยง หน้าผาก medial"
],
[
"Dorsal nasal a.",
"Dorsal nasal a. เลี้ยง สันจมูก, lacrimal sac"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a. เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Central retinal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"เข้า optic nerve ~1 cm หลัง globe",
"ถูก"
],
[
"ออกเหนือ medial palpebral ligament",
"นี่คือทางของ Dorsal nasal a."
],
[
"Supraorbital notch/foramen",
"นี่คือทางของ Supraorbital a."
],
[
"ขอบบน orbit ด้าน medial",
"นี่คือทางของ Supratrochlear (frontal) a."
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Central retinal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"ถูก"
],
[
"Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด",
"นี่คือของ Posterior ethmoidal a."
],
[
"Anastomosis กับ STA; donor flap หน้าผาก",
"นี่คือของ Supratrochlear (frontal) a."
],
[
"Occlusion → arteritic AION (GCA)",
"นี่คือของ Posterior ciliary arteries"
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot”</i>",
"o": [
[
"Central retinal a.",
"ถูก — Central retinal a. เลี้ยง Inner retina — end artery"
],
[
"Anterior meningeal a.",
"Anterior meningeal a.: Feeder olfactory groove meningioma, anterior fossa DAVF"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a.: Anastomosis กับ STA; donor flap หน้าผาก"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a.: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Lacrimal a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a.",
"ถูก — เลี้ยง Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches"
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Dorsal nasal a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Lacrimal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"ถูก — มาจาก Ophthalmic a."
],
[
"Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa",
"นี่คือ territory ของ Posterior ethmoidal a."
],
[
"สันจมูก, lacrimal sac",
"นี่คือ territory ของ Dorsal nasal a."
],
[
"Dura anterior cranial fossa, falx ส่วนหน้า",
"นี่คือ territory ของ Anterior meningeal a."
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches”</i>",
"o": [
[
"Lacrimal a.",
"ถูก — มาจาก Ophthalmic a."
],
[
"Anterior meningeal a.",
"Anterior meningeal a. เลี้ยง Dura anterior cranial fossa, falx ส่วนหน้า"
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. เลี้ยง Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa"
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Lacrimal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"วิ่งตามขอบบนของ lateral rectus",
"ถูก"
],
[
"Supraorbital notch/foramen",
"นี่คือทางของ Supraorbital a."
],
[
"Posterior ethmoidal foramen",
"นี่คือทางของ Posterior ethmoidal a."
],
[
"ออกเหนือ medial palpebral ligament",
"นี่คือทางของ Dorsal nasal a."
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Lacrimal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)",
"ถูก"
],
[
"Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้",
"นี่คือของ Anterior ethmoidal a."
],
[
"CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"นี่คือของ Central retinal a."
],
[
"Feeder olfactory groove meningioma, anterior fossa DAVF",
"นี่คือของ Anterior meningeal a."
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)”</i>",
"o": [
[
"Lacrimal a.",
"ถูก — Lacrimal a. เลี้ยง Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches"
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries: Occlusion → arteritic AION (GCA)"
],
[
"Supraorbital a.",
"Supraorbital a.: Anastomosis กับ STA (ECA–ICA collateral)"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a.: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Posterior ciliary arteries</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a.",
"ถูก — เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Dorsal nasal a."
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Posterior ciliary arteries</b> เลี้ยงบริเวณใด?",
"o": [
[
"Choroid, ciliary body, iris, optic disc",
"ถูก — มาจาก Ophthalmic a."
],
[
"สันจมูก, lacrimal sac",
"นี่คือ territory ของ Dorsal nasal a."
],
[
"Inner retina — end artery",
"นี่คือ territory ของ Central retinal a."
],
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"นี่คือ territory ของ Lacrimal a."
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Choroid, ciliary body, iris, optic disc”</i>",
"o": [
[
"Posterior ciliary arteries",
"ถูก — มาจาก Ophthalmic a."
],
[
"Central retinal a.",
"Central retinal a. เลี้ยง Inner retina — end artery"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. เลี้ยง Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa"
],
[
"Dorsal nasal a.",
"Dorsal nasal a. เลี้ยง สันจมูก, lacrimal sac"
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Posterior ciliary arteries</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"เจาะ sclera รอบ optic nerve",
"ถูก"
],
[
"ออกเหนือ medial palpebral ligament",
"นี่คือทางของ Dorsal nasal a."
],
[
"วิ่งตามขอบบนของ lateral rectus",
"นี่คือทางของ Lacrimal a."
],
[
"Supraorbital notch/foramen",
"นี่คือทางของ Supraorbital a."
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Posterior ciliary arteries</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Occlusion → arteritic AION (GCA)",
"ถูก"
],
[
"Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด",
"นี่คือของ Posterior ethmoidal a."
],
[
"Anastomosis กับ STA (ECA–ICA collateral)",
"นี่คือของ Supraorbital a."
],
[
"CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"นี่คือของ Central retinal a."
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Occlusion → arteritic AION (GCA)”</i>",
"o": [
[
"Posterior ciliary arteries",
"ถูก — Posterior ciliary arteries เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Central retinal a.",
"Central retinal a.: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a.: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
],
[
"Lacrimal a.",
"Lacrimal a.: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Supraorbital a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a.",
"ถูก — เลี้ยง หน้าผาก, scalp, upper eyelid"
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Supratrochlear (frontal) a."
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Supraorbital a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"หน้าผาก, scalp, upper eyelid",
"ถูก — มาจาก Ophthalmic a."
],
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"นี่คือ territory ของ Lacrimal a."
],
[
"Dura anterior cranial fossa, falx ส่วนหน้า",
"นี่คือ territory ของ Anterior meningeal a."
],
[
"Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa",
"นี่คือ territory ของ Posterior ethmoidal a."
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“หน้าผาก, scalp, upper eyelid”</i>",
"o": [
[
"Supraorbital a.",
"ถูก — มาจาก Ophthalmic a."
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Central retinal a.",
"Central retinal a. เลี้ยง Inner retina — end artery"
],
[
"Dorsal nasal a.",
"Dorsal nasal a. เลี้ยง สันจมูก, lacrimal sac"
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Supraorbital a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Supraorbital notch/foramen",
"ถูก"
],
[
"ออกเหนือ medial palpebral ligament",
"นี่คือทางของ Dorsal nasal a."
],
[
"เจาะ sclera รอบ optic nerve",
"นี่คือทางของ Posterior ciliary arteries"
],
[
"Posterior ethmoidal foramen",
"นี่คือทางของ Posterior ethmoidal a."
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Supraorbital a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anastomosis กับ STA (ECA–ICA collateral)",
"ถูก"
],
[
"Feeder olfactory groove meningioma, anterior fossa DAVF",
"นี่คือของ Anterior meningeal a."
],
[
"Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้",
"นี่คือของ Anterior ethmoidal a."
],
[
"Occlusion → arteritic AION (GCA)",
"นี่คือของ Posterior ciliary arteries"
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anastomosis กับ STA (ECA–ICA collateral)”</i>",
"o": [
[
"Supraorbital a.",
"ถูก — Supraorbital a. เลี้ยง หน้าผาก, scalp, upper eyelid"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a.: Anastomosis กับ STA; donor flap หน้าผาก"
],
[
"Anterior meningeal a.",
"Anterior meningeal a.: Feeder olfactory groove meningioma, anterior fossa DAVF"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a.: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Supratrochlear (frontal) a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a. — terminal",
"ถูก — เลี้ยง หน้าผาก medial"
],
[
"Ophthalmic a.",
"นี่คือ origin ของ Posterior ethmoidal a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Supratrochlear (frontal) a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"หน้าผาก medial",
"ถูก — มาจาก Ophthalmic a. — terminal"
],
[
"Inner retina — end artery",
"นี่คือ territory ของ Central retinal a."
],
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"นี่คือ territory ของ Lacrimal a."
],
[
"Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa",
"นี่คือ territory ของ Posterior ethmoidal a."
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“หน้าผาก medial”</i>",
"o": [
[
"Supratrochlear (frontal) a.",
"ถูก — มาจาก Ophthalmic a. — terminal"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a. เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Central retinal a.",
"Central retinal a. เลี้ยง Inner retina — end artery"
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Supratrochlear (frontal) a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ขอบบน orbit ด้าน medial",
"ถูก"
],
[
"วิ่งตามขอบบนของ lateral rectus",
"นี่คือทางของ Lacrimal a."
],
[
"Anterior ethmoidal foramen → cribriform plate",
"นี่คือทางของ Anterior ethmoidal a."
],
[
"Posterior ethmoidal foramen",
"นี่คือทางของ Posterior ethmoidal a."
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Supratrochlear (frontal) a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anastomosis กับ STA; donor flap หน้าผาก",
"ถูก"
],
[
"Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)",
"นี่คือของ Lacrimal a."
],
[
"CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"นี่คือของ Central retinal a."
],
[
"Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้",
"นี่คือของ Anterior ethmoidal a."
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anastomosis กับ STA; donor flap หน้าผาก”</i>",
"o": [
[
"Supratrochlear (frontal) a.",
"ถูก — Supratrochlear (frontal) a. เลี้ยง หน้าผาก medial"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a.: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a.: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
],
[
"Central retinal a.",
"Central retinal a.: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Dorsal nasal a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a. — terminal",
"ถูก — เลี้ยง สันจมูก, lacrimal sac"
],
[
"Ophthalmic a.",
"นี่คือ origin ของ Supraorbital a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Dorsal nasal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"สันจมูก, lacrimal sac",
"ถูก — มาจาก Ophthalmic a. — terminal"
],
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"นี่คือ territory ของ Lacrimal a."
],
[
"หน้าผาก medial",
"นี่คือ territory ของ Supratrochlear (frontal) a."
],
[
"Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.",
"นี่คือ territory ของ Anterior ethmoidal a."
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“สันจมูก, lacrimal sac”</i>",
"o": [
[
"Dorsal nasal a.",
"ถูก — มาจาก Ophthalmic a. — terminal"
],
[
"Central retinal a.",
"Central retinal a. เลี้ยง Inner retina — end artery"
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Anterior meningeal a.",
"Anterior meningeal a. เลี้ยง Dura anterior cranial fossa, falx ส่วนหน้า"
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Dorsal nasal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ออกเหนือ medial palpebral ligament",
"ถูก"
],
[
"ขอบบน orbit ด้าน medial",
"นี่คือทางของ Supratrochlear (frontal) a."
],
[
"เจาะ sclera รอบ optic nerve",
"นี่คือทางของ Posterior ciliary arteries"
],
[
"Cribriform plate",
"นี่คือทางของ Anterior meningeal a."
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Dorsal nasal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anastomosis กับ angular a. (facial) → ECA–ICA",
"ถูก"
],
[
"Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)",
"นี่คือของ Lacrimal a."
],
[
"Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้",
"นี่คือของ Anterior ethmoidal a."
],
[
"Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด",
"นี่คือของ Posterior ethmoidal a."
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anastomosis กับ angular a. (facial) → ECA–ICA”</i>",
"o": [
[
"Dorsal nasal a.",
"ถูก — Dorsal nasal a. เลี้ยง สันจมูก, lacrimal sac"
],
[
"Lacrimal a.",
"Lacrimal a.: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a.: Anastomosis กับ STA; donor flap หน้าผาก"
],
[
"Central retinal a.",
"Central retinal a.: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot"
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Anterior ethmoidal a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a.",
"ถูก — เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Supratrochlear (frontal) a."
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Anterior ethmoidal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.",
"ถูก — มาจาก Ophthalmic a."
],
[
"หน้าผาก, scalp, upper eyelid",
"นี่คือ territory ของ Supraorbital a."
],
[
"Dura anterior cranial fossa, falx ส่วนหน้า",
"นี่คือ territory ของ Anterior meningeal a."
],
[
"หน้าผาก medial",
"นี่คือ territory ของ Supratrochlear (frontal) a."
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.”</i>",
"o": [
[
"Anterior ethmoidal a.",
"ถูก — มาจาก Ophthalmic a."
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a. เลี้ยง หน้าผาก medial"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. เลี้ยง Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa"
],
[
"Supraorbital a.",
"Supraorbital a. เลี้ยง หน้าผาก, scalp, upper eyelid"
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Anterior ethmoidal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Anterior ethmoidal foramen → cribriform plate",
"ถูก"
],
[
"เข้า optic nerve ~1 cm หลัง globe",
"นี่คือทางของ Central retinal a."
],
[
"ออกเหนือ medial palpebral ligament",
"นี่คือทางของ Dorsal nasal a."
],
[
"Supraorbital notch/foramen",
"นี่คือทางของ Supraorbital a."
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Anterior ethmoidal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้",
"ถูก"
],
[
"Anastomosis กับ angular a. (facial) → ECA–ICA",
"นี่คือของ Dorsal nasal a."
],
[
"Anastomosis กับ STA; donor flap หน้าผาก",
"นี่คือของ Supratrochlear (frontal) a."
],
[
"CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"นี่คือของ Central retinal a."
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้”</i>",
"o": [
[
"Anterior ethmoidal a.",
"ถูก — Anterior ethmoidal a. เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a.: Anastomosis กับ STA; donor flap หน้าผาก"
],
[
"Anterior meningeal a.",
"Anterior meningeal a.: Feeder olfactory groove meningioma, anterior fossa DAVF"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a.: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Posterior ethmoidal a.</b> แยกมาจากอะไร?",
"o": [
[
"Ophthalmic a.",
"ถูก — เลี้ยง Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa"
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Supratrochlear (frontal) a."
],
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"นี่คือ origin ของ Anterior meningeal a."
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Posterior ethmoidal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa",
"ถูก — มาจาก Ophthalmic a."
],
[
"สันจมูก, lacrimal sac",
"นี่คือ territory ของ Dorsal nasal a."
],
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"นี่คือ territory ของ Lacrimal a."
],
[
"Dura anterior cranial fossa, falx ส่วนหน้า",
"นี่คือ territory ของ Anterior meningeal a."
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa”</i>",
"o": [
[
"Posterior ethmoidal a.",
"ถูก — มาจาก Ophthalmic a."
],
[
"Central retinal a.",
"Central retinal a. เลี้ยง Inner retina — end artery"
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a. เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Posterior ethmoidal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Posterior ethmoidal foramen",
"ถูก"
],
[
"เจาะ sclera รอบ optic nerve",
"นี่คือทางของ Posterior ciliary arteries"
],
[
"ขอบบน orbit ด้าน medial",
"นี่คือทางของ Supratrochlear (frontal) a."
],
[
"ออกเหนือ medial palpebral ligament",
"นี่คือทางของ Dorsal nasal a."
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Posterior ethmoidal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด",
"ถูก"
],
[
"Anastomosis กับ STA; donor flap หน้าผาก",
"นี่คือของ Supratrochlear (frontal) a."
],
[
"Anastomosis กับ STA (ECA–ICA collateral)",
"นี่คือของ Supraorbital a."
],
[
"CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"นี่คือของ Central retinal a."
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด”</i>",
"o": [
[
"Posterior ethmoidal a.",
"ถูก — Posterior ethmoidal a. เลี้ยง Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa"
],
[
"Posterior ciliary arteries",
"Posterior ciliary arteries: Occlusion → arteritic AION (GCA)"
],
[
"Dorsal nasal a.",
"Dorsal nasal a.: Anastomosis กับ angular a. (facial) → ECA–ICA"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a.: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้"
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Anterior meningeal a.</b> แยกมาจากอะไร?",
"o": [
[
"Anterior ethmoidal a. ← ophthalmic (ICA)",
"ถูก — เลี้ยง Dura anterior cranial fossa, falx ส่วนหน้า"
],
[
"Ophthalmic a.",
"นี่คือ origin ของ Posterior ciliary arteries"
],
[
"Ophthalmic a. — terminal",
"นี่คือ origin ของ Supratrochlear (frontal) a."
],
[
"Ophthalmic a. (branch แรก ๆ)",
"นี่คือ origin ของ Central retinal a."
]
],
"ap": "<b>Anterior meningeal a.</b><br>มาจาก: Anterior ethmoidal a. ← ophthalmic (ICA)<br>เลี้ยง: Dura anterior cranial fossa, falx ส่วนหน้า<br>ทางเดิน/รู: Cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma, anterior fossa DAVF"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Anterior meningeal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Dura anterior cranial fossa, falx ส่วนหน้า",
"ถูก — มาจาก Anterior ethmoidal a. ← ophthalmic (ICA)"
],
[
"Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches",
"นี่คือ territory ของ Lacrimal a."
],
[
"หน้าผาก medial",
"นี่คือ territory ของ Supratrochlear (frontal) a."
],
[
"Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.",
"นี่คือ territory ของ Anterior ethmoidal a."
]
],
"ap": "<b>Anterior meningeal a.</b><br>มาจาก: Anterior ethmoidal a. ← ophthalmic (ICA)<br>เลี้ยง: Dura anterior cranial fossa, falx ส่วนหน้า<br>ทางเดิน/รู: Cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma, anterior fossa DAVF"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Dura anterior cranial fossa, falx ส่วนหน้า”</i>",
"o": [
[
"Anterior meningeal a.",
"ถูก — มาจาก Anterior ethmoidal a. ← ophthalmic (ICA)"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a. เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
],
[
"Central retinal a.",
"Central retinal a. เลี้ยง Inner retina — end artery"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a. เลี้ยง หน้าผาก medial"
]
],
"ap": "<b>Anterior meningeal a.</b><br>มาจาก: Anterior ethmoidal a. ← ophthalmic (ICA)<br>เลี้ยง: Dura anterior cranial fossa, falx ส่วนหน้า<br>ทางเดิน/รู: Cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma, anterior fossa DAVF"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "<b>Anterior meningeal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Cribriform plate",
"ถูก"
],
[
"วิ่งตามขอบบนของ lateral rectus",
"นี่คือทางของ Lacrimal a."
],
[
"เจาะ sclera รอบ optic nerve",
"นี่คือทางของ Posterior ciliary arteries"
],
[
"เข้า optic nerve ~1 cm หลัง globe",
"นี่คือทางของ Central retinal a."
]
],
"ap": "<b>Anterior meningeal a.</b><br>มาจาก: Anterior ethmoidal a. ← ophthalmic (ICA)<br>เลี้ยง: Dura anterior cranial fossa, falx ส่วนหน้า<br>ทางเดิน/รู: Cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma, anterior fossa DAVF"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ถ้า <b>Anterior meningeal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder olfactory groove meningioma, anterior fossa DAVF",
"ถูก"
],
[
"Anastomosis กับ STA; donor flap หน้าผาก",
"นี่คือของ Supratrochlear (frontal) a."
],
[
"Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด",
"นี่คือของ Posterior ethmoidal a."
],
[
"Anastomosis กับ angular a. (facial) → ECA–ICA",
"นี่คือของ Dorsal nasal a."
]
],
"ap": "<b>Anterior meningeal a.</b><br>มาจาก: Anterior ethmoidal a. ← ophthalmic (ICA)<br>เลี้ยง: Dura anterior cranial fossa, falx ส่วนหน้า<br>ทางเดิน/รู: Cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma, anterior fossa DAVF"
},
{
"p": "a",
"t": "Ophthalmic a.",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder olfactory groove meningioma, anterior fossa DAVF”</i>",
"o": [
[
"Anterior meningeal a.",
"ถูก — Anterior meningeal a. เลี้ยง Dura anterior cranial fossa, falx ส่วนหน้า"
],
[
"Supraorbital a.",
"Supraorbital a.: Anastomosis กับ STA (ECA–ICA collateral)"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a.: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a.: Anastomosis กับ STA; donor flap หน้าผาก"
]
],
"ap": "<b>Anterior meningeal a.</b><br>มาจาก: Anterior ethmoidal a. ← ophthalmic (ICA)<br>เลี้ยง: Dura anterior cranial fossa, falx ส่วนหน้า<br>ทางเดิน/รู: Cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma, anterior fossa DAVF"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Anterior cerebral a. (ACA)</b> แยกมาจากอะไร?",
"o": [
[
"ICA terminal — แขนงเล็ก (medial)",
"ถูก — เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
],
[
"A1",
"นี่คือ origin ของ Medial lenticulostriate aa."
],
[
"ACA A2–A3 (cingulate sulcus)",
"นี่คือ origin ของ Callosomarginal a."
],
[
"Proximal A2 (หรือรอยต่อ A1–A2)",
"นี่คือ origin ของ Recurrent a. of Heubner"
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Anterior cerebral a. (ACA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Medial frontal + parietal, superior convexity strip, anterior 4/5 CC",
"ถูก — มาจาก ICA terminal — แขนงเล็ก (medial)"
],
[
"Anterior hypothalamus, medial BG, anterior commissure",
"นี่คือ territory ของ Medial lenticulostriate aa."
],
[
"Medial frontal, paracentral lobule (leg motor/sensory)",
"นี่คือ territory ของ Callosomarginal a."
],
[
"Gyrus rectus, orbital frontal, frontal pole",
"นี่คือ territory ของ Orbitofrontal & frontopolar aa."
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Medial frontal + parietal, superior convexity strip, anterior 4/5 CC”</i>",
"o": [
[
"Anterior cerebral a. (ACA)",
"ถูก — มาจาก ICA terminal — แขนงเล็ก (medial)"
],
[
"Medial lenticulostriate aa.",
"Medial lenticulostriate aa. เลี้ยง Anterior hypothalamus, medial BG, anterior commissure"
],
[
"Orbitofrontal & frontopolar aa.",
"Orbitofrontal & frontopolar aa. เลี้ยง Gyrus rectus, orbital frontal, frontal pole"
],
[
"Callosomarginal a.",
"Callosomarginal a. เลี้ยง Medial frontal, paracentral lobule (leg motor/sensory)"
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Anterior cerebral a. (ACA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Interhemispheric fissure เหนือ CC",
"ถูก"
],
[
"Cingulate sulcus",
"นี่คือทางของ Callosomarginal a."
],
[
"วิ่งบน CC ใน callosal sulcus",
"นี่คือทางของ Pericallosal a."
],
[
"Anterior perforated substance",
"นี่คือทางของ Medial lenticulostriate aa."
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Anterior cerebral a. (ACA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"ถูก"
],
[
"ACom aneurysm rupture → gyrus rectus hematoma",
"นี่คือของ Orbitofrontal & frontopolar aa."
],
[
"Infarct → contralateral leg weakness",
"นี่คือของ Callosomarginal a."
],
[
"Lacune medial BG/anterior IC",
"นี่คือของ Medial lenticulostriate aa."
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence”</i>",
"o": [
[
"Anterior cerebral a. (ACA)",
"ถูก — Anterior cerebral a. (ACA) เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
],
[
"Recurrent a. of Heubner",
"Recurrent a. of Heubner: Infarct → face/arm weakness + dysarthria; caudate head lacune"
],
[
"Orbitofrontal & frontopolar aa.",
"Orbitofrontal & frontopolar aa.: ACom aneurysm rupture → gyrus rectus hematoma"
],
[
"Medial lenticulostriate aa.",
"Medial lenticulostriate aa.: Lacune medial BG/anterior IC"
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Anterior communicating a. (ACom)</b> แยกมาจากอะไร?",
"o": [
[
"เชื่อม A1–A1",
"ถูก — เลี้ยง Perforators: fornix, CC genu, septum pellucidum, hypothalamus"
],
[
"ICA terminal — แขนงเล็ก (medial)",
"นี่คือ origin ของ Anterior cerebral a. (ACA)"
],
[
"ACA ส่วนต่อหลังแยก callosomarginal (A3→)",
"นี่คือ origin ของ Pericallosal a."
],
[
"ACA A2–A3 (cingulate sulcus)",
"นี่คือ origin ของ Callosomarginal a."
]
],
"ap": "<b>Anterior communicating a. (ACom)</b><br>มาจาก: เชื่อม A1–A1<br>เลี้ยง: Perforators: fornix, CC genu, septum pellucidum, hypothalamus<br>⚠️ ผิดปกติ: Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Anterior communicating a. (ACom)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Perforators: fornix, CC genu, septum pellucidum, hypothalamus",
"ถูก — มาจาก เชื่อม A1–A1"
],
[
"Corpus callosum body, precuneus",
"นี่คือ territory ของ Pericallosal a."
],
[
"Gyrus rectus, orbital frontal, frontal pole",
"นี่คือ territory ของ Orbitofrontal & frontopolar aa."
],
[
"Caudate head, anterior limb IC, anterior putamen/GP",
"นี่คือ territory ของ Recurrent a. of Heubner"
]
],
"ap": "<b>Anterior communicating a. (ACom)</b><br>มาจาก: เชื่อม A1–A1<br>เลี้ยง: Perforators: fornix, CC genu, septum pellucidum, hypothalamus<br>⚠️ ผิดปกติ: Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Perforators: fornix, CC genu, septum pellucidum, hypothalamus”</i>",
"o": [
[
"Anterior communicating a. (ACom)",
"ถูก — มาจาก เชื่อม A1–A1"
],
[
"Medial lenticulostriate aa.",
"Medial lenticulostriate aa. เลี้ยง Anterior hypothalamus, medial BG, anterior commissure"
],
[
"Callosomarginal a.",
"Callosomarginal a. เลี้ยง Medial frontal, paracentral lobule (leg motor/sensory)"
],
[
"Pericallosal a.",
"Pericallosal a. เลี้ยง Corpus callosum body, precuneus"
]
],
"ap": "<b>Anterior communicating a. (ACom)</b><br>มาจาก: เชื่อม A1–A1<br>เลี้ยง: Perforators: fornix, CC genu, septum pellucidum, hypothalamus<br>⚠️ ผิดปกติ: Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Anterior communicating a. (ACom)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma",
"ถูก"
],
[
"Lacune medial BG/anterior IC",
"นี่คือของ Medial lenticulostriate aa."
],
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"นี่คือของ Anterior cerebral a. (ACA)"
],
[
"Infarct → contralateral leg weakness",
"นี่คือของ Callosomarginal a."
]
],
"ap": "<b>Anterior communicating a. (ACom)</b><br>มาจาก: เชื่อม A1–A1<br>เลี้ยง: Perforators: fornix, CC genu, septum pellucidum, hypothalamus<br>⚠️ ผิดปกติ: Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma”</i>",
"o": [
[
"Anterior communicating a. (ACom)",
"ถูก — Anterior communicating a. (ACom) เลี้ยง Perforators: fornix, CC genu, septum pellucidum, hypothalamus"
],
[
"Orbitofrontal & frontopolar aa.",
"Orbitofrontal & frontopolar aa.: ACom aneurysm rupture → gyrus rectus hematoma"
],
[
"Pericallosal a.",
"Pericallosal a.: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
],
[
"Medial lenticulostriate aa.",
"Medial lenticulostriate aa.: Lacune medial BG/anterior IC"
]
],
"ap": "<b>Anterior communicating a. (ACom)</b><br>มาจาก: เชื่อม A1–A1<br>เลี้ยง: Perforators: fornix, CC genu, septum pellucidum, hypothalamus<br>⚠️ ผิดปกติ: Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Recurrent a. of Heubner</b> แยกมาจากอะไร?",
"o": [
[
"Proximal A2 (หรือรอยต่อ A1–A2)",
"ถูก — เลี้ยง Caudate head, anterior limb IC, anterior putamen/GP"
],
[
"ACA ส่วนต่อหลังแยก callosomarginal (A3→)",
"นี่คือ origin ของ Pericallosal a."
],
[
"ACA A2–A3 (cingulate sulcus)",
"นี่คือ origin ของ Callosomarginal a."
],
[
"ICA terminal — แขนงเล็ก (medial)",
"นี่คือ origin ของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Recurrent a. of Heubner</b><br>มาจาก: Proximal A2 (หรือรอยต่อ A1–A2)<br>เลี้ยง: Caudate head, anterior limb IC, anterior putamen/GP<br>ทางเดิน/รู: ย้อนกลับขนาน A1<br>⚠️ ผิดปกติ: Infarct → face/arm weakness + dysarthria; caudate head lacune<br>🧠 Heubner = Head of caudate"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Recurrent a. of Heubner</b> เลี้ยงบริเวณใด?",
"o": [
[
"Caudate head, anterior limb IC, anterior putamen/GP",
"ถูก — มาจาก Proximal A2 (หรือรอยต่อ A1–A2)"
],
[
"Corpus callosum body, precuneus",
"นี่คือ territory ของ Pericallosal a."
],
[
"Medial frontal, paracentral lobule (leg motor/sensory)",
"นี่คือ territory ของ Callosomarginal a."
],
[
"Medial frontal + parietal, superior convexity strip, anterior 4/5 CC",
"นี่คือ territory ของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Recurrent a. of Heubner</b><br>มาจาก: Proximal A2 (หรือรอยต่อ A1–A2)<br>เลี้ยง: Caudate head, anterior limb IC, anterior putamen/GP<br>ทางเดิน/รู: ย้อนกลับขนาน A1<br>⚠️ ผิดปกติ: Infarct → face/arm weakness + dysarthria; caudate head lacune<br>🧠 Heubner = Head of caudate"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Caudate head, anterior limb IC, anterior putamen/GP”</i>",
"o": [
[
"Recurrent a. of Heubner",
"ถูก — มาจาก Proximal A2 (หรือรอยต่อ A1–A2)"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA) เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
],
[
"Medial lenticulostriate aa.",
"Medial lenticulostriate aa. เลี้ยง Anterior hypothalamus, medial BG, anterior commissure"
],
[
"Orbitofrontal & frontopolar aa.",
"Orbitofrontal & frontopolar aa. เลี้ยง Gyrus rectus, orbital frontal, frontal pole"
]
],
"ap": "<b>Recurrent a. of Heubner</b><br>มาจาก: Proximal A2 (หรือรอยต่อ A1–A2)<br>เลี้ยง: Caudate head, anterior limb IC, anterior putamen/GP<br>ทางเดิน/รู: ย้อนกลับขนาน A1<br>⚠️ ผิดปกติ: Infarct → face/arm weakness + dysarthria; caudate head lacune<br>🧠 Heubner = Head of caudate"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Recurrent a. of Heubner</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ย้อนกลับขนาน A1",
"ถูก"
],
[
"Cingulate sulcus",
"นี่คือทางของ Callosomarginal a."
],
[
"วิ่งบน CC ใน callosal sulcus",
"นี่คือทางของ Pericallosal a."
],
[
"Anterior perforated substance",
"นี่คือทางของ Medial lenticulostriate aa."
]
],
"ap": "<b>Recurrent a. of Heubner</b><br>มาจาก: Proximal A2 (หรือรอยต่อ A1–A2)<br>เลี้ยง: Caudate head, anterior limb IC, anterior putamen/GP<br>ทางเดิน/รู: ย้อนกลับขนาน A1<br>⚠️ ผิดปกติ: Infarct → face/arm weakness + dysarthria; caudate head lacune<br>🧠 Heubner = Head of caudate"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Recurrent a. of Heubner</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Infarct → face/arm weakness + dysarthria; caudate head lacune",
"ถูก"
],
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"นี่คือของ Anterior cerebral a. (ACA)"
],
[
"Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA",
"นี่คือของ Pericallosal a."
],
[
"Infarct → contralateral leg weakness",
"นี่คือของ Callosomarginal a."
]
],
"ap": "<b>Recurrent a. of Heubner</b><br>มาจาก: Proximal A2 (หรือรอยต่อ A1–A2)<br>เลี้ยง: Caudate head, anterior limb IC, anterior putamen/GP<br>ทางเดิน/รู: ย้อนกลับขนาน A1<br>⚠️ ผิดปกติ: Infarct → face/arm weakness + dysarthria; caudate head lacune<br>🧠 Heubner = Head of caudate"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Infarct → face/arm weakness + dysarthria; caudate head lacune”</i>",
"o": [
[
"Recurrent a. of Heubner",
"ถูก — Recurrent a. of Heubner เลี้ยง Caudate head, anterior limb IC, anterior putamen/GP"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA): ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence"
],
[
"Anterior communicating a. (ACom)",
"Anterior communicating a. (ACom): Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
],
[
"Pericallosal a.",
"Pericallosal a.: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
]
],
"ap": "<b>Recurrent a. of Heubner</b><br>มาจาก: Proximal A2 (หรือรอยต่อ A1–A2)<br>เลี้ยง: Caudate head, anterior limb IC, anterior putamen/GP<br>ทางเดิน/รู: ย้อนกลับขนาน A1<br>⚠️ ผิดปกติ: Infarct → face/arm weakness + dysarthria; caudate head lacune<br>🧠 Heubner = Head of caudate"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Medial lenticulostriate aa.</b> แยกมาจากอะไร?",
"o": [
[
"A1",
"ถูก — เลี้ยง Anterior hypothalamus, medial BG, anterior commissure"
],
[
"ACA A2–A3 (cingulate sulcus)",
"นี่คือ origin ของ Callosomarginal a."
],
[
"ACA ส่วนต่อหลังแยก callosomarginal (A3→)",
"นี่คือ origin ของ Pericallosal a."
],
[
"Proximal A2 (หรือรอยต่อ A1–A2)",
"นี่คือ origin ของ Recurrent a. of Heubner"
]
],
"ap": "<b>Medial lenticulostriate aa.</b><br>มาจาก: A1<br>เลี้ยง: Anterior hypothalamus, medial BG, anterior commissure<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Lacune medial BG/anterior IC"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Medial lenticulostriate aa.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior hypothalamus, medial BG, anterior commissure",
"ถูก — มาจาก A1"
],
[
"Perforators: fornix, CC genu, septum pellucidum, hypothalamus",
"นี่คือ territory ของ Anterior communicating a. (ACom)"
],
[
"Caudate head, anterior limb IC, anterior putamen/GP",
"นี่คือ territory ของ Recurrent a. of Heubner"
],
[
"Gyrus rectus, orbital frontal, frontal pole",
"นี่คือ territory ของ Orbitofrontal & frontopolar aa."
]
],
"ap": "<b>Medial lenticulostriate aa.</b><br>มาจาก: A1<br>เลี้ยง: Anterior hypothalamus, medial BG, anterior commissure<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Lacune medial BG/anterior IC"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior hypothalamus, medial BG, anterior commissure”</i>",
"o": [
[
"Medial lenticulostriate aa.",
"ถูก — มาจาก A1"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA) เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
],
[
"Pericallosal a.",
"Pericallosal a. เลี้ยง Corpus callosum body, precuneus"
],
[
"Recurrent a. of Heubner",
"Recurrent a. of Heubner เลี้ยง Caudate head, anterior limb IC, anterior putamen/GP"
]
],
"ap": "<b>Medial lenticulostriate aa.</b><br>มาจาก: A1<br>เลี้ยง: Anterior hypothalamus, medial BG, anterior commissure<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Lacune medial BG/anterior IC"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Medial lenticulostriate aa.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Anterior perforated substance",
"ถูก"
],
[
"ย้อนกลับขนาน A1",
"นี่คือทางของ Recurrent a. of Heubner"
],
[
"วิ่งบน CC ใน callosal sulcus",
"นี่คือทางของ Pericallosal a."
],
[
"Interhemispheric fissure เหนือ CC",
"นี่คือทางของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Medial lenticulostriate aa.</b><br>มาจาก: A1<br>เลี้ยง: Anterior hypothalamus, medial BG, anterior commissure<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Lacune medial BG/anterior IC"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Medial lenticulostriate aa.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Lacune medial BG/anterior IC",
"ถูก"
],
[
"Infarct → contralateral leg weakness",
"นี่คือของ Callosomarginal a."
],
[
"Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA",
"นี่คือของ Pericallosal a."
],
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"นี่คือของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Medial lenticulostriate aa.</b><br>มาจาก: A1<br>เลี้ยง: Anterior hypothalamus, medial BG, anterior commissure<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Lacune medial BG/anterior IC"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Lacune medial BG/anterior IC”</i>",
"o": [
[
"Medial lenticulostriate aa.",
"ถูก — Medial lenticulostriate aa. เลี้ยง Anterior hypothalamus, medial BG, anterior commissure"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA): ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence"
],
[
"Callosomarginal a.",
"Callosomarginal a.: Infarct → contralateral leg weakness"
],
[
"Anterior communicating a. (ACom)",
"Anterior communicating a. (ACom): Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
]
],
"ap": "<b>Medial lenticulostriate aa.</b><br>มาจาก: A1<br>เลี้ยง: Anterior hypothalamus, medial BG, anterior commissure<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Lacune medial BG/anterior IC"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Pericallosal a.</b> แยกมาจากอะไร?",
"o": [
[
"ACA ส่วนต่อหลังแยก callosomarginal (A3→)",
"ถูก — เลี้ยง Corpus callosum body, precuneus"
],
[
"A2",
"นี่คือ origin ของ Orbitofrontal & frontopolar aa."
],
[
"ICA terminal — แขนงเล็ก (medial)",
"นี่คือ origin ของ Anterior cerebral a. (ACA)"
],
[
"ACA A2–A3 (cingulate sulcus)",
"นี่คือ origin ของ Callosomarginal a."
]
],
"ap": "<b>Pericallosal a.</b><br>มาจาก: ACA ส่วนต่อหลังแยก callosomarginal (A3→)<br>เลี้ยง: Corpus callosum body, precuneus<br>ทางเดิน/รู: วิ่งบน CC ใน callosal sulcus<br>⚠️ ผิดปกติ: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Pericallosal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Corpus callosum body, precuneus",
"ถูก — มาจาก ACA ส่วนต่อหลังแยก callosomarginal (A3→)"
],
[
"Medial frontal + parietal, superior convexity strip, anterior 4/5 CC",
"นี่คือ territory ของ Anterior cerebral a. (ACA)"
],
[
"Caudate head, anterior limb IC, anterior putamen/GP",
"นี่คือ territory ของ Recurrent a. of Heubner"
],
[
"Gyrus rectus, orbital frontal, frontal pole",
"นี่คือ territory ของ Orbitofrontal & frontopolar aa."
]
],
"ap": "<b>Pericallosal a.</b><br>มาจาก: ACA ส่วนต่อหลังแยก callosomarginal (A3→)<br>เลี้ยง: Corpus callosum body, precuneus<br>ทางเดิน/รู: วิ่งบน CC ใน callosal sulcus<br>⚠️ ผิดปกติ: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Corpus callosum body, precuneus”</i>",
"o": [
[
"Pericallosal a.",
"ถูก — มาจาก ACA ส่วนต่อหลังแยก callosomarginal (A3→)"
],
[
"Orbitofrontal & frontopolar aa.",
"Orbitofrontal & frontopolar aa. เลี้ยง Gyrus rectus, orbital frontal, frontal pole"
],
[
"Anterior communicating a. (ACom)",
"Anterior communicating a. (ACom) เลี้ยง Perforators: fornix, CC genu, septum pellucidum, hypothalamus"
],
[
"Callosomarginal a.",
"Callosomarginal a. เลี้ยง Medial frontal, paracentral lobule (leg motor/sensory)"
]
],
"ap": "<b>Pericallosal a.</b><br>มาจาก: ACA ส่วนต่อหลังแยก callosomarginal (A3→)<br>เลี้ยง: Corpus callosum body, precuneus<br>ทางเดิน/รู: วิ่งบน CC ใน callosal sulcus<br>⚠️ ผิดปกติ: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Pericallosal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"วิ่งบน CC ใน callosal sulcus",
"ถูก"
],
[
"ย้อนกลับขนาน A1",
"นี่คือทางของ Recurrent a. of Heubner"
],
[
"Interhemispheric fissure เหนือ CC",
"นี่คือทางของ Anterior cerebral a. (ACA)"
],
[
"Cingulate sulcus",
"นี่คือทางของ Callosomarginal a."
]
],
"ap": "<b>Pericallosal a.</b><br>มาจาก: ACA ส่วนต่อหลังแยก callosomarginal (A3→)<br>เลี้ยง: Corpus callosum body, precuneus<br>ทางเดิน/รู: วิ่งบน CC ใน callosal sulcus<br>⚠️ ผิดปกติ: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Pericallosal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA",
"ถูก"
],
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"นี่คือของ Anterior cerebral a. (ACA)"
],
[
"Lacune medial BG/anterior IC",
"นี่คือของ Medial lenticulostriate aa."
],
[
"Infarct → face/arm weakness + dysarthria; caudate head lacune",
"นี่คือของ Recurrent a. of Heubner"
]
],
"ap": "<b>Pericallosal a.</b><br>มาจาก: ACA ส่วนต่อหลังแยก callosomarginal (A3→)<br>เลี้ยง: Corpus callosum body, precuneus<br>ทางเดิน/รู: วิ่งบน CC ใน callosal sulcus<br>⚠️ ผิดปกติ: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA”</i>",
"o": [
[
"Pericallosal a.",
"ถูก — Pericallosal a. เลี้ยง Corpus callosum body, precuneus"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA): ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence"
],
[
"Recurrent a. of Heubner",
"Recurrent a. of Heubner: Infarct → face/arm weakness + dysarthria; caudate head lacune"
],
[
"Medial lenticulostriate aa.",
"Medial lenticulostriate aa.: Lacune medial BG/anterior IC"
]
],
"ap": "<b>Pericallosal a.</b><br>มาจาก: ACA ส่วนต่อหลังแยก callosomarginal (A3→)<br>เลี้ยง: Corpus callosum body, precuneus<br>ทางเดิน/รู: วิ่งบน CC ใน callosal sulcus<br>⚠️ ผิดปกติ: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Callosomarginal a.</b> แยกมาจากอะไร?",
"o": [
[
"ACA A2–A3 (cingulate sulcus)",
"ถูก — เลี้ยง Medial frontal, paracentral lobule (leg motor/sensory)"
],
[
"ICA terminal — แขนงเล็ก (medial)",
"นี่คือ origin ของ Anterior cerebral a. (ACA)"
],
[
"เชื่อม A1–A1",
"นี่คือ origin ของ Anterior communicating a. (ACom)"
],
[
"A2",
"นี่คือ origin ของ Orbitofrontal & frontopolar aa."
]
],
"ap": "<b>Callosomarginal a.</b><br>มาจาก: ACA A2–A3 (cingulate sulcus)<br>เลี้ยง: Medial frontal, paracentral lobule (leg motor/sensory)<br>ทางเดิน/รู: Cingulate sulcus<br>⚠️ ผิดปกติ: Infarct → contralateral leg weakness"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Callosomarginal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Medial frontal, paracentral lobule (leg motor/sensory)",
"ถูก — มาจาก ACA A2–A3 (cingulate sulcus)"
],
[
"Medial frontal + parietal, superior convexity strip, anterior 4/5 CC",
"นี่คือ territory ของ Anterior cerebral a. (ACA)"
],
[
"Gyrus rectus, orbital frontal, frontal pole",
"นี่คือ territory ของ Orbitofrontal & frontopolar aa."
],
[
"Caudate head, anterior limb IC, anterior putamen/GP",
"นี่คือ territory ของ Recurrent a. of Heubner"
]
],
"ap": "<b>Callosomarginal a.</b><br>มาจาก: ACA A2–A3 (cingulate sulcus)<br>เลี้ยง: Medial frontal, paracentral lobule (leg motor/sensory)<br>ทางเดิน/รู: Cingulate sulcus<br>⚠️ ผิดปกติ: Infarct → contralateral leg weakness"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Medial frontal, paracentral lobule (leg motor/sensory)”</i>",
"o": [
[
"Callosomarginal a.",
"ถูก — มาจาก ACA A2–A3 (cingulate sulcus)"
],
[
"Anterior communicating a. (ACom)",
"Anterior communicating a. (ACom) เลี้ยง Perforators: fornix, CC genu, septum pellucidum, hypothalamus"
],
[
"Orbitofrontal & frontopolar aa.",
"Orbitofrontal & frontopolar aa. เลี้ยง Gyrus rectus, orbital frontal, frontal pole"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA) เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
]
],
"ap": "<b>Callosomarginal a.</b><br>มาจาก: ACA A2–A3 (cingulate sulcus)<br>เลี้ยง: Medial frontal, paracentral lobule (leg motor/sensory)<br>ทางเดิน/รู: Cingulate sulcus<br>⚠️ ผิดปกติ: Infarct → contralateral leg weakness"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Callosomarginal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Cingulate sulcus",
"ถูก"
],
[
"วิ่งบน CC ใน callosal sulcus",
"นี่คือทางของ Pericallosal a."
],
[
"ย้อนกลับขนาน A1",
"นี่คือทางของ Recurrent a. of Heubner"
],
[
"Interhemispheric fissure เหนือ CC",
"นี่คือทางของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Callosomarginal a.</b><br>มาจาก: ACA A2–A3 (cingulate sulcus)<br>เลี้ยง: Medial frontal, paracentral lobule (leg motor/sensory)<br>ทางเดิน/รู: Cingulate sulcus<br>⚠️ ผิดปกติ: Infarct → contralateral leg weakness"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Callosomarginal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Infarct → contralateral leg weakness",
"ถูก"
],
[
"Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA",
"นี่คือของ Pericallosal a."
],
[
"Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma",
"นี่คือของ Anterior communicating a. (ACom)"
],
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"นี่คือของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Callosomarginal a.</b><br>มาจาก: ACA A2–A3 (cingulate sulcus)<br>เลี้ยง: Medial frontal, paracentral lobule (leg motor/sensory)<br>ทางเดิน/รู: Cingulate sulcus<br>⚠️ ผิดปกติ: Infarct → contralateral leg weakness"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Infarct → contralateral leg weakness”</i>",
"o": [
[
"Callosomarginal a.",
"ถูก — Callosomarginal a. เลี้ยง Medial frontal, paracentral lobule (leg motor/sensory)"
],
[
"Recurrent a. of Heubner",
"Recurrent a. of Heubner: Infarct → face/arm weakness + dysarthria; caudate head lacune"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA): ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence"
],
[
"Pericallosal a.",
"Pericallosal a.: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
]
],
"ap": "<b>Callosomarginal a.</b><br>มาจาก: ACA A2–A3 (cingulate sulcus)<br>เลี้ยง: Medial frontal, paracentral lobule (leg motor/sensory)<br>ทางเดิน/รู: Cingulate sulcus<br>⚠️ ผิดปกติ: Infarct → contralateral leg weakness"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Orbitofrontal &amp; frontopolar aa.</b> แยกมาจากอะไร?",
"o": [
[
"A2",
"ถูก — เลี้ยง Gyrus rectus, orbital frontal, frontal pole"
],
[
"ACA ส่วนต่อหลังแยก callosomarginal (A3→)",
"นี่คือ origin ของ Pericallosal a."
],
[
"ACA A2–A3 (cingulate sulcus)",
"นี่คือ origin ของ Callosomarginal a."
],
[
"เชื่อม A1–A1",
"นี่คือ origin ของ Anterior communicating a. (ACom)"
]
],
"ap": "<b>Orbitofrontal &amp; frontopolar aa.</b><br>มาจาก: A2<br>เลี้ยง: Gyrus rectus, orbital frontal, frontal pole<br>⚠️ ผิดปกติ: ACom aneurysm rupture → gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "<b>Orbitofrontal &amp; frontopolar aa.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Gyrus rectus, orbital frontal, frontal pole",
"ถูก — มาจาก A2"
],
[
"Medial frontal, paracentral lobule (leg motor/sensory)",
"นี่คือ territory ของ Callosomarginal a."
],
[
"Caudate head, anterior limb IC, anterior putamen/GP",
"นี่คือ territory ของ Recurrent a. of Heubner"
],
[
"Medial frontal + parietal, superior convexity strip, anterior 4/5 CC",
"นี่คือ territory ของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Orbitofrontal &amp; frontopolar aa.</b><br>มาจาก: A2<br>เลี้ยง: Gyrus rectus, orbital frontal, frontal pole<br>⚠️ ผิดปกติ: ACom aneurysm rupture → gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Gyrus rectus, orbital frontal, frontal pole”</i>",
"o": [
[
"Orbitofrontal & frontopolar aa.",
"ถูก — มาจาก A2"
],
[
"Anterior communicating a. (ACom)",
"Anterior communicating a. (ACom) เลี้ยง Perforators: fornix, CC genu, septum pellucidum, hypothalamus"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA) เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
],
[
"Recurrent a. of Heubner",
"Recurrent a. of Heubner เลี้ยง Caudate head, anterior limb IC, anterior putamen/GP"
]
],
"ap": "<b>Orbitofrontal &amp; frontopolar aa.</b><br>มาจาก: A2<br>เลี้ยง: Gyrus rectus, orbital frontal, frontal pole<br>⚠️ ผิดปกติ: ACom aneurysm rupture → gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "ถ้า <b>Orbitofrontal &amp; frontopolar aa.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ACom aneurysm rupture → gyrus rectus hematoma",
"ถูก"
],
[
"Infarct → face/arm weakness + dysarthria; caudate head lacune",
"นี่คือของ Recurrent a. of Heubner"
],
[
"Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA",
"นี่คือของ Pericallosal a."
],
[
"ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence",
"นี่คือของ Anterior cerebral a. (ACA)"
]
],
"ap": "<b>Orbitofrontal &amp; frontopolar aa.</b><br>มาจาก: A2<br>เลี้ยง: Gyrus rectus, orbital frontal, frontal pole<br>⚠️ ผิดปกติ: ACom aneurysm rupture → gyrus rectus hematoma"
},
{
"p": "a",
"t": "ACA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ACom aneurysm rupture → gyrus rectus hematoma”</i>",
"o": [
[
"Orbitofrontal & frontopolar aa.",
"ถูก — Orbitofrontal & frontopolar aa. เลี้ยง Gyrus rectus, orbital frontal, frontal pole"
],
[
"Anterior cerebral a. (ACA)",
"Anterior cerebral a. (ACA): ACA infarct → ขาอ่อนแรง > แขน, abulia, urinary incontinence"
],
[
"Pericallosal a.",
"Pericallosal a.: Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA"
],
[
"Anterior communicating a. (ACom)",
"Anterior communicating a. (ACom): Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma"
]
],
"ap": "<b>Orbitofrontal &amp; frontopolar aa.</b><br>มาจาก: A2<br>เลี้ยง: Gyrus rectus, orbital frontal, frontal pole<br>⚠️ ผิดปกติ: ACom aneurysm rupture → gyrus rectus hematoma"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Middle cerebral a. (MCA)</b> แยกมาจากอะไร?",
"o": [
[
"ICA terminal — แขนงใหญ่ (ต่อตรง)",
"ถูก — เลี้ยง Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่"
],
[
"M1 bifurcation → M2 superior trunk",
"นี่คือ origin ของ MCA superior division"
],
[
"M1",
"นี่คือ origin ของ Lateral lenticulostriate aa."
],
[
"M1 (early branch)",
"นี่คือ origin ของ Anterior temporal a."
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Middle cerebral a. (MCA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่",
"ถูก — มาจาก ICA terminal — แขนงใหญ่ (ต่อตรง)"
],
[
"Frontal operculum: motor face/arm, Broca (dominant)",
"นี่คือ territory ของ MCA superior division"
],
[
"Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata",
"นี่คือ territory ของ Lateral lenticulostriate aa."
],
[
"Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus",
"นี่คือ territory ของ MCA inferior division"
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical"
},
{
"p": "a",
"t": "MCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่”</i>",
"o": [
[
"Middle cerebral a. (MCA)",
"ถูก — มาจาก ICA terminal — แขนงใหญ่ (ต่อตรง)"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa. เลี้ยง Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata"
],
[
"MCA inferior division",
"MCA inferior division เลี้ยง Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus"
],
[
"MCA superior division",
"MCA superior division เลี้ยง Frontal operculum: motor face/arm, Broca (dominant)"
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Middle cerebral a. (MCA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Sylvian fissure",
"ถูก"
],
[
"Insula ด้านบน",
"นี่คือทางของ MCA superior division"
],
[
"Anterior perforated substance",
"นี่คือทางของ Lateral lenticulostriate aa."
],
[
"Insula ด้านล่าง",
"นี่คือทางของ MCA inferior division"
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical"
},
{
"p": "a",
"t": "MCA",
"q": "ถ้า <b>Middle cerebral a. (MCA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign",
"ถูก"
],
[
"Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping",
"นี่คือของ Lateral lenticulostriate aa."
],
[
"ACA–MCA: 'early bifurcation' อย่าสับสนกับ M2",
"นี่คือของ Anterior temporal a."
],
[
"Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')",
"นี่คือของ MCA inferior division"
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical"
},
{
"p": "a",
"t": "MCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign”</i>",
"o": [
[
"Middle cerebral a. (MCA)",
"ถูก — Middle cerebral a. (MCA) เลี้ยง Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่"
],
[
"MCA inferior division",
"MCA inferior division: Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')"
],
[
"MCA superior division",
"MCA superior division: Broca (expressive) aphasia + face/arm weakness"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa.: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Lateral lenticulostriate aa.</b> แยกมาจากอะไร?",
"o": [
[
"M1",
"ถูก — เลี้ยง Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata"
],
[
"M1 bifurcation → M2 inferior trunk",
"นี่คือ origin ของ MCA inferior division"
],
[
"M1 (early branch)",
"นี่คือ origin ของ Anterior temporal a."
],
[
"ICA terminal — แขนงใหญ่ (ต่อตรง)",
"นี่คือ origin ของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>Lateral lenticulostriate aa.</b><br>มาจาก: M1<br>เลี้ยง: Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Lateral lenticulostriate aa.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata",
"ถูก — มาจาก M1"
],
[
"Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่",
"นี่คือ territory ของ Middle cerebral a. (MCA)"
],
[
"Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus",
"นี่คือ territory ของ MCA inferior division"
],
[
"Frontal operculum: motor face/arm, Broca (dominant)",
"นี่คือ territory ของ MCA superior division"
]
],
"ap": "<b>Lateral lenticulostriate aa.</b><br>มาจาก: M1<br>เลี้ยง: Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
},
{
"p": "a",
"t": "MCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata”</i>",
"o": [
[
"Lateral lenticulostriate aa.",
"ถูก — มาจาก M1"
],
[
"MCA superior division",
"MCA superior division เลี้ยง Frontal operculum: motor face/arm, Broca (dominant)"
],
[
"Anterior temporal a.",
"Anterior temporal a. เลี้ยง Anterior temporal pole"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA) เลี้ยง Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่"
]
],
"ap": "<b>Lateral lenticulostriate aa.</b><br>มาจาก: M1<br>เลี้ยง: Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Lateral lenticulostriate aa.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Anterior perforated substance",
"ถูก"
],
[
"Insula ด้านล่าง",
"นี่คือทางของ MCA inferior division"
],
[
"Insula ด้านบน",
"นี่คือทางของ MCA superior division"
],
[
"Sylvian fissure",
"นี่คือทางของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>Lateral lenticulostriate aa.</b><br>มาจาก: M1<br>เลี้ยง: Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
},
{
"p": "a",
"t": "MCA",
"q": "ถ้า <b>Lateral lenticulostriate aa.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping",
"ถูก"
],
[
"Broca (expressive) aphasia + face/arm weakness",
"นี่คือของ MCA superior division"
],
[
"ACA–MCA: 'early bifurcation' อย่าสับสนกับ M2",
"นี่คือของ Anterior temporal a."
],
[
"Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')",
"นี่คือของ MCA inferior division"
]
],
"ap": "<b>Lateral lenticulostriate aa.</b><br>มาจาก: M1<br>เลี้ยง: Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
},
{
"p": "a",
"t": "MCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping”</i>",
"o": [
[
"Lateral lenticulostriate aa.",
"ถูก — Lateral lenticulostriate aa. เลี้ยง Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA): Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign"
],
[
"MCA inferior division",
"MCA inferior division: Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')"
],
[
"MCA superior division",
"MCA superior division: Broca (expressive) aphasia + face/arm weakness"
]
],
"ap": "<b>Lateral lenticulostriate aa.</b><br>มาจาก: M1<br>เลี้ยง: Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata<br>ทางเดิน/รู: Anterior perforated substance<br>⚠️ ผิดปกติ: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Anterior temporal a.</b> แยกมาจากอะไร?",
"o": [
[
"M1 (early branch)",
"ถูก — เลี้ยง Anterior temporal pole"
],
[
"M1 bifurcation → M2 superior trunk",
"นี่คือ origin ของ MCA superior division"
],
[
"ICA terminal — แขนงใหญ่ (ต่อตรง)",
"นี่คือ origin ของ Middle cerebral a. (MCA)"
],
[
"M1",
"นี่คือ origin ของ Lateral lenticulostriate aa."
]
],
"ap": "<b>Anterior temporal a.</b><br>มาจาก: M1 (early branch)<br>เลี้ยง: Anterior temporal pole<br>⚠️ ผิดปกติ: ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2"
},
{
"p": "a",
"t": "MCA",
"q": "<b>Anterior temporal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior temporal pole",
"ถูก — มาจาก M1 (early branch)"
],
[
"Frontal operculum: motor face/arm, Broca (dominant)",
"นี่คือ territory ของ MCA superior division"
],
[
"Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata",
"นี่คือ territory ของ Lateral lenticulostriate aa."
],
[
"Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่",
"นี่คือ territory ของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>Anterior temporal a.</b><br>มาจาก: M1 (early branch)<br>เลี้ยง: Anterior temporal pole<br>⚠️ ผิดปกติ: ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2"
},
{
"p": "a",
"t": "MCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior temporal pole”</i>",
"o": [
[
"Anterior temporal a.",
"ถูก — มาจาก M1 (early branch)"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA) เลี้ยง Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่"
],
[
"MCA inferior division",
"MCA inferior division เลี้ยง Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa. เลี้ยง Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata"
]
],
"ap": "<b>Anterior temporal a.</b><br>มาจาก: M1 (early branch)<br>เลี้ยง: Anterior temporal pole<br>⚠️ ผิดปกติ: ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2"
},
{
"p": "a",
"t": "MCA",
"q": "ถ้า <b>Anterior temporal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ACA–MCA: 'early bifurcation' อย่าสับสนกับ M2",
"ถูก"
],
[
"Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign",
"นี่คือของ Middle cerebral a. (MCA)"
],
[
"Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')",
"นี่คือของ MCA inferior division"
],
[
"Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping",
"นี่คือของ Lateral lenticulostriate aa."
]
],
"ap": "<b>Anterior temporal a.</b><br>มาจาก: M1 (early branch)<br>เลี้ยง: Anterior temporal pole<br>⚠️ ผิดปกติ: ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2"
},
{
"p": "a",
"t": "MCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2”</i>",
"o": [
[
"Anterior temporal a.",
"ถูก — Anterior temporal a. เลี้ยง Anterior temporal pole"
],
[
"MCA inferior division",
"MCA inferior division: Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')"
],
[
"MCA superior division",
"MCA superior division: Broca (expressive) aphasia + face/arm weakness"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA): Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign"
]
],
"ap": "<b>Anterior temporal a.</b><br>มาจาก: M1 (early branch)<br>เลี้ยง: Anterior temporal pole<br>⚠️ ผิดปกติ: ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2"
},
{
"p": "a",
"t": "MCA",
"q": "<b>MCA superior division</b> แยกมาจากอะไร?",
"o": [
[
"M1 bifurcation → M2 superior trunk",
"ถูก — เลี้ยง Frontal operculum: motor face/arm, Broca (dominant)"
],
[
"M1 (early branch)",
"นี่คือ origin ของ Anterior temporal a."
],
[
"M1",
"นี่คือ origin ของ Lateral lenticulostriate aa."
],
[
"ICA terminal — แขนงใหญ่ (ต่อตรง)",
"นี่คือ origin ของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>MCA superior division</b><br>มาจาก: M1 bifurcation → M2 superior trunk<br>เลี้ยง: Frontal operculum: motor face/arm, Broca (dominant)<br>ทางเดิน/รู: Insula ด้านบน<br>⚠️ ผิดปกติ: Broca (expressive) aphasia + face/arm weakness"
},
{
"p": "a",
"t": "MCA",
"q": "<b>MCA superior division</b> เลี้ยงบริเวณใด?",
"o": [
[
"Frontal operculum: motor face/arm, Broca (dominant)",
"ถูก — มาจาก M1 bifurcation → M2 superior trunk"
],
[
"Anterior temporal pole",
"นี่คือ territory ของ Anterior temporal a."
],
[
"Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata",
"นี่คือ territory ของ Lateral lenticulostriate aa."
],
[
"Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่",
"นี่คือ territory ของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>MCA superior division</b><br>มาจาก: M1 bifurcation → M2 superior trunk<br>เลี้ยง: Frontal operculum: motor face/arm, Broca (dominant)<br>ทางเดิน/รู: Insula ด้านบน<br>⚠️ ผิดปกติ: Broca (expressive) aphasia + face/arm weakness"
},
{
"p": "a",
"t": "MCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Frontal operculum: motor face/arm, Broca (dominant)”</i>",
"o": [
[
"MCA superior division",
"ถูก — มาจาก M1 bifurcation → M2 superior trunk"
],
[
"MCA inferior division",
"MCA inferior division เลี้ยง Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus"
],
[
"Anterior temporal a.",
"Anterior temporal a. เลี้ยง Anterior temporal pole"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa. เลี้ยง Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata"
]
],
"ap": "<b>MCA superior division</b><br>มาจาก: M1 bifurcation → M2 superior trunk<br>เลี้ยง: Frontal operculum: motor face/arm, Broca (dominant)<br>ทางเดิน/รู: Insula ด้านบน<br>⚠️ ผิดปกติ: Broca (expressive) aphasia + face/arm weakness"
},
{
"p": "a",
"t": "MCA",
"q": "<b>MCA superior division</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Insula ด้านบน",
"ถูก"
],
[
"Anterior perforated substance",
"นี่คือทางของ Lateral lenticulostriate aa."
],
[
"Sylvian fissure",
"นี่คือทางของ Middle cerebral a. (MCA)"
],
[
"Insula ด้านล่าง",
"นี่คือทางของ MCA inferior division"
]
],
"ap": "<b>MCA superior division</b><br>มาจาก: M1 bifurcation → M2 superior trunk<br>เลี้ยง: Frontal operculum: motor face/arm, Broca (dominant)<br>ทางเดิน/รู: Insula ด้านบน<br>⚠️ ผิดปกติ: Broca (expressive) aphasia + face/arm weakness"
},
{
"p": "a",
"t": "MCA",
"q": "ถ้า <b>MCA superior division</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Broca (expressive) aphasia + face/arm weakness",
"ถูก"
],
[
"Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')",
"นี่คือของ MCA inferior division"
],
[
"Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping",
"นี่คือของ Lateral lenticulostriate aa."
],
[
"Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign",
"นี่คือของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>MCA superior division</b><br>มาจาก: M1 bifurcation → M2 superior trunk<br>เลี้ยง: Frontal operculum: motor face/arm, Broca (dominant)<br>ทางเดิน/รู: Insula ด้านบน<br>⚠️ ผิดปกติ: Broca (expressive) aphasia + face/arm weakness"
},
{
"p": "a",
"t": "MCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Broca (expressive) aphasia + face/arm weakness”</i>",
"o": [
[
"MCA superior division",
"ถูก — MCA superior division เลี้ยง Frontal operculum: motor face/arm, Broca (dominant)"
],
[
"MCA inferior division",
"MCA inferior division: Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa.: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA): Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign"
]
],
"ap": "<b>MCA superior division</b><br>มาจาก: M1 bifurcation → M2 superior trunk<br>เลี้ยง: Frontal operculum: motor face/arm, Broca (dominant)<br>ทางเดิน/รู: Insula ด้านบน<br>⚠️ ผิดปกติ: Broca (expressive) aphasia + face/arm weakness"
},
{
"p": "a",
"t": "MCA",
"q": "<b>MCA inferior division</b> แยกมาจากอะไร?",
"o": [
[
"M1 bifurcation → M2 inferior trunk",
"ถูก — เลี้ยง Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus"
],
[
"ICA terminal — แขนงใหญ่ (ต่อตรง)",
"นี่คือ origin ของ Middle cerebral a. (MCA)"
],
[
"M1 (early branch)",
"นี่คือ origin ของ Anterior temporal a."
],
[
"M1",
"นี่คือ origin ของ Lateral lenticulostriate aa."
]
],
"ap": "<b>MCA inferior division</b><br>มาจาก: M1 bifurcation → M2 inferior trunk<br>เลี้ยง: Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus<br>ทางเดิน/รู: Insula ด้านล่าง<br>⚠️ ผิดปกติ: Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)"
},
{
"p": "a",
"t": "MCA",
"q": "<b>MCA inferior division</b> เลี้ยงบริเวณใด?",
"o": [
[
"Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus",
"ถูก — มาจาก M1 bifurcation → M2 inferior trunk"
],
[
"Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่",
"นี่คือ territory ของ Middle cerebral a. (MCA)"
],
[
"Frontal operculum: motor face/arm, Broca (dominant)",
"นี่คือ territory ของ MCA superior division"
],
[
"Anterior temporal pole",
"นี่คือ territory ของ Anterior temporal a."
]
],
"ap": "<b>MCA inferior division</b><br>มาจาก: M1 bifurcation → M2 inferior trunk<br>เลี้ยง: Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus<br>ทางเดิน/รู: Insula ด้านล่าง<br>⚠️ ผิดปกติ: Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)"
},
{
"p": "a",
"t": "MCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus”</i>",
"o": [
[
"MCA inferior division",
"ถูก — มาจาก M1 bifurcation → M2 inferior trunk"
],
[
"Anterior temporal a.",
"Anterior temporal a. เลี้ยง Anterior temporal pole"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA) เลี้ยง Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa. เลี้ยง Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata"
]
],
"ap": "<b>MCA inferior division</b><br>มาจาก: M1 bifurcation → M2 inferior trunk<br>เลี้ยง: Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus<br>ทางเดิน/รู: Insula ด้านล่าง<br>⚠️ ผิดปกติ: Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)"
},
{
"p": "a",
"t": "MCA",
"q": "<b>MCA inferior division</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Insula ด้านล่าง",
"ถูก"
],
[
"Insula ด้านบน",
"นี่คือทางของ MCA superior division"
],
[
"Sylvian fissure",
"นี่คือทางของ Middle cerebral a. (MCA)"
],
[
"Anterior perforated substance",
"นี่คือทางของ Lateral lenticulostriate aa."
]
],
"ap": "<b>MCA inferior division</b><br>มาจาก: M1 bifurcation → M2 inferior trunk<br>เลี้ยง: Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus<br>ทางเดิน/รู: Insula ด้านล่าง<br>⚠️ ผิดปกติ: Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)"
},
{
"p": "a",
"t": "MCA",
"q": "ถ้า <b>MCA inferior division</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Wernicke (receptive) aphasia + superior quadrantanopia ('pie in the sky')",
"ถูก"
],
[
"Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping",
"นี่คือของ Lateral lenticulostriate aa."
],
[
"ACA–MCA: 'early bifurcation' อย่าสับสนกับ M2",
"นี่คือของ Anterior temporal a."
],
[
"Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign",
"นี่คือของ Middle cerebral a. (MCA)"
]
],
"ap": "<b>MCA inferior division</b><br>มาจาก: M1 bifurcation → M2 inferior trunk<br>เลี้ยง: Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus<br>ทางเดิน/รู: Insula ด้านล่าง<br>⚠️ ผิดปกติ: Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)"
},
{
"p": "a",
"t": "MCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)”</i>",
"o": [
[
"MCA inferior division",
"ถูก — MCA inferior division เลี้ยง Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus"
],
[
"Middle cerebral a. (MCA)",
"Middle cerebral a. (MCA): Infarct → face/arm > leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign"
],
[
"Lateral lenticulostriate aa.",
"Lateral lenticulostriate aa.: Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping"
],
[
"Anterior temporal a.",
"Anterior temporal a.: ACA–MCA: 'early bifurcation' อย่าสับสนกับ M2"
]
],
"ap": "<b>MCA inferior division</b><br>มาจาก: M1 bifurcation → M2 inferior trunk<br>เลี้ยง: Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus<br>ทางเดิน/รู: Insula ด้านล่าง<br>⚠️ ผิดปกติ: Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior inferior cerebellar a. (PICA)</b> แยกมาจากอะไร?",
"o": [
[
"V4 vertebral — branch ใหญ่สุด",
"ถูก — เลี้ยง Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle"
],
[
"AICA (ส่วนใหญ่)",
"นี่คือ origin ของ Labyrinthine (internal auditory) a."
],
[
"P2 (distal)",
"นี่คือ origin ของ Lateral posterior choroidal a."
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior inferior cerebellar a. (PICA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"ถูก — มาจาก V4 vertebral — branch ใหญ่สุด"
],
[
"Pons (paramedian + short circumferential)",
"นี่คือ territory ของ Pontine perforators"
],
[
"Superior cerebellum, superior vermis, dentate nucleus, upper pons",
"นี่คือ territory ของ Superior cerebellar a. (SCA)"
],
[
"Choroid plexus lateral ventricle (atrium), pulvinar, LGB",
"นี่คือ territory ของ Lateral posterior choroidal a."
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle”</i>",
"o": [
[
"Posterior inferior cerebellar a. (PICA)",
"ถูก — มาจาก V4 vertebral — branch ใหญ่สุด"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Pontine perforators",
"Pontine perforators เลี้ยง Pons (paramedian + short circumferential)"
],
[
"Thalamoperforating (paramedian) aa.",
"Thalamoperforating (paramedian) aa. เลี้ยง Paramedian (medial) thalamus, rostral midbrain"
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior inferior cerebellar a. (PICA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"วนรอบ medulla → tonsil",
"ถูก"
],
[
"Choroidal fissure",
"นี่คือทางของ Lateral posterior choroidal a."
],
[
"Calcarine fissure",
"นี่คือทางของ Calcarine a."
],
[
"รอบ splenium",
"นี่คือทางของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Posterior inferior cerebellar a. (PICA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus",
"ถูก"
],
[
"Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign",
"นี่คือของ Thalamoperforating (paramedian) aa."
],
[
"Paramedian pontine lacune; ventral pons infarct → locked-in",
"นี่คือของ Pontine perforators"
],
[
"Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia",
"นี่คือของ Superior cerebellar a. (SCA)"
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus”</i>",
"o": [
[
"Posterior inferior cerebellar a. (PICA)",
"ถูก — Posterior inferior cerebellar a. (PICA) เลี้ยง Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle"
],
[
"Basilar a.",
"Basilar a.: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
],
[
"Thalamoperforating (paramedian) aa.",
"Thalamoperforating (paramedian) aa.: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign"
],
[
"Superior cerebellar a. (SCA)",
"Superior cerebellar a. (SCA): Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Anterior spinal a.</b> แยกมาจากอะไร?",
"o": [
[
"V4 ทั้ง 2 ข้าง → รวม midline",
"ถูก — เลี้ยง Anterior 2/3 spinal cord, medial medulla"
],
[
"PCA (P3/P4 หรือ parieto-occipital)",
"นี่คือ origin ของ Splenial a. (posterior pericallosal)"
],
[
"PCom",
"นี่คือ origin ของ Tuberothalamic (polar) a."
],
[
"Basilar a.",
"นี่คือ origin ของ Pontine perforators"
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Anterior spinal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior 2/3 spinal cord, medial medulla",
"ถูก — มาจาก V4 ทั้ง 2 ข้าง → รวม midline"
],
[
"Primary visual cortex (V1)",
"นี่คือ territory ของ Calcarine a."
],
[
"Pons, cerebellum (AICA/SCA), midbrain, PCA territory",
"นี่คือ territory ของ Basilar a."
],
[
"Splenium of CC",
"นี่คือ territory ของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior 2/3 spinal cord, medial medulla”</i>",
"o": [
[
"Anterior spinal a.",
"ถูก — มาจาก V4 ทั้ง 2 ข้าง → รวม midline"
],
[
"Posterior spinal aa.",
"Posterior spinal aa. เลี้ยง Posterior 1/3 cord (dorsal columns)"
],
[
"Parieto-occipital a.",
"Parieto-occipital a. เลี้ยง Cuneus, precuneus"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a. เลี้ยง Inner ear: cochlea + vestibule"
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Anterior spinal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Foramen magnum ลงตาม anterior median fissure",
"ถูก"
],
[
"CPA cistern, loop เข้า IAC ได้",
"นี่คือทางของ Anterior inferior cerebellar a. (AICA)"
],
[
"วนรอบ medulla → tonsil",
"นี่คือทางของ Posterior inferior cerebellar a. (PICA)"
],
[
"Ambient cistern",
"นี่คือทางของ Superior cerebellar a. (SCA)"
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Anterior spinal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome",
"ถูก"
],
[
"AICA infarct → ipsilateral deafness + facial palsy + ataxia",
"นี่คือของ Anterior inferior cerebellar a. (AICA)"
],
[
"Hemianopia; bilateral → cortical blindness (Anton syndrome)",
"นี่คือของ Calcarine a."
],
[
"Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign",
"นี่คือของ Thalamoperforating (paramedian) aa."
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome”</i>",
"o": [
[
"Anterior spinal a.",
"ถูก — Anterior spinal a. เลี้ยง Anterior 2/3 spinal cord, medial medulla"
],
[
"Superior cerebellar a. (SCA)",
"Superior cerebellar a. (SCA): Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
],
[
"Calcarine a.",
"Calcarine a.: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
],
[
"Basilar a.",
"Basilar a.: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior spinal aa.</b> แยกมาจากอะไร?",
"o": [
[
"V4 หรือ PICA",
"ถูก — เลี้ยง Posterior 1/3 cord (dorsal columns)"
],
[
"P2 (distal)",
"นี่คือ origin ของ Lateral posterior choroidal a."
],
[
"P2 (proximal)",
"นี่คือ origin ของ Medial posterior choroidal a."
],
[
"Proximal basilar",
"นี่คือ origin ของ Anterior inferior cerebellar a. (AICA)"
]
],
"ap": "<b>Posterior spinal aa.</b><br>มาจาก: V4 หรือ PICA<br>เลี้ยง: Posterior 1/3 cord (dorsal columns)<br>⚠️ ผิดปกติ: Posterior cord syndrome (proprioception หาย) — พบน้อย"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior spinal aa.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior 1/3 cord (dorsal columns)",
"ถูก — มาจาก V4 หรือ PICA"
],
[
"Pons (paramedian + short circumferential)",
"นี่คือ territory ของ Pontine perforators"
],
[
"Anterior thalamus (VA, reticular, mammillothalamic tract)",
"นี่คือ territory ของ Tuberothalamic (polar) a."
],
[
"Primary visual cortex (V1)",
"นี่คือ territory ของ Calcarine a."
]
],
"ap": "<b>Posterior spinal aa.</b><br>มาจาก: V4 หรือ PICA<br>เลี้ยง: Posterior 1/3 cord (dorsal columns)<br>⚠️ ผิดปกติ: Posterior cord syndrome (proprioception หาย) — พบน้อย"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior 1/3 cord (dorsal columns)”</i>",
"o": [
[
"Posterior spinal aa.",
"ถูก — มาจาก V4 หรือ PICA"
],
[
"Anterior spinal a.",
"Anterior spinal a. เลี้ยง Anterior 2/3 spinal cord, medial medulla"
],
[
"Medial posterior choroidal a.",
"Medial posterior choroidal a. เลี้ยง Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus"
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal) เลี้ยง Splenium of CC"
]
],
"ap": "<b>Posterior spinal aa.</b><br>มาจาก: V4 หรือ PICA<br>เลี้ยง: Posterior 1/3 cord (dorsal columns)<br>⚠️ ผิดปกติ: Posterior cord syndrome (proprioception หาย) — พบน้อย"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Posterior spinal aa.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Posterior cord syndrome (proprioception หาย) — พบน้อย",
"ถูก"
],
[
"Paramedian pontine lacune; ventral pons infarct → locked-in",
"นี่คือของ Pontine perforators"
],
[
"Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus",
"นี่คือของ Posterior inferior cerebellar a. (PICA)"
],
[
"Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)",
"นี่คือของ Posterior cerebral a. (PCA)"
]
],
"ap": "<b>Posterior spinal aa.</b><br>มาจาก: V4 หรือ PICA<br>เลี้ยง: Posterior 1/3 cord (dorsal columns)<br>⚠️ ผิดปกติ: Posterior cord syndrome (proprioception หาย) — พบน้อย"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Posterior cord syndrome (proprioception หาย) — พบน้อย”</i>",
"o": [
[
"Posterior spinal aa.",
"ถูก — Posterior spinal aa. เลี้ยง Posterior 1/3 cord (dorsal columns)"
],
[
"Pontine perforators",
"Pontine perforators: Paramedian pontine lacune; ventral pons infarct → locked-in"
],
[
"Basilar a.",
"Basilar a.: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
],
[
"Parieto-occipital a.",
"Parieto-occipital a.: Inferior quadrantanopia"
]
],
"ap": "<b>Posterior spinal aa.</b><br>มาจาก: V4 หรือ PICA<br>เลี้ยง: Posterior 1/3 cord (dorsal columns)<br>⚠️ ผิดปกติ: Posterior cord syndrome (proprioception หาย) — พบน้อย"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Basilar a.</b> แยกมาจากอะไร?",
"o": [
[
"รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction",
"ถูก — เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
],
[
"Basilar a.",
"นี่คือ origin ของ Pontine perforators"
],
[
"V4 vertebral — branch ใหญ่สุด",
"นี่คือ origin ของ Posterior inferior cerebellar a. (PICA)"
],
[
"AICA (ส่วนใหญ่)",
"นี่คือ origin ของ Labyrinthine (internal auditory) a."
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Basilar a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Pons, cerebellum (AICA/SCA), midbrain, PCA territory",
"ถูก — มาจาก รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction"
],
[
"Occipital lobe (visual), inferomedial temporal, thalamus, midbrain",
"นี่คือ territory ของ Posterior cerebral a. (PCA)"
],
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"นี่คือ territory ของ Posterior inferior cerebellar a. (PICA)"
],
[
"Inner ear: cochlea + vestibule",
"นี่คือ territory ของ Labyrinthine (internal auditory) a."
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Pons, cerebellum (AICA/SCA), midbrain, PCA territory”</i>",
"o": [
[
"Basilar a.",
"ถูก — มาจาก รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Superior cerebellar a. (SCA)",
"Superior cerebellar a. (SCA) เลี้ยง Superior cerebellum, superior vermis, dentate nucleus, upper pons"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) เลี้ยง Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle"
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Basilar a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Prepontine cistern หน้า pons",
"ถูก"
],
[
"Choroidal fissure",
"นี่คือทางของ Lateral posterior choroidal a."
],
[
"วนรอบ midbrain ใน ambient cistern",
"นี่คือทางของ Posterior cerebral a. (PCA)"
],
[
"วนรอบ medulla → tonsil",
"นี่คือทางของ Posterior inferior cerebellar a. (PICA)"
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Basilar a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm",
"ถูก"
],
[
"Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)",
"นี่คือของ Posterior cerebral a. (PCA)"
],
[
"Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)",
"นี่คือของ Tuberothalamic (polar) a."
],
[
"Collateral ต่อ pericallosal (ACA); alexia without agraphia",
"นี่คือของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm”</i>",
"o": [
[
"Basilar a.",
"ถูก — Basilar a. เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA): Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus"
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa.: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
],
[
"Superior cerebellar a. (SCA)",
"Superior cerebellar a. (SCA): Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Anterior inferior cerebellar a. (AICA)</b> แยกมาจากอะไร?",
"o": [
[
"Proximal basilar",
"ถูก — เลี้ยง Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a."
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
],
[
"V4 vertebral — branch ใหญ่สุด",
"นี่คือ origin ของ Posterior inferior cerebellar a. (PICA)"
],
[
"PCA (P3/P4 หรือ parieto-occipital)",
"นี่คือ origin ของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Anterior inferior cerebellar a. (AICA)</b><br>มาจาก: Proximal basilar<br>เลี้ยง: Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.<br>ทางเดิน/รู: CPA cistern, loop เข้า IAC ได้<br>⚠️ ผิดปกติ: AICA infarct → ipsilateral deafness + facial palsy + ataxia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Anterior inferior cerebellar a. (AICA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.",
"ถูก — มาจาก Proximal basilar"
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
],
[
"Choroid plexus lateral ventricle (atrium), pulvinar, LGB",
"นี่คือ territory ของ Lateral posterior choroidal a."
],
[
"Pons (paramedian + short circumferential)",
"นี่คือ territory ของ Pontine perforators"
]
],
"ap": "<b>Anterior inferior cerebellar a. (AICA)</b><br>มาจาก: Proximal basilar<br>เลี้ยง: Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.<br>ทางเดิน/รู: CPA cistern, loop เข้า IAC ได้<br>⚠️ ผิดปกติ: AICA infarct → ipsilateral deafness + facial palsy + ataxia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.”</i>",
"o": [
[
"Anterior inferior cerebellar a. (AICA)",
"ถูก — มาจาก Proximal basilar"
],
[
"Lateral posterior choroidal a.",
"Lateral posterior choroidal a. เลี้ยง Choroid plexus lateral ventricle (atrium), pulvinar, LGB"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Anterior spinal a.",
"Anterior spinal a. เลี้ยง Anterior 2/3 spinal cord, medial medulla"
]
],
"ap": "<b>Anterior inferior cerebellar a. (AICA)</b><br>มาจาก: Proximal basilar<br>เลี้ยง: Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.<br>ทางเดิน/รู: CPA cistern, loop เข้า IAC ได้<br>⚠️ ผิดปกติ: AICA infarct → ipsilateral deafness + facial palsy + ataxia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Anterior inferior cerebellar a. (AICA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"CPA cistern, loop เข้า IAC ได้",
"ถูก"
],
[
"Choroidal fissure",
"นี่คือทางของ Lateral posterior choroidal a."
],
[
"วนรอบ midbrain ใน ambient cistern",
"นี่คือทางของ Posterior cerebral a. (PCA)"
],
[
"Parieto-occipital sulcus",
"นี่คือทางของ Parieto-occipital a."
]
],
"ap": "<b>Anterior inferior cerebellar a. (AICA)</b><br>มาจาก: Proximal basilar<br>เลี้ยง: Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.<br>ทางเดิน/รู: CPA cistern, loop เข้า IAC ได้<br>⚠️ ผิดปกติ: AICA infarct → ipsilateral deafness + facial palsy + ataxia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Anterior inferior cerebellar a. (AICA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"AICA infarct → ipsilateral deafness + facial palsy + ataxia",
"ถูก"
],
[
"Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia",
"นี่คือของ Superior cerebellar a. (SCA)"
],
[
"Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome",
"นี่คือของ Anterior spinal a."
],
[
"Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm",
"นี่คือของ Basilar a."
]
],
"ap": "<b>Anterior inferior cerebellar a. (AICA)</b><br>มาจาก: Proximal basilar<br>เลี้ยง: Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.<br>ทางเดิน/รู: CPA cistern, loop เข้า IAC ได้<br>⚠️ ผิดปกติ: AICA infarct → ipsilateral deafness + facial palsy + ataxia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“AICA infarct → ipsilateral deafness + facial palsy + ataxia”</i>",
"o": [
[
"Anterior inferior cerebellar a. (AICA)",
"ถูก — Anterior inferior cerebellar a. (AICA) เลี้ยง Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a."
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a.: Sudden SNHL + vertigo (end artery)"
],
[
"Medial posterior choroidal a.",
"Medial posterior choroidal a.: Feeder pineal/tectal tumor, vein of Galen malformation"
],
[
"Posterior cerebral a. (PCA)",
"Posterior cerebral a. (PCA): Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)"
]
],
"ap": "<b>Anterior inferior cerebellar a. (AICA)</b><br>มาจาก: Proximal basilar<br>เลี้ยง: Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.<br>ทางเดิน/รู: CPA cistern, loop เข้า IAC ได้<br>⚠️ ผิดปกติ: AICA infarct → ipsilateral deafness + facial palsy + ataxia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Labyrinthine (internal auditory) a.</b> แยกมาจากอะไร?",
"o": [
[
"AICA (ส่วนใหญ่)",
"ถูก — เลี้ยง Inner ear: cochlea + vestibule"
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
],
[
"V4 หรือ PICA",
"นี่คือ origin ของ Posterior spinal aa."
],
[
"V4 ทั้ง 2 ข้าง → รวม midline",
"นี่คือ origin ของ Anterior spinal a."
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Labyrinthine (internal auditory) a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Inner ear: cochlea + vestibule",
"ถูก — มาจาก AICA (ส่วนใหญ่)"
],
[
"Lateral (ventrolateral) thalamus — VPL/VPM",
"นี่คือ territory ของ Thalamogeniculate aa."
],
[
"Anterior 2/3 spinal cord, medial medulla",
"นี่คือ territory ของ Anterior spinal a."
],
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"นี่คือ territory ของ Posterior inferior cerebellar a. (PICA)"
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Inner ear: cochlea + vestibule”</i>",
"o": [
[
"Labyrinthine (internal auditory) a.",
"ถูก — มาจาก AICA (ส่วนใหญ่)"
],
[
"Basilar a.",
"Basilar a. เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
],
[
"Lateral posterior choroidal a.",
"Lateral posterior choroidal a. เลี้ยง Choroid plexus lateral ventricle (atrium), pulvinar, LGB"
],
[
"Posterior cerebral a. (PCA)",
"Posterior cerebral a. (PCA) เลี้ยง Occipital lobe (visual), inferomedial temporal, thalamus, midbrain"
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Labyrinthine (internal auditory) a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Internal auditory canal",
"ถูก"
],
[
"Foramen magnum ลงตาม anterior median fissure",
"นี่คือทางของ Anterior spinal a."
],
[
"Ambient cistern",
"นี่คือทางของ Superior cerebellar a. (SCA)"
],
[
"Parieto-occipital sulcus",
"นี่คือทางของ Parieto-occipital a."
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Labyrinthine (internal auditory) a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Sudden SNHL + vertigo (end artery)",
"ถูก"
],
[
"AICA infarct → ipsilateral deafness + facial palsy + ataxia",
"นี่คือของ Anterior inferior cerebellar a. (AICA)"
],
[
"Hemianopia; bilateral → cortical blindness (Anton syndrome)",
"นี่คือของ Calcarine a."
],
[
"Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus",
"นี่คือของ Posterior inferior cerebellar a. (PICA)"
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Sudden SNHL + vertigo (end artery)”</i>",
"o": [
[
"Labyrinthine (internal auditory) a.",
"ถูก — Labyrinthine (internal auditory) a. เลี้ยง Inner ear: cochlea + vestibule"
],
[
"Thalamoperforating (paramedian) aa.",
"Thalamoperforating (paramedian) aa.: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign"
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa.: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
],
[
"Pontine perforators",
"Pontine perforators: Paramedian pontine lacune; ventral pons infarct → locked-in"
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Pontine perforators</b> แยกมาจากอะไร?",
"o": [
[
"Basilar a.",
"ถูก — เลี้ยง Pons (paramedian + short circumferential)"
],
[
"P1",
"นี่คือ origin ของ Thalamoperforating (paramedian) aa."
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
],
[
"P2 (proximal)",
"นี่คือ origin ของ Medial posterior choroidal a."
]
],
"ap": "<b>Pontine perforators</b><br>มาจาก: Basilar a.<br>เลี้ยง: Pons (paramedian + short circumferential)<br>⚠️ ผิดปกติ: Paramedian pontine lacune; ventral pons infarct → locked-in"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Pontine perforators</b> เลี้ยงบริเวณใด?",
"o": [
[
"Pons (paramedian + short circumferential)",
"ถูก — มาจาก Basilar a."
],
[
"Choroid plexus lateral ventricle (atrium), pulvinar, LGB",
"นี่คือ territory ของ Lateral posterior choroidal a."
],
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"นี่คือ territory ของ Posterior inferior cerebellar a. (PICA)"
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
]
],
"ap": "<b>Pontine perforators</b><br>มาจาก: Basilar a.<br>เลี้ยง: Pons (paramedian + short circumferential)<br>⚠️ ผิดปกติ: Paramedian pontine lacune; ventral pons infarct → locked-in"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Pons (paramedian + short circumferential)”</i>",
"o": [
[
"Pontine perforators",
"ถูก — มาจาก Basilar a."
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal) เลี้ยง Splenium of CC"
],
[
"Lateral posterior choroidal a.",
"Lateral posterior choroidal a. เลี้ยง Choroid plexus lateral ventricle (atrium), pulvinar, LGB"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) เลี้ยง Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle"
]
],
"ap": "<b>Pontine perforators</b><br>มาจาก: Basilar a.<br>เลี้ยง: Pons (paramedian + short circumferential)<br>⚠️ ผิดปกติ: Paramedian pontine lacune; ventral pons infarct → locked-in"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Pontine perforators</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Paramedian pontine lacune; ventral pons infarct → locked-in",
"ถูก"
],
[
"Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia",
"นี่คือของ Superior cerebellar a. (SCA)"
],
[
"Posterior cord syndrome (proprioception หาย) — พบน้อย",
"นี่คือของ Posterior spinal aa."
],
[
"Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome",
"นี่คือของ Anterior spinal a."
]
],
"ap": "<b>Pontine perforators</b><br>มาจาก: Basilar a.<br>เลี้ยง: Pons (paramedian + short circumferential)<br>⚠️ ผิดปกติ: Paramedian pontine lacune; ventral pons infarct → locked-in"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Paramedian pontine lacune; ventral pons infarct → locked-in”</i>",
"o": [
[
"Pontine perforators",
"ถูก — Pontine perforators เลี้ยง Pons (paramedian + short circumferential)"
],
[
"Calcarine a.",
"Calcarine a.: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal): Collateral ต่อ pericallosal (ACA); alexia without agraphia"
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa.: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
]
],
"ap": "<b>Pontine perforators</b><br>มาจาก: Basilar a.<br>เลี้ยง: Pons (paramedian + short circumferential)<br>⚠️ ผิดปกติ: Paramedian pontine lacune; ventral pons infarct → locked-in"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Superior cerebellar a. (SCA)</b> แยกมาจากอะไร?",
"o": [
[
"Distal basilar (ใต้ PCA)",
"ถูก — เลี้ยง Superior cerebellum, superior vermis, dentate nucleus, upper pons"
],
[
"P1",
"นี่คือ origin ของ Thalamoperforating (paramedian) aa."
],
[
"PCA (P3/P4 หรือ parieto-occipital)",
"นี่คือ origin ของ Splenial a. (posterior pericallosal)"
],
[
"V4 vertebral — branch ใหญ่สุด",
"นี่คือ origin ของ Posterior inferior cerebellar a. (PICA)"
]
],
"ap": "<b>Superior cerebellar a. (SCA)</b><br>มาจาก: Distal basilar (ใต้ PCA)<br>เลี้ยง: Superior cerebellum, superior vermis, dentate nucleus, upper pons<br>ทางเดิน/รู: Ambient cistern<br>⚠️ ผิดปกติ: Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Superior cerebellar a. (SCA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Superior cerebellum, superior vermis, dentate nucleus, upper pons",
"ถูก — มาจาก Distal basilar (ใต้ PCA)"
],
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"นี่คือ territory ของ Posterior inferior cerebellar a. (PICA)"
],
[
"Choroid plexus lateral ventricle (atrium), pulvinar, LGB",
"นี่คือ territory ของ Lateral posterior choroidal a."
],
[
"Inner ear: cochlea + vestibule",
"นี่คือ territory ของ Labyrinthine (internal auditory) a."
]
],
"ap": "<b>Superior cerebellar a. (SCA)</b><br>มาจาก: Distal basilar (ใต้ PCA)<br>เลี้ยง: Superior cerebellum, superior vermis, dentate nucleus, upper pons<br>ทางเดิน/รู: Ambient cistern<br>⚠️ ผิดปกติ: Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Superior cerebellum, superior vermis, dentate nucleus, upper pons”</i>",
"o": [
[
"Superior cerebellar a. (SCA)",
"ถูก — มาจาก Distal basilar (ใต้ PCA)"
],
[
"Thalamoperforating (paramedian) aa.",
"Thalamoperforating (paramedian) aa. เลี้ยง Paramedian (medial) thalamus, rostral midbrain"
],
[
"Anterior spinal a.",
"Anterior spinal a. เลี้ยง Anterior 2/3 spinal cord, medial medulla"
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal) เลี้ยง Splenium of CC"
]
],
"ap": "<b>Superior cerebellar a. (SCA)</b><br>มาจาก: Distal basilar (ใต้ PCA)<br>เลี้ยง: Superior cerebellum, superior vermis, dentate nucleus, upper pons<br>ทางเดิน/รู: Ambient cistern<br>⚠️ ผิดปกติ: Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Superior cerebellar a. (SCA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Ambient cistern",
"ถูก"
],
[
"Prepontine cistern หน้า pons",
"นี่คือทางของ Basilar a."
],
[
"Choroidal fissure",
"นี่คือทางของ Lateral posterior choroidal a."
],
[
"รอบ splenium",
"นี่คือทางของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Superior cerebellar a. (SCA)</b><br>มาจาก: Distal basilar (ใต้ PCA)<br>เลี้ยง: Superior cerebellum, superior vermis, dentate nucleus, upper pons<br>ทางเดิน/รู: Ambient cistern<br>⚠️ ผิดปกติ: Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Superior cerebellar a. (SCA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia",
"ถูก"
],
[
"Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus",
"นี่คือของ Posterior inferior cerebellar a. (PICA)"
],
[
"AICA infarct → ipsilateral deafness + facial palsy + ataxia",
"นี่คือของ Anterior inferior cerebellar a. (AICA)"
],
[
"Collateral ต่อ pericallosal (ACA); alexia without agraphia",
"นี่คือของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Superior cerebellar a. (SCA)</b><br>มาจาก: Distal basilar (ใต้ PCA)<br>เลี้ยง: Superior cerebellum, superior vermis, dentate nucleus, upper pons<br>ทางเดิน/รู: Ambient cistern<br>⚠️ ผิดปกติ: Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia”</i>",
"o": [
[
"Superior cerebellar a. (SCA)",
"ถูก — Superior cerebellar a. (SCA) เลี้ยง Superior cerebellum, superior vermis, dentate nucleus, upper pons"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a.: Sudden SNHL + vertigo (end artery)"
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal): Collateral ต่อ pericallosal (ACA); alexia without agraphia"
],
[
"Anterior spinal a.",
"Anterior spinal a.: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
]
],
"ap": "<b>Superior cerebellar a. (SCA)</b><br>มาจาก: Distal basilar (ใต้ PCA)<br>เลี้ยง: Superior cerebellum, superior vermis, dentate nucleus, upper pons<br>ทางเดิน/รู: Ambient cistern<br>⚠️ ผิดปกติ: Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior cerebral a. (PCA)</b> แยกมาจากอะไร?",
"o": [
[
"Basilar tip (หรือ ICA ผ่าน fetal PCom)",
"ถูก — เลี้ยง Occipital lobe (visual), inferomedial temporal, thalamus, midbrain"
],
[
"V4 หรือ PICA",
"นี่คือ origin ของ Posterior spinal aa."
],
[
"V4 vertebral — branch ใหญ่สุด",
"นี่คือ origin ของ Posterior inferior cerebellar a. (PICA)"
],
[
"V4 ทั้ง 2 ข้าง → รวม midline",
"นี่คือ origin ของ Anterior spinal a."
]
],
"ap": "<b>Posterior cerebral a. (PCA)</b><br>มาจาก: Basilar tip (หรือ ICA ผ่าน fetal PCom)<br>เลี้ยง: Occipital lobe (visual), inferomedial temporal, thalamus, midbrain<br>ทางเดิน/รู: วนรอบ midbrain ใน ambient cistern<br>⚠️ ผิดปกติ: Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)<br>🧠 P1 → PCom → P2 → P3 → P4"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior cerebral a. (PCA)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Occipital lobe (visual), inferomedial temporal, thalamus, midbrain",
"ถูก — มาจาก Basilar tip (หรือ ICA ผ่าน fetal PCom)"
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
],
[
"Anterior 2/3 spinal cord, medial medulla",
"นี่คือ territory ของ Anterior spinal a."
],
[
"Cuneus, precuneus",
"นี่คือ territory ของ Parieto-occipital a."
]
],
"ap": "<b>Posterior cerebral a. (PCA)</b><br>มาจาก: Basilar tip (หรือ ICA ผ่าน fetal PCom)<br>เลี้ยง: Occipital lobe (visual), inferomedial temporal, thalamus, midbrain<br>ทางเดิน/รู: วนรอบ midbrain ใน ambient cistern<br>⚠️ ผิดปกติ: Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)<br>🧠 P1 → PCom → P2 → P3 → P4"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Occipital lobe (visual), inferomedial temporal, thalamus, midbrain”</i>",
"o": [
[
"Posterior cerebral a. (PCA)",
"ถูก — มาจาก Basilar tip (หรือ ICA ผ่าน fetal PCom)"
],
[
"Posterior spinal aa.",
"Posterior spinal aa. เลี้ยง Posterior 1/3 cord (dorsal columns)"
],
[
"Basilar a.",
"Basilar a. เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a. เลี้ยง Inner ear: cochlea + vestibule"
]
],
"ap": "<b>Posterior cerebral a. (PCA)</b><br>มาจาก: Basilar tip (หรือ ICA ผ่าน fetal PCom)<br>เลี้ยง: Occipital lobe (visual), inferomedial temporal, thalamus, midbrain<br>ทางเดิน/รู: วนรอบ midbrain ใน ambient cistern<br>⚠️ ผิดปกติ: Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)<br>🧠 P1 → PCom → P2 → P3 → P4"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Posterior cerebral a. (PCA)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"วนรอบ midbrain ใน ambient cistern",
"ถูก"
],
[
"Calcarine fissure",
"นี่คือทางของ Calcarine a."
],
[
"Parieto-occipital sulcus",
"นี่คือทางของ Parieto-occipital a."
],
[
"Choroidal fissure",
"นี่คือทางของ Lateral posterior choroidal a."
]
],
"ap": "<b>Posterior cerebral a. (PCA)</b><br>มาจาก: Basilar tip (หรือ ICA ผ่าน fetal PCom)<br>เลี้ยง: Occipital lobe (visual), inferomedial temporal, thalamus, midbrain<br>ทางเดิน/รู: วนรอบ midbrain ใน ambient cistern<br>⚠️ ผิดปกติ: Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)<br>🧠 P1 → PCom → P2 → P3 → P4"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Posterior cerebral a. (PCA)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)",
"ถูก"
],
[
"Collateral ต่อ pericallosal (ACA); alexia without agraphia",
"นี่คือของ Splenial a. (posterior pericallosal)"
],
[
"Feeder pineal/tectal tumor, vein of Galen malformation",
"นี่คือของ Medial posterior choroidal a."
],
[
"Paramedian pontine lacune; ventral pons infarct → locked-in",
"นี่คือของ Pontine perforators"
]
],
"ap": "<b>Posterior cerebral a. (PCA)</b><br>มาจาก: Basilar tip (หรือ ICA ผ่าน fetal PCom)<br>เลี้ยง: Occipital lobe (visual), inferomedial temporal, thalamus, midbrain<br>ทางเดิน/รู: วนรอบ midbrain ใน ambient cistern<br>⚠️ ผิดปกติ: Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)<br>🧠 P1 → PCom → P2 → P3 → P4"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)”</i>",
"o": [
[
"Posterior cerebral a. (PCA)",
"ถูก — Posterior cerebral a. (PCA) เลี้ยง Occipital lobe (visual), inferomedial temporal, thalamus, midbrain"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a.: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
],
[
"Lateral posterior choroidal a.",
"Lateral posterior choroidal a.: Feeder atrial choroid plexus tumor/intraventricular meningioma"
],
[
"Thalamoperforating (paramedian) aa.",
"Thalamoperforating (paramedian) aa.: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign"
]
],
"ap": "<b>Posterior cerebral a. (PCA)</b><br>มาจาก: Basilar tip (หรือ ICA ผ่าน fetal PCom)<br>เลี้ยง: Occipital lobe (visual), inferomedial temporal, thalamus, midbrain<br>ทางเดิน/รู: วนรอบ midbrain ใน ambient cistern<br>⚠️ ผิดปกติ: Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)<br>🧠 P1 → PCom → P2 → P3 → P4"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Thalamoperforating (paramedian) aa.</b> แยกมาจากอะไร?",
"o": [
[
"P1",
"ถูก — เลี้ยง Paramedian (medial) thalamus, rostral midbrain"
],
[
"P2 (proximal)",
"นี่คือ origin ของ Medial posterior choroidal a."
],
[
"V4 vertebral — branch ใหญ่สุด",
"นี่คือ origin ของ Posterior inferior cerebellar a. (PICA)"
],
[
"V4 หรือ PICA",
"นี่คือ origin ของ Posterior spinal aa."
]
],
"ap": "<b>Thalamoperforating (paramedian) aa.</b><br>มาจาก: P1<br>เลี้ยง: Paramedian (medial) thalamus, rostral midbrain<br>ทางเดิน/รู: Posterior perforated substance<br>⚠️ ผิดปกติ: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign<br>🧠 Tubby Tom Gets Chocolate"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Thalamoperforating (paramedian) aa.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Paramedian (medial) thalamus, rostral midbrain",
"ถูก — มาจาก P1"
],
[
"Anterior 2/3 spinal cord, medial medulla",
"นี่คือ territory ของ Anterior spinal a."
],
[
"Choroid plexus lateral ventricle (atrium), pulvinar, LGB",
"นี่คือ territory ของ Lateral posterior choroidal a."
],
[
"Superior cerebellum, superior vermis, dentate nucleus, upper pons",
"นี่คือ territory ของ Superior cerebellar a. (SCA)"
]
],
"ap": "<b>Thalamoperforating (paramedian) aa.</b><br>มาจาก: P1<br>เลี้ยง: Paramedian (medial) thalamus, rostral midbrain<br>ทางเดิน/รู: Posterior perforated substance<br>⚠️ ผิดปกติ: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign<br>🧠 Tubby Tom Gets Chocolate"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Paramedian (medial) thalamus, rostral midbrain”</i>",
"o": [
[
"Thalamoperforating (paramedian) aa.",
"ถูก — มาจาก P1"
],
[
"Basilar a.",
"Basilar a. เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
],
[
"Superior cerebellar a. (SCA)",
"Superior cerebellar a. (SCA) เลี้ยง Superior cerebellum, superior vermis, dentate nucleus, upper pons"
],
[
"Posterior cerebral a. (PCA)",
"Posterior cerebral a. (PCA) เลี้ยง Occipital lobe (visual), inferomedial temporal, thalamus, midbrain"
]
],
"ap": "<b>Thalamoperforating (paramedian) aa.</b><br>มาจาก: P1<br>เลี้ยง: Paramedian (medial) thalamus, rostral midbrain<br>ทางเดิน/รู: Posterior perforated substance<br>⚠️ ผิดปกติ: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign<br>🧠 Tubby Tom Gets Chocolate"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Thalamoperforating (paramedian) aa.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Posterior perforated substance",
"ถูก"
],
[
"Foramen magnum ลงตาม anterior median fissure",
"นี่คือทางของ Anterior spinal a."
],
[
"Prepontine cistern หน้า pons",
"นี่คือทางของ Basilar a."
],
[
"Ambient cistern",
"นี่คือทางของ Superior cerebellar a. (SCA)"
]
],
"ap": "<b>Thalamoperforating (paramedian) aa.</b><br>มาจาก: P1<br>เลี้ยง: Paramedian (medial) thalamus, rostral midbrain<br>ทางเดิน/รู: Posterior perforated substance<br>⚠️ ผิดปกติ: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign<br>🧠 Tubby Tom Gets Chocolate"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Thalamoperforating (paramedian) aa.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign",
"ถูก"
],
[
"Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm",
"นี่คือของ Basilar a."
],
[
"Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)",
"นี่คือของ Posterior cerebral a. (PCA)"
],
[
"Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)",
"นี่คือของ Tuberothalamic (polar) a."
]
],
"ap": "<b>Thalamoperforating (paramedian) aa.</b><br>มาจาก: P1<br>เลี้ยง: Paramedian (medial) thalamus, rostral midbrain<br>ทางเดิน/รู: Posterior perforated substance<br>⚠️ ผิดปกติ: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign<br>🧠 Tubby Tom Gets Chocolate"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign”</i>",
"o": [
[
"Thalamoperforating (paramedian) aa.",
"ถูก — Thalamoperforating (paramedian) aa. เลี้ยง Paramedian (medial) thalamus, rostral midbrain"
],
[
"Anterior spinal a.",
"Anterior spinal a.: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
],
[
"Medial posterior choroidal a.",
"Medial posterior choroidal a.: Feeder pineal/tectal tumor, vein of Galen malformation"
],
[
"Posterior spinal aa.",
"Posterior spinal aa.: Posterior cord syndrome (proprioception หาย) — พบน้อย"
]
],
"ap": "<b>Thalamoperforating (paramedian) aa.</b><br>มาจาก: P1<br>เลี้ยง: Paramedian (medial) thalamus, rostral midbrain<br>ทางเดิน/รู: Posterior perforated substance<br>⚠️ ผิดปกติ: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign<br>🧠 Tubby Tom Gets Chocolate"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Thalamogeniculate aa.</b> แยกมาจากอะไร?",
"o": [
[
"P2",
"ถูก — เลี้ยง Lateral (ventrolateral) thalamus — VPL/VPM"
],
[
"Basilar a.",
"นี่คือ origin ของ Pontine perforators"
],
[
"P1",
"นี่คือ origin ของ Thalamoperforating (paramedian) aa."
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
]
],
"ap": "<b>Thalamogeniculate aa.</b><br>มาจาก: P2<br>เลี้ยง: Lateral (ventrolateral) thalamus — VPL/VPM<br>⚠️ ผิดปกติ: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Thalamogeniculate aa.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Lateral (ventrolateral) thalamus — VPL/VPM",
"ถูก — มาจาก P2"
],
[
"Superior cerebellum, superior vermis, dentate nucleus, upper pons",
"นี่คือ territory ของ Superior cerebellar a. (SCA)"
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
],
[
"Anterior thalamus (VA, reticular, mammillothalamic tract)",
"นี่คือ territory ของ Tuberothalamic (polar) a."
]
],
"ap": "<b>Thalamogeniculate aa.</b><br>มาจาก: P2<br>เลี้ยง: Lateral (ventrolateral) thalamus — VPL/VPM<br>⚠️ ผิดปกติ: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Lateral (ventrolateral) thalamus — VPL/VPM”</i>",
"o": [
[
"Thalamogeniculate aa.",
"ถูก — มาจาก P2"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Lateral posterior choroidal a.",
"Lateral posterior choroidal a. เลี้ยง Choroid plexus lateral ventricle (atrium), pulvinar, LGB"
],
[
"Anterior inferior cerebellar a. (AICA)",
"Anterior inferior cerebellar a. (AICA) เลี้ยง Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a."
]
],
"ap": "<b>Thalamogeniculate aa.</b><br>มาจาก: P2<br>เลี้ยง: Lateral (ventrolateral) thalamus — VPL/VPM<br>⚠️ ผิดปกติ: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Thalamogeniculate aa.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke",
"ถูก"
],
[
"Feeder atrial choroid plexus tumor/intraventricular meningioma",
"นี่คือของ Lateral posterior choroidal a."
],
[
"Collateral ต่อ pericallosal (ACA); alexia without agraphia",
"นี่คือของ Splenial a. (posterior pericallosal)"
],
[
"Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)",
"นี่คือของ Tuberothalamic (polar) a."
]
],
"ap": "<b>Thalamogeniculate aa.</b><br>มาจาก: P2<br>เลี้ยง: Lateral (ventrolateral) thalamus — VPL/VPM<br>⚠️ ผิดปกติ: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke”</i>",
"o": [
[
"Thalamogeniculate aa.",
"ถูก — Thalamogeniculate aa. เลี้ยง Lateral (ventrolateral) thalamus — VPL/VPM"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a.: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
],
[
"Superior cerebellar a. (SCA)",
"Superior cerebellar a. (SCA): Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia"
],
[
"Anterior spinal a.",
"Anterior spinal a.: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
]
],
"ap": "<b>Thalamogeniculate aa.</b><br>มาจาก: P2<br>เลี้ยง: Lateral (ventrolateral) thalamus — VPL/VPM<br>⚠️ ผิดปกติ: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Medial posterior choroidal a.</b> แยกมาจากอะไร?",
"o": [
[
"P2 (proximal)",
"ถูก — เลี้ยง Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus"
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
],
[
"P2",
"นี่คือ origin ของ Thalamogeniculate aa."
],
[
"Proximal basilar",
"นี่คือ origin ของ Anterior inferior cerebellar a. (AICA)"
]
],
"ap": "<b>Medial posterior choroidal a.</b><br>มาจาก: P2 (proximal)<br>เลี้ยง: Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus<br>ทางเดิน/รู: Velum interpositum<br>⚠️ ผิดปกติ: Feeder pineal/tectal tumor, vein of Galen malformation"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Medial posterior choroidal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"ถูก — มาจาก P2 (proximal)"
],
[
"Posterior 1/3 cord (dorsal columns)",
"นี่คือ territory ของ Posterior spinal aa."
],
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"นี่คือ territory ของ Posterior inferior cerebellar a. (PICA)"
],
[
"Superior cerebellum, superior vermis, dentate nucleus, upper pons",
"นี่คือ territory ของ Superior cerebellar a. (SCA)"
]
],
"ap": "<b>Medial posterior choroidal a.</b><br>มาจาก: P2 (proximal)<br>เลี้ยง: Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus<br>ทางเดิน/รู: Velum interpositum<br>⚠️ ผิดปกติ: Feeder pineal/tectal tumor, vein of Galen malformation"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus”</i>",
"o": [
[
"Medial posterior choroidal a.",
"ถูก — มาจาก P2 (proximal)"
],
[
"Anterior inferior cerebellar a. (AICA)",
"Anterior inferior cerebellar a. (AICA) เลี้ยง Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a."
],
[
"Parieto-occipital a.",
"Parieto-occipital a. เลี้ยง Cuneus, precuneus"
],
[
"Basilar a.",
"Basilar a. เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
]
],
"ap": "<b>Medial posterior choroidal a.</b><br>มาจาก: P2 (proximal)<br>เลี้ยง: Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus<br>ทางเดิน/รู: Velum interpositum<br>⚠️ ผิดปกติ: Feeder pineal/tectal tumor, vein of Galen malformation"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Medial posterior choroidal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Velum interpositum",
"ถูก"
],
[
"CPA cistern, loop เข้า IAC ได้",
"นี่คือทางของ Anterior inferior cerebellar a. (AICA)"
],
[
"Choroidal fissure",
"นี่คือทางของ Lateral posterior choroidal a."
],
[
"Prepontine cistern หน้า pons",
"นี่คือทางของ Basilar a."
]
],
"ap": "<b>Medial posterior choroidal a.</b><br>มาจาก: P2 (proximal)<br>เลี้ยง: Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus<br>ทางเดิน/รู: Velum interpositum<br>⚠️ ผิดปกติ: Feeder pineal/tectal tumor, vein of Galen malformation"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Medial posterior choroidal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder pineal/tectal tumor, vein of Galen malformation",
"ถูก"
],
[
"Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus",
"นี่คือของ Posterior inferior cerebellar a. (PICA)"
],
[
"Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)",
"นี่คือของ Posterior cerebral a. (PCA)"
],
[
"Hemianopia; bilateral → cortical blindness (Anton syndrome)",
"นี่คือของ Calcarine a."
]
],
"ap": "<b>Medial posterior choroidal a.</b><br>มาจาก: P2 (proximal)<br>เลี้ยง: Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus<br>ทางเดิน/รู: Velum interpositum<br>⚠️ ผิดปกติ: Feeder pineal/tectal tumor, vein of Galen malformation"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder pineal/tectal tumor, vein of Galen malformation”</i>",
"o": [
[
"Medial posterior choroidal a.",
"ถูก — Medial posterior choroidal a. เลี้ยง Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus"
],
[
"Parieto-occipital a.",
"Parieto-occipital a.: Inferior quadrantanopia"
],
[
"Anterior spinal a.",
"Anterior spinal a.: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a.: Sudden SNHL + vertigo (end artery)"
]
],
"ap": "<b>Medial posterior choroidal a.</b><br>มาจาก: P2 (proximal)<br>เลี้ยง: Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus<br>ทางเดิน/รู: Velum interpositum<br>⚠️ ผิดปกติ: Feeder pineal/tectal tumor, vein of Galen malformation"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Lateral posterior choroidal a.</b> แยกมาจากอะไร?",
"o": [
[
"P2 (distal)",
"ถูก — เลี้ยง Choroid plexus lateral ventricle (atrium), pulvinar, LGB"
],
[
"P4 (terminal)",
"นี่คือ origin ของ Calcarine a."
],
[
"Basilar a.",
"นี่คือ origin ของ Pontine perforators"
],
[
"Basilar tip (หรือ ICA ผ่าน fetal PCom)",
"นี่คือ origin ของ Posterior cerebral a. (PCA)"
]
],
"ap": "<b>Lateral posterior choroidal a.</b><br>มาจาก: P2 (distal)<br>เลี้ยง: Choroid plexus lateral ventricle (atrium), pulvinar, LGB<br>ทางเดิน/รู: Choroidal fissure<br>⚠️ ผิดปกติ: Feeder atrial choroid plexus tumor/intraventricular meningioma"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Lateral posterior choroidal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Choroid plexus lateral ventricle (atrium), pulvinar, LGB",
"ถูก — มาจาก P2 (distal)"
],
[
"Posterior 1/3 cord (dorsal columns)",
"นี่คือ territory ของ Posterior spinal aa."
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
],
[
"Splenium of CC",
"นี่คือ territory ของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Lateral posterior choroidal a.</b><br>มาจาก: P2 (distal)<br>เลี้ยง: Choroid plexus lateral ventricle (atrium), pulvinar, LGB<br>ทางเดิน/รู: Choroidal fissure<br>⚠️ ผิดปกติ: Feeder atrial choroid plexus tumor/intraventricular meningioma"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Choroid plexus lateral ventricle (atrium), pulvinar, LGB”</i>",
"o": [
[
"Lateral posterior choroidal a.",
"ถูก — มาจาก P2 (distal)"
],
[
"Anterior spinal a.",
"Anterior spinal a. เลี้ยง Anterior 2/3 spinal cord, medial medulla"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Calcarine a.",
"Calcarine a. เลี้ยง Primary visual cortex (V1)"
]
],
"ap": "<b>Lateral posterior choroidal a.</b><br>มาจาก: P2 (distal)<br>เลี้ยง: Choroid plexus lateral ventricle (atrium), pulvinar, LGB<br>ทางเดิน/รู: Choroidal fissure<br>⚠️ ผิดปกติ: Feeder atrial choroid plexus tumor/intraventricular meningioma"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Lateral posterior choroidal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Choroidal fissure",
"ถูก"
],
[
"วนรอบ midbrain ใน ambient cistern",
"นี่คือทางของ Posterior cerebral a. (PCA)"
],
[
"Ambient cistern",
"นี่คือทางของ Superior cerebellar a. (SCA)"
],
[
"Posterior perforated substance",
"นี่คือทางของ Thalamoperforating (paramedian) aa."
]
],
"ap": "<b>Lateral posterior choroidal a.</b><br>มาจาก: P2 (distal)<br>เลี้ยง: Choroid plexus lateral ventricle (atrium), pulvinar, LGB<br>ทางเดิน/รู: Choroidal fissure<br>⚠️ ผิดปกติ: Feeder atrial choroid plexus tumor/intraventricular meningioma"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Lateral posterior choroidal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder atrial choroid plexus tumor/intraventricular meningioma",
"ถูก"
],
[
"Posterior cord syndrome (proprioception หาย) — พบน้อย",
"นี่คือของ Posterior spinal aa."
],
[
"Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)",
"นี่คือของ Posterior cerebral a. (PCA)"
],
[
"Collateral ต่อ pericallosal (ACA); alexia without agraphia",
"นี่คือของ Splenial a. (posterior pericallosal)"
]
],
"ap": "<b>Lateral posterior choroidal a.</b><br>มาจาก: P2 (distal)<br>เลี้ยง: Choroid plexus lateral ventricle (atrium), pulvinar, LGB<br>ทางเดิน/รู: Choroidal fissure<br>⚠️ ผิดปกติ: Feeder atrial choroid plexus tumor/intraventricular meningioma"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder atrial choroid plexus tumor/intraventricular meningioma”</i>",
"o": [
[
"Lateral posterior choroidal a.",
"ถูก — Lateral posterior choroidal a. เลี้ยง Choroid plexus lateral ventricle (atrium), pulvinar, LGB"
],
[
"Pontine perforators",
"Pontine perforators: Paramedian pontine lacune; ventral pons infarct → locked-in"
],
[
"Anterior inferior cerebellar a. (AICA)",
"Anterior inferior cerebellar a. (AICA): AICA infarct → ipsilateral deafness + facial palsy + ataxia"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a.: Sudden SNHL + vertigo (end artery)"
]
],
"ap": "<b>Lateral posterior choroidal a.</b><br>มาจาก: P2 (distal)<br>เลี้ยง: Choroid plexus lateral ventricle (atrium), pulvinar, LGB<br>ทางเดิน/รู: Choroidal fissure<br>⚠️ ผิดปกติ: Feeder atrial choroid plexus tumor/intraventricular meningioma"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Calcarine a.</b> แยกมาจากอะไร?",
"o": [
[
"P4 (terminal)",
"ถูก — เลี้ยง Primary visual cortex (V1)"
],
[
"P2 (proximal)",
"นี่คือ origin ของ Medial posterior choroidal a."
],
[
"V4 ทั้ง 2 ข้าง → รวม midline",
"นี่คือ origin ของ Anterior spinal a."
],
[
"V4 vertebral — branch ใหญ่สุด",
"นี่คือ origin ของ Posterior inferior cerebellar a. (PICA)"
]
],
"ap": "<b>Calcarine a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Primary visual cortex (V1)<br>ทางเดิน/รู: Calcarine fissure<br>⚠️ ผิดปกติ: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Calcarine a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Primary visual cortex (V1)",
"ถูก — มาจาก P4 (terminal)"
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
],
[
"Paramedian (medial) thalamus, rostral midbrain",
"นี่คือ territory ของ Thalamoperforating (paramedian) aa."
],
[
"Inner ear: cochlea + vestibule",
"นี่คือ territory ของ Labyrinthine (internal auditory) a."
]
],
"ap": "<b>Calcarine a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Primary visual cortex (V1)<br>ทางเดิน/รู: Calcarine fissure<br>⚠️ ผิดปกติ: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Primary visual cortex (V1)”</i>",
"o": [
[
"Calcarine a.",
"ถูก — มาจาก P4 (terminal)"
],
[
"Anterior inferior cerebellar a. (AICA)",
"Anterior inferior cerebellar a. (AICA) เลี้ยง Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a."
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa. เลี้ยง Lateral (ventrolateral) thalamus — VPL/VPM"
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal) เลี้ยง Splenium of CC"
]
],
"ap": "<b>Calcarine a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Primary visual cortex (V1)<br>ทางเดิน/รู: Calcarine fissure<br>⚠️ ผิดปกติ: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Calcarine a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Calcarine fissure",
"ถูก"
],
[
"รอบ splenium",
"นี่คือทางของ Splenial a. (posterior pericallosal)"
],
[
"Internal auditory canal",
"นี่คือทางของ Labyrinthine (internal auditory) a."
],
[
"Posterior perforated substance",
"นี่คือทางของ Thalamoperforating (paramedian) aa."
]
],
"ap": "<b>Calcarine a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Primary visual cortex (V1)<br>ทางเดิน/รู: Calcarine fissure<br>⚠️ ผิดปกติ: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Calcarine a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Hemianopia; bilateral → cortical blindness (Anton syndrome)",
"ถูก"
],
[
"Posterior cord syndrome (proprioception หาย) — พบน้อย",
"นี่คือของ Posterior spinal aa."
],
[
"Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)",
"นี่คือของ Tuberothalamic (polar) a."
],
[
"Feeder atrial choroid plexus tumor/intraventricular meningioma",
"นี่คือของ Lateral posterior choroidal a."
]
],
"ap": "<b>Calcarine a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Primary visual cortex (V1)<br>ทางเดิน/รู: Calcarine fissure<br>⚠️ ผิดปกติ: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Hemianopia; bilateral → cortical blindness (Anton syndrome)”</i>",
"o": [
[
"Calcarine a.",
"ถูก — Calcarine a. เลี้ยง Primary visual cortex (V1)"
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa.: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
],
[
"Posterior cerebral a. (PCA)",
"Posterior cerebral a. (PCA): Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)"
],
[
"Anterior spinal a.",
"Anterior spinal a.: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome"
]
],
"ap": "<b>Calcarine a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Primary visual cortex (V1)<br>ทางเดิน/รู: Calcarine fissure<br>⚠️ ผิดปกติ: Hemianopia; bilateral → cortical blindness (Anton syndrome)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Parieto-occipital a.</b> แยกมาจากอะไร?",
"o": [
[
"P4 (terminal)",
"ถูก — เลี้ยง Cuneus, precuneus"
],
[
"Basilar a.",
"นี่คือ origin ของ Pontine perforators"
],
[
"PCA (P3/P4 หรือ parieto-occipital)",
"นี่คือ origin ของ Splenial a. (posterior pericallosal)"
],
[
"AICA (ส่วนใหญ่)",
"นี่คือ origin ของ Labyrinthine (internal auditory) a."
]
],
"ap": "<b>Parieto-occipital a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Cuneus, precuneus<br>ทางเดิน/รู: Parieto-occipital sulcus<br>⚠️ ผิดปกติ: Inferior quadrantanopia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Parieto-occipital a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Cuneus, precuneus",
"ถูก — มาจาก P4 (terminal)"
],
[
"Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle",
"นี่คือ territory ของ Posterior inferior cerebellar a. (PICA)"
],
[
"Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.",
"นี่คือ territory ของ Anterior inferior cerebellar a. (AICA)"
],
[
"Occipital lobe (visual), inferomedial temporal, thalamus, midbrain",
"นี่คือ territory ของ Posterior cerebral a. (PCA)"
]
],
"ap": "<b>Parieto-occipital a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Cuneus, precuneus<br>ทางเดิน/รู: Parieto-occipital sulcus<br>⚠️ ผิดปกติ: Inferior quadrantanopia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Cuneus, precuneus”</i>",
"o": [
[
"Parieto-occipital a.",
"ถูก — มาจาก P4 (terminal)"
],
[
"Pontine perforators",
"Pontine perforators เลี้ยง Pons (paramedian + short circumferential)"
],
[
"Splenial a. (posterior pericallosal)",
"Splenial a. (posterior pericallosal) เลี้ยง Splenium of CC"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) เลี้ยง Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle"
]
],
"ap": "<b>Parieto-occipital a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Cuneus, precuneus<br>ทางเดิน/รู: Parieto-occipital sulcus<br>⚠️ ผิดปกติ: Inferior quadrantanopia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Parieto-occipital a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Parieto-occipital sulcus",
"ถูก"
],
[
"Posterior perforated substance",
"นี่คือทางของ Thalamoperforating (paramedian) aa."
],
[
"CPA cistern, loop เข้า IAC ได้",
"นี่คือทางของ Anterior inferior cerebellar a. (AICA)"
],
[
"Calcarine fissure",
"นี่คือทางของ Calcarine a."
]
],
"ap": "<b>Parieto-occipital a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Cuneus, precuneus<br>ทางเดิน/รู: Parieto-occipital sulcus<br>⚠️ ผิดปกติ: Inferior quadrantanopia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Parieto-occipital a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Inferior quadrantanopia",
"ถูก"
],
[
"Hemianopia; bilateral → cortical blindness (Anton syndrome)",
"นี่คือของ Calcarine a."
],
[
"Sudden SNHL + vertigo (end artery)",
"นี่คือของ Labyrinthine (internal auditory) a."
],
[
"Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus",
"นี่คือของ Posterior inferior cerebellar a. (PICA)"
]
],
"ap": "<b>Parieto-occipital a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Cuneus, precuneus<br>ทางเดิน/รู: Parieto-occipital sulcus<br>⚠️ ผิดปกติ: Inferior quadrantanopia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Inferior quadrantanopia”</i>",
"o": [
[
"Parieto-occipital a.",
"ถูก — Parieto-occipital a. เลี้ยง Cuneus, precuneus"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a.: Sudden SNHL + vertigo (end artery)"
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa.: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
],
[
"Thalamoperforating (paramedian) aa.",
"Thalamoperforating (paramedian) aa.: Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign"
]
],
"ap": "<b>Parieto-occipital a.</b><br>มาจาก: P4 (terminal)<br>เลี้ยง: Cuneus, precuneus<br>ทางเดิน/รู: Parieto-occipital sulcus<br>⚠️ ผิดปกติ: Inferior quadrantanopia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Splenial a. (posterior pericallosal)</b> แยกมาจากอะไร?",
"o": [
[
"PCA (P3/P4 หรือ parieto-occipital)",
"ถูก — เลี้ยง Splenium of CC"
],
[
"V4 หรือ PICA",
"นี่คือ origin ของ Posterior spinal aa."
],
[
"P1",
"นี่คือ origin ของ Thalamoperforating (paramedian) aa."
],
[
"V4 ทั้ง 2 ข้าง → รวม midline",
"นี่คือ origin ของ Anterior spinal a."
]
],
"ap": "<b>Splenial a. (posterior pericallosal)</b><br>มาจาก: PCA (P3/P4 หรือ parieto-occipital)<br>เลี้ยง: Splenium of CC<br>ทางเดิน/รู: รอบ splenium<br>⚠️ ผิดปกติ: Collateral ต่อ pericallosal (ACA); alexia without agraphia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Splenial a. (posterior pericallosal)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Splenium of CC",
"ถูก — มาจาก PCA (P3/P4 หรือ parieto-occipital)"
],
[
"Occipital lobe (visual), inferomedial temporal, thalamus, midbrain",
"นี่คือ territory ของ Posterior cerebral a. (PCA)"
],
[
"Anterior 2/3 spinal cord, medial medulla",
"นี่คือ territory ของ Anterior spinal a."
],
[
"Paramedian (medial) thalamus, rostral midbrain",
"นี่คือ territory ของ Thalamoperforating (paramedian) aa."
]
],
"ap": "<b>Splenial a. (posterior pericallosal)</b><br>มาจาก: PCA (P3/P4 หรือ parieto-occipital)<br>เลี้ยง: Splenium of CC<br>ทางเดิน/รู: รอบ splenium<br>⚠️ ผิดปกติ: Collateral ต่อ pericallosal (ACA); alexia without agraphia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Splenium of CC”</i>",
"o": [
[
"Splenial a. (posterior pericallosal)",
"ถูก — มาจาก PCA (P3/P4 หรือ parieto-occipital)"
],
[
"Posterior cerebral a. (PCA)",
"Posterior cerebral a. (PCA) เลี้ยง Occipital lobe (visual), inferomedial temporal, thalamus, midbrain"
],
[
"Tuberothalamic (polar) a.",
"Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Posterior spinal aa.",
"Posterior spinal aa. เลี้ยง Posterior 1/3 cord (dorsal columns)"
]
],
"ap": "<b>Splenial a. (posterior pericallosal)</b><br>มาจาก: PCA (P3/P4 หรือ parieto-occipital)<br>เลี้ยง: Splenium of CC<br>ทางเดิน/รู: รอบ splenium<br>⚠️ ผิดปกติ: Collateral ต่อ pericallosal (ACA); alexia without agraphia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Splenial a. (posterior pericallosal)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"รอบ splenium",
"ถูก"
],
[
"วนรอบ midbrain ใน ambient cistern",
"นี่คือทางของ Posterior cerebral a. (PCA)"
],
[
"CPA cistern, loop เข้า IAC ได้",
"นี่คือทางของ Anterior inferior cerebellar a. (AICA)"
],
[
"Calcarine fissure",
"นี่คือทางของ Calcarine a."
]
],
"ap": "<b>Splenial a. (posterior pericallosal)</b><br>มาจาก: PCA (P3/P4 หรือ parieto-occipital)<br>เลี้ยง: Splenium of CC<br>ทางเดิน/รู: รอบ splenium<br>⚠️ ผิดปกติ: Collateral ต่อ pericallosal (ACA); alexia without agraphia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Splenial a. (posterior pericallosal)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Collateral ต่อ pericallosal (ACA); alexia without agraphia",
"ถูก"
],
[
"Hemianopia; bilateral → cortical blindness (Anton syndrome)",
"นี่คือของ Calcarine a."
],
[
"Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign",
"นี่คือของ Thalamoperforating (paramedian) aa."
],
[
"AICA infarct → ipsilateral deafness + facial palsy + ataxia",
"นี่คือของ Anterior inferior cerebellar a. (AICA)"
]
],
"ap": "<b>Splenial a. (posterior pericallosal)</b><br>มาจาก: PCA (P3/P4 หรือ parieto-occipital)<br>เลี้ยง: Splenium of CC<br>ทางเดิน/รู: รอบ splenium<br>⚠️ ผิดปกติ: Collateral ต่อ pericallosal (ACA); alexia without agraphia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Collateral ต่อ pericallosal (ACA); alexia without agraphia”</i>",
"o": [
[
"Splenial a. (posterior pericallosal)",
"ถูก — Splenial a. (posterior pericallosal) เลี้ยง Splenium of CC"
],
[
"Basilar a.",
"Basilar a.: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a.: Sudden SNHL + vertigo (end artery)"
],
[
"Anterior inferior cerebellar a. (AICA)",
"Anterior inferior cerebellar a. (AICA): AICA infarct → ipsilateral deafness + facial palsy + ataxia"
]
],
"ap": "<b>Splenial a. (posterior pericallosal)</b><br>มาจาก: PCA (P3/P4 หรือ parieto-occipital)<br>เลี้ยง: Splenium of CC<br>ทางเดิน/รู: รอบ splenium<br>⚠️ ผิดปกติ: Collateral ต่อ pericallosal (ACA); alexia without agraphia"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Tuberothalamic (polar) a.</b> แยกมาจากอะไร?",
"o": [
[
"PCom",
"ถูก — เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"V4 หรือ PICA",
"นี่คือ origin ของ Posterior spinal aa."
],
[
"รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction",
"นี่คือ origin ของ Basilar a."
],
[
"P4 (terminal)",
"นี่คือ origin ของ Parieto-occipital a."
]
],
"ap": "<b>Tuberothalamic (polar) a.</b><br>มาจาก: PCom<br>เลี้ยง: Anterior thalamus (VA, reticular, mammillothalamic tract)<br>⚠️ ผิดปกติ: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "<b>Tuberothalamic (polar) a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior thalamus (VA, reticular, mammillothalamic tract)",
"ถูก — มาจาก PCom"
],
[
"Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus",
"นี่คือ territory ของ Medial posterior choroidal a."
],
[
"Paramedian (medial) thalamus, rostral midbrain",
"นี่คือ territory ของ Thalamoperforating (paramedian) aa."
],
[
"Inner ear: cochlea + vestibule",
"นี่คือ territory ของ Labyrinthine (internal auditory) a."
]
],
"ap": "<b>Tuberothalamic (polar) a.</b><br>มาจาก: PCom<br>เลี้ยง: Anterior thalamus (VA, reticular, mammillothalamic tract)<br>⚠️ ผิดปกติ: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior thalamus (VA, reticular, mammillothalamic tract)”</i>",
"o": [
[
"Tuberothalamic (polar) a.",
"ถูก — มาจาก PCom"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a. เลี้ยง Inner ear: cochlea + vestibule"
],
[
"Parieto-occipital a.",
"Parieto-occipital a. เลี้ยง Cuneus, precuneus"
],
[
"Posterior spinal aa.",
"Posterior spinal aa. เลี้ยง Posterior 1/3 cord (dorsal columns)"
]
],
"ap": "<b>Tuberothalamic (polar) a.</b><br>มาจาก: PCom<br>เลี้ยง: Anterior thalamus (VA, reticular, mammillothalamic tract)<br>⚠️ ผิดปกติ: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ถ้า <b>Tuberothalamic (polar) a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)",
"ถูก"
],
[
"AICA infarct → ipsilateral deafness + facial palsy + ataxia",
"นี่คือของ Anterior inferior cerebellar a. (AICA)"
],
[
"Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia",
"นี่คือของ Superior cerebellar a. (SCA)"
],
[
"Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke",
"นี่คือของ Thalamogeniculate aa."
]
],
"ap": "<b>Tuberothalamic (polar) a.</b><br>มาจาก: PCom<br>เลี้ยง: Anterior thalamus (VA, reticular, mammillothalamic tract)<br>⚠️ ผิดปกติ: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
},
{
"p": "a",
"t": "Vertebrobasilar & PCA",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)”</i>",
"o": [
[
"Tuberothalamic (polar) a.",
"ถูก — Tuberothalamic (polar) a. เลี้ยง Anterior thalamus (VA, reticular, mammillothalamic tract)"
],
[
"Thalamogeniculate aa.",
"Thalamogeniculate aa.: Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA): Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus"
],
[
"Posterior cerebral a. (PCA)",
"Posterior cerebral a. (PCA): Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)"
]
],
"ap": "<b>Tuberothalamic (polar) a.</b><br>มาจาก: PCom<br>เลี้ยง: Anterior thalamus (VA, reticular, mammillothalamic tract)<br>⚠️ ผิดปกติ: Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Fetal PCA</b> แยกมาจากอะไร?",
"o": [
[
"ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)",
"ถูก — เลี้ยง PCA territory ได้เลือดจาก anterior circulation"
],
[
"Petrous ICA → ผ่าน stapes → แทน MMA",
"นี่คือ origin ของ Persistent stapedial a."
],
[
"MHT (cavernous ICA)",
"นี่คือ origin ของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Cavernous ICA → basilar",
"นี่คือ origin ของ Persistent trigeminal a."
]
],
"ap": "<b>Fetal PCA</b><br>มาจาก: ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)<br>เลี้ยง: PCA territory ได้เลือดจาก anterior circulation<br>⚠️ ผิดปกติ: ICA emboli → PCA infarct; variant พบ ~20%"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Fetal PCA</b> เลี้ยงบริเวณใด?",
"o": [
[
"PCA territory ได้เลือดจาก anterior circulation",
"ถูก — มาจาก ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)"
],
[
"Posterior circulation",
"นี่คือ territory ของ Persistent hypoglossal a."
],
[
"Tentorium",
"นี่คือ territory ของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Posterior circulation (carotid–basilar shunt)",
"นี่คือ territory ของ Persistent trigeminal a."
]
],
"ap": "<b>Fetal PCA</b><br>มาจาก: ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)<br>เลี้ยง: PCA territory ได้เลือดจาก anterior circulation<br>⚠️ ผิดปกติ: ICA emboli → PCA infarct; variant พบ ~20%"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“PCA territory ได้เลือดจาก anterior circulation”</i>",
"o": [
[
"Fetal PCA",
"ถูก — มาจาก ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)"
],
[
"Persistent stapedial a.",
"Persistent stapedial a. เลี้ยง Middle meningeal territory"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a. เลี้ยง Posterior circulation"
],
[
"Aberrant ICA",
"Aberrant ICA เลี้ยง Anterior circulation"
]
],
"ap": "<b>Fetal PCA</b><br>มาจาก: ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)<br>เลี้ยง: PCA territory ได้เลือดจาก anterior circulation<br>⚠️ ผิดปกติ: ICA emboli → PCA infarct; variant พบ ~20%"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Fetal PCA</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ICA emboli → PCA infarct; variant พบ ~20%",
"ถูก"
],
[
"Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm",
"นี่คือของ Persistent trigeminal a."
],
[
"Enlarges ใน tentorial meningioma / tentorial DAVF",
"นี่คือของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Feeder posterior fossa meningioma, DAVF",
"นี่คือของ Posterior meningeal a."
]
],
"ap": "<b>Fetal PCA</b><br>มาจาก: ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)<br>เลี้ยง: PCA territory ได้เลือดจาก anterior circulation<br>⚠️ ผิดปกติ: ICA emboli → PCA infarct; variant พบ ~20%"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ICA emboli → PCA infarct; variant พบ ~20%”</i>",
"o": [
[
"Fetal PCA",
"ถูก — Fetal PCA เลี้ยง PCA territory ได้เลือดจาก anterior circulation"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a.: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
],
[
"Posterior meningeal a.",
"Posterior meningeal a.: Feeder posterior fossa meningioma, DAVF"
],
[
"Persistent stapedial a.",
"Persistent stapedial a.: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
]
],
"ap": "<b>Fetal PCA</b><br>มาจาก: ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)<br>เลี้ยง: PCA territory ได้เลือดจาก anterior circulation<br>⚠️ ผิดปกติ: ICA emboli → PCA infarct; variant พบ ~20%"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent trigeminal a.</b> แยกมาจากอะไร?",
"o": [
[
"Cavernous ICA → basilar",
"ถูก — เลี้ยง Posterior circulation (carotid–basilar shunt)"
],
[
"MHT (cavernous ICA)",
"นี่คือ origin ของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)",
"นี่คือ origin ของ Fetal PCA"
],
[
"ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)",
"นี่คือ origin ของ Aberrant ICA"
]
],
"ap": "<b>Persistent trigeminal a.</b><br>มาจาก: Cavernous ICA → basilar<br>เลี้ยง: Posterior circulation (carotid–basilar shunt)<br>ทางเดิน/รู: ผ่าน/รอบ dorsum sellae<br>⚠️ ผิดปกติ: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent trigeminal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior circulation (carotid–basilar shunt)",
"ถูก — มาจาก Cavernous ICA → basilar"
],
[
"Anterior circulation",
"นี่คือ territory ของ Aberrant ICA"
],
[
"Dura posterior fossa, falx cerebelli",
"นี่คือ territory ของ Posterior meningeal a."
],
[
"Posterior circulation",
"นี่คือ territory ของ Persistent hypoglossal a."
]
],
"ap": "<b>Persistent trigeminal a.</b><br>มาจาก: Cavernous ICA → basilar<br>เลี้ยง: Posterior circulation (carotid–basilar shunt)<br>ทางเดิน/รู: ผ่าน/รอบ dorsum sellae<br>⚠️ ผิดปกติ: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior circulation (carotid–basilar shunt)”</i>",
"o": [
[
"Persistent trigeminal a.",
"ถูก — มาจาก Cavernous ICA → basilar"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari) เลี้ยง Tentorium"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a. เลี้ยง Posterior circulation"
],
[
"Posterior meningeal a.",
"Posterior meningeal a. เลี้ยง Dura posterior fossa, falx cerebelli"
]
],
"ap": "<b>Persistent trigeminal a.</b><br>มาจาก: Cavernous ICA → basilar<br>เลี้ยง: Posterior circulation (carotid–basilar shunt)<br>ทางเดิน/รู: ผ่าน/รอบ dorsum sellae<br>⚠️ ผิดปกติ: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent trigeminal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ผ่าน/รอบ dorsum sellae",
"ถูก"
],
[
"Facial canal (tympanic segment)",
"นี่คือทางของ Persistent stapedial a."
],
[
"Hypoglossal canal (ขยาย)",
"นี่คือทางของ Persistent hypoglossal a."
],
[
"ผ่าน hypotympanum แทน vertical carotid canal",
"นี่คือทางของ Aberrant ICA"
]
],
"ap": "<b>Persistent trigeminal a.</b><br>มาจาก: Cavernous ICA → basilar<br>เลี้ยง: Posterior circulation (carotid–basilar shunt)<br>ทางเดิน/รู: ผ่าน/รอบ dorsum sellae<br>⚠️ ผิดปกติ: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Persistent trigeminal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm",
"ถูก"
],
[
"Enlarges ใน tentorial meningioma / tentorial DAVF",
"นี่คือของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"ICA emboli → PCA infarct; variant พบ ~20%",
"นี่คือของ Fetal PCA"
],
[
"Feeder posterior fossa meningioma, DAVF",
"นี่คือของ Posterior meningeal a."
]
],
"ap": "<b>Persistent trigeminal a.</b><br>มาจาก: Cavernous ICA → basilar<br>เลี้ยง: Posterior circulation (carotid–basilar shunt)<br>ทางเดิน/รู: ผ่าน/รอบ dorsum sellae<br>⚠️ ผิดปกติ: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm”</i>",
"o": [
[
"Persistent trigeminal a.",
"ถูก — Persistent trigeminal a. เลี้ยง Posterior circulation (carotid–basilar shunt)"
],
[
"Fetal PCA",
"Fetal PCA: ICA emboli → PCA infarct; variant พบ ~20%"
],
[
"Persistent stapedial a.",
"Persistent stapedial a.: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari): Enlarges ใน tentorial meningioma / tentorial DAVF"
]
],
"ap": "<b>Persistent trigeminal a.</b><br>มาจาก: Cavernous ICA → basilar<br>เลี้ยง: Posterior circulation (carotid–basilar shunt)<br>ทางเดิน/รู: ผ่าน/รอบ dorsum sellae<br>⚠️ ผิดปกติ: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent hypoglossal a.</b> แยกมาจากอะไร?",
"o": [
[
"Cervical ICA (C1–C2) → basilar",
"ถูก — เลี้ยง Posterior circulation"
],
[
"MHT (cavernous ICA)",
"นี่คือ origin ของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Vertebral (V3) / ascending pharyngeal / occipital",
"นี่คือ origin ของ Posterior meningeal a."
],
[
"Petrous ICA → ผ่าน stapes → แทน MMA",
"นี่คือ origin ของ Persistent stapedial a."
]
],
"ap": "<b>Persistent hypoglossal a.</b><br>มาจาก: Cervical ICA (C1–C2) → basilar<br>เลี้ยง: Posterior circulation<br>ทางเดิน/รู: Hypoglossal canal (ขยาย)<br>⚠️ ผิดปกติ: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent hypoglossal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Posterior circulation",
"ถูก — มาจาก Cervical ICA (C1–C2) → basilar"
],
[
"Middle meningeal territory",
"นี่คือ territory ของ Persistent stapedial a."
],
[
"PCA territory ได้เลือดจาก anterior circulation",
"นี่คือ territory ของ Fetal PCA"
],
[
"Dura posterior fossa, falx cerebelli",
"นี่คือ territory ของ Posterior meningeal a."
]
],
"ap": "<b>Persistent hypoglossal a.</b><br>มาจาก: Cervical ICA (C1–C2) → basilar<br>เลี้ยง: Posterior circulation<br>ทางเดิน/รู: Hypoglossal canal (ขยาย)<br>⚠️ ผิดปกติ: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Posterior circulation”</i>",
"o": [
[
"Persistent hypoglossal a.",
"ถูก — มาจาก Cervical ICA (C1–C2) → basilar"
],
[
"Persistent stapedial a.",
"Persistent stapedial a. เลี้ยง Middle meningeal territory"
],
[
"Persistent trigeminal a.",
"Persistent trigeminal a. เลี้ยง Posterior circulation (carotid–basilar shunt)"
],
[
"Aberrant ICA",
"Aberrant ICA เลี้ยง Anterior circulation"
]
],
"ap": "<b>Persistent hypoglossal a.</b><br>มาจาก: Cervical ICA (C1–C2) → basilar<br>เลี้ยง: Posterior circulation<br>ทางเดิน/รู: Hypoglossal canal (ขยาย)<br>⚠️ ผิดปกติ: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent hypoglossal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Hypoglossal canal (ขยาย)",
"ถูก"
],
[
"Foramen magnum / jugular foramen",
"นี่คือทางของ Posterior meningeal a."
],
[
"ตามขอบ tentorium",
"นี่คือทางของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"ผ่าน hypotympanum แทน vertical carotid canal",
"นี่คือทางของ Aberrant ICA"
]
],
"ap": "<b>Persistent hypoglossal a.</b><br>มาจาก: Cervical ICA (C1–C2) → basilar<br>เลี้ยง: Posterior circulation<br>ทางเดิน/รู: Hypoglossal canal (ขยาย)<br>⚠️ ผิดปกติ: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Persistent hypoglossal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic",
"ถูก"
],
[
"Feeder posterior fossa meningioma, DAVF",
"นี่คือของ Posterior meningeal a."
],
[
"ICA emboli → PCA infarct; variant พบ ~20%",
"นี่คือของ Fetal PCA"
],
[
"Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal",
"นี่คือของ Aberrant ICA"
]
],
"ap": "<b>Persistent hypoglossal a.</b><br>มาจาก: Cervical ICA (C1–C2) → basilar<br>เลี้ยง: Posterior circulation<br>ทางเดิน/รู: Hypoglossal canal (ขยาย)<br>⚠️ ผิดปกติ: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic”</i>",
"o": [
[
"Persistent hypoglossal a.",
"ถูก — Persistent hypoglossal a. เลี้ยง Posterior circulation"
],
[
"Aberrant ICA",
"Aberrant ICA: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari): Enlarges ใน tentorial meningioma / tentorial DAVF"
],
[
"Posterior meningeal a.",
"Posterior meningeal a.: Feeder posterior fossa meningioma, DAVF"
]
],
"ap": "<b>Persistent hypoglossal a.</b><br>มาจาก: Cervical ICA (C1–C2) → basilar<br>เลี้ยง: Posterior circulation<br>ทางเดิน/รู: Hypoglossal canal (ขยาย)<br>⚠️ ผิดปกติ: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent stapedial a.</b> แยกมาจากอะไร?",
"o": [
[
"Petrous ICA → ผ่าน stapes → แทน MMA",
"ถูก — เลี้ยง Middle meningeal territory"
],
[
"ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)",
"นี่คือ origin ของ Fetal PCA"
],
[
"MHT (cavernous ICA)",
"นี่คือ origin ของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Cavernous ICA → basilar",
"นี่คือ origin ของ Persistent trigeminal a."
]
],
"ap": "<b>Persistent stapedial a.</b><br>มาจาก: Petrous ICA → ผ่าน stapes → แทน MMA<br>เลี้ยง: Middle meningeal territory<br>ทางเดิน/รู: Facial canal (tympanic segment)<br>⚠️ ผิดปกติ: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent stapedial a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Middle meningeal territory",
"ถูก — มาจาก Petrous ICA → ผ่าน stapes → แทน MMA"
],
[
"Anterior circulation",
"นี่คือ territory ของ Aberrant ICA"
],
[
"Dura posterior fossa, falx cerebelli",
"นี่คือ territory ของ Posterior meningeal a."
],
[
"Posterior circulation",
"นี่คือ territory ของ Persistent hypoglossal a."
]
],
"ap": "<b>Persistent stapedial a.</b><br>มาจาก: Petrous ICA → ผ่าน stapes → แทน MMA<br>เลี้ยง: Middle meningeal territory<br>ทางเดิน/รู: Facial canal (tympanic segment)<br>⚠️ ผิดปกติ: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Middle meningeal territory”</i>",
"o": [
[
"Persistent stapedial a.",
"ถูก — มาจาก Petrous ICA → ผ่าน stapes → แทน MMA"
],
[
"Posterior meningeal a.",
"Posterior meningeal a. เลี้ยง Dura posterior fossa, falx cerebelli"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari) เลี้ยง Tentorium"
],
[
"Persistent trigeminal a.",
"Persistent trigeminal a. เลี้ยง Posterior circulation (carotid–basilar shunt)"
]
],
"ap": "<b>Persistent stapedial a.</b><br>มาจาก: Petrous ICA → ผ่าน stapes → แทน MMA<br>เลี้ยง: Middle meningeal territory<br>ทางเดิน/รู: Facial canal (tympanic segment)<br>⚠️ ผิดปกติ: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Persistent stapedial a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Facial canal (tympanic segment)",
"ถูก"
],
[
"ตามขอบ tentorium",
"นี่คือทางของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Foramen magnum / jugular foramen",
"นี่คือทางของ Posterior meningeal a."
],
[
"Hypoglossal canal (ขยาย)",
"นี่คือทางของ Persistent hypoglossal a."
]
],
"ap": "<b>Persistent stapedial a.</b><br>มาจาก: Petrous ICA → ผ่าน stapes → แทน MMA<br>เลี้ยง: Middle meningeal territory<br>ทางเดิน/รู: Facial canal (tympanic segment)<br>⚠️ ผิดปกติ: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Persistent stapedial a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus",
"ถูก"
],
[
"Enlarges ใน tentorial meningioma / tentorial DAVF",
"นี่คือของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Feeder posterior fossa meningioma, DAVF",
"นี่คือของ Posterior meningeal a."
],
[
"ICA emboli → PCA infarct; variant พบ ~20%",
"นี่คือของ Fetal PCA"
]
],
"ap": "<b>Persistent stapedial a.</b><br>มาจาก: Petrous ICA → ผ่าน stapes → แทน MMA<br>เลี้ยง: Middle meningeal territory<br>ทางเดิน/รู: Facial canal (tympanic segment)<br>⚠️ ผิดปกติ: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus”</i>",
"o": [
[
"Persistent stapedial a.",
"ถูก — Persistent stapedial a. เลี้ยง Middle meningeal territory"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari): Enlarges ใน tentorial meningioma / tentorial DAVF"
],
[
"Persistent trigeminal a.",
"Persistent trigeminal a.: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
],
[
"Posterior meningeal a.",
"Posterior meningeal a.: Feeder posterior fossa meningioma, DAVF"
]
],
"ap": "<b>Persistent stapedial a.</b><br>มาจาก: Petrous ICA → ผ่าน stapes → แทน MMA<br>เลี้ยง: Middle meningeal territory<br>ทางเดิน/รู: Facial canal (tympanic segment)<br>⚠️ ผิดปกติ: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Aberrant ICA</b> แยกมาจากอะไร?",
"o": [
[
"ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)",
"ถูก — เลี้ยง Anterior circulation"
],
[
"ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)",
"นี่คือ origin ของ Fetal PCA"
],
[
"Petrous ICA → ผ่าน stapes → แทน MMA",
"นี่คือ origin ของ Persistent stapedial a."
],
[
"MHT (cavernous ICA)",
"นี่คือ origin ของ Marginal tentorial a. (Bernasconi–Cassinari)"
]
],
"ap": "<b>Aberrant ICA</b><br>มาจาก: ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)<br>เลี้ยง: Anterior circulation<br>ทางเดิน/รู: ผ่าน hypotympanum แทน vertical carotid canal<br>⚠️ ผิดปกติ: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Aberrant ICA</b> เลี้ยงบริเวณใด?",
"o": [
[
"Anterior circulation",
"ถูก — มาจาก ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)"
],
[
"Posterior circulation",
"นี่คือ territory ของ Persistent hypoglossal a."
],
[
"Dura posterior fossa, falx cerebelli",
"นี่คือ territory ของ Posterior meningeal a."
],
[
"Middle meningeal territory",
"นี่คือ territory ของ Persistent stapedial a."
]
],
"ap": "<b>Aberrant ICA</b><br>มาจาก: ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)<br>เลี้ยง: Anterior circulation<br>ทางเดิน/รู: ผ่าน hypotympanum แทน vertical carotid canal<br>⚠️ ผิดปกติ: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Anterior circulation”</i>",
"o": [
[
"Aberrant ICA",
"ถูก — มาจาก ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)"
],
[
"Persistent trigeminal a.",
"Persistent trigeminal a. เลี้ยง Posterior circulation (carotid–basilar shunt)"
],
[
"Posterior meningeal a.",
"Posterior meningeal a. เลี้ยง Dura posterior fossa, falx cerebelli"
],
[
"Persistent stapedial a.",
"Persistent stapedial a. เลี้ยง Middle meningeal territory"
]
],
"ap": "<b>Aberrant ICA</b><br>มาจาก: ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)<br>เลี้ยง: Anterior circulation<br>ทางเดิน/รู: ผ่าน hypotympanum แทน vertical carotid canal<br>⚠️ ผิดปกติ: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Aberrant ICA</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ผ่าน hypotympanum แทน vertical carotid canal",
"ถูก"
],
[
"Facial canal (tympanic segment)",
"นี่คือทางของ Persistent stapedial a."
],
[
"Foramen magnum / jugular foramen",
"นี่คือทางของ Posterior meningeal a."
],
[
"ผ่าน/รอบ dorsum sellae",
"นี่คือทางของ Persistent trigeminal a."
]
],
"ap": "<b>Aberrant ICA</b><br>มาจาก: ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)<br>เลี้ยง: Anterior circulation<br>ทางเดิน/รู: ผ่าน hypotympanum แทน vertical carotid canal<br>⚠️ ผิดปกติ: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Aberrant ICA</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal",
"ถูก"
],
[
"Enlarges ใน tentorial meningioma / tentorial DAVF",
"นี่คือของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus",
"นี่คือของ Persistent stapedial a."
],
[
"Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic",
"นี่คือของ Persistent hypoglossal a."
]
],
"ap": "<b>Aberrant ICA</b><br>มาจาก: ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)<br>เลี้ยง: Anterior circulation<br>ทางเดิน/รู: ผ่าน hypotympanum แทน vertical carotid canal<br>⚠️ ผิดปกติ: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal”</i>",
"o": [
[
"Aberrant ICA",
"ถูก — Aberrant ICA เลี้ยง Anterior circulation"
],
[
"Fetal PCA",
"Fetal PCA: ICA emboli → PCA infarct; variant พบ ~20%"
],
[
"Persistent stapedial a.",
"Persistent stapedial a.: ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a.: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
]
],
"ap": "<b>Aberrant ICA</b><br>มาจาก: ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)<br>เลี้ยง: Anterior circulation<br>ทางเดิน/รู: ผ่าน hypotympanum แทน vertical carotid canal<br>⚠️ ผิดปกติ: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Posterior meningeal a.</b> แยกมาจากอะไร?",
"o": [
[
"Vertebral (V3) / ascending pharyngeal / occipital",
"ถูก — เลี้ยง Dura posterior fossa, falx cerebelli"
],
[
"Cervical ICA (C1–C2) → basilar",
"นี่คือ origin ของ Persistent hypoglossal a."
],
[
"ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)",
"นี่คือ origin ของ Fetal PCA"
],
[
"Cavernous ICA → basilar",
"นี่คือ origin ของ Persistent trigeminal a."
]
],
"ap": "<b>Posterior meningeal a.</b><br>มาจาก: Vertebral (V3) / ascending pharyngeal / occipital<br>เลี้ยง: Dura posterior fossa, falx cerebelli<br>ทางเดิน/รู: Foramen magnum / jugular foramen<br>⚠️ ผิดปกติ: Feeder posterior fossa meningioma, DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Posterior meningeal a.</b> เลี้ยงบริเวณใด?",
"o": [
[
"Dura posterior fossa, falx cerebelli",
"ถูก — มาจาก Vertebral (V3) / ascending pharyngeal / occipital"
],
[
"Tentorium",
"นี่คือ territory ของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"Anterior circulation",
"นี่คือ territory ของ Aberrant ICA"
],
[
"Posterior circulation (carotid–basilar shunt)",
"นี่คือ territory ของ Persistent trigeminal a."
]
],
"ap": "<b>Posterior meningeal a.</b><br>มาจาก: Vertebral (V3) / ascending pharyngeal / occipital<br>เลี้ยง: Dura posterior fossa, falx cerebelli<br>ทางเดิน/รู: Foramen magnum / jugular foramen<br>⚠️ ผิดปกติ: Feeder posterior fossa meningioma, DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Dura posterior fossa, falx cerebelli”</i>",
"o": [
[
"Posterior meningeal a.",
"ถูก — มาจาก Vertebral (V3) / ascending pharyngeal / occipital"
],
[
"Fetal PCA",
"Fetal PCA เลี้ยง PCA territory ได้เลือดจาก anterior circulation"
],
[
"Persistent stapedial a.",
"Persistent stapedial a. เลี้ยง Middle meningeal territory"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari) เลี้ยง Tentorium"
]
],
"ap": "<b>Posterior meningeal a.</b><br>มาจาก: Vertebral (V3) / ascending pharyngeal / occipital<br>เลี้ยง: Dura posterior fossa, falx cerebelli<br>ทางเดิน/รู: Foramen magnum / jugular foramen<br>⚠️ ผิดปกติ: Feeder posterior fossa meningioma, DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Posterior meningeal a.</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"Foramen magnum / jugular foramen",
"ถูก"
],
[
"ตามขอบ tentorium",
"นี่คือทางของ Marginal tentorial a. (Bernasconi–Cassinari)"
],
[
"ผ่าน hypotympanum แทน vertical carotid canal",
"นี่คือทางของ Aberrant ICA"
],
[
"Facial canal (tympanic segment)",
"นี่คือทางของ Persistent stapedial a."
]
],
"ap": "<b>Posterior meningeal a.</b><br>มาจาก: Vertebral (V3) / ascending pharyngeal / occipital<br>เลี้ยง: Dura posterior fossa, falx cerebelli<br>ทางเดิน/รู: Foramen magnum / jugular foramen<br>⚠️ ผิดปกติ: Feeder posterior fossa meningioma, DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Posterior meningeal a.</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Feeder posterior fossa meningioma, DAVF",
"ถูก"
],
[
"ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus",
"นี่คือของ Persistent stapedial a."
],
[
"Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic",
"นี่คือของ Persistent hypoglossal a."
],
[
"Enlarges ใน tentorial meningioma / tentorial DAVF",
"นี่คือของ Marginal tentorial a. (Bernasconi–Cassinari)"
]
],
"ap": "<b>Posterior meningeal a.</b><br>มาจาก: Vertebral (V3) / ascending pharyngeal / occipital<br>เลี้ยง: Dura posterior fossa, falx cerebelli<br>ทางเดิน/รู: Foramen magnum / jugular foramen<br>⚠️ ผิดปกติ: Feeder posterior fossa meningioma, DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Feeder posterior fossa meningioma, DAVF”</i>",
"o": [
[
"Posterior meningeal a.",
"ถูก — Posterior meningeal a. เลี้ยง Dura posterior fossa, falx cerebelli"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a.: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
],
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"Marginal tentorial a. (Bernasconi–Cassinari): Enlarges ใน tentorial meningioma / tentorial DAVF"
],
[
"Persistent trigeminal a.",
"Persistent trigeminal a.: Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm"
]
],
"ap": "<b>Posterior meningeal a.</b><br>มาจาก: Vertebral (V3) / ascending pharyngeal / occipital<br>เลี้ยง: Dura posterior fossa, falx cerebelli<br>ทางเดิน/รู: Foramen magnum / jugular foramen<br>⚠️ ผิดปกติ: Feeder posterior fossa meningioma, DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b> แยกมาจากอะไร?",
"o": [
[
"MHT (cavernous ICA)",
"ถูก — เลี้ยง Tentorium"
],
[
"Cervical ICA (C1–C2) → basilar",
"นี่คือ origin ของ Persistent hypoglossal a."
],
[
"Vertebral (V3) / ascending pharyngeal / occipital",
"นี่คือ origin ของ Posterior meningeal a."
],
[
"Petrous ICA → ผ่าน stapes → แทน MMA",
"นี่คือ origin ของ Persistent stapedial a."
]
],
"ap": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b><br>มาจาก: MHT (cavernous ICA)<br>เลี้ยง: Tentorium<br>ทางเดิน/รู: ตามขอบ tentorium<br>⚠️ ผิดปกติ: Enlarges ใน tentorial meningioma / tentorial DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b> เลี้ยงบริเวณใด?",
"o": [
[
"Tentorium",
"ถูก — มาจาก MHT (cavernous ICA)"
],
[
"Dura posterior fossa, falx cerebelli",
"นี่คือ territory ของ Posterior meningeal a."
],
[
"Posterior circulation (carotid–basilar shunt)",
"นี่คือ territory ของ Persistent trigeminal a."
],
[
"Anterior circulation",
"นี่คือ territory ของ Aberrant ICA"
]
],
"ap": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b><br>มาจาก: MHT (cavernous ICA)<br>เลี้ยง: Tentorium<br>ทางเดิน/รู: ตามขอบ tentorium<br>⚠️ ผิดปกติ: Enlarges ใน tentorial meningioma / tentorial DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "บริเวณนี้ได้เลือดจาก artery ใด?<br><i>“Tentorium”</i>",
"o": [
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"ถูก — มาจาก MHT (cavernous ICA)"
],
[
"Aberrant ICA",
"Aberrant ICA เลี้ยง Anterior circulation"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a. เลี้ยง Posterior circulation"
],
[
"Persistent trigeminal a.",
"Persistent trigeminal a. เลี้ยง Posterior circulation (carotid–basilar shunt)"
]
],
"ap": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b><br>มาจาก: MHT (cavernous ICA)<br>เลี้ยง: Tentorium<br>ทางเดิน/รู: ตามขอบ tentorium<br>⚠️ ผิดปกติ: Enlarges ใน tentorial meningioma / tentorial DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b> วิ่ง/ผ่านทางใด?",
"o": [
[
"ตามขอบ tentorium",
"ถูก"
],
[
"ผ่าน/รอบ dorsum sellae",
"นี่คือทางของ Persistent trigeminal a."
],
[
"Hypoglossal canal (ขยาย)",
"นี่คือทางของ Persistent hypoglossal a."
],
[
"ผ่าน hypotympanum แทน vertical carotid canal",
"นี่คือทางของ Aberrant ICA"
]
],
"ap": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b><br>มาจาก: MHT (cavernous ICA)<br>เลี้ยง: Tentorium<br>ทางเดิน/รู: ตามขอบ tentorium<br>⚠️ ผิดปกติ: Enlarges ใน tentorial meningioma / tentorial DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ถ้า <b>Marginal tentorial a. (Bernasconi–Cassinari)</b> ผิดปกติ (อุด / โป่ง / บาดเจ็บ / เป็น feeder / variant) ต้องนึกถึงอะไร?",
"o": [
[
"Enlarges ใน tentorial meningioma / tentorial DAVF",
"ถูก"
],
[
"Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal",
"นี่คือของ Aberrant ICA"
],
[
"Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic",
"นี่คือของ Persistent hypoglossal a."
],
[
"ICA emboli → PCA infarct; variant พบ ~20%",
"นี่คือของ Fetal PCA"
]
],
"ap": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b><br>มาจาก: MHT (cavernous ICA)<br>เลี้ยง: Tentorium<br>ทางเดิน/รู: ตามขอบ tentorium<br>⚠️ ผิดปกติ: Enlarges ใน tentorial meningioma / tentorial DAVF"
},
{
"p": "a",
"t": "Variants & meningeal",
"q": "ภาพ/อาการนี้ทำให้นึกถึง artery ใด?<br><i>“Enlarges ใน tentorial meningioma / tentorial DAVF”</i>",
"o": [
[
"Marginal tentorial a. (Bernasconi–Cassinari)",
"ถูก — Marginal tentorial a. (Bernasconi–Cassinari) เลี้ยง Tentorium"
],
[
"Fetal PCA",
"Fetal PCA: ICA emboli → PCA infarct; variant พบ ~20%"
],
[
"Persistent hypoglossal a.",
"Persistent hypoglossal a.: Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic"
],
[
"Aberrant ICA",
"Aberrant ICA: Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal"
]
],
"ap": "<b>Marginal tentorial a. (Bernasconi–Cassinari)</b><br>มาจาก: MHT (cavernous ICA)<br>เลี้ยง: Tentorium<br>ทางเดิน/รู: ตามขอบ tentorium<br>⚠️ ผิดปกติ: Enlarges ใน tentorial meningioma / tentorial DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Superior sagittal sinus (SSS)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Confluence → มักไป right transverse",
"ถูก — รับจาก Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary"
],
[
"Straight sinus (รวมกับ vein of Galen)",
"นี่คือปลายทางของ Inferior sagittal sinus (ISS)"
],
[
"Jugular bulb → IJV (jugular foramen)",
"นี่คือปลายทางของ Sigmoid sinus"
],
[
"IJV ที่ jugular bulb",
"นี่คือปลายทางของ Inferior petrosal sinus"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Superior sagittal sinus (SSS)</b> อยู่ตำแหน่งใด?",
"o": [
[
"ขอบยึดบนของ falx cerebri",
"ถูก"
],
[
"ร่อง S-shape หลัง mastoid",
"นี่คือตำแหน่งของ Sigmoid sinus"
],
[
"ข้าง sella turcica ทั้ง 2 ข้าง",
"นี่คือตำแหน่งของ Cavernous sinus"
],
[
"ใต้ lesser wing ของ sphenoid",
"นี่คือตำแหน่งของ Sphenoparietal sinus"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Superior sagittal sinus (SSS)</b> รับเลือดจากอะไร?",
"o": [
[
"Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary",
"ถูก — แล้วไป Confluence → มักไป right transverse"
],
[
"SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall",
"นี่คือสิ่งที่ Cavernous sinus รับ"
],
[
"SSS + straight + occipital sinus",
"นี่คือสิ่งที่ Confluence of sinuses (torcular Herophili) รับ"
],
[
"Petrosal vein (Dandy), cerebellar & tympanic veins",
"นี่คือสิ่งที่ Superior petrosal sinus รับ"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ขอบยึดบนของ falx cerebri”</i> และระบายไป <i>“Confluence → มักไป right transverse”</i>?",
"o": [
[
"Superior sagittal sinus (SSS)",
"ถูก"
],
[
"Inferior petrosal sinus",
"Inferior petrosal sinus: Petro-occipital fissure → IJV ที่ jugular bulb"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: ขอบบน petrous ridge (ขอบยึด tentorium) → Transverse–sigmoid junction (จาก cavernous)"
],
[
"Occipital sinus",
"Occipital sinus: ขอบยึดของ falx cerebelli → Confluence"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Superior sagittal sinus (SSS)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign",
"ถูก"
],
[
"ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery",
"นี่คือของ Intercavernous sinuses"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
],
[
"Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant",
"นี่คือของ Straight sinus"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign”</i>",
"o": [
[
"Superior sagittal sinus (SSS)",
"ถูก"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
],
[
"Basilar plexus",
"Basilar plexus: ทางลามของ clival lesion; ใหญ่ใน CCF"
],
[
"Inferior petrosal sinus",
"Inferior petrosal sinus: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior sagittal sinus (ISS)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Straight sinus (รวมกับ vein of Galen)",
"ถูก — รับจาก Medial hemisphere, falx, CC"
],
[
"Transverse–sigmoid junction (จาก cavernous)",
"นี่คือปลายทางของ Superior petrosal sinus"
],
[
"Internal vertebral venous plexus",
"นี่คือปลายทางของ Basilar plexus"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Sphenoparietal sinus"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior sagittal sinus (ISS)</b> อยู่ตำแหน่งใด?",
"o": [
[
"ขอบล่าง (free edge) ของ falx",
"ถูก"
],
[
"ขอบยึดของ falx cerebelli",
"นี่คือตำแหน่งของ Occipital sinus"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
],
[
"ใต้ lesser wing ของ sphenoid",
"นี่คือตำแหน่งของ Sphenoparietal sinus"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior sagittal sinus (ISS)</b> รับเลือดจากอะไร?",
"o": [
[
"Medial hemisphere, falx, CC",
"ถูก — แล้วไป Straight sinus (รวมกับ vein of Galen)"
],
[
"SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall",
"นี่คือสิ่งที่ Cavernous sinus รับ"
],
[
"Petrosal vein (Dandy), cerebellar & tympanic veins",
"นี่คือสิ่งที่ Superior petrosal sinus รับ"
],
[
"SSS + straight + occipital sinus",
"นี่คือสิ่งที่ Confluence of sinuses (torcular Herophili) รับ"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ขอบล่าง (free edge) ของ falx”</i> และระบายไป <i>“Straight sinus (รวมกับ vein of Galen)”</i>?",
"o": [
[
"Inferior sagittal sinus (ISS)",
"ถูก"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: ขอบบน petrous ridge (ขอบยึด tentorium) → Transverse–sigmoid junction (จาก cavernous)"
],
[
"Occipital sinus",
"Occipital sinus: ขอบยึดของ falx cerebelli → Confluence"
],
[
"Straight sinus",
"Straight sinus: รอยต่อ falx–tentorium → Confluence → มักไป left transverse"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Inferior sagittal sinus (ISS)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"พบ thrombosis ร่วม deep CVT",
"ถูก"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
],
[
"เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF",
"นี่คือของ Occipital sinus"
],
[
"CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด",
"นี่คือของ Cavernous sinus"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“พบ thrombosis ร่วม deep CVT”</i>",
"o": [
[
"Inferior sagittal sinus (ISS)",
"ถูก"
],
[
"Basilar plexus",
"Basilar plexus: ทางลามของ clival lesion; ใหญ่ใน CCF"
],
[
"Cavernous sinus",
"Cavernous sinus: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Straight sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Confluence → มักไป left transverse",
"ถูก — รับจาก ISS + vein of Galen"
],
[
"Straight sinus (รวมกับ vein of Galen)",
"นี่คือปลายทางของ Inferior sagittal sinus (ISS)"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Transverse sinus"
],
[
"Confluence",
"นี่คือปลายทางของ Occipital sinus"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Straight sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"รอยต่อ falx–tentorium",
"ถูก"
],
[
"Internal occipital protuberance",
"นี่คือตำแหน่งของ Confluence of sinuses (torcular Herophili)"
],
[
"ขอบล่าง (free edge) ของ falx",
"นี่คือตำแหน่งของ Inferior sagittal sinus (ISS)"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Straight sinus</b> รับเลือดจากอะไร?",
"o": [
[
"ISS + vein of Galen",
"ถูก — แล้วไป Confluence → มักไป left transverse"
],
[
"SSS + straight + occipital sinus",
"นี่คือสิ่งที่ Confluence of sinuses (torcular Herophili) รับ"
],
[
"SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall",
"นี่คือสิ่งที่ Cavernous sinus รับ"
],
[
"Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary",
"นี่คือสิ่งที่ Superior sagittal sinus (SSS) รับ"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“รอยต่อ falx–tentorium”</i> และระบายไป <i>“Confluence → มักไป left transverse”</i>?",
"o": [
[
"Straight sinus",
"ถูก"
],
[
"Intercavernous sinuses",
"Intercavernous sinuses: รอบ pituitary (หน้า/หลัง diaphragma sellae) → Cavernous sinus อีกข้าง"
],
[
"Sigmoid sinus",
"Sigmoid sinus: ร่อง S-shape หลัง mastoid → Jugular bulb → IJV (jugular foramen)"
],
[
"Occipital sinus",
"Occipital sinus: ขอบยึดของ falx cerebelli → Confluence"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Straight sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant",
"ถูก"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
],
[
"Drainage ของ CPA; route ของ DAVF ที่ petrous apex",
"นี่คือของ Superior petrosal sinus"
],
[
"Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus",
"นี่คือของ Sigmoid sinus"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant”</i>",
"o": [
[
"Straight sinus",
"ถูก"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
],
[
"Transverse sinus",
"Transverse sinus: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
],
[
"Inferior sagittal sinus (ISS)",
"Inferior sagittal sinus (ISS): พบ thrombosis ร่วม deep CVT"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Confluence of sinuses (torcular Herophili)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Transverse sinuses ทั้ง 2 ข้าง",
"ถูก — รับจาก SSS + straight + occipital sinus"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"Jugular bulb → IJV (jugular foramen)",
"นี่คือปลายทางของ Sigmoid sinus"
],
[
"Cavernous sinus อีกข้าง",
"นี่คือปลายทางของ Intercavernous sinuses"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Confluence of sinuses (torcular Herophili)</b> อยู่ตำแหน่งใด?",
"o": [
[
"Internal occipital protuberance",
"ถูก"
],
[
"ขอบยึดของ falx cerebelli",
"นี่คือตำแหน่งของ Occipital sinus"
],
[
"ใต้ lesser wing ของ sphenoid",
"นี่คือตำแหน่งของ Sphenoparietal sinus"
],
[
"ขอบยึด tentorium ใน occipital groove",
"นี่คือตำแหน่งของ Transverse sinus"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Confluence of sinuses (torcular Herophili)</b> รับเลือดจากอะไร?",
"o": [
[
"SSS + straight + occipital sinus",
"ถูก — แล้วไป Transverse sinuses ทั้ง 2 ข้าง"
],
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"นี่คือสิ่งที่ Occipital sinus รับ"
],
[
"SMCV, meningeal veins",
"นี่คือสิ่งที่ Sphenoparietal sinus รับ"
],
[
"ISS + vein of Galen",
"นี่คือสิ่งที่ Straight sinus รับ"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“Internal occipital protuberance”</i> และระบายไป <i>“Transverse sinuses ทั้ง 2 ข้าง”</i>?",
"o": [
[
"Confluence of sinuses (torcular Herophili)",
"ถูก"
],
[
"Cavernous sinus",
"Cavernous sinus: ข้าง sella turcica ทั้ง 2 ข้าง → Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus"
],
[
"Occipital sinus",
"Occipital sinus: ขอบยึดของ falx cerebelli → Confluence"
],
[
"Sigmoid sinus",
"Sigmoid sinus: ร่อง S-shape หลัง mastoid → Jugular bulb → IJV (jugular foramen)"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Confluence of sinuses (torcular Herophili)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation",
"ถูก"
],
[
"ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF",
"นี่คือของ Inferior petrosal sinus"
],
[
"Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH",
"นี่คือของ Transverse sinus"
],
[
"พบ thrombosis ร่วม deep CVT",
"นี่คือของ Inferior sagittal sinus (ISS)"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation”</i>",
"o": [
[
"Confluence of sinuses (torcular Herophili)",
"ถูก"
],
[
"Cavernous sinus",
"Cavernous sinus: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
],
[
"Intercavernous sinuses",
"Intercavernous sinuses: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
],
[
"Superior sagittal sinus (SSS)",
"Superior sagittal sinus (SSS): SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Occipital sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Confluence",
"ถูก — รับจาก Posterior fossa dura, marginal sinus รอบ foramen magnum"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"Cavernous sinus อีกข้าง",
"นี่คือปลายทางของ Intercavernous sinuses"
],
[
"Transverse–sigmoid junction (จาก cavernous)",
"นี่คือปลายทางของ Superior petrosal sinus"
]
],
"ap": "<b>Occipital sinus</b><br>ตำแหน่ง: ขอบยึดของ falx cerebelli<br>รับจาก: Posterior fossa dura, marginal sinus รอบ foramen magnum<br>ระบายไป: Confluence<br>⚠️ ผิดปกติ: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Occipital sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"ขอบยึดของ falx cerebelli",
"ถูก"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
],
[
"ขอบบน petrous ridge (ขอบยึด tentorium)",
"นี่คือตำแหน่งของ Superior petrosal sinus"
],
[
"ใต้ lesser wing ของ sphenoid",
"นี่คือตำแหน่งของ Sphenoparietal sinus"
]
],
"ap": "<b>Occipital sinus</b><br>ตำแหน่ง: ขอบยึดของ falx cerebelli<br>รับจาก: Posterior fossa dura, marginal sinus รอบ foramen magnum<br>ระบายไป: Confluence<br>⚠️ ผิดปกติ: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Occipital sinus</b> รับเลือดจากอะไร?",
"o": [
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"ถูก — แล้วไป Confluence"
],
[
"ISS + vein of Galen",
"นี่คือสิ่งที่ Straight sinus รับ"
],
[
"Transverse sinus, mastoid emissary, condylar emissary",
"นี่คือสิ่งที่ Sigmoid sinus รับ"
],
[
"Medial hemisphere, falx, CC",
"นี่คือสิ่งที่ Inferior sagittal sinus (ISS) รับ"
]
],
"ap": "<b>Occipital sinus</b><br>ตำแหน่ง: ขอบยึดของ falx cerebelli<br>รับจาก: Posterior fossa dura, marginal sinus รอบ foramen magnum<br>ระบายไป: Confluence<br>⚠️ ผิดปกติ: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ขอบยึดของ falx cerebelli”</i> และระบายไป <i>“Confluence”</i>?",
"o": [
[
"Occipital sinus",
"ถูก"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus: ใต้ lesser wing ของ sphenoid → Cavernous sinus"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Internal occipital protuberance → Transverse sinuses ทั้ง 2 ข้าง"
],
[
"Sigmoid sinus",
"Sigmoid sinus: ร่อง S-shape หลัง mastoid → Jugular bulb → IJV (jugular foramen)"
]
],
"ap": "<b>Occipital sinus</b><br>ตำแหน่ง: ขอบยึดของ falx cerebelli<br>รับจาก: Posterior fossa dura, marginal sinus รอบ foramen magnum<br>ระบายไป: Confluence<br>⚠️ ผิดปกติ: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Occipital sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF",
"ถูก"
],
[
"ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery",
"นี่คือของ Intercavernous sinuses"
],
[
"ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF",
"นี่คือของ Inferior petrosal sinus"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
]
],
"ap": "<b>Occipital sinus</b><br>ตำแหน่ง: ขอบยึดของ falx cerebelli<br>รับจาก: Posterior fossa dura, marginal sinus รอบ foramen magnum<br>ระบายไป: Confluence<br>⚠️ ผิดปกติ: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF”</i>",
"o": [
[
"Occipital sinus",
"ถูก"
],
[
"Transverse sinus",
"Transverse sinus: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
],
[
"Intercavernous sinuses",
"Intercavernous sinuses: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
],
[
"Inferior petrosal sinus",
"Inferior petrosal sinus: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
]
],
"ap": "<b>Occipital sinus</b><br>ตำแหน่ง: ขอบยึดของ falx cerebelli<br>รับจาก: Posterior fossa dura, marginal sinus รอบ foramen magnum<br>ระบายไป: Confluence<br>⚠️ ผิดปกติ: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Transverse sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Sigmoid sinus",
"ถูก — รับจาก Confluence, vein of Labbé, superior petrosal sinus"
],
[
"Confluence → มักไป left transverse",
"นี่คือปลายทางของ Straight sinus"
],
[
"Internal vertebral venous plexus",
"นี่คือปลายทางของ Basilar plexus"
],
[
"Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus",
"นี่คือปลายทางของ Cavernous sinus"
]
],
"ap": "<b>Transverse sinus</b><br>ตำแหน่ง: ขอบยึด tentorium ใน occipital groove<br>รับจาก: Confluence, vein of Labbé, superior petrosal sinus<br>ระบายไป: Sigmoid sinus<br>⚠️ ผิดปกติ: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Transverse sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"ขอบยึด tentorium ใน occipital groove",
"ถูก"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
],
[
"หลัง clivus",
"นี่คือตำแหน่งของ Basilar plexus"
],
[
"ข้าง sella turcica ทั้ง 2 ข้าง",
"นี่คือตำแหน่งของ Cavernous sinus"
]
],
"ap": "<b>Transverse sinus</b><br>ตำแหน่ง: ขอบยึด tentorium ใน occipital groove<br>รับจาก: Confluence, vein of Labbé, superior petrosal sinus<br>ระบายไป: Sigmoid sinus<br>⚠️ ผิดปกติ: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Transverse sinus</b> รับเลือดจากอะไร?",
"o": [
[
"Confluence, vein of Labbé, superior petrosal sinus",
"ถูก — แล้วไป Sigmoid sinus"
],
[
"Cavernous sinus, internal auditory veins",
"นี่คือสิ่งที่ Inferior petrosal sinus รับ"
],
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"นี่คือสิ่งที่ Occipital sinus รับ"
],
[
"Transverse sinus, mastoid emissary, condylar emissary",
"นี่คือสิ่งที่ Sigmoid sinus รับ"
]
],
"ap": "<b>Transverse sinus</b><br>ตำแหน่ง: ขอบยึด tentorium ใน occipital groove<br>รับจาก: Confluence, vein of Labbé, superior petrosal sinus<br>ระบายไป: Sigmoid sinus<br>⚠️ ผิดปกติ: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ขอบยึด tentorium ใน occipital groove”</i> และระบายไป <i>“Sigmoid sinus”</i>?",
"o": [
[
"Transverse sinus",
"ถูก"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: ขอบบน petrous ridge (ขอบยึด tentorium) → Transverse–sigmoid junction (จาก cavernous)"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Internal occipital protuberance → Transverse sinuses ทั้ง 2 ข้าง"
],
[
"Straight sinus",
"Straight sinus: รอยต่อ falx–tentorium → Confluence → มักไป left transverse"
]
],
"ap": "<b>Transverse sinus</b><br>ตำแหน่ง: ขอบยึด tentorium ใน occipital groove<br>รับจาก: Confluence, vein of Labbé, superior petrosal sinus<br>ระบายไป: Sigmoid sinus<br>⚠️ ผิดปกติ: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Transverse sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH",
"ถูก"
],
[
"พบ thrombosis ร่วม deep CVT",
"นี่คือของ Inferior sagittal sinus (ISS)"
],
[
"Drainage ของ CPA; route ของ DAVF ที่ petrous apex",
"นี่คือของ Superior petrosal sinus"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
]
],
"ap": "<b>Transverse sinus</b><br>ตำแหน่ง: ขอบยึด tentorium ใน occipital groove<br>รับจาก: Confluence, vein of Labbé, superior petrosal sinus<br>ระบายไป: Sigmoid sinus<br>⚠️ ผิดปกติ: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH”</i>",
"o": [
[
"Transverse sinus",
"ถูก"
],
[
"Basilar plexus",
"Basilar plexus: ทางลามของ clival lesion; ใหญ่ใน CCF"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
],
[
"Occipital sinus",
"Occipital sinus: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
]
],
"ap": "<b>Transverse sinus</b><br>ตำแหน่ง: ขอบยึด tentorium ใน occipital groove<br>รับจาก: Confluence, vein of Labbé, superior petrosal sinus<br>ระบายไป: Sigmoid sinus<br>⚠️ ผิดปกติ: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sigmoid sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Jugular bulb → IJV (jugular foramen)",
"ถูก — รับจาก Transverse sinus, mastoid emissary, condylar emissary"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"IJV ที่ jugular bulb",
"นี่คือปลายทางของ Inferior petrosal sinus"
],
[
"Transverse–sigmoid junction (จาก cavernous)",
"นี่คือปลายทางของ Superior petrosal sinus"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sigmoid sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"ร่อง S-shape หลัง mastoid",
"ถูก"
],
[
"ใต้ lesser wing ของ sphenoid",
"นี่คือตำแหน่งของ Sphenoparietal sinus"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
],
[
"หลัง clivus",
"นี่คือตำแหน่งของ Basilar plexus"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sigmoid sinus</b> รับเลือดจากอะไร?",
"o": [
[
"Transverse sinus, mastoid emissary, condylar emissary",
"ถูก — แล้วไป Jugular bulb → IJV (jugular foramen)"
],
[
"Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary",
"นี่คือสิ่งที่ Superior sagittal sinus (SSS) รับ"
],
[
"เชื่อม cavernous 2 ข้าง",
"นี่คือสิ่งที่ Intercavernous sinuses รับ"
],
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"นี่คือสิ่งที่ Occipital sinus รับ"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ร่อง S-shape หลัง mastoid”</i> และระบายไป <i>“Jugular bulb → IJV (jugular foramen)”</i>?",
"o": [
[
"Sigmoid sinus",
"ถูก"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Internal occipital protuberance → Transverse sinuses ทั้ง 2 ข้าง"
],
[
"Basilar plexus",
"Basilar plexus: หลัง clivus → Internal vertebral venous plexus"
],
[
"Transverse sinus",
"Transverse sinus: ขอบยึด tentorium ใน occipital groove → Sigmoid sinus"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sigmoid sinus</b> ผ่านรูใด?",
"o": [
[
"Jugular foramen (pars vascularis)",
"ถูก"
],
[
"Jugular foramen (pars nervosa)",
"นี่คือรูของ Inferior petrosal sinus"
],
[
"Parietal foramen",
"นี่คือรูของ Parietal emissary vein"
],
[
"Mastoid foramen",
"นี่คือรูของ Mastoid emissary vein"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Sigmoid sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus",
"ถูก"
],
[
"ทางลามของ clival lesion; ใหญ่ใน CCF",
"นี่คือของ Basilar plexus"
],
[
"พบ thrombosis ร่วม deep CVT",
"นี่คือของ Inferior sagittal sinus (ISS)"
],
[
"Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation",
"นี่คือของ Confluence of sinuses (torcular Herophili)"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Cavernous sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus",
"ถูก — รับจาก SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall"
],
[
"IJV ที่ jugular bulb",
"นี่คือปลายทางของ Inferior petrosal sinus"
],
[
"Transverse–sigmoid junction (จาก cavernous)",
"นี่คือปลายทางของ Superior petrosal sinus"
],
[
"Transverse sinuses ทั้ง 2 ข้าง",
"นี่คือปลายทางของ Confluence of sinuses (torcular Herophili)"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Cavernous sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"ข้าง sella turcica ทั้ง 2 ข้าง",
"ถูก"
],
[
"ขอบบน petrous ridge (ขอบยึด tentorium)",
"นี่คือตำแหน่งของ Superior petrosal sinus"
],
[
"ร่อง S-shape หลัง mastoid",
"นี่คือตำแหน่งของ Sigmoid sinus"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Cavernous sinus</b> รับเลือดจากอะไร?",
"o": [
[
"SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall",
"ถูก — แล้วไป Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus"
],
[
"เชื่อม cavernous/IPS 2 ข้าง",
"นี่คือสิ่งที่ Basilar plexus รับ"
],
[
"เชื่อม cavernous 2 ข้าง",
"นี่คือสิ่งที่ Intercavernous sinuses รับ"
],
[
"Confluence, vein of Labbé, superior petrosal sinus",
"นี่คือสิ่งที่ Transverse sinus รับ"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ข้าง sella turcica ทั้ง 2 ข้าง”</i> และระบายไป <i>“Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus”</i>?",
"o": [
[
"Cavernous sinus",
"ถูก"
],
[
"Inferior petrosal sinus",
"Inferior petrosal sinus: Petro-occipital fissure → IJV ที่ jugular bulb"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus: ใต้ lesser wing ของ sphenoid → Cavernous sinus"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Internal occipital protuberance → Transverse sinuses ทั้ง 2 ข้าง"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Cavernous sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด",
"ถูก"
],
[
"ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery",
"นี่คือของ Intercavernous sinuses"
],
[
"ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF",
"นี่คือของ Inferior petrosal sinus"
],
[
"ทางลามของ clival lesion; ใหญ่ใน CCF",
"นี่คือของ Basilar plexus"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด”</i>",
"o": [
[
"Cavernous sinus",
"ถูก"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus: Drain ของ SMCV เข้า cavernous"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Intercavernous sinuses</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Cavernous sinus อีกข้าง",
"ถูก — รับจาก เชื่อม cavernous 2 ข้าง"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"IJV ที่ jugular bulb",
"นี่คือปลายทางของ Inferior petrosal sinus"
],
[
"Straight sinus (รวมกับ vein of Galen)",
"นี่คือปลายทางของ Inferior sagittal sinus (ISS)"
]
],
"ap": "<b>Intercavernous sinuses</b><br>ตำแหน่ง: รอบ pituitary (หน้า/หลัง diaphragma sellae)<br>รับจาก: เชื่อม cavernous 2 ข้าง<br>ระบายไป: Cavernous sinus อีกข้าง<br>⚠️ ผิดปกติ: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Intercavernous sinuses</b> อยู่ตำแหน่งใด?",
"o": [
[
"รอบ pituitary (หน้า/หลัง diaphragma sellae)",
"ถูก"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
],
[
"ขอบล่าง (free edge) ของ falx",
"นี่คือตำแหน่งของ Inferior sagittal sinus (ISS)"
],
[
"ขอบบน petrous ridge (ขอบยึด tentorium)",
"นี่คือตำแหน่งของ Superior petrosal sinus"
]
],
"ap": "<b>Intercavernous sinuses</b><br>ตำแหน่ง: รอบ pituitary (หน้า/หลัง diaphragma sellae)<br>รับจาก: เชื่อม cavernous 2 ข้าง<br>ระบายไป: Cavernous sinus อีกข้าง<br>⚠️ ผิดปกติ: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Intercavernous sinuses</b> รับเลือดจากอะไร?",
"o": [
[
"เชื่อม cavernous 2 ข้าง",
"ถูก — แล้วไป Cavernous sinus อีกข้าง"
],
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"นี่คือสิ่งที่ Occipital sinus รับ"
],
[
"SSS + straight + occipital sinus",
"นี่คือสิ่งที่ Confluence of sinuses (torcular Herophili) รับ"
],
[
"เชื่อม cavernous/IPS 2 ข้าง",
"นี่คือสิ่งที่ Basilar plexus รับ"
]
],
"ap": "<b>Intercavernous sinuses</b><br>ตำแหน่ง: รอบ pituitary (หน้า/หลัง diaphragma sellae)<br>รับจาก: เชื่อม cavernous 2 ข้าง<br>ระบายไป: Cavernous sinus อีกข้าง<br>⚠️ ผิดปกติ: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“รอบ pituitary (หน้า/หลัง diaphragma sellae)”</i> และระบายไป <i>“Cavernous sinus อีกข้าง”</i>?",
"o": [
[
"Intercavernous sinuses",
"ถูก"
],
[
"Basilar plexus",
"Basilar plexus: หลัง clivus → Internal vertebral venous plexus"
],
[
"Sigmoid sinus",
"Sigmoid sinus: ร่อง S-shape หลัง mastoid → Jugular bulb → IJV (jugular foramen)"
],
[
"Transverse sinus",
"Transverse sinus: ขอบยึด tentorium ใน occipital groove → Sigmoid sinus"
]
],
"ap": "<b>Intercavernous sinuses</b><br>ตำแหน่ง: รอบ pituitary (หน้า/หลัง diaphragma sellae)<br>รับจาก: เชื่อม cavernous 2 ข้าง<br>ระบายไป: Cavernous sinus อีกข้าง<br>⚠️ ผิดปกติ: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Intercavernous sinuses</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery",
"ถูก"
],
[
"Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation",
"นี่คือของ Confluence of sinuses (torcular Herophili)"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
],
[
"ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF",
"นี่คือของ Inferior petrosal sinus"
]
],
"ap": "<b>Intercavernous sinuses</b><br>ตำแหน่ง: รอบ pituitary (หน้า/หลัง diaphragma sellae)<br>รับจาก: เชื่อม cavernous 2 ข้าง<br>ระบายไป: Cavernous sinus อีกข้าง<br>⚠️ ผิดปกติ: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery”</i>",
"o": [
[
"Intercavernous sinuses",
"ถูก"
],
[
"Sigmoid sinus",
"Sigmoid sinus: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
],
[
"Straight sinus",
"Straight sinus: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
],
[
"Transverse sinus",
"Transverse sinus: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
]
],
"ap": "<b>Intercavernous sinuses</b><br>ตำแหน่ง: รอบ pituitary (หน้า/หลัง diaphragma sellae)<br>รับจาก: เชื่อม cavernous 2 ข้าง<br>ระบายไป: Cavernous sinus อีกข้าง<br>⚠️ ผิดปกติ: ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Superior petrosal sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Transverse–sigmoid junction (จาก cavernous)",
"ถูก — รับจาก Petrosal vein (Dandy), cerebellar & tympanic veins"
],
[
"Confluence",
"นี่คือปลายทางของ Occipital sinus"
],
[
"IJV ที่ jugular bulb",
"นี่คือปลายทางของ Inferior petrosal sinus"
],
[
"Cavernous sinus อีกข้าง",
"นี่คือปลายทางของ Intercavernous sinuses"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Superior petrosal sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"ขอบบน petrous ridge (ขอบยึด tentorium)",
"ถูก"
],
[
"ขอบล่าง (free edge) ของ falx",
"นี่คือตำแหน่งของ Inferior sagittal sinus (ISS)"
],
[
"รอบ pituitary (หน้า/หลัง diaphragma sellae)",
"นี่คือตำแหน่งของ Intercavernous sinuses"
],
[
"Petro-occipital fissure",
"นี่คือตำแหน่งของ Inferior petrosal sinus"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Superior petrosal sinus</b> รับเลือดจากอะไร?",
"o": [
[
"Petrosal vein (Dandy), cerebellar & tympanic veins",
"ถูก — แล้วไป Transverse–sigmoid junction (จาก cavernous)"
],
[
"Medial hemisphere, falx, CC",
"นี่คือสิ่งที่ Inferior sagittal sinus (ISS) รับ"
],
[
"SSS + straight + occipital sinus",
"นี่คือสิ่งที่ Confluence of sinuses (torcular Herophili) รับ"
],
[
"Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary",
"นี่คือสิ่งที่ Superior sagittal sinus (SSS) รับ"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ขอบบน petrous ridge (ขอบยึด tentorium)”</i> และระบายไป <i>“Transverse–sigmoid junction (จาก cavernous)”</i>?",
"o": [
[
"Superior petrosal sinus",
"ถูก"
],
[
"Occipital sinus",
"Occipital sinus: ขอบยึดของ falx cerebelli → Confluence"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili): Internal occipital protuberance → Transverse sinuses ทั้ง 2 ข้าง"
],
[
"Straight sinus",
"Straight sinus: รอยต่อ falx–tentorium → Confluence → มักไป left transverse"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Superior petrosal sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Drainage ของ CPA; route ของ DAVF ที่ petrous apex",
"ถูก"
],
[
"Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation",
"นี่คือของ Confluence of sinuses (torcular Herophili)"
],
[
"เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF",
"นี่คือของ Occipital sinus"
],
[
"CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด",
"นี่คือของ Cavernous sinus"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Drainage ของ CPA; route ของ DAVF ที่ petrous apex”</i>",
"o": [
[
"Superior petrosal sinus",
"ถูก"
],
[
"Transverse sinus",
"Transverse sinus: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
],
[
"Inferior sagittal sinus (ISS)",
"Inferior sagittal sinus (ISS): พบ thrombosis ร่วม deep CVT"
],
[
"Cavernous sinus",
"Cavernous sinus: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior petrosal sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"IJV ที่ jugular bulb",
"ถูก — รับจาก Cavernous sinus, internal auditory veins"
],
[
"Cavernous sinus อีกข้าง",
"นี่คือปลายทางของ Intercavernous sinuses"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus",
"นี่คือปลายทางของ Cavernous sinus"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior petrosal sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"Petro-occipital fissure",
"ถูก"
],
[
"ขอบบน petrous ridge (ขอบยึด tentorium)",
"นี่คือตำแหน่งของ Superior petrosal sinus"
],
[
"รอบ pituitary (หน้า/หลัง diaphragma sellae)",
"นี่คือตำแหน่งของ Intercavernous sinuses"
],
[
"หลัง clivus",
"นี่คือตำแหน่งของ Basilar plexus"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior petrosal sinus</b> รับเลือดจากอะไร?",
"o": [
[
"Cavernous sinus, internal auditory veins",
"ถูก — แล้วไป IJV ที่ jugular bulb"
],
[
"Medial hemisphere, falx, CC",
"นี่คือสิ่งที่ Inferior sagittal sinus (ISS) รับ"
],
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"นี่คือสิ่งที่ Occipital sinus รับ"
],
[
"Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary",
"นี่คือสิ่งที่ Superior sagittal sinus (SSS) รับ"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“Petro-occipital fissure”</i> และระบายไป <i>“IJV ที่ jugular bulb”</i>?",
"o": [
[
"Inferior petrosal sinus",
"ถูก"
],
[
"Cavernous sinus",
"Cavernous sinus: ข้าง sella turcica ทั้ง 2 ข้าง → Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus"
],
[
"Transverse sinus",
"Transverse sinus: ขอบยึด tentorium ใน occipital groove → Sigmoid sinus"
],
[
"Inferior sagittal sinus (ISS)",
"Inferior sagittal sinus (ISS): ขอบล่าง (free edge) ของ falx → Straight sinus (รวมกับ vein of Galen)"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Inferior petrosal sinus</b> ผ่านรูใด?",
"o": [
[
"Jugular foramen (pars nervosa)",
"ถูก"
],
[
"Jugular foramen (pars vascularis)",
"นี่คือรูของ Sigmoid sinus"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
],
[
"Mastoid foramen",
"นี่คือรูของ Mastoid emissary vein"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Inferior petrosal sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF",
"ถูก"
],
[
"ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery",
"นี่คือของ Intercavernous sinuses"
],
[
"เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF",
"นี่คือของ Occipital sinus"
],
[
"Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant",
"นี่คือของ Straight sinus"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sphenoparietal sinus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Cavernous sinus",
"ถูก — รับจาก SMCV, meningeal veins"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Transverse sinus"
],
[
"Jugular bulb → IJV (jugular foramen)",
"นี่คือปลายทางของ Sigmoid sinus"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sphenoparietal sinus</b> อยู่ตำแหน่งใด?",
"o": [
[
"ใต้ lesser wing ของ sphenoid",
"ถูก"
],
[
"ขอบยึด tentorium ใน occipital groove",
"นี่คือตำแหน่งของ Transverse sinus"
],
[
"ร่อง S-shape หลัง mastoid",
"นี่คือตำแหน่งของ Sigmoid sinus"
],
[
"ขอบยึดของ falx cerebelli",
"นี่คือตำแหน่งของ Occipital sinus"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Sphenoparietal sinus</b> รับเลือดจากอะไร?",
"o": [
[
"SMCV, meningeal veins",
"ถูก — แล้วไป Cavernous sinus"
],
[
"SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall",
"นี่คือสิ่งที่ Cavernous sinus รับ"
],
[
"Posterior fossa dura, marginal sinus รอบ foramen magnum",
"นี่คือสิ่งที่ Occipital sinus รับ"
],
[
"Transverse sinus, mastoid emissary, condylar emissary",
"นี่คือสิ่งที่ Sigmoid sinus รับ"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“ใต้ lesser wing ของ sphenoid”</i> และระบายไป <i>“Cavernous sinus”</i>?",
"o": [
[
"Sphenoparietal sinus",
"ถูก"
],
[
"Cavernous sinus",
"Cavernous sinus: ข้าง sella turcica ทั้ง 2 ข้าง → Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus"
],
[
"Intercavernous sinuses",
"Intercavernous sinuses: รอบ pituitary (หน้า/หลัง diaphragma sellae) → Cavernous sinus อีกข้าง"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: ขอบบน petrous ridge (ขอบยึด tentorium) → Transverse–sigmoid junction (จาก cavernous)"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Sphenoparietal sinus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Drain ของ SMCV เข้า cavernous",
"ถูก"
],
[
"Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant",
"นี่คือของ Straight sinus"
],
[
"ทางลามของ clival lesion; ใหญ่ใน CCF",
"นี่คือของ Basilar plexus"
],
[
"SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign",
"นี่คือของ Superior sagittal sinus (SSS)"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Drain ของ SMCV เข้า cavernous”</i>",
"o": [
[
"Sphenoparietal sinus",
"ถูก"
],
[
"Transverse sinus",
"Transverse sinus: Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH"
],
[
"Inferior sagittal sinus (ISS)",
"Inferior sagittal sinus (ISS): พบ thrombosis ร่วม deep CVT"
],
[
"Inferior petrosal sinus",
"Inferior petrosal sinus: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Basilar plexus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Internal vertebral venous plexus",
"ถูก — รับจาก เชื่อม cavernous/IPS 2 ข้าง"
],
[
"Jugular bulb → IJV (jugular foramen)",
"นี่คือปลายทางของ Sigmoid sinus"
],
[
"Confluence → มักไป right transverse",
"นี่คือปลายทางของ Superior sagittal sinus (SSS)"
],
[
"Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus",
"นี่คือปลายทางของ Cavernous sinus"
]
],
"ap": "<b>Basilar plexus</b><br>ตำแหน่ง: หลัง clivus<br>รับจาก: เชื่อม cavernous/IPS 2 ข้าง<br>ระบายไป: Internal vertebral venous plexus<br>⚠️ ผิดปกติ: ทางลามของ clival lesion; ใหญ่ใน CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Basilar plexus</b> อยู่ตำแหน่งใด?",
"o": [
[
"หลัง clivus",
"ถูก"
],
[
"ขอบยึด tentorium ใน occipital groove",
"นี่คือตำแหน่งของ Transverse sinus"
],
[
"ข้าง sella turcica ทั้ง 2 ข้าง",
"นี่คือตำแหน่งของ Cavernous sinus"
],
[
"ขอบล่าง (free edge) ของ falx",
"นี่คือตำแหน่งของ Inferior sagittal sinus (ISS)"
]
],
"ap": "<b>Basilar plexus</b><br>ตำแหน่ง: หลัง clivus<br>รับจาก: เชื่อม cavernous/IPS 2 ข้าง<br>ระบายไป: Internal vertebral venous plexus<br>⚠️ ผิดปกติ: ทางลามของ clival lesion; ใหญ่ใน CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "<b>Basilar plexus</b> รับเลือดจากอะไร?",
"o": [
[
"เชื่อม cavernous/IPS 2 ข้าง",
"ถูก — แล้วไป Internal vertebral venous plexus"
],
[
"SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall",
"นี่คือสิ่งที่ Cavernous sinus รับ"
],
[
"ISS + vein of Galen",
"นี่คือสิ่งที่ Straight sinus รับ"
],
[
"Transverse sinus, mastoid emissary, condylar emissary",
"นี่คือสิ่งที่ Sigmoid sinus รับ"
]
],
"ap": "<b>Basilar plexus</b><br>ตำแหน่ง: หลัง clivus<br>รับจาก: เชื่อม cavernous/IPS 2 ข้าง<br>ระบายไป: Internal vertebral venous plexus<br>⚠️ ผิดปกติ: ทางลามของ clival lesion; ใหญ่ใน CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "Vein/sinus ใด: อยู่ <i>“หลัง clivus”</i> และระบายไป <i>“Internal vertebral venous plexus”</i>?",
"o": [
[
"Basilar plexus",
"ถูก"
],
[
"Inferior sagittal sinus (ISS)",
"Inferior sagittal sinus (ISS): ขอบล่าง (free edge) ของ falx → Straight sinus (รวมกับ vein of Galen)"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus: ขอบบน petrous ridge (ขอบยึด tentorium) → Transverse–sigmoid junction (จาก cavernous)"
],
[
"Transverse sinus",
"Transverse sinus: ขอบยึด tentorium ใน occipital groove → Sigmoid sinus"
]
],
"ap": "<b>Basilar plexus</b><br>ตำแหน่ง: หลัง clivus<br>รับจาก: เชื่อม cavernous/IPS 2 ข้าง<br>ระบายไป: Internal vertebral venous plexus<br>⚠️ ผิดปกติ: ทางลามของ clival lesion; ใหญ่ใน CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ถ้า <b>Basilar plexus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ทางลามของ clival lesion; ใหญ่ใน CCF",
"ถูก"
],
[
"CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด",
"นี่คือของ Cavernous sinus"
],
[
"Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation",
"นี่คือของ Confluence of sinuses (torcular Herophili)"
],
[
"Drain ของ SMCV เข้า cavernous",
"นี่คือของ Sphenoparietal sinus"
]
],
"ap": "<b>Basilar plexus</b><br>ตำแหน่ง: หลัง clivus<br>รับจาก: เชื่อม cavernous/IPS 2 ข้าง<br>ระบายไป: Internal vertebral venous plexus<br>⚠️ ผิดปกติ: ทางลามของ clival lesion; ใหญ่ใน CCF"
},
{
"p": "n",
"t": "Dural sinuses",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ทางลามของ clival lesion; ใหญ่ใน CCF”</i>",
"o": [
[
"Basilar plexus",
"ถูก"
],
[
"Sigmoid sinus",
"Sigmoid sinus: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus"
],
[
"Straight sinus",
"Straight sinus: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant"
],
[
"Occipital sinus",
"Occipital sinus: เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF"
]
],
"ap": "<b>Basilar plexus</b><br>ตำแหน่ง: หลัง clivus<br>รับจาก: เชื่อม cavernous/IPS 2 ข้าง<br>ระบายไป: Internal vertebral venous plexus<br>⚠️ ผิดปกติ: ทางลามของ clival lesion; ใหญ่ใน CCF"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Superior cerebral (bridging) veins</b> ระบายเลือดไปที่ใด?",
"o": [
[
"SSS",
"ถูก — รับจาก Cortex convexity"
],
[
"Transverse sinus",
"นี่คือปลายทางของ Vein of Labbé (inferior anastomotic)"
],
[
"Sphenoparietal sinus → cavernous sinus",
"นี่คือปลายทางของ Superficial middle cerebral vein (SMCV)"
],
[
"Basal vein of Rosenthal",
"นี่คือปลายทางของ Deep middle cerebral vein"
]
],
"ap": "<b>Superior cerebral (bridging) veins</b><br>ตำแหน่ง: Cortex ด้านบน → ข้าม subdural space<br>รับจาก: Cortex convexity<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Superior cerebral (bridging) veins</b> อยู่ตำแหน่งใด?",
"o": [
[
"Cortex ด้านบน → ข้าม subdural space",
"ถูก"
],
[
"Parietal convexity",
"นี่คือตำแหน่งของ Vein of Trolard (superior anastomotic)"
],
[
"Insula",
"นี่คือตำแหน่งของ Deep middle cerebral vein"
],
[
"ผิว temporal lobe ด้านข้าง",
"นี่คือตำแหน่งของ Vein of Labbé (inferior anastomotic)"
]
],
"ap": "<b>Superior cerebral (bridging) veins</b><br>ตำแหน่ง: Cortex ด้านบน → ข้าม subdural space<br>รับจาก: Cortex convexity<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Superior cerebral (bridging) veins</b> รับเลือดจากอะไร?",
"o": [
[
"Cortex convexity",
"ถูก — แล้วไป SSS"
],
[
"Lateral frontal/temporal cortex",
"นี่คือสิ่งที่ Superficial middle cerebral vein (SMCV) รับ"
],
[
"เชื่อม SMCV",
"นี่คือสิ่งที่ Vein of Trolard (superior anastomotic) รับ"
],
[
"Insula, operculum",
"นี่คือสิ่งที่ Deep middle cerebral vein รับ"
]
],
"ap": "<b>Superior cerebral (bridging) veins</b><br>ตำแหน่ง: Cortex ด้านบน → ข้าม subdural space<br>รับจาก: Cortex convexity<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
},
{
"p": "n",
"t": "Cortical veins",
"q": "Vein/sinus ใด: อยู่ <i>“Cortex ด้านบน → ข้าม subdural space”</i> และระบายไป <i>“SSS”</i>?",
"o": [
[
"Superior cerebral (bridging) veins",
"ถูก"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Insula → Basal vein of Rosenthal"
],
[
"Superficial middle cerebral vein (SMCV)",
"Superficial middle cerebral vein (SMCV): ตาม Sylvian fissure → Sphenoparietal sinus → cavernous sinus"
],
[
"Vein of Labbé (inferior anastomotic)",
"Vein of Labbé (inferior anastomotic): ผิว temporal lobe ด้านข้าง → Transverse sinus"
]
],
"ap": "<b>Superior cerebral (bridging) veins</b><br>ตำแหน่ง: Cortex ด้านบน → ข้าม subdural space<br>รับจาก: Cortex convexity<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ถ้า <b>Superior cerebral (bridging) veins</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis",
"ถูก"
],
[
"Reflux ใน CCF; ต่อกับ Trolard และ Labbé",
"นี่คือของ Superficial middle cerebral vein (SMCV)"
],
[
"Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct",
"นี่คือของ Vein of Labbé (inferior anastomotic)"
],
[
"Thrombosis/surgical sacrifice → parietal venous infarct",
"นี่คือของ Vein of Trolard (superior anastomotic)"
]
],
"ap": "<b>Superior cerebral (bridging) veins</b><br>ตำแหน่ง: Cortex ด้านบน → ข้าม subdural space<br>รับจาก: Cortex convexity<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis”</i>",
"o": [
[
"Superior cerebral (bridging) veins",
"ถูก"
],
[
"Vein of Trolard (superior anastomotic)",
"Vein of Trolard (superior anastomotic): Thrombosis/surgical sacrifice → parietal venous infarct"
],
[
"Superficial middle cerebral vein (SMCV)",
"Superficial middle cerebral vein (SMCV): Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Basal vein of Rosenthal"
]
],
"ap": "<b>Superior cerebral (bridging) veins</b><br>ตำแหน่ง: Cortex ด้านบน → ข้าม subdural space<br>รับจาก: Cortex convexity<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Superficial middle cerebral vein (SMCV)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Sphenoparietal sinus → cavernous sinus",
"ถูก — รับจาก Lateral frontal/temporal cortex"
],
[
"SSS",
"นี่คือปลายทางของ Vein of Trolard (superior anastomotic)"
],
[
"Basal vein of Rosenthal",
"นี่คือปลายทางของ Deep middle cerebral vein"
],
[
"Transverse sinus",
"นี่คือปลายทางของ Vein of Labbé (inferior anastomotic)"
]
],
"ap": "<b>Superficial middle cerebral vein (SMCV)</b><br>ตำแหน่ง: ตาม Sylvian fissure<br>รับจาก: Lateral frontal/temporal cortex<br>ระบายไป: Sphenoparietal sinus → cavernous sinus<br>⚠️ ผิดปกติ: Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Superficial middle cerebral vein (SMCV)</b> อยู่ตำแหน่งใด?",
"o": [
[
"ตาม Sylvian fissure",
"ถูก"
],
[
"Cortex ด้านบน → ข้าม subdural space",
"นี่คือตำแหน่งของ Superior cerebral (bridging) veins"
],
[
"ผิว temporal lobe ด้านข้าง",
"นี่คือตำแหน่งของ Vein of Labbé (inferior anastomotic)"
],
[
"Insula",
"นี่คือตำแหน่งของ Deep middle cerebral vein"
]
],
"ap": "<b>Superficial middle cerebral vein (SMCV)</b><br>ตำแหน่ง: ตาม Sylvian fissure<br>รับจาก: Lateral frontal/temporal cortex<br>ระบายไป: Sphenoparietal sinus → cavernous sinus<br>⚠️ ผิดปกติ: Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Superficial middle cerebral vein (SMCV)</b> รับเลือดจากอะไร?",
"o": [
[
"Lateral frontal/temporal cortex",
"ถูก — แล้วไป Sphenoparietal sinus → cavernous sinus"
],
[
"Insula, operculum",
"นี่คือสิ่งที่ Deep middle cerebral vein รับ"
],
[
"เชื่อม SMCV",
"นี่คือสิ่งที่ Vein of Trolard (superior anastomotic) รับ"
],
[
"Cortex convexity",
"นี่คือสิ่งที่ Superior cerebral (bridging) veins รับ"
]
],
"ap": "<b>Superficial middle cerebral vein (SMCV)</b><br>ตำแหน่ง: ตาม Sylvian fissure<br>รับจาก: Lateral frontal/temporal cortex<br>ระบายไป: Sphenoparietal sinus → cavernous sinus<br>⚠️ ผิดปกติ: Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
},
{
"p": "n",
"t": "Cortical veins",
"q": "Vein/sinus ใด: อยู่ <i>“ตาม Sylvian fissure”</i> และระบายไป <i>“Sphenoparietal sinus → cavernous sinus”</i>?",
"o": [
[
"Superficial middle cerebral vein (SMCV)",
"ถูก"
],
[
"Vein of Trolard (superior anastomotic)",
"Vein of Trolard (superior anastomotic): Parietal convexity → SSS"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Insula → Basal vein of Rosenthal"
],
[
"Vein of Labbé (inferior anastomotic)",
"Vein of Labbé (inferior anastomotic): ผิว temporal lobe ด้านข้าง → Transverse sinus"
]
],
"ap": "<b>Superficial middle cerebral vein (SMCV)</b><br>ตำแหน่ง: ตาม Sylvian fissure<br>รับจาก: Lateral frontal/temporal cortex<br>ระบายไป: Sphenoparietal sinus → cavernous sinus<br>⚠️ ผิดปกติ: Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ถ้า <b>Superficial middle cerebral vein (SMCV)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Reflux ใน CCF; ต่อกับ Trolard และ Labbé",
"ถูก"
],
[
"ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis",
"นี่คือของ Superior cerebral (bridging) veins"
],
[
"Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct",
"นี่คือของ Vein of Labbé (inferior anastomotic)"
],
[
"Thrombosis/surgical sacrifice → parietal venous infarct",
"นี่คือของ Vein of Trolard (superior anastomotic)"
]
],
"ap": "<b>Superficial middle cerebral vein (SMCV)</b><br>ตำแหน่ง: ตาม Sylvian fissure<br>รับจาก: Lateral frontal/temporal cortex<br>ระบายไป: Sphenoparietal sinus → cavernous sinus<br>⚠️ ผิดปกติ: Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Reflux ใน CCF; ต่อกับ Trolard และ Labbé”</i>",
"o": [
[
"Superficial middle cerebral vein (SMCV)",
"ถูก"
],
[
"Superior cerebral (bridging) veins",
"Superior cerebral (bridging) veins: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Basal vein of Rosenthal"
],
[
"Vein of Labbé (inferior anastomotic)",
"Vein of Labbé (inferior anastomotic): Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct"
]
],
"ap": "<b>Superficial middle cerebral vein (SMCV)</b><br>ตำแหน่ง: ตาม Sylvian fissure<br>รับจาก: Lateral frontal/temporal cortex<br>ระบายไป: Sphenoparietal sinus → cavernous sinus<br>⚠️ ผิดปกติ: Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Vein of Trolard (superior anastomotic)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"SSS",
"ถูก — รับจาก เชื่อม SMCV"
],
[
"Basal vein of Rosenthal",
"นี่คือปลายทางของ Deep middle cerebral vein"
],
[
"Transverse sinus",
"นี่คือปลายทางของ Vein of Labbé (inferior anastomotic)"
],
[
"Sphenoparietal sinus → cavernous sinus",
"นี่คือปลายทางของ Superficial middle cerebral vein (SMCV)"
]
],
"ap": "<b>Vein of Trolard (superior anastomotic)</b><br>ตำแหน่ง: Parietal convexity<br>รับจาก: เชื่อม SMCV<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: Thrombosis/surgical sacrifice → parietal venous infarct<br>🧠 Trolard = Top (SSS)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Vein of Trolard (superior anastomotic)</b> อยู่ตำแหน่งใด?",
"o": [
[
"Parietal convexity",
"ถูก"
],
[
"ผิว temporal lobe ด้านข้าง",
"นี่คือตำแหน่งของ Vein of Labbé (inferior anastomotic)"
],
[
"Cortex ด้านบน → ข้าม subdural space",
"นี่คือตำแหน่งของ Superior cerebral (bridging) veins"
],
[
"Insula",
"นี่คือตำแหน่งของ Deep middle cerebral vein"
]
],
"ap": "<b>Vein of Trolard (superior anastomotic)</b><br>ตำแหน่ง: Parietal convexity<br>รับจาก: เชื่อม SMCV<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: Thrombosis/surgical sacrifice → parietal venous infarct<br>🧠 Trolard = Top (SSS)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Vein of Trolard (superior anastomotic)</b> รับเลือดจากอะไร?",
"o": [
[
"เชื่อม SMCV",
"ถูก — แล้วไป SSS"
],
[
"Lateral frontal/temporal cortex",
"นี่คือสิ่งที่ Superficial middle cerebral vein (SMCV) รับ"
],
[
"Insula, operculum",
"นี่คือสิ่งที่ Deep middle cerebral vein รับ"
],
[
"Cortex convexity",
"นี่คือสิ่งที่ Superior cerebral (bridging) veins รับ"
]
],
"ap": "<b>Vein of Trolard (superior anastomotic)</b><br>ตำแหน่ง: Parietal convexity<br>รับจาก: เชื่อม SMCV<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: Thrombosis/surgical sacrifice → parietal venous infarct<br>🧠 Trolard = Top (SSS)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "Vein/sinus ใด: อยู่ <i>“Parietal convexity”</i> และระบายไป <i>“SSS”</i>?",
"o": [
[
"Vein of Trolard (superior anastomotic)",
"ถูก"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Insula → Basal vein of Rosenthal"
],
[
"Superior cerebral (bridging) veins",
"Superior cerebral (bridging) veins: Cortex ด้านบน → ข้าม subdural space → SSS"
],
[
"Vein of Labbé (inferior anastomotic)",
"Vein of Labbé (inferior anastomotic): ผิว temporal lobe ด้านข้าง → Transverse sinus"
]
],
"ap": "<b>Vein of Trolard (superior anastomotic)</b><br>ตำแหน่ง: Parietal convexity<br>รับจาก: เชื่อม SMCV<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: Thrombosis/surgical sacrifice → parietal venous infarct<br>🧠 Trolard = Top (SSS)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ถ้า <b>Vein of Trolard (superior anastomotic)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Thrombosis/surgical sacrifice → parietal venous infarct",
"ถูก"
],
[
"Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct",
"นี่คือของ Vein of Labbé (inferior anastomotic)"
],
[
"ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis",
"นี่คือของ Superior cerebral (bridging) veins"
],
[
"Reflux ใน CCF; ต่อกับ Trolard และ Labbé",
"นี่คือของ Superficial middle cerebral vein (SMCV)"
]
],
"ap": "<b>Vein of Trolard (superior anastomotic)</b><br>ตำแหน่ง: Parietal convexity<br>รับจาก: เชื่อม SMCV<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: Thrombosis/surgical sacrifice → parietal venous infarct<br>🧠 Trolard = Top (SSS)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Thrombosis/surgical sacrifice → parietal venous infarct”</i>",
"o": [
[
"Vein of Trolard (superior anastomotic)",
"ถูก"
],
[
"Superficial middle cerebral vein (SMCV)",
"Superficial middle cerebral vein (SMCV): Reflux ใน CCF; ต่อกับ Trolard และ Labbé"
],
[
"Superior cerebral (bridging) veins",
"Superior cerebral (bridging) veins: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Basal vein of Rosenthal"
]
],
"ap": "<b>Vein of Trolard (superior anastomotic)</b><br>ตำแหน่ง: Parietal convexity<br>รับจาก: เชื่อม SMCV<br>ระบายไป: SSS<br>⚠️ ผิดปกติ: Thrombosis/surgical sacrifice → parietal venous infarct<br>🧠 Trolard = Top (SSS)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Vein of Labbé (inferior anastomotic)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Transverse sinus",
"ถูก — รับจาก เชื่อม SMCV"
],
[
"Basal vein of Rosenthal",
"นี่คือปลายทางของ Deep middle cerebral vein"
],
[
"Sphenoparietal sinus → cavernous sinus",
"นี่คือปลายทางของ Superficial middle cerebral vein (SMCV)"
],
[
"SSS",
"นี่คือปลายทางของ Superior cerebral (bridging) veins"
]
],
"ap": "<b>Vein of Labbé (inferior anastomotic)</b><br>ตำแหน่ง: ผิว temporal lobe ด้านข้าง<br>รับจาก: เชื่อม SMCV<br>ระบายไป: Transverse sinus<br>⚠️ ผิดปกติ: Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct<br>🧠 Labbé = Lower (transverse)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Vein of Labbé (inferior anastomotic)</b> อยู่ตำแหน่งใด?",
"o": [
[
"ผิว temporal lobe ด้านข้าง",
"ถูก"
],
[
"Cortex ด้านบน → ข้าม subdural space",
"นี่คือตำแหน่งของ Superior cerebral (bridging) veins"
],
[
"Parietal convexity",
"นี่คือตำแหน่งของ Vein of Trolard (superior anastomotic)"
],
[
"Insula",
"นี่คือตำแหน่งของ Deep middle cerebral vein"
]
],
"ap": "<b>Vein of Labbé (inferior anastomotic)</b><br>ตำแหน่ง: ผิว temporal lobe ด้านข้าง<br>รับจาก: เชื่อม SMCV<br>ระบายไป: Transverse sinus<br>⚠️ ผิดปกติ: Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct<br>🧠 Labbé = Lower (transverse)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Vein of Labbé (inferior anastomotic)</b> รับเลือดจากอะไร?",
"o": [
[
"เชื่อม SMCV",
"ถูก — แล้วไป Transverse sinus"
],
[
"Insula, operculum",
"นี่คือสิ่งที่ Deep middle cerebral vein รับ"
],
[
"Cortex convexity",
"นี่คือสิ่งที่ Superior cerebral (bridging) veins รับ"
],
[
"Lateral frontal/temporal cortex",
"นี่คือสิ่งที่ Superficial middle cerebral vein (SMCV) รับ"
]
],
"ap": "<b>Vein of Labbé (inferior anastomotic)</b><br>ตำแหน่ง: ผิว temporal lobe ด้านข้าง<br>รับจาก: เชื่อม SMCV<br>ระบายไป: Transverse sinus<br>⚠️ ผิดปกติ: Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct<br>🧠 Labbé = Lower (transverse)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "Vein/sinus ใด: อยู่ <i>“ผิว temporal lobe ด้านข้าง”</i> และระบายไป <i>“Transverse sinus”</i>?",
"o": [
[
"Vein of Labbé (inferior anastomotic)",
"ถูก"
],
[
"Vein of Trolard (superior anastomotic)",
"Vein of Trolard (superior anastomotic): Parietal convexity → SSS"
],
[
"Superior cerebral (bridging) veins",
"Superior cerebral (bridging) veins: Cortex ด้านบน → ข้าม subdural space → SSS"
],
[
"Superficial middle cerebral vein (SMCV)",
"Superficial middle cerebral vein (SMCV): ตาม Sylvian fissure → Sphenoparietal sinus → cavernous sinus"
]
],
"ap": "<b>Vein of Labbé (inferior anastomotic)</b><br>ตำแหน่ง: ผิว temporal lobe ด้านข้าง<br>รับจาก: เชื่อม SMCV<br>ระบายไป: Transverse sinus<br>⚠️ ผิดปกติ: Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct<br>🧠 Labbé = Lower (transverse)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ถ้า <b>Vein of Labbé (inferior anastomotic)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct",
"ถูก"
],
[
"Reflux ใน CCF; ต่อกับ Trolard และ Labbé",
"นี่คือของ Superficial middle cerebral vein (SMCV)"
],
[
"ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis",
"นี่คือของ Superior cerebral (bridging) veins"
],
[
"Thrombosis/surgical sacrifice → parietal venous infarct",
"นี่คือของ Vein of Trolard (superior anastomotic)"
]
],
"ap": "<b>Vein of Labbé (inferior anastomotic)</b><br>ตำแหน่ง: ผิว temporal lobe ด้านข้าง<br>รับจาก: เชื่อม SMCV<br>ระบายไป: Transverse sinus<br>⚠️ ผิดปกติ: Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct<br>🧠 Labbé = Lower (transverse)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct”</i>",
"o": [
[
"Vein of Labbé (inferior anastomotic)",
"ถูก"
],
[
"Vein of Trolard (superior anastomotic)",
"Vein of Trolard (superior anastomotic): Thrombosis/surgical sacrifice → parietal venous infarct"
],
[
"Superior cerebral (bridging) veins",
"Superior cerebral (bridging) veins: ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis"
],
[
"Deep middle cerebral vein",
"Deep middle cerebral vein: Basal vein of Rosenthal"
]
],
"ap": "<b>Vein of Labbé (inferior anastomotic)</b><br>ตำแหน่ง: ผิว temporal lobe ด้านข้าง<br>รับจาก: เชื่อม SMCV<br>ระบายไป: Transverse sinus<br>⚠️ ผิดปกติ: Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct<br>🧠 Labbé = Lower (transverse)"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Deep middle cerebral vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Basal vein of Rosenthal",
"ถูก — รับจาก Insula, operculum"
],
[
"SSS",
"นี่คือปลายทางของ Vein of Trolard (superior anastomotic)"
],
[
"Sphenoparietal sinus → cavernous sinus",
"นี่คือปลายทางของ Superficial middle cerebral vein (SMCV)"
],
[
"Transverse sinus",
"นี่คือปลายทางของ Vein of Labbé (inferior anastomotic)"
]
],
"ap": "<b>Deep middle cerebral vein</b><br>ตำแหน่ง: Insula<br>รับจาก: Insula, operculum<br>ระบายไป: Basal vein of Rosenthal"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Deep middle cerebral vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Insula",
"ถูก"
],
[
"Parietal convexity",
"นี่คือตำแหน่งของ Vein of Trolard (superior anastomotic)"
],
[
"Cortex ด้านบน → ข้าม subdural space",
"นี่คือตำแหน่งของ Superior cerebral (bridging) veins"
],
[
"ผิว temporal lobe ด้านข้าง",
"นี่คือตำแหน่งของ Vein of Labbé (inferior anastomotic)"
]
],
"ap": "<b>Deep middle cerebral vein</b><br>ตำแหน่ง: Insula<br>รับจาก: Insula, operculum<br>ระบายไป: Basal vein of Rosenthal"
},
{
"p": "n",
"t": "Cortical veins",
"q": "<b>Deep middle cerebral vein</b> รับเลือดจากอะไร?",
"o": [
[
"Insula, operculum",
"ถูก — แล้วไป Basal vein of Rosenthal"
],
[
"Cortex convexity",
"นี่คือสิ่งที่ Superior cerebral (bridging) veins รับ"
],
[
"เชื่อม SMCV",
"นี่คือสิ่งที่ Vein of Labbé (inferior anastomotic) รับ"
],
[
"Lateral frontal/temporal cortex",
"นี่คือสิ่งที่ Superficial middle cerebral vein (SMCV) รับ"
]
],
"ap": "<b>Deep middle cerebral vein</b><br>ตำแหน่ง: Insula<br>รับจาก: Insula, operculum<br>ระบายไป: Basal vein of Rosenthal"
},
{
"p": "n",
"t": "Cortical veins",
"q": "Vein/sinus ใด: อยู่ <i>“Insula”</i> และระบายไป <i>“Basal vein of Rosenthal”</i>?",
"o": [
[
"Deep middle cerebral vein",
"ถูก"
],
[
"Vein of Labbé (inferior anastomotic)",
"Vein of Labbé (inferior anastomotic): ผิว temporal lobe ด้านข้าง → Transverse sinus"
],
[
"Superficial middle cerebral vein (SMCV)",
"Superficial middle cerebral vein (SMCV): ตาม Sylvian fissure → Sphenoparietal sinus → cavernous sinus"
],
[
"Superior cerebral (bridging) veins",
"Superior cerebral (bridging) veins: Cortex ด้านบน → ข้าม subdural space → SSS"
]
],
"ap": "<b>Deep middle cerebral vein</b><br>ตำแหน่ง: Insula<br>รับจาก: Insula, operculum<br>ระบายไป: Basal vein of Rosenthal"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Septal vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Foramen of Monro → ICV",
"ถูก — รับจาก Frontal horn, septum, genu CC"
],
[
"Straight sinus (ร่วม ISS)",
"นี่คือปลายทางของ Vein of Galen (great cerebral vein)"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Internal cerebral vein (ICV)"
],
[
"ICV",
"นี่คือปลายทางของ Venous angle"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Septal vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Septum pellucidum",
"ถูก"
],
[
"รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro",
"นี่คือตำแหน่งของ Venous angle"
],
[
"คู่ บนหลังคา 3rd ventricle ใน velum interpositum",
"นี่คือตำแหน่งของ Internal cerebral vein (ICV)"
],
[
"Caudothalamic groove",
"นี่คือตำแหน่งของ Thalamostriate vein"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Septal vein</b> รับเลือดจากอะไร?",
"o": [
[
"Frontal horn, septum, genu CC",
"ถูก — แล้วไป Foramen of Monro → ICV"
],
[
"Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)",
"นี่คือสิ่งที่ Basal vein of Rosenthal รับ"
],
[
"ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง",
"นี่คือสิ่งที่ Vein of Galen (great cerebral vein) รับ"
],
[
"Caudate + thalamus",
"นี่คือสิ่งที่ Thalamostriate vein รับ"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle"
},
{
"p": "n",
"t": "Deep veins",
"q": "Vein/sinus ใด: อยู่ <i>“Septum pellucidum”</i> และระบายไป <i>“Foramen of Monro → ICV”</i>?",
"o": [
[
"Septal vein",
"ถูก"
],
[
"Vein of Galen (great cerebral vein)",
"Vein of Galen (great cerebral vein): ใต้ splenium ใน quadrigeminal cistern → Straight sinus (ร่วม ISS)"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Caudothalamic groove → Foramen of Monro → ICV"
],
[
"Venous angle",
"Venous angle: รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro → ICV"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle"
},
{
"p": "n",
"t": "Deep veins",
"q": "ถ้า <b>Septal vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Landmark สำหรับ venous angle",
"ถูก"
],
[
"Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass",
"นี่คือของ Internal cerebral vein (ICV)"
],
[
"Drain medial temporal/BG; collateral ใน deep CVT",
"นี่คือของ Basal vein of Rosenthal"
],
[
"ถูกดันเมื่อมี mass; 'false venous angle' เมื่อ TSV ต่อหลัง Monro",
"นี่คือของ Venous angle"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle"
},
{
"p": "n",
"t": "Deep veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Landmark สำหรับ venous angle”</i>",
"o": [
[
"Septal vein",
"ถูก"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Landmark ใน endoscopic third ventriculostomy"
],
[
"Vein of Galen (great cerebral vein)",
"Vein of Galen (great cerebral vein): VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
],
[
"Internal cerebral vein (ICV)",
"Internal cerebral vein (ICV): Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Thalamostriate vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Foramen of Monro → ICV",
"ถูก — รับจาก Caudate + thalamus"
],
[
"Straight sinus (ร่วม ISS)",
"นี่คือปลายทางของ Vein of Galen (great cerebral vein)"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Internal cerebral vein (ICV)"
],
[
"ICV",
"นี่คือปลายทางของ Venous angle"
]
],
"ap": "<b>Thalamostriate vein</b><br>ตำแหน่ง: Caudothalamic groove<br>รับจาก: Caudate + thalamus<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark ใน endoscopic third ventriculostomy"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Thalamostriate vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Caudothalamic groove",
"ถูก"
],
[
"เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern",
"นี่คือตำแหน่งของ Basal vein of Rosenthal"
],
[
"รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro",
"นี่คือตำแหน่งของ Venous angle"
],
[
"คู่ บนหลังคา 3rd ventricle ใน velum interpositum",
"นี่คือตำแหน่งของ Internal cerebral vein (ICV)"
]
],
"ap": "<b>Thalamostriate vein</b><br>ตำแหน่ง: Caudothalamic groove<br>รับจาก: Caudate + thalamus<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark ใน endoscopic third ventriculostomy"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Thalamostriate vein</b> รับเลือดจากอะไร?",
"o": [
[
"Caudate + thalamus",
"ถูก — แล้วไป Foramen of Monro → ICV"
],
[
"Frontal horn, septum, genu CC",
"นี่คือสิ่งที่ Septal vein รับ"
],
[
"Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)",
"นี่คือสิ่งที่ Basal vein of Rosenthal รับ"
],
[
"Septal + thalamostriate (+ choroidal)",
"นี่คือสิ่งที่ Internal cerebral vein (ICV) รับ"
]
],
"ap": "<b>Thalamostriate vein</b><br>ตำแหน่ง: Caudothalamic groove<br>รับจาก: Caudate + thalamus<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark ใน endoscopic third ventriculostomy"
},
{
"p": "n",
"t": "Deep veins",
"q": "Vein/sinus ใด: อยู่ <i>“Caudothalamic groove”</i> และระบายไป <i>“Foramen of Monro → ICV”</i>?",
"o": [
[
"Thalamostriate vein",
"ถูก"
],
[
"Internal cerebral vein (ICV)",
"Internal cerebral vein (ICV): คู่ บนหลังคา 3rd ventricle ใน velum interpositum → Vein of Galen"
],
[
"Vein of Galen (great cerebral vein)",
"Vein of Galen (great cerebral vein): ใต้ splenium ใน quadrigeminal cistern → Straight sinus (ร่วม ISS)"
],
[
"Basal vein of Rosenthal",
"Basal vein of Rosenthal: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern → Vein of Galen"
]
],
"ap": "<b>Thalamostriate vein</b><br>ตำแหน่ง: Caudothalamic groove<br>รับจาก: Caudate + thalamus<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark ใน endoscopic third ventriculostomy"
},
{
"p": "n",
"t": "Deep veins",
"q": "ถ้า <b>Thalamostriate vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Landmark ใน endoscopic third ventriculostomy",
"ถูก"
],
[
"Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass",
"นี่คือของ Internal cerebral vein (ICV)"
],
[
"VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania",
"นี่คือของ Vein of Galen (great cerebral vein)"
],
[
"Landmark สำหรับ venous angle",
"นี่คือของ Septal vein"
]
],
"ap": "<b>Thalamostriate vein</b><br>ตำแหน่ง: Caudothalamic groove<br>รับจาก: Caudate + thalamus<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark ใน endoscopic third ventriculostomy"
},
{
"p": "n",
"t": "Deep veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Landmark ใน endoscopic third ventriculostomy”</i>",
"o": [
[
"Thalamostriate vein",
"ถูก"
],
[
"Basal vein of Rosenthal",
"Basal vein of Rosenthal: Drain medial temporal/BG; collateral ใน deep CVT"
],
[
"Septal vein",
"Septal vein: Landmark สำหรับ venous angle"
],
[
"Venous angle",
"Venous angle: ถูกดันเมื่อมี mass; 'false venous angle' เมื่อ TSV ต่อหลัง Monro"
]
],
"ap": "<b>Thalamostriate vein</b><br>ตำแหน่ง: Caudothalamic groove<br>รับจาก: Caudate + thalamus<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark ใน endoscopic third ventriculostomy"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Venous angle</b> ระบายเลือดไปที่ใด?",
"o": [
[
"ICV",
"ถูก — รับจาก —"
],
[
"Foramen of Monro → ICV",
"นี่คือปลายทางของ Thalamostriate vein"
],
[
"Straight sinus (ร่วม ISS)",
"นี่คือปลายทางของ Vein of Galen (great cerebral vein)"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Internal cerebral vein (ICV)"
]
],
"ap": "<b>Venous angle</b><br>ตำแหน่ง: รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro<br>รับจาก: —<br>ระบายไป: ICV<br>⚠️ ผิดปกติ: ถูกดันเมื่อมี mass; &#x27;false venous angle&#x27; เมื่อ TSV ต่อหลัง Monro"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Venous angle</b> อยู่ตำแหน่งใด?",
"o": [
[
"รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro",
"ถูก"
],
[
"คู่ บนหลังคา 3rd ventricle ใน velum interpositum",
"นี่คือตำแหน่งของ Internal cerebral vein (ICV)"
],
[
"Caudothalamic groove",
"นี่คือตำแหน่งของ Thalamostriate vein"
],
[
"ใต้ splenium ใน quadrigeminal cistern",
"นี่คือตำแหน่งของ Vein of Galen (great cerebral vein)"
]
],
"ap": "<b>Venous angle</b><br>ตำแหน่ง: รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro<br>รับจาก: —<br>ระบายไป: ICV<br>⚠️ ผิดปกติ: ถูกดันเมื่อมี mass; &#x27;false venous angle&#x27; เมื่อ TSV ต่อหลัง Monro"
},
{
"p": "n",
"t": "Deep veins",
"q": "Vein/sinus ใด: อยู่ <i>“รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro”</i> และระบายไป <i>“ICV”</i>?",
"o": [
[
"Venous angle",
"ถูก"
],
[
"Internal cerebral vein (ICV)",
"Internal cerebral vein (ICV): คู่ บนหลังคา 3rd ventricle ใน velum interpositum → Vein of Galen"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Caudothalamic groove → Foramen of Monro → ICV"
],
[
"Basal vein of Rosenthal",
"Basal vein of Rosenthal: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern → Vein of Galen"
]
],
"ap": "<b>Venous angle</b><br>ตำแหน่ง: รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro<br>รับจาก: —<br>ระบายไป: ICV<br>⚠️ ผิดปกติ: ถูกดันเมื่อมี mass; &#x27;false venous angle&#x27; เมื่อ TSV ต่อหลัง Monro"
},
{
"p": "n",
"t": "Deep veins",
"q": "ถ้า <b>Venous angle</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ถูกดันเมื่อมี mass; 'false venous angle' เมื่อ TSV ต่อหลัง Monro",
"ถูก"
],
[
"VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania",
"นี่คือของ Vein of Galen (great cerebral vein)"
],
[
"Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass",
"นี่คือของ Internal cerebral vein (ICV)"
],
[
"Landmark ใน endoscopic third ventriculostomy",
"นี่คือของ Thalamostriate vein"
]
],
"ap": "<b>Venous angle</b><br>ตำแหน่ง: รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro<br>รับจาก: —<br>ระบายไป: ICV<br>⚠️ ผิดปกติ: ถูกดันเมื่อมี mass; &#x27;false venous angle&#x27; เมื่อ TSV ต่อหลัง Monro"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Internal cerebral vein (ICV)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Vein of Galen",
"ถูก — รับจาก Septal + thalamostriate (+ choroidal)"
],
[
"ICV",
"นี่คือปลายทางของ Venous angle"
],
[
"Straight sinus (ร่วม ISS)",
"นี่คือปลายทางของ Vein of Galen (great cerebral vein)"
],
[
"Foramen of Monro → ICV",
"นี่คือปลายทางของ Septal vein"
]
],
"ap": "<b>Internal cerebral vein (ICV)</b><br>ตำแหน่ง: คู่ บนหลังคา 3rd ventricle ใน velum interpositum<br>รับจาก: Septal + thalamostriate (+ choroidal)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Internal cerebral vein (ICV)</b> อยู่ตำแหน่งใด?",
"o": [
[
"คู่ บนหลังคา 3rd ventricle ใน velum interpositum",
"ถูก"
],
[
"เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern",
"นี่คือตำแหน่งของ Basal vein of Rosenthal"
],
[
"Septum pellucidum",
"นี่คือตำแหน่งของ Septal vein"
],
[
"Caudothalamic groove",
"นี่คือตำแหน่งของ Thalamostriate vein"
]
],
"ap": "<b>Internal cerebral vein (ICV)</b><br>ตำแหน่ง: คู่ บนหลังคา 3rd ventricle ใน velum interpositum<br>รับจาก: Septal + thalamostriate (+ choroidal)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Internal cerebral vein (ICV)</b> รับเลือดจากอะไร?",
"o": [
[
"Septal + thalamostriate (+ choroidal)",
"ถูก — แล้วไป Vein of Galen"
],
[
"Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)",
"นี่คือสิ่งที่ Basal vein of Rosenthal รับ"
],
[
"Caudate + thalamus",
"นี่คือสิ่งที่ Thalamostriate vein รับ"
],
[
"ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง",
"นี่คือสิ่งที่ Vein of Galen (great cerebral vein) รับ"
]
],
"ap": "<b>Internal cerebral vein (ICV)</b><br>ตำแหน่ง: คู่ บนหลังคา 3rd ventricle ใน velum interpositum<br>รับจาก: Septal + thalamostriate (+ choroidal)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
},
{
"p": "n",
"t": "Deep veins",
"q": "Vein/sinus ใด: อยู่ <i>“คู่ บนหลังคา 3rd ventricle ใน velum interpositum”</i> และระบายไป <i>“Vein of Galen”</i>?",
"o": [
[
"Internal cerebral vein (ICV)",
"ถูก"
],
[
"Vein of Galen (great cerebral vein)",
"Vein of Galen (great cerebral vein): ใต้ splenium ใน quadrigeminal cistern → Straight sinus (ร่วม ISS)"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Caudothalamic groove → Foramen of Monro → ICV"
],
[
"Septal vein",
"Septal vein: Septum pellucidum → Foramen of Monro → ICV"
]
],
"ap": "<b>Internal cerebral vein (ICV)</b><br>ตำแหน่ง: คู่ บนหลังคา 3rd ventricle ใน velum interpositum<br>รับจาก: Septal + thalamostriate (+ choroidal)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
},
{
"p": "n",
"t": "Deep veins",
"q": "ถ้า <b>Internal cerebral vein (ICV)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass",
"ถูก"
],
[
"Landmark ใน endoscopic third ventriculostomy",
"นี่คือของ Thalamostriate vein"
],
[
"Landmark สำหรับ venous angle",
"นี่คือของ Septal vein"
],
[
"Drain medial temporal/BG; collateral ใน deep CVT",
"นี่คือของ Basal vein of Rosenthal"
]
],
"ap": "<b>Internal cerebral vein (ICV)</b><br>ตำแหน่ง: คู่ บนหลังคา 3rd ventricle ใน velum interpositum<br>รับจาก: Septal + thalamostriate (+ choroidal)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
},
{
"p": "n",
"t": "Deep veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass”</i>",
"o": [
[
"Internal cerebral vein (ICV)",
"ถูก"
],
[
"Septal vein",
"Septal vein: Landmark สำหรับ venous angle"
],
[
"Venous angle",
"Venous angle: ถูกดันเมื่อมี mass; 'false venous angle' เมื่อ TSV ต่อหลัง Monro"
],
[
"Vein of Galen (great cerebral vein)",
"Vein of Galen (great cerebral vein): VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
]
],
"ap": "<b>Internal cerebral vein (ICV)</b><br>ตำแหน่ง: คู่ บนหลังคา 3rd ventricle ใน velum interpositum<br>รับจาก: Septal + thalamostriate (+ choroidal)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Basal vein of Rosenthal</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Vein of Galen",
"ถูก — รับจาก Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)"
],
[
"ICV",
"นี่คือปลายทางของ Venous angle"
],
[
"Foramen of Monro → ICV",
"นี่คือปลายทางของ Thalamostriate vein"
],
[
"Straight sinus (ร่วม ISS)",
"นี่คือปลายทางของ Vein of Galen (great cerebral vein)"
]
],
"ap": "<b>Basal vein of Rosenthal</b><br>ตำแหน่ง: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern<br>รับจาก: Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Drain medial temporal/BG; collateral ใน deep CVT"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Basal vein of Rosenthal</b> อยู่ตำแหน่งใด?",
"o": [
[
"เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern",
"ถูก"
],
[
"Septum pellucidum",
"นี่คือตำแหน่งของ Septal vein"
],
[
"คู่ บนหลังคา 3rd ventricle ใน velum interpositum",
"นี่คือตำแหน่งของ Internal cerebral vein (ICV)"
],
[
"ใต้ splenium ใน quadrigeminal cistern",
"นี่คือตำแหน่งของ Vein of Galen (great cerebral vein)"
]
],
"ap": "<b>Basal vein of Rosenthal</b><br>ตำแหน่ง: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern<br>รับจาก: Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Drain medial temporal/BG; collateral ใน deep CVT"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Basal vein of Rosenthal</b> รับเลือดจากอะไร?",
"o": [
[
"Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)",
"ถูก — แล้วไป Vein of Galen"
],
[
"ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง",
"นี่คือสิ่งที่ Vein of Galen (great cerebral vein) รับ"
],
[
"Caudate + thalamus",
"นี่คือสิ่งที่ Thalamostriate vein รับ"
],
[
"Frontal horn, septum, genu CC",
"นี่คือสิ่งที่ Septal vein รับ"
]
],
"ap": "<b>Basal vein of Rosenthal</b><br>ตำแหน่ง: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern<br>รับจาก: Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Drain medial temporal/BG; collateral ใน deep CVT"
},
{
"p": "n",
"t": "Deep veins",
"q": "Vein/sinus ใด: อยู่ <i>“เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern”</i> และระบายไป <i>“Vein of Galen”</i>?",
"o": [
[
"Basal vein of Rosenthal",
"ถูก"
],
[
"Venous angle",
"Venous angle: รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro → ICV"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Caudothalamic groove → Foramen of Monro → ICV"
],
[
"Septal vein",
"Septal vein: Septum pellucidum → Foramen of Monro → ICV"
]
],
"ap": "<b>Basal vein of Rosenthal</b><br>ตำแหน่ง: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern<br>รับจาก: Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Drain medial temporal/BG; collateral ใน deep CVT"
},
{
"p": "n",
"t": "Deep veins",
"q": "ถ้า <b>Basal vein of Rosenthal</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Drain medial temporal/BG; collateral ใน deep CVT",
"ถูก"
],
[
"Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass",
"นี่คือของ Internal cerebral vein (ICV)"
],
[
"Landmark สำหรับ venous angle",
"นี่คือของ Septal vein"
],
[
"ถูกดันเมื่อมี mass; 'false venous angle' เมื่อ TSV ต่อหลัง Monro",
"นี่คือของ Venous angle"
]
],
"ap": "<b>Basal vein of Rosenthal</b><br>ตำแหน่ง: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern<br>รับจาก: Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Drain medial temporal/BG; collateral ใน deep CVT"
},
{
"p": "n",
"t": "Deep veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Drain medial temporal/BG; collateral ใน deep CVT”</i>",
"o": [
[
"Basal vein of Rosenthal",
"ถูก"
],
[
"Septal vein",
"Septal vein: Landmark สำหรับ venous angle"
],
[
"Vein of Galen (great cerebral vein)",
"Vein of Galen (great cerebral vein): VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Landmark ใน endoscopic third ventriculostomy"
]
],
"ap": "<b>Basal vein of Rosenthal</b><br>ตำแหน่ง: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern<br>รับจาก: Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Drain medial temporal/BG; collateral ใน deep CVT"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Vein of Galen (great cerebral vein)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Straight sinus (ร่วม ISS)",
"ถูก — รับจาก ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง"
],
[
"Foramen of Monro → ICV",
"นี่คือปลายทางของ Septal vein"
],
[
"ICV",
"นี่คือปลายทางของ Venous angle"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Basal vein of Rosenthal"
]
],
"ap": "<b>Vein of Galen (great cerebral vein)</b><br>ตำแหน่ง: ใต้ splenium ใน quadrigeminal cistern<br>รับจาก: ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง<br>ระบายไป: Straight sinus (ร่วม ISS)<br>⚠️ ผิดปกติ: VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Vein of Galen (great cerebral vein)</b> อยู่ตำแหน่งใด?",
"o": [
[
"ใต้ splenium ใน quadrigeminal cistern",
"ถูก"
],
[
"รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro",
"นี่คือตำแหน่งของ Venous angle"
],
[
"Caudothalamic groove",
"นี่คือตำแหน่งของ Thalamostriate vein"
],
[
"Septum pellucidum",
"นี่คือตำแหน่งของ Septal vein"
]
],
"ap": "<b>Vein of Galen (great cerebral vein)</b><br>ตำแหน่ง: ใต้ splenium ใน quadrigeminal cistern<br>รับจาก: ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง<br>ระบายไป: Straight sinus (ร่วม ISS)<br>⚠️ ผิดปกติ: VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
},
{
"p": "n",
"t": "Deep veins",
"q": "<b>Vein of Galen (great cerebral vein)</b> รับเลือดจากอะไร?",
"o": [
[
"ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง",
"ถูก — แล้วไป Straight sinus (ร่วม ISS)"
],
[
"Septal + thalamostriate (+ choroidal)",
"นี่คือสิ่งที่ Internal cerebral vein (ICV) รับ"
],
[
"Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)",
"นี่คือสิ่งที่ Basal vein of Rosenthal รับ"
],
[
"Caudate + thalamus",
"นี่คือสิ่งที่ Thalamostriate vein รับ"
]
],
"ap": "<b>Vein of Galen (great cerebral vein)</b><br>ตำแหน่ง: ใต้ splenium ใน quadrigeminal cistern<br>รับจาก: ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง<br>ระบายไป: Straight sinus (ร่วม ISS)<br>⚠️ ผิดปกติ: VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
},
{
"p": "n",
"t": "Deep veins",
"q": "Vein/sinus ใด: อยู่ <i>“ใต้ splenium ใน quadrigeminal cistern”</i> และระบายไป <i>“Straight sinus (ร่วม ISS)”</i>?",
"o": [
[
"Vein of Galen (great cerebral vein)",
"ถูก"
],
[
"Septal vein",
"Septal vein: Septum pellucidum → Foramen of Monro → ICV"
],
[
"Basal vein of Rosenthal",
"Basal vein of Rosenthal: เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern → Vein of Galen"
],
[
"Internal cerebral vein (ICV)",
"Internal cerebral vein (ICV): คู่ บนหลังคา 3rd ventricle ใน velum interpositum → Vein of Galen"
]
],
"ap": "<b>Vein of Galen (great cerebral vein)</b><br>ตำแหน่ง: ใต้ splenium ใน quadrigeminal cistern<br>รับจาก: ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง<br>ระบายไป: Straight sinus (ร่วม ISS)<br>⚠️ ผิดปกติ: VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
},
{
"p": "n",
"t": "Deep veins",
"q": "ถ้า <b>Vein of Galen (great cerebral vein)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania",
"ถูก"
],
[
"Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass",
"นี่คือของ Internal cerebral vein (ICV)"
],
[
"Landmark สำหรับ venous angle",
"นี่คือของ Septal vein"
],
[
"Drain medial temporal/BG; collateral ใน deep CVT",
"นี่คือของ Basal vein of Rosenthal"
]
],
"ap": "<b>Vein of Galen (great cerebral vein)</b><br>ตำแหน่ง: ใต้ splenium ใน quadrigeminal cistern<br>รับจาก: ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง<br>ระบายไป: Straight sinus (ร่วม ISS)<br>⚠️ ผิดปกติ: VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
},
{
"p": "n",
"t": "Deep veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania”</i>",
"o": [
[
"Vein of Galen (great cerebral vein)",
"ถูก"
],
[
"Venous angle",
"Venous angle: ถูกดันเมื่อมี mass; 'false venous angle' เมื่อ TSV ต่อหลัง Monro"
],
[
"Thalamostriate vein",
"Thalamostriate vein: Landmark ใน endoscopic third ventriculostomy"
],
[
"Septal vein",
"Septal vein: Landmark สำหรับ venous angle"
]
],
"ap": "<b>Vein of Galen (great cerebral vein)</b><br>ตำแหน่ง: ใต้ splenium ใน quadrigeminal cistern<br>รับจาก: ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง<br>ระบายไป: Straight sinus (ร่วม ISS)<br>⚠️ ผิดปกติ: VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Petrosal vein (Dandy&#x27;s vein)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Superior petrosal sinus",
"ถูก — รับจาก Cerebellar hemisphere, pons, middle cerebellar peduncle"
],
[
"Vein of Galen / straight sinus",
"นี่คือปลายทางของ Superior vermian vein"
],
[
"Straight sinus / confluence / transverse",
"นี่คือปลายทางของ Inferior vermian vein"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Precentral cerebellar vein"
]
],
"ap": "<b>Petrosal vein (Dandy&#x27;s vein)</b><br>ตำแหน่ง: CPA หน้า cerebellum/pons<br>รับจาก: Cerebellar hemisphere, pons, middle cerebellar peduncle<br>ระบายไป: Superior petrosal sinus<br>⚠️ ผิดปกติ: Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Petrosal vein (Dandy&#x27;s vein)</b> อยู่ตำแหน่งใด?",
"o": [
[
"CPA หน้า cerebellum/pons",
"ถูก"
],
[
"ผิวล่าง vermis",
"นี่คือตำแหน่งของ Inferior vermian vein"
],
[
"ผิวบน vermis",
"นี่คือตำแหน่งของ Superior vermian vein"
],
[
"หน้า culmen ระหว่าง lingula กับ central lobule",
"นี่คือตำแหน่งของ Precentral cerebellar vein"
]
],
"ap": "<b>Petrosal vein (Dandy&#x27;s vein)</b><br>ตำแหน่ง: CPA หน้า cerebellum/pons<br>รับจาก: Cerebellar hemisphere, pons, middle cerebellar peduncle<br>ระบายไป: Superior petrosal sinus<br>⚠️ ผิดปกติ: Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Petrosal vein (Dandy&#x27;s vein)</b> รับเลือดจากอะไร?",
"o": [
[
"Cerebellar hemisphere, pons, middle cerebellar peduncle",
"ถูก — แล้วไป Superior petrosal sinus"
],
[
"Superior vermis, anterior cerebellum",
"นี่คือสิ่งที่ Precentral cerebellar vein รับ"
],
[
"Inferior vermis, tonsil",
"นี่คือสิ่งที่ Inferior vermian vein รับ"
],
[
"Superior vermis",
"นี่คือสิ่งที่ Superior vermian vein รับ"
]
],
"ap": "<b>Petrosal vein (Dandy&#x27;s vein)</b><br>ตำแหน่ง: CPA หน้า cerebellum/pons<br>รับจาก: Cerebellar hemisphere, pons, middle cerebellar peduncle<br>ระบายไป: Superior petrosal sinus<br>⚠️ ผิดปกติ: Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "ถ้า <b>Petrosal vein (Dandy&#x27;s vein)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA",
"ถูก"
],
[
"Landmark tonsillar herniation",
"นี่คือของ Inferior vermian vein"
],
[
"Landmark: ถูกดันโดย vermian vs brainstem mass",
"นี่คือของ Precentral cerebellar vein"
],
[
"ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis",
"นี่คือของ Superior cerebral (bridging) veins"
]
],
"ap": "<b>Petrosal vein (Dandy&#x27;s vein)</b><br>ตำแหน่ง: CPA หน้า cerebellum/pons<br>รับจาก: Cerebellar hemisphere, pons, middle cerebellar peduncle<br>ระบายไป: Superior petrosal sinus<br>⚠️ ผิดปกติ: Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA”</i>",
"o": [
[
"Petrosal vein (Dandy's vein)",
"ถูก"
],
[
"Precentral cerebellar vein",
"Precentral cerebellar vein: Landmark: ถูกดันโดย vermian vs brainstem mass"
],
[
"Superior vermian vein",
"Superior vermian vein: Vein of Galen / straight sinus"
],
[
"Inferior vermian vein",
"Inferior vermian vein: Landmark tonsillar herniation"
]
],
"ap": "<b>Petrosal vein (Dandy&#x27;s vein)</b><br>ตำแหน่ง: CPA หน้า cerebellum/pons<br>รับจาก: Cerebellar hemisphere, pons, middle cerebellar peduncle<br>ระบายไป: Superior petrosal sinus<br>⚠️ ผิดปกติ: Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Precentral cerebellar vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Vein of Galen",
"ถูก — รับจาก Superior vermis, anterior cerebellum"
],
[
"Straight sinus / confluence / transverse",
"นี่คือปลายทางของ Inferior vermian vein"
],
[
"Superior petrosal sinus",
"นี่คือปลายทางของ Petrosal vein (Dandy's vein)"
],
[
"Vein of Galen / straight sinus",
"นี่คือปลายทางของ Superior vermian vein"
]
],
"ap": "<b>Precentral cerebellar vein</b><br>ตำแหน่ง: หน้า culmen ระหว่าง lingula กับ central lobule<br>รับจาก: Superior vermis, anterior cerebellum<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Landmark: ถูกดันโดย vermian vs brainstem mass"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Precentral cerebellar vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"หน้า culmen ระหว่าง lingula กับ central lobule",
"ถูก"
],
[
"CPA หน้า cerebellum/pons",
"นี่คือตำแหน่งของ Petrosal vein (Dandy's vein)"
],
[
"ผิวบน vermis",
"นี่คือตำแหน่งของ Superior vermian vein"
],
[
"ผิวล่าง vermis",
"นี่คือตำแหน่งของ Inferior vermian vein"
]
],
"ap": "<b>Precentral cerebellar vein</b><br>ตำแหน่ง: หน้า culmen ระหว่าง lingula กับ central lobule<br>รับจาก: Superior vermis, anterior cerebellum<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Landmark: ถูกดันโดย vermian vs brainstem mass"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Precentral cerebellar vein</b> รับเลือดจากอะไร?",
"o": [
[
"Superior vermis, anterior cerebellum",
"ถูก — แล้วไป Vein of Galen"
],
[
"Cerebellar hemisphere, pons, middle cerebellar peduncle",
"นี่คือสิ่งที่ Petrosal vein (Dandy's vein) รับ"
],
[
"Inferior vermis, tonsil",
"นี่คือสิ่งที่ Inferior vermian vein รับ"
],
[
"Superior vermis",
"นี่คือสิ่งที่ Superior vermian vein รับ"
]
],
"ap": "<b>Precentral cerebellar vein</b><br>ตำแหน่ง: หน้า culmen ระหว่าง lingula กับ central lobule<br>รับจาก: Superior vermis, anterior cerebellum<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Landmark: ถูกดันโดย vermian vs brainstem mass"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "Vein/sinus ใด: อยู่ <i>“หน้า culmen ระหว่าง lingula กับ central lobule”</i> และระบายไป <i>“Vein of Galen”</i>?",
"o": [
[
"Precentral cerebellar vein",
"ถูก"
],
[
"Petrosal vein (Dandy's vein)",
"Petrosal vein (Dandy's vein): CPA หน้า cerebellum/pons → Superior petrosal sinus"
],
[
"Inferior vermian vein",
"Inferior vermian vein: ผิวล่าง vermis → Straight sinus / confluence / transverse"
],
[
"Superior vermian vein",
"Superior vermian vein: ผิวบน vermis → Vein of Galen / straight sinus"
]
],
"ap": "<b>Precentral cerebellar vein</b><br>ตำแหน่ง: หน้า culmen ระหว่าง lingula กับ central lobule<br>รับจาก: Superior vermis, anterior cerebellum<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Landmark: ถูกดันโดย vermian vs brainstem mass"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "ถ้า <b>Precentral cerebellar vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Landmark: ถูกดันโดย vermian vs brainstem mass",
"ถูก"
],
[
"Landmark tonsillar herniation",
"นี่คือของ Inferior vermian vein"
],
[
"Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA",
"นี่คือของ Petrosal vein (Dandy's vein)"
],
[
"SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF",
"นี่คือของ Superior ophthalmic vein (SOV)"
]
],
"ap": "<b>Precentral cerebellar vein</b><br>ตำแหน่ง: หน้า culmen ระหว่าง lingula กับ central lobule<br>รับจาก: Superior vermis, anterior cerebellum<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Landmark: ถูกดันโดย vermian vs brainstem mass"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Landmark: ถูกดันโดย vermian vs brainstem mass”</i>",
"o": [
[
"Precentral cerebellar vein",
"ถูก"
],
[
"Superior vermian vein",
"Superior vermian vein: Vein of Galen / straight sinus"
],
[
"Petrosal vein (Dandy's vein)",
"Petrosal vein (Dandy's vein): Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
],
[
"Inferior vermian vein",
"Inferior vermian vein: Landmark tonsillar herniation"
]
],
"ap": "<b>Precentral cerebellar vein</b><br>ตำแหน่ง: หน้า culmen ระหว่าง lingula กับ central lobule<br>รับจาก: Superior vermis, anterior cerebellum<br>ระบายไป: Vein of Galen<br>⚠️ ผิดปกติ: Landmark: ถูกดันโดย vermian vs brainstem mass"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Superior vermian vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Vein of Galen / straight sinus",
"ถูก — รับจาก Superior vermis"
],
[
"Superior petrosal sinus",
"นี่คือปลายทางของ Petrosal vein (Dandy's vein)"
],
[
"Straight sinus / confluence / transverse",
"นี่คือปลายทางของ Inferior vermian vein"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Precentral cerebellar vein"
]
],
"ap": "<b>Superior vermian vein</b><br>ตำแหน่ง: ผิวบน vermis<br>รับจาก: Superior vermis<br>ระบายไป: Vein of Galen / straight sinus"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Superior vermian vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"ผิวบน vermis",
"ถูก"
],
[
"CPA หน้า cerebellum/pons",
"นี่คือตำแหน่งของ Petrosal vein (Dandy's vein)"
],
[
"หน้า culmen ระหว่าง lingula กับ central lobule",
"นี่คือตำแหน่งของ Precentral cerebellar vein"
],
[
"ผิวล่าง vermis",
"นี่คือตำแหน่งของ Inferior vermian vein"
]
],
"ap": "<b>Superior vermian vein</b><br>ตำแหน่ง: ผิวบน vermis<br>รับจาก: Superior vermis<br>ระบายไป: Vein of Galen / straight sinus"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Superior vermian vein</b> รับเลือดจากอะไร?",
"o": [
[
"Superior vermis",
"ถูก — แล้วไป Vein of Galen / straight sinus"
],
[
"Superior vermis, anterior cerebellum",
"นี่คือสิ่งที่ Precentral cerebellar vein รับ"
],
[
"Inferior vermis, tonsil",
"นี่คือสิ่งที่ Inferior vermian vein รับ"
],
[
"Cerebellar hemisphere, pons, middle cerebellar peduncle",
"นี่คือสิ่งที่ Petrosal vein (Dandy's vein) รับ"
]
],
"ap": "<b>Superior vermian vein</b><br>ตำแหน่ง: ผิวบน vermis<br>รับจาก: Superior vermis<br>ระบายไป: Vein of Galen / straight sinus"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "Vein/sinus ใด: อยู่ <i>“ผิวบน vermis”</i> และระบายไป <i>“Vein of Galen / straight sinus”</i>?",
"o": [
[
"Superior vermian vein",
"ถูก"
],
[
"Precentral cerebellar vein",
"Precentral cerebellar vein: หน้า culmen ระหว่าง lingula กับ central lobule → Vein of Galen"
],
[
"Inferior vermian vein",
"Inferior vermian vein: ผิวล่าง vermis → Straight sinus / confluence / transverse"
],
[
"Petrosal vein (Dandy's vein)",
"Petrosal vein (Dandy's vein): CPA หน้า cerebellum/pons → Superior petrosal sinus"
]
],
"ap": "<b>Superior vermian vein</b><br>ตำแหน่ง: ผิวบน vermis<br>รับจาก: Superior vermis<br>ระบายไป: Vein of Galen / straight sinus"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Inferior vermian vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Straight sinus / confluence / transverse",
"ถูก — รับจาก Inferior vermis, tonsil"
],
[
"Vein of Galen / straight sinus",
"นี่คือปลายทางของ Superior vermian vein"
],
[
"Vein of Galen",
"นี่คือปลายทางของ Precentral cerebellar vein"
],
[
"Superior petrosal sinus",
"นี่คือปลายทางของ Petrosal vein (Dandy's vein)"
]
],
"ap": "<b>Inferior vermian vein</b><br>ตำแหน่ง: ผิวล่าง vermis<br>รับจาก: Inferior vermis, tonsil<br>ระบายไป: Straight sinus / confluence / transverse<br>⚠️ ผิดปกติ: Landmark tonsillar herniation"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Inferior vermian vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"ผิวล่าง vermis",
"ถูก"
],
[
"CPA หน้า cerebellum/pons",
"นี่คือตำแหน่งของ Petrosal vein (Dandy's vein)"
],
[
"ผิวบน vermis",
"นี่คือตำแหน่งของ Superior vermian vein"
],
[
"หน้า culmen ระหว่าง lingula กับ central lobule",
"นี่คือตำแหน่งของ Precentral cerebellar vein"
]
],
"ap": "<b>Inferior vermian vein</b><br>ตำแหน่ง: ผิวล่าง vermis<br>รับจาก: Inferior vermis, tonsil<br>ระบายไป: Straight sinus / confluence / transverse<br>⚠️ ผิดปกติ: Landmark tonsillar herniation"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "<b>Inferior vermian vein</b> รับเลือดจากอะไร?",
"o": [
[
"Inferior vermis, tonsil",
"ถูก — แล้วไป Straight sinus / confluence / transverse"
],
[
"Cerebellar hemisphere, pons, middle cerebellar peduncle",
"นี่คือสิ่งที่ Petrosal vein (Dandy's vein) รับ"
],
[
"Superior vermis",
"นี่คือสิ่งที่ Superior vermian vein รับ"
],
[
"Superior vermis, anterior cerebellum",
"นี่คือสิ่งที่ Precentral cerebellar vein รับ"
]
],
"ap": "<b>Inferior vermian vein</b><br>ตำแหน่ง: ผิวล่าง vermis<br>รับจาก: Inferior vermis, tonsil<br>ระบายไป: Straight sinus / confluence / transverse<br>⚠️ ผิดปกติ: Landmark tonsillar herniation"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "Vein/sinus ใด: อยู่ <i>“ผิวล่าง vermis”</i> และระบายไป <i>“Straight sinus / confluence / transverse”</i>?",
"o": [
[
"Inferior vermian vein",
"ถูก"
],
[
"Precentral cerebellar vein",
"Precentral cerebellar vein: หน้า culmen ระหว่าง lingula กับ central lobule → Vein of Galen"
],
[
"Petrosal vein (Dandy's vein)",
"Petrosal vein (Dandy's vein): CPA หน้า cerebellum/pons → Superior petrosal sinus"
],
[
"Superior vermian vein",
"Superior vermian vein: ผิวบน vermis → Vein of Galen / straight sinus"
]
],
"ap": "<b>Inferior vermian vein</b><br>ตำแหน่ง: ผิวล่าง vermis<br>รับจาก: Inferior vermis, tonsil<br>ระบายไป: Straight sinus / confluence / transverse<br>⚠️ ผิดปกติ: Landmark tonsillar herniation"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "ถ้า <b>Inferior vermian vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Landmark tonsillar herniation",
"ถูก"
],
[
"Landmark: ถูกดันโดย vermian vs brainstem mass",
"นี่คือของ Precentral cerebellar vein"
],
[
"Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA",
"นี่คือของ Petrosal vein (Dandy's vein)"
],
[
"SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF",
"นี่คือของ Superior ophthalmic vein (SOV)"
]
],
"ap": "<b>Inferior vermian vein</b><br>ตำแหน่ง: ผิวล่าง vermis<br>รับจาก: Inferior vermis, tonsil<br>ระบายไป: Straight sinus / confluence / transverse<br>⚠️ ผิดปกติ: Landmark tonsillar herniation"
},
{
"p": "n",
"t": "Posterior fossa veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Landmark tonsillar herniation”</i>",
"o": [
[
"Inferior vermian vein",
"ถูก"
],
[
"Precentral cerebellar vein",
"Precentral cerebellar vein: Landmark: ถูกดันโดย vermian vs brainstem mass"
],
[
"Superior vermian vein",
"Superior vermian vein: Vein of Galen / straight sinus"
],
[
"Petrosal vein (Dandy's vein)",
"Petrosal vein (Dandy's vein): Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA"
]
],
"ap": "<b>Inferior vermian vein</b><br>ตำแหน่ง: ผิวล่าง vermis<br>รับจาก: Inferior vermis, tonsil<br>ระบายไป: Straight sinus / confluence / transverse<br>⚠️ ผิดปกติ: Landmark tonsillar herniation"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Mastoid emissary vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Sigmoid sinus",
"ถูก — รับจาก Occipital/posterior auricular veins (scalp)"
],
[
"Pterygoid plexus (IOF) + cavernous sinus",
"นี่คือปลายทางของ Inferior ophthalmic vein"
],
[
"SSS",
"นี่คือปลายทางของ Parietal emissary vein"
],
[
"Maxillary vein → retromandibular",
"นี่คือปลายทางของ Pterygoid venous plexus"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Mastoid emissary vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Mastoid foramen",
"ถูก"
],
[
"ใน diploë ของกะโหลก",
"นี่คือตำแหน่งของ Diploic veins"
],
[
"Parietal foramen",
"นี่คือตำแหน่งของ Parietal emissary vein"
],
[
"Sphenoidal emissary foramen (medial ต่อ ovale)",
"นี่คือตำแหน่งของ Emissary vein of foramen of Vesalius"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Mastoid emissary vein</b> รับเลือดจากอะไร?",
"o": [
[
"Occipital/posterior auricular veins (scalp)",
"ถูก — แล้วไป Sigmoid sinus"
],
[
"Scalp/meninges/bone",
"นี่คือสิ่งที่ Diploic veins รับ"
],
[
"Supratrochlear + supraorbital veins",
"นี่คือสิ่งที่ Angular vein รับ"
],
[
"Deep face, IOV, deep facial vein",
"นี่คือสิ่งที่ Pterygoid venous plexus รับ"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Mastoid foramen”</i> และระบายไป <i>“Sigmoid sinus”</i>?",
"o": [
[
"Mastoid emissary vein",
"ถูก"
],
[
"Facial vein",
"Facial vein: ใบหน้า (ต่อจาก angular vein) หลัง facial a. → Common facial vein → IJV"
],
[
"Superior ophthalmic vein (SOV)",
"Superior ophthalmic vein (SOV): Orbit บน (ผ่าน SOF) → Cavernous sinus"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Orbit floor → Pterygoid plexus (IOF) + cavernous sinus"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Mastoid emissary vein</b> ผ่านรูใด?",
"o": [
[
"Mastoid foramen",
"ถูก"
],
[
"Inferior orbital fissure",
"นี่คือรูของ Inferior ophthalmic vein"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
],
[
"Foramen of Vesalius",
"นี่คือรูของ Emissary vein of foramen of Vesalius"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Mastoid emissary vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach",
"ถูก"
],
[
"Enlarged ใน CCF/orbital varix",
"นี่คือของ Inferior ophthalmic vein"
],
[
"Danger triangle: infection → angular–SOV → cavernous sinus thrombosis",
"นี่คือของ Facial vein"
],
[
"ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า",
"นี่คือของ Pterygoid venous plexus"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach”</i>",
"o": [
[
"Mastoid emissary vein",
"ถูก"
],
[
"Superior ophthalmic vein (SOV)",
"Superior ophthalmic vein (SOV): SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
],
[
"Pterygoid venous plexus",
"Pterygoid venous plexus: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
],
[
"Emissary vein of foramen of Vesalius",
"Emissary vein of foramen of Vesalius: ทาง infection ใบหน้า/deep face → cavernous sinus"
]
],
"ap": "<b>Mastoid emissary vein</b><br>ตำแหน่ง: Mastoid foramen<br>รับจาก: Occipital/posterior auricular veins (scalp)<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Mastoid foramen<br>⚠️ ผิดปกติ: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Parietal emissary vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"SSS",
"ถูก — รับจาก Scalp veins"
],
[
"Pterygoid plexus (IOF) + cavernous sinus",
"นี่คือปลายทางของ Inferior ophthalmic vein"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Superior ophthalmic vein (SOV)"
],
[
"Common facial vein → IJV",
"นี่คือปลายทางของ Facial vein"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Parietal emissary vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Parietal foramen",
"ถูก"
],
[
"Sphenoidal emissary foramen (medial ต่อ ovale)",
"นี่คือตำแหน่งของ Emissary vein of foramen of Vesalius"
],
[
"Posterior condylar canal",
"นี่คือตำแหน่งของ Condylar emissary vein"
],
[
"Mastoid foramen",
"นี่คือตำแหน่งของ Mastoid emissary vein"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Parietal emissary vein</b> รับเลือดจากอะไร?",
"o": [
[
"Scalp veins",
"ถูก — แล้วไป SSS"
],
[
"Suboccipital venous plexus",
"นี่คือสิ่งที่ Condylar emissary vein รับ"
],
[
"Angular/supraorbital/nasofrontal veins",
"นี่คือสิ่งที่ Superior ophthalmic vein (SOV) รับ"
],
[
"Occipital/posterior auricular veins (scalp)",
"นี่คือสิ่งที่ Mastoid emissary vein รับ"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Parietal foramen”</i> และระบายไป <i>“SSS”</i>?",
"o": [
[
"Parietal emissary vein",
"ถูก"
],
[
"Facial vein",
"Facial vein: ใบหน้า (ต่อจาก angular vein) หลัง facial a. → Common facial vein → IJV"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Orbit floor → Pterygoid plexus (IOF) + cavernous sinus"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Posterior condylar canal → Sigmoid sinus"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Parietal emissary vein</b> ผ่านรูใด?",
"o": [
[
"Parietal foramen",
"ถูก"
],
[
"Superior orbital fissure",
"นี่คือรูของ Superior ophthalmic vein (SOV)"
],
[
"Mastoid foramen",
"นี่คือรูของ Mastoid emissary vein"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Parietal emissary vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Enlarged parietal foramina (variant)",
"ถูก"
],
[
"ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach",
"นี่คือของ Mastoid emissary vein"
],
[
"Danger triangle: infection → angular–SOV → cavernous sinus thrombosis",
"นี่คือของ Facial vein"
],
[
"Collateral ใน sigmoid/IJV occlusion",
"นี่คือของ Condylar emissary vein"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Enlarged parietal foramina (variant)”</i>",
"o": [
[
"Parietal emissary vein",
"ถูก"
],
[
"Facial vein",
"Facial vein: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Collateral ใน sigmoid/IJV occlusion"
],
[
"Emissary vein of foramen of Vesalius",
"Emissary vein of foramen of Vesalius: ทาง infection ใบหน้า/deep face → cavernous sinus"
]
],
"ap": "<b>Parietal emissary vein</b><br>ตำแหน่ง: Parietal foramen<br>รับจาก: Scalp veins<br>ระบายไป: SSS<br>ผ่านรู: Parietal foramen<br>⚠️ ผิดปกติ: Enlarged parietal foramina (variant)"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Condylar emissary vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Sigmoid sinus",
"ถูก — รับจาก Suboccipital venous plexus"
],
[
"Pterygoid plexus (IOF) + cavernous sinus",
"นี่คือปลายทางของ Inferior ophthalmic vein"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Superior ophthalmic vein (SOV)"
],
[
"Maxillary vein → retromandibular",
"นี่คือปลายทางของ Pterygoid venous plexus"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Condylar emissary vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Posterior condylar canal",
"ถูก"
],
[
"Orbit floor",
"นี่คือตำแหน่งของ Inferior ophthalmic vein"
],
[
"ใบหน้า (ต่อจาก angular vein) หลัง facial a.",
"นี่คือตำแหน่งของ Facial vein"
],
[
"Mastoid foramen",
"นี่คือตำแหน่งของ Mastoid emissary vein"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Condylar emissary vein</b> รับเลือดจากอะไร?",
"o": [
[
"Suboccipital venous plexus",
"ถูก — แล้วไป Sigmoid sinus"
],
[
"Angular/supraorbital/nasofrontal veins",
"นี่คือสิ่งที่ Superior ophthalmic vein (SOV) รับ"
],
[
"Supratrochlear + supraorbital veins",
"นี่คือสิ่งที่ Angular vein รับ"
],
[
"Angular vein, labial, deep facial vein",
"นี่คือสิ่งที่ Facial vein รับ"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Posterior condylar canal”</i> และระบายไป <i>“Sigmoid sinus”</i>?",
"o": [
[
"Condylar emissary vein",
"ถูก"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Orbit floor → Pterygoid plexus (IOF) + cavernous sinus"
],
[
"Emissary vein of foramen of Vesalius",
"Emissary vein of foramen of Vesalius: Sphenoidal emissary foramen (medial ต่อ ovale) → Cavernous sinus"
],
[
"Superior ophthalmic vein (SOV)",
"Superior ophthalmic vein (SOV): Orbit บน (ผ่าน SOF) → Cavernous sinus"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Condylar emissary vein</b> ผ่านรูใด?",
"o": [
[
"Condylar canal",
"ถูก"
],
[
"Parietal foramen",
"นี่คือรูของ Parietal emissary vein"
],
[
"Foramen of Vesalius",
"นี่คือรูของ Emissary vein of foramen of Vesalius"
],
[
"Superior orbital fissure",
"นี่คือรูของ Superior ophthalmic vein (SOV)"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Condylar emissary vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Collateral ใน sigmoid/IJV occlusion",
"ถูก"
],
[
"Danger triangle: infection → angular–SOV → cavernous sinus thrombosis",
"นี่คือของ Facial vein"
],
[
"Valveless connection face ↔ cavernous sinus",
"นี่คือของ Angular vein"
],
[
"Enlarged ใน CCF/orbital varix",
"นี่คือของ Inferior ophthalmic vein"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Collateral ใน sigmoid/IJV occlusion”</i>",
"o": [
[
"Condylar emissary vein",
"ถูก"
],
[
"Pterygoid venous plexus",
"Pterygoid venous plexus: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
],
[
"Facial vein",
"Facial vein: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
],
[
"Diploic veins",
"Diploic veins: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
]
],
"ap": "<b>Condylar emissary vein</b><br>ตำแหน่ง: Posterior condylar canal<br>รับจาก: Suboccipital venous plexus<br>ระบายไป: Sigmoid sinus<br>ผ่านรู: Condylar canal<br>⚠️ ผิดปกติ: Collateral ใน sigmoid/IJV occlusion"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Emissary vein of foramen of Vesalius</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Cavernous sinus",
"ถูก — รับจาก Pterygoid plexus"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Condylar emissary vein"
],
[
"Common facial vein → IJV",
"นี่คือปลายทางของ Facial vein"
],
[
"Facial vein / SOV (สองทาง)",
"นี่คือปลายทางของ Angular vein"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Emissary vein of foramen of Vesalius</b> อยู่ตำแหน่งใด?",
"o": [
[
"Sphenoidal emissary foramen (medial ต่อ ovale)",
"ถูก"
],
[
"Infratemporal fossa รอบ lateral pterygoid",
"นี่คือตำแหน่งของ Pterygoid venous plexus"
],
[
"ใน diploë ของกะโหลก",
"นี่คือตำแหน่งของ Diploic veins"
],
[
"Mastoid foramen",
"นี่คือตำแหน่งของ Mastoid emissary vein"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Emissary vein of foramen of Vesalius</b> รับเลือดจากอะไร?",
"o": [
[
"Pterygoid plexus",
"ถูก — แล้วไป Cavernous sinus"
],
[
"Occipital/posterior auricular veins (scalp)",
"นี่คือสิ่งที่ Mastoid emissary vein รับ"
],
[
"Suboccipital venous plexus",
"นี่คือสิ่งที่ Condylar emissary vein รับ"
],
[
"Angular/supraorbital/nasofrontal veins",
"นี่คือสิ่งที่ Superior ophthalmic vein (SOV) รับ"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Sphenoidal emissary foramen (medial ต่อ ovale)”</i> และระบายไป <i>“Cavernous sinus”</i>?",
"o": [
[
"Emissary vein of foramen of Vesalius",
"ถูก"
],
[
"Parietal emissary vein",
"Parietal emissary vein: Parietal foramen → SSS"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Posterior condylar canal → Sigmoid sinus"
],
[
"Diploic veins",
"Diploic veins: ใน diploë ของกะโหลก → Dural sinuses + scalp veins"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Emissary vein of foramen of Vesalius</b> ผ่านรูใด?",
"o": [
[
"Foramen of Vesalius",
"ถูก"
],
[
"Mastoid foramen",
"นี่คือรูของ Mastoid emissary vein"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
],
[
"Superior orbital fissure",
"นี่คือรูของ Superior ophthalmic vein (SOV)"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Emissary vein of foramen of Vesalius</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ทาง infection ใบหน้า/deep face → cavernous sinus",
"ถูก"
],
[
"Valveless connection face ↔ cavernous sinus",
"นี่คือของ Angular vein"
],
[
"Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis",
"นี่คือของ Diploic veins"
],
[
"Enlarged ใน CCF/orbital varix",
"นี่คือของ Inferior ophthalmic vein"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ทาง infection ใบหน้า/deep face → cavernous sinus”</i>",
"o": [
[
"Emissary vein of foramen of Vesalius",
"ถูก"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Collateral ใน sigmoid/IJV occlusion"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Enlarged ใน CCF/orbital varix"
],
[
"Facial vein",
"Facial vein: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
]
],
"ap": "<b>Emissary vein of foramen of Vesalius</b><br>ตำแหน่ง: Sphenoidal emissary foramen (medial ต่อ ovale)<br>รับจาก: Pterygoid plexus<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Foramen of Vesalius<br>⚠️ ผิดปกติ: ทาง infection ใบหน้า/deep face → cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Diploic veins</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Dural sinuses + scalp veins",
"ถูก — รับจาก Scalp/meninges/bone"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Mastoid emissary vein"
],
[
"SSS",
"นี่คือปลายทางของ Parietal emissary vein"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Emissary vein of foramen of Vesalius"
]
],
"ap": "<b>Diploic veins</b><br>ตำแหน่ง: ใน diploë ของกะโหลก<br>รับจาก: Scalp/meninges/bone<br>ระบายไป: Dural sinuses + scalp veins<br>⚠️ ผิดปกติ: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Diploic veins</b> อยู่ตำแหน่งใด?",
"o": [
[
"ใน diploë ของกะโหลก",
"ถูก"
],
[
"Orbit floor",
"นี่คือตำแหน่งของ Inferior ophthalmic vein"
],
[
"Parietal foramen",
"นี่คือตำแหน่งของ Parietal emissary vein"
],
[
"Sphenoidal emissary foramen (medial ต่อ ovale)",
"นี่คือตำแหน่งของ Emissary vein of foramen of Vesalius"
]
],
"ap": "<b>Diploic veins</b><br>ตำแหน่ง: ใน diploë ของกะโหลก<br>รับจาก: Scalp/meninges/bone<br>ระบายไป: Dural sinuses + scalp veins<br>⚠️ ผิดปกติ: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Diploic veins</b> รับเลือดจากอะไร?",
"o": [
[
"Scalp/meninges/bone",
"ถูก — แล้วไป Dural sinuses + scalp veins"
],
[
"Deep face, IOV, deep facial vein",
"นี่คือสิ่งที่ Pterygoid venous plexus รับ"
],
[
"Orbital floor, lower eyelid, lacrimal sac",
"นี่คือสิ่งที่ Inferior ophthalmic vein รับ"
],
[
"Occipital/posterior auricular veins (scalp)",
"นี่คือสิ่งที่ Mastoid emissary vein รับ"
]
],
"ap": "<b>Diploic veins</b><br>ตำแหน่ง: ใน diploë ของกะโหลก<br>รับจาก: Scalp/meninges/bone<br>ระบายไป: Dural sinuses + scalp veins<br>⚠️ ผิดปกติ: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“ใน diploë ของกะโหลก”</i> และระบายไป <i>“Dural sinuses + scalp veins”</i>?",
"o": [
[
"Diploic veins",
"ถูก"
],
[
"Superior ophthalmic vein (SOV)",
"Superior ophthalmic vein (SOV): Orbit บน (ผ่าน SOF) → Cavernous sinus"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Orbit floor → Pterygoid plexus (IOF) + cavernous sinus"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Posterior condylar canal → Sigmoid sinus"
]
],
"ap": "<b>Diploic veins</b><br>ตำแหน่ง: ใน diploë ของกะโหลก<br>รับจาก: Scalp/meninges/bone<br>ระบายไป: Dural sinuses + scalp veins<br>⚠️ ผิดปกติ: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Diploic veins</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis",
"ถูก"
],
[
"Enlarged parietal foramina (variant)",
"นี่คือของ Parietal emissary vein"
],
[
"ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า",
"นี่คือของ Pterygoid venous plexus"
],
[
"Valveless connection face ↔ cavernous sinus",
"นี่คือของ Angular vein"
]
],
"ap": "<b>Diploic veins</b><br>ตำแหน่ง: ใน diploë ของกะโหลก<br>รับจาก: Scalp/meninges/bone<br>ระบายไป: Dural sinuses + scalp veins<br>⚠️ ผิดปกติ: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis”</i>",
"o": [
[
"Diploic veins",
"ถูก"
],
[
"Parietal emissary vein",
"Parietal emissary vein: Enlarged parietal foramina (variant)"
],
[
"Mastoid emissary vein",
"Mastoid emissary vein: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Enlarged ใน CCF/orbital varix"
]
],
"ap": "<b>Diploic veins</b><br>ตำแหน่ง: ใน diploë ของกะโหลก<br>รับจาก: Scalp/meninges/bone<br>ระบายไป: Dural sinuses + scalp veins<br>⚠️ ผิดปกติ: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Superior ophthalmic vein (SOV)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Cavernous sinus",
"ถูก — รับจาก Angular/supraorbital/nasofrontal veins"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Condylar emissary vein"
],
[
"Dural sinuses + scalp veins",
"นี่คือปลายทางของ Diploic veins"
],
[
"Maxillary vein → retromandibular",
"นี่คือปลายทางของ Pterygoid venous plexus"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Superior ophthalmic vein (SOV)</b> อยู่ตำแหน่งใด?",
"o": [
[
"Orbit บน (ผ่าน SOF)",
"ถูก"
],
[
"Parietal foramen",
"นี่คือตำแหน่งของ Parietal emissary vein"
],
[
"Orbit floor",
"นี่คือตำแหน่งของ Inferior ophthalmic vein"
],
[
"Sphenoidal emissary foramen (medial ต่อ ovale)",
"นี่คือตำแหน่งของ Emissary vein of foramen of Vesalius"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Superior ophthalmic vein (SOV)</b> รับเลือดจากอะไร?",
"o": [
[
"Angular/supraorbital/nasofrontal veins",
"ถูก — แล้วไป Cavernous sinus"
],
[
"Occipital/posterior auricular veins (scalp)",
"นี่คือสิ่งที่ Mastoid emissary vein รับ"
],
[
"Angular vein, labial, deep facial vein",
"นี่คือสิ่งที่ Facial vein รับ"
],
[
"Deep face, IOV, deep facial vein",
"นี่คือสิ่งที่ Pterygoid venous plexus รับ"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Orbit บน (ผ่าน SOF)”</i> และระบายไป <i>“Cavernous sinus”</i>?",
"o": [
[
"Superior ophthalmic vein (SOV)",
"ถูก"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Posterior condylar canal → Sigmoid sinus"
],
[
"Facial vein",
"Facial vein: ใบหน้า (ต่อจาก angular vein) หลัง facial a. → Common facial vein → IJV"
],
[
"Parietal emissary vein",
"Parietal emissary vein: Parietal foramen → SSS"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Superior ophthalmic vein (SOV)</b> ผ่านรูใด?",
"o": [
[
"Superior orbital fissure",
"ถูก"
],
[
"Mastoid foramen",
"นี่คือรูของ Mastoid emissary vein"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
],
[
"Parietal foramen",
"นี่คือรูของ Parietal emissary vein"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Superior ophthalmic vein (SOV)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF",
"ถูก"
],
[
"ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach",
"นี่คือของ Mastoid emissary vein"
],
[
"Enlarged ใน CCF/orbital varix",
"นี่คือของ Inferior ophthalmic vein"
],
[
"Collateral ใน sigmoid/IJV occlusion",
"นี่คือของ Condylar emissary vein"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF”</i>",
"o": [
[
"Superior ophthalmic vein (SOV)",
"ถูก"
],
[
"Parietal emissary vein",
"Parietal emissary vein: Enlarged parietal foramina (variant)"
],
[
"Angular vein",
"Angular vein: Valveless connection face ↔ cavernous sinus"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Collateral ใน sigmoid/IJV occlusion"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Inferior ophthalmic vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Pterygoid plexus (IOF) + cavernous sinus",
"ถูก — รับจาก Orbital floor, lower eyelid, lacrimal sac"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Superior ophthalmic vein (SOV)"
],
[
"Dural sinuses + scalp veins",
"นี่คือปลายทางของ Diploic veins"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Mastoid emissary vein"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Inferior ophthalmic vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Orbit floor",
"ถูก"
],
[
"ใน diploë ของกะโหลก",
"นี่คือตำแหน่งของ Diploic veins"
],
[
"Mastoid foramen",
"นี่คือตำแหน่งของ Mastoid emissary vein"
],
[
"Posterior condylar canal",
"นี่คือตำแหน่งของ Condylar emissary vein"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Inferior ophthalmic vein</b> รับเลือดจากอะไร?",
"o": [
[
"Orbital floor, lower eyelid, lacrimal sac",
"ถูก — แล้วไป Pterygoid plexus (IOF) + cavernous sinus"
],
[
"Pterygoid plexus",
"นี่คือสิ่งที่ Emissary vein of foramen of Vesalius รับ"
],
[
"Scalp/meninges/bone",
"นี่คือสิ่งที่ Diploic veins รับ"
],
[
"Supratrochlear + supraorbital veins",
"นี่คือสิ่งที่ Angular vein รับ"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Orbit floor”</i> และระบายไป <i>“Pterygoid plexus (IOF) + cavernous sinus”</i>?",
"o": [
[
"Inferior ophthalmic vein",
"ถูก"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Posterior condylar canal → Sigmoid sinus"
],
[
"Mastoid emissary vein",
"Mastoid emissary vein: Mastoid foramen → Sigmoid sinus"
],
[
"Pterygoid venous plexus",
"Pterygoid venous plexus: Infratemporal fossa รอบ lateral pterygoid → Maxillary vein → retromandibular"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Inferior ophthalmic vein</b> ผ่านรูใด?",
"o": [
[
"Inferior orbital fissure",
"ถูก"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
],
[
"Parietal foramen",
"นี่คือรูของ Parietal emissary vein"
],
[
"Mastoid foramen",
"นี่คือรูของ Mastoid emissary vein"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Inferior ophthalmic vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Enlarged ใน CCF/orbital varix",
"ถูก"
],
[
"Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis",
"นี่คือของ Diploic veins"
],
[
"ทาง infection ใบหน้า/deep face → cavernous sinus",
"นี่คือของ Emissary vein of foramen of Vesalius"
],
[
"ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach",
"นี่คือของ Mastoid emissary vein"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Enlarged ใน CCF/orbital varix”</i>",
"o": [
[
"Inferior ophthalmic vein",
"ถูก"
],
[
"Mastoid emissary vein",
"Mastoid emissary vein: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
],
[
"Facial vein",
"Facial vein: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
],
[
"Angular vein",
"Angular vein: Valveless connection face ↔ cavernous sinus"
]
],
"ap": "<b>Inferior ophthalmic vein</b><br>ตำแหน่ง: Orbit floor<br>รับจาก: Orbital floor, lower eyelid, lacrimal sac<br>ระบายไป: Pterygoid plexus (IOF) + cavernous sinus<br>ผ่านรู: Inferior orbital fissure<br>⚠️ ผิดปกติ: Enlarged ใน CCF/orbital varix"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Facial vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Common facial vein → IJV",
"ถูก — รับจาก Angular vein, labial, deep facial vein"
],
[
"Dural sinuses + scalp veins",
"นี่คือปลายทางของ Diploic veins"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Superior ophthalmic vein (SOV)"
],
[
"Facial vein / SOV (สองทาง)",
"นี่คือปลายทางของ Angular vein"
]
],
"ap": "<b>Facial vein</b><br>ตำแหน่ง: ใบหน้า (ต่อจาก angular vein) หลัง facial a.<br>รับจาก: Angular vein, labial, deep facial vein<br>ระบายไป: Common facial vein → IJV<br>⚠️ ผิดปกติ: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Facial vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"ใบหน้า (ต่อจาก angular vein) หลัง facial a.",
"ถูก"
],
[
"Posterior condylar canal",
"นี่คือตำแหน่งของ Condylar emissary vein"
],
[
"Orbit floor",
"นี่คือตำแหน่งของ Inferior ophthalmic vein"
],
[
"Parietal foramen",
"นี่คือตำแหน่งของ Parietal emissary vein"
]
],
"ap": "<b>Facial vein</b><br>ตำแหน่ง: ใบหน้า (ต่อจาก angular vein) หลัง facial a.<br>รับจาก: Angular vein, labial, deep facial vein<br>ระบายไป: Common facial vein → IJV<br>⚠️ ผิดปกติ: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Facial vein</b> รับเลือดจากอะไร?",
"o": [
[
"Angular vein, labial, deep facial vein",
"ถูก — แล้วไป Common facial vein → IJV"
],
[
"Scalp veins",
"นี่คือสิ่งที่ Parietal emissary vein รับ"
],
[
"Scalp/meninges/bone",
"นี่คือสิ่งที่ Diploic veins รับ"
],
[
"Orbital floor, lower eyelid, lacrimal sac",
"นี่คือสิ่งที่ Inferior ophthalmic vein รับ"
]
],
"ap": "<b>Facial vein</b><br>ตำแหน่ง: ใบหน้า (ต่อจาก angular vein) หลัง facial a.<br>รับจาก: Angular vein, labial, deep facial vein<br>ระบายไป: Common facial vein → IJV<br>⚠️ ผิดปกติ: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Facial vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Danger triangle: infection → angular–SOV → cavernous sinus thrombosis",
"ถูก"
],
[
"Collateral ใน sigmoid/IJV occlusion",
"นี่คือของ Condylar emissary vein"
],
[
"Enlarged ใน CCF/orbital varix",
"นี่คือของ Inferior ophthalmic vein"
],
[
"ทาง infection ใบหน้า/deep face → cavernous sinus",
"นี่คือของ Emissary vein of foramen of Vesalius"
]
],
"ap": "<b>Facial vein</b><br>ตำแหน่ง: ใบหน้า (ต่อจาก angular vein) หลัง facial a.<br>รับจาก: Angular vein, labial, deep facial vein<br>ระบายไป: Common facial vein → IJV<br>⚠️ ผิดปกติ: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Danger triangle: infection → angular–SOV → cavernous sinus thrombosis”</i>",
"o": [
[
"Facial vein",
"ถูก"
],
[
"Pterygoid venous plexus",
"Pterygoid venous plexus: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
],
[
"Superior ophthalmic vein (SOV)",
"Superior ophthalmic vein (SOV): SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Collateral ใน sigmoid/IJV occlusion"
]
],
"ap": "<b>Facial vein</b><br>ตำแหน่ง: ใบหน้า (ต่อจาก angular vein) หลัง facial a.<br>รับจาก: Angular vein, labial, deep facial vein<br>ระบายไป: Common facial vein → IJV<br>⚠️ ผิดปกติ: Danger triangle: infection → angular–SOV → cavernous sinus thrombosis"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Angular vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Facial vein / SOV (สองทาง)",
"ถูก — รับจาก Supratrochlear + supraorbital veins"
],
[
"Cavernous sinus",
"นี่คือปลายทางของ Superior ophthalmic vein (SOV)"
],
[
"Pterygoid plexus (IOF) + cavernous sinus",
"นี่คือปลายทางของ Inferior ophthalmic vein"
],
[
"SSS",
"นี่คือปลายทางของ Parietal emissary vein"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Angular vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"Medial canthus",
"ถูก"
],
[
"Orbit floor",
"นี่คือตำแหน่งของ Inferior ophthalmic vein"
],
[
"ใบหน้า (ต่อจาก angular vein) หลัง facial a.",
"นี่คือตำแหน่งของ Facial vein"
],
[
"Posterior condylar canal",
"นี่คือตำแหน่งของ Condylar emissary vein"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Angular vein</b> รับเลือดจากอะไร?",
"o": [
[
"Supratrochlear + supraorbital veins",
"ถูก — แล้วไป Facial vein / SOV (สองทาง)"
],
[
"Pterygoid plexus",
"นี่คือสิ่งที่ Emissary vein of foramen of Vesalius รับ"
],
[
"Occipital/posterior auricular veins (scalp)",
"นี่คือสิ่งที่ Mastoid emissary vein รับ"
],
[
"Scalp veins",
"นี่คือสิ่งที่ Parietal emissary vein รับ"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Medial canthus”</i> และระบายไป <i>“Facial vein / SOV (สองทาง)”</i>?",
"o": [
[
"Angular vein",
"ถูก"
],
[
"Parietal emissary vein",
"Parietal emissary vein: Parietal foramen → SSS"
],
[
"Superior ophthalmic vein (SOV)",
"Superior ophthalmic vein (SOV): Orbit บน (ผ่าน SOF) → Cavernous sinus"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Orbit floor → Pterygoid plexus (IOF) + cavernous sinus"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Angular vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Valveless connection face ↔ cavernous sinus",
"ถูก"
],
[
"Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis",
"นี่คือของ Diploic veins"
],
[
"ทาง infection ใบหน้า/deep face → cavernous sinus",
"นี่คือของ Emissary vein of foramen of Vesalius"
],
[
"Danger triangle: infection → angular–SOV → cavernous sinus thrombosis",
"นี่คือของ Facial vein"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Valveless connection face ↔ cavernous sinus”</i>",
"o": [
[
"Angular vein",
"ถูก"
],
[
"Mastoid emissary vein",
"Mastoid emissary vein: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
],
[
"Condylar emissary vein",
"Condylar emissary vein: Collateral ใน sigmoid/IJV occlusion"
],
[
"Diploic veins",
"Diploic veins: Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Pterygoid venous plexus</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Maxillary vein → retromandibular",
"ถูก — รับจาก Deep face, IOV, deep facial vein"
],
[
"Facial vein / SOV (สองทาง)",
"นี่คือปลายทางของ Angular vein"
],
[
"Sigmoid sinus",
"นี่คือปลายทางของ Mastoid emissary vein"
],
[
"Common facial vein → IJV",
"นี่คือปลายทางของ Facial vein"
]
],
"ap": "<b>Pterygoid venous plexus</b><br>ตำแหน่ง: Infratemporal fossa รอบ lateral pterygoid<br>รับจาก: Deep face, IOV, deep facial vein<br>ระบายไป: Maxillary vein → retromandibular<br>⚠️ ผิดปกติ: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Pterygoid venous plexus</b> อยู่ตำแหน่งใด?",
"o": [
[
"Infratemporal fossa รอบ lateral pterygoid",
"ถูก"
],
[
"Orbit บน (ผ่าน SOF)",
"นี่คือตำแหน่งของ Superior ophthalmic vein (SOV)"
],
[
"Mastoid foramen",
"นี่คือตำแหน่งของ Mastoid emissary vein"
],
[
"ใน diploë ของกะโหลก",
"นี่คือตำแหน่งของ Diploic veins"
]
],
"ap": "<b>Pterygoid venous plexus</b><br>ตำแหน่ง: Infratemporal fossa รอบ lateral pterygoid<br>รับจาก: Deep face, IOV, deep facial vein<br>ระบายไป: Maxillary vein → retromandibular<br>⚠️ ผิดปกติ: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "<b>Pterygoid venous plexus</b> รับเลือดจากอะไร?",
"o": [
[
"Deep face, IOV, deep facial vein",
"ถูก — แล้วไป Maxillary vein → retromandibular"
],
[
"Scalp veins",
"นี่คือสิ่งที่ Parietal emissary vein รับ"
],
[
"Scalp/meninges/bone",
"นี่คือสิ่งที่ Diploic veins รับ"
],
[
"Angular/supraorbital/nasofrontal veins",
"นี่คือสิ่งที่ Superior ophthalmic vein (SOV) รับ"
]
],
"ap": "<b>Pterygoid venous plexus</b><br>ตำแหน่ง: Infratemporal fossa รอบ lateral pterygoid<br>รับจาก: Deep face, IOV, deep facial vein<br>ระบายไป: Maxillary vein → retromandibular<br>⚠️ ผิดปกติ: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "Vein/sinus ใด: อยู่ <i>“Infratemporal fossa รอบ lateral pterygoid”</i> และระบายไป <i>“Maxillary vein → retromandibular”</i>?",
"o": [
[
"Pterygoid venous plexus",
"ถูก"
],
[
"Diploic veins",
"Diploic veins: ใน diploë ของกะโหลก → Dural sinuses + scalp veins"
],
[
"Emissary vein of foramen of Vesalius",
"Emissary vein of foramen of Vesalius: Sphenoidal emissary foramen (medial ต่อ ovale) → Cavernous sinus"
],
[
"Angular vein",
"Angular vein: Medial canthus → Facial vein / SOV (สองทาง)"
]
],
"ap": "<b>Pterygoid venous plexus</b><br>ตำแหน่ง: Infratemporal fossa รอบ lateral pterygoid<br>รับจาก: Deep face, IOV, deep facial vein<br>ระบายไป: Maxillary vein → retromandibular<br>⚠️ ผิดปกติ: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ถ้า <b>Pterygoid venous plexus</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า",
"ถูก"
],
[
"ทาง infection ใบหน้า/deep face → cavernous sinus",
"นี่คือของ Emissary vein of foramen of Vesalius"
],
[
"Collateral ใน sigmoid/IJV occlusion",
"นี่คือของ Condylar emissary vein"
],
[
"Enlarged parietal foramina (variant)",
"นี่คือของ Parietal emissary vein"
]
],
"ap": "<b>Pterygoid venous plexus</b><br>ตำแหน่ง: Infratemporal fossa รอบ lateral pterygoid<br>รับจาก: Deep face, IOV, deep facial vein<br>ระบายไป: Maxillary vein → retromandibular<br>⚠️ ผิดปกติ: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
},
{
"p": "n",
"t": "Emissary & orbit",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า”</i>",
"o": [
[
"Pterygoid venous plexus",
"ถูก"
],
[
"Mastoid emissary vein",
"Mastoid emissary vein: ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach"
],
[
"Inferior ophthalmic vein",
"Inferior ophthalmic vein: Enlarged ใน CCF/orbital varix"
],
[
"Emissary vein of foramen of Vesalius",
"Emissary vein of foramen of Vesalius: ทาง infection ใบหน้า/deep face → cavernous sinus"
]
],
"ap": "<b>Pterygoid venous plexus</b><br>ตำแหน่ง: Infratemporal fossa รอบ lateral pterygoid<br>รับจาก: Deep face, IOV, deep facial vein<br>ระบายไป: Maxillary vein → retromandibular<br>⚠️ ผิดปกติ: ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Retromandibular vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Anterior div → facial (common facial) · posterior div → EJV",
"ถูก — รับจาก Superficial temporal + maxillary vein"
],
[
"EJV / subclavian (ผ่าน jugular venous arch)",
"นี่คือปลายทางของ Anterior jugular vein"
],
[
"รวม subclavian = brachiocephalic vein",
"นี่คือปลายทางของ Internal jugular vein (IJV)"
],
[
"IJV",
"นี่คือปลายทางของ Jugular bulb"
]
],
"ap": "<b>Retromandibular vein</b><br>ตำแหน่ง: ใน parotid หลัง ramus<br>รับจาก: Superficial temporal + maxillary vein<br>ระบายไป: Anterior div → facial (common facial) · posterior div → EJV<br>⚠️ ผิดปกติ: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Retromandibular vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"ใน parotid หลัง ramus",
"ถูก"
],
[
"บนผิว SCM",
"นี่คือตำแหน่งของ External jugular vein (EJV)"
],
[
"ใกล้ midline หน้าคอ",
"นี่คือตำแหน่งของ Anterior jugular vein"
],
[
"ส่วนบนสุดของ IJV ใน jugular foramen",
"นี่คือตำแหน่งของ Jugular bulb"
]
],
"ap": "<b>Retromandibular vein</b><br>ตำแหน่ง: ใน parotid หลัง ramus<br>รับจาก: Superficial temporal + maxillary vein<br>ระบายไป: Anterior div → facial (common facial) · posterior div → EJV<br>⚠️ ผิดปกติ: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Retromandibular vein</b> รับเลือดจากอะไร?",
"o": [
[
"Superficial temporal + maxillary vein",
"ถูก — แล้วไป Anterior div → facial (common facial) · posterior div → EJV"
],
[
"Sigmoid sinus",
"นี่คือสิ่งที่ Jugular bulb รับ"
],
[
"Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins",
"นี่คือสิ่งที่ Internal jugular vein (IJV) รับ"
],
[
"Posterior retromandibular + posterior auricular",
"นี่คือสิ่งที่ External jugular vein (EJV) รับ"
]
],
"ap": "<b>Retromandibular vein</b><br>ตำแหน่ง: ใน parotid หลัง ramus<br>รับจาก: Superficial temporal + maxillary vein<br>ระบายไป: Anterior div → facial (common facial) · posterior div → EJV<br>⚠️ ผิดปกติ: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
},
{
"p": "n",
"t": "Neck veins",
"q": "Vein/sinus ใด: อยู่ <i>“ใน parotid หลัง ramus”</i> และระบายไป <i>“Anterior div → facial (common facial) · posterior div → EJV”</i>?",
"o": [
[
"Retromandibular vein",
"ถูก"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): บนผิว SCM → Subclavian vein"
],
[
"Anterior jugular vein",
"Anterior jugular vein: ใกล้ midline หน้าคอ → EJV / subclavian (ผ่าน jugular venous arch)"
],
[
"Jugular bulb",
"Jugular bulb: ส่วนบนสุดของ IJV ใน jugular foramen → IJV"
]
],
"ap": "<b>Retromandibular vein</b><br>ตำแหน่ง: ใน parotid หลัง ramus<br>รับจาก: Superficial temporal + maxillary vein<br>ระบายไป: Anterior div → facial (common facial) · posterior div → EJV<br>⚠️ ผิดปกติ: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
},
{
"p": "n",
"t": "Neck veins",
"q": "ถ้า <b>Retromandibular vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor",
"ถูก"
],
[
"ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP",
"นี่คือของ External jugular vein (EJV)"
],
[
"High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)",
"นี่คือของ Jugular bulb"
],
[
"Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant",
"นี่คือของ Internal jugular vein (IJV)"
]
],
"ap": "<b>Retromandibular vein</b><br>ตำแหน่ง: ใน parotid หลัง ramus<br>รับจาก: Superficial temporal + maxillary vein<br>ระบายไป: Anterior div → facial (common facial) · posterior div → EJV<br>⚠️ ผิดปกติ: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
},
{
"p": "n",
"t": "Neck veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor”</i>",
"o": [
[
"Retromandibular vein",
"ถูก"
],
[
"Anterior jugular vein",
"Anterior jugular vein: Jugular venous arch → bleeding ใน tracheostomy"
],
[
"Internal jugular vein (IJV)",
"Internal jugular vein (IJV): Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
]
],
"ap": "<b>Retromandibular vein</b><br>ตำแหน่ง: ใน parotid หลัง ramus<br>รับจาก: Superficial temporal + maxillary vein<br>ระบายไป: Anterior div → facial (common facial) · posterior div → EJV<br>⚠️ ผิดปกติ: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Internal jugular vein (IJV)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"รวม subclavian = brachiocephalic vein",
"ถูก — รับจาก Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins"
],
[
"Subclavian vein",
"นี่คือปลายทางของ External jugular vein (EJV)"
],
[
"IJV",
"นี่คือปลายทางของ Jugular bulb"
],
[
"Anterior div → facial (common facial) · posterior div → EJV",
"นี่คือปลายทางของ Retromandibular vein"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Internal jugular vein (IJV)</b> อยู่ตำแหน่งใด?",
"o": [
[
"Carotid sheath — lateral ต่อ ICA/CCA",
"ถูก"
],
[
"บนผิว SCM",
"นี่คือตำแหน่งของ External jugular vein (EJV)"
],
[
"ส่วนบนสุดของ IJV ใน jugular foramen",
"นี่คือตำแหน่งของ Jugular bulb"
],
[
"ใน parotid หลัง ramus",
"นี่คือตำแหน่งของ Retromandibular vein"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Internal jugular vein (IJV)</b> รับเลือดจากอะไร?",
"o": [
[
"Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins",
"ถูก — แล้วไป รวม subclavian = brachiocephalic vein"
],
[
"Sigmoid sinus",
"นี่คือสิ่งที่ Jugular bulb รับ"
],
[
"Superficial temporal + maxillary vein",
"นี่คือสิ่งที่ Retromandibular vein รับ"
],
[
"Submental, anterior neck",
"นี่คือสิ่งที่ Anterior jugular vein รับ"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "Vein/sinus ใด: อยู่ <i>“Carotid sheath — lateral ต่อ ICA/CCA”</i> และระบายไป <i>“รวม subclavian = brachiocephalic vein”</i>?",
"o": [
[
"Internal jugular vein (IJV)",
"ถูก"
],
[
"Retromandibular vein",
"Retromandibular vein: ใน parotid หลัง ramus → Anterior div → facial (common facial) · posterior div → EJV"
],
[
"Anterior jugular vein",
"Anterior jugular vein: ใกล้ midline หน้าคอ → EJV / subclavian (ผ่าน jugular venous arch)"
],
[
"Jugular bulb",
"Jugular bulb: ส่วนบนสุดของ IJV ใน jugular foramen → IJV"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Internal jugular vein (IJV)</b> ผ่านรูใด?",
"o": [
[
"Jugular foramen",
"ถูก"
],
[
"Jugular foramen (pars nervosa)",
"นี่คือรูของ Inferior petrosal sinus"
],
[
"Inferior orbital fissure",
"นี่คือรูของ Inferior ophthalmic vein"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "ถ้า <b>Internal jugular vein (IJV)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant",
"ถูก"
],
[
"ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP",
"นี่คือของ External jugular vein (EJV)"
],
[
"High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)",
"นี่คือของ Jugular bulb"
],
[
"Jugular venous arch → bleeding ใน tracheostomy",
"นี่คือของ Anterior jugular vein"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant”</i>",
"o": [
[
"Internal jugular vein (IJV)",
"ถูก"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
],
[
"Anterior jugular vein",
"Anterior jugular vein: Jugular venous arch → bleeding ใน tracheostomy"
],
[
"Retromandibular vein",
"Retromandibular vein: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Jugular bulb</b> ระบายเลือดไปที่ใด?",
"o": [
[
"IJV",
"ถูก — รับจาก Sigmoid sinus"
],
[
"รวม subclavian = brachiocephalic vein",
"นี่คือปลายทางของ Internal jugular vein (IJV)"
],
[
"Anterior div → facial (common facial) · posterior div → EJV",
"นี่คือปลายทางของ Retromandibular vein"
],
[
"EJV / subclavian (ผ่าน jugular venous arch)",
"นี่คือปลายทางของ Anterior jugular vein"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Jugular bulb</b> อยู่ตำแหน่งใด?",
"o": [
[
"ส่วนบนสุดของ IJV ใน jugular foramen",
"ถูก"
],
[
"ใกล้ midline หน้าคอ",
"นี่คือตำแหน่งของ Anterior jugular vein"
],
[
"Carotid sheath — lateral ต่อ ICA/CCA",
"นี่คือตำแหน่งของ Internal jugular vein (IJV)"
],
[
"ใน parotid หลัง ramus",
"นี่คือตำแหน่งของ Retromandibular vein"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Jugular bulb</b> รับเลือดจากอะไร?",
"o": [
[
"Sigmoid sinus",
"ถูก — แล้วไป IJV"
],
[
"Superficial temporal + maxillary vein",
"นี่คือสิ่งที่ Retromandibular vein รับ"
],
[
"Submental, anterior neck",
"นี่คือสิ่งที่ Anterior jugular vein รับ"
],
[
"Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins",
"นี่คือสิ่งที่ Internal jugular vein (IJV) รับ"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "Vein/sinus ใด: อยู่ <i>“ส่วนบนสุดของ IJV ใน jugular foramen”</i> และระบายไป <i>“IJV”</i>?",
"o": [
[
"Jugular bulb",
"ถูก"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): บนผิว SCM → Subclavian vein"
],
[
"Anterior jugular vein",
"Anterior jugular vein: ใกล้ midline หน้าคอ → EJV / subclavian (ผ่าน jugular venous arch)"
],
[
"Internal jugular vein (IJV)",
"Internal jugular vein (IJV): Carotid sheath — lateral ต่อ ICA/CCA → รวม subclavian = brachiocephalic vein"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Jugular bulb</b> ผ่านรูใด?",
"o": [
[
"Jugular foramen",
"ถูก"
],
[
"Condylar canal",
"นี่คือรูของ Condylar emissary vein"
],
[
"Foramen of Vesalius",
"นี่คือรูของ Emissary vein of foramen of Vesalius"
],
[
"Parietal foramen",
"นี่คือรูของ Parietal emissary vein"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "ถ้า <b>Jugular bulb</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)",
"ถูก"
],
[
"Jugular venous arch → bleeding ใน tracheostomy",
"นี่คือของ Anterior jugular vein"
],
[
"Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor",
"นี่คือของ Retromandibular vein"
],
[
"Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant",
"นี่คือของ Internal jugular vein (IJV)"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)”</i>",
"o": [
[
"Jugular bulb",
"ถูก"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
],
[
"Internal jugular vein (IJV)",
"Internal jugular vein (IJV): Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
],
[
"Anterior jugular vein",
"Anterior jugular vein: Jugular venous arch → bleeding ใน tracheostomy"
]
],
"ap": "<b>Jugular bulb</b><br>ตำแหน่ง: ส่วนบนสุดของ IJV ใน jugular foramen<br>รับจาก: Sigmoid sinus<br>ระบายไป: IJV<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>External jugular vein (EJV)</b> ระบายเลือดไปที่ใด?",
"o": [
[
"Subclavian vein",
"ถูก — รับจาก Posterior retromandibular + posterior auricular"
],
[
"EJV / subclavian (ผ่าน jugular venous arch)",
"นี่คือปลายทางของ Anterior jugular vein"
],
[
"Anterior div → facial (common facial) · posterior div → EJV",
"นี่คือปลายทางของ Retromandibular vein"
],
[
"รวม subclavian = brachiocephalic vein",
"นี่คือปลายทางของ Internal jugular vein (IJV)"
]
],
"ap": "<b>External jugular vein (EJV)</b><br>ตำแหน่ง: บนผิว SCM<br>รับจาก: Posterior retromandibular + posterior auricular<br>ระบายไป: Subclavian vein<br>⚠️ ผิดปกติ: ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>External jugular vein (EJV)</b> อยู่ตำแหน่งใด?",
"o": [
[
"บนผิว SCM",
"ถูก"
],
[
"Carotid sheath — lateral ต่อ ICA/CCA",
"นี่คือตำแหน่งของ Internal jugular vein (IJV)"
],
[
"ใน parotid หลัง ramus",
"นี่คือตำแหน่งของ Retromandibular vein"
],
[
"ใกล้ midline หน้าคอ",
"นี่คือตำแหน่งของ Anterior jugular vein"
]
],
"ap": "<b>External jugular vein (EJV)</b><br>ตำแหน่ง: บนผิว SCM<br>รับจาก: Posterior retromandibular + posterior auricular<br>ระบายไป: Subclavian vein<br>⚠️ ผิดปกติ: ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>External jugular vein (EJV)</b> รับเลือดจากอะไร?",
"o": [
[
"Posterior retromandibular + posterior auricular",
"ถูก — แล้วไป Subclavian vein"
],
[
"Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins",
"นี่คือสิ่งที่ Internal jugular vein (IJV) รับ"
],
[
"Submental, anterior neck",
"นี่คือสิ่งที่ Anterior jugular vein รับ"
],
[
"Superficial temporal + maxillary vein",
"นี่คือสิ่งที่ Retromandibular vein รับ"
]
],
"ap": "<b>External jugular vein (EJV)</b><br>ตำแหน่ง: บนผิว SCM<br>รับจาก: Posterior retromandibular + posterior auricular<br>ระบายไป: Subclavian vein<br>⚠️ ผิดปกติ: ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
},
{
"p": "n",
"t": "Neck veins",
"q": "Vein/sinus ใด: อยู่ <i>“บนผิว SCM”</i> และระบายไป <i>“Subclavian vein”</i>?",
"o": [
[
"External jugular vein (EJV)",
"ถูก"
],
[
"Internal jugular vein (IJV)",
"Internal jugular vein (IJV): Carotid sheath — lateral ต่อ ICA/CCA → รวม subclavian = brachiocephalic vein"
],
[
"Jugular bulb",
"Jugular bulb: ส่วนบนสุดของ IJV ใน jugular foramen → IJV"
],
[
"Anterior jugular vein",
"Anterior jugular vein: ใกล้ midline หน้าคอ → EJV / subclavian (ผ่าน jugular venous arch)"
]
],
"ap": "<b>External jugular vein (EJV)</b><br>ตำแหน่ง: บนผิว SCM<br>รับจาก: Posterior retromandibular + posterior auricular<br>ระบายไป: Subclavian vein<br>⚠️ ผิดปกติ: ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
},
{
"p": "n",
"t": "Neck veins",
"q": "ถ้า <b>External jugular vein (EJV)</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP",
"ถูก"
],
[
"Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant",
"นี่คือของ Internal jugular vein (IJV)"
],
[
"Jugular venous arch → bleeding ใน tracheostomy",
"นี่คือของ Anterior jugular vein"
],
[
"High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)",
"นี่คือของ Jugular bulb"
]
],
"ap": "<b>External jugular vein (EJV)</b><br>ตำแหน่ง: บนผิว SCM<br>รับจาก: Posterior retromandibular + posterior auricular<br>ระบายไป: Subclavian vein<br>⚠️ ผิดปกติ: ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
},
{
"p": "n",
"t": "Neck veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP”</i>",
"o": [
[
"External jugular vein (EJV)",
"ถูก"
],
[
"Jugular bulb",
"Jugular bulb: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
],
[
"Anterior jugular vein",
"Anterior jugular vein: Jugular venous arch → bleeding ใน tracheostomy"
],
[
"Retromandibular vein",
"Retromandibular vein: Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor"
]
],
"ap": "<b>External jugular vein (EJV)</b><br>ตำแหน่ง: บนผิว SCM<br>รับจาก: Posterior retromandibular + posterior auricular<br>ระบายไป: Subclavian vein<br>⚠️ ผิดปกติ: ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Anterior jugular vein</b> ระบายเลือดไปที่ใด?",
"o": [
[
"EJV / subclavian (ผ่าน jugular venous arch)",
"ถูก — รับจาก Submental, anterior neck"
],
[
"IJV",
"นี่คือปลายทางของ Jugular bulb"
],
[
"Subclavian vein",
"นี่คือปลายทางของ External jugular vein (EJV)"
],
[
"รวม subclavian = brachiocephalic vein",
"นี่คือปลายทางของ Internal jugular vein (IJV)"
]
],
"ap": "<b>Anterior jugular vein</b><br>ตำแหน่ง: ใกล้ midline หน้าคอ<br>รับจาก: Submental, anterior neck<br>ระบายไป: EJV / subclavian (ผ่าน jugular venous arch)<br>⚠️ ผิดปกติ: Jugular venous arch → bleeding ใน tracheostomy"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Anterior jugular vein</b> อยู่ตำแหน่งใด?",
"o": [
[
"ใกล้ midline หน้าคอ",
"ถูก"
],
[
"บนผิว SCM",
"นี่คือตำแหน่งของ External jugular vein (EJV)"
],
[
"Carotid sheath — lateral ต่อ ICA/CCA",
"นี่คือตำแหน่งของ Internal jugular vein (IJV)"
],
[
"ส่วนบนสุดของ IJV ใน jugular foramen",
"นี่คือตำแหน่งของ Jugular bulb"
]
],
"ap": "<b>Anterior jugular vein</b><br>ตำแหน่ง: ใกล้ midline หน้าคอ<br>รับจาก: Submental, anterior neck<br>ระบายไป: EJV / subclavian (ผ่าน jugular venous arch)<br>⚠️ ผิดปกติ: Jugular venous arch → bleeding ใน tracheostomy"
},
{
"p": "n",
"t": "Neck veins",
"q": "<b>Anterior jugular vein</b> รับเลือดจากอะไร?",
"o": [
[
"Submental, anterior neck",
"ถูก — แล้วไป EJV / subclavian (ผ่าน jugular venous arch)"
],
[
"Sigmoid sinus",
"นี่คือสิ่งที่ Jugular bulb รับ"
],
[
"Posterior retromandibular + posterior auricular",
"นี่คือสิ่งที่ External jugular vein (EJV) รับ"
],
[
"Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins",
"นี่คือสิ่งที่ Internal jugular vein (IJV) รับ"
]
],
"ap": "<b>Anterior jugular vein</b><br>ตำแหน่ง: ใกล้ midline หน้าคอ<br>รับจาก: Submental, anterior neck<br>ระบายไป: EJV / subclavian (ผ่าน jugular venous arch)<br>⚠️ ผิดปกติ: Jugular venous arch → bleeding ใน tracheostomy"
},
{
"p": "n",
"t": "Neck veins",
"q": "Vein/sinus ใด: อยู่ <i>“ใกล้ midline หน้าคอ”</i> และระบายไป <i>“EJV / subclavian (ผ่าน jugular venous arch)”</i>?",
"o": [
[
"Anterior jugular vein",
"ถูก"
],
[
"Jugular bulb",
"Jugular bulb: ส่วนบนสุดของ IJV ใน jugular foramen → IJV"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): บนผิว SCM → Subclavian vein"
],
[
"Retromandibular vein",
"Retromandibular vein: ใน parotid หลัง ramus → Anterior div → facial (common facial) · posterior div → EJV"
]
],
"ap": "<b>Anterior jugular vein</b><br>ตำแหน่ง: ใกล้ midline หน้าคอ<br>รับจาก: Submental, anterior neck<br>ระบายไป: EJV / subclavian (ผ่าน jugular venous arch)<br>⚠️ ผิดปกติ: Jugular venous arch → bleeding ใน tracheostomy"
},
{
"p": "n",
"t": "Neck veins",
"q": "ถ้า <b>Anterior jugular vein</b> ผิดปกติ ต้องนึกถึงอะไร?",
"o": [
[
"Jugular venous arch → bleeding ใน tracheostomy",
"ถูก"
],
[
"Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor",
"นี่คือของ Retromandibular vein"
],
[
"High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)",
"นี่คือของ Jugular bulb"
],
[
"Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant",
"นี่คือของ Internal jugular vein (IJV)"
]
],
"ap": "<b>Anterior jugular vein</b><br>ตำแหน่ง: ใกล้ midline หน้าคอ<br>รับจาก: Submental, anterior neck<br>ระบายไป: EJV / subclavian (ผ่าน jugular venous arch)<br>⚠️ ผิดปกติ: Jugular venous arch → bleeding ใน tracheostomy"
},
{
"p": "n",
"t": "Neck veins",
"q": "ภาพ/อาการนี้ทำให้นึกถึง vein/sinus ใด?<br><i>“Jugular venous arch → bleeding ใน tracheostomy”</i>",
"o": [
[
"Anterior jugular vein",
"ถูก"
],
[
"Jugular bulb",
"Jugular bulb: High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)"
],
[
"External jugular vein (EJV)",
"External jugular vein (EJV): ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP"
],
[
"Internal jugular vein (IJV)",
"Internal jugular vein (IJV): Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant"
]
],
"ap": "<b>Anterior jugular vein</b><br>ตำแหน่ง: ใกล้ midline หน้าคอ<br>รับจาก: Submental, anterior neck<br>ระบายไป: EJV / subclavian (ผ่าน jugular venous arch)<br>⚠️ ผิดปกติ: Jugular venous arch → bleeding ใน tracheostomy"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Internal carotid a.",
"ถูก — มาจาก CCA bifurcation (C3–C4), posterolateral; เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
],
[
"Anterior cerebral a.",
"Anterior cerebral a. คือหมายเลข 3 (Medial frontal + parietal, superior convexity strip, anterior 4/5 CC)"
],
[
"Vertebral a.",
"Vertebral a. คือหมายเลข 11 (Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar)"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a. คือหมายเลข 8 (Inner ear: cochlea + vestibule)"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Anterior communicating a.",
"ถูก — มาจาก เชื่อม A1–A1; เลี้ยง Perforators: fornix, CC genu, septum pellucidum, hypothalamus"
],
[
"Basilar a.",
"Basilar a. คือหมายเลข 7 (Pons, cerebellum (AICA/SCA), midbrain, PCA territory)"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) คือหมายเลข 10 (Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle)"
],
[
"Posterior communicating a.",
"Posterior communicating a. คือหมายเลข 5 (เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus)"
]
],
"ap": "<b>Anterior communicating a. (ACom)</b><br>มาจาก: เชื่อม A1–A1<br>เลี้ยง: Perforators: fornix, CC genu, septum pellucidum, hypothalamus<br>⚠️ ผิดปกติ: Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Anterior cerebral a.",
"ถูก — มาจาก ICA terminal — แขนงเล็ก (medial); เลี้ยง Medial frontal + parietal, superior convexity strip, anterior 4/5 CC"
],
[
"Anterior communicating a.",
"Anterior communicating a. คือหมายเลข 2 (Perforators: fornix, CC genu, septum pellucidum, hypothalamus)"
],
[
"Basilar a.",
"Basilar a. คือหมายเลข 7 (Pons, cerebellum (AICA/SCA), midbrain, PCA territory)"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) คือหมายเลข 10 (Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle)"
]
],
"ap": "<b>Anterior cerebral a. (ACA)</b><br>มาจาก: ICA terminal — แขนงเล็ก (medial)<br>เลี้ยง: Medial frontal + parietal, superior convexity strip, anterior 4/5 CC<br>ทางเดิน/รู: Interhemispheric fissure เหนือ CC<br>⚠️ ผิดปกติ: ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence<br>🧠 A1 · A2 (Heubner) · A3 แยก pericallosal/callosomarginal",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Middle cerebral a.",
"ถูก — มาจาก ICA terminal — แขนงใหญ่ (ต่อตรง); เลี้ยง Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่"
],
[
"Pontine arteries",
"Pontine arteries คือหมายเลข 6 (Pons (paramedian + short circumferential))"
],
[
"Vertebral a.",
"Vertebral a. คือหมายเลข 11 (Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar)"
],
[
"Anterior spinal a.",
"Anterior spinal a. คือหมายเลข 9 (Anterior 2/3 spinal cord, medial medulla)"
]
],
"ap": "<b>Middle cerebral a. (MCA)</b><br>มาจาก: ICA terminal — แขนงใหญ่ (ต่อตรง)<br>เลี้ยง: Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่<br>ทางเดิน/รู: Sylvian fissure<br>⚠️ ผิดปกติ: Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign<br>🧠 M1 horizontal · M2 insular · M3 opercular · M4 cortical",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Posterior communicating a.",
"ถูก — มาจาก ICA C7 (communicating segment); เลี้ยง เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus"
],
[
"Middle cerebral a.",
"Middle cerebral a. คือหมายเลข 4 (Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่)"
],
[
"Anterior spinal a.",
"Anterior spinal a. คือหมายเลข 9 (Anterior 2/3 spinal cord, medial medulla)"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) คือหมายเลข 10 (Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle)"
]
],
"ap": "<b>Posterior communicating a. (PCom)</b><br>มาจาก: ICA C7 (communicating segment)<br>เลี้ยง: เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus<br>⚠️ ผิดปกติ: PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>6</b> คืออะไร?",
"o": [
[
"Pontine arteries",
"ถูก — มาจาก Basilar a.; เลี้ยง Pons (paramedian + short circumferential)"
],
[
"Anterior cerebral a.",
"Anterior cerebral a. คือหมายเลข 3 (Medial frontal + parietal, superior convexity strip, anterior 4/5 CC)"
],
[
"Labyrinthine (internal auditory) a.",
"Labyrinthine (internal auditory) a. คือหมายเลข 8 (Inner ear: cochlea + vestibule)"
],
[
"Posterior inferior cerebellar a. (PICA)",
"Posterior inferior cerebellar a. (PICA) คือหมายเลข 10 (Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle)"
]
],
"ap": "<b>Pontine perforators</b><br>มาจาก: Basilar a.<br>เลี้ยง: Pons (paramedian + short circumferential)<br>⚠️ ผิดปกติ: Paramedian pontine lacune; ventral pons infarct → locked-in",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>7</b> คืออะไร?",
"o": [
[
"Basilar a.",
"ถูก — มาจาก รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction; เลี้ยง Pons, cerebellum (AICA/SCA), midbrain, PCA territory"
],
[
"Posterior communicating a.",
"Posterior communicating a. คือหมายเลข 5 (เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus)"
],
[
"Pontine arteries",
"Pontine arteries คือหมายเลข 6 (Pons (paramedian + short circumferential))"
],
[
"Internal carotid a.",
"Internal carotid a. คือหมายเลข 1 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
]
],
"ap": "<b>Basilar a.</b><br>มาจาก: รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction<br>เลี้ยง: Pons, cerebellum (AICA/SCA), midbrain, PCA territory<br>ทางเดิน/รู: Prepontine cistern หน้า pons<br>⚠️ ผิดปกติ: Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>8</b> คืออะไร?",
"o": [
[
"Labyrinthine (internal auditory) a.",
"ถูก — มาจาก AICA (ส่วนใหญ่); เลี้ยง Inner ear: cochlea + vestibule"
],
[
"Anterior cerebral a.",
"Anterior cerebral a. คือหมายเลข 3 (Medial frontal + parietal, superior convexity strip, anterior 4/5 CC)"
],
[
"Pontine arteries",
"Pontine arteries คือหมายเลข 6 (Pons (paramedian + short circumferential))"
],
[
"Anterior communicating a.",
"Anterior communicating a. คือหมายเลข 2 (Perforators: fornix, CC genu, septum pellucidum, hypothalamus)"
]
],
"ap": "<b>Labyrinthine (internal auditory) a.</b><br>มาจาก: AICA (ส่วนใหญ่)<br>เลี้ยง: Inner ear: cochlea + vestibule<br>ทางเดิน/รู: Internal auditory canal<br>⚠️ ผิดปกติ: Sudden SNHL + vertigo (end artery)",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>9</b> คืออะไร?",
"o": [
[
"Anterior spinal a.",
"ถูก — มาจาก V4 ทั้ง 2 ข้าง → รวม midline; เลี้ยง Anterior 2/3 spinal cord, medial medulla"
],
[
"Pontine arteries",
"Pontine arteries คือหมายเลข 6 (Pons (paramedian + short circumferential))"
],
[
"Vertebral a.",
"Vertebral a. คือหมายเลข 11 (Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar)"
],
[
"Basilar a.",
"Basilar a. คือหมายเลข 7 (Pons, cerebellum (AICA/SCA), midbrain, PCA territory)"
]
],
"ap": "<b>Anterior spinal a.</b><br>มาจาก: V4 ทั้ง 2 ข้าง → รวม midline<br>เลี้ยง: Anterior 2/3 spinal cord, medial medulla<br>ทางเดิน/รู: Foramen magnum ลงตาม anterior median fissure<br>⚠️ ผิดปกติ: Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>10</b> คืออะไร?",
"o": [
[
"Posterior inferior cerebellar a. (PICA)",
"ถูก — มาจาก V4 vertebral — branch ใหญ่สุด; เลี้ยง Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle"
],
[
"Internal carotid a.",
"Internal carotid a. คือหมายเลข 1 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
],
[
"Pontine arteries",
"Pontine arteries คือหมายเลข 6 (Pons (paramedian + short circumferential))"
],
[
"Middle cerebral a.",
"Middle cerebral a. คือหมายเลข 4 (Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่)"
]
],
"ap": "<b>Posterior inferior cerebellar a. (PICA)</b><br>มาจาก: V4 vertebral — branch ใหญ่สุด<br>เลี้ยง: Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle<br>ทางเดิน/รู: วนรอบ medulla → tonsil<br>⚠️ ผิดปกติ: Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus<br>🧠 PAS ล่าง→บน: PICA, AICA, SCA",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Circle of Willis (diagram)): หมายเลข <b>11</b> คืออะไร?",
"o": [
[
"Vertebral a.",
"ถูก — มาจาก Subclavian a. — branch แรก (ทั้ง 2 ข้าง); เลี้ยง Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar"
],
[
"Anterior communicating a.",
"Anterior communicating a. คือหมายเลข 2 (Perforators: fornix, CC genu, septum pellucidum, hypothalamus)"
],
[
"Posterior communicating a.",
"Posterior communicating a. คือหมายเลข 5 (เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus)"
],
[
"Anterior spinal a.",
"Anterior spinal a. คือหมายเลข 9 (Anterior 2/3 spinal cord, medial medulla)"
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural",
"img": "gm519"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Artery of pterygoid canal (vidian a.)",
"ถูก — มาจาก Maxillary 3rd part (หรือ petrous ICA); เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Deep auricular a.",
"Deep auricular a. คือหมายเลข 11 (EAC, tympanic membrane, middle ear)"
],
[
"Masseteric a.",
"Masseteric a. คือหมายเลข 14"
],
[
"Middle meningeal a.",
"Middle meningeal a. คือหมายเลข 8 (Dura middle cranial fossa + convexity, calvarium)"
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Pharyngeal a. (of maxillary)",
"ถูก — มาจาก ECA — medial/posterior surface (เล็กสุด); เลี้ยง Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII"
],
[
"Maxillary a. — 2nd (pterygoid) part",
"Maxillary a. — 2nd (pterygoid) part คือหมายเลข 20 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
],
[
"Anterior deep temporal a.",
"Anterior deep temporal a. คือหมายเลข 7"
],
[
"Middle meningeal a.",
"Middle meningeal a. คือหมายเลข 8 (Dura middle cranial fossa + convexity, calvarium)"
]
],
"ap": "<b>Ascending pharyngeal a.</b><br>มาจาก: ECA — medial/posterior surface (เล็กสุด)<br>เลี้ยง: Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII<br>ทางเดิน/รู: Jugular foramen, hypoglossal canal<br>⚠️ ผิดปกติ: Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)<br>🧠 A — เส้นเดียวที่วิ่ง medial",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Sphenopalatine a.",
"ถูก — มาจาก Maxillary 3rd part — terminal branch; เลี้ยง Nasal cavity lateral wall + septum"
],
[
"Descending palatine a.",
"Descending palatine a. คือหมายเลข 5 (Hard + soft palate (greater/lesser palatine a.))"
],
[
"Posterior deep temporal a.",
"Posterior deep temporal a. คือหมายเลข 6"
],
[
"Anterior deep temporal a.",
"Anterior deep temporal a. คือหมายเลข 7"
]
],
"ap": "<b>Sphenopalatine a.</b><br>มาจาก: Maxillary 3rd part — terminal branch<br>เลี้ยง: Nasal cavity lateral wall + septum<br>ทางเดิน/รู: Sphenopalatine foramen<br>⚠️ ผิดปกติ: Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma<br>🧠 &#x27;Artery of epistaxis&#x27;",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Infraorbital a.",
"ถูก — มาจาก Maxillary 3rd part; เลี้ยง Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.) คือหมายเลข 1 (Pharynx ส่วนบน, eustachian tube, sphenoid sinus)"
],
[
"Masseteric a.",
"Masseteric a. คือหมายเลข 14"
],
[
"Sphenopalatine a.",
"Sphenopalatine a. คือหมายเลข 3 (Nasal cavity lateral wall + septum)"
]
],
"ap": "<b>Infraorbital a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน<br>ทางเดิน/รู: Inferior orbital fissure → infraorbital canal → foramen<br>⚠️ ผิดปกติ: Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Descending palatine a.",
"ถูก — มาจาก Maxillary 3rd part; เลี้ยง Hard + soft palate (greater/lesser palatine a.)"
],
[
"Middle meningeal a.",
"Middle meningeal a. คือหมายเลข 8 (Dura middle cranial fossa + convexity, calvarium)"
],
[
"Anterior deep temporal a.",
"Anterior deep temporal a. คือหมายเลข 7"
],
[
"Superficial temporal a.",
"Superficial temporal a. คือหมายเลข 12 (Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.)"
]
],
"ap": "<b>Descending palatine a.</b><br>มาจาก: Maxillary 3rd part<br>เลี้ยง: Hard + soft palate (greater/lesser palatine a.)<br>ทางเดิน/รู: Greater palatine canal<br>⚠️ ผิดปกติ: Anastomosis กับ sphenopalatine ที่ incisive canal",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>6</b> คืออะไร?",
"o": [
[
"Posterior deep temporal a.",
"ถูก"
],
[
"Buccal (buccinator) a.",
"Buccal (buccinator) a. คือหมายเลข 13"
],
[
"Pharyngeal a. (of maxillary)",
"Pharyngeal a. (of maxillary) คือหมายเลข 2 (Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII)"
],
[
"Anterior deep temporal a.",
"Anterior deep temporal a. คือหมายเลข 7"
]
],
"ap": "<b>Posterior deep temporal a.</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>7</b> คืออะไร?",
"o": [
[
"Anterior deep temporal a.",
"ถูก"
],
[
"Pharyngeal a. (of maxillary)",
"Pharyngeal a. (of maxillary) คือหมายเลข 2 (Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII)"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.) คือหมายเลข 1 (Pharynx ส่วนบน, eustachian tube, sphenoid sinus)"
],
[
"Masseteric a.",
"Masseteric a. คือหมายเลข 14"
]
],
"ap": "<b>Anterior deep temporal a.</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>8</b> คืออะไร?",
"o": [
[
"Middle meningeal a.",
"ถูก — มาจาก Maxillary a. — 1st (mandibular) part; เลี้ยง Dura middle cranial fossa + convexity, calvarium"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. คือหมายเลข 10 (Trigeminal ganglion, cavernous sinus region, pterygoid muscles)"
],
[
"Descending palatine a.",
"Descending palatine a. คือหมายเลข 5 (Hard + soft palate (greater/lesser palatine a.))"
],
[
"External carotid a.",
"External carotid a. คือหมายเลข 18"
]
],
"ap": "<b>Middle meningeal a. (MMA)</b><br>มาจาก: Maxillary a. — 1st (mandibular) part<br>เลี้ยง: Dura middle cranial fossa + convexity, calvarium<br>ทางเดิน/รู: Foramen spinosum<br>⚠️ ผิดปกติ: EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic<br>🧠 R-O-S: Spinosum = MMA",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>9</b> คืออะไร?",
"o": [
[
"Anterior tympanic a.",
"ถูก"
],
[
"Maxillary a. — 3rd (pterygopalatine) part",
"Maxillary a. — 3rd (pterygopalatine) part คือหมายเลข 21 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
],
[
"Artery of pterygoid canal (vidian a.)",
"Artery of pterygoid canal (vidian a.) คือหมายเลข 1 (Pharynx ส่วนบน, eustachian tube, sphenoid sinus)"
],
[
"Sphenopalatine a.",
"Sphenopalatine a. คือหมายเลข 3 (Nasal cavity lateral wall + septum)"
]
],
"ap": "<b>Anterior tympanic a.</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>10</b> คืออะไร?",
"o": [
[
"Accessory meningeal a.",
"ถูก — มาจาก Maxillary 1st part (หรือจาก MMA); เลี้ยง Trigeminal ganglion, cavernous sinus region, pterygoid muscles"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. คือหมายเลข 17 (ฟันกรามบน/premolar, maxillary sinus mucosa)"
],
[
"Mylohyoid branch",
"Mylohyoid branch คือหมายเลข 16"
],
[
"Buccal (buccinator) a.",
"Buccal (buccinator) a. คือหมายเลข 13"
]
],
"ap": "<b>Accessory meningeal a.</b><br>มาจาก: Maxillary 1st part (หรือจาก MMA)<br>เลี้ยง: Trigeminal ganglion, cavernous sinus region, pterygoid muscles<br>ทางเดิน/รู: Foramen ovale<br>⚠️ ผิดปกติ: Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>11</b> คืออะไร?",
"o": [
[
"Deep auricular a.",
"ถูก — มาจาก Maxillary 1st part; เลี้ยง EAC, tympanic membrane, middle ear"
],
[
"Superficial temporal a.",
"Superficial temporal a. คือหมายเลข 12 (Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.)"
],
[
"Pharyngeal a. (of maxillary)",
"Pharyngeal a. (of maxillary) คือหมายเลข 2 (Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII)"
],
[
"Infraorbital a.",
"Infraorbital a. คือหมายเลข 4 (Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน)"
]
],
"ap": "<b>Anterior tympanic &amp; deep auricular a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: EAC, tympanic membrane, middle ear<br>ทางเดิน/รู: Petrotympanic fissure (anterior tympanic)<br>⚠️ ผิดปกติ: Minor feeder ของ glomus tympanicum",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>12</b> คืออะไร?",
"o": [
[
"Superficial temporal a.",
"ถูก — มาจาก ECA — terminal (เล็กกว่า) ใน parotid; เลี้ยง Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a."
],
[
"Maxillary a. — 1st (mandibular) part",
"Maxillary a. — 1st (mandibular) part คือหมายเลข 19 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
],
[
"Descending palatine a.",
"Descending palatine a. คือหมายเลข 5 (Hard + soft palate (greater/lesser palatine a.))"
],
[
"Posterior superior alveolar a.",
"Posterior superior alveolar a. คือหมายเลข 17 (ฟันกรามบน/premolar, maxillary sinus mucosa)"
]
],
"ap": "<b>Superficial temporal a.</b><br>มาจาก: ECA — terminal (เล็กกว่า) ใน parotid<br>เลี้ยง: Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.<br>ทางเดิน/รู: หน้าหู ข้าม zygomatic arch<br>⚠️ ผิดปกติ: Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass<br>🧠 S",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>13</b> คืออะไร?",
"o": [
[
"Buccal (buccinator) a.",
"ถูก"
],
[
"Maxillary a. — 3rd (pterygopalatine) part",
"Maxillary a. — 3rd (pterygopalatine) part คือหมายเลข 21 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
],
[
"Deep auricular a.",
"Deep auricular a. คือหมายเลข 11 (EAC, tympanic membrane, middle ear)"
],
[
"Maxillary a. — 1st (mandibular) part",
"Maxillary a. — 1st (mandibular) part คือหมายเลข 19 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
]
],
"ap": "<b>Buccal (buccinator) a.</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>14</b> คืออะไร?",
"o": [
[
"Masseteric a.",
"ถูก"
],
[
"Pterygoid branches",
"Pterygoid branches คือหมายเลข 22 (Pharynx ส่วนบน, eustachian tube, sphenoid sinus)"
],
[
"Posterior deep temporal a.",
"Posterior deep temporal a. คือหมายเลข 6"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. คือหมายเลข 10 (Trigeminal ganglion, cavernous sinus region, pterygoid muscles)"
]
],
"ap": "<b>Masseteric a.</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>15</b> คืออะไร?",
"o": [
[
"Inferior alveolar a.",
"ถูก — มาจาก Maxillary 1st part; เลี้ยง ฟันล่าง, mandible, คาง (mental a.); mylohyoid br."
],
[
"Deep auricular a.",
"Deep auricular a. คือหมายเลข 11 (EAC, tympanic membrane, middle ear)"
],
[
"Pterygoid branches",
"Pterygoid branches คือหมายเลข 22 (Pharynx ส่วนบน, eustachian tube, sphenoid sinus)"
],
[
"Masseteric a.",
"Masseteric a. คือหมายเลข 14"
]
],
"ap": "<b>Inferior alveolar a.</b><br>มาจาก: Maxillary 1st part<br>เลี้ยง: ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.<br>ทางเดิน/รู: Mandibular foramen → mandibular canal → mental foramen<br>⚠️ ผิดปกติ: Bleeding หลัง mandibular surgery/extraction<br>🧠 1st part = dura + ฟันล่าง",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>16</b> คืออะไร?",
"o": [
[
"Mylohyoid branch",
"ถูก"
],
[
"Descending palatine a.",
"Descending palatine a. คือหมายเลข 5 (Hard + soft palate (greater/lesser palatine a.))"
],
[
"Maxillary a. — 1st (mandibular) part",
"Maxillary a. — 1st (mandibular) part คือหมายเลข 19 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. คือหมายเลข 10 (Trigeminal ganglion, cavernous sinus region, pterygoid muscles)"
]
],
"ap": "<b>Mylohyoid branch</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>17</b> คืออะไร?",
"o": [
[
"Posterior superior alveolar a.",
"ถูก — มาจาก Maxillary 3rd (pterygopalatine) part; เลี้ยง ฟันกรามบน/premolar, maxillary sinus mucosa"
],
[
"Inferior alveolar a.",
"Inferior alveolar a. คือหมายเลข 15 (ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.)"
],
[
"Infraorbital a.",
"Infraorbital a. คือหมายเลข 4 (Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน)"
],
[
"Superficial temporal a.",
"Superficial temporal a. คือหมายเลข 12 (Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.)"
]
],
"ap": "<b>Posterior superior alveolar a.</b><br>มาจาก: Maxillary 3rd (pterygopalatine) part<br>เลี้ยง: ฟันกรามบน/premolar, maxillary sinus mucosa<br>ทางเดิน/รู: Alveolar foramina ที่ maxillary tuberosity<br>⚠️ ผิดปกติ: Bleeding ใน maxillary sinus surgery<br>🧠 3rd part = ตามแขนงของ V2",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>18</b> คืออะไร?",
"o": [
[
"External carotid a.",
"ถูก"
],
[
"Middle meningeal a.",
"Middle meningeal a. คือหมายเลข 8 (Dura middle cranial fossa + convexity, calvarium)"
],
[
"Accessory meningeal a.",
"Accessory meningeal a. คือหมายเลข 10 (Trigeminal ganglion, cavernous sinus region, pterygoid muscles)"
],
[
"Deep auricular a.",
"Deep auricular a. คือหมายเลข 11 (EAC, tympanic membrane, middle ear)"
]
],
"ap": "<b>External carotid a.</b>",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>19</b> คืออะไร?",
"o": [
[
"Maxillary a. — 1st (mandibular) part",
"ถูก — มาจาก ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle; เลี้ยง Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)"
],
[
"External carotid a.",
"External carotid a. คือหมายเลข 18"
],
[
"Mylohyoid branch",
"Mylohyoid branch คือหมายเลข 16"
],
[
"Pterygoid branches",
"Pterygoid branches คือหมายเลข 22 (Pharynx ส่วนบน, eustachian tube, sphenoid sinus)"
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>20</b> คืออะไร?",
"o": [
[
"Maxillary a. — 2nd (pterygoid) part",
"ถูก — มาจาก ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle; เลี้ยง Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)"
],
[
"Anterior deep temporal a.",
"Anterior deep temporal a. คือหมายเลข 7"
],
[
"Middle meningeal a.",
"Middle meningeal a. คือหมายเลข 8 (Dura middle cranial fossa + convexity, calvarium)"
],
[
"Maxillary a. — 1st (mandibular) part",
"Maxillary a. — 1st (mandibular) part คือหมายเลข 19 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>21</b> คืออะไร?",
"o": [
[
"Maxillary a. — 3rd (pterygopalatine) part",
"ถูก — มาจาก ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle; เลี้ยง Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)"
],
[
"Sphenopalatine a.",
"Sphenopalatine a. คือหมายเลข 3 (Nasal cavity lateral wall + septum)"
],
[
"Maxillary a. — 1st (mandibular) part",
"Maxillary a. — 1st (mandibular) part คือหมายเลข 19 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
],
[
"Inferior alveolar a.",
"Inferior alveolar a. คือหมายเลข 15 (ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.)"
]
],
"ap": "<b>Maxillary a.</b><br>มาจาก: ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle<br>เลี้ยง: Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)<br>ทางเดิน/รู: Infratemporal → pterygopalatine fossa<br>⚠️ ผิดปกติ: Posterior epistaxis → embolize distal maxillary/sphenopalatine<br>🧠 M — 3 parts รอบ lateral pterygoid",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>22</b> คืออะไร?",
"o": [
[
"Pterygoid branches",
"ถูก — มาจาก Maxillary 3rd part (หรือ petrous ICA); เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Pharyngeal a. (of maxillary)",
"Pharyngeal a. (of maxillary) คือหมายเลข 2 (Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII)"
],
[
"External carotid a.",
"External carotid a. คือหมายเลข 18"
],
[
"Maxillary a. — 1st (mandibular) part",
"Maxillary a. — 1st (mandibular) part คือหมายเลข 19 (Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA))"
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Maxillary a. plan): หมายเลข <b>23</b> คืออะไร?",
"o": [
[
"Pterygoid branches",
"ถูก — มาจาก Maxillary 3rd part (หรือ petrous ICA); เลี้ยง Pharynx ส่วนบน, eustachian tube, sphenoid sinus"
],
[
"Sphenopalatine a.",
"Sphenopalatine a. คือหมายเลข 3 (Nasal cavity lateral wall + septum)"
],
[
"Descending palatine a.",
"Descending palatine a. คือหมายเลข 5 (Hard + soft palate (greater/lesser palatine a.))"
],
[
"Posterior deep temporal a.",
"Posterior deep temporal a. คือหมายเลข 6"
]
],
"ap": "<b>Artery of pterygoid canal (vidian a.)</b><br>มาจาก: Maxillary 3rd part (หรือ petrous ICA)<br>เลี้ยง: Pharynx ส่วนบน, eustachian tube, sphenoid sinus<br>ทางเดิน/รู: Pterygoid (vidian) canal<br>⚠️ ผิดปกติ: ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA",
"img": "gm511"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Dorsal nasal a.",
"ถูก — มาจาก Ophthalmic a. — terminal; เลี้ยง สันจมูก, lacrimal sac"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. คือหมายเลข 6 (Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa)"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a. คือหมายเลข 5 (Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.)"
],
[
"Lacrimal a.",
"Lacrimal a. คือหมายเลข 9 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
]
],
"ap": "<b>Dorsal nasal a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: สันจมูก, lacrimal sac<br>ทางเดิน/รู: ออกเหนือ medial palpebral ligament<br>⚠️ ผิดปกติ: Anastomosis กับ angular a. (facial) → ECA–ICA",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Medial palpebral a.",
"ถูก"
],
[
"Central retinal a.",
"Central retinal a. คือหมายเลข 8 (Inner retina — end artery)"
],
[
"Zygomatic branches of lacrimal a.",
"Zygomatic branches of lacrimal a. คือหมายเลข 7 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
],
[
"Lacrimal a.",
"Lacrimal a. คือหมายเลข 9 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
]
],
"ap": "<b>Medial palpebral a.</b>",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Supratrochlear (frontal) a.",
"ถูก — มาจาก Ophthalmic a. — terminal; เลี้ยง หน้าผาก medial"
],
[
"Muscular branches",
"Muscular branches คือหมายเลข 10 (กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator)"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. คือหมายเลข 6 (Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa)"
],
[
"Medial palpebral a.",
"Medial palpebral a. คือหมายเลข 2"
]
],
"ap": "<b>Supratrochlear (frontal) a.</b><br>มาจาก: Ophthalmic a. — terminal<br>เลี้ยง: หน้าผาก medial<br>ทางเดิน/รู: ขอบบน orbit ด้าน medial<br>⚠️ ผิดปกติ: Anastomosis กับ STA; donor flap หน้าผาก",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Supraorbital a.",
"ถูก — มาจาก Ophthalmic a.; เลี้ยง หน้าผาก, scalp, upper eyelid"
],
[
"Muscular branches",
"Muscular branches คือหมายเลข 10 (กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator)"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. คือหมายเลข 6 (Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa)"
],
[
"Central retinal a.",
"Central retinal a. คือหมายเลข 8 (Inner retina — end artery)"
]
],
"ap": "<b>Supraorbital a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: หน้าผาก, scalp, upper eyelid<br>ทางเดิน/รู: Supraorbital notch/foramen<br>⚠️ ผิดปกติ: Anastomosis กับ STA (ECA–ICA collateral)",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Anterior ethmoidal a.",
"ถูก — มาจาก Ophthalmic a.; เลี้ยง Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a."
],
[
"Ciliary arteries",
"Ciliary arteries คือหมายเลข 13 (Choroid, ciliary body, iris, optic disc)"
],
[
"Zygomatic branches of lacrimal a.",
"Zygomatic branches of lacrimal a. คือหมายเลข 7 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
],
[
"Ophthalmic a.",
"Ophthalmic a. คือหมายเลข 11 (Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa)"
]
],
"ap": "<b>Anterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.<br>ทางเดิน/รู: Anterior ethmoidal foramen → cribriform plate<br>⚠️ ผิดปกติ: Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>6</b> คืออะไร?",
"o": [
[
"Posterior ethmoidal a.",
"ถูก — มาจาก Ophthalmic a.; เลี้ยง Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa"
],
[
"Lacrimal a.",
"Lacrimal a. คือหมายเลข 9 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
],
[
"Zygomatic branches of lacrimal a.",
"Zygomatic branches of lacrimal a. คือหมายเลข 7 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
],
[
"Anterior ethmoidal a.",
"Anterior ethmoidal a. คือหมายเลข 5 (Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.)"
]
],
"ap": "<b>Posterior ethmoidal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa<br>ทางเดิน/รู: Posterior ethmoidal foramen<br>⚠️ ผิดปกติ: Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>7</b> คืออะไร?",
"o": [
[
"Zygomatic branches of lacrimal a.",
"ถูก — มาจาก Ophthalmic a.; เลี้ยง Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches"
],
[
"Supraorbital a.",
"Supraorbital a. คือหมายเลข 4 (หน้าผาก, scalp, upper eyelid)"
],
[
"Muscular branches",
"Muscular branches คือหมายเลข 10 (กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator)"
],
[
"Ciliary arteries",
"Ciliary arteries คือหมายเลข 13 (Choroid, ciliary body, iris, optic disc)"
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>8</b> คืออะไร?",
"o": [
[
"Central retinal a.",
"ถูก — มาจาก Ophthalmic a. (branch แรก ๆ); เลี้ยง Inner retina — end artery"
],
[
"Dorsal nasal a.",
"Dorsal nasal a. คือหมายเลข 1 (สันจมูก, lacrimal sac)"
],
[
"Lacrimal a.",
"Lacrimal a. คือหมายเลข 9 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
],
[
"Ophthalmic a.",
"Ophthalmic a. คือหมายเลข 11 (Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa)"
]
],
"ap": "<b>Central retinal a.</b><br>มาจาก: Ophthalmic a. (branch แรก ๆ)<br>เลี้ยง: Inner retina — end artery<br>ทางเดิน/รู: เข้า optic nerve ~1 cm หลัง globe<br>⚠️ ผิดปกติ: CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>9</b> คืออะไร?",
"o": [
[
"Lacrimal a.",
"ถูก — มาจาก Ophthalmic a.; เลี้ยง Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches"
],
[
"Central retinal a.",
"Central retinal a. คือหมายเลข 8 (Inner retina — end artery)"
],
[
"Supraorbital a.",
"Supraorbital a. คือหมายเลข 4 (หน้าผาก, scalp, upper eyelid)"
],
[
"Ciliary arteries",
"Ciliary arteries คือหมายเลข 13 (Choroid, ciliary body, iris, optic disc)"
]
],
"ap": "<b>Lacrimal a.</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches<br>ทางเดิน/รู: วิ่งตามขอบบนของ lateral rectus<br>⚠️ ผิดปกติ: Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>10</b> คืออะไร?",
"o": [
[
"Muscular branches",
"ถูก — มาจาก Maxillary 2nd (pterygoid) part; เลี้ยง กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator"
],
[
"Internal carotid a.",
"Internal carotid a. คือหมายเลข 12 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
],
[
"Dorsal nasal a.",
"Dorsal nasal a. คือหมายเลข 1 (สันจมูก, lacrimal sac)"
],
[
"Supraorbital a.",
"Supraorbital a. คือหมายเลข 4 (หน้าผาก, scalp, upper eyelid)"
]
],
"ap": "<b>Muscular branches of 2nd part</b><br>มาจาก: Maxillary 2nd (pterygoid) part<br>เลี้ยง: กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator<br>⚠️ ผิดปกติ: Feeder masticator space tumor/AVM<br>🧠 2nd part = กล้ามเนื้อเคี้ยว",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>11</b> คืออะไร?",
"o": [
[
"Ophthalmic a.",
"ถูก — มาจาก ICA C6 — branch intradural แรก, ใต้ optic nerve; เลี้ยง Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa"
],
[
"Supraorbital a.",
"Supraorbital a. คือหมายเลข 4 (หน้าผาก, scalp, upper eyelid)"
],
[
"Central retinal a.",
"Central retinal a. คือหมายเลข 8 (Inner retina — end artery)"
],
[
"Muscular branches",
"Muscular branches คือหมายเลข 10 (กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator)"
]
],
"ap": "<b>Ophthalmic a.</b><br>มาจาก: ICA C6 — branch intradural แรก, ใต้ optic nerve<br>เลี้ยง: Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa<br>ทางเดิน/รู: Optic canal (ใต้ optic nerve)<br>⚠️ ผิดปกติ: Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>12</b> คืออะไร?",
"o": [
[
"Internal carotid a.",
"ถูก — มาจาก CCA bifurcation (C3–C4), posterolateral; เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
],
[
"Supratrochlear (frontal) a.",
"Supratrochlear (frontal) a. คือหมายเลข 3 (หน้าผาก medial)"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. คือหมายเลข 6 (Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa)"
],
[
"Lacrimal a.",
"Lacrimal a. คือหมายเลข 9 (Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches)"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Ophthalmic a.): หมายเลข <b>13</b> คืออะไร?",
"o": [
[
"Ciliary arteries",
"ถูก — มาจาก Ophthalmic a.; เลี้ยง Choroid, ciliary body, iris, optic disc"
],
[
"Medial palpebral a.",
"Medial palpebral a. คือหมายเลข 2"
],
[
"Muscular branches",
"Muscular branches คือหมายเลข 10 (กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator)"
],
[
"Posterior ethmoidal a.",
"Posterior ethmoidal a. คือหมายเลข 6 (Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa)"
]
],
"ap": "<b>Posterior ciliary arteries</b><br>มาจาก: Ophthalmic a.<br>เลี้ยง: Choroid, ciliary body, iris, optic disc<br>ทางเดิน/รู: เจาะ sclera รอบ optic nerve<br>⚠️ ผิดปกติ: Occlusion → arteritic AION (GCA)",
"img": "gm514"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Angular a.",
"ถูก — Medial canthus → Facial vein / SOV (สองทาง)"
],
[
"Zygomatico-orbital a.",
"Zygomatico-orbital a. คือหมายเลข 8"
],
[
"Frontal branch of STA",
"Frontal branch of STA คือหมายเลข 6"
],
[
"Parietal branch of STA",
"Parietal branch of STA คือหมายเลข 10"
]
],
"ap": "<b>Angular vein</b><br>ตำแหน่ง: Medial canthus<br>รับจาก: Supratrochlear + supraorbital veins<br>ระบายไป: Facial vein / SOV (สองทาง)<br>⚠️ ผิดปกติ: Valveless connection face ↔ cavernous sinus",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Lateral nasal a.",
"ถูก"
],
[
"Transverse facial a.",
"Transverse facial a. คือหมายเลข 9 (ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.)"
],
[
"Middle temporal a.",
"Middle temporal a. คือหมายเลข 7"
],
[
"Inferior labial a.",
"Inferior labial a. คือหมายเลข 5"
]
],
"ap": "<b>Lateral nasal a.</b>",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Septal branch (of superior labial)",
"ถูก — Septum pellucidum → Foramen of Monro → ICV"
],
[
"Middle temporal a.",
"Middle temporal a. คือหมายเลข 7"
],
[
"Transverse facial a.",
"Transverse facial a. คือหมายเลข 9 (ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.)"
],
[
"Lateral nasal a.",
"Lateral nasal a. คือหมายเลข 2"
]
],
"ap": "<b>Septal vein</b><br>ตำแหน่ง: Septum pellucidum<br>รับจาก: Frontal horn, septum, genu CC<br>ระบายไป: Foramen of Monro → ICV<br>⚠️ ผิดปกติ: Landmark สำหรับ venous angle",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Superior labial a.",
"ถูก"
],
[
"Inferior labial a.",
"Inferior labial a. คือหมายเลข 5"
],
[
"Zygomatico-orbital a.",
"Zygomatico-orbital a. คือหมายเลข 8"
],
[
"Angular a.",
"Angular a. คือหมายเลข 1 (Medial canthus)"
]
],
"ap": "<b>Superior labial a.</b>",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Inferior labial a.",
"ถูก"
],
[
"Zygomatico-orbital a.",
"Zygomatico-orbital a. คือหมายเลข 8"
],
[
"Angular a.",
"Angular a. คือหมายเลข 1 (Medial canthus)"
],
[
"Transverse facial a.",
"Transverse facial a. คือหมายเลข 9 (ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.)"
]
],
"ap": "<b>Inferior labial a.</b>",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>6</b> คืออะไร?",
"o": [
[
"Frontal branch of STA",
"ถูก"
],
[
"Zygomatico-orbital a.",
"Zygomatico-orbital a. คือหมายเลข 8"
],
[
"Parietal branch of STA",
"Parietal branch of STA คือหมายเลข 10"
],
[
"Superior labial a.",
"Superior labial a. คือหมายเลข 4"
]
],
"ap": "<b>Frontal branch of STA</b>",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>7</b> คืออะไร?",
"o": [
[
"Middle temporal a.",
"ถูก"
],
[
"Septal branch (of superior labial)",
"Septal branch (of superior labial) คือหมายเลข 3 (Septum pellucidum)"
],
[
"Transverse facial a.",
"Transverse facial a. คือหมายเลข 9 (ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.)"
],
[
"Angular a.",
"Angular a. คือหมายเลข 1 (Medial canthus)"
]
],
"ap": "<b>Middle temporal a.</b>",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>8</b> คืออะไร?",
"o": [
[
"Zygomatico-orbital a.",
"ถูก"
],
[
"Transverse facial a.",
"Transverse facial a. คือหมายเลข 9 (ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.)"
],
[
"Septal branch (of superior labial)",
"Septal branch (of superior labial) คือหมายเลข 3 (Septum pellucidum)"
],
[
"Middle temporal a.",
"Middle temporal a. คือหมายเลข 7"
]
],
"ap": "<b>Zygomatico-orbital a.</b>",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>9</b> คืออะไร?",
"o": [
[
"Transverse facial a.",
"ถูก — มาจาก ECA — anterior (เหนือ lingual); เลี้ยง ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a."
],
[
"Frontal branch of STA",
"Frontal branch of STA คือหมายเลข 6"
],
[
"Middle temporal a.",
"Middle temporal a. คือหมายเลข 7"
],
[
"Lateral nasal a.",
"Lateral nasal a. คือหมายเลข 2"
]
],
"ap": "<b>Facial a.</b><br>มาจาก: ECA — anterior (เหนือ lingual)<br>เลี้ยง: ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.<br>ทางเดิน/รู: ข้ามขอบ mandible หน้า masseter<br>⚠️ ผิดปกติ: Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed<br>🧠 F",
"img": "gm508"
},
{
"p": "a",
"t": "Picture ID",
"q": "ภาพ (Arteries of face &amp; scalp): หมายเลข <b>10</b> คืออะไร?",
"o": [
[
"Parietal branch of STA",
"ถูก"
],
[
"Septal branch (of superior labial)",
"Septal branch (of superior labial) คือหมายเลข 3 (Septum pellucidum)"
],
[
"Frontal branch of STA",
"Frontal branch of STA คือหมายเลข 6"
],
[
"Angular a.",
"Angular a. คือหมายเลข 1 (Medial canthus)"
]
],
"ap": "<b>Parietal branch of STA</b>",
"img": "gm508"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Superior sagittal sinus",
"ถูก — ขอบยึดบนของ falx cerebri → Confluence → มักไป right transverse"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 6 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Sigmoid sinus",
"Sigmoid sinus คือหมายเลข 10 (ร่อง S-shape หลัง mastoid)"
],
[
"Internal jugular vein",
"Internal jugular vein คือหมายเลข 11 (Carotid sheath — lateral ต่อ ICA/CCA)"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Inferior sagittal sinus",
"ถูก — ขอบล่าง (free edge) ของ falx → Straight sinus (รวมกับ vein of Galen)"
],
[
"Straight sinus",
"Straight sinus คือหมายเลข 3 (รอยต่อ falx–tentorium)"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 4 (Orbit บน (ผ่าน SOF))"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus คือหมายเลข 9 (ขอบบน petrous ridge (ขอบยึด tentorium))"
]
],
"ap": "<b>Inferior sagittal sinus (ISS)</b><br>ตำแหน่ง: ขอบล่าง (free edge) ของ falx<br>รับจาก: Medial hemisphere, falx, CC<br>ระบายไป: Straight sinus (รวมกับ vein of Galen)<br>⚠️ ผิดปกติ: พบ thrombosis ร่วม deep CVT",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Straight sinus",
"ถูก — รอยต่อ falx–tentorium → Confluence → มักไป left transverse"
],
[
"Confluence of sinuses (torcular Herophili)",
"Confluence of sinuses (torcular Herophili) คือหมายเลข 5 (Internal occipital protuberance)"
],
[
"Internal jugular vein",
"Internal jugular vein คือหมายเลข 11 (Carotid sheath — lateral ต่อ ICA/CCA)"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 6 (ข้าง sella turcica ทั้ง 2 ข้าง)"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Superior ophthalmic vein",
"ถูก — Orbit บน (ผ่าน SOF) → Cavernous sinus"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 6 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus คือหมายเลข 9 (ขอบบน petrous ridge (ขอบยึด tentorium))"
],
[
"Superior sagittal sinus",
"Superior sagittal sinus คือหมายเลข 1 (ขอบยึดบนของ falx cerebri)"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Confluence of sinuses (torcular Herophili)",
"ถูก — Internal occipital protuberance → Transverse sinuses ทั้ง 2 ข้าง"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 6 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Transverse sinus",
"Transverse sinus คือหมายเลข 7 (Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma)"
],
[
"Internal jugular vein",
"Internal jugular vein คือหมายเลข 11 (Carotid sheath — lateral ต่อ ICA/CCA)"
]
],
"ap": "<b>Confluence of sinuses (torcular Herophili)</b><br>ตำแหน่ง: Internal occipital protuberance<br>รับจาก: SSS + straight + occipital sinus<br>ระบายไป: Transverse sinuses ทั้ง 2 ข้าง<br>⚠️ ผิดปกติ: Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>6</b> คืออะไร?",
"o": [
[
"Cavernous sinus",
"ถูก — ข้าง sella turcica ทั้ง 2 ข้าง → Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus"
],
[
"Sigmoid sinus",
"Sigmoid sinus คือหมายเลข 10 (ร่อง S-shape หลัง mastoid)"
],
[
"Superior petrosal sinus",
"Superior petrosal sinus คือหมายเลข 9 (ขอบบน petrous ridge (ขอบยึด tentorium))"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 4 (Orbit บน (ผ่าน SOF))"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>7</b> คืออะไร?",
"o": [
[
"Transverse sinus",
"ถูก — มาจาก Superficial temporal a. (ใน parotid); เลี้ยง Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 4 (Orbit บน (ผ่าน SOF))"
],
[
"Sigmoid sinus",
"Sigmoid sinus คือหมายเลข 10 (ร่อง S-shape หลัง mastoid)"
],
[
"Inferior petrosal sinus",
"Inferior petrosal sinus คือหมายเลข 8 (Petro-occipital fissure)"
]
],
"ap": "<b>Transverse facial a.</b><br>มาจาก: Superficial temporal a. (ใน parotid)<br>เลี้ยง: Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma<br>ทางเดิน/รู: ขนาน zygomatic arch<br>⚠️ ผิดปกติ: Feeder parotid/facial vascular malformation",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>8</b> คืออะไร?",
"o": [
[
"Inferior petrosal sinus",
"ถูก — Petro-occipital fissure → IJV ที่ jugular bulb"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 4 (Orbit บน (ผ่าน SOF))"
],
[
"Inferior sagittal sinus",
"Inferior sagittal sinus คือหมายเลข 2 (ขอบล่าง (free edge) ของ falx)"
],
[
"Straight sinus",
"Straight sinus คือหมายเลข 3 (รอยต่อ falx–tentorium)"
]
],
"ap": "<b>Inferior petrosal sinus</b><br>ตำแหน่ง: Petro-occipital fissure<br>รับจาก: Cavernous sinus, internal auditory veins<br>ระบายไป: IJV ที่ jugular bulb<br>ผ่านรู: Jugular foramen (pars nervosa)<br>⚠️ ผิดปกติ: ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>9</b> คืออะไร?",
"o": [
[
"Superior petrosal sinus",
"ถูก — ขอบบน petrous ridge (ขอบยึด tentorium) → Transverse–sigmoid junction (จาก cavernous)"
],
[
"Internal jugular vein",
"Internal jugular vein คือหมายเลข 11 (Carotid sheath — lateral ต่อ ICA/CCA)"
],
[
"Straight sinus",
"Straight sinus คือหมายเลข 3 (รอยต่อ falx–tentorium)"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 6 (ข้าง sella turcica ทั้ง 2 ข้าง)"
]
],
"ap": "<b>Superior petrosal sinus</b><br>ตำแหน่ง: ขอบบน petrous ridge (ขอบยึด tentorium)<br>รับจาก: Petrosal vein (Dandy), cerebellar &amp; tympanic veins<br>ระบายไป: Transverse–sigmoid junction (จาก cavernous)<br>⚠️ ผิดปกติ: Drainage ของ CPA; route ของ DAVF ที่ petrous apex",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>10</b> คืออะไร?",
"o": [
[
"Sigmoid sinus",
"ถูก — ร่อง S-shape หลัง mastoid → Jugular bulb → IJV (jugular foramen)"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 4 (Orbit บน (ผ่าน SOF))"
],
[
"Inferior sagittal sinus",
"Inferior sagittal sinus คือหมายเลข 2 (ขอบล่าง (free edge) ของ falx)"
],
[
"Straight sinus",
"Straight sinus คือหมายเลข 3 (รอยต่อ falx–tentorium)"
]
],
"ap": "<b>Sigmoid sinus</b><br>ตำแหน่ง: ร่อง S-shape หลัง mastoid<br>รับจาก: Transverse sinus, mastoid emissary, condylar emissary<br>ระบายไป: Jugular bulb → IJV (jugular foramen)<br>ผ่านรู: Jugular foramen (pars vascularis)<br>⚠️ ผิดปกติ: Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Dural sinuses (sagittal)): หมายเลข <b>11</b> คืออะไร?",
"o": [
[
"Internal jugular vein",
"ถูก — Carotid sheath — lateral ต่อ ICA/CCA → รวม subclavian = brachiocephalic vein"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 4 (Orbit บน (ผ่าน SOF))"
],
[
"Superior sagittal sinus",
"Superior sagittal sinus คือหมายเลข 1 (ขอบยึดบนของ falx cerebri)"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 6 (ข้าง sella turcica ทั้ง 2 ข้าง)"
]
],
"ap": "<b>Internal jugular vein (IJV)</b><br>ตำแหน่ง: Carotid sheath — lateral ต่อ ICA/CCA<br>รับจาก: Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins<br>ระบายไป: รวม subclavian = brachiocephalic vein<br>ผ่านรู: Jugular foramen<br>⚠️ ผิดปกติ: Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant",
"img": "gm488"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Sinuses of skull base): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Superior ophthalmic vein",
"ถูก — Orbit บน (ผ่าน SOF) → Cavernous sinus"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus คือหมายเลข 2 (ใต้ lesser wing ของ sphenoid)"
],
[
"Vertebral a.",
"Vertebral a. คือหมายเลข 5 (Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar)"
],
[
"Superior sagittal sinus",
"Superior sagittal sinus คือหมายเลข 4 (ขอบยึดบนของ falx cerebri)"
]
],
"ap": "<b>Superior ophthalmic vein (SOV)</b><br>ตำแหน่ง: Orbit บน (ผ่าน SOF)<br>รับจาก: Angular/supraorbital/nasofrontal veins<br>ระบายไป: Cavernous sinus<br>ผ่านรู: Superior orbital fissure<br>⚠️ ผิดปกติ: SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF",
"img": "gm570"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Sinuses of skull base): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Sphenoparietal sinus",
"ถูก — ใต้ lesser wing ของ sphenoid → Cavernous sinus"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 1 (Orbit บน (ผ่าน SOF))"
],
[
"Superior sagittal sinus",
"Superior sagittal sinus คือหมายเลข 4 (ขอบยึดบนของ falx cerebri)"
],
[
"Vertebral a.",
"Vertebral a. คือหมายเลข 5 (Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar)"
]
],
"ap": "<b>Sphenoparietal sinus</b><br>ตำแหน่ง: ใต้ lesser wing ของ sphenoid<br>รับจาก: SMCV, meningeal veins<br>ระบายไป: Cavernous sinus<br>⚠️ ผิดปกติ: Drain ของ SMCV เข้า cavernous",
"img": "gm570"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Sinuses of skull base): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Straight sinus (end, at confluence)",
"ถูก — รอยต่อ falx–tentorium → Confluence → มักไป left transverse"
],
[
"Vertebral a.",
"Vertebral a. คือหมายเลข 5 (Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar)"
],
[
"Superior sagittal sinus",
"Superior sagittal sinus คือหมายเลข 4 (ขอบยึดบนของ falx cerebri)"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus คือหมายเลข 2 (ใต้ lesser wing ของ sphenoid)"
]
],
"ap": "<b>Straight sinus</b><br>ตำแหน่ง: รอยต่อ falx–tentorium<br>รับจาก: ISS + vein of Galen<br>ระบายไป: Confluence → มักไป left transverse<br>⚠️ ผิดปกติ: Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant",
"img": "gm570"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Sinuses of skull base): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Superior sagittal sinus",
"ถูก — ขอบยึดบนของ falx cerebri → Confluence → มักไป right transverse"
],
[
"Straight sinus (end, at confluence)",
"Straight sinus (end, at confluence) คือหมายเลข 3 (รอยต่อ falx–tentorium)"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 1 (Orbit บน (ผ่าน SOF))"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus คือหมายเลข 2 (ใต้ lesser wing ของ sphenoid)"
]
],
"ap": "<b>Superior sagittal sinus (SSS)</b><br>ตำแหน่ง: ขอบยึดบนของ falx cerebri<br>รับจาก: Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary<br>ระบายไป: Confluence → มักไป right transverse<br>⚠️ ผิดปกติ: SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign<br>🧠 S-T-T-S-J",
"img": "gm570"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Sinuses of skull base): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Vertebral a.",
"ถูก — มาจาก Subclavian a. — branch แรก (ทั้ง 2 ข้าง); เลี้ยง Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar"
],
[
"Straight sinus (end, at confluence)",
"Straight sinus (end, at confluence) คือหมายเลข 3 (รอยต่อ falx–tentorium)"
],
[
"Sphenoparietal sinus",
"Sphenoparietal sinus คือหมายเลข 2 (ใต้ lesser wing ของ sphenoid)"
],
[
"Superior ophthalmic vein",
"Superior ophthalmic vein คือหมายเลข 1 (Orbit บน (ผ่าน SOF))"
]
],
"ap": "<b>Vertebral a.</b><br>มาจาก: Subclavian a. — branch แรก (ทั้ง 2 ข้าง)<br>เลี้ยง: Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar<br>ทางเดิน/รู: Transverse foramina C6→C1 → foramen magnum<br>⚠️ ผิดปกติ: Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant<br>🧠 V1 origin→C6 · V2 foramina · V3 รอบ C1 · V4 intradural",
"img": "gm570"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>1</b> คืออะไร?",
"o": [
[
"Internal carotid a. (cavernous)",
"ถูก — มาจาก CCA bifurcation (C3–C4), posterolateral; เลี้ยง Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)"
],
[
"Ophthalmic nerve (V1)",
"Ophthalmic nerve (V1) คือหมายเลข 5"
],
[
"Maxillary nerve (V2)",
"Maxillary nerve (V2) คือหมายเลข 7"
],
[
"Oculomotor nerve (CN III)",
"Oculomotor nerve (CN III) คือหมายเลข 3"
]
],
"ap": "<b>Internal carotid a. (ICA)</b><br>มาจาก: CCA bifurcation (C3–C4), posterolateral<br>เลี้ยง: Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)<br>ทางเดิน/รู: Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus<br>⚠️ ผิดปกติ: ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner<br>🧠 C1–C7: Called P L C C O C",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>2</b> คืออะไร?",
"o": [
[
"Cavernous sinus",
"ถูก — ข้าง sella turcica ทั้ง 2 ข้าง → Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus"
],
[
"Ophthalmic nerve (V1)",
"Ophthalmic nerve (V1) คือหมายเลข 5"
],
[
"Maxillary nerve (V2)",
"Maxillary nerve (V2) คือหมายเลข 7"
],
[
"Trochlear nerve (CN IV)",
"Trochlear nerve (CN IV) คือหมายเลข 4"
]
],
"ap": "<b>Cavernous sinus</b><br>ตำแหน่ง: ข้าง sella turcica ทั้ง 2 ข้าง<br>รับจาก: SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall<br>ระบายไป: Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus<br>⚠️ ผิดปกติ: CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>3</b> คืออะไร?",
"o": [
[
"Oculomotor nerve (CN III)",
"ถูก"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 2 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Trochlear nerve (CN IV)",
"Trochlear nerve (CN IV) คือหมายเลข 4"
],
[
"Maxillary nerve (V2)",
"Maxillary nerve (V2) คือหมายเลข 7"
]
],
"ap": "<b>Oculomotor nerve (CN III)</b>",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>4</b> คืออะไร?",
"o": [
[
"Trochlear nerve (CN IV)",
"ถูก"
],
[
"Abducens nerve (CN VI)",
"Abducens nerve (CN VI) คือหมายเลข 6"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 2 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Maxillary nerve (V2)",
"Maxillary nerve (V2) คือหมายเลข 7"
]
],
"ap": "<b>Trochlear nerve (CN IV)</b>",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>5</b> คืออะไร?",
"o": [
[
"Ophthalmic nerve (V1)",
"ถูก"
],
[
"Internal carotid a. (cavernous)",
"Internal carotid a. (cavernous) คือหมายเลข 1 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 2 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Oculomotor nerve (CN III)",
"Oculomotor nerve (CN III) คือหมายเลข 3"
]
],
"ap": "<b>Ophthalmic nerve (V1)</b>",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>6</b> คืออะไร?",
"o": [
[
"Abducens nerve (CN VI)",
"ถูก"
],
[
"Maxillary nerve (V2)",
"Maxillary nerve (V2) คือหมายเลข 7"
],
[
"Ophthalmic nerve (V1)",
"Ophthalmic nerve (V1) คือหมายเลข 5"
],
[
"Internal carotid a. (cavernous)",
"Internal carotid a. (cavernous) คือหมายเลข 1 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
]
],
"ap": "<b>Abducens nerve (CN VI)</b>",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>7</b> คืออะไร?",
"o": [
[
"Maxillary nerve (V2)",
"ถูก"
],
[
"Ophthalmic nerve (V1)",
"Ophthalmic nerve (V1) คือหมายเลข 5"
],
[
"Abducens nerve (CN VI)",
"Abducens nerve (CN VI) คือหมายเลข 6"
],
[
"Internal carotid a. (cavernous)",
"Internal carotid a. (cavernous) คือหมายเลข 1 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
]
],
"ap": "<b>Maxillary nerve (V2)</b>",
"img": "gm571"
},
{
"p": "n",
"t": "Picture ID",
"q": "ภาพ (Cavernous sinus (coronal)): หมายเลข <b>8</b> คืออะไร?",
"o": [
[
"Sphenoid sinus",
"ถูก"
],
[
"Abducens nerve (CN VI)",
"Abducens nerve (CN VI) คือหมายเลข 6"
],
[
"Cavernous sinus",
"Cavernous sinus คือหมายเลข 2 (ข้าง sella turcica ทั้ง 2 ข้าง)"
],
[
"Internal carotid a. (cavernous)",
"Internal carotid a. (cavernous) คือหมายเลข 1 (Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom))"
]
],
"ap": "<b>Sphenoid sinus</b>",
"img": "gm571"
}
];

const IMG={
chiari1:{tag:"MRI · Sag T2",cap:"Chiari I: tonsils ต่ำกว่า foramen magnum, รูป peg-like",cr:"Frank Gaillard, Radiopaedia.org, rID 29929"},
chiari2:{tag:"MRI · Sag T2 (neonate)",cap:"Chiari II: posterior fossa เล็ก + myelomeningocele",cr:"Kabil kumar Loganathan, Radiopaedia.org, rID 38985"},
percheron:{tag:"CT · Axial",cap:"Artery of Percheron infarct: hypodensity ที่ paramedian thalamus ทั้ง 2 ข้าง",cr:"Andrei Dumitrescu, Radiopaedia.org, rID 75241"},
ccm:{tag:"MRI · SWI",cap:"Cavernous malformation: blooming ชัดบน SWI",cr:"Alice Palhano Mota, Radiopaedia.org, rID 247710"},
dva:{tag:"MRI · SWI",cap:"DVA: veins เล็กๆ รวมเข้า collector vein (caput medusae) ที่ frontal lobe ขวา",cr:"Neil Lall, Radiopaedia.org, rID 46258"},
ms:{tag:"MRI · Sag FLAIR",cap:"MS: Dawson fingers ตั้งฉากกับ lateral ventricle",cr:"Frank Gaillard, Radiopaedia.org, rID 35916"},
psp:{tag:"MRI · Sag T2",cap:"PSP: midbrain ฝ่อ, pons ปกติ = hummingbird sign",cr:"Gustavo Aguiar, Radiopaedia.org, rID 67211"},
msa:{tag:"MRI · Ax T2 (pons)",cap:"MSA-C: hot cross bun sign ใน pons",cr:"Dalia Ibrahim, Radiopaedia.org, rID 228281"},
cjd:{tag:"MRI · DWI",cap:"CJD: DWI สว่างที่ caudate + putamen (และ cortex)",cr:"Frank Gaillard, Radiopaedia.org, rID 43677"},
vs:{tag:"MRI · Ax T1+C",cap:"Vestibular schwannoma: CPA + IAC = ice-cream cone",cr:"Radiopaedia.org case “Acoustic neuroma” (acoustic-neuroma-5)"},
cbt:{tag:"CTA · 3D VR",cap:"Carotid body tumor: ก้อนที่ bifurcation ถ่าง ICA–ECA (lyre sign)",cr:"Ammar Haouimi, Radiopaedia.org, rID 170318"},
ip:{tag:"MRI · Cor T1+C",cap:"Inverted papilloma: convoluted cerebriform pattern",cr:"Derek Smith, Radiopaedia.org, rID 92723"},
sih:{tag:"MRI · Sag T1+C",cap:"Intracranial hypotension: brain sagging + pachymeningeal enhancement",cr:"Hidayatullah Hamidi, Radiopaedia.org, rID 177055"},
ted:{tag:"CT · Coronal",cap:"Thyroid eye disease: muscle belly โตหลายมัด 2 ข้าง",cr:"Frank Gaillard, Radiopaedia.org, rID 23140"},
edh:{tag:"CT · Axial",cap:"EDH: biconvex (lens) ที่ frontotemporal",cr:"Ian Bickle, Radiopaedia.org, rID 50659"},
pta:{tag:"MRA · MIP",cap:"Persistent trigeminal artery (ลูกศร): ICA → basilar",cr:"Chris O'Donnell, Radiopaedia.org, rID 18768"},
watershed:{tag:"MRI · DWI",cap:"Internal watershed: จุด restrict เรียงแถวใน centrum semiovale",cr:"Bahman Rasuli, Radiopaedia.org, rID 95332"}
};

const LESSONS={
// ---------- Brain tumor approach ----------
p1:[
{t:"Framework",h:"Systematic approach 7 ขั้น",b:`<ol><li><b>Age</b> — ตัด DDx ได้มากที่สุด</li><li><b>Localization</b> — intra vs extra-axial, compartment, midline crossing</li><li><b>CT/MR characteristics</b> — Ca, fat, cyst, T1, T2, DWI, perfusion</li><li><b>Enhancement</b> — none / homogeneous / patchy / ring</li><li><b>Effect on surroundings</b> — mass effect, edema</li><li><b>Solitary vs multiple</b></li><li><b>Pseudotumor?</b> — abscess, MS, aneurysm, infarct, HSV</li></ol><p class="note">ปกติ tumor = T1 low, T2 high → มองหาข้อยกเว้นเพื่อ narrow DDx</p>`},
{t:"Age",h:"Age",b:`<ul><li>&lt; 2 ปี: choroid plexus papilloma, high-grade astrocytoma (old: anaplastic), teratoma</li><li>เด็ก: ส่วนใหญ่ <b>infratentorial</b> — pilocytic, medulloblastoma, ependymoma, brainstem glioma</li><li>Met ในเด็กพบน้อย → neuroblastoma</li><li>ผู้ใหญ่: ~50% ของ CNS lesions = <b>metastasis</b>; met ~50% เป็นก้อนเดียว</li><li>ผู้ใหญ่ posterior fossa: met ก่อน → hemangioblastoma (primary intra-axial ที่พบบ่อยสุด)</li></ul>`},
{t:"Incidence",h:"Incidence",b:`<ul><li>คลาสสิก: 1/3 met · 1/3 glioma · 1/3 non-glial (ปัจจุบัน met มากกว่า primary)</li><li>Glioma ที่พบบ่อยสุด = astrocytoma; GBM ~50% ของ astrocytoma</li><li>Non-glial ที่พบบ่อยสุด = meningioma</li><li>Adult intra-axial ~75% = met / astrocytoma · extra-axial ~80% = meningioma / schwannoma</li></ul>`},
{t:"Effect",h:"Effect on surroundings",b:`<ul><li><b>Infiltrative</b> (glioma) → ก้อนใหญ่แต่ mass effect น้อย</li><li><b>Expansive</b> (met, meningioma, schwannoma) → mass effect + edema มาก</li></ul>`}
],
p2:[
{t:"Intra vs Extra",h:"Intra- vs extra-axial",b:`<b>Extra-axial signs</b><ul><li>CSF cleft</li><li>vessels ใน SAS ถูกดัน</li><li>gray matter อยู่ระหว่าง mass กับ WM (ถูกดันเข้า)</li><li>SAS กว้างขึ้น</li><li>broad dural base, dural tail</li><li>bony reaction: hyperostosis (meningioma) หรือ bone tumor เอง (chordoma, chondrosarcoma, met)</li></ul><b>Intra-axial</b>: gray matter ล้อมรอบก้อน · CPA extra-axial 90% = schwannoma`,img:["vs"]},
{t:"Local spread",h:"Local spread",b:`<ul><li>Astrocytoma — ตาม WM tracts, not respect lobe boundaries</li><li>Ependymoma (4th V) — บีบออก Magendie → cisterna magna, Luschka → CPA</li><li>Oligodendroglioma — ลง cortex</li></ul>`},
{t:"Seeding",h:"Subarachnoid seeding → MRI spine",b:`Medulloblastoma / pineoblastoma (old: PNET), ependymoma, GBM, lymphoma, oligodendroglioma, choroid plexus papilloma`},
{t:"Midline",h:"Midline crossing (6)",b:`<table><tr><th>โรค</th><th>ข้ามทาง</th></tr><tr><td>GBM</td><td>corpus callosum (butterfly)</td></tr><tr><td>Radiation necrosis</td><td>WM</td></tr><tr><td>Meningioma</td><td>meninges</td></tr><tr><td>Lymphoma</td><td>ใกล้ midline/CC</td></tr><tr><td>Epidermoid</td><td>subarachnoid space</td></tr><tr><td>MS</td><td>CC</td></tr></table>`},
{t:"Multifocal",h:"Multiple lesions & phakomatoses",b:`<ul><li>Met ก่อน</li><li>Primary multifocal: lymphoma, multicentric GBM, gliomatosis cerebri pattern</li><li>Seeding</li><li>Non-tumor: SVD, septic emboli/abscess, MS</li></ul><table><tr><th>Syndrome</th><th>Tumor</th></tr><tr><td>NF1</td><td>optic glioma, astrocytoma</td></tr><tr><td>NF2-SWN</td><td>schwannoma, meningioma, ependymoma</td></tr><tr><td>TSC</td><td>tubers, SEGA, ependymoma</td></tr><tr><td>VHL</td><td>hemangioblastoma</td></tr></table>`},
{t:"Cortical",h:"Cortical-based tumors",b:`Oligodendroglioma · Ganglioglioma · DNET → อาการ seizure<br>Mimics: HSV encephalitis, cerebritis, infarct, post-ictal`}
],
p3:[
{t:"Calcification",h:"Calcification (ดูด้วย CT)",b:`<table><tr><th>Intra-axial</th><th>%</th></tr><tr><td>Oligodendroglioma</td><td>90</td></tr><tr><td>Ependymoma</td><td>50</td></tr><tr><td>Ganglioglioma</td><td>40</td></tr><tr><td>CPP</td><td>25</td></tr><tr><td>Astrocytoma</td><td>20</td></tr><tr><th>Extra-axial</th><th></th></tr><tr><td>Craniopharyngioma</td><td>90</td></tr><tr><td>Meningioma</td><td>25</td></tr></table><p class="note">intra-axial + Ca → astrocytoma พบบ่อยกว่า oligo (prevalence)</p>`},
{t:"Fat",h:"Fat & Cyst",b:`<b>Fat</b>: CT −100 HU, T1+T2 สว่าง, ยืนยันด้วย fat-sat/chemical shift → lipoma, dermoid, teratoma<br><b>Cyst จริง</b> = CSF ทุก sequence; necrosis ไม่เท่า CSF · mimics: epidermoid (DWI), arachnoid, neuroenteric, neuroglial, enlarged VR spaces`},
{t:"T1 bright",h:"T1 high signal",b:`blood (methemoglobin) · protein · fat · cholesterol (colloid) · melanin (melanoma) · slow flow · Cu/Mn<br>→ ต้องมี T1 pre-contrast เสมอ`},
{t:"T2 dark",h:"T2 low signal",b:`<ul><li>Hypercellular: lymphoma, meningioma, medulloblastoma, germinoma, GBM, oligo, mucinous met</li><li>Ca, blood, protein, melanin</li><li>Flow voids: hemangioblastoma, AVM</li></ul>`},
{t:"DWI",h:"DWI & perfusion",b:`DWI restrict: <b>abscess</b> (pus), <b>epidermoid</b>, <b>acute infarct</b> (+ lymphoma, medulloblastoma) · tumor necrosis ไม่ restrict<br>Perfusion: rCBV = vascularity → grade ดีกว่า enhancement`}
],
p4:[
{t:"BBB",h:"ทำไมถึง enhance",b:`Enhance = BBB เสีย หรือไม่มี BBB (extra-axial, pituitary, pineal, choroid plexus)<br>Glioma: enhance = grade สูง ยกเว้น <b>pilocytic, ganglioglioma</b> · tumor cell ลามเกินขอบ enhance และเกิน edema`},
{t:"Pattern",h:"4 patterns",b:`<table><tr><th>Pattern</th><th>โรค</th></tr><tr><td>None</td><td>astrocytoma IDH-mut gr 2, dermoid, epidermoid, arachnoid cyst</td></tr><tr><td>Homogeneous</td><td>met, lymphoma, germinoma, PitNET, meningioma, schwannoma, ganglioglioma, pilocytic/HB nodule</td></tr><tr><td>Patchy</td><td>met, oligo, GBM, radiation necrosis</td></tr><tr><td>Ring</td><td>met, GBM, abscess, MS (open), chronic hematoma</td></tr></table>`}
],
p5:[
{t:"Skull base",h:"Skull base",b:`Chordoma (<b>midline</b>) · chondrosarcoma (<b>off-midline</b>) · olfactory neuroblastoma · lymphoma · met · myeloma · paraganglioma · sinonasal carcinoma<br>Clivus ปกติ T1 สว่าง (fatty marrow) → black clivus = marrow replacement (เช่น NPC)`},
{t:"Sella",h:"Sella / suprasellar",b:`PitNET, craniopharyngioma, meningioma, Rathke cyst, chiasm/hypothalamic glioma, dermoid/epidermoid, germinoma, met · <b>ห้ามลืม aneurysm</b><br>ขั้นแรก: หา pituitary gland ปกติ · Ca + cyst + solid = craniopharyngioma`},
{t:"CPA",h:"CPA",b:`Schwannoma (90%, ice-cream cone) · meningioma (broad base, dural tail) · epidermoid (DWI) · arachnoid cyst · paraganglioma · met`,img:["vs"]},
{t:"Pineal",h:"Pineal region",b:`Germinoma (เด็กชาย, engulf Ca, homogeneous) · pineocytoma (explode Ca) · pineoblastoma · tectal glioma · meningioma · dermoid · arachnoid cyst`},
{t:"Ventricle",h:"Intraventricular & 4th ventricle",b:`Intraventricular: ependymoma, subependymoma, CPP, central neurocytoma, colloid cyst (Monro), meningioma (trigone), SEGA<br>4th V เด็ก: pilocytic &gt; medullo &gt; ependymoma &gt; brainstem glioma · ผู้ใหญ่: met &gt; HB &gt; CPP &gt; dermoid/epidermoid`},
{t:"Mimic",h:"Tumor mimics",b:`Abscess (DWI restrict) · tumefactive MS (open ring) · infarct + luxury perfusion · HSV (temporal cortex) · aneurysm (parasellar) · DAVF · radiation necrosis`}
],
p6:[
{t:"Case",h:"วิธีเดินเคส",b:`ทุกเคสให้ตอบตามลำดับ: Age → Location → CT/MR → Enhancement → Effect → Multiplicity → Pseudotumor? แล้วค่อยสรุป DDx 3 อันดับ`}
],
// ---------- Neuro subpages ----------
v:[
{t:"Infarct patterns",h:"Infarct patterns",b:`<table><tr><th>Pattern</th><th>ลักษณะ</th><th>กลไก</th></tr><tr><td>Territorial</td><td>wedge, cortex + WM ตาม ACA/MCA/PCA</td><td>large artery / embolic (หลาย territory = cardiac)</td></tr><tr><td>Lacunar</td><td>&lt; 15 mm, BG/thalamus/IC/pons</td><td>small vessel</td></tr><tr><td><b>External watershed</b></td><td>wedge ที่ ACA–MCA, MCA–PCA</td><td>hypoperfusion + microemboli</td></tr><tr><td><b>Internal watershed</b></td><td>จุดเรียงแถว (rosary) ใน centrum semiovale</td><td>hemodynamic, severe ICA stenosis</td></tr><tr><td>Venous</td><td>ไม่ตรง territory, hemorrhagic</td><td>sinus/vein thrombosis</td></tr><tr><td>Global HIE</td><td>cortex, BG, hippocampus</td><td>cardiac arrest</td></tr></table>`,img:["watershed"]},
{t:"CoW variants",h:"Circle of Willis variants",b:`<ul><li><b>Anterior</b>: A1 hypoplasia, ACom fenestration/duplication, <b>azygos ACA</b> (อุด = bilateral ACA infarct)</li><li><b>Hypoplastic PCom</b> — พบบ่อยสุด</li><li><b>Fetal PCA</b> — PCA มาจาก ICA ผ่าน PCom ใหญ่ → ICA emboli ไป occipital ได้</li><li><b>Artery of Percheron</b> — perforator เดียวเลี้ยง paramedian thalamus 2 ข้าง → bilateral thalamic infarct</li><li><b>Persistent trigeminal artery</b> — ICA → basilar (trident sign); otic, hypoglossal, proatlantal</li><li>Basilar fenestration — aneurysm</li></ul><p class="note">Bilateral thalami: Percheron (paramedian) vs deep venous thrombosis (thalami + BG, hemorrhage, dense ICV)</p>`,img:["percheron","pta"]},
{t:"Small vessel disease",h:"Small vessel disease",b:`<table><tr><th>ชนิด</th><th>Clue</th></tr><tr><td>Sporadic (HTN, age)</td><td>WMH, lacunes, microbleeds <b>deep</b></td></tr><tr><td>CAA</td><td>microbleeds/hemorrhage <b>lobar</b> + superficial siderosis</td></tr><tr><td>CADASIL</td><td>NOTCH3, <b>anterior temporal pole + external capsule</b>, migraine</td></tr><tr><td>CARASIL</td><td>HTRA1, ผมร่วง, spondylosis</td></tr><tr><td>Susac</td><td>CC snowballs</td></tr></table>`},
{t:"Vascular malformations",h:"Vascular malformations",b:`<table><tr><th>ชนิด</th><th>จำแบบนี้</th></tr><tr><td>AVM</td><td>nidus + feeder + early draining vein, flow voids</td></tr><tr><td>DAVF</td><td>shunt ที่ dura ไม่มี nidus; cortical venous reflux = เสี่ยง bleed</td></tr><tr><td>DVA</td><td>caput medusae, ระบายสมองปกติ → ห้ามตัด</td></tr><tr><td>Capillary telangiectasia</td><td>pons, brush-like enhance, ไม่มี mass effect</td></tr><tr><td>CCM</td><td>popcorn + hemosiderin rim, bloom SWI, angio occult</td></tr></table>`,img:["ccm","dva"]},
{t:"Cavernous sinus",h:"Cavernous sinus",b:`Lateral wall = III, IV, V1, V2 · ใน sinus = ICA + <b>VI</b><ul><li><b>CCF</b>: SOV โป่ง, early sinus enhancement; direct (trauma, high flow) vs indirect (dural, low flow)</li><li>Thrombosis: sinus โป่ง filling defect</li><li>Meningioma: ทำให้ ICA <b>แคบ</b> · PitNET: ห่อแต่ไม่แคบ (Knosp) · schwannoma CN V</li><li>Tolosa–Hunt: painful ophthalmoplegia, steroid</li></ul>`},
{t:"Hemorrhage",h:"Hemorrhage — ตำแหน่ง & อายุ",b:`Deep → HTN · Lobar → CAA, AVM, tumor, venous · Gyral → venous infarct, HT, CAA · SAH: basal = aneurysm, perimesencephalic = venous, convexity = RCVS/CAA/PRES<table><tr><th>ระยะ</th><th>T1</th><th>T2</th></tr><tr><td>Hyperacute</td><td>iso</td><td>bright</td></tr><tr><td>Acute</td><td>iso</td><td>dark</td></tr><tr><td>Early subacute</td><td>bright</td><td>dark</td></tr><tr><td>Late subacute</td><td>bright</td><td>bright</td></tr><tr><td>Chronic</td><td>dark</td><td>dark rim</td></tr></table><p class="note">T1 bright ตาม gyrus แต่ SWI ไม่ bloom = cortical laminar necrosis</p>`},
{t:"Lymphoma",h:"CNS lymphoma",b:`<ul><li>PCNSL (DLBCL): periventricular/CC, CT dense, DWI restrict, homogeneous</li><li>HIV: ring, necrosis — DDx toxo (eccentric target, perfusion ต่ำ)</li><li>Secondary: leptomeningeal/dural</li><li><b>Intravascular</b>: DWI จุดกระจายหลาย territory ต่างอายุ (สีหก), LDH สูง</li></ul>`},
{t:"Post-thrombectomy",h:"Post-thrombectomy CT",b:`Dual energy: iodine map สว่าง + VNC ไม่สว่าง = <b>contrast staining</b> · VNC สว่าง = <b>hemorrhage</b><br>ECASS: HI1 petechiae ขอบ · HI2 petechiae รวม · PH1 ≤ 30% · PH2 &gt; 30% + mass effect`}
],
c:[
{t:"Hydrocephalus",h:"Hydrocephalus",b:`<ul><li>Evans index &gt; 0.3</li><li>Temporal horns โตก่อน, 3rd V recesses กลม</li><li>Periventricular edema ขอบเบลอ (SVD ขอบชัด)</li><li>Obstructive: โตก่อนจุดอุด · Communicating: โตทุก ventricle</li><li><b>NPH</b>: DESH + callosal angle &lt; 90°</li><li>Atrophy: sulci + ventricle โตตามกัน</li></ul>`},
{t:"ICP",h:"ICP สูง vs ต่ำ",b:`<table><tr><th>IIH (สูง)</th><th>SIH (ต่ำ) — SEEPS</th></tr><tr><td>empty sella</td><td>Subdural fluid</td></tr><tr><td>posterior globe flattening</td><td>Enhancement pachymeninges</td></tr><tr><td>optic sheath กว้าง, ON คด</td><td>Engorged veins</td></tr><tr><td>transverse sinus stenosis</td><td>Pituitary hyperemia</td></tr><tr><td>meningocele, CSF leak</td><td>Sagging brain (mimic Chiari I)</td></tr></table>`,img:["sih"]},
{t:"CSF leak",h:"CSF leak",b:`Rhinorrhea: cribriform (บ่อย), ethmoid roof, sphenoid lateral recess (Sternberg) · Otorrhea: tegmen · Spinal → SIH<br>ยืนยัน β2-transferrin · HRCT หา defect → MR cisternography`},
{t:"Extra-axial fluid",h:"Extra-axial collections",b:`<table><tr><th>ชนิด</th><th>Clue</th></tr><tr><td>EDH</td><td>lens, ไม่ข้าม suture, MMA + fracture</td></tr><tr><td>SDH</td><td>crescent, ข้าม suture ไม่ข้าม falx</td></tr><tr><td>Hygroma</td><td>CSF density, mass effect น้อย</td></tr><tr><td>Empyema</td><td>DWI restrict + rim enhance</td></tr><tr><td>Atrophy/BESS</td><td>cortical veins วิ่งผ่าน fluid</td></tr></table>`,img:["edh"]},
{t:"Cystic lesions",h:"CSF-like lesions",b:`PVS (CSF ทุก sequence, ไม่มี rim) · lacune (&gt;3 mm, FLAIR rim) · arachnoid cyst · epidermoid (DWI) · neuroglial · porencephalic (ต่อ ventricle) · NCC (scolex)`},
{t:"Chiari",h:"Chiari spectrum",b:`<table><tr><th>Type</th><th>Key</th></tr><tr><td>0</td><td>syrinx ไม่มี herniation</td></tr><tr><td>I</td><td>tonsils ≥ 5 mm, peg-like, ดู syrinx</td></tr><tr><td>1.5</td><td>+ brainstem/obex ต่ำ</td></tr><tr><td>II</td><td>MMC, small PF, tectal beaking</td></tr><tr><td>III</td><td>+ encephalocele</td></tr></table><p class="note">Tonsils ต่ำ + SEEPS = SIH ไม่ใช่ Chiari</p>`,img:["chiari1","chiari2"]},
{t:"CCJ",h:"Craniocervical junction",b:`<ul><li>McRae (basion–opisthion): dens ต้องอยู่ใต้</li><li>Chamberlain: ≤ 3 mm (&gt; 5 ผิดปกติ)</li><li>McGregor: ≤ 4.5 mm</li><li>Basilar <b>invagination</b> = congenital · <b>impression</b> = กระดูกนิ่ม (Paget, RA, OI)</li><li>ADI &gt; 3 mm ผู้ใหญ่ / &gt; 5 mm เด็ก</li></ul>`}
],
d:[
{t:"Dementia",h:"Dementia patterns",b:`<table><tr><th>โรค</th><th>Pattern</th></tr><tr><td>Alzheimer</td><td>medial temporal (MTA), precuneus</td></tr><tr><td>FTD</td><td>frontal + ant temporal, knife-blade</td></tr><tr><td>DLB</td><td>MT ค่อนข้างปกติ</td></tr><tr><td>Vascular</td><td>WMH, lacunes, strategic infarct</td></tr><tr><td>PSP</td><td>hummingbird (midbrain)</td></tr><tr><td>MSA-C</td><td>hot cross bun (pons)</td></tr><tr><td>CJD</td><td>DWI cortex + striatum</td></tr><tr><td>NPH</td><td>DESH, callosal angle &lt; 90°</td></tr></table>`,img:["psp","msa","cjd"]},
{t:"Demyelinating",h:"MS vs NMOSD vs MOGAD",b:`<table><tr><th></th><th>MS</th><th>NMOSD</th><th>MOGAD</th></tr><tr><td>Ab</td><td>OCB</td><td>AQP4</td><td>MOG</td></tr><tr><td>Optic</td><td>สั้น</td><td>posterior + chiasm</td><td>anterior, perineural, 2 ข้าง</td></tr><tr><td>Cord</td><td>&lt; 2 seg, peripheral</td><td>LETM central</td><td>LETM, conus</td></tr><tr><td>Brain</td><td>Dawson fingers</td><td>periependymal, area postrema</td><td>fluffy ADEM-like</td></tr></table><ul><li>McDonald: DIS (≥ 2 of 4 sites) + DIT (หรือ OCB)</li><li>ADEM: เด็ก monophasic, lesion อายุเท่ากัน</li><li>Tumefactive: open ring</li><li>PML: U-fibers, no enhance</li><li>ODS: central pons trident</li></ul>`,img:["ms"]}
],
o:[
{t:"Cranial nerves",h:"Cranial nerve palsy",b:`<ul><li>III: pupil-involving = compressive (<b>PCOM aneurysm</b>) · pupil-sparing = ischemic</li><li>IV: ออกด้านหลัง, cistern ยาวสุด → trauma</li><li>VI: petrous apex (Dorello) → raised ICP false localizing, Gradenigo</li><li>V/VII: perineural spread</li><li>หลาย CN → cavernous sinus / skull base / leptomeningeal</li></ul>`},
{t:"Optic neuropathy",h:"Optic neuropathy",b:`Neuritis (enhance, ปวด) · AION (disc บวม) · <b>PION</b> (disc ปกติ, DWI restrict, หลังผ่าตัด) · compressive (ONSM tram-track, glioma fusiform/NF1, TED apex) · infiltrative · traumatic · toxic`},
{t:"Orbital mass",h:"Orbital mass by compartment",b:`<table><tr><th>Compartment</th><th>โรค</th></tr><tr><td>Globe</td><td>retinoblastoma (Ca, เด็ก) · uveal melanoma (T1 bright)</td></tr><tr><td>Intraconal</td><td>cavernous venous malformation (fill-in), schwannoma, ON lesions</td></tr><tr><td>Conal</td><td>TED (tendon spared, IR&gt;MR) · myositis (tendon involved, ปวด)</td></tr><tr><td>Extraconal</td><td>lacrimal (50 rule), dermoid, subperiosteal abscess</td></tr><tr><td>Any</td><td>lymphoma, IgG4, pseudotumor, VLM (fluid levels), varix (Valsalva)</td></tr></table>`,img:["ted"]}
],
h:[
{t:"Thyroid",h:"Thyroid CA & nodal levels",b:`Papillary (node cystic + Ca) · follicular (bone/lung) · medullary (calcitonin) · anaplastic · lymphoma<br>CT ต้องถึง <b>carina</b> (level VII) · iodinated contrast เลื่อน RAI<br>Levels: I · II (ถึง hyoid) · III (hyoid–cricoid) · IV (cricoid–clavicle) · V · VI · VII`},
{t:"Suprahyoid spaces",h:"Floor of mouth",b:`เหนือ mylohyoid = sublingual · ใต้ lateral = submandibular · ใต้ midline = submental<br>Posterior free edge ของ mylohyoid → Ludwig angina, plunging ranula (tail sign, boutonnière)`},
{t:"Salivary",h:"Salivary gland",b:`Wharton (submandibular, นิ่ว 80%) · Stensen (parotid) · Rivinus/Bartholin<br>Pleomorphic adenoma (T2 สว่างมาก) · Warthin (smoker, multifocal, cystic) · MEC (malignant บ่อยสุด) · adenoid cystic (perineural)<br>ต่อมเล็ก → malignant มากขึ้น`},
{t:"Cystic neck",h:"Cystic neck mass",b:`ผู้ใหญ่ &gt; 40 = <b>cystic met</b> (HPV OPSCC, papillary thyroid) ก่อน<br>Branchial 1 (parotid/EAC) · 2 (มุม mandible หน้า SCM) · 3/4 (low left) · TGDC (midline hyoid) · LM · ranula · laryngocele`},
{t:"Carotid space",h:"Carotid space mass",b:`<table><tr><th>โรค</th><th>Clue</th></tr><tr><td>Carotid body PGL</td><td>bifurcation, ถ่าง ICA–ECA (lyre), flow voids</td></tr><tr><td>Glomus vagale</td><td>สูงกว่า, ดัน ICA anteromedial</td></tr><tr><td>Schwannoma</td><td>ไม่มี flow voids, target sign</td></tr><tr><td>Node</td><td>นอก sheath, necrosis</td></tr></table>`,img:["cbt"]},
{t:"Sinonasal",h:"Sinonasal mass",b:`Polyp/antrochoanal · mucocele · AFS (T2 ดำ) · invasive fungal (ลามนอก sinus) · <b>IP</b> (CCP, focal hyperostosis) · <b>JNA</b> (วัยรุ่นชาย, SPF, ห้าม biopsy) · SCC · adenoCA (ethmoid) · ONB (dumbbell + cysts) · NK/T lymphoma (septum) · melanoma`,img:["ip"]},
{t:"Jaw",h:"Jaw lesions",b:`Radicular (ปลายรากฟันตาย) · dentigerous (ล้อม crown) · OKC (ตามความยาว, keratin, Gorlin) · ameloblastoma (soap bubble, solid enhance) · Stafne · fibrous dysplasia`}
]
};

Object.assign(LESSONS,{"a": [{"t": "Arch & neck", "h": "Arch & neck", "b": "<p class='note'>ลำดับ arch: BCT → L CCA → L subclavian. Vertebral = branch แรกของ subclavian. ICA ไม่มี branch ในคอ ส่วน ECA มีตั้งแต่ในคอ</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Brachiocephalic trunk</b></td><td>Aortic arch — branch แรก (ขวาสุด)</td><td>Right CCA + right subclavian a.</td><td>—</td><td>Common origin กับ left CCA = &#x27;bovine arch&#x27; (variant พบบ่อยสุด)</td></tr><tr><td><b>Left common carotid a.</b></td><td>Aortic arch — branch ที่ 2</td><td>Left ICA + left ECA (แยกที่ C3–C4)</td><td>—</td><td>Bovine arch variant (ออกร่วม BCT); carotid bulb atheroma ที่ bifurcation</td></tr><tr><td><b>Left subclavian a.</b></td><td>Aortic arch — branch ที่ 3</td><td>Left vertebral a., arm, thyrocervical trunk</td><td>—</td><td>Stenosis proximal ต่อ vertebral origin → subclavian steal (reversed flow ใน vertebral)</td></tr><tr><td><b>Vertebral a.</b></td><td>Subclavian a. — branch แรก (ทั้ง 2 ข้าง)</td><td>Posterior circulation: medulla, cerebellum (PICA), ต่อเป็น basilar</td><td>Transverse foramina C6→C1 → foramen magnum</td><td>Dissection (neck trauma/manipulation) → PICA/Wallenberg infarct; left มัก dominant</td></tr><tr><td><b>Aberrant right subclavian a.</b></td><td>Aortic arch — branch สุดท้าย (หลัง L subclavian)</td><td>Right arm, right vertebral</td><td>วิ่งหลัง esophagus</td><td>Dysphagia lusoria; ไม่มี BCT; มักมี Kommerell diverticulum</td></tr></table></div>"}, {"t": "ECA branches", "h": "ECA branches", "b": "<p class='note'>ท่อง <b>Some Anatomists Like Freaking Out Poor Medical Students</b>: Superior thyroid · Ascending pharyngeal · Lingual · Facial · Occipital · Posterior auricular · Maxillary · Superficial temporal</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Superior thyroid a.</b></td><td>ECA — branch แรก, anterior</td><td>Thyroid ขั้วบน, larynx (superior laryngeal a.)</td><td>—</td><td>Feeder thyroid/laryngeal tumor; ระวังตอน thyroidectomy</td></tr><tr><td><b>Ascending pharyngeal a.</b></td><td>ECA — medial/posterior surface (เล็กสุด)</td><td>Pharynx, middle ear (inferior tympanic), dura posterior fossa, CN IX–XII</td><td>Jugular foramen, hypoglossal canal</td><td>Feeder หลักของ glomus jugulare/tympanicum; anastomosis กับ vertebral + petrous ICA (dangerous)</td></tr><tr><td><b>Lingual a.</b></td><td>ECA — anterior ระดับ hyoid</td><td>ลิ้น, floor of mouth, sublingual gland</td><td>วิ่งลึกต่อ hyoglossus</td><td>Bleeding จาก tongue base tumor; บางครั้งออกร่วม facial = linguofacial trunk</td></tr><tr><td><b>Facial a.</b></td><td>ECA — anterior (เหนือ lingual)</td><td>ใบหน้า, submandibular gland, tonsil, ริมฝีปาก; terminal = angular a.</td><td>ข้ามขอบ mandible หน้า masseter</td><td>Angular a. ต่อ ophthalmic (dangerous anastomosis); post-tonsillectomy bleed</td></tr><tr><td><b>Occipital a.</b></td><td>ECA — posterior</td><td>หนังศีรษะด้านหลัง, SCM, dura posterior fossa (meningeal br.)</td><td>—</td><td>Anastomosis กับ vertebral (craniocervical); feeder DAVF ของ transverse–sigmoid sinus</td></tr><tr><td><b>Posterior auricular a.</b></td><td>ECA — posterior (เหนือ occipital)</td><td>หลังหู, scalp; stylomastoid a. → CN VII + middle ear</td><td>—</td><td>Stylomastoid a. เลี้ยง facial nerve — embolize แล้วเสี่ยง facial palsy</td></tr><tr><td><b>Maxillary a.</b></td><td>ECA — terminal (ใหญ่กว่า) ใน parotid หลัง condyle</td><td>Deep face: ฟัน, กล้ามเนื้อเคี้ยว, nasal cavity, palate, dura (MMA)</td><td>Infratemporal → pterygopalatine fossa</td><td>Posterior epistaxis → embolize distal maxillary/sphenopalatine</td></tr><tr><td><b>Superficial temporal a.</b></td><td>ECA — terminal (เล็กกว่า) ใน parotid</td><td>Scalp ด้านข้าง (frontal + parietal branches), transverse facial a., middle temporal a.</td><td>หน้าหู ข้าม zygomatic arch</td><td>Giant cell arteritis (temporal artery biopsy); donor ของ STA–MCA bypass</td></tr><tr><td><b>Transverse facial a.</b></td><td>Superficial temporal a. (ใน parotid)</td><td>Parotid gland/duct, masseter, ผิวหน้าใต้ zygoma</td><td>ขนาน zygomatic arch</td><td>Feeder parotid/facial vascular malformation</td></tr></table></div>"}, {"t": "Maxillary a.", "h": "Maxillary a.", "b": "<p class='note'>แบ่ง 3 parts เทียบ lateral pterygoid: 1st = dura + ฟันล่าง + หู · 2nd = กล้ามเนื้อเคี้ยว · 3rd = ตามแขนงของ V2 (terminal = sphenopalatine)</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Middle meningeal a. (MMA)</b></td><td>Maxillary a. — 1st (mandibular) part</td><td>Dura middle cranial fossa + convexity, calvarium</td><td>Foramen spinosum</td><td>EDH (anterior branch ใต้ pterion); feeder meningioma &amp; DAVF; recurrent meningeal br. ต่อ ophthalmic</td></tr><tr><td><b>Accessory meningeal a.</b></td><td>Maxillary 1st part (หรือจาก MMA)</td><td>Trigeminal ganglion, cavernous sinus region, pterygoid muscles</td><td>Foramen ovale</td><td>Feeder parasellar tumor; anastomosis กับ ILT ของ cavernous ICA</td></tr><tr><td><b>Inferior alveolar a.</b></td><td>Maxillary 1st part</td><td>ฟันล่าง, mandible, คาง (mental a.); mylohyoid br.</td><td>Mandibular foramen → mandibular canal → mental foramen</td><td>Bleeding หลัง mandibular surgery/extraction</td></tr><tr><td><b>Anterior tympanic &amp; deep auricular a.</b></td><td>Maxillary 1st part</td><td>EAC, tympanic membrane, middle ear</td><td>Petrotympanic fissure (anterior tympanic)</td><td>Minor feeder ของ glomus tympanicum</td></tr><tr><td><b>Muscular branches of 2nd part</b></td><td>Maxillary 2nd (pterygoid) part</td><td>กล้ามเนื้อเคี้ยว: temporalis (deep temporal), masseter, pterygoids, buccinator</td><td>—</td><td>Feeder masticator space tumor/AVM</td></tr><tr><td><b>Posterior superior alveolar a.</b></td><td>Maxillary 3rd (pterygopalatine) part</td><td>ฟันกรามบน/premolar, maxillary sinus mucosa</td><td>Alveolar foramina ที่ maxillary tuberosity</td><td>Bleeding ใน maxillary sinus surgery</td></tr><tr><td><b>Infraorbital a.</b></td><td>Maxillary 3rd part</td><td>Orbit floor, lower eyelid, แก้ม, ฟันหน้าบน</td><td>Inferior orbital fissure → infraorbital canal → foramen</td><td>Orbital floor fracture → infraorbital n./a. บาดเจ็บ (แก้มชา)</td></tr><tr><td><b>Descending palatine a.</b></td><td>Maxillary 3rd part</td><td>Hard + soft palate (greater/lesser palatine a.)</td><td>Greater palatine canal</td><td>Anastomosis กับ sphenopalatine ที่ incisive canal</td></tr><tr><td><b>Artery of pterygoid canal (vidian a.)</b></td><td>Maxillary 3rd part (หรือ petrous ICA)</td><td>Pharynx ส่วนบน, eustachian tube, sphenoid sinus</td><td>Pterygoid (vidian) canal</td><td>ECA–ICA anastomosis กับ petrous ICA → ระวัง embolization; feeder JNA</td></tr><tr><td><b>Sphenopalatine a.</b></td><td>Maxillary 3rd part — terminal branch</td><td>Nasal cavity lateral wall + septum</td><td>Sphenopalatine foramen</td><td>Posterior epistaxis → ligate/embolize; feeder juvenile nasopharyngeal angiofibroma</td></tr></table></div>"}, {"t": "ICA segments", "h": "ICA segments", "b": "<p class='note'>Bouthillier C1–C7: <b>Called P L C C O C</b> = Cervical, Petrous, Lacerum, Cavernous, Clinoid, Ophthalmic, Communicating</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Internal carotid a. (ICA)</b></td><td>CCA bifurcation (C3–C4), posterolateral</td><td>Anterior circulation: ACA + MCA, ตา (ophthalmic), anterior thalamus (PCom)</td><td>Carotid canal → foramen lacerum (ด้านบน) → cavernous sinus</td><td>ไม่มี branch ในคอ (ใช้แยกจาก ECA); stenosis/dissection → MCA infarct, Horner</td></tr><tr><td><b>Caroticotympanic a.</b></td><td>Petrous ICA (C2)</td><td>Middle ear</td><td>Caroticotympanic canaliculus</td><td>ต่อ inferior tympanic (ECA) — เป็นทางของ aberrant ICA</td></tr><tr><td><b>Meningohypophyseal trunk (MHT)</b></td><td>Cavernous ICA (C4) — posterior genu</td><td>Posterior pituitary, tentorium (Bernasconi–Cassinari a.), clival dura</td><td>—</td><td>Enlarged ใน tentorial meningioma / DAVF / CCF</td></tr><tr><td><b>Inferolateral trunk (ILT)</b></td><td>Cavernous ICA (C4) — lateral</td><td>CN III, IV, VI, gasserian ganglion, dura ของ cavernous sinus</td><td>—</td><td>Anastomosis กับ MMA / accessory meningeal / foramen rotundum a. (ECA)</td></tr><tr><td><b>Superior hypophyseal a.</b></td><td>ICA ophthalmic segment (C6) — medial</td><td>Pituitary stalk, anterior pituitary, optic chiasm/nerve</td><td>—</td><td>Superior hypophyseal aneurysm → visual field defect</td></tr><tr><td><b>Ophthalmic a.</b></td><td>ICA C6 — branch intradural แรก, ใต้ optic nerve</td><td>Orbit, globe, retina, frontal scalp, ethmoid/nasal mucosa</td><td>Optic canal (ใต้ optic nerve)</td><td>Ophthalmic aneurysm; เป็น ECA–ICA collateral ใน ICA occlusion (reversed flow)</td></tr><tr><td><b>Posterior communicating a. (PCom)</b></td><td>ICA C7 (communicating segment)</td><td>เชื่อม ICA–PCA; anterior thalamus (tuberothalamic a.), hypothalamus</td><td>—</td><td>PCom aneurysm → CN III palsy (pupil involving); fetal PCA variant; infundibulum &lt; 3 mm</td></tr><tr><td><b>Anterior choroidal a. (AChA)</b></td><td>ICA C7 — distal ต่อ PCom</td><td>Posterior limb IC ส่วนล่าง, optic tract, LGB, medial temporal, choroid plexus temporal horn</td><td>—</td><td>AChA infarct → hemiparesis + hemisensory + homonymous hemianopia</td></tr></table></div>"}, {"t": "Ophthalmic a.", "h": "Ophthalmic a.", "b": "<p class='note'>Branch intradural แรกของ ICA ผ่าน optic canal ใต้ nerve. Terminal branches ต่อกับ ECA (angular, STA) = collateral</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Central retinal a.</b></td><td>Ophthalmic a. (branch แรก ๆ)</td><td>Inner retina — end artery</td><td>เข้า optic nerve ~1 cm หลัง globe</td><td>CRAO → ตาบอดข้างเดียวทันที ไม่ปวด, cherry-red spot</td></tr><tr><td><b>Lacrimal a.</b></td><td>Ophthalmic a.</td><td>Lacrimal gland, lateral eyelid, conjunctiva; zygomatic branches</td><td>วิ่งตามขอบบนของ lateral rectus</td><td>Recurrent meningeal br. ต่อ MMA ผ่าน SOF (ECA–ICA anastomosis)</td></tr><tr><td><b>Posterior ciliary arteries</b></td><td>Ophthalmic a.</td><td>Choroid, ciliary body, iris, optic disc</td><td>เจาะ sclera รอบ optic nerve</td><td>Occlusion → arteritic AION (GCA)</td></tr><tr><td><b>Supraorbital a.</b></td><td>Ophthalmic a.</td><td>หน้าผาก, scalp, upper eyelid</td><td>Supraorbital notch/foramen</td><td>Anastomosis กับ STA (ECA–ICA collateral)</td></tr><tr><td><b>Supratrochlear (frontal) a.</b></td><td>Ophthalmic a. — terminal</td><td>หน้าผาก medial</td><td>ขอบบน orbit ด้าน medial</td><td>Anastomosis กับ STA; donor flap หน้าผาก</td></tr><tr><td><b>Dorsal nasal a.</b></td><td>Ophthalmic a. — terminal</td><td>สันจมูก, lacrimal sac</td><td>ออกเหนือ medial palpebral ligament</td><td>Anastomosis กับ angular a. (facial) → ECA–ICA</td></tr><tr><td><b>Anterior ethmoidal a.</b></td><td>Ophthalmic a.</td><td>Anterior/middle ethmoid, frontal sinus, anterior septum; ให้ anterior meningeal a.</td><td>Anterior ethmoidal foramen → cribriform plate</td><td>Feeder olfactory groove meningioma / ethmoidal DAVF; epistaxis ที่ embolize ผ่าน ECA ไม่ได้</td></tr><tr><td><b>Posterior ethmoidal a.</b></td><td>Ophthalmic a.</td><td>Posterior ethmoid cells, sphenoid sinus, posterior nasal mucosa</td><td>Posterior ethmoidal foramen</td><td>Landmark: ห่าง optic canal ~5 mm ในการผ่าตัด</td></tr><tr><td><b>Anterior meningeal a.</b></td><td>Anterior ethmoidal a. ← ophthalmic (ICA)</td><td>Dura anterior cranial fossa, falx ส่วนหน้า</td><td>Cribriform plate</td><td>Feeder olfactory groove meningioma, anterior fossa DAVF</td></tr></table></div>"}, {"t": "ACA", "h": "ACA", "b": "<p class='note'>A1 (ICA→ACom) · A2 (→ callosomarginal; Heubner) · A3–A5 pericallosal. Territory = medial surface → ขา</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Anterior cerebral a. (ACA)</b></td><td>ICA terminal — แขนงเล็ก (medial)</td><td>Medial frontal + parietal, superior convexity strip, anterior 4/5 CC</td><td>Interhemispheric fissure เหนือ CC</td><td>ACA infarct → ขาอ่อนแรง &gt; แขน, abulia, urinary incontinence</td></tr><tr><td><b>Anterior communicating a. (ACom)</b></td><td>เชื่อม A1–A1</td><td>Perforators: fornix, CC genu, septum pellucidum, hypothalamus</td><td>—</td><td>Aneurysm ตำแหน่งที่พบบ่อยสุด (~30–35%) → SAH interhemispheric/gyrus rectus hematoma</td></tr><tr><td><b>Recurrent a. of Heubner</b></td><td>Proximal A2 (หรือรอยต่อ A1–A2)</td><td>Caudate head, anterior limb IC, anterior putamen/GP</td><td>ย้อนกลับขนาน A1</td><td>Infarct → face/arm weakness + dysarthria; caudate head lacune</td></tr><tr><td><b>Medial lenticulostriate aa.</b></td><td>A1</td><td>Anterior hypothalamus, medial BG, anterior commissure</td><td>Anterior perforated substance</td><td>Lacune medial BG/anterior IC</td></tr><tr><td><b>Pericallosal a.</b></td><td>ACA ส่วนต่อหลังแยก callosomarginal (A3→)</td><td>Corpus callosum body, precuneus</td><td>วิ่งบน CC ใน callosal sulcus</td><td>Distal ACA aneurysm ที่ genu; splenial anastomosis กับ PCA</td></tr><tr><td><b>Callosomarginal a.</b></td><td>ACA A2–A3 (cingulate sulcus)</td><td>Medial frontal, paracentral lobule (leg motor/sensory)</td><td>Cingulate sulcus</td><td>Infarct → contralateral leg weakness</td></tr><tr><td><b>Orbitofrontal &amp; frontopolar aa.</b></td><td>A2</td><td>Gyrus rectus, orbital frontal, frontal pole</td><td>—</td><td>ACom aneurysm rupture → gyrus rectus hematoma</td></tr></table></div>"}, {"t": "MCA", "h": "MCA", "b": "<p class='note'>M1 horizontal (lateral lenticulostriate) · M2 insular (superior/inferior division) · M3 opercular · M4 cortical</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Middle cerebral a. (MCA)</b></td><td>ICA terminal — แขนงใหญ่ (ต่อตรง)</td><td>Lateral convexity: face/arm motor-sensory, ภาษา, insula, BG ส่วนใหญ่</td><td>Sylvian fissure</td><td>Infarct → face/arm &gt; leg, aphasia/neglect; hyperdense MCA sign, insular ribbon sign</td></tr><tr><td><b>Lateral lenticulostriate aa.</b></td><td>M1</td><td>Putamen, lateral GP, caudate body, upper IC (genu/posterior limb), corona radiata</td><td>Anterior perforated substance</td><td>Hypertensive hemorrhage (putamen, Charcot–Bouchard); lacunar infarct; ห้าม sacrifice ใน M1 clipping</td></tr><tr><td><b>Anterior temporal a.</b></td><td>M1 (early branch)</td><td>Anterior temporal pole</td><td>—</td><td>ACA–MCA: &#x27;early bifurcation&#x27; อย่าสับสนกับ M2</td></tr><tr><td><b>MCA superior division</b></td><td>M1 bifurcation → M2 superior trunk</td><td>Frontal operculum: motor face/arm, Broca (dominant)</td><td>Insula ด้านบน</td><td>Broca (expressive) aphasia + face/arm weakness</td></tr><tr><td><b>MCA inferior division</b></td><td>M1 bifurcation → M2 inferior trunk</td><td>Temporal + inferior parietal: Wernicke, Meyer loop, angular gyrus</td><td>Insula ด้านล่าง</td><td>Wernicke (receptive) aphasia + superior quadrantanopia (&#x27;pie in the sky&#x27;)</td></tr></table></div>"}, {"t": "Vertebrobasilar & PCA", "h": "Vertebrobasilar & PCA", "b": "<p class='note'>Cerebellar aa. ล่าง→บน <b>PAS</b>: PICA (vertebral) · AICA · SCA (basilar). PCA: P1 thalamoperforating · P2 thalamogeniculate/choroidal · P4 calcarine</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Posterior inferior cerebellar a. (PICA)</b></td><td>V4 vertebral — branch ใหญ่สุด</td><td>Lateral medulla, inferior cerebellar hemisphere, inferior vermis, choroid plexus 4th ventricle</td><td>วนรอบ medulla → tonsil</td><td>Wallenberg (lateral medullary) syndrome; PICA aneurysm; cerebellar infarct บวม → hydrocephalus</td></tr><tr><td><b>Anterior spinal a.</b></td><td>V4 ทั้ง 2 ข้าง → รวม midline</td><td>Anterior 2/3 spinal cord, medial medulla</td><td>Foramen magnum ลงตาม anterior median fissure</td><td>Anterior cord syndrome (paraplegia, pain/temp หาย, proprioception เหลือ); medial medullary syndrome</td></tr><tr><td><b>Posterior spinal aa.</b></td><td>V4 หรือ PICA</td><td>Posterior 1/3 cord (dorsal columns)</td><td>—</td><td>Posterior cord syndrome (proprioception หาย) — พบน้อย</td></tr><tr><td><b>Basilar a.</b></td><td>รวมจาก vertebral 2 ข้าง ที่ pontomedullary junction</td><td>Pons, cerebellum (AICA/SCA), midbrain, PCA territory</td><td>Prepontine cistern หน้า pons</td><td>Basilar occlusion → locked-in / coma; top of basilar syndrome; basilar tip aneurysm</td></tr><tr><td><b>Anterior inferior cerebellar a. (AICA)</b></td><td>Proximal basilar</td><td>Lateral inferior pons, anterior-inferior cerebellum, flocculus; ให้ labyrinthine a.</td><td>CPA cistern, loop เข้า IAC ได้</td><td>AICA infarct → ipsilateral deafness + facial palsy + ataxia</td></tr><tr><td><b>Labyrinthine (internal auditory) a.</b></td><td>AICA (ส่วนใหญ่)</td><td>Inner ear: cochlea + vestibule</td><td>Internal auditory canal</td><td>Sudden SNHL + vertigo (end artery)</td></tr><tr><td><b>Pontine perforators</b></td><td>Basilar a.</td><td>Pons (paramedian + short circumferential)</td><td>—</td><td>Paramedian pontine lacune; ventral pons infarct → locked-in</td></tr><tr><td><b>Superior cerebellar a. (SCA)</b></td><td>Distal basilar (ใต้ PCA)</td><td>Superior cerebellum, superior vermis, dentate nucleus, upper pons</td><td>Ambient cistern</td><td>Ataxia; CN III วิ่งระหว่าง SCA กับ PCA; SCA loop กด CN V → trigeminal neuralgia</td></tr><tr><td><b>Posterior cerebral a. (PCA)</b></td><td>Basilar tip (หรือ ICA ผ่าน fetal PCom)</td><td>Occipital lobe (visual), inferomedial temporal, thalamus, midbrain</td><td>วนรอบ midbrain ใน ambient cistern</td><td>Homonymous hemianopia with macular sparing; alexia without agraphia (dominant + splenium)</td></tr><tr><td><b>Thalamoperforating (paramedian) aa.</b></td><td>P1</td><td>Paramedian (medial) thalamus, rostral midbrain</td><td>Posterior perforated substance</td><td>Artery of Percheron (single trunk) → bilateral paramedian thalamic infarct ± midbrain V sign</td></tr><tr><td><b>Thalamogeniculate aa.</b></td><td>P2</td><td>Lateral (ventrolateral) thalamus — VPL/VPM</td><td>—</td><td>Dejerine–Roussy (thalamic pain) syndrome, pure sensory stroke</td></tr><tr><td><b>Medial posterior choroidal a.</b></td><td>P2 (proximal)</td><td>Choroid plexus 3rd ventricle, tectum, pineal, medial thalamus</td><td>Velum interpositum</td><td>Feeder pineal/tectal tumor, vein of Galen malformation</td></tr><tr><td><b>Lateral posterior choroidal a.</b></td><td>P2 (distal)</td><td>Choroid plexus lateral ventricle (atrium), pulvinar, LGB</td><td>Choroidal fissure</td><td>Feeder atrial choroid plexus tumor/intraventricular meningioma</td></tr><tr><td><b>Calcarine a.</b></td><td>P4 (terminal)</td><td>Primary visual cortex (V1)</td><td>Calcarine fissure</td><td>Hemianopia; bilateral → cortical blindness (Anton syndrome)</td></tr><tr><td><b>Parieto-occipital a.</b></td><td>P4 (terminal)</td><td>Cuneus, precuneus</td><td>Parieto-occipital sulcus</td><td>Inferior quadrantanopia</td></tr><tr><td><b>Splenial a. (posterior pericallosal)</b></td><td>PCA (P3/P4 หรือ parieto-occipital)</td><td>Splenium of CC</td><td>รอบ splenium</td><td>Collateral ต่อ pericallosal (ACA); alexia without agraphia</td></tr><tr><td><b>Tuberothalamic (polar) a.</b></td><td>PCom</td><td>Anterior thalamus (VA, reticular, mammillothalamic tract)</td><td>—</td><td>Anterior thalamic infarct → abulia, amnesia; ไม่มีใน ~1/3 (แทนด้วย paramedian)</td></tr></table></div>"}, {"t": "Variants & meningeal", "h": "Variants & meningeal", "b": "<p class='note'>Persistent carotid–basilar: trigeminal (บ่อยสุด) > hypoglossal. Meningeal: anterior (ophthalmic) · middle (maxillary, spinosum) · posterior (vertebral/APA/occipital)</p><div class='vtw'><table class='vt'><tr><th>Artery</th><th>มาจาก</th><th>เลี้ยง</th><th>ทาง/รู</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Fetal PCA</b></td><td>ICA ผ่าน PCom ใหญ่ (P1 hypoplastic)</td><td>PCA territory ได้เลือดจาก anterior circulation</td><td>—</td><td>ICA emboli → PCA infarct; variant พบ ~20%</td></tr><tr><td><b>Persistent trigeminal a.</b></td><td>Cavernous ICA → basilar</td><td>Posterior circulation (carotid–basilar shunt)</td><td>ผ่าน/รอบ dorsum sellae</td><td>Persistent carotid–basilar anastomosis พบบ่อยสุด; tau (Saltzman) sign บน sagittal; ร่วม aneurysm</td></tr><tr><td><b>Persistent hypoglossal a.</b></td><td>Cervical ICA (C1–C2) → basilar</td><td>Posterior circulation</td><td>Hypoglossal canal (ขยาย)</td><td>Persistent carotid–basilar อันดับ 2; vertebral มัก hypoplastic</td></tr><tr><td><b>Persistent stapedial a.</b></td><td>Petrous ICA → ผ่าน stapes → แทน MMA</td><td>Middle meningeal territory</td><td>Facial canal (tympanic segment)</td><td>ไม่มี foramen spinosum + facial canal ขยาย; pulsatile tinnitus</td></tr><tr><td><b>Aberrant ICA</b></td><td>ICA ที่วิ่งผ่าน middle ear (inferior tympanic + caroticotympanic ต่อกัน)</td><td>Anterior circulation</td><td>ผ่าน hypotympanum แทน vertical carotid canal</td><td>Retrotympanic red mass — ห้าม biopsy; ไม่มี vertical petrous carotid canal</td></tr><tr><td><b>Posterior meningeal a.</b></td><td>Vertebral (V3) / ascending pharyngeal / occipital</td><td>Dura posterior fossa, falx cerebelli</td><td>Foramen magnum / jugular foramen</td><td>Feeder posterior fossa meningioma, DAVF</td></tr><tr><td><b>Marginal tentorial a. (Bernasconi–Cassinari)</b></td><td>MHT (cavernous ICA)</td><td>Tentorium</td><td>ตามขอบ tentorium</td><td>Enlarges ใน tentorial meningioma / tentorial DAVF</td></tr></table></div>"}, {"t": "Picture ID", "h": "Picture ID — รูปเฉลย (มี label)", "b": "<p>ดูรูปเฉลยก่อน แล้วไปทำข้อสอบ: ในข้อสอบ label ถูกปิดด้วยกล่องหมายเลข ต้องบอกว่าหมายเลขนั้นคืออะไร</p>", "img": ["gk519", "gk511", "gk514", "gk508"]}], "n": [{"t": "Dural sinuses", "h": "Dural sinuses", "b": "<p class='note'>Flow หลัก <b>S-T-T-S-J</b>: SSS → Torcular → Transverse → Sigmoid → Jugular. Cavernous → petrosal sinuses (superior → transverse, inferior → IJV)</p><div class='vtw'><table class='vt'><tr><th>Vein/sinus</th><th>ตำแหน่ง</th><th>รับจาก</th><th>ระบายไป</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Superior sagittal sinus (SSS)</b></td><td>ขอบยึดบนของ falx cerebri</td><td>Superior cortical (bridging) veins, arachnoid granulations, diploic/emissary</td><td>Confluence → มักไป right transverse</td><td>SSS thrombosis → parasagittal hemorrhagic venous infarct 2 ข้าง; empty delta sign</td></tr><tr><td><b>Inferior sagittal sinus (ISS)</b></td><td>ขอบล่าง (free edge) ของ falx</td><td>Medial hemisphere, falx, CC</td><td>Straight sinus (รวมกับ vein of Galen)</td><td>พบ thrombosis ร่วม deep CVT</td></tr><tr><td><b>Straight sinus</b></td><td>รอยต่อ falx–tentorium</td><td>ISS + vein of Galen</td><td>Confluence → มักไป left transverse</td><td>Deep CVT → bilateral thalami/BG edema; persistent falcine sinus = variant</td></tr><tr><td><b>Confluence of sinuses (torcular Herophili)</b></td><td>Internal occipital protuberance</td><td>SSS + straight + occipital sinus</td><td>Transverse sinuses ทั้ง 2 ข้าง</td><td>Filling defect ปลอมจาก flow ไม่สมมาตร / arachnoid granulation</td></tr><tr><td><b>Occipital sinus</b></td><td>ขอบยึดของ falx cerebelli</td><td>Posterior fossa dura, marginal sinus รอบ foramen magnum</td><td>Confluence</td><td>เด่นในทารก — อย่าคิดเป็น thrombosis/DAVF</td></tr><tr><td><b>Transverse sinus</b></td><td>ขอบยึด tentorium ใน occipital groove</td><td>Confluence, vein of Labbé, superior petrosal sinus</td><td>Sigmoid sinus</td><td>Left hypoplastic = variant (ดู groove/jugular foramen เล็กด้วย); arachnoid granulation filling defect; bilateral stenosis ใน IIH</td></tr><tr><td><b>Sigmoid sinus</b></td><td>ร่อง S-shape หลัง mastoid</td><td>Transverse sinus, mastoid emissary, condylar emissary</td><td>Jugular bulb → IJV (jugular foramen)</td><td>Otomastoiditis → septic sigmoid thrombosis; sigmoid plate dehiscence/diverticulum → pulsatile tinnitus</td></tr><tr><td><b>Cavernous sinus</b></td><td>ข้าง sella turcica ทั้ง 2 ข้าง</td><td>SOV, IOV, sphenoparietal sinus, SMCV; มี ICA + CN VI อยู่ใน, III/IV/V1/V2 ที่ lateral wall</td><td>Superior + inferior petrosal sinuses, pterygoid plexus, basilar plexus</td><td>CCF (proptosis, chemosis, bruit, SOV โป่ง); septic thrombosis (danger triangle); CN VI palsy แรกสุด</td></tr><tr><td><b>Intercavernous sinuses</b></td><td>รอบ pituitary (หน้า/หลัง diaphragma sellae)</td><td>เชื่อม cavernous 2 ข้าง</td><td>Cavernous sinus อีกข้าง</td><td>ทางที่ CCF/thrombosis ลามข้าม; bleeding ใน transsphenoidal surgery</td></tr><tr><td><b>Superior petrosal sinus</b></td><td>ขอบบน petrous ridge (ขอบยึด tentorium)</td><td>Petrosal vein (Dandy), cerebellar &amp; tympanic veins</td><td>Transverse–sigmoid junction (จาก cavernous)</td><td>Drainage ของ CPA; route ของ DAVF ที่ petrous apex</td></tr><tr><td><b>Inferior petrosal sinus</b></td><td>Petro-occipital fissure</td><td>Cavernous sinus, internal auditory veins</td><td>IJV ที่ jugular bulb</td><td>ใช้ทำ IPSS (inferior petrosal sinus sampling) ใน Cushing disease; route transvenous coil ของ CCF</td></tr><tr><td><b>Sphenoparietal sinus</b></td><td>ใต้ lesser wing ของ sphenoid</td><td>SMCV, meningeal veins</td><td>Cavernous sinus</td><td>Drain ของ SMCV เข้า cavernous</td></tr><tr><td><b>Basilar plexus</b></td><td>หลัง clivus</td><td>เชื่อม cavernous/IPS 2 ข้าง</td><td>Internal vertebral venous plexus</td><td>ทางลามของ clival lesion; ใหญ่ใน CCF</td></tr></table></div>"}, {"t": "Cortical veins", "h": "Cortical veins", "b": "<p class='note'><b>Trolard = Top</b> (→ SSS) · <b>Labbé = Lower</b> (→ transverse) · SMCV → sphenoparietal/cavernous</p><div class='vtw'><table class='vt'><tr><th>Vein/sinus</th><th>ตำแหน่ง</th><th>รับจาก</th><th>ระบายไป</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Superior cerebral (bridging) veins</b></td><td>Cortex ด้านบน → ข้าม subdural space</td><td>Cortex convexity</td><td>SSS</td><td>ฉีก → acute subdural hematoma (ผู้สูงอายุ brain atrophy, shaken baby); cord sign ใน cortical vein thrombosis</td></tr><tr><td><b>Superficial middle cerebral vein (SMCV)</b></td><td>ตาม Sylvian fissure</td><td>Lateral frontal/temporal cortex</td><td>Sphenoparietal sinus → cavernous sinus</td><td>Reflux ใน CCF; ต่อกับ Trolard และ Labbé</td></tr><tr><td><b>Vein of Trolard (superior anastomotic)</b></td><td>Parietal convexity</td><td>เชื่อม SMCV</td><td>SSS</td><td>Thrombosis/surgical sacrifice → parietal venous infarct</td></tr><tr><td><b>Vein of Labbé (inferior anastomotic)</b></td><td>ผิว temporal lobe ด้านข้าง</td><td>เชื่อม SMCV</td><td>Transverse sinus</td><td>Injury (temporal approach) หรือ transverse thrombosis → temporal hemorrhagic venous infarct</td></tr><tr><td><b>Deep middle cerebral vein</b></td><td>Insula</td><td>Insula, operculum</td><td>Basal vein of Rosenthal</td><td>—</td></tr></table></div>"}, {"t": "Deep veins", "h": "Deep veins", "b": "<p class='note'>Septal + thalamostriate → (venous angle) → ICV → + Rosenthal → vein of Galen → + ISS → straight sinus</p><div class='vtw'><table class='vt'><tr><th>Vein/sinus</th><th>ตำแหน่ง</th><th>รับจาก</th><th>ระบายไป</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Septal vein</b></td><td>Septum pellucidum</td><td>Frontal horn, septum, genu CC</td><td>Foramen of Monro → ICV</td><td>Landmark สำหรับ venous angle</td></tr><tr><td><b>Thalamostriate vein</b></td><td>Caudothalamic groove</td><td>Caudate + thalamus</td><td>Foramen of Monro → ICV</td><td>Landmark ใน endoscopic third ventriculostomy</td></tr><tr><td><b>Venous angle</b></td><td>รอยต่อ septal + thalamostriate ที่ขอบหลัง foramen of Monro</td><td>—</td><td>ICV</td><td>ถูกดันเมื่อมี mass; &#x27;false venous angle&#x27; เมื่อ TSV ต่อหลัง Monro</td></tr><tr><td><b>Internal cerebral vein (ICV)</b></td><td>คู่ บนหลังคา 3rd ventricle ใน velum interpositum</td><td>Septal + thalamostriate (+ choroidal)</td><td>Vein of Galen</td><td>Hyperdense ICV = deep CVT → bilateral thalamic/BG edema; ถูกยก/ดันโดย pineal/thalamic mass</td></tr><tr><td><b>Basal vein of Rosenthal</b></td><td>เริ่มที่ anterior perforated substance วนรอบ midbrain ใน ambient cistern</td><td>Deep MCV + anterior cerebral vein + striate veins (medial temporal, BG ล่าง)</td><td>Vein of Galen</td><td>Drain medial temporal/BG; collateral ใน deep CVT</td></tr><tr><td><b>Vein of Galen (great cerebral vein)</b></td><td>ใต้ splenium ใน quadrigeminal cistern</td><td>ICV 2 ข้าง + basal vein of Rosenthal 2 ข้าง</td><td>Straight sinus (ร่วม ISS)</td><td>VGAM → neonatal high-output heart failure, hydrocephalus, macrocrania</td></tr></table></div>"}, {"t": "Posterior fossa veins", "h": "Posterior fossa veins", "b": "<p class='note'>3 กลุ่ม: superior (→ Galen) · anterior/petrosal (→ SPS) · posterior/tentorial (→ torcular/transverse)</p><div class='vtw'><table class='vt'><tr><th>Vein/sinus</th><th>ตำแหน่ง</th><th>รับจาก</th><th>ระบายไป</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Petrosal vein (Dandy&#x27;s vein)</b></td><td>CPA หน้า cerebellum/pons</td><td>Cerebellar hemisphere, pons, middle cerebellar peduncle</td><td>Superior petrosal sinus</td><td>Sacrifice ใน MVD/CPA surgery → venous infarct ได้; drainage ของ DVA</td></tr><tr><td><b>Precentral cerebellar vein</b></td><td>หน้า culmen ระหว่าง lingula กับ central lobule</td><td>Superior vermis, anterior cerebellum</td><td>Vein of Galen</td><td>Landmark: ถูกดันโดย vermian vs brainstem mass</td></tr><tr><td><b>Superior vermian vein</b></td><td>ผิวบน vermis</td><td>Superior vermis</td><td>Vein of Galen / straight sinus</td><td>—</td></tr><tr><td><b>Inferior vermian vein</b></td><td>ผิวล่าง vermis</td><td>Inferior vermis, tonsil</td><td>Straight sinus / confluence / transverse</td><td>Landmark tonsillar herniation</td></tr></table></div>"}, {"t": "Emissary & orbit", "h": "Emissary & orbit", "b": "<p class='note'>Venous system ไม่มี valve → infection หน้า/หู ลามเข้า sinus ได้ทาง SOV, Vesalius, mastoid emissary</p><div class='vtw'><table class='vt'><tr><th>Vein/sinus</th><th>ตำแหน่ง</th><th>รับจาก</th><th>ระบายไป</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Mastoid emissary vein</b></td><td>Mastoid foramen</td><td>Occipital/posterior auricular veins (scalp)</td><td>Sigmoid sinus</td><td>ทางลามของ mastoiditis; bleeding ใน retrosigmoid approach</td></tr><tr><td><b>Parietal emissary vein</b></td><td>Parietal foramen</td><td>Scalp veins</td><td>SSS</td><td>Enlarged parietal foramina (variant)</td></tr><tr><td><b>Condylar emissary vein</b></td><td>Posterior condylar canal</td><td>Suboccipital venous plexus</td><td>Sigmoid sinus</td><td>Collateral ใน sigmoid/IJV occlusion</td></tr><tr><td><b>Emissary vein of foramen of Vesalius</b></td><td>Sphenoidal emissary foramen (medial ต่อ ovale)</td><td>Pterygoid plexus</td><td>Cavernous sinus</td><td>ทาง infection ใบหน้า/deep face → cavernous sinus</td></tr><tr><td><b>Diploic veins</b></td><td>ใน diploë ของกะโหลก</td><td>Scalp/meninges/bone</td><td>Dural sinuses + scalp veins</td><td>Lucent channels บน skull X-ray (DDx fracture); ทางลามของ osteomyelitis</td></tr><tr><td><b>Superior ophthalmic vein (SOV)</b></td><td>Orbit บน (ผ่าน SOF)</td><td>Angular/supraorbital/nasofrontal veins</td><td>Cavernous sinus</td><td>SOV โป่งใน CCF, cavernous thrombosis; route transvenous ของ CCF</td></tr><tr><td><b>Inferior ophthalmic vein</b></td><td>Orbit floor</td><td>Orbital floor, lower eyelid, lacrimal sac</td><td>Pterygoid plexus (IOF) + cavernous sinus</td><td>Enlarged ใน CCF/orbital varix</td></tr><tr><td><b>Facial vein</b></td><td>ใบหน้า (ต่อจาก angular vein) หลัง facial a.</td><td>Angular vein, labial, deep facial vein</td><td>Common facial vein → IJV</td><td>Danger triangle: infection → angular–SOV → cavernous sinus thrombosis</td></tr><tr><td><b>Angular vein</b></td><td>Medial canthus</td><td>Supratrochlear + supraorbital veins</td><td>Facial vein / SOV (สองทาง)</td><td>Valveless connection face ↔ cavernous sinus</td></tr><tr><td><b>Pterygoid venous plexus</b></td><td>Infratemporal fossa รอบ lateral pterygoid</td><td>Deep face, IOV, deep facial vein</td><td>Maxillary vein → retromandibular</td><td>ต่อ cavernous ผ่าน Vesalius/ovale → dental/sinus infection ลามเข้า</td></tr></table></div>"}, {"t": "Neck veins", "h": "Neck veins", "b": "<p class='note'>IJV ต่อจาก sigmoid ที่ jugular bulb, อยู่ lateral ต่อ ICA ใน carotid sheath</p><div class='vtw'><table class='vt'><tr><th>Vein/sinus</th><th>ตำแหน่ง</th><th>รับจาก</th><th>ระบายไป</th><th>ถ้าผิดปกติ</th></tr><tr><td><b>Retromandibular vein</b></td><td>ใน parotid หลัง ramus</td><td>Superficial temporal + maxillary vein</td><td>Anterior div → facial (common facial) · posterior div → EJV</td><td>Landmark: facial nerve อยู่ lateral → แบ่ง superficial vs deep lobe parotid tumor</td></tr><tr><td><b>Internal jugular vein (IJV)</b></td><td>Carotid sheath — lateral ต่อ ICA/CCA</td><td>Sigmoid sinus + IPS (ที่ jugular bulb), facial, lingual, thyroid veins</td><td>รวม subclavian = brachiocephalic vein</td><td>Lemierre syndrome (Fusobacterium thrombophlebitis + septic lung emboli); right มัก dominant</td></tr><tr><td><b>Jugular bulb</b></td><td>ส่วนบนสุดของ IJV ใน jugular foramen</td><td>Sigmoid sinus</td><td>IJV</td><td>High-riding/dehiscent → blue retrotympanic mass, pulsatile tinnitus; diverticulum; DDx glomus jugulare (moth-eaten)</td></tr><tr><td><b>External jugular vein (EJV)</b></td><td>บนผิว SCM</td><td>Posterior retromandibular + posterior auricular</td><td>Subclavian vein</td><td>ใช้ทำ venous access; ไม่ใช่ตัวประเมิน JVP</td></tr><tr><td><b>Anterior jugular vein</b></td><td>ใกล้ midline หน้าคอ</td><td>Submental, anterior neck</td><td>EJV / subclavian (ผ่าน jugular venous arch)</td><td>Jugular venous arch → bleeding ใน tracheostomy</td></tr></table></div>"}, {"t": "Picture ID", "h": "Picture ID — รูปเฉลย (มี label)", "b": "<p>ดูรูปเฉลยก่อน แล้วไปทำข้อสอบ: ในข้อสอบ label ถูกปิดด้วยกล่องหมายเลข ต้องบอกว่าหมายเลขนั้นคืออะไร</p>", "img": ["gk488", "gk570", "gk571"]}]});
Object.assign(IMG,{"gm519": {"tag": "Gray's Anatomy Fig. 519 · Circle of Willis (diagram)", "cap": "Arterial circle ที่ฐานสมอง + vertebrobasilar — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk519": {"tag": "Gray's Anatomy Fig. 519 · Circle of Willis (diagram) · เฉลย", "cap": "Arterial circle ที่ฐานสมอง + vertebrobasilar (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gm511": {"tag": "Gray's Anatomy Fig. 511 · Maxillary a. plan", "cap": "แผนผัง branch ของ maxillary a. (1st/2nd/3rd part) — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk511": {"tag": "Gray's Anatomy Fig. 511 · Maxillary a. plan · เฉลย", "cap": "แผนผัง branch ของ maxillary a. (1st/2nd/3rd part) (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gm514": {"tag": "Gray's Anatomy Fig. 514 · Ophthalmic a.", "cap": "Ophthalmic a. และแขนงในเบ้าตา (มองจากด้านบน) — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk514": {"tag": "Gray's Anatomy Fig. 514 · Ophthalmic a. · เฉลย", "cap": "Ophthalmic a. และแขนงในเบ้าตา (มองจากด้านบน) (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gm508": {"tag": "Gray's Anatomy Fig. 508 · Arteries of face & scalp", "cap": "Superficial arteries ของหน้าและหนังศีรษะ (facial, STA) — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk508": {"tag": "Gray's Anatomy Fig. 508 · Arteries of face & scalp · เฉลย", "cap": "Superficial arteries ของหน้าและหนังศีรษะ (facial, STA) (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gm488": {"tag": "Gray's Anatomy Fig. 488 · Dural sinuses (sagittal)", "cap": "Dural venous sinuses มุม sagittal — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk488": {"tag": "Gray's Anatomy Fig. 488 · Dural sinuses (sagittal) · เฉลย", "cap": "Dural venous sinuses มุม sagittal (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gm570": {"tag": "Gray's Anatomy Fig. 570 · Sinuses of skull base", "cap": "Sinuses ที่ฐานกะโหลก มองจากบน — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk570": {"tag": "Gray's Anatomy Fig. 570 · Sinuses of skull base · เฉลย", "cap": "Sinuses ที่ฐานกะโหลก มองจากบน (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gm571": {"tag": "Gray's Anatomy Fig. 571 · Cavernous sinus (coronal)", "cap": "Coronal section ของ cavernous sinus — label ถูกปิดด้วยหมายเลข", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}, "gk571": {"tag": "Gray's Anatomy Fig. 571 · Cavernous sinus (coronal) · เฉลย", "cap": "Coronal section ของ cavernous sinus (มี label = เฉลย)", "cr": "Henry Gray, Anatomy of the Human Body (1918) · Wikimedia Commons", "lic": "Public domain", "light": 1}});

// ---------- White matter disease cases (RCT refresher, Aj. Jitsupa handout) ----------
const WMCR="Case จาก handout ผศ.พญ.จิตสุภา วงศ์ศรีภูมิเทศ (White Matter Disease, Core Radiology Update 2026) · label ถูกปิด";
const WMCASES=[
{t:"Autoimmune",q:"หญิง 56 ปี ตามัวตาซ้ายเฉียบพลัน",img:[["wm05","MRI brain · Ax + Sag FLAIR"],["wm06","MRI orbit · Coronal"]],
 c1:"FLAIR: ovoid lesions ที่ periventricular วางตัว<b>ตั้งฉาก</b>กับ lateral ventricle (sagittal เห็นเป็นนิ้วๆ ที่ callososeptal interface) + มี juxtacortical lesion · Orbit: optic nerve ซ้ายผิดปกติ <b>ช่วงสั้น ข้างเดียว</b>",
 c2:"<b>Multiple sclerosis</b> (มาด้วย optic neuritis)",
 c3:"<ul><li>DIS 5 ตำแหน่ง (McDonald 2024): periventricular (Dawson fingers), juxtacortical/cortical, infratentorial (peripheral brainstem, REZ CN V), cord (short &lt; 3 VB, peripheral), optic nerve (short, ข้างเดียว)</li><li>Active = Gd+ nodular/open-ring · chronic = T1 black hole · มีทั้ง 2 แบบพร้อมกัน = DIT</li><li>CVS (vein กลาง lesion) และ PRL (ขอบ iron บน SWI phase) ช่วยยืนยัน</li></ul>",
 ans:"MS — Dawson fingers + short unilateral optic neuritis",
 ddx:"<b>NMOSD</b> (optic ยาว posterior/chiasm, LETM) · <b>MOGAD</b> (optic 2 ข้าง anterior, perineural enhance) · <b>SVD</b> (deep WM, spare U-fiber/CC, ไม่มี cord) · <b>ADEM</b> (encephalopathy, lesion อายุเท่ากัน)"},
{t:"Autoimmune",q:"หญิง 35 ปี อ่อนแรงซีกซ้ายเฉียบพลัน",img:[["wm14","MRI · FLAIR, T1+C, DWI/ADC"]],
 c1:"ก้อนใหญ่ &gt; 2 cm ที่ right frontal แต่ <b>mass effect/edema น้อย</b>เทียบขนาด · T1+C เป็น <b>incomplete (open) ring</b> ฝั่งเปิดหันไปทาง cortex · DWI restrict ที่ขอบ",
 c2:"<b>Tumefactive demyelinating lesion</b>",
 c3:"<ul><li>&gt; 2 cm, open-ring enhancement + restricted diffusion ที่ advancing edge</li><li>Edema + mass effect น้อยเทียบขนาด</li><li>Perfusion: <b>low rCBV</b> · MRS: ↑Cho/lactate (อาจหลอกว่าเป็น tumor)</li></ul>",
 ans:"Tumefactive demyelination (MS variant)",
 ddx:"<b>High-grade glioma</b> (complete thick ring, high rCBV, mass effect มาก) · <b>Lymphoma</b> (homogeneous, DWI restrict ทั้งก้อน) · <b>Abscess</b> (complete smooth ring, DWI restrict ตรงกลาง) · <b>Metastasis</b>"},
{t:"Autoimmune",q:"ชาย 34 ปี hemiparesis (แถวบน = initial, แถวล่าง = follow-up)",img:[["wm17","MRI · T2/FLAIR, DWI, ADC, T1+C"]],
 c1:"Lesion ใน WM มี<b>วงซ้อนกัน</b> สลับ hyper/iso บน T2 · DWI restrict + enhance <b>เป็นวงที่ขอบ</b> · follow-up มี lesion เพิ่ม",
 c2:"<b>Baló concentric sclerosis</b>",
 c3:"<ul><li>Concentric rings ของ demyelination สลับ myelin ปกติ/repair = <b>onion bulb / bull's eye</b> บน T2</li><li>Peripheral restricted diffusion + enhancement พบบ่อย</li><li>Severe acute demyelination, เป็น MS variant</li></ul>",
 ans:"Baló concentric sclerosis",
 ddx:"<b>Tumefactive MS</b> (open ring ไม่มีวงซ้อน) · <b>Abscess</b> · <b>Tumor</b>"},
{t:"Autoimmune",q:"หญิง 28 ปี sensory + motor ขาทั้ง 2 ข้างผิดปกติ (รูปที่ 2 = MRI brain/orbit 3 เดือนก่อน)",img:[["wm20","MRI C-spine · Sag T2, T1+C"],["wm21","MRI brain/orbit (3 เดือนก่อน)"],["wm24","อีกเคสตัวอย่าง: cord sag + axial T2"]],
 c1:"Cord lesion <b>ยาว ≥ 3 VB ต่อเนื่อง</b> อยู่ central cord, axial เห็น<b>จุดขาวกว่า CSF</b> (bright spotty) · ประวัติ optic nerve ผิดปกติก่อนหน้า",
 c2:"<b>NMOSD (AQP4-IgG)</b>",
 c3:"<ul><li>Triad: optic neuritis + myelitis + AQP4-IgG</li><li>Optic: ยาว, posterior ลาม <b>chiasm</b></li><li>Cord: <b>LETM</b> central + <b>bright spotty lesion</b></li><li>Brain: periependymal, <b>area postrema</b>, hypothalamus/thalamus · enhance แบบ cloud-like</li></ul>",
 ans:"NMOSD — LETM + bright spotty lesion",
 ddx:"<b>MOGAD</b> (conus, H-sign, optic anterior 2 ข้าง) · <b>MS</b> (cord สั้น peripheral) · <b>GFAP</b> (radial PV enhancement) · cord infarct, sarcoid, SLE"},
{t:"Autoimmune",q:"หญิง 21 ปี ตามัว + ขาอ่อนแรง + ปัสสาวะผิดปกติ",img:[["wm27","MRI orbit · Ax T2, T1+C · Whole spine Sag T2"]],
 c1:"Optic nerve <b>2 ข้าง</b> ส่วน anterior บวม + perineural enhancement · Cord: LETM ลงไปถึง <b>conus</b>",
 c2:"<b>MOGAD (MOG-IgG)</b>",
 c3:"<ul><li>เด็ก = ADEM-like, ผู้ใหญ่ = NMO-like</li><li>Optic neuritis 2 ข้าง (60%), anterior, disc edema, perineural enhance</li><li>Cord: LETM, <b>conus</b> (specific), axial <b>H-sign</b> (GM)</li><li>Brain: มักปกติ / deep GM / MCP / cortex (FLAMES), lesion หายหลังรักษา</li></ul>",
 ans:"MOGAD — bilateral anterior optic neuritis + conus LETM",
 ddx:"<b>NMOSD</b> (posterior optic/chiasm, bright spotty) · <b>MS</b> · <b>ADEM</b>"},
{t:"Autoimmune",q:"ผู้ป่วยมาด้วย seizure",img:[["wm31","MRI · Ax FLAIR, T1+C"]],
 c1:"FLAIR: <b>cortex ขาว/บวมข้างเดียว</b> (right convexity) · T1+C: leptomeningeal enhancement ตาม sulci บริเวณเดียวกัน",
 c2:"<b>FLAMES</b> — anti-MOG associated cortical encephalitis",
 c3:"<ul><li>FLAIR-hyperintense Lesions in Anti-MOG Encephalitis with Seizures</li><li>Unilateral cortical FLAIR hyperintensity ± leptomeningeal enhance</li><li>ตอบ steroid ดี, lesion หาย</li></ul>",
 ans:"FLAMES (MOGAD)",
 ddx:"<b>HSV encephalitis</b> (medial temporal, hemorrhage) · <b>post-ictal change</b> · autoimmune encephalitis อื่น · leptomeningeal carcinomatosis/meningitis"},
{t:"Autoimmune",q:"หญิง 39 ปี ซึมลง + urinary retention",img:[["wm35","MRI · FLAIR brain, Sag/Ax T2 spine"]],
 c1:"Lesion ฟุ้งขอบไม่ชัดหลายจุด 2 ข้างไม่สมมาตร ทั้ง <b>WM + deep GM</b> + brainstem + <b>cord</b>, อายุ lesion ใกล้กัน",
 c2:"<b>ADEM</b>",
 c3:"<ul><li>หลัง viral infection/vaccine, มี <b>encephalopathy</b></li><li>Monophasic 90%</li><li>Lesion punctate → tumefactive: subcortical WM, cortex, deep GM, brainstem, cord</li><li>Enhance พร้อมกัน (อายุเท่ากัน), follow-up ยุบ</li></ul>",
 ans:"ADEM — GM + WM + cord, monophasic",
 ddx:"<b>MS</b> (lesion ต่างอายุ, ไม่ค่อยโดน deep GM) · <b>MOGAD</b> · <b>NMOSD</b> · viral encephalitis · vasculitis"},
{t:"Infectious",q:"ชาย 45 ปี HIV อ่อนแรงทั่วไป + cognitive decline",img:[["wm38","MRI · T2, FLAIR, Cor T2, DWI/ADC"]],
 c1:"<b>Atrophy</b> ทั่วสมอง + periventricular/deep WM T2 hyper แบบ <b>symmetric</b> 2 ข้าง, spare U-fibers, ไม่มี mass effect",
 c2:"<b>HIV encephalopathy</b>",
 c3:"<ul><li>HIV ทำลายสมองโดยตรง, 15–20% ของ AIDS</li><li>Global atrophy + symmetric PV/deep WM hyperintensity</li><li>ไม่ enhance, ไม่มี mass effect</li></ul>",
 ans:"HIV encephalopathy",
 ddx:"<b>PML</b> (asymmetric, U-fiber) · <b>CMV</b> (ependymal enhance) · <b>SVD</b> · toxic leukoencephalopathy"},
{t:"Infectious",q:"ชาย 55 ปี HIV ขาดยา HAART, hemiparesis ซ้าย + homonymous hemianopia ค่อยๆ เป็น",img:[["wm41","MRI · Ax FLAIR"]],
 c1:"FLAIR ขาวที่ subcortical WM <b>ลามถึง U-fibers</b> (ติดขอบ cortex) <b>ข้างเดียว/ไม่สมมาตร</b> ที่ right parieto-occipital, ไม่มี mass effect",
 c2:"<b>PML</b> (JC virus)",
 c3:"<ul><li>JC virus reactivate, CD4 &lt; 100</li><li>Multifocal asymmetric subcortical + deep WM, <b>involve U-fibers</b></li><li>ไม่ enhance, ไม่มี mass effect · T1 ดำ</li></ul>",
 ans:"PML",
 ddx:"<b>HIV encephalopathy</b> (symmetric, spare U-fiber) · <b>Lymphoma/toxo</b> (enhance + mass effect) · infarct (vascular territory, DWI)"},
{t:"Vascular",q:"ชาย 42 ปี ปวดหัว สับสน เชื่องช้า 4 เดือน",img:[["wm44","MRI brain · FLAIR, T2, T1, DWI, SWI"],["wm45","MRI C-spine · Sag T2, T1+C"]],
 c1:"WM hyperintensity กระจาย + infarct/hemorrhage หลายจุดต่างอายุ, parenchymal/leptomeningeal enhancement เป็น<b>จุดๆ</b>, cord ร่วมด้วย",
 c2:"<b>PACNS</b> (Primary angiitis of the CNS)",
 c3:"<ul><li>อายุ 50–60s, headache + encephalopathy, CSF protein สูง</li><li>PV WMH, multiple cortical-subcortical infarcts, hemorrhage, enhancement = <b>spots and dots</b></li><li>VWI: smooth long concentric wall enhancement · DSA gold standard</li><li>MRI + CSF ปกติ → high NPV</li></ul>",
 ans:"PACNS",
 ddx:"<b>Intravascular lymphoma</b> · <b>RCVS</b> (vessel wall ไม่ enhance, reversible) · <b>Susac</b> (CC snowball) · <b>CLIPPERS</b> · secondary vasculitis (SLE, infection)"},
{t:"Vascular",q:"หญิง 65 ปี ความจำเสื่อม",img:[["wm50","MRI · FLAIR, SWI/GRE"]],
 c1:"Confluent WMH ที่ <b>deep WM</b> + periventricular caps 2 ข้างสมมาตร, <b>spare U-fiber</b> และ corpus callosum, มี atrophy",
 c2:"<b>Chronic microangiopathy (SVD)</b>",
 c3:"<ul><li>สัมพันธ์อายุ + HT</li><li>Vascular end zone: BG, corona radiata, centrum semiovale, central pons</li><li>Lacune, deep microbleed, atrophy ร่วม</li><li>ไม่มี cord lesion</li></ul>",
 ans:"Small vessel disease",
 ddx:"<b>MS</b> (Dawson, juxtacortical, callososeptal, cord) · <b>CADASIL</b> (anterior temporal + external capsule) · <b>CAA</b> (lobar microbleed)"},
{t:"Toxic-metabolic",q:"หญิง 47 ปี ปวดหัว",img:[["wm55","CT brain"],["wm56","MRI · FLAIR"],["wm57","MRI · DWI, ADC, SWI"]],
 c1:"Hypodensity/FLAIR hyper ที่ cortex + subcortical <b>parieto-occipital 2 ข้าง</b> (ไม่สมมาตร) = vasogenic edema, ส่วนใหญ่ DWI ไม่ restrict",
 c2:"<b>PRES</b> (ประวัติความดันสูงมาก)",
 c3:"<ul><li>Autoregulation เสีย: HT, preeclampsia, chemo</li><li>95% parieto-occipital, bilateral asymmetric</li><li>± BG/pons/cerebellum (central variant), ± enhance, ± hemorrhage</li><li>DWI มักปกติ</li></ul>",
 ans:"PRES",
 ddx:"<b>PCA infarct</b> (DWI restrict, territory) · <b>Venous infarct</b> · <b>Hypoglycemia/seizure</b> · PML · gliomatosis"},
{t:"Toxic-metabolic",q:"ผู้ป่วยความดันสูงมาก (เคสเพิ่ม)",img:[["wm59","MRI · Ax FLAIR"]],
 c1:"FLAIR hyper ที่ <b>pons/brainstem + cerebellum + BG/thalamus</b> แต่ supratentorial cortex ค่อนข้างปกติ",
 c2:"<b>Central variant PRES</b>",
 c3:"<ul><li>PRES ที่โดน brainstem, cerebellum, BG, thalamus เด่น (spare parieto-occipital)</li><li>Vasogenic edema, ไม่ restrict</li></ul>",
 ans:"Central variant PRES",
 ddx:"<b>ODS</b> (central pons trident) · <b>Rhombencephalitis</b> · <b>CLIPPERS</b> · brainstem glioma · ADEM"},
{t:"Toxic-metabolic",q:"หญิง 72 ปี ซึมลง (AMS)",img:[["wm61","MRI · FLAIR, T1+C"]],
 c1:"T2/FLAIR ขาวกลาง pons โดย<b>spare ขอบ pons และ CST</b> (trident) + BG/thalamus 2 ข้างสมมาตร",
 c2:"<b>Osmotic demyelination</b> (ประวัติแก้ hyponatremia เร็วเกิน)",
 c3:"<ul><li>Pons 65%, extrapontine 35% (BG, thalamus, WM)</li><li>Central pons spare CST + periphery = <b>trident</b></li><li>DWI restrict ได้ตั้งแต่ early</li></ul>",
 ans:"ODS (CPM + EPM)",
 ddx:"<b>Pontine infarct</b> (ไม่ spare ขอบ, ข้างเดียว) · <b>Central PRES</b> · <b>SVD central pons</b> · Wernicke · brainstem glioma"},
{t:"Toxic-metabolic",q:"ชาย 20 ปี found down",img:[["wm64","MRI · FLAIR"],["wm65","MRI · DWI, ADC"]],
 c1:"T2/FLAIR hyper <b>symmetric</b> ที่ posterior WM, splenium, internal capsule, globus pallidus, cerebellar peduncle + <b>DWI restrict</b>",
 c2:"<b>Heroin-induced (inhalational) leukoencephalopathy</b> — chasing the dragon",
 c3:"<ul><li>สูดไอ heroin ที่เผา</li><li>Symmetric posterior WM, splenium, PLIC, GP, cerebellar peduncles</li><li>Restricted diffusion</li></ul>",
 ans:"Toxic leukoencephalopathy (heroin)",
 ddx:"<b>Delayed post-hypoxic leukoencephalopathy</b> · <b>MTX/chemo</b> · <b>CO poisoning</b> (GP) · methanol (putamen) · metabolic leukodystrophy"},
{t:"Toxic-metabolic",q:"หญิง 25 ปี มะเร็ง osteosarcoma, hemiparesis ขวาเฉียบพลัน",img:[["wm67","MRI · FLAIR, DWI, ADC"]],
 c1:"<b>DWI restrict</b> ที่ periventricular/centrum semiovale <b>2 ข้างสมมาตร</b> ไม่ตาม vascular territory, FLAIR เปลี่ยนน้อย",
 c2:"<b>Methotrexate-related (toxic) leukoencephalopathy</b>",
 c3:"<ul><li>อาการ stroke-like ช่วงได้ chemo (MTX, 5-FU)</li><li>Bilateral symmetric WM restricted diffusion, reversible</li><li>Key: symmetric + restrict + history</li></ul>",
 ans:"MTX leukoencephalopathy",
 ddx:"<b>Acute infarct</b> (ตาม territory, ข้างเดียว) · <b>Heroin</b> · <b>PRES</b> · delayed post-HIE · radiation"},
{t:"Mimics",q:"หญิง 35 ปี ปวดหัวมากขึ้นเรื่อยๆ เวียนหัว สับสนเล็กน้อย",img:[["wm69","MRI · FLAIR, T1+C"]],
 c1:"T2/FLAIR ขาวฟุ้ง <b>infiltrative หลาย lobe</b> ข้าม corpus callosum, มี mass effect เล็กน้อย, <b>แทบไม่ enhance</b>",
 c2:"<b>Diffuse glioma, gliomatosis cerebri pattern</b> (Dx จริง: astrocytoma grade 3, old: anaplastic astrocytoma)",
 c3:"<ul><li>Infiltrative T2 abnormality ≥ 3 lobes, gyral expansion</li><li>Enhancement น้อย/ไม่มี, MRS ↑Cho, perfusion อาจสูง</li><li>Mimic ของ demyelination / leukoencephalopathy</li></ul>",
 ans:"Tumor mimic — gliomatosis pattern",
 ddx:"<b>Demyelination/ADEM</b> · <b>PML</b> · <b>Lymphomatosis cerebri</b> · toxic leukoencephalopathy · vasculitis"},
{t:"Mimics",q:"หญิง 46 ปี การเคลื่อนไหวผิดปกติ",img:[["wm70","MRI · FLAIR, DWI, SWI, T1+C"]],
 c1:"WM lesions <b>หลายจุดกระจาย 2 ข้าง</b> บางจุด DWI restrict (infarct-like) ต่างอายุ, enhancement <b>จุด/เส้นเล็กๆ</b>",
 c2:"<b>Intravascular lymphoma</b>",
 c3:"<ul><li>Lymphoma cell อุดหลอดเลือดเล็ก → infarct หลาย territory ต่างอายุ</li><li>WM lesions + DWI restrict + punctate/linear enhancement</li><li>LDH สูง, Dx ด้วย biopsy</li></ul>",
 ans:"Intravascular lymphoma (mimic)",
 ddx:"<b>PACNS/vasculitis</b> · <b>Embolic infarct</b> · <b>MS/ADEM</b> · GFAP astrocytopathy"},
{t:"Other inflammatory",q:"ชาย 32 ปี ไข้ ปวดหัว ต่อมาแขนขาอ่อนแรง",img:[["wm72","MRI spine · Sag/Ax T2, T1+C"],["wm73","MRI brain · T1+C, FLAIR"]],
 c1:"Brain T1+C: <b>linear radial perivascular enhancement</b> วิ่งตั้งฉากกับ ventricle · Spine: <b>LETM</b> ± leptomeningeal enhance",
 c2:"<b>GFAP astrocytopathy</b> (GFAP-IgG)",
 c3:"<ul><li>Meningoencephalomyelitis, steroid-responsive, paraneoplastic ~38%</li><li>Diffuse T2 (75%), <b>linear radial PV enhancement</b> (50%), leptomeningeal (33%), LETM (71%)</li><li>Optic nerve sheath edema/enhance</li></ul>",
 ans:"GFAP astrocytopathy",
 ddx:"<b>NMOSD/MOGAD</b> (LETM) · <b>Neurosarcoidosis</b> · <b>Intravascular lymphoma</b> · <b>CNS vasculitis</b> · infectious meningoencephalitis (TB)"},
{t:"Other inflammatory",q:"หญิง 42 ปี เดินผิดปกติ",img:[["wm76","MRI · FLAIR, Sag T2 cord"],["wm77","MRI · T1+C"]],
 c1:"T1+C: <b>punctate + curvilinear enhancement เต็ม pons</b> (peppering) ลาม MCP/cerebellum + cord, mass effect น้อย",
 c2:"<b>CLIPPERS</b>",
 c3:"<ul><li>Chronic Lymphocytic Inflammation with Pontine Perivascular Enhancement Responsive to Steroids</li><li>Hindbrain punctate/curvilinear enhancement, ลามขึ้น juxtacortical ลงถึง conus</li><li>ตอบ steroid → resolve ในไม่กี่สัปดาห์ (ส่วนหนึ่งของ Dx)</li></ul>",
 ans:"CLIPPERS",
 ddx:"<b>Lymphoma</b> · <b>Neurosarcoidosis</b> · <b>GFAP</b> · <b>Vasculitis/Behçet</b> · glioma"},
{t:"Other inflammatory",q:"ชาย 66 ปี เห็นภาพซ้อน + เดินเซ (MRI วันที่ 0 → 7 → 15)",img:[["wm81","MRI วันแรก"],["wm82","MRI 1 สัปดาห์ต่อมา"],["wm83","MRI 2 สัปดาห์ต่อมา"],["wm84","MRI · T1+C, SWI"]],
 c1:"Lesion <b>เล็กใน brainstem</b> แล้ว<b>โตเร็ว</b>ใน serial MRI ภายในไม่กี่วัน → กลายเป็น hemorrhagic/ring lesion",
 c2:"<b>Listeria rhombencephalitis</b>",
 c3:"<ul><li>Rhombencephalitis = inflammation ที่ hindbrain (brainstem + cerebellum)</li><li>สาเหตุ: Listeria, TB, paraneoplastic, viral/fungal</li><li>Listeria: brainstem lesion โตเร็ว → microabscess/hemorrhage, enhance</li></ul>",
 ans:"Listeria rhombencephalitis",
 ddx:"<b>Behçet</b> · <b>Vasculitis</b> · <b>Demyelination</b> · paraneoplastic/viral rhombencephalitis · brainstem tumor"}
];
WMCASES.forEach((c,i)=>{c.img.forEach(([n,tag])=>{if(!IMG[n])IMG[n]={tag:tag,cap:"",cr:WMCR,lic:"เพื่อการศึกษา"}})});
LESSONS.w=[
{t:"Summary",h:"วิธีเล่นชุดนี้",b:`<ol><li>ดูรูป แล้วตอบในใจ: <b>จุดสังเกต lesion</b> → แตะเพื่อเปิด</li><li><b>นึกถึงโรคอะไร</b> → แตะเพื่อเปิด</li><li><b>โรคนี้มี imaging อย่างไร</b> → แตะเพื่อเปิด</li><li>เปิด <b>เฉลย + DDx</b> แล้วกดให้คะแนนตัวเอง ✓ / ✗</li></ol><p class="note">รูปจาก handout อ.จิตสุภา (label เฉลยถูกปิดไว้)</p>`},
{t:"Summary",h:"จุดแยกโรค White matter disease",b:`<div class="vtw"><table class="vt"><tr><th>โรค</th><th>Location เด่น</th><th>จุดแยก (key)</th></tr>
<tr><td><b>MS</b></td><td>PV (Dawson), juxtacortical, infratentorial peripheral, cord สั้น, optic สั้น</td><td>Lesion ต่างอายุ (DIT), CVS, PRL</td></tr>
<tr><td><b>Tumefactive MS</b></td><td>WM ก้อน &gt; 2 cm</td><td>Open ring, low rCBV, mass effect น้อย</td></tr>
<tr><td><b>Baló</b></td><td>WM</td><td>วงซ้อน onion bulb</td></tr>
<tr><td><b>NMOSD</b></td><td>Optic posterior/chiasm, LETM central, periependymal, area postrema</td><td>Bright spotty, cloud-like enhance</td></tr>
<tr><td><b>MOGAD</b></td><td>Optic anterior 2 ข้าง, conus, deep GM, cortex</td><td>H-sign, perineural enhance, FLAMES, หายหลังรักษา</td></tr>
<tr><td><b>ADEM</b></td><td>WM + deep GM + brainstem + cord</td><td>Encephalopathy, lesion อายุเท่ากัน, monophasic</td></tr>
<tr><td><b>HIV</b></td><td>PV/deep WM</td><td>Symmetric + atrophy, spare U-fiber</td></tr>
<tr><td><b>PML</b></td><td>Subcortical + U-fiber</td><td>Asymmetric, ไม่ enhance, ไม่มี mass effect</td></tr>
<tr><td><b>SVD</b></td><td>Deep WM, BG, central pons</td><td>Spare U-fiber + CC, lacune, deep microbleed, ไม่มี cord</td></tr>
<tr><td><b>PACNS</b></td><td>Cortical-subcortical หลาย territory</td><td>Infarct + bleed ต่างอายุ, spots &amp; dots, VWI concentric</td></tr>
<tr><td><b>PRES</b></td><td>Parieto-occipital (central: brainstem, BG)</td><td>Vasogenic, DWI ปกติ, HT/preeclampsia</td></tr>
<tr><td><b>ODS</b></td><td>Central pons ± BG/thalamus</td><td>Trident (spare CST + ขอบ), แก้ Na เร็ว</td></tr>
<tr><td><b>Toxic (MTX, heroin)</b></td><td>PV/posterior WM, splenium, PLIC, GP</td><td>Bilateral symmetric + DWI restrict + history</td></tr>
<tr><td><b>Gliomatosis</b></td><td>หลาย lobe</td><td>Infiltrative, gyral expansion, enhance น้อย</td></tr>
<tr><td><b>Intravascular lymphoma</b></td><td>WM หลายจุด</td><td>Infarct-like ต่างอายุ + punctate/linear enhance</td></tr>
<tr><td><b>GFAP</b></td><td>PV WM, cord</td><td>Linear radial PV enhancement + LETM</td></tr>
<tr><td><b>CLIPPERS</b></td><td>Pons, MCP, cerebellum</td><td>Punctate pepper enhance, ตอบ steroid</td></tr>
<tr><td><b>Listeria</b></td><td>Brainstem/cerebellum</td><td>โตเร็วใน serial MRI → hemorrhagic/abscess</td></tr>
</table></div>`}
];
