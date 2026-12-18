import type { WeekModule } from '../../types/course';

export const week04: WeekModule = {
  id: '04',
  number: 4,
  status: 'active',
  track: 'visualization',
  date: '27 Aug 2025',
  title: 'Build Report (2): KPI, Gauge, Maps & Advanced Charts',
  subtitle: 'Gauge, KPI, Slicer/Card (New), Matrix, Ribbon, Waterfall, Funnel, Treemap และ Insert Menu',
  summary:
    'ขยายคลัง Visual ขั้นสูงสำหรับ Dashboard มืออาชีพ ตั้งแต่ Gauge/KPI ที่มี Target, Slicer & Card เวอร์ชันใหม่, Map (Security setting), Small Multiples ไปจนถึง Ribbon, Waterfall และ Funnel',
  interactiveViz: 'edit-interaction',
  keyTakeaways: [
    'Gauge จะตั้งค่าเริ่มต้นที่ครึ่งหนึ่งของ Max เสมอ จึงต้องกำหนด Min/Max ที่ Format visual → Gauge axis',
    'KPI ต้องใส่ครบ 3 ช่อง: Value (ค่าปัจจุบัน), Trend axis (ค่าต่อเนื่องเช่นเวลา), Target (เป้าหมาย)',
    'Map ต้องเปิดสิทธิ์ที่ File → Options and settings → Security → Map and filled map ก่อนใช้งาน',
  ],
  sections: [
    {
      id: 'w04-kpi',
      title: 'Gauge, KPI, Slicer (New) & Card (New)',
      badge: 'VISUALS',
      body: 'เลือกใช้ Visual แสดงตัวเลขสำคัญให้เหมาะกับบริบท โดยเฉพาะ Card (New) ที่แสดงได้หลายค่าในกรอบเดียวและตกแต่ง state ตอน hover ได้',
      bullets: [
        'Gauge: กำหนด Min/Max ใน Gauge axis ไม่ใช่ลากค่าคงที่ลง Build visual โดยไม่เข้าใจการเทียบ',
        'KPI: Value + Trend axis + Target (ปรับสีทิศทางดี/แย่ได้ที่ Trend axis)',
        'Filter Pane: เลือกขอบเขตการกรองได้ 3 ระดับ (Visual, Page, All pages)',
      ],
    },
    {
      id: 'w04-charts',
      title: 'Ribbon, Waterfall, Funnel, Treemap & Small Multiples',
      badge: 'CHARTS',
      body: 'เลือกชนิดกราฟให้ตรงกับเรื่องที่ต้องการเล่า เช่น Waterfall สำหรับผลรวมสะสม (Cumulative), Ribbon สำหรับดูอันดับที่เปลี่ยนตามเวลา และ Funnel สำหรับลำดับขั้นตอนหรือสัดส่วนเทียบ 100%',
      menuPath: 'Insert → Text box / Buttons / Shapes / Images → Action (Bookmark / Back)',
    },
  ],
  formulas: [
    {
      id: 'w04-map-sec',
      weekId: '04',
      name: 'Enable Map Visual & Small Multiples',
      tool: 'Power BI UI',
      category: 'Visualization',
      dataset: 'สรุปบทเรียนDVBSc_1_2025Report.pdf',
      syntax: 'File → Options and settings → Options → Security → Map and filled map visuals',
      example: 'เปิดสิทธิ์ Map แล้วใช้ Small Multiples แยกกราฟย่อยตาม Region/Category',
      explanation: 'เปิดใช้งาน Map Visual ใน Power BI Desktop และใช้ Small Multiples เปรียบเทียบหลายกลุ่มพร้อมกัน',
      steps: [
        'ไปที่ File → Options and settings → Options → Security',
        'ติ๊กอนุญาต Use Map and Filled Map visuals แล้วกด OK',
        'ลากฟิลด์ที่ต้องการแยกมุมมองไปวางในช่อง Small multiples ของกราฟ',
      ],
    },
  ],
  exercises: [
    {
      id: 'w04-ex',
      title: 'ออกแบบ Dashboard รวม Gauge, KPI และ Button Navigation',
      dataset: '02 Financial Sample 4 Student.xlsx',
      goal: 'สร้างหน้า Dashboard ที่มี Card (New), Gauge กำหนด Target, และปุ่ม Button ที่ผูก Action ไปยัง Bookmark',
    },
  ],
  quizzes: [
    {
      id: 'w04-q1',
      weekId: '04',
      question: 'หากสร้างกราฟ Map ใน Power BI Desktop ไม่ขึ้น ต้องไปเปิดการตั้งค่าที่ใด?',
      options: [
        'File → Options and settings → Security → Map and filled map',
        'View → Sync Slicers',
        'Home → Transform data',
      ],
      correctIndex: 0,
      explanation: 'Power BI Desktop ปิดการใช้งาน Map visual ไว้เป็นค่าเริ่มต้นด้านความปลอดภัย ต้องเปิดในเมนู Security ก่อน',
    },
    {
      id: 'w04-q2',
      weekId: '04',
      question: 'กราฟใดเหมาะที่สุดสำหรับการดูการเปลี่ยนแปลงอันดับ (Rank) ในแต่ละช่วงเวลาอย่างชัดเจน?',
      options: ['Ribbon Chart', 'Pie Chart', 'Gauge', 'Card'],
      correctIndex: 0,
      explanation: 'Ribbon Chart แสดงลำดับความสำคัญของแต่ละกลุ่มที่สลับขึ้น-ลงในแต่ละช่วงเวลาได้ชัดเจนที่สุด',
    },
  ],
  flashcards: [
    {
      id: 'w04-fc1',
      weekId: '04',
      front: 'KPI Visual ต้องใช้ Field อะไรบ้าง 3 ช่อง?',
      back: '1) Value (ค่าที่ต้องการรู้), 2) Trend axis (ค่าต่อเนื่อง เช่น ปี/เดือน), 3) Target (ค่าเป้าหมาย)',
      tag: 'KPI',
    },
    {
      id: 'w04-fc2',
      weekId: '04',
      front: 'Waterfall Chart vs Funnel Chart ต่างกันอย่างไร?',
      back: 'Waterfall แสดงการเพิ่ม/ลดแบบสะสม (Cumulative); Funnel แสดงข้อมูลที่เป็นลำดับขั้น (Sequential) หรือสัดส่วนเทียบ 100%',
      tag: 'Charts',
    },
  ],
  slides: [
    {
      badge: 'KPI & GAUGE',
      title: 'Gauge ต้องตั้ง Min/Max เอง',
      body: 'ค่าเริ่มต้นของ Gauge จะแสดงเป็นครึ่งหนึ่งของช่วงเสมอ ควรตั้ง Min/Max ใน Format visual → Gauge axis และใส่ Target ให้ชัดเจน',
    },
    {
      badge: 'CHARTS',
      title: 'เลือกกราฟให้ตรงคำถาม',
      body: 'Ribbon = ดูอันดับเปลี่ยนตามเวลา · Waterfall = ผลรวมสะสม · Funnel = ขั้นตอน Sequential · Small Multiples = เทียบหลายกลุ่มในสเกลเดียว',
    },
  ],
};
