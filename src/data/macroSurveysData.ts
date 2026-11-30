// File automatically generated from MCU Internal Audit survey CSVs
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

export const SOD_CRITERIA_NAMES: string[] = [
  "มีคำสั่ง/มอบหมายหน้าที่เป็นลายลักษณ์อักษร",
  "ผู้จัดทำเอกสารแยกจากผู้ตรวจสอบ",
  "ผู้ตรวจสอบแยกจากผู้อนุมัติ",
  "ผู้รับเงินแยกจากผู้บันทึกบัญชี",
  "ผู้จ่ายเงินแยกจากผู้บันทึกบัญชี",
  "ผู้จัดทำจัดซื้อแยกจากผู้ตรวจรับพัสดุ",
  "ผู้ตรวจรับพัสดุแยกจากผู้เบิกจ่าย",
  "มีผู้ปฏิบัติงานสำรองกรณีมีผู้รับผิดชอบไม่อยู่",
  "มีการทบทวน/ปรับปรุงคำสั่งมอบหมายหน้าที่เป็นปัจจุบัน",
  "มีการควบคุมสิทธิ์การเข้าใช้งานระบบที่เหมาะสม (MIS)"
];

export const WORKLOAD_DIM_NAMES: string[] = [
  "งานการเงิน",
  "งานบัญชี",
  "งานพัสดุ",
  "งานจัดซื้อจัดจ้าง",
  "งานอื่นที่เกี่ยวข้อง"
];

export const TRAINING_DIM_NAMES: string[] = [
  "ได้รับการอบรมด้านการเงิน",
  "ได้รับการอบรมด้านบัญชี",
  "ได้รับการอบรมด้านพัสดุ",
  "ได้รับการอบรมระบบ MIS/ระบบที่เกี่ยวข้อง",
  "มีแผนพัฒนาความรู้รายบุคคล (IDP)",
  "มีการถ่ายทอดความรู้ภายในส่วนงาน (KM)"
];

export const MACRO_SUMMARY_STATS = {
  totalMainUnits: 57,
  totalSurveyRowsSoD: 131,
  totalSurveyRowsWorkload: 138,
  totalSurveyRowsSkills: 146,
  avgSodPct: 71.1,
  avgWorkloadPct: 47.7,
  avgSkillPct: 67.5,
  highRiskCount: 26,
  mediumRiskCount: 10,
  lowRiskCount: 21,
};

export const SOD_CRITERIA_STATS: SoDCriteriaItem[] = [
  {
    "index": 1,
    "name": "มีคำสั่ง/มอบหมายหน้าที่เป็นลายลักษณ์อักษร",
    "compliantUnits": 41,
    "totalUnits": 57,
    "percentage": 71.9
  },
  {
    "index": 2,
    "name": "ผู้จัดทำเอกสารแยกจากผู้ตรวจสอบ",
    "compliantUnits": 45,
    "totalUnits": 57,
    "percentage": 78.9
  },
  {
    "index": 3,
    "name": "ผู้ตรวจสอบแยกจากผู้อนุมัติ",
    "compliantUnits": 49,
    "totalUnits": 57,
    "percentage": 86
  },
  {
    "index": 4,
    "name": "ผู้รับเงินแยกจากผู้บันทึกบัญชี",
    "compliantUnits": 38,
    "totalUnits": 57,
    "percentage": 66.7
  },
  {
    "index": 5,
    "name": "ผู้จ่ายเงินแยกจากผู้บันทึกบัญชี",
    "compliantUnits": 40,
    "totalUnits": 57,
    "percentage": 70.2
  },
  {
    "index": 6,
    "name": "ผู้จัดทำจัดซื้อแยกจากผู้ตรวจรับพัสดุ",
    "compliantUnits": 45,
    "totalUnits": 57,
    "percentage": 78.9
  },
  {
    "index": 7,
    "name": "ผู้ตรวจรับพัสดุแยกจากผู้เบิกจ่าย",
    "compliantUnits": 46,
    "totalUnits": 57,
    "percentage": 80.7
  },
  {
    "index": 8,
    "name": "มีผู้ปฏิบัติงานสำรองกรณีมีผู้รับผิดชอบไม่อยู่",
    "compliantUnits": 26,
    "totalUnits": 57,
    "percentage": 45.6
  },
  {
    "index": 9,
    "name": "มีการทบทวน/ปรับปรุงคำสั่งมอบหมายหน้าที่เป็นปัจจุบัน",
    "compliantUnits": 33,
    "totalUnits": 57,
    "percentage": 57.9
  },
  {
    "index": 10,
    "name": "มีการควบคุมสิทธิ์การเข้าใช้งานระบบที่เหมาะสม (MIS)",
    "compliantUnits": 42,
    "totalUnits": 57,
    "percentage": 73.7
  }
];

export const TRAINING_AREA_STATS: TrainingAreaItem[] = [
  {
    "index": 1,
    "name": "ได้รับการอบรมด้านการเงิน",
    "trainedUnits": 46,
    "totalUnits": 57,
    "percentage": 80.7
  },
  {
    "index": 2,
    "name": "ได้รับการอบรมด้านบัญชี",
    "trainedUnits": 46,
    "totalUnits": 57,
    "percentage": 80.7
  },
  {
    "index": 3,
    "name": "ได้รับการอบรมด้านพัสดุ",
    "trainedUnits": 48,
    "totalUnits": 57,
    "percentage": 84.2
  },
  {
    "index": 4,
    "name": "ได้รับการอบรมระบบ MIS/ระบบที่เกี่ยวข้อง",
    "trainedUnits": 35,
    "totalUnits": 57,
    "percentage": 61.4
  },
  {
    "index": 5,
    "name": "มีแผนพัฒนาความรู้รายบุคคล (IDP)",
    "trainedUnits": 20,
    "totalUnits": 57,
    "percentage": 35.1
  },
  {
    "index": 6,
    "name": "มีการถ่ายทอดความรู้ภายในส่วนงาน (KM)",
    "trainedUnits": 36,
    "totalUnits": 57,
    "percentage": 63.2
  }
];

export const WORKLOAD_DIM_STATS: WorkloadDimItem[] = [
  {
    "index": 1,
    "name": "งานการเงิน",
    "adequateUnits": 28,
    "inadequateUnits": 20,
    "totalStaff": 43,
    "adequacyPct": 58.3
  },
  {
    "index": 2,
    "name": "งานบัญชี",
    "adequateUnits": 33,
    "inadequateUnits": 13,
    "totalStaff": 37,
    "adequacyPct": 71.7
  },
  {
    "index": 3,
    "name": "งานพัสดุ",
    "adequateUnits": 32,
    "inadequateUnits": 13,
    "totalStaff": 40,
    "adequacyPct": 71.1
  },
  {
    "index": 4,
    "name": "งานจัดซื้อจัดจ้าง",
    "adequateUnits": 22,
    "inadequateUnits": 18,
    "totalStaff": 10,
    "adequacyPct": 55
  },
  {
    "index": 5,
    "name": "งานอื่นที่เกี่ยวข้อง",
    "adequateUnits": 21,
    "inadequateUnits": 17,
    "totalStaff": 14,
    "adequacyPct": 55.3
  }
];

