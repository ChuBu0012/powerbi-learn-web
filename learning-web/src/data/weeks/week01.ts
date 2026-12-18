import type { WeekModule } from '../../types/course';

export const week01: WeekModule = {
  id: '01',
  number: 1,
  status: 'active',
  track: 'foundation',
  date: '6 Aug 2025',
  title: 'Data Warehouse & Star Schema',
  subtitle: 'พื้นฐานคลังข้อมูล, Fact vs Dimension Table และการออกแบบ Star Schema',
  summary:
    'ปูพื้นฐานความแตกต่างระหว่างฐานข้อมูลปฏิบัติการ (OLTP) กับ Data Warehouse (OLAP) พร้อมหลักการออกแบบ Star Schema ที่เป็นหัวใจของ Data Model ใน Power BI',
  interactiveViz: 'star-schema',
  keyTakeaways: [
    'Fact Table เก็บตัวเลขเหตุการณ์ที่วัดผลได้ (Measures) และ Foreign Keys',
    'Dimension Table เก็บคุณลักษณะที่ใช้กรอง/จัดกลุ่ม (Who, What, When, Where)',
    'ความสัมพันธ์มาตรฐานใน Power BI คือ One-to-Many (1:*) จาก Dimension → Fact',
  ],
  sections: [
    {
      id: 'w01-dw',
      title: 'BI, Data Warehouse และ Analytics',
      badge: 'CONCEPT',
      body: 'ระบบ Operational Database ถูกออกแบบมาเพื่อบันทึกธุรกรรมรายวัน (Insert/Update เร็ว) ส่วน Data Warehouse รวบรวมข้อมูลจากหลายแหล่งมาจัดโครงสร้างใหม่เพื่อการวิเคราะห์และตัดสินใจทางธุรกิจ',
      bullets: [
        'Subject-Oriented: จัดกลุ่มตามหัวข้อธุรกิจ เช่น Sales, Course Evaluation',
        'Integrated & Time-Variant: รวมข้อมูลหลายปีและหลายระบบให้เป็นมาตรฐานเดียวกัน',
        'Non-Volatile: เก็บประวัติไว้เพื่อวิเคราะห์ย้อนหลัง ไม่เขียนทับข้อมูลเดิม',
      ],
    },
    {
      id: 'w01-star',
      title: 'โครงสร้าง Star Schema (Fact vs Dimension)',
      badge: 'MODELING',
      body: 'Star Schema มี Fact Table อยู่ตรงกลาง เชื่อมต่อกับ Dimension Tables รอบนอกแบบ 1:* ทำให้ Filter ไหลจาก Dimension ลงสู่ Fact ได้อย่างชัดเจนและคำนวณ DAX ได้แม่นยำ',
      callout:
        'ในโจทย์ HW1 (Course Evaluation): ควรแยก FactExamResult (คะแนนสอบ) และ FactCourseEvaluation (คะแนนประเมิน 3 ด้าน) ออกจากกัน เพราะมี Grain ต่างกัน (ประเมินแบบไม่ระบุตัวตนนักศึกษา)',
    },
  ],
  formulas: [
    {
      id: 'w01-star-rel',
      weekId: '01',
      name: 'Star Schema Relationship (1:*)',
      tool: 'Power BI UI',
      category: 'Data Modeling',
      dataset: 'HW1StarSchema.pdf',
      syntax: 'DimTable[PrimaryKey] (1) ---> (*) FactTable[ForeignKey]',
      example: 'DimStudent[StudentID] (1) -> (*) FactExam[StudentID]',
      explanation: 'กำหนดทิศทาง Filter จากฝั่ง 1 (Dimension) ไปยังฝั่ง * (Fact) เพื่อให้ Slicer และ Visual กรองข้อมูลได้ถูกต้อง',
      steps: [
        'ระบุ Grain ของ Fact Table (1 แถวแทนเหตุการณ์อะไร)',
        'แยกคอลัมน์ตัวเลข (Measures) ไว้ที่ Fact และคอลัมน์คำอธิบายไว้ที่ Dimension',
        'เชื่อม Primary Key → Foreign Key แบบ One-to-Many (Single Direction)',
      ],
    },
  ],
  exercises: [
    {
      id: 'w01-hw1',
      title: 'Homework 1: Course Evaluation Star Schema',
      dataset: 'HW1StarSchema.pdf',
      goal: 'ออกแบบ Star Schema สำหรับวิเคราะห์ผลสอบนักศึกษาและผลประเมินรายวิชา (Delivery, Content, Overall) ตามนักศึกษา หลักสูตร ปีการศึกษา อาจารย์ ภาควิชา และคณะ',
      solutionSummary:
        'ใช้ 2 Fact Tables (FactExamResults และ FactCourseEvaluation) เชื่อมกับ DimStudent, DimCourse, DimLecturer, DimProgram, DimAcademicYear',
    },
  ],
  quizzes: [
    {
      id: 'w01-q1',
      weekId: '01',
      question: 'ตารางประเภทใดใน Star Schema ที่ทำหน้าที่เก็บตัวเลขที่ใช้วัดผล (เช่น SalesAmount, ExamScore) และ Foreign Keys?',
      options: ['Fact Table', 'Dimension Table', 'Lookup Table', 'Bridge Table'],
      correctIndex: 0,
      explanation: 'Fact Table เก็บตัวเลขเหตุการณ์ (Measures) และ Foreign Keys ที่เชื่อมไปยัง Dimension Tables รอบนอก',
    },
    {
      id: 'w01-q2',
      weekId: '01',
      question: 'ทำไมโจทย์ HW1 (Course Evaluation) จึงไม่ควรรวมคะแนนสอบกับคะแนนประเมินวิชาไว้ใน Fact Table เดียวกัน?',
      options: [
        'เพราะ Grain ต่างกัน และการประเมินวิชาเป็นแบบไม่ระบุตัวตน (Anonymous) ไม่มี StudentID',
        'เพราะ Power BI รองรับ Fact Table ได้สูงสุด 1 ตารางเท่านั้น',
        'เพราะคะแนนประเมินไม่สามารถหาค่าเฉลี่ยได้',
      ],
      correctIndex: 0,
      explanation: 'การประเมินรายวิชาทำแบบไม่ระบุตัวตนจึงเชื่อมกับ DimStudent ไม่ได้ การแยก Fact ตาม Grain ทำให้โมเดลถูกต้อง',
    },
  ],
  flashcards: [
    {
      id: 'w01-fc1',
      weekId: '01',
      front: 'Fact Table vs Dimension Table ต่างกันอย่างไร?',
      back: 'Fact เก็บตัวเลขเหตุการณ์ + Foreign Keys (สูง/ยาว); Dimension เก็บคำอธิบายที่ใช้กรอง/จัดกลุ่ม (กว้าง/สั้น)',
      tag: 'Modeling',
    },
    {
      id: 'w01-fc2',
      weekId: '01',
      front: 'ทิศทางความสัมพันธ์มาตรฐานใน Star Schema คืออะไร?',
      back: 'One-to-Many (1:*) โดย Filter ไหลจาก Dimension (1) ไปยัง Fact (*)',
      tag: 'Modeling',
    },
  ],
  slides: [
    {
      badge: 'FOUNDATION',
      title: 'Data Warehouse vs Operational DB',
      body: 'Operational DB เน้นบันทึกธุรกรรมเร็ว (OLTP) ส่วน Data Warehouse เน้นรวมข้อมูลหลายแหล่งและหลายช่วงเวลาเพื่อการวิเคราะห์ (OLAP)',
    },
    {
      badge: 'STAR SCHEMA',
      title: 'Fact อยู่กลาง Dimension อยู่รอบ',
      body: 'Fact Table เก็บตัวเลขที่วัดผลได้ ส่วน Dimension Table เก็บมิติการมอง เช่น เวลา สินค้า ลูกค้า เพื่อให้ Filter ไหลแบบ 1:* อย่างชัดเจน',
    },
    {
      badge: 'HW1 TIP',
      title: 'แยก Fact ตาม Grain',
      body: 'ผลสอบระบุตัวนักศึกษาได้ แต่ผลประเมินวิชาเป็นแบบ Anonymous จึงควรแยกเป็น FactExamResults และ FactCourseEvaluation',
    },
  ],
};
