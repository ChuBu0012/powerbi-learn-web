import type { WeekModule } from '../../types/course';

export const week07: WeekModule = {
  id: '07',
  number: 7,
  status: 'active',
  track: 'power-query',
  date: '17 Sep 2025',
  title: 'Transform Data (Intro): Power Query Basics',
  subtitle: 'Home Menu, Manage Queries (Duplicate vs Reference), Column Menu และ Split Column',
  summary:
    'เริ่มต้นเข้าสู่ Power Query Editor ด้วยชุดข้อมูล Netflix.xlsx เรียนรู้ความแตกต่างของ Duplicate vs Reference, การจัดการคอลัมน์, Filter และ Split Column แบบ Delimiter/Position',
  interactiveViz: 'unpivot-trace',
  keyTakeaways: [
    'Duplicate คัดลอก Query แยกอิสระจากต้นฉบับ ส่วน Reference อ้างอิงผลลัพธ์จาก Query ต้นฉบับ (ต้นฉบับเปลี่ยน ลูกเปลี่ยนตาม)',
    'Split Column By Position นับตำแหน่งตัวอักษรเริ่มต้นจาก Index 0 (เช่น 15, 20, 25 ตัดครั้งละ 5 ตัว)',
    'ชุดข้อมูล Netflix.xlsx มีหลายชีต (Netflix, MovieType, MovieSubCategory) เหมาะสำหรับฝึก Clean & Split',
  ],
  sections: [
    {
      id: 'w07-manage',
      title: 'Home Menu: Delete, Duplicate vs Reference',
      badge: 'POWER QUERY',
      menuPath: 'Power Query Editor → Home → Manage / Right-click Query',
      body: 'การเลือกใช้ Duplicate หรือ Reference มีผลต่อการบำรุงรักษา Query เมื่อข้อมูลดิบต้องผ่านขั้นตอน Clean ร่วมกันก่อนแตกเป็นหลายตาราง',
      bullets: [
        'Duplicate: ก๊อปปี้ Applied Steps ทั้งหมดมาแยกทำงานอิสระ',
        'Reference: สร้าง Query ใหม่โดยตั้ง Source ชี้ไปที่ผลลัพธ์สุดท้ายของ Query แม่',
      ],
    },
    {
      id: 'w07-split',
      title: 'Column Menu & Split Column (Delimiter / Character / Position)',
      badge: 'TRANSFORM',
      menuPath: 'Home / Transform → Split Column → By Delimiter / By Positions',
      body: 'จัดการคอลัมน์ด้วย Remove/Choose/Reorder/Go to column, Sort/Filter และแยกข้อมูลในคอลัมน์เดียวออกเป็นหลายคอลัมน์ตามตัวคั่นหรือตำแหน่งอักขระ',
      callout:
        'จำให้แม่น: Split by Position เริ่มนับตำแหน่งแรกที่ 0 เช่น ระบุ 15, 20, 25 จะตัดตั้งแต่ตัวที่ 16 มา 5 ตัว (20-15) และตัวที่ 21 มา 5 ตัว (25-20)',
    },
  ],
  formulas: [
    {
      id: 'w07-split-pos',
      weekId: '07',
      name: 'Split Column by Position',
      tool: 'Power Query M',
      category: 'Column Transform',
      dataset: 'Netflix.xlsx',
      syntax: 'Table.SplitColumn(Source, "Col", Splitter.SplitTextByPositions({0, 15, 20, 25}, false))',
      example: 'แยกข้อความที่มีความยาวคงที่โดยระบุตำแหน่ง 15, 20, 25 (Index เริ่มที่ 0)',
      explanation: 'ตัดข้อความตามช่วงตำแหน่งที่แน่นอน เมื่อไม่มีตัวคั่น (Delimiter) ชัดเจน',
      steps: [
        'เลือกคอลัมน์ข้อความใน Power Query Editor',
        'ไปที่ Transform → Split Column → By Positions',
        'กรอกตำแหน่งเริ่มตัด (นับจาก 0) คั่นด้วยเครื่องหมายจุลภาค',
      ],
    },
  ],
  exercises: [
    {
      id: 'w07-netflix',
      title: 'Clean & Split ข้อมูลภาพยนตร์ Netflix',
      dataset: 'Netflix.xlsx',
      goal: 'สำรวจชีต Netflix, MovieType, MovieSubCategory ลอง Duplicate vs Reference และแยกคอลัมน์ข้อความ',
    },
  ],
  quizzes: [
    {
      id: 'w07-q1',
      weekId: '07',
      question: 'ความแตกต่างสำคัญระหว่าง Duplicate กับ Reference ใน Power Query คือข้อใด?',
      options: [
        'Duplicate แยกทำงานอิสระจากต้นฉบับ ส่วน Reference อ้างอิงผลลัพธ์จาก Query ต้นฉบับโดยตรง',
        'Reference จะลบ Query ต้นฉบับทิ้ง',
        'Duplicate ใช้ได้กับไฟล์ CSV เท่านั้น',
      ],
      correctIndex: 0,
      explanation: 'Reference ชี้ Source ไปที่ Query ต้นฉบับ หากแก้ขั้นตอนใน Query แม่ Query ลูกจะได้ผลลัพธ์ใหม่ตามไปด้วย',
    },
  ],
  flashcards: [
    {
      id: 'w07-fc1',
      weekId: '07',
      front: 'Split Column by Position เริ่มนับตัวอักษรแรกที่เลขอะไร?',
      back: 'เริ่มนับที่ 0 (Zero-based index)',
      tag: 'Power Query',
    },
  ],
  slides: [
    {
      badge: 'POWER QUERY',
      title: 'Duplicate vs Reference',
      body: 'ใช้ Duplicate เมื่อต้องการแยกทางทำงานอิสระ และใช้ Reference เมื่อต้องการต่อยอดจากตารางที่ Clean ไว้แล้วเป็นฐานเดียวกัน',
    },
    {
      badge: 'SPLIT COLUMN',
      title: 'By Delimiter vs By Position',
      body: 'By Position เริ่มนับตัวแรกที่ 0 ความยาวแต่ละคอลัมน์คือผลต่างของตำแหน่งที่ระบุ (เช่น 15, 20, 25)',
    },
  ],
};
