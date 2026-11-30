const fs = require('fs');
const path = require('path');

const file01 = path.join(__dirname, '../public/assets/aistudio/01________________f93f4c55.csv');
const file02 = path.join(__dirname, '../public/assets/aistudio/02_______________________97ba4560.csv');
const file03 = path.join(__dirname, '../public/assets/aistudio/03______________________bc9b6840.csv');

function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i+1] === '"') {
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

function cleanNumber(val) {
  if (!val) return 0;
  const cleaned = val.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned) || 0;
}

function getUnitCategory(no, name) {
  if (no >= 1 && no <= 12) return 'วิทยาเขต';
  if (no >= 13 && no <= 40) return 'วิทยาลัยสงฆ์';
  if (no >= 41 && no <= 44) return 'หน่วยวิทยบริการ';
  if (no >= 45 && no <= 49) return 'ส่วนงานรัฐวิสาหกิจและกองทุน';
  if (no >= 50 && no <= 55) return 'คณะและบัณฑิตวิทยาลัย';
  return 'วิทยาลัยพระธรรมฑูตและส่วนกลาง';
}

// 1. Parse File 01
const lines01 = fs.readFileSync(file01, 'utf8').split(/\r?\n/).filter(Boolean);
const sodResults = [];
let currentNo01 = 0;
let currentMain01 = '';

for (let i = 4; i < lines01.length; i++) {
  const cols = parseCSVLine(lines01[i]);
  const noStr = cols[0];
  const nameStr = cols[1];
  if (!nameStr || nameStr.startsWith('รวม') || nameStr.startsWith('ร้อยละ')) continue;

  let isSub = false;
  if (noStr && !isNaN(parseInt(noStr))) {
    currentNo01 = parseInt(noStr);
    currentMain01 = nameStr;
  } else {
    isSub = true;
  }

  const criteria = [];
  for (let c = 0; c < 10; c++) {
    const has = cols[2 + c * 2] === '1';
    criteria.push(has);
  }
  const passCount = criteria.filter(Boolean).length;
  const pctStr = cols[24];
  const percentage = pctStr ? cleanNumber(pctStr) : (passCount * 10);

  sodResults.push({
    id: `sod-${currentNo01}-${i}`,
    no: currentNo01,
    mainUnit: currentMain01,
    unitName: nameStr,
    isSubCurriculum: isSub,
    category: getUnitCategory(currentNo01, currentMain01),
    criteria,
    passCount,
    percentage: Number(percentage.toFixed(1))
  });
}

// 2. Parse File 02
const lines02 = fs.readFileSync(file02, 'utf8').split(/\r?\n/).filter(Boolean);
const workloadResults = [];
let currentNo02 = 0;
let currentMain02 = '';

const dimNames = ['งานการเงิน', 'งานบัญชี', 'งานพัสดุ', 'งานจัดซื้อจัดจ้าง', 'งานอื่นที่เกี่ยวข้อง'];

for (let i = 4; i < lines02.length; i++) {
  const cols = parseCSVLine(lines02[i]);
  const noStr = cols[0];
  const nameStr = cols[1];
  if (!nameStr || nameStr.startsWith('รวม') || nameStr.startsWith('ร้อยละ')) continue;

  let isSub = false;
  if (noStr && !isNaN(parseInt(noStr))) {
    currentNo02 = parseInt(noStr);
    currentMain02 = nameStr;
  } else {
    isSub = true;
  }

  const dimensions = [];
  for (let d = 0; d < 5; d++) {
    const base = 2 + d * 5;
    const staffCount = parseInt(cols[base]) || 0;
    const volume = cols[base + 1] || '';
    const isAdequate = cols[base + 2] === '1';
    const isInadequate = cols[base + 3] === '1';
    const issue = cols[base + 4] || '';
    dimensions.push({
      name: dimNames[d],
      staffCount,
      volume,
      isAdequate,
      isInadequate,
      issue
    });
  }

  const totalStaff = dimensions.reduce((acc, d) => acc + d.staffCount, 0);
  const adequateCount = dimensions.filter(d => d.isAdequate).length;
  const inadequateCount = dimensions.filter(d => d.isInadequate).length;
  const pctStr = cols[29];
  const percentage = pctStr ? cleanNumber(pctStr) : (adequateCount > 0 ? (adequateCount / 5 * 100) : 0);

  // Collect all issues across dimensions
  const issues = dimensions
    .filter(d => d.issue)
    .map(d => `${d.name}: ${d.issue}`);

  workloadResults.push({
    id: `workload-${currentNo02}-${i}`,
    no: currentNo02,
    mainUnit: currentMain02,
    unitName: nameStr,
    isSubCurriculum: isSub,
    category: getUnitCategory(currentNo02, currentMain02),
    dimensions,
    totalStaff,
    adequateCount,
    inadequateCount,
    percentage: Number(percentage.toFixed(1)),
    issues
  });
}

// 3. Parse File 03
const lines03 = fs.readFileSync(file03, 'utf8').split(/\r?\n/).filter(Boolean);
const skillResults = [];
let currentNo03 = 0;
let currentMain03 = '';

const skillNames = [
  'ได้รับการอบรมด้านการเงิน',
  'ได้รับการอบรมด้านบัญชี',
  'ได้รับการอบรมด้านพัสดุ',
  'ได้รับการอบรมระบบ MIS/ระบบที่เกี่ยวข้อง',
  'มีแผนพัฒนาความรู้รายบุคคล (IDP)',
  'มีการถ่ายทอดความรู้ภายในส่วนงาน (KM)'
];

for (let i = 4; i < lines03.length; i++) {
  const cols = parseCSVLine(lines03[i]);
  const noStr = cols[0];
  const nameStr = cols[1];
  if (!nameStr || nameStr.startsWith('รวม') || nameStr.startsWith('ร้อยละ')) continue;

  let isSub = false;
  if (noStr && !isNaN(parseInt(noStr))) {
    currentNo03 = parseInt(noStr);
    currentMain03 = nameStr;
  } else {
    isSub = true;
  }

  const skills = [];
  for (let s = 0; s < 6; s++) {
    const has = cols[2 + s * 2] === '1';
    skills.push(has);
  }
  const passCount = skills.filter(Boolean).length;
  const pctStr = cols[16];
  const percentage = pctStr ? cleanNumber(pctStr) : ((passCount / 6) * 100);

  skillResults.push({
    id: `skill-${currentNo03}-${i}`,
    no: currentNo03,
    mainUnit: currentMain03,
    unitName: nameStr,
    isSubCurriculum: isSub,
    category: getUnitCategory(currentNo03, currentMain03),
    skills,
    passCount,
    percentage: Number(percentage.toFixed(1))
  });
}

console.log('Results parsed:');
console.log('SoD items:', sodResults.length);
console.log('Workload items:', workloadResults.length);
console.log('Skill items:', skillResults.length);

// Print issues found in Workload
const unitsWithIssues = workloadResults.filter(r => r.issues.length > 0);
console.log(`Units with explicit issues/limitations: ${unitsWithIssues.length}`);
unitsWithIssues.slice(0, 5).forEach(u => {
  console.log(`- ${u.mainUnit} (${u.unitName}):`, u.issues.join(' | '));
});
