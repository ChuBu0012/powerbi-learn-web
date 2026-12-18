import type { WeekModule } from '../../types/course';

export const week09: WeekModule = {
  id: '09',
  number: 9,
  status: 'active',
  track: 'power-query',
  date: '1 Oct 2025',
  title: 'Transform Data (2): Unpivot, Transpose, Fill Down & Text',
  subtitle: 'Remove vs Remove Other Columns, Multi-header Unpivot (IMDB Top 250) และ Text Transformations',
  summary:
    'เจาะลึกเทคนิคแปลงตาราง Pivot/Cross-tab หลายหัวตารางให้เป็น Tidy Table ด้วย Transpose + Replace ""→null + Fill Down + Unpivot Other Columns พร้อมจัดการคอลัมน์ข้อความ (Trim, Extract, Parse JSON/XML)',
  interactiveViz: 'unpivot-trace',
  keyTakeaways: [
    'Remove Columns (Table.RemoveColumns) เก็บคอลัมน์ใหม่ในอนาคตมาด้วย ส่วน Remove Other Columns (Table.SelectColumns) เก็บเฉพาะที่ระบุ',
    'Fill Down ทำงานได้เฉพาะค่า null เท่านั้น — ถ้าเป็นช่องว่าง ("") ต้อง Replace "" → null ก่อนเสมอ',
    'ตารางที่มี Header ซ้อน 2 ชั้น (เช่น Genre + Rating ใน IMDB) ใช้สูตร Transpose → Replace ""→null → Fill Down → Promote Header → Unpivot Other Columns',
  ],
  sections: [
    {
      id: 'w09-remove',
      title: 'Remove Column vs Remove Other Columns',
      badge: 'M CODE',
      body: 'ผลลัพธ์วันนี้ดูเหมือนกัน แต่เมื่อไฟล์อัปเดตและมีคอลัมน์ใหม่เพิ่มเข้ามา พฤติกรรมจะต่างกันอย่างสิ้นเชิง',
      bullets: [
        'Remove Columns → Table.RemoveColumns(..., {"null"}): ลบเฉพาะชื่อที่ระบุ คอลัมน์ใหม่ในอนาคตจะติดมาด้วย',
        'Remove Other Columns → Table.SelectColumns(..., {"Date", ...}): เก็บเฉพาะรายชื่อที่ระบุ คอลัมน์ใหม่จะไม่ตามมา',
      ],
    },
    {
      id: 'w09-unpivot',
      title: 'สูตรแก้ตาราง Multi-Header (IMDB Top 250 Example)',
      badge: 'STEP-BY-STEP',
      menuPath: 'Transform → Transpose → Replace Values → Fill → Down → Unpivot Other Columns',
      body: 'เมื่อข้อมูลถูก Pivot มาในแนวนอนหลายระดับ ต้องพลิกแกน (Transpose) เพื่อเติมชื่อกลุ่มที่หายไปด้วย Fill Down ก่อนแล้วค่อย Unpivot กลับเป็นตารางแนวตั้ง',
      callout:
        'จุดที่พลาดบ่อยที่สุด: กด Fill Down แล้วไม่เกิดอะไรขึ้น เพราะช่องนั้นเป็น Empty String ("") ไม่ใช่ null — ต้อง Replace Value จากค่าว่างเป็นคำว่า null ก่อน!',
    },
    {
      id: 'w09-text',
      title: 'Text Column Transformations',
      badge: 'TEXT',
      menuPath: 'Transform / Add Column → Format (Trim, Prefix/Suffix) / Merge / Extract / Parse',
      body: 'Trim ตัดช่องว่างหัว-ท้าย, Merge Column (เลือกที่ Add Column ถ้าไม่อยากทับคอลัมน์เดิม), Extract ตัดคำ และ Parse แปลงสตริง JSON/XML เป็นตาราง',
    },
  ],
  formulas: [
    {
      id: 'w09-unpivot-other',
      weekId: '09',
      name: 'Table.UnpivotOtherColumns',
      tool: 'Power Query M',
      category: 'Reshape',
      dataset: 'IMDB Top 250 MoviesUnPivot.csv',
      syntax: 'Table.UnpivotOtherColumns(Source, {"Genre", "Rating"}, "Year", "Value")',
      example: 'เลือกคอลัมน์ Genre และ Rating แล้วคลิกขวา Unpivot Other Columns เพื่อให้ปีทั้งหมดยุบลงมาเป็น 2 คอลัมน์ (Year, Value)',
      explanation: 'แปลงตารางแนวกว้าง (Cross-tab) ให้เป็นตารางแนวตั้ง (Tidy Data) ที่ Power BI นำไปสร้างกราฟและ DAX ได้ทันที',
      steps: [
        'Transpose ตารางแล้วลบคอลัมน์หัวชื่อที่ไม่ใช้',
        'Replace ค่าว่าง ("") เป็น null ในคอลัมน์ Genre แล้วกด Transform → Fill → Down',
        'Use First Row as Headers แล้วตั้งชื่อคอลัมน์ Genre และ Rating',
        'ไฮไลต์ Genre + Rating → คลิกขวาเลือก Unpivot Other Columns แล้วเปลี่ยนชื่อ Attribute เป็น Year',
      ],
    },
  ],
  exercises: [
    {
      id: 'w09-hr-unpivot',
      title: 'InClass Unpivot Exercise: HR Workforce & Training',
      dataset: 'InclassUnpivotExercise.xlsx',
      goal: 'ลบแถว Header/Footer, Fill Down รหัสแผนก, Split EmpID;Name;Position, Replace Err/N/A/0 เป็น null, Unpivot คอลัมน์เดือน (Jan–Mar) และไตรมาส (Q1–Q4) แล้วเพิ่มคอลัมน์แยกประเภท Period และ Measure',
    },
  ],
  quizzes: [
    {
      id: 'w09-q1',
      weekId: '09',
      question: 'หากกด Transform → Fill → Down แล้วข้อมูลไม่ถูกเติมลงมาในช่องว่าง สาเหตุที่พบบ่อยที่สุดคืออะไร?',
      options: [
        'ช่องเหล่านั้นเก็บเป็นข้อความว่าง ("") ไม่ใช่ค่า null จึงต้อง Replace ค่าว่างให้เป็น null ก่อน',
        'ต้องเปลี่ยน Data Type เป็น Whole Number ก่อน',
        'ต้องกด Sort จากมากไปน้อยก่อน',
      ],
      correctIndex: 0,
      explanation: 'คำสั่ง Fill Down / Fill Up ใน Power Query จะเติมข้อมูลทับเฉพาะเซลล์ที่มีค่าเป็น null เท่านั้น',
    },
    {
      id: 'w09-q2',
      weekId: '09',
      question: 'ความต่างของ Table.RemoveColumns กับ Table.SelectColumns เมื่อมี "New Column" เพิ่มเข้ามาในไฟล์ต้นฉบับคืออะไร?',
      options: [
        'Table.RemoveColumns จะเก็บ New Column มาด้วย ส่วน Table.SelectColumns จะไม่เก็บเพราะไม่ได้ระบุชื่อไว้',
        'ทั้งสองคำสั่งให้ผลเหมือนกันทุกกรณี',
        'Table.SelectColumns จะทำให้ไฟล์ Error ทันที',
      ],
      correctIndex: 0,
      explanation: 'Remove Other Columns สร้างโค้ด Table.SelectColumns ที่ระบุชื่อคอลัมน์ตายตัว คอลัมน์ใหม่จึงไม่ติดมาด้วย',
    },
  ],
  flashcards: [
    {
      id: 'w09-fc1',
      weekId: '09',
      front: 'ขั้นตอนมาตรฐานในการ Unpivot ตารางที่มี 2-Level Header (เช่น IMDB) คืออะไร?',
      back: 'Transpose → Replace "" เป็น null → Fill Down → Use First Row as Headers → เลือกคอลัมน์หลักแล้ว Unpivot Other Columns',
      tag: 'Unpivot',
    },
    {
      id: 'w09-fc2',
      weekId: '09',
      front: 'ถ้าอยาก Merge 2 คอลัมน์โดยไม่ให้ทับคอลัมน์เดิม ต้องกดจากแท็บไหน?',
      back: 'แท็บ Add Column → Merge Columns (ถ้ากดจากแท็บ Transform จะเขียนทับคอลัมน์เดิม)',
      tag: 'Text',
    },
  ],
  slides: [
    {
      badge: 'RESHAPE',
      title: 'Unpivot = หัวใจของ Tidy Data',
      body: 'เปลี่ยนคอลัมน์แนวกว้าง (เช่น ปี หรือ เดือนหลายคอลัมน์) ให้กลายเป็น 2 คอลัมน์ Attribute + Value เพื่อใช้กับ Slicer และ DAX',
    },
    {
      badge: 'GOTCHA',
      title: 'Fill Down ต้องเจอ null เท่านั้น',
      body: 'ถ้าเซลล์เป็นช่องว่าง "" ต้อง Replace Value จากว่างเป็น null ก่อน แล้วค่อยกด Transform → Fill → Down',
    },
  ],
};
