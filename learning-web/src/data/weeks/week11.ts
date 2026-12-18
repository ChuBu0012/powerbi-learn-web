import type { WeekModule } from '../../types/course';

export const week11: WeekModule = {
  id: '11',
  number: 11,
  status: 'active',
  track: 'power-query',
  date: '15 Oct 2025',
  title: 'Transform Data (4): End-to-End Practice & Dashboard Design',
  subtitle: 'แบบฝึกหัดใหญ่ Power Query 30 ข้อ (Inventory) และ Education Analytics Dashboard (Student)',
  summary:
    'ประยุกต์ใช้ความรู้ Power Query ทั้งหมดในโจทย์ Inventory Management (Clean, Calculated/Conditional Columns, Split/Merge, Append Archive, Merge Supplier, Unpivot, Reference, Column Quality) และออกแบบ 3 Dashboards จาก Student_Academic_Data.xlsx',
  interactiveViz: 'unpivot-trace',
  keyTakeaways: [
    'ใช้ Column Quality และ Column Distribution ในแท็บ View เพื่อตรวจหาค่า Error, Empty และค่าซ้ำทันที',
    'Inventory Practice ครอบคลุมครบ 4 ส่วน: Loading/Cleaning → Transform/Shape → Merge/Append/Conditional → Advanced (Unpivot, Duplicate vs Reference, Keep Top Rows)',
    'Education Analytics เน้นการเลือก Visual 3–4 ตัวต่อหน้า พร้อม Drillthrough และ Tooltip Page "Student Snapshot"',
  ],
  sections: [
    {
      id: 'w11-inventory',
      title: 'Inventory Management Practice (30 Questions + 10 Business Decisions)',
      badge: 'PRACTICE',
      body: 'ฝึกครบทุกเมนู Power Query บน 3 ไฟล์: Inventory_Management_Practice.xlsx, Inventory_Archive.xlsx (สำหรับ Append) และ Supplier_Info.csv (สำหรับ Merge)',
      bullets: [
        'Cleaning: Remove Duplicates (ProductID + Warehouse), Replace missing Supplier → "Unknown", Filter StockQty > 0',
        'Shaping: สร้าง TotalCost, TotalValue, ProfitMargin (%), Split ProductName → Brand & ItemType, Group By Category',
        'Conditional & Custom: RestockFlag (StockQty < ReorderLevel), ProfitStatus (>20 High, 10–20 Medium, Low), Index Column',
        'Advanced: Unpivot เดือน Jan–Dec, Fix spelling (Elctronics → Electronics), Keep Top 10 Rows, Reference Query สรุปราย Region',
      ],
    },
    {
      id: 'w11-student',
      title: 'Education Analytics Dashboard Design (GUDL)',
      badge: 'DASHBOARD',
      body: 'ออกแบบไฟล์ .pbix อย่างน้อย 3 หน้าจาก Student_Academic_Data.xlsx: (1) Student Performance Overview (GPA by Faculty/Gender, Top/Bottom 5 courses, Scatter Attendance vs GPA), (2) Enrollment & Retention, (3) Satisfaction Score + Drillthrough & Student Snapshot Tooltip',
    },
  ],
  formulas: [
    {
      id: 'w11-cond-restock',
      weekId: '11',
      name: 'Conditional Column: RestockFlag & ProfitStatus',
      tool: 'Power Query M',
      category: 'Conditional',
      dataset: 'Inventory_Management_Practice.xlsx',
      syntax: 'if [StockQty] < [ReorderLevel] then "Yes" else "No"',
      example: 'ProfitStatus = if [ProfitMargin] > 20 then "High" else if [ProfitMargin] >= 10 then "Medium" else "Low"',
      explanation: 'สร้างคอลัมน์ธงแจ้งเตือนสินค้าใกล้หมดสต็อกและจัดกลุ่มอัตรากำไรในขั้นตอนเตรียมข้อมูล',
      steps: [
        'ไปที่ Add Column → Conditional Column',
        'ตั้งชื่อคอลัมน์ RestockFlag และเลือกเทียบคอลัมน์ StockQty < ReorderLevel',
        'กำหนด Output เป็น "Yes" และ Else เป็น "No"',
      ],
    },
  ],
  exercises: [
    {
      id: 'w11-ex-inv',
      title: 'Power Query Inventory Practice v2 (30 Steps + 10 Decisions)',
      dataset: 'Inventory_Management_Practice.xlsx, Inventory_Archive.xlsx, Supplier_Info.csv',
      goal: 'ทำครบ Section A–D และตอบคำถามตัดสินใจทางธุรกิจ 10 ข้อ (Category มูลค่าสูงสุด, สินค้าที่ต้องสั่งเติมทันที, Supplier ที่กำไรสูงสุด)',
    },
    {
      id: 'w11-ex-stu',
      title: 'Education Analytics Dashboard Design',
      dataset: 'Student_Academic_Data.xlsx (มีเฉลย Student.pbix)',
      goal: 'สร้าง 3 Dashboards (Performance, Enrollment, Satisfaction) พร้อม Drillthrough และ Tooltip Page',
    },
  ],
  quizzes: [
    {
      id: 'w11-q1',
      weekId: '11',
      question: 'เครื่องมือใดใน Power Query (แท็บ View) ที่ช่วยตรวจสอบสัดส่วนข้อมูล Valid / Error / Empty ของแต่ละคอลัมน์ได้อย่างรวดเร็ว?',
      options: ['Column Quality และ Column Distribution', 'Advanced Editor', 'Manage Parameters'],
      correctIndex: 0,
      explanation: 'Column Quality แสดง % Valid/Error/Empty และ Column Distribution แสดงจำนวน Distinct/Unique values',
    },
  ],
  flashcards: [
    {
      id: 'w11-fc1',
      weekId: '11',
      front: 'ในโจทย์ Inventory ควรใช้ไฟล์ Inventory_Archive.xlsx และ Supplier_Info.csv ด้วยคำสั่งใดตามลำดับ?',
      back: 'Inventory_Archive.xlsx ใช้ Append Queries (ต่อข้อมูลปีก่อน) · Supplier_Info.csv ใช้ Merge Queries (ดึงข้อมูลติดต่อ Supplier)',
      tag: 'Practice',
    },
  ],
  slides: [
    {
      badge: 'INVENTORY LAB',
      title: '30 ขั้นตอน Power Query ครบวงจร',
      body: 'Clean → Split/Merge → Append Archive + Merge Supplier → Conditional Flags → Unpivot → Reference Summary → Column Quality Check',
    },
    {
      badge: 'STUDENT LAB',
      title: '3 Dashboards + Drillthrough + Tooltip',
      body: 'โฟกัสที่ Insight 3–4 กราฟต่อหน้า (Performance, Enrollment, Satisfaction) พร้อมหน้า Student Snapshot Tooltip',
    },
  ],
};
