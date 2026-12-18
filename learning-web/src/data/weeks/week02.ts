import type { WeekModule } from '../../types/course';

export const week02: WeekModule = {
  id: '02',
  number: 2,
  status: 'active',
  track: 'foundation',
  date: '13 Aug 2025',
  title: 'Data Analytics Concept & Power BI Intro',
  subtitle: 'กระบวนการวิเคราะห์ข้อมูล, การเชื่อมต่อแหล่งข้อมูล และทำความรู้จัก Power BI Desktop',
  summary:
    'เรียนรู้วงจรการวิเคราะห์ข้อมูลจาก Operational Data สู่ Dashboard เริ่มนำเข้าชุดข้อมูล Financial Sample และสำรวจมุมมองหลักใน Power BI Desktop',
  interactiveViz: 'none',
  keyTakeaways: [
    'ก่อนสร้างกราฟทุกครั้งต้องทำความเข้าใจโครงสร้างข้อมูลใน Data View และตั้งคำถามวิเคราะห์ก่อน',
    'Power BI Desktop มี 3 มุมมองหลัก: Report View, Table/Data View และ Model View',
    'ตรวจสอบ Data Type และ Default Summarization ของแต่ละคอลัมน์ก่อนนำไปสร้าง Visual',
  ],
  sections: [
    {
      id: 'w02-flow',
      title: 'Workflow การวิเคราะห์ข้อมูลใน Power BI',
      badge: 'CONCEPT',
      body: 'เริ่มจาก Get Data เชื่อมต่อแหล่งข้อมูล (Excel, CSV, Database) → ตรวจสอบ/แปลงข้อมูล → สร้างความสัมพันธ์ใน Model View → สร้างกราฟตอบคำถามธุรกิจใน Report View',
      bullets: [
        'Descriptive Analytics: เกิดอะไรขึ้น (ยอดขายรวม, กำไรรายประเทศ)',
        'Diagnostic Analytics: ทำไมถึงเกิด (เจาะลึกตาม Segment/Product)',
        'Predictive / Prescriptive: แนวโน้มในอนาคต (Forecasting)',
      ],
    },
    {
      id: 'w02-views',
      title: 'การตรวจสอบข้อมูลด้วย Financial Sample',
      badge: 'POWER BI UI',
      menuPath: 'Home → Get data → Excel workbook → Load / Transform Data',
      body: 'ใช้ชุดข้อมูล 02 Financial Sample 4 Student.xlsx (มี 2 ชีต: Financial และ Sales Territory_data) เพื่อฝึกดูชนิดข้อมูล สัญลักษณ์ Sigma (Σ) และโครงสร้างตาราง',
    },
  ],
  formulas: [
    {
      id: 'w02-getdata',
      weekId: '02',
      name: 'Get Data & Data View Inspection',
      tool: 'Power BI UI',
      category: 'Ingestion',
      dataset: '02 Financial Sample 4 Student.xlsx',
      syntax: 'Home → Get Data → Excel Workbook → Select Sheets → Load',
      example: 'เลือกชีต Financial และ Sales Territory_data แล้วตรวจชนิดข้อมูลใน Table View',
      explanation: 'ขั้นตอนนำเข้าข้อมูลและตรวจสอบคอลัมน์ตัวเลข วันที่ และข้อความก่อนสร้างรายงาน',
      steps: [
        'กด Get Data เลือกไฟล์ Excel',
        'ติ๊กเลือกชีตที่ต้องการ (Financial, Sales Territory_data)',
        'เปิด Table/Data View ด้านซ้ายเพื่อตรวจค่าว่างและ Data Type',
      ],
    },
  ],
  exercises: [
    {
      id: 'w02-ex1',
      title: 'สำรวจชุดข้อมูล Financial Sample',
      dataset: '02 Financial Sample 4 Student.xlsx',
      goal: 'นำเข้าชีต Financial และ Sales Territory_data แล้วตั้งคำถามเชิงธุรกิจ 3 ข้อที่ต้องการตอบจากข้อมูล',
    },
  ],
  quizzes: [
    {
      id: 'w02-q1',
      weekId: '02',
      question: 'สิ่งแรกที่ควรทำก่อนเริ่มลากกราฟลงบน Report Canvas ใน Power BI คือข้อใด?',
      options: [
        'ทำความเข้าใจข้อมูลใน Data/Table View และตั้งคำถามที่ต้องการวิเคราะห์',
        'เลือกธีมสีและใส่รูปพื้นหลังทันที',
        'สร้าง Bookmark ไว้ล่วงหน้า',
      ],
      correctIndex: 0,
      explanation: 'การเข้าใจโครงสร้างข้อมูลและคำถามทางธุรกิจก่อนจะช่วยให้เลือก Visual และ Field ได้สื่อความหมายตรงจุด',
    },
  ],
  flashcards: [
    {
      id: 'w02-fc1',
      weekId: '02',
      front: '3 มุมมองหลักทางแถบซ้ายของ Power BI Desktop มีอะไรบ้าง?',
      back: 'Report View (สร้างกราฟ), Table/Data View (ดูตารางข้อมูล), Model View (จัดการ Relationship)',
      tag: 'Power BI UI',
    },
  ],
  slides: [
    {
      badge: 'ANALYTICS',
      title: 'เริ่มจากคำถาม ไม่ใช่เริ่มจากกราฟ',
      body: 'เปิด Data View ดูคอลัมน์และชนิดข้อมูลให้เข้าใจก่อน จากนั้นตั้งคำถามธุรกิจที่ต้องการคำตอบ แล้วค่อยเลือก Visual ที่เหมาะสม',
    },
    {
      badge: 'DATASET',
      title: '02 Financial Sample 4 Student.xlsx',
      body: 'ประกอบด้วยชีต Financial (ยอดขาย, ส่วนลด, กำไร, Segment, Product, Date) และ Sales Territory_data สำหรับฝึกเชื่อมต่อข้อมูล',
    },
  ],
};
