import type { WeekModule } from '../../types/course';

export const week16: WeekModule = {
  id: '16',
  number: 16,
  status: 'active',
  track: 'dax',
  date: '26 Nov 2025',
  title: 'DAX (4): Overall Practice (Q1–Q10) & Publish',
  subtitle: 'แบบฝึกหัดรวม DAX 10 ข้อครบทุกหมวดบน SalesModel.xlsx & HR_Performance.xlsx พร้อมเฉลยและแนวทาง Publish',
  summary:
    'ทบทวนและเชื่อมโยงคำสั่ง DAX ทั้งหมดผ่านโจทย์ 10 ข้อ (Logical RiskFlag, SWITCH Band, YTD vs LY, ISBLANK Count, Text Cleaning, Positive Growth Months, Top/Bottom MAXX/MINX, MoM Status Label, Active Employee Training และ Dynamic Report Title) พร้อมแนะนำการ Publish',
  interactiveViz: 'dax-combo',
  keyTakeaways: [
    'Q6 นับเดือนที่ยอดขายโตกว่าเดือนก่อนด้วย COUNTX(VALUES(Date[YearMonth]), IF(...))',
    'Q7 หาสินค้าขายดีสุด/ต่ำสุดด้วย MAXX/MINX ครอบ SUMMARIZE(FactSales, FactSales[ProductID], "ProdSales", SUM(...))',
    'Q10 สร้าง Dynamic Title บน Card ด้วย FIRSTDATE() และ LASTDATE() ที่เปลี่ยนอัตโนมัติตาม Slicer',
  ],
  sections: [
    {
      id: 'w16-sales-q',
      title: 'โจทย์ชุด SalesModel.xlsx (Q1, Q3, Q6, Q7, Q8, Q10)',
      badge: 'SALES MODEL',
      body: 'ฝึกประยุกต์ DAX ตั้งแต่ระดับแถว (RiskFlag) ไปจนถึง Time Intelligence และ Iterator ขั้นสูง (COUNTX, MAXX, MINX, SUMMARIZE)',
      bullets: [
        'Q1: RiskFlag (Calculated Column) ใช้ IF + OR + AND ตรวจ Discount > 0.15 หรือ (Qty > 15 และ Sales < Target)',
        'Q3: Sales YTD, Sales LY YTD และ YTD Growth % บน Line Chart',
        'Q6: Positive Growth Months นับจำนวนเดือนที่ยอดขายสูงกว่าเดือนก่อนด้วย COUNTX + VALUES + DATEADD',
        'Q7: Top/Bottom Product Sales ด้วย MAXX/MINX + SUMMARIZE + FILTER([ProdSales] > 0)',
        'Q8 & Q10: MoM Status Label ("Up by X% vs last month") และ Dynamic Report Title (FIRSTDATE..LASTDATE)',
      ],
    },
    {
      id: 'w16-hr-q',
      title: 'โจทย์ชุด HR_Performance.xlsx (Q2, Q4, Q5, Q9)',
      badge: 'HR MODEL',
      body: 'ฝึกจัดกลุ่มคะแนนพนักงาน ตรวจสอบข้อมูลขาดหาย และทำความสะอาดข้อความใน DAX',
      bullets: [
        'Q2: PerformanceBand (SWITCH(TRUE(), ...)) + Measure AvgScoreByDept',
        'Q4: EmailStatus + นับพนักงานที่ไม่มี/มี Email ด้วย COUNTROWS(FILTER(... ISBLANK ...))',
        'Q5: จำลอง Proper Case ให้ FullName, ดึง EmailDomain, DeptCode และรวมเป็น EmployeeLabel พร้อม FORMAT(HireDate, "MMM yyyy")',
        'Q9: Avg Training Hours per Active Employee (กรอง ISBLANK(ResignationDate) แล้วหารด้วย DIVIDE)',
      ],
    },
  ],
  formulas: [
    {
      id: 'w16-q6-posmonths',
      weekId: '16',
      name: 'Q6: Positive Growth Months (COUNTX + VALUES)',
      tool: 'DAX',
      category: 'Advanced Iterator',
      dataset: 'SalesModel.xlsx',
      syntax: 'COUNTX(VALUES(Date[YearMonth]), IF(CALCULATE([Total Sales]) > CALCULATE([Total Sales], DATEADD(Date[Date], -1, MONTH)), 1, BLANK()))',
      example: 'นับว่ามีกี่เดือนที่ยอดขายเติบโตขึ้นเมื่อเทียบกับเดือนก่อนหน้า แล้วนำไปแสดงบน Card',
      explanation: 'วนลูปทีละเดือนในตาราง VALUES(Date[YearMonth]) แล้วคืน 1 เฉพาะเดือนที่ยอดขายโตกว่าเดือนก่อน',
      steps: [
        'ใช้ VALUES(Date[YearMonth]) สร้างรายการเดือนที่ไม่ซ้ำ',
        'เทียบ CALCULATE([Total Sales]) กับเดือนก่อนหน้าด้วย DATEADD(..., -1, MONTH)',
        'คืน 1 ถ้าโตกว่า และ BLANK() ถ้าไม่โต เพื่อให้ COUNTX นับเฉพาะเดือนที่โต',
      ],
    },
    {
      id: 'w16-q7-maxx',
      weekId: '16',
      name: 'Q7: Top & Bottom Product Sales (MAXX/MINX + SUMMARIZE)',
      tool: 'DAX',
      category: 'Table Functions',
      dataset: 'SalesModel.xlsx',
      syntax: 'MAXX(SUMMARIZE(FactSales, FactSales[ProductID], "ProdSales", SUM(FactSales[SalesAmount])), [ProdSales])',
      example: 'หายอดขายสูงสุดและต่ำสุด (เฉพาะ > 0) ในระดับสินค้าเพื่อโชว์บน KPI Card',
      explanation: 'สร้างตารางสรุปยอดขายต่อสินค้าในหน่วยความจำด้วย SUMMARIZE แล้วหาค่า Max/Min ด้วย MAXX/MINX',
      steps: [
        'SUMMARIZE จัดกลุ่ม FactSales ตาม ProductID และสร้างคอลัมน์ชั่วคราว "ProdSales"',
        'สำหรับ Bottom ให้ครอบ FILTER(..., [ProdSales] > 0) ก่อนส่งเข้า MINX',
      ],
    },
    {
      id: 'w16-q10-title',
      weekId: '16',
      name: 'Q10: Dynamic Report Title (FIRSTDATE & LASTDATE)',
      tool: 'DAX',
      category: 'Dynamic UI',
      dataset: 'SalesModel.xlsx',
      syntax: '"Sales Report from " & FORMAT(FIRSTDATE(Date[Date]), "dd-MMM-yyyy") & " to " & FORMAT(LASTDATE(Date[Date]), "dd-MMM-yyyy")',
      example: 'แสดงหัวข้อรายงานบน Card ที่อัปเดตช่วงวันที่ตาม Slicer อัตโนมัติ',
      explanation: 'ทำให้หัวข้อรายงานสื่อสารช่วงเวลาที่กำลังดูอยู่เสมอ ลดความสับสนเวลาพรีเซนต์หรือ Export',
      steps: [
        'ดึงวันแรกด้วย FIRSTDATE(Date[Date]) และวันสุดท้ายด้วย LASTDATE(Date[Date])',
        'จัดรูปแบบวันที่ด้วย FORMAT(..., "dd-MMM-yyyy") แล้วเชื่อมด้วย &',
      ],
    },
  ],
  exercises: [
    {
      id: 'w16-overall',
      title: 'Overall DAX Practice (Q1–Q10) พร้อมเฉลยครบทุกข้อ',
      dataset: 'SalesModel.xlsx, HR_Performance.xlsx (เฉลยใน OverallPractice_Ans.pdf)',
      goal: 'ทำครบ 10 ข้อเพื่อเช็กความพร้อมก่อนส่ง Project II และนำเสนอปลายภาค',
      solutionSummary: 'ดูสูตรเฉลยเต็มได้ใน OverallPractice_Ans.pdf และใน DAX Explorer ของเว็บนี้',
    },
  ],
  quizzes: [
    {
      id: 'w16-q1',
      weekId: '16',
      question: 'ใน Q10 หากต้องการสร้างหัวข้อรายงานที่เปลี่ยนช่วงวันที่ตาม Slicer อัตโนมัติ ควรใช้ฟังก์ชันคู่ใด?',
      options: [
        'FIRSTDATE() และ LASTDATE() ร่วมกับ FORMAT()',
        'SUMX() และ COUNTROWS()',
        'SIGN() และ ABS()',
      ],
      correctIndex: 0,
      explanation: 'FIRSTDATE() และ LASTDATE() คืนวันแรกและวันสุดท้ายที่อยู่ใน Filter Context ปัจจุบัน',
    },
    {
      id: 'w16-q2',
      weekId: '16',
      question: 'ใน Q9 พนักงานที่ยังทำงานอยู่ (Active Employee) ในชุดข้อมูล HR_Performance.xlsx ตรวจสอบจากเงื่อนไขใด?',
      options: [
        'ISBLANK(HR_Performance[ResignationDate])',
        'HR_Performance[PerformanceScore] > 60',
        'NOT ISBLANK(HR_Performance[Email])',
      ],
      correctIndex: 0,
      explanation: 'พนักงานที่ยังไม่ได้ลาออกจะมีค่า ResignationDate เป็นค่าว่าง (ISBLANK)',
    },
  ],
  flashcards: [
    {
      id: 'w16-fc1',
      weekId: '16',
      front: 'ทำไม Q7 (Bottom Product Sales) ต้องครอบ FILTER(..., [ProdSales] > 0) ก่อนส่งเข้า MINX?',
      back: 'เพื่อไม่ให้สินค้าที่มียอดขายเป็น 0 ถูกดึงมาเป็นค่าต่ำสุดแทนสินค้าที่มียอดขายจริงต่ำที่สุด',
      tag: 'Table Functions',
    },
  ],
  slides: [
    {
      badge: 'OVERALL Q1–Q10',
      title: 'เชื่อมทุกสกิล DAX เข้าด้วยกัน',
      body: 'Logical (IF/SWITCH) + Text (MID/SEARCH/FORMAT) + Time Intelligence (TOTALYTD/DATEADD/FIRSTDATE) + Iterators (COUNTX/MAXX/MINX)',
    },
    {
      badge: 'PUBLISH',
      title: 'เช็กความถูกต้องก่อน Publish รายงาน',
      body: 'ตรวจสอบ Relationship 1:*, จัด Format ตัวเลข/วันที่, ทดสอบ Slicer + Dynamic Title และมั่นใจว่าข้อมูลสะอาดก่อนเผยแพร่',
    },
  ],
};
