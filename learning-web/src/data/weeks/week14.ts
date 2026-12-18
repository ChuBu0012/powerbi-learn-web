import type { WeekModule } from '../../types/course';

export const week14: WeekModule = {
  id: '14',
  number: 14,
  status: 'active',
  track: 'dax',
  date: '12 Nov 2025',
  title: 'DAX (2): NOT, Iterators (SUMX/COUNTX), FILTER & CALCULATE',
  subtitle: 'De Morgan Law (NOT), ตระกูล X-Functions, Table Filter และหัวใจของ DAX อย่าง CALCULATE()',
  summary:
    'เจาะลึกการกลับเงื่อนไขด้วย NOT(), ฟังก์ชันวนลูปทีละแถว (SUMX, COUNTX), การกรองตารางด้วย FILTER(), การเปลี่ยน Filter Context ด้วย CALCULATE() และแบบฝึกหัด Logical DAX 7 สถานการณ์บนโมเดลที่ยังไม่เชื่อมบางตาราง',
  interactiveViz: 'star-schema',
  keyTakeaways: [
    'SUMX(<table>, <expression>) เป็น Iterator Function ที่วนคำนวณทีละแถวแล้วค่อยรวมผลลัพธ์',
    'COUNT นับเฉพาะตัวเลข, COUNTA นับทุกค่าที่ไม่ว่าง, COUNTROWS นับจำนวนแถวในตาราง, COUNTX นับผลลัพธ์ของ expression ที่ไม่ว่าง',
    'CALCULATE(<expression>, <filter1>, ...) เปลี่ยน Filter Context ก่อนคำนวณ — เป็นฟังก์ชันที่ทรงพลังที่สุดใน DAX',
  ],
  sections: [
    {
      id: 'w14-not',
      title: 'NOT() และกฎของ De Morgan',
      badge: 'LOGICAL',
      body: 'ใช้กลับค่าตรรกะ TRUE ↔ FALSE เช่น ค้นหาสินค้าที่ไม่ผ่านเกณฑ์ Good/Excellent เพื่อติดป้าย "Needs Review"',
      callout: 'จำให้แม่น: NOT(AND(A, B)) = (NOT A) OR (NOT B) และ NOT(OR(A, B)) = (NOT A) AND (NOT B)',
    },
    {
      id: 'w14-iterators',
      title: 'Iterators (SUMX, COUNTX) & FILTER()',
      badge: 'ITERATORS',
      body: 'เมื่อสูตรต้องคูณ/ลบกันระดับแถวก่อนแล้วค่อยรวม (เช่น SalesAmount - Quantity * UnitPrice * 0.70) ต้องใช้ SUMX() และสามารถส่ง FILTER() เป็นตารางต้นทางได้',
    },
    {
      id: 'w14-calculate',
      title: 'CALCULATE() — การเปลี่ยน Filter Context',
      badge: 'CONTEXT',
      body: 'CALCULATE จะปรับเปลี่ยนบริบทการกรองก่อนประเมิน expression เช่น คำนวณกำไรเฉพาะ Store-01 หรือเฉพาะลูกค้ากลุ่มเป้าหมาย',
    },
  ],
  formulas: [
    {
      id: 'w14-sumx',
      weekId: '14',
      name: 'SUMX() + FILTER()',
      tool: 'DAX',
      category: 'Iterator',
      dataset: 'Model_Practice_Logical_DAX.xlsx',
      syntax: 'SUMX(<table>, <expression>)',
      example: 'Filter Customer1021 = SUMX(FILTER(FactSales, FactSales[CustomerKey] > 1020), FactSales[SalesAmount] - FactSales[Quantity] * FactSales[UnitPrice] * 0.70)',
      explanation: 'กรองเฉพาะลูกค้าที่ CustomerKey > 1020 แล้ววนคำนวณกำไรทีละแถวจากนั้นนำมารวมกัน',
      steps: [
        'FILTER() สร้างตารางย่อยเฉพาะแถวที่ผ่านเงื่อนไข',
        'SUMX() วนลูปคำนวณ expression ทีละแถวบนตารางย่อยนั้น',
        'รวมผลลัพธ์ทั้งหมดออกมาเป็นค่าเดียว',
      ],
    },
    {
      id: 'w14-countrows',
      weekId: '14',
      name: 'COUNTROWS(FILTER(...))',
      tool: 'DAX',
      category: 'Aggregation',
      dataset: 'Model_Practice_Logical_DAX.xlsx',
      syntax: 'COUNTROWS(FILTER(<table>, <condition>))',
      example: 'Count Quantity 10 = COUNTROWS(FILTER(FactSales, FactSales[Quantity] > 10))',
      explanation: 'นับจำนวนแถว (รายการขาย) ที่มียอดขายเกิน 10 ชิ้น',
      steps: [
        'ใช้ FILTER() กรองแถวที่ Quantity > 10',
        'ครอบด้วย COUNTROWS() เพื่อนับจำนวนแถวที่เหลือ',
      ],
    },
    {
      id: 'w14-calculate',
      weekId: '14',
      name: 'CALCULATE()',
      tool: 'DAX',
      category: 'Filter Context',
      dataset: 'Model_Practice_Logical_DAX.xlsx',
      syntax: 'CALCULATE(<expression>, <filter1>, <filter2>, ...)',
      example: 'Total Profit Calculate = CALCULATE(SUM(FactSales[Estimated Profit C]), FactSales[StoreName] = "Store-01")',
      explanation: 'เปลี่ยน Filter Context ให้กรองเฉพาะ Store-01 ก่อนคำนวณผลรวมกำไร',
      steps: [
        'ระบุ Measure หรือ Expression ที่ต้องการคำนวณเป็นพารามิเตอร์แรก',
        'ใส่เงื่อนไข Filter ที่ต้องการปรับบริบทเป็นพารามิเตอร์ถัดไป',
      ],
    },
  ],
  exercises: [
    {
      id: 'w14-inclass',
      title: 'InClass DAX-1 Practice (7 Scenarios on Partial Star Schema)',
      dataset: 'Model_Practice_Logical_DAX.xlsx (InClassDAXExercise.docx)',
      goal: 'เชื่อมเฉพาะ Date และ Customer ในช่วงแรก (ยังไม่เชื่อม Product/Store) แล้วเขียน Measure สำหรับ: 1) High > 100k, 2) Check Price (Avg UnitPrice = 0), 3) ซ่อนยอด <= 50k ด้วย BLANK(), 4) ตรวจ Missing ด้วย ISBLANK(), 5) Risk Tag (AND), 6) No Sales (OR), 7) กลับเงื่อนไขด้วย NOT()',
    },
  ],
  quizzes: [
    {
      id: 'w14-q1',
      weekId: '14',
      question: 'ข้อใดอธิบายการทำงานของ SUMX(FactSales, FactSales[Quantity] * FactSales[UnitPrice]) ได้ถูกต้องที่สุด?',
      options: [
        'วนลูปคำนวณ Quantity * UnitPrice ทีละแถว แล้วนำผลลัพธ์ของทุกแถวมารวมกัน',
        'นำ SUM(Quantity) มาคูณกับ SUM(UnitPrice) โดยตรง',
        'นับจำนวนแถวทั้งหมดใน FactSales',
      ],
      correctIndex: 0,
      explanation: 'SUMX เป็น Iterator Function ที่คำนวณ expression ระดับแถวก่อน แล้วจึงค่อย sum ผลลัพธ์ทั้งหมด',
    },
    {
      id: 'w14-q2',
      weekId: '14',
      question: 'หากต้องการนับจำนวนแถวทั้งหมดในตารางที่ผ่านเงื่อนไข FILTER() ควรใช้ฟังก์ชันใด?',
      options: ['COUNTROWS()', 'COUNT()', 'SUMX()', 'SWITCH()'],
      correctIndex: 0,
      explanation: 'COUNTROWS(<table>) รับตารางจาก FILTER() เข้ามาและคืนจำนวนแถวทั้งหมดได้อย่างตรงไปตรงมา',
    },
  ],
  flashcards: [
    {
      id: 'w14-fc1',
      weekId: '14',
      front: 'COUNT vs COUNTA vs COUNTROWS ต่างกันอย่างไร?',
      back: 'COUNT นับเฉพาะตัวเลขที่ไม่ว่าง · COUNTA นับทุกค่าที่ไม่ว่าง (รวมข้อความ) · COUNTROWS นับจำนวนแถวทั้งหมดของตาราง',
      tag: 'Aggregation',
    },
    {
      id: 'w14-fc2',
      weekId: '14',
      front: 'CALCULATE() ทำหน้าที่หลักอะไรใน DAX?',
      back: 'เปลี่ยนแปลงบริบทการกรอง (Filter Context) ก่อนที่จะประเมิน <expression> ที่ระบุ',
      tag: 'CALCULATE',
    },
  ],
  slides: [
    {
      badge: 'ITERATOR',
      title: 'SUMX() — วนทีละแถวแล้วค่อยรวม',
      body: 'ใช้เมื่อต้องคำนวณสูตรระหว่างคอลัมน์ในแต่ละแถวก่อนรวมยอด (รองรับตารางที่กรองด้วย FILTER() ได้)',
      code: 'SUMX(FILTER(FactSales, FactSales[CustomerKey] > 1020), FactSales[SalesAmount] - FactSales[Quantity]*FactSales[UnitPrice]*0.70)',
    },
    {
      badge: 'FILTER CONTEXT',
      title: 'CALCULATE() — หัวใจของ DAX',
      body: 'เปลี่ยน Filter Context ก่อนคำนวณ Measure เพื่อให้สร้างยอดขายเฉพาะสาขา เฉพาะกลุ่ม หรือเทียบข้ามช่วงเวลาได้',
      code: 'CALCULATE(SUM(FactSales[Estimated Profit C]), FactSales[StoreName] = "Store-01")',
    },
  ],
};
