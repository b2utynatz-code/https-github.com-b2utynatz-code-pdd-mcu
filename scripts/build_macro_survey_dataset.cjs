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

function getUnitCategory(no) {
  if (no >= 1 && no <= 12) return 'วิทยาเขต';
  if (no >= 13 && no <= 40) return 'วิทยาลัยสงฆ์';
  if (no >= 41 && no <= 44) return 'หน่วยวิทยบริการ';
  if (no >= 45 && no <= 49) return 'ส่วนงานรัฐวิสาหกิจและกองทุน';
  if (no >= 50 && no <= 55) return 'คณะและบัณฑิตวิทยาลัย';
  return 'วิทยาลัยพระธรรมฑูตและส่วนกลาง';
}

const sodCriteriaNames = [
  'มีคำสั่ง/มอบหมายหน้าที่เป็นลายลักษณ์อักษร',
  'ผู้จัดทำเอกสารแยกจากผู้ตรวจสอบ',
  'ผู้ตรวจสอบแยกจากผู้อนุมัติ',
  'ผู้รับเงินแยกจากผู้บันทึกบัญชี',
  'ผู้จ่ายเงินแยกจากผู้บันทึกบัญชี',
  'ผู้จัดทำจัดซื้อแยกจากผู้ตรวจรับพัสดุ',
  'ผู้ตรวจรับพัสดุแยกจากผู้เบิกจ่าย',
  'มีผู้ปฏิบัติงานสำรองกรณีมีผู้รับผิดชอบไม่อยู่',
  'มีการทบทวน/ปรับปรุงคำสั่งมอบหมายหน้าที่เป็นปัจจุบัน',
  'มีการควบคุมสิทธิ์การเข้าใช้งานระบบที่เหมาะสม (MIS)'
];

const workloadDimNames = [
  'งานการเงิน',
  'งานบัญชี',
  'งานพัสดุ',
  'งานจัดซื้อจัดจ้าง',
  'งานอื่นที่เกี่ยวข้อง'
];

const trainingDimNames = [
  'ได้รับการอบรมด้านการเงิน',
  'ได้รับการอบรมด้านบัญชี',
  'ได้รับการอบรมด้านพัสดุ',
  'ได้รับการอบรมระบบ MIS/ระบบที่เกี่ยวข้อง',
  'มีแผนพัฒนาความรู้รายบุคคล (IDP)',
  'มีการถ่ายทอดความรู้ภายในส่วนงาน (KM)'
];

// 1. Parse File 01
const lines01 = fs.readFileSync(file01, 'utf8').split(/\r?\n/).filter(Boolean);
const sodItems = [];
let curNo01 = 0;
let curMain01 = '';

