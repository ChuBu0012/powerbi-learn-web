import type { WeekModule } from '../../types/course';

export const week05: WeekModule = {
  id: '05',
  number: 5,
  status: 'active',
  track: 'visualization',
  date: '3 Sep 2025',
  title: 'Build Report (3): Hands-on Practice Activities 2–4',
  subtitle: 'Workshop ชุดข้อมูล Olympic Athletes และสถิติอุบัติเหตุประเทศไทย (2011–2021)',
  summary:
    'ลงมือสร้าง Dashboard ครบวงจรจาก 2 ชุดข้อมูลจริง ฝึก Bookmark (Selected Visuals), Drillthrough, Scatter/Play Axis, Sync Slicer, Filled Map, Conditional Gauge และ Forecasting Line Chart',
  interactiveViz: 'edit-interaction',
  keyTakeaways: [
    'Bookmark แบบ Selected visuals ช่วยบันทึกสถานะเฉพาะกราฟที่เลือกโดยไม่กระทบกราฟอื่นบนหน้า',
    'KPI ที่ค่าน้อยคือดี (เช่น จำนวนผู้เสียชีวิต) ต้องตั้ง Direction เป็น "Low is good" / "Decreasing is positive"',
    'Line Chart สามารถเพิ่ม Analytics Pane: Trend line, Min/Max line และ Forecasting ได้โดยตรง',
  ],
  sections: [
    {
      id: 'w05-olympic',
      title: 'Practice 2 & 3: Olympic Athletes Dashboard',
      badge: 'WORKSHOP',
      body: 'ใช้ชุดข้อมูล Olympic Athletes.xlsx ฝึกสร้าง Line and stacked column chart, Filter Gold > 100, Bookmark 3 ช่วงปี (2005–2010, 2010–end, All), Drillthrough รายประเทศ, Bubble/Scatter พร้อม Play Axis, Waterfall, Ribbon และ 2 Tooltip Pages (Country & Athlete)',
    },
    {
      id: 'w05-accident',
      title: 'Practice 4: Thailand Road Safety (2011–2021)',
      badge: 'WORKSHOP',
      body: 'ใช้ accidentaldata-54-63.xlsx สร้าง Horizontal Year Slicer, Gauge 0–15,000 (Target 7,000) เปลี่ยนสีตามเงื่อนไข (<4,999 เหลือง / 5,000–6,999 เขียว / >7,000 แดง), Filled Map สีเดียวกับ Gauge, KPI แบบ Low is good และ Line Chart ที่มี Trend + Forecasting พร้อม Drillthrough จากแผนที่',
      callout:
        'เทคนิคสำคัญ: เมื่อทำ Drillthrough จากแผนที่จังหวัด Power BI จะสร้างปุ่ม Back ให้อัตโนมัติ ควรจัดวางไม่ให้ทับกราฟอื่น',
    },
  ],
  formulas: [
    {
      id: 'w05-analytics-pane',
      weekId: '05',
      name: 'Analytics Pane: Trend, Min/Max & Forecast',
      tool: 'Power BI UI',
      category: 'Analytics',
      dataset: 'accidentaldata-54-63.xlsx',
      syntax: 'Line Chart → Add further analyses to your visual → Trend line / Min / Max / Forecast',
      example: 'แสดงจำนวนผู้เสียชีวิตรายปีพร้อมเส้นแนวโน้มและพยากรณ์ล่วงหน้า',
      explanation: 'เพิ่มเส้นวิเคราะห์เชิงสถิติและการพยากรณ์ (Forecasting) บน Line Chart โดยไม่ต้องเขียนสูตรเอง',
      steps: [
        'สร้าง Line Chart ที่มีแกน X เป็นปี (Continuous)',
        'เปิดไอคอนแว่นขยาย (Add further analyses to your visual)',
        'เปิด Trend line, Min line, Max line และ Forecast',
      ],
    },
  ],
  exercises: [
    {
      id: 'w05-pa2',
      title: 'Practice Activity 2: Olympic Medals & Bookmarks',
      dataset: 'Olympic Athletes.xlsx',
      goal: 'สร้างตารางและกราฟเหรียญรางวัล กรอง Gold > 100 สร้าง 3 Bookmarks (Selected visuals) และหน้า Drillthrough รายประเทศ',
    },
    {
      id: 'w05-pa3',
      title: 'Practice Activity 3: Bubble, Waterfall, Ribbon & 2 Tooltips',
      dataset: 'Olympic Athletes.xlsx',
      goal: 'ต่อยอดจาก Activity 2 ด้วย Scatter/Bubble (Play Axis), Waterfall, Sync Slicer, Ribbon Chart และ Tooltip Page 2 หน้า',
    },
    {
      id: 'w05-pa4',
      title: 'Practice Activity 4: Thailand Road Safety Dashboard',
      dataset: 'accidentaldata-54-63.xlsx',
      goal: 'สร้าง Conditional Gauge + Filled Map + KPI (Low is good) + Multi-row Card + Drillthrough ไปยัง Bar และ Forecast Line Chart',
    },
  ],
  quizzes: [
    {
      id: 'w05-q1',
      weekId: '05',
      question: 'ใน Practice Activity 4 ตัวชี้วัดจำนวนผู้เสียชีวิต (Dead_Year) ควรตั้งค่าทิศทางสีของ KPI อย่างไร?',
      options: [
        'Low is good (Decreasing is positive)',
        'High is good (Increasing is positive)',
        'ไม่ต้องตั้ง Target',
      ],
      correctIndex: 0,
      explanation: 'จำนวนผู้เสียชีวิตยิ่งลดลงยิ่งดี จึงต้องตั้งเป็น Low is good เพื่อให้สีเขียวแสดงถึงความปลอดภัยที่ดีขึ้น',
    },
  ],
  flashcards: [
    {
      id: 'w05-fc1',
      weekId: '05',
      front: 'ข้อควรระวังเมื่อสร้าง Bookmark เฉพาะ Slicer 1 ตัวคืออะไร?',
      back: 'เลือก Slicer ที่ต้องการก่อน แล้วตั้งค่า Bookmark เป็น "Selected visuals" เพื่อไม่ให้ไปรีเซ็ตกราฟอื่นในหน้า',
      tag: 'Bookmark',
    },
  ],
  slides: [
    {
      badge: 'PRACTICE 2–3',
      title: 'Olympic Athletes: Bookmark & Drillthrough',
      body: 'ฝึกใช้ Selected-visual Bookmark สำหรับช่วงปี, Sync Slicer ข้ามหน้า, Bubble Play Axis และสร้าง Tooltip Page แยกตาม Country/Athlete',
    },
    {
      badge: 'PRACTICE 4',
      title: 'Thailand Road Safety: Conditional Gauge + Map',
      body: 'เชื่อมสีของ Filled Map ให้ตรงกับเงื่อนไข Gauge (<5k เหลือง, 5k–7k เขียว, >7k แดง) พร้อม Drillthrough ไปยังกราฟ Forecasting',
    },
  ],
};
