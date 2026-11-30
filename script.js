const PROJECTS = [
 {
  "field": "ai",
  "repo": "VisionAid",
  "title": "VisionAid - Smart Navigation for the Visually Impaired",
  "desc": "Final-year project. Wearable system running YOLO object detection through ONNX and OpenCV on a Raspberry Pi 4B, with spoken alerts and a Flask dashboard.",
  "tags": [
   "Python",
   "YOLO",
   "OpenCV",
   "ONNX",
   "Raspberry Pi"
  ],
  "featured": true
 },
 {
  "field": "ai",
  "repo": "Road-Damage-Detection-YOLO",
  "title": "RoadScan - Pothole Segmentation & Severity",
  "desc": "YOLO11n-seg fine-tuned on 62 images in three controlled experiments: augmentation raised mask mAP50 from 0.61 to 0.81. Severity scoring, video/CSV reports, ONNX export, Jetson and Raspberry Pi deployment.",
  "tags": [
   "PyTorch",
   "YOLO11",
   "ONNX",
   "OpenCV",
   "Edge AI"
  ],
  "featured": true
 },
 {
  "field": "ai",
  "repo": "DocMind-RAG-Assistant",
  "title": "DocMind - RAG Document Assistant",
  "desc": "Ask questions about PDFs and get answers with page citations. Hybrid retrieval, grounded LLM answers with an offline fallback, FastAPI + PostgreSQL + React/TypeScript, Docker and CI.",
  "tags": [
   "LLM",
   "RAG",
   "FastAPI",
   "React",
   "PostgreSQL"
  ],
  "featured": true
 },
 {
  "field": "hardware",
  "repo": "RISCV-RV32I-Pipelined-CPU",
  "title": "RISC-V RV32I 5-Stage Pipelined CPU",
  "desc": "SystemVerilog CPU with full forwarding, load-use stalls and branch flushing. Passes 40/40 official riscv-tests, runs C programs (CPI 1.06-1.45), Verilator-clean, 1,049 LUTs on Xilinx 7-series (Yosys).",
  "tags": [
   "SystemVerilog",
   "RISC-V",
   "Verilator",
   "Yosys",
   "Computer Architecture"
  ],
  "featured": true
 },
 {
  "field": "hardware",
  "repo": "Digital-Design-Verification",
  "title": "Verification of FIFO, UART & APB IP",
  "desc": "cocotb testbenches with reference models and scoreboards, 100% functional coverage, 13 SystemVerilog assertions, and bug injection proving the tests catch 3/3 real bugs.",
  "tags": [
   "cocotb",
   "SVA",
   "SystemVerilog",
   "Functional Coverage"
  ],
  "featured": true
 },
 {
  "field": "embedded",
  "repo": "STM32-FreeRTOS-Sensor-Node",
  "title": "STM32 FreeRTOS Sensor Node",
  "desc": "STM32F407 + FreeRTOS: register-level I2C/UART drivers, Si7021 sensor with CRC, alarms with hysteresis, CLI and binary telemetry. 272 host unit checks and a full Renode board simulation in CI.",
  "tags": [
   "STM32",
   "FreeRTOS",
   "Embedded C",
   "I2C",
   "Renode"
  ],
  "featured": true
 },
 {
  "field": "embedded",
  "repo": "ESP32-IoT-Monitoring",
  "title": "ESP32 IoT Monitoring",
  "desc": "ESP32 + Si7021 over MQTT (Last Will, back-off, watchdog), FastAPI server with alert rules and offline detection, live WebSocket dashboard, simulator and Docker Compose.",
  "tags": [
   "ESP32",
   "MQTT",
   "FastAPI",
   "WebSocket",
   "PlatformIO"
  ],
  "featured": true
 },
 {
  "field": "software",
  "repo": "AI-Job-Search-Copilot",
  "title": "AI Job-Search Copilot",
  "desc": "Collects jobs from public sources, filters and ranks them by CV match, and writes truthful cover letters with free LLMs; a truth check rejects any skill not in the profile. Standard library only.",
  "tags": [
   "Python",
   "LLM",
   "Automation",
   "ATS"
  ],
  "featured": true
 },
 {
  "field": "ai",
  "repo": "it-job-market-insights",
  "title": "IT Job Market Insights",
  "desc": "Data analysis of 2,081 IT job postings from 411 companies: most requested skills, junior vs senior share and remote vs local hiring, with a reproducible pandas pipeline and charts.",
  "tags": [
   "Python",
   "Pandas",
   "Matplotlib"
  ],
  "featured": false
 },
 {
  "field": "ai",
  "repo": "AI-Medical-Image-Segmentation",
  "title": "Medical Image Segmentation",
  "desc": "CNN pipeline for region-of-interest segmentation with data augmentation, evaluated using Dice and IoU.",
  "tags": [
   "Python",
   "OpenCV",
   "CNN"
  ],
  "featured": false
 },
 {
  "field": "ai",
  "repo": "Customer-Churn-Risk-Predictive-Engine",
  "title": "Churn & Default Risk Engine",
  "desc": "Classification models with class-imbalance handling, feature selection and ROC-AUC tuning.",
  "tags": [
   "Scikit-Learn",
   "Pandas",
   "Python"
  ],
  "featured": false
 },
 {
  "field": "ai",
  "repo": "Traffic-Pedestrian-Vehicle-Counter",
  "title": "Traffic & Pedestrian Counter",
  "desc": "Real-time tracking and counting from camera feeds.",
  "tags": [
   "Python",
   "OpenCV"
  ],
  "featured": false
 },
 {
  "field": "embedded",
  "repo": "Embedded-Labs",
  "title": "PIC18 & Microcontroller Labs",
  "desc": "IR attendance counter with interrupts and EEPROM, UART signal unit, and sensor alert circuits; Embedded C on PIC18F4550, Proteus, logic simulations in CI.",
  "tags": [
   "Embedded C",
   "PIC18",
   "Proteus",
   "UART"
  ],
  "featured": false
 },
 {
  "field": "software",
  "repo": "inventory-api",
  "title": "Inventory Management REST API",
  "desc": "FastAPI backend with JWT auth and admin/staff roles, stock movements with an audit trail, low-stock alerts and reports. SQLAlchemy 2.0, pytest, Docker and GitHub Actions CI.",
  "tags": [
   "FastAPI",
   "SQLAlchemy",
   "JWT",
   "Docker",
   "CI/CD"
  ],
  "featured": false
 },
 {
  "field": "software",
  "repo": "ats-resume-matcher",
  "title": "ATS Resume Matcher",
  "desc": "Flask web app and REST API that scores a resume PDF against a job description like an applicant tracking system, listing matched and missing skills. Tested, Dockerized, CI.",
  "tags": [
   "Flask",
   "REST API",
   "pytest",
   "Docker"
  ],
  "featured": false
 },
 {
  "field": "software",
  "repo": "Flask-REST-API-Testing",
  "title": "REST API Quality Validation",
  "desc": "Validation of response codes, payloads, latency and concurrent-client edge cases.",
  "tags": [
   "Flask",
   "REST",
   "Testing"
  ],
  "featured": false
 },
 {
  "field": "software",
  "repo": "Python-Data-QA-Pipeline",
  "title": "Data Validation & QA Pipeline",
  "desc": "Audits for missing values, outliers, duplicates and model regressions.",
  "tags": [
   "Pandas",
   "NumPy",
   "QA"
  ],
  "featured": false
 },
 {
  "field": "software",
  "repo": "BCE-Projects",
  "title": "Coursework: ML & Rent-a-Car Platform",
  "desc": "Python machine learning exercises and a PHP/MySQL vehicle rental system.",
  "tags": [
   "PHP",
   "MySQL",
   "Python"
  ],
  "featured": false
 },
 {
  "field": "devops",
  "repo": "cloudnative-3tier-platform",
  "title": "3-Tier Containerized Platform",
  "desc": "NGINX reverse proxy, Node.js API and PostgreSQL orchestrated with Docker Compose, with a GitHub Actions pipeline.",
  "tags": [
   "Docker",
   "NGINX",
   "Node.js",
   "PostgreSQL",
   "CI/CD"
  ],
  "featured": false
 },
 {
  "field": "devops",
  "repo": "devops-lab",
  "title": "Docker CI/CD Lab",
  "desc": "Dockerized NGINX page with automated shell tests and a GitHub Actions workflow.",
  "tags": [
   "Docker",
   "GitHub Actions",
   "Shell"
  ],
  "featured": false
 },
 {
  "field": "devops",
  "repo": "linux-server-monitor",
  "title": "Linux Server Health Monitor",
  "desc": "Bash script reporting connectivity, memory and disk usage.",
  "tags": [
   "Bash",
   "Linux"
  ],
  "featured": false
 },
 {
  "field": "network",
  "repo": "TCP-IP-Client-Server",
  "title": "TCP/IP Client-Server System",
  "desc": "Multithreaded socket application with custom framing and checksum verification.",
  "tags": [
   "Python",
   "Sockets",
   "TCP/IP"
  ],
  "featured": false
 },
 {
  "field": "network",
  "repo": "Realtime-Video-Sensor-Dashboard",
  "title": "Video & Sensor Dashboard",
  "desc": "Live camera video and sensor telemetry streamed to the browser.",
  "tags": [
   "Flask",
   "IoT",
   "HTTP"
  ],
  "featured": false
 }
];
const FIELDS = {"ai": {"label": "AI / ML / Vision", "color": "#8b5cf6"}, "hardware": {"label": "RTL / DV", "color": "#ef4444"}, "embedded": {"label": "Embedded / IoT", "color": "#f59e0b"}, "software": {"label": "Software / QA", "color": "#ec4899"}, "devops": {"label": "DevOps", "color": "#0ea5e9"}, "network": {"label": "Networking", "color": "#10b981"}};
const GH = 'https://github.com/abdullah-bin-masaud';
const ICON = `<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 012-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`;
const grid = document.getElementById('grid');
function render(filter) {
  grid.innerHTML = PROJECTS.filter(p => filter === 'all' || p.field === filter).map((p, i) => `
    <article class="card" style="--c:${FIELDS[p.field].color};animation-delay:${i * 45}ms">
      ${p.featured ? '<span class="badge">Featured</span>' : ''}
      <small>${FIELDS[p.field].label}</small><h3>${p.title}</h3><p>${p.desc}</p>
      <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <a class="go" href="${GH}/${p.repo}" target="_blank" rel="noopener">${ICON} View on GitHub</a>
    </article>`).join('');
}
document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
  document.querySelector('.filters .on').classList.remove('on'); b.classList.add('on'); render(b.dataset.f);
}));
render('all');

