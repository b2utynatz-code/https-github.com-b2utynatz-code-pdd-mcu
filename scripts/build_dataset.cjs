const fs = require('fs');
const path = require('path');

const dir = 'public/assets/aistudio';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.csv'));

function parseFullCSV(text) {
  const rows = [];
  let currentRow = [];
  let currentCell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQuotes && text[i+1] === '"') {
        currentCell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && text[i+1] === '\n') i++;
      currentRow.push(currentCell.trim());
      currentCell = '';
      if (currentRow.some(cell => cell.length > 0)) rows.push(currentRow);
      currentRow = [];
    } else {
      currentCell += c;
    }
  }
  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some(cell => cell.length > 0)) rows.push(currentRow);
  }
  return rows;
}

function parseDate(rawDate) {
  if (!rawDate) return '';
  let d = rawDate.replace(/[๑๒๓๔๕๖๗๘๙๐]/g, match => '0123456789'['๐๑๒๓๔๕๖๗๘๙'.indexOf(match)]).trim();
  const thaiMonths = {
    'มกราคม': '01', 'กุมภาพันธ์': '02', 'มีนาคม': '03', 'เมษายน': '04',
    'พฤษภาคม': '05', 'มิถุนายน': '06', 'กรกฎาคม': '07', 'สิงหาคม': '08',
    'กันยายน': '09', 'ตุลาคม': '10', 'พฤศจิกายน': '11', 'ธันวาคม': '12'
  };
  for (const [mName, mNum] of Object.entries(thaiMonths)) {
    if (d.includes(mName)) {
      const parts = d.split(/\s+/);
      const day = parts[0].padStart(2, '0');
      let year = parseInt(parts[2], 10);
      if (year > 2400) year -= 543;
      return `${year}-${mNum}-${day}`;
    }
  }
  const slashParts = d.split(/[\/\-]/);
  if (slashParts.length === 3) {
    const day = slashParts[0].padStart(2, '0');
    const month = slashParts[1].padStart(2, '0');
    let year = parseInt(slashParts[2], 10);
    if (year > 2400) year -= 543;
    if (year < 100) year += 2000;
    return `${year}-${month}-${day}`;
  }
  return d;
}

function parsePrimaryDuties(rawDuties) {
  const text = (rawDuties || '').toLowerCase();
  const res = new Set();
  if (text.includes('การเงิน') || text.includes('การรับเงิน') || text.includes('รับเงิน') || text.includes('จ่ายเงิน') || text.includes('การเงินรับ') || text.includes('การเงินจ่าย') || text.includes('เงินสด') || text.includes('จ่ายเช็ค')) {
    res.add('การเงิน');
  }
  if (text.includes('บัญชี') || text.includes('บ้นทึกบัญชี') || text.includes('ปิดบัญชี')) {
    res.add('บัญชี');
  }
  if (text.includes('พัสดุ') || text.includes('พััสดุ') || text.includes('จัดซื้อจัดจ้าง') || text.includes('คลังสินค้า')) {
    res.add('พัสดุ');
  }
  if (text.includes('งบประมาณ') || text.includes('แผน') || text.includes('นโยบายและแผน')) {
    res.add('งบประมาณ');
  }
  return Array.from(res);
}

function getPrefix(name) {
  const prefixes = [
    'พระมหาดิลกรัศมี', 'พระครูใบฎีกา', 'พระครูสมุห์', 'พระครูปลัด', 'พระครูกัลยาณปริยัติบัณฑิต',
    'พระสมุห์', 'พระมหา', 'พระครู', 'เจ้าอธิการ', 'พระ', 'สามเณร',
    'ผศ.ดร.', 'รศ.ดร.', 'ดร.', 'อาจารย์', 'ว่าที่ ร.ต.หญิง', 'ว่าที่ ร.ต.', 'นางสาว', 'น.ส.', 'นาง', 'นาย'
  ];
  for (const p of prefixes) {
    if (name.startsWith(p)) return p;
  }
  return '';
}

