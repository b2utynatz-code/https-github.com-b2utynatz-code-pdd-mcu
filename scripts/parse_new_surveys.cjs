const fs = require('fs');
const path = require('path');

const file01 = path.join(__dirname, '../public/assets/aistudio/01________________f93f4c55.csv');
const file02 = path.join(__dirname, '../public/assets/aistudio/02_______________________97ba4560.csv');
const file03 = path.join(__dirname, '../public/assets/aistudio/03______________________bc9b6840.csv');

function parseCSVLine(text) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (inQuotes && text[i+1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += char;
    }
  }
  result.push(cur.trim());
  return result;
}

// Analyze File 01
const lines01 = fs.readFileSync(file01, 'utf8').split(/\r?\n/).filter(Boolean);
const rows01 = [];
for (let i = 4; i < lines01.length; i++) {
  const cols = parseCSVLine(lines01[i]);
  const no = cols[0];
  const unit = cols[1];
  if (!unit || unit === 'รวม' || unit === 'ร้อยละ') continue;
  
  // 10 items: each has 'มี' and 'ไม่มี'
  // cols: 0: ลำดับ, 1: ส่วนงาน
  // item 1: cols[2] (มี), cols[3] (ไม่มี)
  // item 2: cols[4] (มี), cols[5] (ไม่มี)
  // item 3: cols[6], cols[7]
  // item 4: cols[8], cols[9]
  // item 5: cols[10], cols[11]
  // item 6: cols[12], cols[13]
  // item 7: cols[14], cols[15]
  // item 8: cols[16], cols[17]
  // item 9: cols[18], cols[19]
  // item 10: cols[20], cols[21]
  // รวม มี: cols[22], รวม ไม่มี: cols[23], ร้อยละ: cols[24]
  const criteria = [];
  for (let c = 0; c < 10; c++) {
    const has = cols[2 + c * 2] === '1';
    criteria.push(has);
  }
  const passCount = criteria.filter(Boolean).length;
  const percentage = parseFloat(cols[24]) || (passCount * 10);
  rows01.push({ no: parseInt(no) || rows01.length + 1, unit, criteria, passCount, percentage });
}

console.log(`Parsed File 01: ${rows01.length} units`);
console.log('Sample unit from File 01:', rows01[0]);

// Analyze File 02
const lines02 = fs.readFileSync(file02, 'utf8').split(/\r?\n/).filter(Boolean);
const rows02 = [];
for (let i = 4; i < lines02.length; i++) {
  const cols = parseCSVLine(lines02[i]);
  const no = cols[0];
  const unit = cols[1];
  if (!unit || unit === 'รวม' || unit === 'ร้อยละ') continue;
  
  // 5 dimensions:
  // Each dimension has 5 cols:
  // [staffCount, workloadVolume, isAdequate, isInadequate, issues]
  // Dim 1 (Finance): cols[2..6]
  // Dim 2 (Accounting): cols[7..11]
  // Dim 3 (Supplies/Inventory): cols[12..16]
  // Dim 4 (Procurement): cols[17..21]
  // Dim 5 (Other): cols[22..26]
  // Total Adequate: cols[27], Total Inadequate: cols[28], Percentage Adequate: cols[29]
  const dims = [];
  const dimNames = ['งานการเงิน', 'งานบัญชี', 'งานพัสดุ', 'งานจัดซื้อจัดจ้าง', 'งานอื่นที่เกี่ยวข้อง'];
  for (let d = 0; d < 5; d++) {
    const base = 2 + d * 5;
    const staffCount = parseInt(cols[base]) || 0;
    const volume = cols[base + 1] || '';
    const isAdequate = cols[base + 2] === '1';
    const isInadequate = cols[base + 3] === '1';
    const issue = cols[base + 4] || '';
    dims.push({ name: dimNames[d], staffCount, volume, isAdequate, isInadequate, issue });
  }
  const adequateCount = dims.filter(d => d.isAdequate).length;
  const inadequateCount = dims.filter(d => d.isInadequate).length;
  const totalStaff = dims.reduce((acc, d) => acc + d.staffCount, 0);
  const percentage = parseFloat(cols[29]) || (adequateCount / 5 * 100);
  rows02.push({ no: parseInt(no) || rows02.length + 1, unit, dims, totalStaff, adequateCount, inadequateCount, percentage });
}
console.log(`Parsed File 02: ${rows02.length} units`);
console.log('Sample unit from File 02:', rows02[0]);

// Analyze File 03
const lines03 = fs.readFileSync(file03, 'utf8').split(/\r?\n/).filter(Boolean);
const rows03 = [];
for (let i = 4; i < lines03.length; i++) {
  const cols = parseCSVLine(lines03[i]);
  const no = cols[0];
  const unit = cols[1];
  if (!unit || unit === 'รวม' || unit === 'ร้อยละ') continue;

  // 6 dimensions:
  // 1: Finance Training: cols[2] (มี), cols[3] (ไม่มี)
  // 2: Accounting Training: cols[4] (มี), cols[5] (ไม่มี)
  // 3: Supplies Training: cols[6] (มี), cols[7] (ไม่มี)
  // 4: MIS Training: cols[8] (มี), cols[9] (ไม่มี)
  // 5: IDP Plan: cols[10] (มี), cols[11] (ไม่มี)
  // 6: Internal KM: cols[12] (มี), cols[13] (ไม่มี)
  // Total Have: cols[14], Total None: cols[15], Percentage: cols[16]
  const dims = [];
  const dimNames = [
    'ได้รับการอบรมด้านการเงิน',
    'ได้รับการอบรมด้านบัญชี',
    'ได้รับการอบรมด้านพัสดุ',
    'ได้รับการอบรมระบบ MIS/ระบบที่เกี่ยวข้อง',
    'มีแผนพัฒนาความรู้รายบุคคล (IDP)',
    'มีการถ่ายทอดความรู้ภายในส่วนงาน (KM)'
  ];
  for (let d = 0; d < 6; d++) {
    const has = cols[2 + d * 2] === '1';
    dims.push({ name: dimNames[d], has });
  }
  const passCount = dims.filter(d => d.has).length;
  const percentage = parseFloat(cols[16]) || ((passCount / 6) * 100);
  rows03.push({ no: parseInt(no) || rows03.length + 1, unit, dims, passCount, percentage: Number(percentage.toFixed(2)) });
}
console.log(`Parsed File 03: ${rows03.length} units`);
console.log('Sample unit from File 03:', rows03[0]);
