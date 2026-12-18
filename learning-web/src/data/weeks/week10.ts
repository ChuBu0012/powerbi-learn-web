import type { WeekModule } from '../../types/course';

export const week10: WeekModule = {
  id: '10',
  number: 10,
  status: 'active',
  track: 'power-query',
  date: '8 Oct 2025',
  title: 'Transform Data (3): Number, Date, Locale & Conditional Column',
  subtitle: 'List Generators (M), Date/Time Locale, Column from Examples, Custom & Conditional Column',
  summary:
    'สร้างชุดตัวเลขและปฏิทินวันที่ด้วย Blank Query (List.Numbers, List.Dates), แก้ปัญหา Date/Number Format ข้ามประเทศด้วย Locale, ใช้ Column from Examples และแปลงตาราง Pivot ที่มี Year/Quarter/Month ปนกันด้วย Conditional Column',
  interactiveViz: 'unpivot-trace',
  keyTakeaways: [
    'สร้างตารางวันที่อัตโนมัติใน Power Query ด้วย List.Dates(#date(2025,1,1), 365, #duration(1,0,0,0))',
    'ถ้าวันที่เป็น DD/MM/YYYY แต่เครื่องตั้งเป็น US (MM/DD/YYYY) การเปลี่ยน Type ตรงๆ จะ Error — ต้องใช้ Change Type → Using Locale',
    'Conditional Column ใช้ดึงค่า Year / Quarter / Month ที่ซ้อนอยู่ในคอลัมน์เดียว (เช่น PivotFinance.xlsx) ออกมาแยกและ Merge เป็น Date ได้',
  ],
  sections: [
    {
      id: 'w10-lists',
      title: 'สร้าง List ของตัวเลขและวันที่ใน Blank Query',
      badge: 'M LANGUAGE',
      menuPath: 'Get Data → Blank Query → Formula Bar → Convert to Table',
      body: 'ไม่ต้องสร้างไฟล์ Excel เปล่าเพื่อทำ Date Table หรือลำดับตัวเลข สามารถเขียน M Expression สั้นๆ แล้วแปลงเป็น Table ได้ทันที',
    },
    {
      id: 'w10-locale',
      title: 'Date & Number Locale (แก้ Error วันที่ข้ามประเทศ)',
      badge: 'LOCALE',
      menuPath: 'คลิกไอคอน Data Type ที่หัวคอลัมน์ → Using Locale...',
      body: 'การ Parse วันที่ยึดรูปแบบของเครื่อง (เช่น US เป็น MM/DD/YYYY จึงมองวันที่ 13 เป็นเดือนแล้ว Error) แก้ด้วยการระบุ Locale ให้ตรงกับต้นทาง เช่น English (United Kingdom) หรือใช้ Number.FromText สำหรับตัวเลขยุโรป (เช่น THB3.000,00)',
    },
    {
      id: 'w10-cond',
      title: 'Add Column from Examples & Conditional Column',
      badge: 'ADD COLUMN',
      menuPath: 'Add Column → Column From Examples / Conditional Column / Custom Column',
      body: 'กรณี PivotFinance.xlsx ที่มีทั้งปี (2013), Quarter (Qtr3) และเดือน (Jul) อยู่ในคอลัมน์เดียวกัน: ใช้ Conditional Column แยก Year/Quarter/Month → Fill Down ปี → Merge ปีกับเดือน → เปลี่ยนเป็น Date → ลบ Error rows',
    },
  ],
  formulas: [
    {
      id: 'w10-list-dates',
      weekId: '10',
      name: 'List.Dates() — สร้าง Date Table',
      tool: 'Power Query M',
      category: 'Date Generator',
      dataset: 'Blank Query (Transform.pdf)',
      syntax: '= List.Dates(#date(2025, 1, 1), 365, #duration(1, 0, 0, 0))',
      example: 'สร้างวันที่ต่อเนื่อง 365 วันของปี 2025 ทีละ 1 วัน แล้วกด To Table',
      explanation: 'สร้างรายการวันที่ต่อเนื่องโดยไม่มีวันขาดหาย ซึ่งเป็นเงื่อนไขสำคัญของ DAX Time Intelligence',
      steps: [
        'ไปที่ Get Data → Blank Query',
        'พิมพ์ = List.Dates(#date(2025,1,1), 365, #duration(1,0,0,0)) ใน Formula Bar',
        'กด Convert To Table แล้วเปลี่ยน Data Type เป็น Date',
      ],
    },
    {
      id: 'w10-list-num',
      weekId: '10',
      name: 'List.Numbers() & List.Times()',
      tool: 'Power Query M',
      category: 'List Generator',
      dataset: 'Blank Query (Transform.pdf)',
      syntax: '= List.Numbers(1, 99, 2) | = List.Times(#time(0,0,0), 96, #duration(0,0,15,0))',
      example: 'สร้างเลขคี่ 99 จำนวน หรือสร้างช่วงเวลาทุก 15 นาทีตลอด 24 ชม. (96 รอบ)',
      explanation: 'ใช้สร้างตารางมิติเวลา (Time Dimension) หรือชุดตัวเลขสำหรับพารามิเตอร์',
      steps: [
        'เปิด Blank Query',
        'พิมพ์สูตร List.Numbers หรือ List.Times พร้อมระบุค่าเริ่มต้น จำนวน และ step',
        'แปลง List เป็น Table',
      ],
    },
    {
      id: 'w10-locale-num',
      weekId: '10',
      name: 'Change Type Using Locale / Number.FromText',
      tool: 'Power Query M',
      category: 'Locale',
      dataset: 'ColumnExtractExample.txt',
      syntax: 'Table.TransformColumnTypes(Source, {{"Date", type date}}, "en-GB")',
      example: 'แปลง THB3.000,00 (รูปแบบยุโรปที่ใช้จุดคั่นพันและจุลภาคเป็นทศนิยม) ด้วย Locale de-DE',
      explanation: 'ป้องกัน Error จากความต่างของรูปแบบวันที่ (DMY vs MDY) และตัวคั่นทศนิยมข้ามประเทศ',
      steps: [
        'คลิกไอคอนชนิดข้อมูลที่มุมซ้ายหัวคอลัมน์',
        'เลือก Using Locale...',
        'เลือก Data Type และ Locale ที่ตรงกับรูปแบบข้อมูลต้นทาง',
      ],
    },
  ],
  exercises: [
    {
      id: 'w10-pivot-finance',
      title: 'แยก Year/Quarter/Month จาก PivotFinance.xlsx',
      dataset: 'PivotFinance.xlsx, ColumnExtractExample.txt, JSON.xlsx',
      goal: 'ใช้ Conditional Column + Fill Down + Merge + Remove Errors เพื่อแปลงคอลัมน์รวมปี/ไตรมาส/เดือนให้เหลือเฉพาะคอลัมน์ Date ที่สะอาด',
    },
  ],
  quizzes: [
    {
      id: 'w10-q1',
      weekId: '10',
      question: 'เมื่อข้อมูลวันที่อยู่ในรูปแบบ วัน/เดือน/ปี (เช่น 25/01/2025) แต่เครื่องตั้งค่าเป็น US (เดือน/วัน/ปี) ควรแก้ไขอย่างไรจึงจะถูกต้องที่สุด?',
      options: [
        'คลิกไอคอน Data Type ที่หัวคอลัมน์แล้วเลือก Using Locale เป็นประเทศที่ใช้รูปแบบ วัน/เดือน/ปี (เช่น en-GB)',
        'ลบวันที่ที่เกินวันที่ 12 ทิ้งทั้งหมด',
        'เปลี่ยนเป็น Text แล้วไม่ต้องแปลงเป็น Date',
      ],
      correctIndex: 0,
      explanation: 'Using Locale บอก Power Query ให้ตีความสตริงวันที่ตามรูปแบบประเทศต้นทางได้อย่างถูกต้องโดยไม่เกิด Error',
    },
  ],
  flashcards: [
    {
      id: 'w10-fc1',
      weekId: '10',
      front: 'สูตร M สำหรับสร้างวันที่ 365 วันเริ่มจาก 1 ม.ค. 2025 คืออะไร?',
      back: '= List.Dates(#date(2025, 1, 1), 365, #duration(1, 0, 0, 0))',
      tag: 'M Language',
    },
  ],
  slides: [
    {
      badge: 'M LISTS',
      title: 'สร้าง Date & Number Table ด้วย Blank Query',
      body: 'ใช้ List.Dates, List.Times, List.Numbers แล้วกด To Table เพื่อสร้าง Dimension Table ที่สมบูรณ์',
      code: '= List.Dates(#date(2025,1,1), 365, #duration(1,0,0,0))',
    },
    {
      badge: 'LOCALE',
      title: 'แก้ Date & Number Error ด้วย Using Locale',
      body: 'หาก Format วันที่หรือจุดทศนิยม (เช่น 3.000,00) ไม่ตรงกับเครื่อง ให้ใช้ Change Type → Using Locale แทนการเปลี่ยนตรงๆ',
    },
  ],
};