// typing effect
const words = ['Computer Engineer', 'AI & Computer Vision', 'DevOps & Cloud', 'Embedded Systems', 'Networking & IoT'];
const el = document.getElementById('typed'); let w = 0, c = 0, del = false;
(function type() {
  const word = words[w]; el.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1500); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1; setTimeout(type, del ? 35 : 75);
})();

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')), {threshold: .08});
document.querySelectorAll('.reveal').forEach(s => io.observe(s));

// network background
const cv = document.getElementById('net'), x = cv.getContext('2d'); let pts = [];
function size() {
  cv.width = innerWidth; cv.height = innerHeight;
  pts = Array.from({length: Math.min(90, innerWidth / 16 | 0)}, () => ({x: Math.random() * cv.width, y: Math.random() * cv.height,
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35}));
}
function draw() {
  x.clearRect(0, 0, cv.width, cv.height);
  pts.forEach((a, i) => {
    a.x += a.vx; a.y += a.vy;
    if (a.x < 0 || a.x > cv.width) a.vx *= -1;
    if (a.y < 0 || a.y > cv.height) a.vy *= -1;
    x.fillStyle = '#38e1ff66'; x.fillRect(a.x, a.y, 2, 2);
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { x.strokeStyle = `rgba(56,225,255,${.13 * (1 - d / 130)})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
    }
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(draw);
}
addEventListener('resize', size); size(); draw();
