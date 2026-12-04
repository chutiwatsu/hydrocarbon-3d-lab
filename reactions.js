function hexPos(i, r) {
  const ang = (i * Math.PI) / 3;
  return [Math.cos(ang) * r, 0, Math.sin(ang) * r];
}

export const REACTIONS = [
  {
    id: 'alkane',
    classLabel: 'Alkane (แอลเคน)',
    tagColor: '#38bdf8',
    title: 'ปฏิกิริยาการแทนที่ของมีเทน',
    shortEq: 'CH₄ + Cl₂ → CH₃Cl + HCl',
    equation: 'CH₄ + Cl₂  ──(แสง UV)──▶  CH₃Cl + HCl',
    reactionType: 'Free-Radical Substitution (การแทนที่ด้วยอนุมูลอิสระ)',
    geometrySummary: 'sp³ ทรงสี่หน้า (109.5°) → sp³ ทรงสี่หน้า (109.5°)',
    hybridInfo:
      'คาร์บอนในมีเทน (CH₄) มีไฮบริไดเซชันแบบ sp³ รูปร่างทรงสี่หน้า (109.5°) พันธะทั้งหมดเป็นพันธะเดี่ยว (σ) ที่แข็งแรง หลังเกิดการแทนที่ด้วย Cl อะตอม คาร์บอนยังคงเป็น sp³ ทรงสี่หน้าเช่นเดิม',
    keyPoints: [
      'แอลเคนเป็นสารประกอบอิ่มตัว จึงไม่เกิดปฏิกิริยาการเติม',
      'ต้องใช้แสง UV (hν) หรือความร้อนเพื่อสลายพันธะ Cl–Cl ให้เป็นอนุมูลอิสระ',
      'ไม่ฟอกสีสารละลายโบรมีน (Br₂) ในที่มืด แต่จะฟอกสีได้ช้า ๆ เมื่อมีแสง UV และเกิดแก๊ส HBr'
    ],
    stages: [
      {
        t: 0.0,
        short: '1. สารตั้งต้น',
        heading: 'มีเทน (CH₄) และคลอรีน (Cl₂)',
        desc: 'มีเทนมีพันธะเดี่ยว C–H แบบ σ ทั้ง 4 พันธะที่เสถียร ส่วน Cl₂ อยู่ใกล้เคียงแต่ยังไม่ทำปฏิกิริยาหากไม่มีพลังงานกระตุ้น'
      },
      {
        t: 0.33,
        short: '2. กระตุ้นด้วย UV',
        heading: 'ขั้นเริ่มต้น (Initiation) ด้วยแสง UV',
        desc: 'พลังงานแสง UV (เรืองแสงสีม่วง) ทำให้พันธะ Cl–Cl แตกออกอย่างสม่ำเสมอ (homolytic cleavage) ได้อนุมูลอิสระ Cl• ที่ว่องไวมาก'
      },
      {
        t: 0.66,
        short: '3. แทนที่อะตอม H',
        heading: 'การสลายพันธะ C–H และสร้าง C–Cl',
        desc: 'อนุมูลอิสระ Cl• เข้าชนและดึงอะตอม H ออกไปเกิด HCl ขณะที่อะตอม Cl อีกตัวเข้าจับกับคาร์บอนแทนที่ตำแหน่งของ H'
      },
      {
        t: 1.0,
        short: '4. ผลิตภัณฑ์',
        heading: 'คลอโรมีเทน (CH₃Cl) + ไฮโดรเจนคลอไรด์ (HCl)',
        desc: 'ได้ผลิตภัณฑ์เป็นคลอโรมีเทน (ยังคงรูปร่างทรงสี่หน้า sp³) และแก๊ส HCl เป็นผลิตภัณฑ์พลอยได้'
      }
    ],
    keyframes: [
      {
        t: 0.0,
        atoms: {
          C1: { el: 'C', pos: [-1.3, 0, 0] },
          H1: { el: 'H', pos: [-1.95, 0.85, 0.52] },
          H2: { el: 'H', pos: [-1.95, -0.85, 0.52] },
          H3: { el: 'H', pos: [-1.95, 0, -0.95] },
          H4: { el: 'H', pos: [-0.2, 0, 0] },
          Cl1: { el: 'Cl', pos: [1.9, 0.3, 0] },
          Cl2: { el: 'Cl', pos: [3.15, 0.3, 0] }
        },
        bonds: [
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1 },
          { a: 'C1', b: 'H4', order: 1 },
          { a: 'Cl1', b: 'Cl2', order: 1 }
        ],
        fx: { pos: [2.5, 1.8, 0], opacity: 0, color: 0xa855f7 }
      },
      {
        t: 0.33,
        atoms: {
          C1: { el: 'C', pos: [-1.3, 0, 0] },
          H1: { el: 'H', pos: [-1.95, 0.85, 0.52] },
          H2: { el: 'H', pos: [-1.95, -0.85, 0.52] },
          H3: { el: 'H', pos: [-1.95, 0, -0.95] },
          H4: { el: 'H', pos: [-0.2, 0, 0] },
          Cl1: { el: 'Cl', pos: [1.35, 0.2, 0] },
          Cl2: { el: 'Cl', pos: [2.95, -0.3, 0] }
        },
        bonds: [
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1 },
          { a: 'C1', b: 'H4', order: 1 },
          { a: 'Cl1', b: 'Cl2', order: 1, state: 'breaking', opacity: 0.55 }
        ],
        fx: { pos: [2.1, 1.35, 0], opacity: 1.0, color: 0xa855f7 }
      },
      {
        t: 0.66,
        atoms: {
          C1: { el: 'C', pos: [-1.3, 0, 0] },
          H1: { el: 'H', pos: [-1.95, 0.85, 0.52] },
          H2: { el: 'H', pos: [-1.95, -0.85, 0.52] },
          H3: { el: 'H', pos: [-1.95, 0, -0.95] },
          H4: { el: 'H', pos: [1.15, -0.95, 0] },
          Cl1: { el: 'Cl', pos: [0.35, 0.12, 0] },
          Cl2: { el: 'Cl', pos: [2.35, -0.95, 0] }
        },
        bonds: [
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1 },
          { a: 'C1', b: 'H4', order: 1, state: 'breaking', opacity: 0.25 },
          { a: 'C1', b: 'Cl1', order: 1, state: 'forming', opacity: 0.85 },
          { a: 'H4', b: 'Cl2', order: 1, state: 'forming', opacity: 0.85 }
        ],
        fx: { pos: [2.1, 1.35, 0], opacity: 0, color: 0xa855f7 }
      },
      {
        t: 1.0,
        atoms: {
          C1: { el: 'C', pos: [-1.3, 0, 0] },
          H1: { el: 'H', pos: [-1.95, 0.85, 0.52] },
          H2: { el: 'H', pos: [-1.95, -0.85, 0.52] },
          H3: { el: 'H', pos: [-1.95, 0, -0.95] },
          H4: { el: 'H', pos: [1.85, -1.1, 0] },
          Cl1: { el: 'Cl', pos: [0.15, 0, 0] },
          Cl2: { el: 'Cl', pos: [2.95, -1.1, 0] }
        },
        bonds: [
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1 },
          { a: 'C1', b: 'Cl1', order: 1 },
          { a: 'H4', b: 'Cl2', order: 1 }
        ],
        fx: { pos: [2.1, 1.35, 0], opacity: 0, color: 0xa855f7 }
      }
    ]
  },
  {
    id: 'alkene',
    classLabel: 'Alkene (แอลคีน)',
    tagColor: '#0ea5e9',
    title: 'ปฏิกิริยาการเติมโบรมีนของอีทีน',
    shortEq: 'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br',
    equation: 'CH₂=CH₂ + Br₂  ──(ในที่มืด)──▶  CH₂Br–CH₂Br',
    reactionType: 'Electrophilic Addition (การเติมด้วยอิเล็กโทรฟิล)',
    geometrySummary: 'sp² แบนราบ (120°) → sp³ ทรงสี่หน้า (109.5°)',
    hybridInfo:
      'อีทีน (CH₂=CH₂) มีพันธะคู่ C=C (1σ + 1π) รูปร่างแบนราบ (120°) เมื่อเกิดการเติม Br₂ พันธะ π จะแตกออกและเปลี่ยนไฮบริไดเซชันเป็น sp³ ทรงสี่หน้า (109.5°)',
    keyPoints: [
      'พันธะ π มีอิเล็กตรอนหนาแน่นและแตกง่ายกว่าพันธะ σ จึงเกิดปฏิกิริยาการเติมได้ทันที',
      'ฟอกสีน้ำตาลแดงของ Br₂ ได้ทันทีแม้ในที่มืด (ใช้ทดสอบสารประกอบไม่อิ่มตัว)',
      'Br ทั้ง 2 อะตอมเข้าจับคนละด้านของระนาบเดิม (Anti-addition)'
    ],
    stages: [
      {
        t: 0.0,
        short: '1. สารตั้งต้น',
        heading: 'อีทีน (CH₂=CH₂) และโบรมีน (Br₂)',
        desc: 'อีทีนมีรูปร่างแบนราบและมีกลุ่มหมอกอิเล็กตรอนของพันธะ π ล้อมรอบพันธะคู่ C=C ส่วน Br₂ เคลื่อนที่เข้าใกล้จากด้านบน'
      },
      {
        t: 0.33,
        short: '2. พันธะ π เข้าทำปฏิกิริยา',
        heading: 'การเหนี่ยวนำขั้วและเปิดพันธะ π',
        desc: 'อิเล็กตรอนจากพันธะ π ดึงดูด Br ตัวแรกให้เกิดขั้วบวกบางส่วน พันธะ Br–Br เริ่มยืดออกและแตกสลาย'
      },
      {
        t: 0.66,
        short: '3. ไอออนสะพานโบรโมเนียม',
        heading: 'Bromonium Ion & Anti-Addition',
        desc: 'Br⁺ ตัวแรกเชื่อมระหว่าง C ทั้ง 2 อะตอมชั่วคราว ขณะที่ Br⁻ อีกตัวอ้อมเข้าโจมตีจากด้านตรงข้าม (ด้านล่าง)'
      },
      {
        t: 1.0,
        short: '4. ผลิตภัณฑ์',
        heading: '1,2-ไดโบรโมอีเทน (CH₂Br–CH₂Br)',
        desc: 'พันธะคู่กลายเป็นพันธะเดี่ยว C–C สมบูรณ์ คาร์บอนเปลี่ยนรูปเป็นทรงสี่หน้า sp³ และสีน้ำตาลแดงของ Br₂ หายไป'
      }
    ],
    keyframes: [
      {
        t: 0.0,
        atoms: {
          C1: { el: 'C', pos: [-0.72, 0, 0] },
          C2: { el: 'C', pos: [0.72, 0, 0] },
          H1: { el: 'H', pos: [-1.35, 0.78, 0.55] },
          H2: { el: 'H', pos: [-1.35, -0.78, -0.55] },
          H3: { el: 'H', pos: [1.35, 0.78, -0.55] },
          H4: { el: 'H', pos: [1.35, -0.78, 0.55] },
          Br1: { el: 'Br', pos: [-0.35, 2.35, 0] },
          Br2: { el: 'Br', pos: [0.95, 2.65, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 2 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C2', b: 'H3', order: 1 },
          { a: 'C2', b: 'H4', order: 1 },
          { a: 'Br1', b: 'Br2', order: 1 }
        ]
      },
      {
        t: 0.33,
        atoms: {
          C1: { el: 'C', pos: [-0.72, 0, 0] },
          C2: { el: 'C', pos: [0.72, 0, 0] },
          H1: { el: 'H', pos: [-1.42, 0.55, 0.68] },
          H2: { el: 'H', pos: [-1.42, -0.75, -0.55] },
          H3: { el: 'H', pos: [1.42, 0.55, -0.68] },
          H4: { el: 'H', pos: [1.42, -0.75, 0.55] },
          Br1: { el: 'Br', pos: [0, 1.45, 0] },
          Br2: { el: 'Br', pos: [1.35, 2.25, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 2 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C2', b: 'H3', order: 1 },
          { a: 'C2', b: 'H4', order: 1 },
          { a: 'Br1', b: 'Br2', order: 1, state: 'breaking', opacity: 0.5 },
          { a: 'C1', b: 'Br1', order: 1, state: 'forming', opacity: 0.55 },
          { a: 'C2', b: 'Br1', order: 1, state: 'forming', opacity: 0.55 }
        ]
      },
      {
        t: 0.66,
        atoms: {
          C1: { el: 'C', pos: [-0.76, 0, 0] },
          C2: { el: 'C', pos: [0.76, 0, 0] },
          H1: { el: 'H', pos: [-1.45, -0.25, 0.85] },
          H2: { el: 'H', pos: [-1.45, -0.55, -0.75] },
          H3: { el: 'H', pos: [1.45, 0.45, -0.82] },
          H4: { el: 'H', pos: [1.45, 0.35, 0.82] },
          Br1: { el: 'Br', pos: [-0.45, 1.35, 0] },
          Br2: { el: 'Br', pos: [0.85, -1.65, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C2', b: 'H3', order: 1 },
          { a: 'C2', b: 'H4', order: 1 },
          { a: 'C1', b: 'Br1', order: 1, state: 'forming', opacity: 0.9 },
          { a: 'C2', b: 'Br1', order: 1, state: 'breaking', opacity: 0.3 },
          { a: 'C2', b: 'Br2', order: 1, state: 'forming', opacity: 0.7 }
        ]
      },
      {
        t: 1.0,
        atoms: {
          C1: { el: 'C', pos: [-0.78, 0, 0] },
          C2: { el: 'C', pos: [0.78, 0, 0] },
          H1: { el: 'H', pos: [-1.42, -0.45, 0.82] },
          H2: { el: 'H', pos: [-1.42, -0.45, -0.82] },
          H3: { el: 'H', pos: [1.42, 0.45, -0.82] },
          H4: { el: 'H', pos: [1.42, 0.45, 0.82] },
          Br1: { el: 'Br', pos: [-0.95, 1.45, 0] },
          Br2: { el: 'Br', pos: [0.95, -1.45, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C1', b: 'H2', order: 1 },
          { a: 'C2', b: 'H3', order: 1 },
          { a: 'C2', b: 'H4', order: 1 },
          { a: 'C1', b: 'Br1', order: 1 },
          { a: 'C2', b: 'Br2', order: 1 }
        ]
      }
    ]
  },
  {
    id: 'alkyne',
    classLabel: 'Alkyne (แอลไคน์)',
    tagColor: '#f59e0b',
    title: 'ปฏิกิริยาการเติมไฮโดรเจนของอีไทน์',
    shortEq: 'HC≡CH + 2H₂ → CH₃–CH₃',
    equation: 'HC≡CH + 2H₂  ──(Ni / Pt)──▶  CH₃–CH₃',
    reactionType: 'Catalytic Hydrogenation (การเติมไฮโดรเจน 2 ขั้น)',
    geometrySummary: 'sp เส้นตรง (180°) → sp² แบนราบ (120°) → sp³ ทรงสี่หน้า (109.5°)',
    hybridInfo:
      'อีไทน์ (HC≡CH) มีพันธะสาม (1σ + 2π) รูปร่างเส้นตรง (180°) เมื่อเติม H₂ โมลที่ 1 จะกลายเป็นแอลคีน (120°) และเมื่อเติม H₂ โมลที่ 2 จะกลายเป็นแอลเคน (109.5°)',
    keyPoints: [
      'แอลไคน์มีพันธะ π ถึง 2 พันธะ จึงรับการเติมได้มากถึง 2 โมลต่อ 1 โมลแอลไคน์',
      'ต้องใช้ตัวเร่งปฏิกิริยาโลหะ เช่น Ni, Pt หรือ Pd ช่วยดูดซับและสลายพันธะ H–H',
      'รูปร่างโมเลกุลพับงอลงเรื่อย ๆ จาก 180° → 120° → 109.5°'
    ],
    stages: [
      {
        t: 0.0,
        short: '1. อีไทน์ (180°)',
        heading: 'อีไทน์ (HC≡CH) + แก๊สไฮโดรเจน 2 โมล',
        desc: 'อีไทน์เรียงตัวเป็นเส้นตรง 180° มีพันธะสาม C≡C ล้อมรอบด้วยกลุ่มหมอกอิเล็กตรอน π สองระนาบ'
      },
      {
        t: 0.35,
        short: '2. เติม H₂ โมลที่ 1',
        heading: 'สลายพันธะ π แรก → เกิดอีทีน (CH₂=CH₂)',
        desc: 'H₂ คู่แรกเข้าจับกับ C ทั้งสองฝั่ง พันธะสามลดระดับเป็นพันธะคู่ และมุมพันธะงอลงเป็น 120° (sp²)'
      },
      {
        t: 0.7,
        short: '3. เติม H₂ โมลที่ 2',
        heading: 'สลายพันธะ π ที่สองเข้าสู่แอลเคน',
        desc: 'H₂ คู่ที่สองเข้าเติมที่พันธะคู่ที่เหลืออยู่ ทำให้พันธะ C–C กลายเป็นพันธะเดี่ยว'
      },
      {
        t: 1.0,
        short: '4. อีเทน (109.5°)',
        heading: 'ผลิตภัณฑ์อิ่มตัว: อีเทน (CH₃–CH₃)',
        desc: 'ได้อีเทนที่มีรูปร่างทรงสี่หน้า (sp³, 109.5°) ทั้งสองคาร์บอน อิ่มตัวสมบูรณ์'
      }
    ],
    keyframes: [
      {
        t: 0.0,
        atoms: {
          C1: { el: 'C', pos: [-0.62, 0, 0] },
          C2: { el: 'C', pos: [0.62, 0, 0] },
          H1: { el: 'H', pos: [-1.75, 0, 0] },
          H2: { el: 'H', pos: [1.75, 0, 0] },
          H3: { el: 'H', pos: [-0.5, 2.2, 0] },
          H4: { el: 'H', pos: [0.5, 2.2, 0] },
          H5: { el: 'H', pos: [-0.5, -2.3, 0] },
          H6: { el: 'H', pos: [0.5, -2.3, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 3 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'H3', b: 'H4', order: 1 },
          { a: 'H5', b: 'H6', order: 1 }
        ]
      },
      {
        t: 0.35,
        atoms: {
          C1: { el: 'C', pos: [-0.7, 0, 0] },
          C2: { el: 'C', pos: [0.7, 0, 0] },
          H1: { el: 'H', pos: [-1.45, -0.72, 0] },
          H2: { el: 'H', pos: [1.45, -0.72, 0] },
          H3: { el: 'H', pos: [-1.35, 0.92, 0] },
          H4: { el: 'H', pos: [1.35, 0.92, 0] },
          H5: { el: 'H', pos: [-0.5, -2.15, 0.2] },
          H6: { el: 'H', pos: [0.5, -2.15, -0.2] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 2 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1, state: 'forming', opacity: 0.95 },
          { a: 'C2', b: 'H4', order: 1, state: 'forming', opacity: 0.95 },
          { a: 'H5', b: 'H6', order: 1 }
        ]
      },
      {
        t: 0.7,
        atoms: {
          C1: { el: 'C', pos: [-0.76, 0, 0] },
          C2: { el: 'C', pos: [0.76, 0, 0] },
          H1: { el: 'H', pos: [-1.42, -0.35, 0.72] },
          H2: { el: 'H', pos: [1.42, -0.35, -0.72] },
          H3: { el: 'H', pos: [-1.42, 0.9, 0] },
          H4: { el: 'H', pos: [1.42, 0.9, 0] },
          H5: { el: 'H', pos: [-1.15, -1.05, -0.65] },
          H6: { el: 'H', pos: [1.15, -1.05, 0.65] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1 },
          { a: 'C2', b: 'H4', order: 1 },
          { a: 'H5', b: 'H6', order: 1, state: 'breaking', opacity: 0.25 },
          { a: 'C1', b: 'H5', order: 1, state: 'forming', opacity: 0.75 },
          { a: 'C2', b: 'H6', order: 1, state: 'forming', opacity: 0.75 }
        ]
      },
      {
        t: 1.0,
        atoms: {
          C1: { el: 'C', pos: [-0.78, 0, 0] },
          C2: { el: 'C', pos: [0.78, 0, 0] },
          H1: { el: 'H', pos: [-1.42, -0.45, 0.82] },
          H2: { el: 'H', pos: [1.42, -0.45, -0.82] },
          H3: { el: 'H', pos: [-1.42, 0.92, 0] },
          H4: { el: 'H', pos: [1.42, 0.92, 0] },
          H5: { el: 'H', pos: [-1.42, -0.45, -0.82] },
          H6: { el: 'H', pos: [1.42, -0.45, 0.82] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C1', b: 'H3', order: 1 },
          { a: 'C2', b: 'H4', order: 1 },
          { a: 'C1', b: 'H5', order: 1 },
          { a: 'C2', b: 'H6', order: 1 }
        ]
      }
    ]
  },
  {
    id: 'aromatic',
    classLabel: 'Aromatic (อะโรมาติก)',
    tagColor: '#a855f7',
    title: 'ปฏิกิริยาการแทนที่ของเบนซีน',
    shortEq: 'C₆H₆ + Br₂ → C₆H₅Br + HBr',
    equation: 'C₆H₆ + Br₂  ──(FeBr₃)──▶  C₆H₅Br + HBr',
    reactionType: 'Electrophilic Aromatic Substitution (การแทนที่อิเล็กโทรฟิล)',
    geometrySummary: 'วง 6 เหลี่ยมแบนราบ sp² (คงสภาพวงอะโรมาติก)',
    hybridInfo:
      'เบนซีน (C₆H₆) มีอิเล็กตรอน π กระจายตัวทั่ววง (Delocalized π-ring สีม่วง) ทำให้เสถียรสูงมาก แม้จะเกิดสารมัธยันตร์แบบ sp³ ชั่วคราว สุดท้ายจะสลัด H⁺ เพื่อคืนสภาพวงอะโรมาติก sp² แบนราบ',
    keyPoints: [
      'ไม่ฟอกสีโบรมีนในภาวะปกติและไม่เกิดปฏิกิริยาการเติม เพราะจะเสียความเสถียรของวงอะโรมาติก',
      'ต้องใช้ตัวเร่งปฏิกิริยา FeBr₃ เพื่อสร้างอิเล็กโทรฟิล Br⁺ ที่แรงพอจะเข้าโจมตีวงเบนซีน',
      'เกิดการแทนที่ (Substitution) เพื่อรักษาวง 6 เหลี่ยมอะโรมาติกไว้'
    ],
    stages: [
      {
        t: 0.0,
        short: '1. วงเบนซีนเสถียร',
        heading: 'เบนซีน (C₆H₆) และ Br₂ (มีตัวเร่ง FeBr₃)',
        desc: 'วงแหวน 6 เหลี่ยมมีวงอิเล็กตรอน π สีม่วงกระจายตัวสม่ำเสมอทั้งด้านบนและด้านล่าง ทำให้เสถียรกว่าแอลคีนทั่วไป'
      },
      {
        t: 0.33,
        short: '2. อิเล็กโทรฟิลเข้าโจมตี',
        heading: 'Br⁺ เข้าจับคาร์บอนตำแหน่งที่ 1',
        desc: 'ตัวเร่ง FeBr₃ กระตุ้น Br₂ ให้เกิด Br⁺ แล้วเข้าโจมตีวงเบนซีน ทำให้วงอิเล็กตรอน π สีม่วงเริ่มจางลงชั่วคราว'
      },
      {
        t: 0.66,
        short: '3. สารมัธยันตร์ (Arenium)',
        heading: 'สูญเสียความอะโรมาติกชั่วคราว → ดึง H⁺ ออก',
        desc: 'คาร์บอนตำแหน่งที่ 1 จับทั้ง Br และ H ชั่วคราว จากนั้น Br⁻ เข้าดึงโปรตอน (H⁺) ออกเพื่อคืนอิเล็กตรอนกลับสู่วง'
      },
      {
        t: 1.0,
        short: '4. คืนวงอะโรมาติก',
        heading: 'โบรโมเบนซีน (C₆H₅Br) + HBr',
        desc: 'ได้โบรโมเบนซีนที่วงอิเล็กตรอน π สีม่วงกลับมาสมบูรณ์เหมือนเดิม พร้อมแก๊ส HBr'
      }
    ],
    keyframes: [
      {
        t: 0.0,
        atoms: {
          C1: { el: 'C', pos: hexPos(0, 1.38) },
          C2: { el: 'C', pos: hexPos(1, 1.38) },
          C3: { el: 'C', pos: hexPos(2, 1.38) },
          C4: { el: 'C', pos: hexPos(3, 1.38) },
          C5: { el: 'C', pos: hexPos(4, 1.38) },
          C6: { el: 'C', pos: hexPos(5, 1.38) },
          H1: { el: 'H', pos: hexPos(0, 2.38) },
          H2: { el: 'H', pos: hexPos(1, 2.38) },
          H3: { el: 'H', pos: hexPos(2, 2.38) },
          H4: { el: 'H', pos: hexPos(3, 2.38) },
          H5: { el: 'H', pos: hexPos(4, 2.38) },
          H6: { el: 'H', pos: hexPos(5, 2.38) },
          Br1: { el: 'Br', pos: [1.8, 2.1, 0] },
          Br2: { el: 'Br', pos: [3.05, 2.1, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C2', b: 'C3', order: 1 },
          { a: 'C3', b: 'C4', order: 1 },
          { a: 'C4', b: 'C5', order: 1 },
          { a: 'C5', b: 'C6', order: 1 },
          { a: 'C6', b: 'C1', order: 1 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C3', b: 'H3', order: 1 },
          { a: 'C4', b: 'H4', order: 1 },
          { a: 'C5', b: 'H5', order: 1 },
          { a: 'C6', b: 'H6', order: 1 },
          { a: 'Br1', b: 'Br2', order: 1 }
        ],
        aromaticRing: { opacity: 1.0 }
      },
      {
        t: 0.33,
        atoms: {
          C1: { el: 'C', pos: hexPos(0, 1.38) },
          C2: { el: 'C', pos: hexPos(1, 1.38) },
          C3: { el: 'C', pos: hexPos(2, 1.38) },
          C4: { el: 'C', pos: hexPos(3, 1.38) },
          C5: { el: 'C', pos: hexPos(4, 1.38) },
          C6: { el: 'C', pos: hexPos(5, 1.38) },
          H1: { el: 'H', pos: [2.25, -0.45, 0] },
          H2: { el: 'H', pos: hexPos(1, 2.38) },
          H3: { el: 'H', pos: hexPos(2, 2.38) },
          H4: { el: 'H', pos: hexPos(3, 2.38) },
          H5: { el: 'H', pos: hexPos(4, 2.38) },
          H6: { el: 'H', pos: hexPos(5, 2.38) },
          Br1: { el: 'Br', pos: [1.85, 1.25, 0] },
          Br2: { el: 'Br', pos: [3.2, 1.6, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C2', b: 'C3', order: 1 },
          { a: 'C3', b: 'C4', order: 1 },
          { a: 'C4', b: 'C5', order: 1 },
          { a: 'C5', b: 'C6', order: 1 },
          { a: 'C6', b: 'C1', order: 1 },
          { a: 'C1', b: 'H1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C3', b: 'H3', order: 1 },
          { a: 'C4', b: 'H4', order: 1 },
          { a: 'C5', b: 'H5', order: 1 },
          { a: 'C6', b: 'H6', order: 1 },
          { a: 'Br1', b: 'Br2', order: 1, state: 'breaking', opacity: 0.4 },
          { a: 'C1', b: 'Br1', order: 1, state: 'forming', opacity: 0.65 }
        ],
        aromaticRing: { opacity: 0.45 },
        fx: { pos: [2.5, 1.75, 0], opacity: 0.8, color: 0xf59e0b }
      },
      {
        t: 0.66,
        atoms: {
          C1: { el: 'C', pos: hexPos(0, 1.38) },
          C2: { el: 'C', pos: hexPos(1, 1.38) },
          C3: { el: 'C', pos: hexPos(2, 1.38) },
          C4: { el: 'C', pos: hexPos(3, 1.38) },
          C5: { el: 'C', pos: hexPos(4, 1.38) },
          C6: { el: 'C', pos: hexPos(5, 1.38) },
          H1: { el: 'H', pos: [2.15, -0.95, 0] },
          H2: { el: 'H', pos: hexPos(1, 2.38) },
          H3: { el: 'H', pos: hexPos(2, 2.38) },
          H4: { el: 'H', pos: hexPos(3, 2.38) },
          H5: { el: 'H', pos: hexPos(4, 2.38) },
          H6: { el: 'H', pos: hexPos(5, 2.38) },
          Br1: { el: 'Br', pos: [2.15, 0.72, 0] },
          Br2: { el: 'Br', pos: [3.2, -1.25, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C2', b: 'C3', order: 1 },
          { a: 'C3', b: 'C4', order: 1 },
          { a: 'C4', b: 'C5', order: 1 },
          { a: 'C5', b: 'C6', order: 1 },
          { a: 'C6', b: 'C1', order: 1 },
          { a: 'C1', b: 'H1', order: 1, state: 'breaking', opacity: 0.35 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C3', b: 'H3', order: 1 },
          { a: 'C4', b: 'H4', order: 1 },
          { a: 'C5', b: 'H5', order: 1 },
          { a: 'C6', b: 'H6', order: 1 },
          { a: 'C1', b: 'Br1', order: 1, state: 'forming', opacity: 0.95 },
          { a: 'H1', b: 'Br2', order: 1, state: 'forming', opacity: 0.7 }
        ],
        aromaticRing: { opacity: 0.15 },
        fx: { pos: [2.5, 1.75, 0], opacity: 0, color: 0xf59e0b }
      },
      {
        t: 1.0,
        atoms: {
          C1: { el: 'C', pos: hexPos(0, 1.38) },
          C2: { el: 'C', pos: hexPos(1, 1.38) },
          C3: { el: 'C', pos: hexPos(2, 1.38) },
          C4: { el: 'C', pos: hexPos(3, 1.38) },
          C5: { el: 'C', pos: hexPos(4, 1.38) },
          C6: { el: 'C', pos: hexPos(5, 1.38) },
          H1: { el: 'H', pos: [2.8, -1.65, 0] },
          H2: { el: 'H', pos: hexPos(1, 2.38) },
          H3: { el: 'H', pos: hexPos(2, 2.38) },
          H4: { el: 'H', pos: hexPos(3, 2.38) },
          H5: { el: 'H', pos: hexPos(4, 2.38) },
          H6: { el: 'H', pos: hexPos(5, 2.38) },
          Br1: { el: 'Br', pos: [2.75, 0, 0] },
          Br2: { el: 'Br', pos: [3.95, -1.65, 0] }
        },
        bonds: [
          { a: 'C1', b: 'C2', order: 1 },
          { a: 'C2', b: 'C3', order: 1 },
          { a: 'C3', b: 'C4', order: 1 },
          { a: 'C4', b: 'C5', order: 1 },
          { a: 'C5', b: 'C6', order: 1 },
          { a: 'C6', b: 'C1', order: 1 },
          { a: 'C1', b: 'Br1', order: 1 },
          { a: 'C2', b: 'H2', order: 1 },
          { a: 'C3', b: 'H3', order: 1 },
          { a: 'C4', b: 'H4', order: 1 },
          { a: 'C5', b: 'H5', order: 1 },
          { a: 'C6', b: 'H6', order: 1 },
          { a: 'H1', b: 'Br2', order: 1 }
        ],
        aromaticRing: { opacity: 1.0 },
        fx: { pos: [2.5, 1.75, 0], opacity: 0, color: 0xf59e0b }
      }
    ]
  }
];

export const BROMINE_TESTS = [
  {
    id: 'alkane',
    name: 'แอลเคน (Hexane)',
    formula: 'C₆H₁₄',
    dark: {
      color: 'rgba(185, 28, 28, 0.82)',
      text: 'ไม่ฟอกสี (คงสีน้ำตาลแดงของ Br₂) เพราะอิ่มตัว'
    },
    uv: {
      color: 'rgba(226, 232, 240, 0.28)',
      text: 'ฟอกสีช้า ๆ + เกิดแก๊ส HBr (ปฏิกิริยาการแทนที่)'
    }
  },
  {
    id: 'alkene',
    name: 'แอลคีน (Cyclohexene)',
    formula: 'C₆H₁₀',
    dark: {
      color: 'rgba(226, 232, 240, 0.25)',
      text: 'ฟอกสีทันที! ไม่มีสี (ปฏิกิริยาการเติมที่พันธะคู่)'
    },
    uv: {
      color: 'rgba(226, 232, 240, 0.25)',
      text: 'ฟอกสีทันที! ไม่มีสี (ปฏิกิริยาการเติมที่พันธะคู่)'
    }
  },
  {
    id: 'alkyne',
    name: 'แอลไคน์ (1-Hexyne)',
    formula: 'C₆H₁₀',
    dark: {
      color: 'rgba(226, 232, 240, 0.25)',
      text: 'ฟอกสีทันที! (รับ Br₂ ได้ถึง 2 โมลต่อ 1 โมลแอลไคน์)'
    },
    uv: {
      color: 'rgba(226, 232, 240, 0.25)',
      text: 'ฟอกสีทันที! (ปฏิกิริยาการเติมที่พันธะสาม)'
    }
  },
  {
    id: 'aromatic',
    name: 'อะโรมาติก (Benzene)',
    formula: 'C₆H₆',
    dark: {
      color: 'rgba(185, 28, 28, 0.82)',
      text: 'ไม่ฟอกสี วงเบนซีนเสถียรสูง ไม่เกิดการเติม'
    },
    uv: {
      color: 'rgba(185, 28, 28, 0.82)',
      text: 'ไม่ฟอกสี (ต้องใช้ตัวเร่ง FeBr₃ จึงเกิดการแทนที่)'
    }
  }
];

export const QUIZ_QUESTIONS = [
  {
    q: '1. ไฮโดรคาร์บอนชนิดใดที่ฟอกสีสารละลาย Br₂ ในที่มืดได้ทันที?',
    options: ['มีเทน (Alkane)', 'อีทีน (Alkene)', 'เบนซีน (Aromatic)', 'อีเทน (Alkane)'],
    answer: 1,
    explain: 'แอลคีน (และแอลไคน์) เป็นสารประกอบไม่อิ่มตัว มีพันธะ π ที่แตกง่าย จึงเกิดปฏิกิริยาการเติมกับ Br₂ ได้ทันทีในที่มืด'
  },
  {
    q: '2. เมื่อเติม H₂ 2 โมลลงในอีไทน์ (HC≡CH) โดยมี Ni เป็นตัวเร่ง รูปร่างโมเลกุลเปลี่ยนอย่างไร?',
    options: [
      'เส้นตรง (180°) → ทรงสี่หน้า (109.5°)',
      'ทรงสี่หน้า (109.5°) → เส้นตรง (180°)',
      'แบนราบ (120°) → เส้นตรง (180°)',
      'ไม่เปลี่ยนแปลงรูปร่าง'
    ],
    answer: 0,
    explain: 'อีไทน์ (sp, 180°) เมื่อเติม H₂ 2 โมลจะอิ่มตัวเป็นอีเทน (sp³, 109.5°) รูปร่างทรงสี่หน้า'
  },
  {
    q: '3. เหตุใดเบนซีน (C₆H₆) จึงเกิดปฏิกิริยาการแทนที่แทนที่จะเกิดปฏิกิริยาการเติมเหมือนแอลคีน?',
    options: [
      'เพราะเบนซีนไม่มีพันธะ π',
      'เพราะเบนซีนมีวงอิเล็กตรอน π แบบ delocalized ที่เสถียรสูงมาก',
      'เพราะเบนซีนเป็นโมเลกุลเชิงเส้น',
      'เพราะเบนซีนไม่มีอะตอมไฮโดรเจน'
    ],
    answer: 1,
    explain: 'การเกิดปฏิกิริยาการแทนที่ช่วยให้เบนซีนยังคงรักษาวงอะโรมาติก (delocalized π-ring) ที่เสถียรสูงไว้ได้'
  },
  {
    q: '4. ปฏิกิริยา CH₄ + Cl₂ → CH₃Cl + HCl ต้องอาศัยสภาวะใดจึงจะเกิดปฏิกิริยาได้?',
    options: ['ในที่มืดและเย็นจัด', 'แสง UV หรือความร้อน', 'ตัวเร่ง FeBr₃ ในที่มืดเท่านั้น', 'เติมน้ำกลั่น'],
    answer: 1,
    explain: 'แอลเคนเกิดปฏิกิริยาการแทนที่ด้วยอนุมูลอิสระ (Free-Radical Substitution) ซึ่งต้องใช้แสง UV หรือความร้อนในการสลายพันธะ Cl–Cl'
  }
];
