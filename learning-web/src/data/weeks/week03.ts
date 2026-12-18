import type { WeekModule } from '../../types/course';

export const week03: WeekModule = {
  id: '03',
  number: 3,
  status: 'active',
  track: 'visualization',
  date: '20 Aug 2025',
  title: 'Build Report (1): Visuals, Hierarchy & Formatting',
  subtitle: 'On-object interaction, Date Hierarchy, Column Tools, Conditional Formatting, Bookmark และ Tooltip',
  summary:
    'เริ่มต้นสร้าง Report ใน Power BI Desktop ปรับแต่งรูปแบบตัวเลขและวันที่ จัดการ Date Hierarchy, Edit Interaction, Conditional Formatting, Sync Slicer, Tooltip และ Drillthrough',
  interactiveViz: 'edit-interaction',
  keyTakeaways: [
    'On-object interaction: กรอบมุมสี่เหลี่ยม = โหมด Format, กรอบมุมวงกลม = โหมด Interact',
    'Date Hierarchy ต้องเลือกจากระดับใหญ่ไปเล็ก (Year → Month) หรือสลับเป็น Date ปกติเมื่อไม่ต้องการ Hierarchy',
    'Conditional Formatting ใช้ใส่ Data Bars หรือเปลี่ยนสีตัวอักษรตามเงื่อนไขผ่าน Cell Elements',
  ],
  sections: [
    {
      id: 'w03-onobject',
      title: 'On-object Interaction & Column Tools',
      badge: 'POWER BI UI',
      menuPath: 'File → Options and settings → Preview features → On-object interaction',
      body: 'เวอร์ชันใหม่รองรับการคลิกแต่งกราฟบนตัวกราฟโดยตรง พร้อมใช้ Column Tools เพื่อกำหนดเครื่องหมายคั่นหลักพัน (Comma) และ Data Type',
      bullets: [
        'กรอบสี่เหลี่ยมที่มุม = อยู่ในโหมด Format กราฟ',
        'กรอบวงกลมที่มุม = อยู่ในโหมด Interact กับกราฟอื่น',
        'Column Tools: ปรับ Format วันที่ (เช่น Month-Year) และหน่วยแสดงผล (Thousands)',
      ],
    },
    {
      id: 'w03-interact',
      title: 'Edit Interaction, Bookmark & Sync Slicer',
      badge: 'INTERACTION',
      menuPath: 'Format → Edit interactions | View → Bookmarks / Sync slicers',
      body: 'ปรับพฤติกรรมเมื่อคลิกกราฟจาก Highlight เป็น Filter เพื่อให้ตัวเลขและสัดส่วนสื่อความหมายชัดขึ้น และใช้ Sync Slicer เพื่อให้ตัวกรองเดียวกันทำงานข้ามหน้าได้',
    },
    {
      id: 'w03-tooltip',
      title: 'Tooltip 2 ประเภท & Drillthrough',
      badge: 'DEEP DIVE',
      menuPath: 'Page information → Allow use as tooltip / Drillthrough',
      body: 'Tooltip แบบที่ 1 คือเพิ่ม Field เข้าช่อง Tooltip ของกราฟ ส่วนแบบที่ 2 คือสร้าง Report Page Tooltip เพื่อแสดงกราฟย่อยเมื่อเอาเมาส์ชี้ และ Drillthrough สำหรับคลิกขวาเจาะรายละเอียดข้ามหน้า',
    },
  ],
  formulas: [
    {
      id: 'w03-cond-fmt',
      weekId: '03',
      name: 'Conditional Formatting (Data Bars / Font Color)',
      tool: 'Power BI UI',
      category: 'Visualization',
      dataset: '02 Financial Sample 4 Student.xlsx',
      syntax: 'Format your visual → Cell elements → เลือก Column → เปิด Data bars / Font color',
      example: 'ใส่ Data Bars บนคอลัมน์ Discount หรือ Sales ใน Table Visual',
      explanation: 'ช่วยให้ผู้บริหารสแกนค่ามาก-น้อยในตารางได้ทันทีโดยไม่ต้องอ่านตัวเลขทุกบรรทัด',
      steps: [
        'คลิกเลือก Table หรือ Matrix Visual',
        'ไปที่ Format your visual → Cell elements',
        'เลือกคอลัมน์เป้าหมาย แล้วเปิด Data bars หรือกำหนด Rules สีตัวอักษร',
      ],
    },
  ],
  exercises: [
    {
      id: 'w03-pa1',
      title: 'Practice Activity 1: Table Formatting & Date Summarization',
      dataset: '02 Financial Sample 4 Student.xlsx',
      goal: 'สร้างหน้า practice 1 แสดง Product, Date (ปิด Hierarchy และปรับ Summarization เป็น Earliest เฉพาะ visual นี้), Discount หน่วย Thousands และสร้างหน้า Activity1additional ตอบ 3 คำถามด้วย 3 กราฟ',
    },
  ],
  quizzes: [
    {
      id: 'w03-q1',
      weekId: '03',
      question: 'ใน On-object interaction หากกรอบรอบกราฟมี "ปุ่มสี่เหลี่ยม" อยู่ที่มุม หมายความว่าอย่างไร?',
      options: [
        'กำลังอยู่ในโหมด Format กราฟ (คลิกส่วนใดของกราฟจะขึ้นตัวเลือก Format ส่วนนั้น)',
        'กำลังอยู่ในโหมด Interact กับกราฟอื่น',
        'กราฟถูกล็อกไม่ให้แก้ไข',
      ],
      correctIndex: 0,
      explanation: 'กรอบมุมสี่เหลี่ยมคือโหมด Format ส่วนกรอบมุมวงกลมคือโหมด Interact กับกราฟอื่น',
    },
    {
      id: 'w03-q2',
      weekId: '03',
      question: 'หากต้องการเปลี่ยนการโต้ตอบระหว่างกราฟจาก Highlight เป็น Filter ต้องไปที่เมนูใด?',
      options: [
        'เลือกกราฟต้นทาง → Format → Edit Interactions',
        'View → Sync Slicers',
        'Insert → Buttons → Action',
      ],
      correctIndex: 0,
      explanation: 'เมนู Format → Edit Interactions ใช้กำหนดว่ากราฟต้นทางจะส่งผลแบบ Filter, Highlight หรือ None ไปยังกราฟอื่น',
    },
  ],
  flashcards: [
    {
      id: 'w03-fc1',
      weekId: '03',
      front: 'Report Page Tooltip สร้างอย่างไร?',
      back: 'สร้างหน้าใหม่ → ตั้ง Page information เป็น Tooltip → ใส่ Field เป้าหมาย → สร้างกราฟในหน้านั้น ทุกหน้าในไฟล์ที่ใช้ Field นั้นจะแสดง Tooltip นี้อัตโนมัติ',
      tag: 'Tooltip',
    },
    {
      id: 'w03-fc2',
      weekId: '03',
      front: 'Sync Slicer ใช้เพื่ออะไร?',
      back: 'ใช้ให้ Slicer ตัวเดียวสามารถกรองข้อมูลข้ามหลายหน้า (Page) ได้อย่างต่อเนื่อง โดยเลือกซ่อนหรือแสดงตัว Slicer ในแต่ละหน้าได้',
      tag: 'Slicer',
    },
  ],
  slides: [
    {
      badge: 'REPORTING',
      title: 'On-object Interaction & Column Tools',
      body: 'กรอบสี่เหลี่ยม = Format กราฟ, กรอบวงกลม = Interact กับกราฟอื่น และปรับ Format คอลัมน์ (Comma, Date, Units) ได้ที่ Column Tools',
    },
    {
      badge: 'INTERACTION',
      title: 'Highlight vs Filter',
      body: 'ปรับ Edit Interaction จาก Highlight เป็น Filter เมื่ออยากเห็นสัดส่วนที่ชัดเจนโดยไม่โดนแท่งรวมบัง',
    },
    {
      badge: 'NAVIGATION',
      title: 'Bookmark, Tooltip & Drillthrough',
      body: 'Bookmark จำสถานะรายงาน, Tooltip ขยายรายละเอียดเมื่อ hover, และ Drillthrough เจาะข้ามหน้าพร้อมปุ่ม Go Back',
    },
  ],
};