function getCategory(faculty, subunit) {
  if (faculty.includes('คณะ') || faculty.includes('บัณฑิตวิทยาลัย') || faculty.includes('วิทยาลัยพุทธศาสตร์นานาชาติ') || faculty.includes('วิทยาลัยพระธรรม')) {
    return 'คณะ / บัณฑิตวิทยาลัย';
  }
  if (faculty.includes('วิทยาเขต') || faculty.includes('วิทยาลัยสงฆ์') || faculty.includes('หน่วยวิทยบริการ')) {
    return 'วิทยาเขต / วิทยาลัยสงฆ์';
  }
  if (faculty.includes('รัฐวิสาหกิจ')) {
    return 'สถาบัน / สำนัก';
  }
  return 'สำนักงานอธิการบดี / ส่วนกลาง';
}

function normalizeEduLevel(raw) {
  const t = (raw || '').trim();
  if (t.includes('เอก')) return 'ปริญญาเอก';
  if (t.includes('โท')) return 'ปริญญาโท';
  if (t.includes('ตรี')) return 'ปริญญาตรี';
  if (t.includes('ปวส') || t.includes('ประกาศนียบัตรวิชาชีพชั้นสูง')) return 'ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)';
  return 'ปริญญาตรี';
}

const peopleMap = new Map();

