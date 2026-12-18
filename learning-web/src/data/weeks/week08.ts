import type { WeekModule } from '../../types/course';

export const week08: WeekModule = {
  id: '08',
  number: 8,
  status: 'active',
  track: 'power-query',
  date: '24 Sep 2025',
  title: 'Transform Data (1): Merge, Append, Group By & JSON',
  subtitle: 'Enter Data, Group By, Replace Values, Merge Queries (Joins) และ Append จาก Folder / JSON',
  summary:
    'รวมข้อมูลจากหลายไฟล์และหลายตารางด้วย Append Queries (แนวตั้ง — รวมไฟล์ Excel หลายปีหรือโฟลเดอร์ JSON) และ Merge Queries (แนวนอน — Join แบบ Left/Right/Inner/Full/Anti)',
  interactiveViz: 'star-schema',
  keyTakeaways: [
    'Append Queries คือการต่อแถวแนวตั้ง (เช่น ยอดขายปี 2023 + 2024 หรือ Combine Files จากโฟลเดอร์ JSON)',
    'Merge Queries คือการ Join แนวนอนด้วย Key คอลัมน์ เลือก Join Kind ได้ (Left, Right, Full, Inner, Anti)',
    'Enter Data ใช้สร้างตารางเล็กๆ หรือเติม Transaction ที่ตกหล่นแล้วนำมา Append เข้าตารางหลักได้',
  ],
  sections: [
    {
      id: 'w08-merge-append',
      title: 'Merge Queries vs Append Queries',
      badge: 'COMBINE',
      menuPath: 'Home → Combine → Merge Queries / Append Queries',
      body: 'แยกให้ออกระหว่างการเพิ่มคอลัมน์จากตารางอ้างอิง (Merge) กับการต่อข้อมูลแถวเพิ่มจากหลายงวดเวลา (Append)',
      bullets: [
        'Merge: Join 2 ตารางด้วย Key (เช่น ProductID) แล้วกด Expand คอลัมน์ที่ต้องการ',
        'Append: รวม 2 ตารางขึ้นไปที่โครงสร้างคอลัมน์ตรงกัน (หรือดึงทั้ง Folder ด้วย Combine & Transform)',
        'Replace Values: แปลงค่า 0 ที่ผิดปกติให้เป็น null เพื่อไม่ให้ค่าเฉลี่ย/ยอดขายคลาดเคลื่อน',
      ],
    },
    {
      id: 'w08-folder',
      title: 'การรวมไฟล์ JSON จาก Folder',
      badge: 'JSON / FOLDER',
      menuPath: 'Get Data → Folder → Combine & Transform Data',
      body: 'ใช้โฟลเดอร์ 08/Append/ (group-a.json, group-b.json, group-c.json) ฝึกดึงหลายไฟล์พร้อมกัน หากกด Transform เฉยๆ ต้องมากด Combine Files ที่เมนู Home อีกครั้ง',
    },
  ],
  formulas: [
    {
      id: 'w08-merge',
      weekId: '08',
      name: 'Table.NestedJoin (Merge Queries)',
      tool: 'Power Query M',
      category: 'Combine',
      dataset: 'Sales_Raw_2024.xlsx + Product_Info.xlsx',
      syntax: 'Table.NestedJoin(Sales, {"Product"}, Products, {"Product"}, "ProductInfo", JoinKind.LeftOuter)',
      example: 'Join ตารางยอดขายกับ Product_Info.xlsx เพื่อดึง Supplier, Category และ Unit Price',
      explanation: 'เชื่อมข้อมูล 2 ตารางเข้าด้วยกันในแนวนอนคล้าย SQL JOIN / VLOOKUP',
      steps: [
        'ไปที่ Home → Merge Queries (หรือ Merge Queries as New)',
        'เลือกตารางหลักและตารางรอง แล้วคลิกคอลัมน์ Key ที่ตรงกัน',
        'เลือก Join Kind (ปกติใช้ Left Outer) แล้วกดไอคอน Expand คอลัมน์ที่ต้องการ',
      ],
    },
    {
      id: 'w08-append',
      weekId: '08',
      name: 'Table.Combine (Append Queries)',
      tool: 'Power Query M',
      category: 'Combine',
      dataset: 'Sales_Raw_2023.xlsx + Sales_Raw_2024.xlsx',
      syntax: 'Table.Combine({Sales2023, Sales2024, MissingRow})',
      example: 'ต่อยอดขายปี 2023, 2024 และแถวที่สร้างเพิ่มจาก Enter Data เป็นตารางเดียว',
      explanation: 'นำหลายตารางที่มีชื่อคอลัมน์ตรงกันมาต่อแถวเข้าด้วยกันในแนวตั้ง',
      steps: [
        'ตรวจสอบให้ชื่อคอลัมน์ของทุกตารางตรงกัน (Case-sensitive)',
        'ไปที่ Home → Append Queries → เลือก Two tables หรือ Three or more tables',
        'ตรวจสอบจำนวนแถวและ Data Type หลังรวม',
      ],
    },
  ],
  exercises: [
    {
      id: 'w08-ex1',
      title: 'TransformEx1: Sales Performance Dashboard (2023 + 2024 + Product_Info)',
      dataset: 'Sales_Raw_2024.xlsx, Sales_Raw_2023.xlsx, Product_Info.xlsx',
      goal: 'ลบแถว Header/Footer ส่วนเกิน, Split คอลัมน์ที่รวมกัน, Enter Data เพิ่ม 1 Transaction ที่หายไป (2024-07-01, Table, Furniture, Qty 3, Amount 10500, Bangkok, CityMart, Dara), แทนค่า Amount = 0 เป็น null, Append 2023+2024 และ Merge กับ Product_Info เพื่อสร้าง 4 กราฟหลัก',
    },
  ],
  quizzes: [
    {
      id: 'w08-q1',
      weekId: '08',
      question: 'หากมีไฟล์ยอดขายปี 2023 และ 2024 ที่โครงสร้างคอลัมน์เหมือนกัน ต้องการนำมาต่อแถวเป็นตารางเดียว ต้องใช้คำสั่งใด?',
      options: ['Append Queries', 'Merge Queries', 'Pivot Column', 'Group By'],
      correctIndex: 0,
      explanation: 'Append Queries ใช้ต่อแถวในแนวตั้ง ส่วน Merge Queries ใช้เชื่อมคอลัมน์ในแนวนอนด้วย Key',
    },
    {
      id: 'w08-q2',
      weekId: '08',
      question: 'ทำไมใน TransformEx1 จึงต้อง Replace ค่า Amount ที่เป็น 0 ให้กลายเป็น null?',
      options: [
        'เพื่อไม่ให้ค่า 0 ที่เป็นข้อมูลขาดหายไปดึงค่าเฉลี่ย (Average) หรือยอดวิเคราะห์ให้คลาดเคลื่อน',
        'เพราะ Power BI ไม่สามารถบวกเลข 0 ได้',
        'เพื่อลบคอลัมน์ Amount ออกอัตโนมัติ',
      ],
      correctIndex: 0,
      explanation: 'ค่า 0 จะถูกนำมาคำนวณในค่าเฉลี่ย (AVERAGE) ส่วน null/BLANK จะถูกข้ามในการหาค่าเฉลี่ย',
    },
  ],
  flashcards: [
    {
      id: 'w08-fc1',
      weekId: '08',
      front: 'Merge Queries vs Append Queries ต่างกันอย่างไร?',
      back: 'Merge = เพิ่มคอลัมน์แนวนอน (SQL JOIN); Append = ต่อแถวแนวตั้ง (SQL UNION ALL)',
      tag: 'Combine',
    },
  ],
  slides: [
    {
      badge: 'COMBINE DATA',
      title: 'Merge (แนวนอน) vs Append (แนวตั้ง)',
      body: 'Merge ใช้ Join ตาราง Master (เช่น Product_Info) ส่วน Append ใช้ต่อตารางหลายปีหรือหลายไฟล์ในโฟลเดอร์เข้าด้วยกัน',
    },
    {
      badge: 'CASE STUDY',
      title: 'TransformEx1 Pipeline',
      body: 'Clean Header/Footer → Split → Enter Missing Row → Replace 0→null → Append 2023+2024 → Merge Product_Info → Build Dashboard',
    },
  ],
};