export const MACRO_SURVEY_UNITS: MacroUnitSurvey[] = [
  {
    "no": 1,
    "name": "วิทยาเขตหนองคาย",
    "category": "วิทยาเขต",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "workloadAdequate": 2,
    "workloadInadequate": 3,
    "workloadStaff": 5,
    "workloadPct": 40,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "มีปริมาณงานที่มาก",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 2,
    "name": "วิทยาเขตนครศรีธรรมราช",
    "category": "วิทยาเขต",
    "sodScore": 6,
    "sodPct": 60,
    "sodCriteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 3,
    "name": "วิทยาเขตเชียงใหม่",
    "category": "วิทยาเขต",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 4,
    "workloadInadequate": 0,
    "workloadStaff": 5,
    "workloadPct": 80,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      false,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 4,
    "name": "วิทยาเขตขอนแก่น",
    "category": "วิทยาเขต",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 4,
    "workloadStaff": 5,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 3,
    "skillPct": 50,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 5,
    "name": "วิทยาเขตนครราชสีมา",
    "category": "วิทยาเขต",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 1,
    "workloadStaff": 6,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 6,
    "name": "วิทยาเขตอุบลราชธานี",
    "category": "วิทยาเขต",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 7,
    "name": "วิทยาเขตแพร่",
    "category": "วิทยาเขต",
    "sodScore": 6,
    "sodPct": 60,
    "sodCriteria": [
      false,
      false,
      true,
      false,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 4,
    "workloadStaff": 4,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 8,
    "name": "วิทยาเขตสุรินทร์",
    "category": "วิทยาเขต",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 2,
    "workloadStaff": 4,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 3,
    "skillPct": 50,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 9,
    "name": "วิทยาเขตพะเยา",
    "category": "วิทยาเขต",
    "sodScore": 8,
    "sodPct": 80,
    "sodCriteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 4,
    "workloadStaff": 3,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 10,
    "name": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "category": "วิทยาเขต",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      false,
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 4,
    "workloadInadequate": 1,
    "workloadStaff": 4,
    "workloadPct": 80,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 11,
    "name": "วิทยาเขตนครสวรรค์",
    "category": "วิทยาเขต",
    "sodScore": 6,
    "sodPct": 60,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 2,
    "workloadInadequate": 3,
    "workloadStaff": 4,
    "workloadPct": 40,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 12,
    "name": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "category": "วิทยาเขต",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 4,
    "workloadStaff": 3,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 2,
    "skillPct": 33.3,
    "skillAreas": [
      false,
      false,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 13,
    "name": "วิทยาลัยสงฆ์เลย",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 6,
    "sodPct": 60,
    "sodCriteria": [
      false,
      true,
      true,
      true,
      false,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 14,
    "name": "วิทยาลัยสงฆ์นครพนม",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 15,
    "name": "วิทยาลัยสงฆ์ลำพูน",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 16,
    "name": "วิทยาลัยสงฆ์พุทธชินราช",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 0,
    "workloadStaff": 0,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 17,
    "name": "วิทยาลัยสงฆ์บุรีรัมย์",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 2,
    "workloadStaff": 0,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 18,
    "name": "วิทยาลัยสงฆ์ปัตตานี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 8,
    "sodPct": 80,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 2,
    "workloadStaff": 0,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 19,
    "name": "วิทยาลัยสงฆ์พุทธโสธร",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 4,
    "workloadInadequate": 1,
    "workloadStaff": 2,
    "workloadPct": 80,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 20,
    "name": "วิทยาลัยสงฆ์นครลำปาง",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 21,
    "name": "วิทยาลัยสงฆ์เชียงราย",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 2,
    "workloadStaff": 4,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 22,
    "name": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 4,
    "workloadStaff": 2,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 23,
    "name": "วิทยาลัยสงฆ์ราชบุรี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 24,
    "name": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 8,
    "sodPct": 80,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 5,
    "workloadStaff": 3,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 1,
    "skillPct": 16.7,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 25,
    "name": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 1,
    "workloadStaff": 4,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 26,
    "name": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 1,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 27,
    "name": "วิทยาลัยสงฆ์ชัยภูมิ",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 5,
    "workloadStaff": 3,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 28,
    "name": "วิทยาลัยสงฆ์พิจิตร",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 8,
    "sodPct": 80,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 3,
    "skillPct": 50,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "MEDIUM",
    "riskReason": "มีความเสี่ยงปานกลาง: ควรเฝ้าระวังและปรับปรุงการมอบหมายงานหรือส่งเสริมการฝึกอบรม"
  },
  {
    "no": 29,
    "name": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      true,
      false,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 5,
    "workloadStaff": 3,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 30,
    "name": "วิทยาลัยสงฆ์ระยอง",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 8,
    "sodPct": 80,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      false
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 31,
    "name": "วิทยาลัยสงฆ์มหาสารคาม",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 5,
    "workloadStaff": 2,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 4,
    "skillPct": 66.7,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 32,
    "name": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 33,
    "name": "วิทยาลัยสงฆ์อุทัยธานี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 4,
    "workloadInadequate": 1,
    "workloadStaff": 4,
    "workloadPct": 80,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 34,
    "name": "วิทยาลัยสงฆ์เพชรบุรี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 35,
    "name": "วิทยาลัยสงฆ์ชลบุรี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 5,
    "sodPct": 50,
    "sodCriteria": [
      true,
      false,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 4,
    "workloadStaff": 2,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 3,
    "skillPct": 50,
    "skillAreas": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 36,
    "name": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 37,
    "name": "วิทยาลัยสงฆ์จันทบุรี",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 4,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 38,
    "name": "วิทยาลัยสงฆ์กำแพงเพชร",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 5,
    "workloadStaff": 3,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 39,
    "name": "วิทยาลัยสงฆ์ตาก",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 40,
    "name": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "category": "วิทยาลัยสงฆ์",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 0,
    "workloadStaff": 3,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 41,
    "name": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "category": "หน่วยวิทยบริการ",
    "sodScore": 5,
    "sodPct": 50,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      true,
      true,
      false
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 2,
    "workloadStaff": 2,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 42,
    "name": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "category": "หน่วยวิทยบริการ",
    "sodScore": 5,
    "sodPct": 50,
    "sodCriteria": [
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      true,
      true,
      false
    ],
    "workloadAdequate": 2,
    "workloadInadequate": 0,
    "workloadStaff": 2,
    "workloadPct": 40,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 43,
    "name": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "category": "หน่วยวิทยบริการ",
    "sodScore": 3,
    "sodPct": 30,
    "sodCriteria": [
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false,
      false,
      true
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 2,
    "workloadStaff": 1,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 44,
    "name": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "category": "หน่วยวิทยบริการ",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 1,
    "workloadStaff": 1,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 5,
    "skillPct": 83.3,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 45,
    "name": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      false,
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 0,
    "workloadStaff": 1,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 3,
    "skillPct": 50,
    "skillAreas": [
      true,
      false,
      true,
      false,
      false,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 46,
    "name": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "workloadAdequate": 1,
    "workloadInadequate": 0,
    "workloadStaff": 1,
    "workloadPct": 20,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 47,
    "name": "มหาจุฬาบรรณาคาร",
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "sodScore": 9,
    "sodPct": 90,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "workloadAdequate": 3,
    "workloadInadequate": 2,
    "workloadStaff": 3,
    "workloadPct": 60,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 48,
    "name": "อาคาร 92 ปี ปัญญานันทะ",
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "sodScore": 10,
    "sodPct": 100,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "workloadAdequate": 5,
    "workloadInadequate": 0,
    "workloadStaff": 1,
    "workloadPct": 100,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "LOW",
    "riskReason": "การควบคุมภายในและการแบ่งแยกหน้าที่อยู่ในเกณฑ์ดี"
  },
  {
    "no": 49,
    "name": "กองทุนสวัสดิการภายใน มจร",
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "sodScore": 7,
    "sodPct": 70,
    "sodCriteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 5,
    "workloadStaff": 1,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "skillScore": 6,
    "skillPct": 100,
    "skillAreas": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 50,
    "name": "คณะพุทธศาสตร์",
    "category": "คณะและบัณฑิตวิทยาลัย",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 45,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [
      "หลักสูตรประกาศนียบัตร ภาควิชาพระพุทธศาสนา ( 3 หลักสูตร): งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรประกาศนียบัตร ภาควิชาศาสนาและปรัชญา ( 2 หลักสูตร): งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรประกาศนียบัตร ภาควิชาบาลีและสันสกฤต ( 1 หลักสูตร): งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ: งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาวิปัสนาภาวนาศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ: งานการเงิน: 1 | งานบัญชี: 1 | งานอื่นที่เกี่ยวข้อง: 1"
    ],
    "subCount": 8,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 51,
    "name": "คณะครุศาสตร์",
    "category": "คณะและบัณฑิตวิทยาลัย",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 118,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [
      "หลักสูตรประกาศนียบัตรวิชาการเทศนา (ป.ทศ.): งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตรประกาศนียบัตรบัณฑิตชั้นสูง สาขาวิชาการศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตร ค.ม. สาขาวิชาพุทธบริหารการศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตร ค.ม. สาขาวิชาการสอนสังคมศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตร ค.ม. สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว: งานการเงิน: 1 | งานบัญชี: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตร ค.ด. สาขาวิชาพุทธบริหารการศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา: งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1",
      "หลักสูตร ค.ด. สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว: งานการเงิน: 1 | งานบัญชี: 1 | งานพัสดุ: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 1"
    ],
    "subCount": 25,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 52,
    "name": "คณะมนุษยศาสตร์",
    "category": "คณะและบัณฑิตวิทยาลัย",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 62,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [
      "หลักสูตร ศศ.ม. (สาขาวิชาภาษาไทย): งานการเงิน: 1 | งานบัญชี: 1 | งานจัดซื้อจัดจ้าง: 1 | งานอื่นที่เกี่ยวข้อง: 2",
      "หลักสูตร M.A. (English) (English Program): งานการเงิน: 1",
      "หลักสูตร Ph.D. (English) (English Program): งานการเงิน: 1"
    ],
    "subCount": 18,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 53,
    "name": "คณะสังคมศาสตร์",
    "category": "คณะและบัณฑิตวิทยาลัย",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 15,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [
      "หลักสูตร พธ.ม. (สาขาวิชาการจัดการเชิงพุทธ): งานการเงิน: 1 | งานบัญชี: งานบัญชีเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร",
      "หลักสูตร ศศ.ม. (นวัตกรรมสังคมและวัฒนธรรมสร้างสรรค์): งานการเงิน: งานการเงินเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร | งานบัญชี: งานบัญชีเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร",
      "หลักสูตร พธ.ด. (สาขาวิชาการจัดการเชิงพุทธ): งานการเงิน: ทักษะในการทำงานของผู้ปฎิบัติงานด้านการเงิน คนใหม่ จำเป็นต้องอาศัยระยะเวลาในการเรียนรู้ การทำงานเพิ่มเติม | งานบัญชี: เนื่องจาก ระบบการเงินของมหาวิทยาลัย มีการปรับเปลี่ยนขั้นตอนและวิธีการบ่อย จำเป็นต้องมีเจ้าหน้าที่ผู้ดูแล เรื่องระบบบัญชี มากขึ้นโดยแยกเป็น แต่ละสาขาวิชาฯ",
      "หลักสูตร ปร.ด. (สาขาวิชาการพัฒนาสังคม): งานการเงิน: ทักษะในการทำงานของผู้ปฎิบัติงานด้านการเงิน คนใหม่ จำเป็นต้องอาศัยระยะเวลาในการเรียนรู้ การทำงานเพิ่มเติม | งานบัญชี: เนื่องจาก ระบบการเงินของมหาวิทยาลัย มีการปรับเปลี่ยนขั้นตอนและวิธีการบ่อย จำเป็นต้องมีเจ้าหน้าที่ผู้ดูแล เรื่องระบบบัญชี มากขึ้นโดยแยกเป็น แต่ละสาขาวิชาฯ"
    ],
    "subCount": 18,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 54,
    "name": "บัณฑิตวิทยาลัย",
    "category": "คณะและบัณฑิตวิทยาลัย",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 90,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [
      "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา) ภาคปกติ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา) ภาคพิเศษ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา) ภาคปกติ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา) พิเศษ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ม. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร): งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ม. (สาขาวิชาสันติศึกษา): งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร ศศ.ม. (สาขาวิชาโลกศึกษา): งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา) ภาคปกติ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา) ภาคพิเศษ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา) ภาคปกติ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา) ภาคพิเศษ: งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน",
      "หลักสูตร พธ.ด. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร): งานการเงิน: ขาดทักษะการทำงาน | งานบัญชี: ขาดทักษะการทำงาน | งานพัสดุ: ขาดทักษะการทำงาน | งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน | งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ],
    "subCount": 18,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 55,
    "name": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "category": "คณะและบัณฑิตวิทยาลัย",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 0,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 8,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 56,
    "name": "วิทยาลัยพระธรรมฑูต",
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 0,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 1,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  },
  {
    "no": 57,
    "name": "ส่วนกลาง",
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "sodScore": 0,
    "sodPct": 0,
    "sodCriteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "workloadAdequate": 0,
    "workloadInadequate": 0,
    "workloadStaff": 0,
    "workloadPct": 0,
    "workloadDims": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "skillScore": 0,
    "skillPct": 0,
    "skillAreas": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "issues": [],
    "subCount": 0,
    "riskLevel": "HIGH",
    "riskReason": "มีความเสี่ยงสูง: การแบ่งแยกหน้าที่ไม่เพียงพอ หรืออัตรากำลังไม่เพียงพอในระดับวิกฤต"
  }
];

export const DETAILED_SOD_ITEMS: SubCurriculumSurveyItem[] = [
  {
    "id": "sod-1-4",
    "no": 1,
    "mainUnit": "วิทยาเขตหนองคาย",
    "unitName": "วิทยาเขตหนองคาย",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-2-5",
    "no": 2,
    "mainUnit": "วิทยาเขตนครศรีธรรมราช",
    "unitName": "วิทยาเขตนครศรีธรรมราช",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 6,
    "percentage": 60
  },
  {
    "id": "sod-3-6",
    "no": 3,
    "mainUnit": "วิทยาเขตเชียงใหม่",
    "unitName": "วิทยาเขตเชียงใหม่",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-4-7",
    "no": 4,
    "mainUnit": "วิทยาเขตขอนแก่น",
    "unitName": "วิทยาเขตขอนแก่น",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-5-8",
    "no": 5,
    "mainUnit": "วิทยาเขตนครราชสีมา",
    "unitName": "วิทยาเขตนครราชสีมา",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-6-9",
    "no": 6,
    "mainUnit": "วิทยาเขตอุบลราชธานี",
    "unitName": "วิทยาเขตอุบลราชธานี",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-7-10",
    "no": 7,
    "mainUnit": "วิทยาเขตแพร่",
    "unitName": "วิทยาเขตแพร่",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      false,
      false,
      true,
      false,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 6,
    "percentage": 60
  },
  {
    "id": "sod-8-11",
    "no": 8,
    "mainUnit": "วิทยาเขตสุรินทร์",
    "unitName": "วิทยาเขตสุรินทร์",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-9-12",
    "no": 9,
    "mainUnit": "วิทยาเขตพะเยา",
    "unitName": "วิทยาเขตพะเยา",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-10-13",
    "no": 10,
    "mainUnit": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "unitName": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      false,
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-11-14",
    "no": 11,
    "mainUnit": "วิทยาเขตนครสวรรค์",
    "unitName": "วิทยาเขตนครสวรรค์",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 6,
    "percentage": 60
  },
  {
    "id": "sod-12-15",
    "no": 12,
    "mainUnit": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "unitName": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-13-16",
    "no": 13,
    "mainUnit": "วิทยาลัยสงฆ์เลย",
    "unitName": "วิทยาลัยสงฆ์เลย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      false,
      true,
      true,
      true,
      false,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 6,
    "percentage": 60
  },
  {
    "id": "sod-14-17",
    "no": 14,
    "mainUnit": "วิทยาลัยสงฆ์นครพนม",
    "unitName": "วิทยาลัยสงฆ์นครพนม",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-15-18",
    "no": 15,
    "mainUnit": "วิทยาลัยสงฆ์ลำพูน",
    "unitName": "วิทยาลัยสงฆ์ลำพูน",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-16-19",
    "no": 16,
    "mainUnit": "วิทยาลัยสงฆ์พุทธชินราช",
    "unitName": "วิทยาลัยสงฆ์พุทธชินราช",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-17-20",
    "no": 17,
    "mainUnit": "วิทยาลัยสงฆ์บุรีรัมย์",
    "unitName": "วิทยาลัยสงฆ์บุรีรัมย์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-18-21",
    "no": 18,
    "mainUnit": "วิทยาลัยสงฆ์ปัตตานี",
    "unitName": "วิทยาลัยสงฆ์ปัตตานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-19-22",
    "no": 19,
    "mainUnit": "วิทยาลัยสงฆ์พุทธโสธร",
    "unitName": "วิทยาลัยสงฆ์พุทธโสธร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-20-23",
    "no": 20,
    "mainUnit": "วิทยาลัยสงฆ์นครลำปาง",
    "unitName": "วิทยาลัยสงฆ์นครลำปาง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-21-24",
    "no": 21,
    "mainUnit": "วิทยาลัยสงฆ์เชียงราย",
    "unitName": "วิทยาลัยสงฆ์เชียงราย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-22-25",
    "no": 22,
    "mainUnit": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "unitName": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-23-26",
    "no": 23,
    "mainUnit": "วิทยาลัยสงฆ์ราชบุรี",
    "unitName": "วิทยาลัยสงฆ์ราชบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-24-27",
    "no": 24,
    "mainUnit": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "unitName": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      false
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-25-28",
    "no": 25,
    "mainUnit": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "unitName": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-26-29",
    "no": 26,
    "mainUnit": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "unitName": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-27-30",
    "no": 27,
    "mainUnit": "วิทยาลัยสงฆ์ชัยภูมิ",
    "unitName": "วิทยาลัยสงฆ์ชัยภูมิ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-28-31",
    "no": 28,
    "mainUnit": "วิทยาลัยสงฆ์พิจิตร",
    "unitName": "วิทยาลัยสงฆ์พิจิตร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-29-32",
    "no": 29,
    "mainUnit": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "unitName": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      false,
      true,
      false,
      true,
      false,
      true,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-30-33",
    "no": 30,
    "mainUnit": "วิทยาลัยสงฆ์ระยอง",
    "unitName": "วิทยาลัยสงฆ์ระยอง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      false
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-31-34",
    "no": 31,
    "mainUnit": "วิทยาลัยสงฆ์มหาสารคาม",
    "unitName": "วิทยาลัยสงฆ์มหาสารคาม",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-32-35",
    "no": 32,
    "mainUnit": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "unitName": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-33-36",
    "no": 33,
    "mainUnit": "วิทยาลัยสงฆ์อุทัยธานี",
    "unitName": "วิทยาลัยสงฆ์อุทัยธานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-34-37",
    "no": 34,
    "mainUnit": "วิทยาลัยสงฆ์เพชรบุรี",
    "unitName": "วิทยาลัยสงฆ์เพชรบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-35-38",
    "no": 35,
    "mainUnit": "วิทยาลัยสงฆ์ชลบุรี",
    "unitName": "วิทยาลัยสงฆ์ชลบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      false,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 50
  },
  {
    "id": "sod-36-39",
    "no": 36,
    "mainUnit": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "unitName": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-37-40",
    "no": 37,
    "mainUnit": "วิทยาลัยสงฆ์จันทบุรี",
    "unitName": "วิทยาลัยสงฆ์จันทบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-38-41",
    "no": 38,
    "mainUnit": "วิทยาลัยสงฆ์กำแพงเพชร",
    "unitName": "วิทยาลัยสงฆ์กำแพงเพชร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-39-42",
    "no": 39,
    "mainUnit": "วิทยาลัยสงฆ์ตาก",
    "unitName": "วิทยาลัยสงฆ์ตาก",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-40-43",
    "no": 40,
    "mainUnit": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "unitName": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-41-44",
    "no": 41,
    "mainUnit": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "unitName": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "criteria": [
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      true,
      true,
      false
    ],
    "passCount": 5,
    "percentage": 50
  },
  {
    "id": "sod-42-45",
    "no": 42,
    "mainUnit": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "unitName": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "criteria": [
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      true,
      true,
      false
    ],
    "passCount": 5,
    "percentage": 50
  },
  {
    "id": "sod-43-46",
    "no": 43,
    "mainUnit": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "unitName": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "criteria": [
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false,
      false,
      true
    ],
    "passCount": 3,
    "percentage": 30
  },
  {
    "id": "sod-44-47",
    "no": 44,
    "mainUnit": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "unitName": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-45-48",
    "no": 45,
    "mainUnit": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "unitName": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "criteria": [
      false,
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-46-49",
    "no": 46,
    "mainUnit": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "unitName": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-47-50",
    "no": 47,
    "mainUnit": "มหาจุฬาบรรณาคาร",
    "unitName": "มหาจุฬาบรรณาคาร",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-48-51",
    "no": 48,
    "mainUnit": "อาคาร 92 ปี ปัญญานันทะ",
    "unitName": "อาคาร 92 ปี ปัญญานันทะ",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-49-52",
    "no": 49,
    "mainUnit": "กองทุนสวัสดิการภายใน มจร",
    "unitName": "กองทุนสวัสดิการภายใน มจร",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-50-53",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "คณะพุทธศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-50-54",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาพระพุทธศาสนา ( 3 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-50-55",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาศาสนาและปรัชญา ( 2 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-50-56",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาบาลีและสันสกฤต ( 1 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-50-57",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-50-58",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-50-59",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาวิปัสนาภาวนาศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-50-60",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-50-61",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-51-62",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "คณะครุศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-51-63",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาการเทศนา (ป.ทศ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-64",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรสอนศีลธรรมในโรงเรียน (ป.สศ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-51-65",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิทยาการวิจัย (นานาชาติ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 6,
    "percentage": 60
  },
  {
    "id": "sod-51-66",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาภาษาอังกฤษ เฉพาะอาชีพครู (ป.อค.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-67",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาภาษาอังกฤษ เฉพาะอาชีพครู (ป.อค.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-68",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิตวิชาชีพครู (ป.บัณฑิต วิชาชีพครู)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-69",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิต สาขาวิชาการบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-70",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิตชั้นสูง สาขาวิชาการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-51-71",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-72",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการสอนสังคมศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-73",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการสอนภาษาอังกฤษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-74",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการสอนภาษาไทย",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-75",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-76",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการสอนภาษาอังกฤษ (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-77",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการศึกษากับปัญญาประดิษฐ์",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-78",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการบริหารการศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-79",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตร์มหาบัณฑิต สาขาวิชาการสอนสังคมศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-51-80",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรครุศาสตรมหาบัณฑิต สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-52-81",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "คณะมนุษยศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-82",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร หลักสูตรภาษาไทยเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-83",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร หลักสูตรจิตวิทยาการปรึกษาแนวพุทธ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-84",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร หลักสูตร Cert. in ICCP",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-85",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ป.อส.ภาษาอังกฤษเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-86",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร หลักสูตรภาษาไทยสำหรับชาวต่างประเทศ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-87",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "6. หลักสูตรประกาศนียบัตร ป.ทอ.ภาษาและวัฒนธรรมไทยสำหรับชาวอาเซียน",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-88",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร จิตวิทยาการปรึกษาแนวพุทธ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-89",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร พุทธจิตวิทยาประยุกต์เพื่อพัฒนาศักยภาพ (ป.พจ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 40
  },
  {
    "id": "sod-52-90",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพุทธจิตวิทยา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 40
  },
  {
    "id": "sod-52-91",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาภาษาศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-92",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาจิตวิทยาชีวิตและความตาย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-93",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาภาษาไทย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-94",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร M.A. (English) (English Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-52-95",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพุทธจิตวิทยา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 40
  },
  {
    "id": "sod-52-96",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาจิตวิทยาชีวิตและความตาย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-97",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาภาษาศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-52-98",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร Ph.D. (English) (English Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-53-99",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "คณะสังคมศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-53-100",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร การบริหารกิจการคณะสงฆ์ (ป.บส.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-101",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ร.ม. (รัฐศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-102",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร รป.ม. (รัฐประศาสนศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-103",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ม. (นิติศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-53-104",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-105",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-106",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (นวัตกรรมสังคมและวัฒนธรรมสร้างสรรค์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-53-107",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชารัฐศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-108",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชารัฐประศาสนศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-53-109",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-110",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-53-111",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ด. (สาขานิติศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 10,
    "percentage": 100
  },
  {
    "id": "sod-54-112",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "บัณฑิตวิทยาลัย",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-54-113",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 7,
    "percentage": 70
  },
  {
    "id": "sod-54-114",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา) ภาคพิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-115",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-116",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา) พิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-117",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-118",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาสันติศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-119",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาโลกศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-120",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-121",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา) ภาคพิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-122",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-123",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา) ภาคพิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-124",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-54-125",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาสตินวัตกรรมและสันติศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 8,
    "percentage": 80
  },
  {
    "id": "sod-55-126",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-55-127",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร M.A. Buddhist Studies  (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-55-128",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร M.A. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-55-129",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร M.A. Religion and Philosophy (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-55-130",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร M.A. Buddhist Studies (Chinese Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-55-131",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร. Ph.D. Buddhist Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-55-132",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร Ph.D. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "criteria": [
      false,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 9,
    "percentage": 90
  },
  {
    "id": "sod-56-133",
    "no": 56,
    "mainUnit": "วิทยาลัยพระธรรมฑูต",
    "unitName": "วิทยาลัยพระธรรมฑูต",
    "isSubCurriculum": false,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "sod-57-134",
    "no": 57,
    "mainUnit": "ส่วนกลาง",
    "unitName": "ส่วนกลาง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "criteria": [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  }
];

export const DETAILED_WORKLOAD_ITEMS: SubCurriculumSurveyItem[] = [
  {
    "id": "workload-1-4",
    "no": 1,
    "mainUnit": "วิทยาเขตหนองคาย",
    "unitName": "วิทยาเขตหนองคาย",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "มีปริมาณงานที่มาก",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 5,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": []
  },
  {
    "id": "workload-2-5",
    "no": 2,
    "mainUnit": "วิทยาเขตนครศรีธรรมราช",
    "unitName": "วิทยาเขตนครศรีธรรมราช",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-3-6",
    "no": 3,
    "mainUnit": "วิทยาเขตเชียงใหม่",
    "unitName": "วิทยาเขตเชียงใหม่",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 5,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-4-7",
    "no": 4,
    "mainUnit": "วิทยาเขตขอนแก่น",
    "unitName": "วิทยาเขตขอนแก่น",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 5,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-5-8",
    "no": 5,
    "mainUnit": "วิทยาเขตนครราชสีมา",
    "unitName": "วิทยาเขตนครราชสีมา",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 6,
    "adequateCount": 3,
    "inadequateCount": 1,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-6-9",
    "no": 6,
    "mainUnit": "วิทยาเขตอุบลราชธานี",
    "unitName": "วิทยาเขตอุบลราชธานี",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-7-10",
    "no": 7,
    "mainUnit": "วิทยาเขตแพร่",
    "unitName": "วิทยาเขตแพร่",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-8-11",
    "no": 8,
    "mainUnit": "วิทยาเขตสุรินทร์",
    "unitName": "วิทยาเขตสุรินทร์",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 3,
    "inadequateCount": 2,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-9-12",
    "no": 9,
    "mainUnit": "วิทยาเขตพะเยา",
    "unitName": "วิทยาเขตพะเยา",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-10-13",
    "no": 10,
    "mainUnit": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "unitName": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 1,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-11-14",
    "no": 11,
    "mainUnit": "วิทยาเขตนครสวรรค์",
    "unitName": "วิทยาเขตนครสวรรค์",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": []
  },
  {
    "id": "workload-12-15",
    "no": 12,
    "mainUnit": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "unitName": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-13-16",
    "no": 13,
    "mainUnit": "วิทยาลัยสงฆ์เลย",
    "unitName": "วิทยาลัยสงฆ์เลย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-14-17",
    "no": 14,
    "mainUnit": "วิทยาลัยสงฆ์นครพนม",
    "unitName": "วิทยาลัยสงฆ์นครพนม",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-15-18",
    "no": 15,
    "mainUnit": "วิทยาลัยสงฆ์ลำพูน",
    "unitName": "วิทยาลัยสงฆ์ลำพูน",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-16-19",
    "no": 16,
    "mainUnit": "วิทยาลัยสงฆ์พุทธชินราช",
    "unitName": "วิทยาลัยสงฆ์พุทธชินราช",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 3,
    "inadequateCount": 0,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-17-20",
    "no": 17,
    "mainUnit": "วิทยาลัยสงฆ์บุรีรัมย์",
    "unitName": "วิทยาลัยสงฆ์บุรีรัมย์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 3,
    "inadequateCount": 2,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-18-21",
    "no": 18,
    "mainUnit": "วิทยาลัยสงฆ์ปัตตานี",
    "unitName": "วิทยาลัยสงฆ์ปัตตานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 3,
    "inadequateCount": 2,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-19-22",
    "no": 19,
    "mainUnit": "วิทยาลัยสงฆ์พุทธโสธร",
    "unitName": "วิทยาลัยสงฆ์พุทธโสธร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 2,
    "adequateCount": 4,
    "inadequateCount": 1,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-20-23",
    "no": 20,
    "mainUnit": "วิทยาลัยสงฆ์นครลำปาง",
    "unitName": "วิทยาลัยสงฆ์นครลำปาง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-21-24",
    "no": 21,
    "mainUnit": "วิทยาลัยสงฆ์เชียงราย",
    "unitName": "วิทยาลัยสงฆ์เชียงราย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 3,
    "inadequateCount": 2,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-22-25",
    "no": 22,
    "mainUnit": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "unitName": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 2,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-23-26",
    "no": 23,
    "mainUnit": "วิทยาลัยสงฆ์ราชบุรี",
    "unitName": "วิทยาลัยสงฆ์ราชบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-24-27",
    "no": 24,
    "mainUnit": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "unitName": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-25-28",
    "no": 25,
    "mainUnit": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "unitName": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 3,
    "inadequateCount": 1,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-26-29",
    "no": 26,
    "mainUnit": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "unitName": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 1,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-27-30",
    "no": 27,
    "mainUnit": "วิทยาลัยสงฆ์ชัยภูมิ",
    "unitName": "วิทยาลัยสงฆ์ชัยภูมิ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-28-31",
    "no": 28,
    "mainUnit": "วิทยาลัยสงฆ์พิจิตร",
    "unitName": "วิทยาลัยสงฆ์พิจิตร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-29-32",
    "no": 29,
    "mainUnit": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "unitName": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-30-33",
    "no": 30,
    "mainUnit": "วิทยาลัยสงฆ์ระยอง",
    "unitName": "วิทยาลัยสงฆ์ระยอง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-31-34",
    "no": 31,
    "mainUnit": "วิทยาลัยสงฆ์มหาสารคาม",
    "unitName": "วิทยาลัยสงฆ์มหาสารคาม",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 2,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-32-35",
    "no": 32,
    "mainUnit": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "unitName": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-33-36",
    "no": 33,
    "mainUnit": "วิทยาลัยสงฆ์อุทัยธานี",
    "unitName": "วิทยาลัยสงฆ์อุทัยธานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 1,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-34-37",
    "no": 34,
    "mainUnit": "วิทยาลัยสงฆ์เพชรบุรี",
    "unitName": "วิทยาลัยสงฆ์เพชรบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-35-38",
    "no": 35,
    "mainUnit": "วิทยาลัยสงฆ์ชลบุรี",
    "unitName": "วิทยาลัยสงฆ์ชลบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 2,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-36-39",
    "no": 36,
    "mainUnit": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "unitName": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-37-40",
    "no": 37,
    "mainUnit": "วิทยาลัยสงฆ์จันทบุรี",
    "unitName": "วิทยาลัยสงฆ์จันทบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 4,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-38-41",
    "no": 38,
    "mainUnit": "วิทยาลัยสงฆ์กำแพงเพชร",
    "unitName": "วิทยาลัยสงฆ์กำแพงเพชร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-39-42",
    "no": 39,
    "mainUnit": "วิทยาลัยสงฆ์ตาก",
    "unitName": "วิทยาลัยสงฆ์ตาก",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 3,
    "inadequateCount": 0,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-40-43",
    "no": 40,
    "mainUnit": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "unitName": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 3,
    "inadequateCount": 0,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-41-44",
    "no": 41,
    "mainUnit": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "unitName": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 2,
    "adequateCount": 1,
    "inadequateCount": 2,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-42-45",
    "no": 42,
    "mainUnit": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "unitName": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 2,
    "adequateCount": 2,
    "inadequateCount": 0,
    "percentage": 40,
    "issues": []
  },
  {
    "id": "workload-43-46",
    "no": 43,
    "mainUnit": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "unitName": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 0,
    "inadequateCount": 2,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-44-47",
    "no": 44,
    "mainUnit": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "unitName": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 0,
    "inadequateCount": 1,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-45-48",
    "no": 45,
    "mainUnit": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "unitName": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 1,
    "inadequateCount": 0,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-46-49",
    "no": 46,
    "mainUnit": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "unitName": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "-",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 1,
    "inadequateCount": 0,
    "percentage": 20,
    "issues": []
  },
  {
    "id": "workload-47-50",
    "no": 47,
    "mainUnit": "มหาจุฬาบรรณาคาร",
    "unitName": "มหาจุฬาบรรณาคาร",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 3,
    "inadequateCount": 2,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-48-51",
    "no": 48,
    "mainUnit": "อาคาร 92 ปี ปัญญานันทะ",
    "unitName": "อาคาร 92 ปี ปัญญานันทะ",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-49-52",
    "no": 49,
    "mainUnit": "กองทุนสวัสดิการภายใน มจร",
    "unitName": "กองทุนสวัสดิการภายใน มจร",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-50-53",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "คณะพุทธศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-50-54",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาพระพุทธศาสนา ( 3 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-55",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาศาสนาและปรัชญา ( 2 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-56",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาบาลีและสันสกฤต ( 1 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 1,
    "percentage": 0,
    "issues": [
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-57",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 10,
    "adequateCount": 4,
    "inadequateCount": 1,
    "percentage": 80,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-58",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-59",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาวิปัสนาภาวนาศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 10,
    "adequateCount": 4,
    "inadequateCount": 1,
    "percentage": 80,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-60",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-50-61",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-62",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "คณะครุศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-51-63",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาการเทศนา (ป.ทศ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-64",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรสอนศีลธรรมในโรงเรียน (ป.สศ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-51-65",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิทยาการวิจัย (นานาชาติ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-66",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาภาษาอังกฤษ เฉพาะอาชีพครู (ป.อค.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-67",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาภาษาอังกฤษ เฉพาะอาชีพครู (ป.อค.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-68",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิตวิชาชีพครู (ป.บัณฑิต วิชาชีพครู)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-69",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิต สาขาวิชาการบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-70",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิตชั้นสูง สาขาวิชาการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-71",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-72",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาการสอนสังคมศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-73",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาการสอนภาษาอังกฤษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 3,
    "inadequateCount": 0,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-51-74",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาการสอนภาษาไทย",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-75",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-76",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาการสอนภาษาอังกฤษ (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-77",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม.สาขาวิชาการศึกษากับปัญญาประดิษฐ์",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-78",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการบริหารการศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-79",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-80",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร พธ.ม.สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-81",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-82",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-83",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนภาษาไทย",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-84",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 0,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานพัสดุ: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 1"
    ]
  },
  {
    "id": "workload-51-85",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนภาษาอังกฤษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-86",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการบริหารการศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-51-87",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-52-88",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "คณะมนุษยศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-89",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ภาษาไทยเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 10,
    "adequateCount": 3,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-52-90",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรจิตวิทยาการปรึกษาแนวพุทธ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-91",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร Cert. in ICCP",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-92",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรป.อส.ภาษาอังกฤษเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-93",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรภาษาไทยสำหรับชาวต่างประเทศ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 8,
    "adequateCount": 4,
    "inadequateCount": 1,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-52-94",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรป.ทอ.ภาษาและวัฒนธรรมไทยสำหรับชาวอาเซียน",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 10,
    "adequateCount": 3,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-52-95",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรภาษาไทยเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "2",
        "isAdequate": true,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "2",
        "isAdequate": true,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "2",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "2",
        "isAdequate": true,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "2",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 0,
    "adequateCount": 5,
    "inadequateCount": 3,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-52-96",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรจิตวิทยาการปรึกษาแนวพุทธ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-97",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรพุทธจิตวิทยาประยุกต์เพื่อพัฒนาศักยภาพ (ป.พจ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 2,
    "inadequateCount": 3,
    "percentage": 40,
    "issues": []
  },
  {
    "id": "workload-52-98",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพุทธจิตวิทยา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      }
    ],
    "totalStaff": 6,
    "adequateCount": 1,
    "inadequateCount": 3,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-52-99",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาภาษาศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-100",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาจิตวิทยาชีวิตและความตาย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-101",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาภาษาไทย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "2"
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 5,
    "percentage": 200,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: 1",
      "งานจัดซื้อจัดจ้าง: 1",
      "งานอื่นที่เกี่ยวข้อง: 2"
    ]
  },
  {
    "id": "workload-52-102",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร M.A. (English) (English Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 4,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 4,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 11,
    "adequateCount": 2,
    "inadequateCount": 1,
    "percentage": 160,
    "issues": [
      "งานการเงิน: 1"
    ]
  },
  {
    "id": "workload-52-103",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพุทธจิตวิทยา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 2,
        "volume": "0",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "0"
      }
    ],
    "totalStaff": 6,
    "adequateCount": 1,
    "inadequateCount": 3,
    "percentage": 60,
    "issues": []
  },
  {
    "id": "workload-52-104",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาจิตวิทยาชีวิตและความตาย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-105",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาภาษาศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-52-106",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร Ph.D. (English) (English Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 2,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 120,
    "issues": [
      "งานการเงิน: 1"
    ]
  },
  {
    "id": "workload-53-107",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "คณะสังคมศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-53-108",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร การบริหารกิจการคณะสงฆ์ (ป.บส.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 5,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-53-109",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ร.ม. (รัฐศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-53-110",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร รป.ม. (รัฐประศาสนศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-53-111",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ม. (นิติศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-53-112",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "1"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "งานบัญชีเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 3,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": [
      "งานการเงิน: 1",
      "งานบัญชี: งานบัญชีเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร"
    ]
  },
  {
    "id": "workload-53-113",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-53-114",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (นวัตกรรมสังคมและวัฒนธรรมสร้างสรรค์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "งานการเงินเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "งานบัญชีเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": false,
        "isInadequate": true,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 5,
    "adequateCount": 1,
    "inadequateCount": 4,
    "percentage": 20,
    "issues": [
      "งานการเงิน: งานการเงินเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร",
      "งานบัญชี: งานบัญชีเจ้าหน้าที่ 1 คนต้องดูแลทั้ง 3 หลักสูตร ภายใต้หลักสูตรบัณฑิตศึกษา ภาควิชาสังคมวิทยาและมานุษยวิทยา ควรจะแยกแต่ละหลักสูตร"
    ]
  },
  {
    "id": "workload-53-115",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชารัฐศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-53-116",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชารัฐประศาสนศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-53-117",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "ทักษะในการทำงานของผู้ปฎิบัติงานด้านการเงิน คนใหม่ จำเป็นต้องอาศัยระยะเวลาในการเรียนรู้ การทำงานเพิ่มเติม"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "เนื่องจาก ระบบการเงินของมหาวิทยาลัย มีการปรับเปลี่ยนขั้นตอนและวิธีการบ่อย จำเป็นต้องมีเจ้าหน้าที่ผู้ดูแล เรื่องระบบบัญชี มากขึ้นโดยแยกเป็น แต่ละสาขาวิชาฯ"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 0,
    "inadequateCount": 2,
    "percentage": 0,
    "issues": [
      "งานการเงิน: ทักษะในการทำงานของผู้ปฎิบัติงานด้านการเงิน คนใหม่ จำเป็นต้องอาศัยระยะเวลาในการเรียนรู้ การทำงานเพิ่มเติม",
      "งานบัญชี: เนื่องจาก ระบบการเงินของมหาวิทยาลัย มีการปรับเปลี่ยนขั้นตอนและวิธีการบ่อย จำเป็นต้องมีเจ้าหน้าที่ผู้ดูแล เรื่องระบบบัญชี มากขึ้นโดยแยกเป็น แต่ละสาขาวิชาฯ"
    ]
  },
  {
    "id": "workload-53-118",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "ทักษะในการทำงานของผู้ปฎิบัติงานด้านการเงิน คนใหม่ จำเป็นต้องอาศัยระยะเวลาในการเรียนรู้ การทำงานเพิ่มเติม"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": true,
        "issue": "เนื่องจาก ระบบการเงินของมหาวิทยาลัย มีการปรับเปลี่ยนขั้นตอนและวิธีการบ่อย จำเป็นต้องมีเจ้าหน้าที่ผู้ดูแล เรื่องระบบบัญชี มากขึ้นโดยแยกเป็น แต่ละสาขาวิชาฯ"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 1,
    "adequateCount": 0,
    "inadequateCount": 2,
    "percentage": 0,
    "issues": [
      "งานการเงิน: ทักษะในการทำงานของผู้ปฎิบัติงานด้านการเงิน คนใหม่ จำเป็นต้องอาศัยระยะเวลาในการเรียนรู้ การทำงานเพิ่มเติม",
      "งานบัญชี: เนื่องจาก ระบบการเงินของมหาวิทยาลัย มีการปรับเปลี่ยนขั้นตอนและวิธีการบ่อย จำเป็นต้องมีเจ้าหน้าที่ผู้ดูแล เรื่องระบบบัญชี มากขึ้นโดยแยกเป็น แต่ละสาขาวิชาฯ"
    ]
  },
  {
    "id": "workload-53-119",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ด. (สาขานิติศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 5,
    "inadequateCount": 0,
    "percentage": 100,
    "issues": []
  },
  {
    "id": "workload-54-120",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "บัณฑิตวิทยาลัย",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-54-121",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-122",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา) ภาคพิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-123",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-124",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา) พิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-125",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-126",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาสันติศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-127",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาโลกศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-128",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-129",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา) ภาคพิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-130",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา) ภาคปกติ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-131",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา) ภาคพิเศษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-132",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "1",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "ขาดทักษะการทำงาน"
      }
    ],
    "totalStaff": 4,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": [
      "งานการเงิน: ขาดทักษะการทำงาน",
      "งานบัญชี: ขาดทักษะการทำงาน",
      "งานพัสดุ: ขาดทักษะการทำงาน",
      "งานจัดซื้อจัดจ้าง: ขาดทักษะการทำงาน",
      "งานอื่นที่เกี่ยวข้อง: ขาดทักษะการทำงาน"
    ]
  },
  {
    "id": "workload-54-133",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร M.A. Buddhist Studies  (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 3,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-54-134",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร M.A. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 3,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-54-135",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร M.A. Religion and Philosophy (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 3,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-54-136",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร M.A. Buddhist Studies (Chinese Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 3,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-54-137",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร Ph.D. Buddhist Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 3,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-54-138",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร Ph.D. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 2,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "0",
        "isAdequate": false,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 1,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 3,
        "volume": "",
        "isAdequate": true,
        "isInadequate": false,
        "issue": "0"
      }
    ],
    "totalStaff": 7,
    "adequateCount": 4,
    "inadequateCount": 0,
    "percentage": 80,
    "issues": []
  },
  {
    "id": "workload-55-139",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-56-140",
    "no": 56,
    "mainUnit": "วิทยาลัยพระธรรมฑูต",
    "unitName": "วิทยาลัยพระธรรมฑูต",
    "isSubCurriculum": false,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  },
  {
    "id": "workload-57-141",
    "no": 57,
    "mainUnit": "ส่วนกลาง",
    "unitName": "ส่วนกลาง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "dimensions": [
      {
        "name": "งานการเงิน",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานบัญชี",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานพัสดุ",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานจัดซื้อจัดจ้าง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      },
      {
        "name": "งานอื่นที่เกี่ยวข้อง",
        "staffCount": 0,
        "volume": "",
        "isAdequate": false,
        "isInadequate": false,
        "issue": ""
      }
    ],
    "totalStaff": 0,
    "adequateCount": 0,
    "inadequateCount": 0,
    "percentage": 0,
    "issues": []
  }
];

export const DETAILED_SKILL_ITEMS: SubCurriculumSurveyItem[] = [
  {
    "id": "skill-1-4",
    "no": 1,
    "mainUnit": "วิทยาเขตหนองคาย",
    "unitName": "วิทยาเขตหนองคาย",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-2-5",
    "no": 2,
    "mainUnit": "วิทยาเขตนครศรีธรรมราช",
    "unitName": "วิทยาเขตนครศรีธรรมราช",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-3-6",
    "no": 3,
    "mainUnit": "วิทยาเขตเชียงใหม่",
    "unitName": "วิทยาเขตเชียงใหม่",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      false,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-4-7",
    "no": 4,
    "mainUnit": "วิทยาเขตขอนแก่น",
    "unitName": "วิทยาเขตขอนแก่น",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-5-8",
    "no": 5,
    "mainUnit": "วิทยาเขตนครราชสีมา",
    "unitName": "วิทยาเขตนครราชสีมา",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-6-9",
    "no": 6,
    "mainUnit": "วิทยาเขตอุบลราชธานี",
    "unitName": "วิทยาเขตอุบลราชธานี",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-7-10",
    "no": 7,
    "mainUnit": "วิทยาเขตแพร่",
    "unitName": "วิทยาเขตแพร่",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-8-11",
    "no": 8,
    "mainUnit": "วิทยาเขตสุรินทร์",
    "unitName": "วิทยาเขตสุรินทร์",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-9-12",
    "no": 9,
    "mainUnit": "วิทยาเขตพะเยา",
    "unitName": "วิทยาเขตพะเยา",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-10-13",
    "no": 10,
    "mainUnit": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "unitName": "วิทยาเขตบาฬีศึกษาพุทธโฆส นครปฐม",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-11-14",
    "no": 11,
    "mainUnit": "วิทยาเขตนครสวรรค์",
    "unitName": "วิทยาเขตนครสวรรค์",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-12-15",
    "no": 12,
    "mainUnit": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "unitName": "วิทยาเขตนครน่าน เฉลิมพระเกียรติฯ",
    "isSubCurriculum": false,
    "category": "วิทยาเขต",
    "skills": [
      false,
      false,
      true,
      false,
      false,
      true
    ],
    "passCount": 2,
    "percentage": 33.3
  },
  {
    "id": "skill-13-16",
    "no": 13,
    "mainUnit": "วิทยาลัยสงฆ์เลย",
    "unitName": "วิทยาลัยสงฆ์เลย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-14-17",
    "no": 14,
    "mainUnit": "วิทยาลัยสงฆ์นครพนม",
    "unitName": "วิทยาลัยสงฆ์นครพนม",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-15-18",
    "no": 15,
    "mainUnit": "วิทยาลัยสงฆ์ลำพูน",
    "unitName": "วิทยาลัยสงฆ์ลำพูน",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-16-19",
    "no": 16,
    "mainUnit": "วิทยาลัยสงฆ์พุทธชินราช",
    "unitName": "วิทยาลัยสงฆ์พุทธชินราช",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-17-20",
    "no": 17,
    "mainUnit": "วิทยาลัยสงฆ์บุรีรัมย์",
    "unitName": "วิทยาลัยสงฆ์บุรีรัมย์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-18-21",
    "no": 18,
    "mainUnit": "วิทยาลัยสงฆ์ปัตตานี",
    "unitName": "วิทยาลัยสงฆ์ปัตตานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-19-22",
    "no": 19,
    "mainUnit": "วิทยาลัยสงฆ์พุทธโสธร",
    "unitName": "วิทยาลัยสงฆ์พุทธโสธร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-20-23",
    "no": 20,
    "mainUnit": "วิทยาลัยสงฆ์นครลำปาง",
    "unitName": "วิทยาลัยสงฆ์นครลำปาง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-21-24",
    "no": 21,
    "mainUnit": "วิทยาลัยสงฆ์เชียงราย",
    "unitName": "วิทยาลัยสงฆ์เชียงราย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-22-25",
    "no": 22,
    "mainUnit": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "unitName": "วิทยาลัยสงฆ์ศรีสะเกษ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-23-26",
    "no": 23,
    "mainUnit": "วิทยาลัยสงฆ์ราชบุรี",
    "unitName": "วิทยาลัยสงฆ์ราชบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-24-27",
    "no": 24,
    "mainUnit": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "unitName": "วิทยาลัยสงฆ์พุทธปัญญาศรีทวารวดี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      true
    ],
    "passCount": 1,
    "percentage": 16.7
  },
  {
    "id": "skill-25-28",
    "no": 25,
    "mainUnit": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "unitName": "วิทยาลัยสงฆ์พ่อขุนผาเมือง เพชรบูรณ์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-26-29",
    "no": 26,
    "mainUnit": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "unitName": "วิทยาลัยสงฆ์ร้อยเอ็ด",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-27-30",
    "no": 27,
    "mainUnit": "วิทยาลัยสงฆ์ชัยภูมิ",
    "unitName": "วิทยาลัยสงฆ์ชัยภูมิ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      true
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-28-31",
    "no": 28,
    "mainUnit": "วิทยาลัยสงฆ์พิจิตร",
    "unitName": "วิทยาลัยสงฆ์พิจิตร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-29-32",
    "no": 29,
    "mainUnit": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "unitName": "วิทยาลัยสงฆ์สุพรรณบุรีศรีสุวรรณภูมิ",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      false
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-30-33",
    "no": 30,
    "mainUnit": "วิทยาลัยสงฆ์ระยอง",
    "unitName": "วิทยาลัยสงฆ์ระยอง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-31-34",
    "no": 31,
    "mainUnit": "วิทยาลัยสงฆ์มหาสารคาม",
    "unitName": "วิทยาลัยสงฆ์มหาสารคาม",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      false
    ],
    "passCount": 4,
    "percentage": 66.7
  },
  {
    "id": "skill-32-35",
    "no": 32,
    "mainUnit": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "unitName": "วิทยาลัยสงฆ์สุราษฎร์ธานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-33-36",
    "no": 33,
    "mainUnit": "วิทยาลัยสงฆ์อุทัยธานี",
    "unitName": "วิทยาลัยสงฆ์อุทัยธานี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-34-37",
    "no": 34,
    "mainUnit": "วิทยาลัยสงฆ์เพชรบุรี",
    "unitName": "วิทยาลัยสงฆ์เพชรบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-35-38",
    "no": 35,
    "mainUnit": "วิทยาลัยสงฆ์ชลบุรี",
    "unitName": "วิทยาลัยสงฆ์ชลบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      false,
      false,
      false
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-36-39",
    "no": 36,
    "mainUnit": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "unitName": "วิทยาลัยสงฆ์กาญจนบุรี ศรีไพบูลย์",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-37-40",
    "no": 37,
    "mainUnit": "วิทยาลัยสงฆ์จันทบุรี",
    "unitName": "วิทยาลัยสงฆ์จันทบุรี",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-38-41",
    "no": 38,
    "mainUnit": "วิทยาลัยสงฆ์กำแพงเพชร",
    "unitName": "วิทยาลัยสงฆ์กำแพงเพชร",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-39-42",
    "no": 39,
    "mainUnit": "วิทยาลัยสงฆ์ตาก",
    "unitName": "วิทยาลัยสงฆ์ตาก",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-40-43",
    "no": 40,
    "mainUnit": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "unitName": "มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "วิทยาลัยสงฆ์",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-41-44",
    "no": 41,
    "mainUnit": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "unitName": "หน่วยวิทยบริการวัดหงษ์ประดิษฐาราม จ.สงขลา",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-42-45",
    "no": 42,
    "mainUnit": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "unitName": "หน่วยวิทยบริการวัดหมอนไม้ จ.อุตรดิตถ์",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-43-46",
    "no": 43,
    "mainUnit": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "unitName": "หน่วยวิทยบริการวัดกลาง จ.กาฬสินธุ์",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "skills": [
      true,
      true,
      true,
      false,
      true,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-44-47",
    "no": 44,
    "mainUnit": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "unitName": "หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม",
    "isSubCurriculum": false,
    "category": "หน่วยวิทยบริการ",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      false
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-45-48",
    "no": 45,
    "mainUnit": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "unitName": "โรงพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "skills": [
      true,
      false,
      true,
      false,
      false,
      true
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-46-49",
    "no": 46,
    "mainUnit": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "unitName": "สำนักพิมพ์มหาจุฬาลงกรณราชวิทยาลัย",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-47-50",
    "no": 47,
    "mainUnit": "มหาจุฬาบรรณาคาร",
    "unitName": "มหาจุฬาบรรณาคาร",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-48-51",
    "no": 48,
    "mainUnit": "อาคาร 92 ปี ปัญญานันทะ",
    "unitName": "อาคาร 92 ปี ปัญญานันทะ",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-49-52",
    "no": 49,
    "mainUnit": "กองทุนสวัสดิการภายใน มจร",
    "unitName": "กองทุนสวัสดิการภายใน มจร",
    "isSubCurriculum": false,
    "category": "ส่วนงานรัฐวิสาหกิจและกองทุน",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-50-53",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "คณะพุทธศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-50-54",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาพระพุทธศาสนา ( 3 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-50-55",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาศาสนาและปรัชญา ( 2 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-50-56",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตร ภาควิชาบาลีและสันสกฤต ( 1 หลักสูตร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-50-57",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-50-58",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-50-59",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรมหาบัณฑิต สาขาวิชาวิปัสนาภาวนาศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-50-60",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาพระไตรปิฎกศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-50-61",
    "no": 50,
    "mainUnit": "คณะพุทธศาสตร์",
    "unitName": "หลักสูตรพุทธศาสตรดุษฎีบัณฑิต สาขาวิชาศาสนาเปรียบเทียบ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-51-62",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "คณะครุศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-51-63",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาการเทศนา (ป.ทศ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-64",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรสอนศีลธรรมในโรงเรียน (ป.สศ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-51-65",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิทยาการวิจัย (นานาชาติ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-66",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาภาษาอังกฤษ เฉพาะอาชีพครู (ป.อค.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-67",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรวิชาภาษาอังกฤษ เฉพาะอาชีพครู (ป.อค.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-51-68",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิตวิชาชีพครู (ป.บัณฑิต วิชาชีพครู)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-69",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิต สาขาวิชาการบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-70",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตรประกาศนียบัตรบัณฑิตชั้นสูง สาขาวิชาการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-71",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-72",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร  ค.ม. สาขาวิชาการสอนสังคมศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-73",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร  ค.ม. สาขาวิชาการสอนภาษาอังกฤษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-74",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาการสอนภาษาไทย",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-75",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-76",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ม. สาขาวิชาการสอนภาษาอังกฤษ (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-77",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร  ค.ม.สาขาวิชาการศึกษากับปัญญาประดิษฐ์",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-78",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการบริหารการศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-79",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-80",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร พธ.ม.สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-81",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาพุทธบริหารการศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-82",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-83",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนภาษาไทย",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-84",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาจิตวิทยาการศึกษาและการแนะแนว",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-85",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนภาษาอังกฤษ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-86",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการบริหารการศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-51-87",
    "no": 51,
    "mainUnit": "คณะครุศาสตร์",
    "unitName": "หลักสูตร ค.ด. สาขาวิชาการสอนสังคมศึกษา (English program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-52-88",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "คณะมนุษยศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-89",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรภาษาไทยเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-52-90",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรจิตวิทยาการปรึกษาแนวพุทธ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-91",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร Cert. in ICCP",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-92",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรป.อส.ภาษาอังกฤษเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-93",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรภาษาไทยสำหรับชาวต่างประเทศ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-52-94",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรป.ทอ.ภาษาและวัฒนธรรมไทยสำหรับชาวอาเซียน",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-52-95",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ภาษาไทยเพื่อการสื่อสารสากล",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-52-96",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร จิตวิทยาการปรึกษาแนวพุทธ",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-97",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตรพุทธจิตวิทยาประยุกต์เพื่อพัฒนาศักยภาพ (ป.พจ.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-52-98",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพุทธจิตวิทยา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-52-99",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร  พธ.ม. (สาขาวิชาภาษาศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-100",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาจิตวิทยาชีวิตและความตาย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-101",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร  ศศ.ม. (สาขาวิชาภาษาไทย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-52-102",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร M.A. (English) (English Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-52-103",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพุทธจิตวิทยา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-52-104",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาจิตวิทยาชีวิตและความตาย)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-105",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาภาษาศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-52-106",
    "no": 52,
    "mainUnit": "คณะมนุษยศาสตร์",
    "unitName": "หลักสูตร Ph.D. (English) (English Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      false,
      true
    ],
    "passCount": 5,
    "percentage": 83.3
  },
  {
    "id": "skill-53-107",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "คณะสังคมศาสตร์",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-108",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร การบริหารกิจการคณะสงฆ์ (ป.บส.)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-53-109",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ร.ม. (รัฐศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-53-110",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร รป.ม. (รัฐประศาสนศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-111",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ม. (นิติศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-112",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-53-113",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-114",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (นวัตกรรมสังคมและวัฒนธรรมสร้างสรรค์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      false,
      false,
      false,
      true
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-53-115",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ร.ม. (รัฐศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-53-116",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร รป.ม. (รัฐประศาสนศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-117",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ม. (นิติศาสตรมหาบัณฑิต)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-118",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-53-119",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร  ศศ.ม. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-120",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ศศ.ม. (นวัตกรรมสังคมและวัฒนธรรมสร้างสรรค์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      false,
      false,
      false,
      true
    ],
    "passCount": 3,
    "percentage": 50
  },
  {
    "id": "skill-53-121",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชารัฐศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-122",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชารัฐประศาสนศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-123",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาการจัดการเชิงพุทธ)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-53-124",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร ปร.ด. (สาขาวิชาการพัฒนาสังคม)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-53-125",
    "no": 53,
    "mainUnit": "คณะสังคมศาสตร์",
    "unitName": "หลักสูตร น.ด. (สาขานิติศาสตร์)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-54-126",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "บัณฑิตวิทยาลัย",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-127",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      true
    ],
    "passCount": 1,
    "percentage": 16.7
  },
  {
    "id": "skill-54-128",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระพุทธศาสนา",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-129",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาปรัชญา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-130",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-131",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาสันติศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-132",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร ศศ.ม. (สาขาวิชาโลกศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-133",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-134",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพระพุทธศาสนา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-135",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาปรัชญา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-136",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาพุทธนวัตกรรมการสื่อสาร)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-54-137",
    "no": 54,
    "mainUnit": "บัณฑิตวิทยาลัย",
    "unitName": "หลักสูตร พธ.ด. (สาขาวิชาสตินวัตกรรมและสันติศึกษา)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-55-138",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "isSubCurriculum": false,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-55-139",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร  M.A. Buddhist Studies  (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-140",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร M.A. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-141",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร M.A. Religion and Philosophy (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-142",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร  M.A. Buddhist Studies (Chinese Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-143",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร Ph.D. Buddhist Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-144",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร Ph.D. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-145",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร Ph.D. Buddhist Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-55-146",
    "no": 55,
    "mainUnit": "วิทยาลัยพุทธศาสตร์นานาชาติ (IBSC)",
    "unitName": "หลักสูตร Ph.D. Innovative Mindfulness and Peace Studies (International Program)",
    "isSubCurriculum": true,
    "category": "คณะและบัณฑิตวิทยาลัย",
    "skills": [
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "passCount": 6,
    "percentage": 100
  },
  {
    "id": "skill-56-147",
    "no": 56,
    "mainUnit": "วิทยาลัยพระธรรมฑูต",
    "unitName": "วิทยาลัยพระธรรมฑูต",
    "isSubCurriculum": false,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-56-148",
    "no": 56,
    "mainUnit": "วิทยาลัยพระธรรมฑูต",
    "unitName": "หลักสูตร พธ.ม. (สาขาวิชาพระธรรมทูต)",
    "isSubCurriculum": true,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  },
  {
    "id": "skill-57-149",
    "no": 57,
    "mainUnit": "ส่วนกลาง",
    "unitName": "ส่วนกลาง",
    "isSubCurriculum": false,
    "category": "วิทยาลัยพระธรรมฑูตและส่วนกลาง",
    "skills": [
      false,
      false,
      false,
      false,
      false,
      false
    ],
    "passCount": 0,
    "percentage": 0
  }
];