for (const file of files) {
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  const rows = parseFullCSV(content);

  let facultyName = '';
  for (let i = 0; i < 10 && i < rows.length; i++) {
    const rowStr = rows[i].join(' ');
    const m = rowStr.match(/ส่วนงาน\s*:\s*([^,]+)/);
    if (m) { facultyName = m[1].trim(); break; }
  }

  let headerIdx = -1;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].some(c => c.includes('ชื่อ - นามสกุล') || c.includes('ชื่อ-นามสกุล'))) {
      headerIdx = i; break;
    }
  }
  if (headerIdx === -1) continue;

  let curSubunit = '';
  let curAcademicLevel = '';

  for (let i = headerIdx + 1; i < rows.length; i++) {
    const row = rows[i];
    const firstCol = row[0] || '';
    if (firstCol.startsWith('ระดับ') || firstCol === 'อื่นๆ') {
      curAcademicLevel = firstCol;
      continue;
    }
    if (row[1] && row[1] !== '') {
      curSubunit = row[1];
    }
    let rawFullName = row[2] || '';
    if (!rawFullName || rawFullName.includes('ชื่อ - นามสกุล') || rawFullName === '(ไม่มี)') continue;

    let cleanName = rawFullName.replace(/^["'\s]+|["'\s]+$/g, '').replace(/^[0-9]+\.\s*/, '').trim();
    if (!cleanName || cleanName.length < 3) continue;
    if (cleanName === 'นางนภาดา บุณอำนวย') cleanName = 'นางนภาดา บุญอำนวย';

    if (!peopleMap.has(cleanName)) {
      peopleMap.set(cleanName, {
        fullName: cleanName,
        faculty: facultyName,
        subunits: new Set(),
        academicLevels: new Set(),
        positions: new Set(),
        rawDutiesList: [],
        eduLevel: row[5] || '',
        major: row[6] || '',
        startDate: row[7] || '',
        email: row[8] || '',
        lineId: row[9] || '',
        phone: row[10] || ''
      });
    }

    const p = peopleMap.get(cleanName);
    if (curSubunit) p.subunits.add(curSubunit);
    if (curAcademicLevel) p.academicLevels.add(curAcademicLevel);
    if (row[3]) p.positions.add(row[3].trim());
    if (row[4]) p.rawDutiesList.push(row[4].trim());
    if (!p.startDate && row[7]) p.startDate = row[7];
    if (!p.email && row[8]) p.email = row[8];
    if (!p.lineId && row[9]) p.lineId = row[9];
    if (!p.phone && row[10]) p.phone = row[10];
    if (!p.major && row[6]) p.major = row[6];
  }
}

const personnelList = [];
let idx = 1;

for (const [name, p] of peopleMap.entries()) {
  const allDutiesStr = p.rawDutiesList.join(' ');
  const primaryDuties = parsePrimaryDuties(allDutiesStr);
  if (primaryDuties.length === 0) primaryDuties.push('การเงิน');

  const dutyLower = allDutiesStr.toLowerCase();
  const hasReceipt = dutyLower.includes('รับ');
  const hasDisbursement = dutyLower.includes('จ่าย');
  const hasProcurement = primaryDuties.includes('พัสดุ');
  const hasBudget = primaryDuties.includes('งบประมาณ');
  const hasAccounting = primaryDuties.includes('บัญชี');

  let auditStatus = 'ปกติ';
  const notes = [];

  if (hasReceipt && hasDisbursement) {
    auditStatus = 'ควรติดตาม';
    notes.push('ปฏิบัติหน้าที่ทั้งการเงินรับและการเงินจ่ายร่วมกัน (ขัดหลักการแบ่งแยกหน้าที่ SoD)');
  }
  if (primaryDuties.length >= 3) {
    auditStatus = 'ควรติดตาม';
    notes.push('ปฏิบัติงานควบภาระหน้าที่ตั้งแต่ 3 ด้านขึ้นไป');
  }
  if (hasAccounting && (hasReceipt || hasDisbursement)) {
    auditStatus = 'ควรติดตาม';
    notes.push('ปฏิบัติหน้าที่งานการเงินและบัญชีร่วมกัน');
  }

  const subArray = Array.from(p.subunits);
  let dept = p.faculty;
  if (subArray.length > 0 && (p.faculty === 'วิทยาเขต' || p.faculty === 'วิทยาลัยสงฆ์' || p.faculty === 'หน่วยวิทยบริการ' || p.faculty === 'ส่วนงานรัฐวิสาหกิจ')) {
    dept = subArray[0];
  }

  const detailedDuties = [];
  if (hasReceipt) detailedDuties.push('การเงินรับ');
  if (hasDisbursement) detailedDuties.push('การเงินจ่าย');
  if (hasAccounting) detailedDuties.push('งานบัญชี');
  if (hasProcurement) detailedDuties.push('งานพัสดุและจัดซื้อจัดจ้าง');
  if (hasBudget) detailedDuties.push('งานแผนและงบประมาณ');
  if (detailedDuties.length === 0) detailedDuties.push(primaryDuties[0]);

  const record = {
    id: 'mcu-audit-p' + String(idx).padStart(3, '0'),
    department: dept,
    departmentCategory: getCategory(p.faculty, dept),
    fullName: name,
    titlePrefix: getPrefix(name),
    position: Array.from(p.positions).join(' / ') || 'ผู้ปฏิบัติงาน',
    primaryDuties: primaryDuties,
    duties: detailedDuties,
    dutyDescription: p.rawDutiesList.filter(Boolean).join('; ') || primaryDuties.join(', '),
    educationLevel: normalizeEduLevel(p.eduLevel),
    major: p.major || 'ไม่ระบุ',
    startDate: parseDate(p.startDate) || '2020-01-01',
    email: p.email ? p.email.trim() : '-',
    lineId: p.lineId ? p.lineId.trim() : '-',
    phone: p.phone ? p.phone.trim() : '-',
    parentDepartment: p.faculty,
    subDepartment: subArray.length > 0 ? subArray[0] : dept,
    curricula: subArray,
    academicLevels: Array.from(p.academicLevels),
    isMultiCurriculum: subArray.length > 1,
    trainings: [],
    isCertifiedProcurement: hasProcurement,
    auditStatus: auditStatus,
    auditNotes: notes.join(' | ') || 'สถานะการปฏิบัติงานเป็นไปตามเกณฑ์ปกติ'
  };

  personnelList.push(record);
  idx++;
}

console.log('Total Generated Personnel:', personnelList.length);

const outputTs = `import { Personnel } from '../types';

/**
 * ฐานข้อมูลผู้ปฏิบัติงานด้านการเงิน บัญชี พัสดุ และงบประมาณ มจร ประจำปีงบประมาณ พ.ศ. 2569
 * ประมวลผลจากข้อมูลสำรวจจริงของหน่วยตรวจสอบภายใน มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย
 * ครอบคลุมทั้ง 11 ส่วนงาน/คณะ/วิทยาเขต/วิทยาลัยสงฆ์/หน่วยวิทยบริการ/รัฐวิสาหกิจ
 * จำนวนรวมทั้งสิ้น: ${personnelList.length} ท่าน (รายการไม่ซ้ำ)
 */
export const REAL_SURVEY_PERSONNEL: Personnel[] = ${JSON.stringify(personnelList, null, 2)};
`;

fs.writeFileSync('src/data/surveyData.ts', outputTs, 'utf8');
console.log('Saved src/data/surveyData.ts successfully');
