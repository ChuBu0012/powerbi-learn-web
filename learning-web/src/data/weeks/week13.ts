import type { WeekModule } from '../../types/course';

export const week13: WeekModule = {
  id: '13',
  number: 13,
  status: 'active',
  track: 'dax',
  date: '5 Nov 2025',
  title: 'DAX (1): Fundamentals, Column vs Measure & Basic Logical',
  subtitle: 'Implicit vs Explicit Measure, Calculated Column vs Measure, IF, AND/OR, BLANK, ISBLANK, SWITCH และ IFERROR',
  summary:
    'เริ่มต้นเขียนภาษา DAX เพื่อเปลี่ยน Power BI จาก Dashboard ธรรมดาให้เป็น Analytical Engine เข้าใจความต่างระหว่าง Calculated Column vs Measure และฝึกใช้ฟังก์ชันตรรกะพื้นฐาน',
  interactiveViz: 'star-schema',
  keyTakeaways: [
    'Calculated Column คำนวณตอนโหลด (Static, แถวต่อแถว, เก็บจริงในตาราง, ใช้ใน Slicer/Relationship ได้)',
    'Measure คำนวณแบบ Real-time ตาม Filter Context (Dynamic, ไม่เปลืองพื้นที่, เร็วกว่า, ใช้ใน Slicer ไม่ได้)',
    'BLANK() ใน Power BI เปรียบเหมือน NULL ไม่เท่ากับ 0 และไม่เท่ากับข้อความว่าง ("")',
  ],
  sections: [
    {
      id: 'w13-col-measure',
      title: 'Calculated Column vs Measure (Implicit & Explicit)',
      badge: 'CORE CONCEPT',
      body: 'Implicit Measure คือการลากฟิลด์ลง Visual แล้วให้ Power BI รวมค่าอัตโนมัติ ส่วน Explicit Measure คือสูตร DAX ที่เราออกแบบเองเพื่อนำกลับมาใช้ซ้ำได้ทั้งรายงาน',
      bullets: [
        'Basic Operators: +, -, *, /, ^ สำหรับตัวเลข และ & สำหรับเชื่อมข้อความ',
        'Basic Aggregations: SUM(), AVERAGE(), COUNT(), MAX(), MIN()',
        'เลือกใช้ Column เมื่อต้องเอาไปวางใน Slicer/Axis/Legend; ใช้ Measure สำหรับยอดรวม/อัตราส่วนที่เปลี่ยนตาม Filter',
      ],
    },
    {
      id: 'w13-logic',
      title: 'Logical Functions: IF, AND/OR, BLANK, ISBLANK, SWITCH, IFERROR',
      badge: 'LOGICAL DAX',
      body: 'ใช้สร้างเงื่อนไขจำแนกกลุ่มสินค้า ซ่อนค่าไม่สำคัญด้วย BLANK() และป้องกันข้อผิดพลาดจากการหารด้วยศูนย์ด้วย IFERROR() หรือ DIVIDE()',
      callout:
        'SWITCH(TRUE(), ...) อ่านง่ายกว่า Nested IF หลายชั้นมาก โดย DAX จะตรวจเงื่อนไขจากบนลงล่างและหยุดทันทีที่เจอเงื่อนไขที่เป็น TRUE ตัวแรก',
    },
  ],
  formulas: [
    {
      id: 'w13-if-and',
      weekId: '13',
      name: 'IF() & AND() / OR()',
      tool: 'DAX',
      category: 'Logical',
      dataset: 'PowerBI_Implicit_vs_Explicit_Demo.xlsx',
      syntax: 'IF(<logical_test>, <value_if_true>, <value_if_false>)',
      example: 'High Performance = IF(AND([Total Sales] > 100000, [Total Profit] > 10000), "High Performance", "Normal")',
      explanation: 'ตรวจสอบเงื่อนไขเดี่ยวหรือหลายเงื่อนไขร่วมกัน (สามารถใช้ && แทน AND และ || แทน OR ได้)',
      steps: [
        'สร้าง Base Measures เช่น [Total Sales] และ [Total Profit]',
        'เขียนเงื่อนไขใน AND() หรือ OR()',
        'ระบุค่าที่ต้องการคืนเมื่อเงื่อนไขเป็นจริงและเท็จ',
      ],
    },
    {
      id: 'w13-switch',
      weekId: '13',
      name: 'SWITCH(TRUE(), ...)',
      tool: 'DAX',
      category: 'Logical',
      dataset: 'PowerBI_Implicit_vs_Explicit_Demo.xlsx',
      syntax: 'SWITCH(TRUE(), <cond1>, <res1>, <cond2>, <res2>, <else>)',
      example: 'Sale Category = SWITCH(TRUE(), [Total Sales] > 200000, "Excellent", [Total Sales] > 100000, "Good", "Normal")',
      explanation: 'จัดกลุ่มข้อมูลหลายช่วงเงื่อนไขอย่างสะอาดตา เรียงเงื่อนไขจากช่วงบนลงล่างเสมอ',
      steps: [
        'ใส่ TRUE() เป็นพารามิเตอร์แรกของ SWITCH',
        'เรียงเงื่อนไขจากค่ามากที่สุดลงมาน้อยที่สุด',
        'ปิดท้ายด้วยค่า default (<else>)',
      ],
    },
    {
      id: 'w13-blank-iferror',
      weekId: '13',
      name: 'BLANK(), ISBLANK() & IFERROR()',
      tool: 'DAX',
      category: 'Error & Null Handling',
      dataset: 'PowerBI_Implicit_vs_Explicit_Demo.xlsx',
      syntax: 'IF(ISBLANK([Total Sales]), "No Data", [Total Sales])',
      example: 'Profit Margin = IF([Total Sales] = 0, BLANK(), [Total Profit] / [Total Sales])',
      explanation: 'คืนค่า BLANK() เพื่อซ่อนแถวที่ไม่ต้องการแสดงใน Visual และใช้ IFERROR() ดัก Error จากการคำนวณ',
      steps: [
        'ตรวจสอบตัวหารเป็น 0 หรือค่าว่างด้วย ISBLANK()',
        'คืน BLANK() เมื่ออยากให้ Visual ซ่อนแถวนั้นอัตโนมัติ',
      ],
    },
  ],
  exercises: [
    {
      id: 'w13-demo',
      title: 'Implicit vs Explicit Measure Demo',
      dataset: 'PowerBI_Implicit_vs_Explicit_Demo.xlsx',
      goal: 'เปรียบเทียบการลาก SalesAmount โดยตรงกับการสร้าง Explicit Measure แล้วต่อยอดด้วย IF, SWITCH และ IFERROR',
    },
  ],
  quizzes: [
    {
      id: 'w13-q1',
      weekId: '13',
      question: 'ข้อใดกล่าวถูกต้องเกี่ยวกับ Calculated Column กับ Measure?',
      options: [
        'Calculated Column คำนวณแถวต่อแถวและใช้ใน Slicer ได้ ส่วน Measure คำนวณแบบ real-time ตาม Filter Context และใช้ใน Slicer ไม่ได้',
        'Measure เก็บค่าจริงลงในตารางทำให้ไฟล์ใหญ่ขึ้น',
        'Calculated Column คำนวณใหม่ทุกครั้งที่ผู้ใช้คลิก Slicer',
      ],
      correctIndex: 0,
      explanation: 'Column เป็น Static (แถวต่อแถว, ใช้ใน Slicer/Relationship ได้) ส่วน Measure เป็น Dynamic ตามบริบทของ Visual',
    },
    {
      id: 'w13-q2',
      weekId: '13',
      question: 'การทำงานของ SWITCH(TRUE(), cond1, res1, cond2, res2, else) มีลำดับอย่างไร?',
      options: [
        'ตรวจเงื่อนไขจากบนลงล่าง และหยุดทันทีเมื่อเจอเงื่อนไขที่เป็น TRUE ตัวแรก',
        'ตรวจทุกเงื่อนไขแล้วนำผลลัพธ์มาต่อกัน',
        'ตรวจจากล่างขึ้นบนเสมอ',
      ],
      correctIndex: 0,
      explanation: 'SWITCH จะหยุดทันทีเมื่อเจอเงื่อนไขที่ตรงตัวแรก จึงต้องเรียงเงื่อนไขช่วงตัวเลขให้ถูกต้อง (เช่น >200000 ก่อน >100000)',
    },
  ],
  flashcards: [
    {
      id: 'w13-fc1',
      weekId: '13',
      front: 'BLANK() ใน DAX เหมือนกับ 0 หรือ "" หรือไม่?',
      back: 'ไม่เหมือน! BLANK() คือค่าว่างแบบ NULL ในฐานข้อมูล (ไม่ใช่ 0 และไม่ใช่ข้อความว่าง "") และ Visual จะซ่อนแถวที่เป็น BLANK อัตโนมัติ',
      tag: 'DAX Core',
    },
  ],
  slides: [
    {
      badge: 'DAX CORE',
      title: 'Column (Static) vs Measure (Dynamic)',
      body: 'Column คำนวณตอนโหลดข้อมูล เก็บจริงในตาราง ใช้ใน Slicer ได้ · Measure คำนวณตอนแสดงผลตาม Filter Context เร็วกว่าและใช้ซ้ำได้ทั้งรายงาน',
    },
    {
      badge: 'LOGICAL',
      title: 'ใช้ SWITCH(TRUE(), ...) แทน Nested IF',
      body: 'เขียนสั้น อ่านง่าย และตรวจจากบนลงล่าง หยุดเมื่อเจอเงื่อนไข TRUE ตัวแรก',
      code: 'SWITCH(TRUE(), [Total Sales] > 200000, "Excellent", [Total Sales] > 100000, "Good", "Normal")',
    },
  ],
};