for (let i = 4; i < lines01.length; i++) {
  const cols = parseCSVLine(lines01[i]);
  const noStr = cols[0];
  const nameStr = cols[1];
  if (!nameStr || nameStr.startsWith('รวม') || nameStr.startsWith('ร้อยละ')) continue;

  let isSub = false;
  if (noStr && !isNaN(parseInt(noStr))) {
    curNo01 = parseInt(noStr);
    curMain01 = nameStr;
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

  sodItems.push({
    id: `sod-${curNo01}-${i}`,
    no: curNo01,
    mainUnit: curMain01,
    unitName: nameStr,
    isSubCurriculum: isSub,
    category: getUnitCategory(curNo01),
    criteria,
    passCount,
    percentage: Number(percentage.toFixed(1))
  });
}

// 2. Parse File 02
const lines02 = fs.readFileSync(file02, 'utf8').split(/\r?\n/).filter(Boolean);
const workloadItems = [];
let curNo02 = 0;
let curMain02 = '';

for (let i = 4; i < lines02.length; i++) {
  const cols = parseCSVLine(lines02[i]);
  const noStr = cols[0];
  const nameStr = cols[1];
  if (!nameStr || nameStr.startsWith('รวม') || nameStr.startsWith('ร้อยละ')) continue;

  let isSub = false;
  if (noStr && !isNaN(parseInt(noStr))) {
    curNo02 = parseInt(noStr);
    curMain02 = nameStr;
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
      name: workloadDimNames[d],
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

  const issues = dimensions
    .filter(d => d.issue && d.issue !== '0' && d.issue !== '-')
    .map(d => `${d.name}: ${d.issue}`);

  workloadItems.push({
    id: `workload-${curNo02}-${i}`,
    no: curNo02,
    mainUnit: curMain02,
    unitName: nameStr,
    isSubCurriculum: isSub,
    category: getUnitCategory(curNo02),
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
const skillItems = [];
let curNo03 = 0;
let curMain03 = '';

for (let i = 4; i < lines03.length; i++) {
  const cols = parseCSVLine(lines03[i]);
  const noStr = cols[0];
  const nameStr = cols[1];
  if (!nameStr || nameStr.startsWith('รวม') || nameStr.startsWith('ร้อยละ')) continue;

  let isSub = false;
  if (noStr && !isNaN(parseInt(noStr))) {
    curNo03 = parseInt(noStr);
    curMain03 = nameStr;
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

  skillItems.push({
    id: `skill-${curNo03}-${i}`,
    no: curNo03,
    mainUnit: curMain03,
    unitName: nameStr,
    isSubCurriculum: isSub,
    category: getUnitCategory(curNo03),
    skills,
    passCount,
    percentage: Number(percentage.toFixed(1))
  });
}

// Aggregate by 57 Main Units
const mainUnitsMap = new Map();

for (let no = 1; no <= 57; no++) {
  const sodMain = sodItems.find(item => item.no === no && !item.isSubCurriculum);
  const workloadMain = workloadItems.find(item => item.no === no && !item.isSubCurriculum);
  const skillMain = skillItems.find(item => item.no === no && !item.isSubCurriculum);

  const mainName = (sodMain && sodMain.mainUnit) || (workloadMain && workloadMain.mainUnit) || (skillMain && skillMain.mainUnit) || `ส่วนงานที่ ${no}`;
  const category = getUnitCategory(no);

  // Sub-items for faculties
  const sodSubs = sodItems.filter(item => item.no === no && item.isSubCurriculum);
  const workloadSubs = workloadItems.filter(item => item.no === no && item.isSubCurriculum);
  const skillSubs = skillItems.filter(item => item.no === no && item.isSubCurriculum);

  // SoD stats
  let sodScore = sodMain ? sodMain.passCount : 0;
  let sodPct = sodMain ? sodMain.percentage : 0;
  if (!sodMain && sodSubs.length > 0) {
    sodPct = Number((sodSubs.reduce((acc, s) => acc + s.percentage, 0) / sodSubs.length).toFixed(1));
    sodScore = Number((sodSubs.reduce((acc, s) => acc + s.passCount, 0) / sodSubs.length).toFixed(1));
  }

  // Workload stats
  let workloadAdequate = workloadMain ? workloadMain.adequateCount : 0;
  let workloadInadequate = workloadMain ? workloadMain.inadequateCount : 0;
  let workloadStaff = workloadMain ? workloadMain.totalStaff : 0;
  let workloadPct = workloadMain ? workloadMain.percentage : 0;
  let collectedIssues = workloadMain ? [...workloadMain.issues] : [];

  if (workloadSubs.length > 0) {
    workloadSubs.forEach(s => {
      if (s.issues.length > 0) {
        collectedIssues.push(`${s.unitName}: ${s.issues.join(' | ')}`);
      }
      workloadStaff += s.totalStaff;
    });
    if (!workloadMain) {
      workloadPct = Number((workloadSubs.reduce((acc, s) => acc + s.percentage, 0) / workloadSubs.length).toFixed(1));
      workloadAdequate = Math.round(workloadSubs.reduce((acc, s) => acc + s.adequateCount, 0) / workloadSubs.length);
      workloadInadequate = Math.round(workloadSubs.reduce((acc, s) => acc + s.inadequateCount, 0) / workloadSubs.length);
    }
  }

  // Skill stats
  let skillScore = skillMain ? skillMain.passCount : 0;
  let skillPct = skillMain ? skillMain.percentage : 0;
  if (!skillMain && skillSubs.length > 0) {
    skillPct = Number((skillSubs.reduce((acc, s) => acc + s.percentage, 0) / skillSubs.length).toFixed(1));
    skillScore = Number((skillSubs.reduce((acc, s) => acc + s.passCount, 0) / skillSubs.length).toFixed(1));
  }

  // Determine overall audit risk level
  // High risk if: SoD < 60% OR Workload adequacy < 40% OR (SoD < 70% and Skill < 60%)
  let riskLevel = 'LOW';
  let riskReason = 'การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี';
  if (sodPct < 60 || workloadPct < 30) {
    riskLevel = 'HIGH';
    riskReason = 'มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต';
  } else if (sodPct < 80 || workloadPct < 60 || skillPct < 60) {
    riskLevel = 'MEDIUM';
    riskReason = 'มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม';
  }

  mainUnitsMap.set(no, {
    no,
    name: mainName,
    category,
    sodScore,
    sodPct,
    sodCriteria: sodMain ? sodMain.criteria : (sodSubs[0]?.criteria || Array(10).fill(false)),
    workloadAdequate,
    workloadInadequate,
    workloadStaff,
    workloadPct,
    workloadDims: workloadMain ? workloadMain.dimensions : (workloadSubs[0]?.dimensions || []),
    skillScore,
    skillPct,
    skillAreas: skillMain ? skillMain.skills : (skillSubs[0]?.skills || Array(6).fill(false)),
    issues: collectedIssues,
    subCount: Math.max(sodSubs.length, workloadSubs.length, skillSubs.length),
    riskLevel,
    riskReason
  });
}

const mainUnitsArray = Array.from(mainUnitsMap.values());

// Calculate Macro Aggregates
const avgSodPct = Number((mainUnitsArray.reduce((acc, u) => acc + u.sodPct, 0) / mainUnitsArray.length).toFixed(1));
const avgWorkloadPct = Number((mainUnitsArray.reduce((acc, u) => acc + u.workloadPct, 0) / mainUnitsArray.length).toFixed(1));
const avgSkillPct = Number((mainUnitsArray.reduce((acc, u) => acc + u.skillPct, 0) / mainUnitsArray.length).toFixed(1));

// Criteria compliance for SoD across all 57 units
const sodCriteriaStats = sodCriteriaNames.map((name, idx) => {
  const compliantUnits = mainUnitsArray.filter(u => u.sodCriteria[idx]).length;
  const pct = Number(((compliantUnits / mainUnitsArray.length) * 100).toFixed(1));
  return {
    index: idx + 1,
    name,
    compliantUnits,
    totalUnits: mainUnitsArray.length,
    percentage: pct
  };
});

// Training area compliance across all 57 units
const trainingAreaStats = trainingDimNames.map((name, idx) => {
  const trainedUnits = mainUnitsArray.filter(u => u.skillAreas[idx]).length;
  const pct = Number(((trainedUnits / mainUnitsArray.length) * 100).toFixed(1));
  return {
    index: idx + 1,
    name,
    trainedUnits,
    totalUnits: mainUnitsArray.length,
    percentage: pct
  };
});

// Workload adequacy across dimensions
const workloadDimStats = workloadDimNames.map((name, idx) => {
  let adequate = 0;
  let inadequate = 0;
  let totalStaff = 0;
  mainUnitsArray.forEach(u => {
    const dim = u.workloadDims[idx];
    if (dim) {
      if (dim.isAdequate) adequate++;
      if (dim.isInadequate) inadequate++;
      totalStaff += dim.staffCount || 0;
    }
  });
  return {
    index: idx + 1,
    name,
    adequateUnits: adequate,
    inadequateUnits: inadequate,
    totalStaff,
    adequacyPct: Number(((adequate / (adequate + inadequate || 1)) * 100).toFixed(1))
  };
});

// Risk counts
const highRiskCount = mainUnitsArray.filter(u => u.riskLevel === 'HIGH').length;
const mediumRiskCount = mainUnitsArray.filter(u => u.riskLevel === 'MEDIUM').length;
const lowRiskCount = mainUnitsArray.filter(u => u.riskLevel === 'LOW').length;

// Export TypeScript content
const tsContent = `// File automatically generated from MCU Internal Audit survey CSVs
// 1. 01 แบ่งแยกหน้าที่.csv (SoD 10 Items)
// 2. 02 ภาระงานและความเพียงพอ.csv (Workload & Staffing Adequacy)
// 3. 03 พัฒนาความรู้และทักษะ.csv (Skills & Training 6 Areas)

export interface SoDCriteriaItem {
  index: number;
  name: string;
  compliantUnits: number;
  totalUnits: number;
  percentage: number;
}

export interface TrainingAreaItem {
  index: number;
  name: string;
  trainedUnits: number;
  totalUnits: number;
  percentage: number;
}

export interface WorkloadDimItem {
  index: number;
  name: string;
  adequateUnits: number;
  inadequateUnits: number;
  totalStaff: number;
  adequacyPct: number;
}

export interface UnitWorkloadDim {
  name: string;
  staffCount: number;
  volume: string;
  isAdequate: boolean;
  isInadequate: boolean;
  issue: string;
}

export interface MacroUnitSurvey {
  no: number;
  name: string;
  category: 'วิทยาเขต' | 'วิทยาลัยสงฆ์' | 'หน่วยวิทยบริการ' | 'ส่วนงานรัฐวิสาหกิจและกองทุน' | 'คณะและบัณฑิตวิทยาลัย' | 'วิทยาลัยพระธรรมฑูตและส่วนกลาง';
  sodScore: number;
  sodPct: number;
  sodCriteria: boolean[];
  workloadAdequate: number;
  workloadInadequate: number;
  workloadStaff: number;
  workloadPct: number;
  workloadDims: UnitWorkloadDim[];
  skillScore: number;
  skillPct: number;
  skillAreas: boolean[];
  issues: string[];
  subCount: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  riskReason: string;
}

export interface SubCurriculumSurveyItem {
  id: string;
  no: number;
  mainUnit: string;
  unitName: string;
  isSubCurriculum: boolean;
  category: string;
  percentage: number;
  passCount?: number;
  criteria?: boolean[];
  dimensions?: any[];
  totalStaff?: number;
  adequateCount?: number;
  inadequateCount?: number;
  skills?: boolean[];
  issues?: string[];
}

export const SOD_CRITERIA_NAMES: string[] = ${JSON.stringify(sodCriteriaNames, null, 2)};

export const WORKLOAD_DIM_NAMES: string[] = ${JSON.stringify(workloadDimNames, null, 2)};

export const TRAINING_DIM_NAMES: string[] = ${JSON.stringify(trainingDimNames, null, 2)};

export const MACRO_SUMMARY_STATS = {
  totalMainUnits: 57,
  totalSurveyRowsSoD: ${sodItems.length},
  totalSurveyRowsWorkload: ${workloadItems.length},
  totalSurveyRowsSkills: ${skillItems.length},
  avgSodPct: ${avgSodPct},
  avgWorkloadPct: ${avgWorkloadPct},
  avgSkillPct: ${avgSkillPct},
  highRiskCount: ${highRiskCount},
  mediumRiskCount: ${mediumRiskCount},
  lowRiskCount: ${lowRiskCount},
};

export const SOD_CRITERIA_STATS: SoDCriteriaItem[] = ${JSON.stringify(sodCriteriaStats, null, 2)};

export const TRAINING_AREA_STATS: TrainingAreaItem[] = ${JSON.stringify(trainingAreaStats, null, 2)};

export const WORKLOAD_DIM_STATS: WorkloadDimItem[] = ${JSON.stringify(workloadDimStats, null, 2)};

export const MACRO_SURVEY_UNITS: MacroUnitSurvey[] = ${JSON.stringify(mainUnitsArray, null, 2)};

export const DETAILED_SOD_ITEMS: SubCurriculumSurveyItem[] = ${JSON.stringify(sodItems, null, 2)};

export const DETAILED_WORKLOAD_ITEMS: SubCurriculumSurveyItem[] = ${JSON.stringify(workloadItems, null, 2)};

export const DETAILED_SKILL_ITEMS: SubCurriculumSurveyItem[] = ${JSON.stringify(skillItems, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, '../src/data/macroSurveysData.ts'), tsContent, 'utf8');
console.log('Successfully written src/data/macroSurveysData.ts');
console.log('Summary stats:', { avgSodPct, avgWorkloadPct, avgSkillPct, highRiskCount, mediumRiskCount, lowRiskCount });
