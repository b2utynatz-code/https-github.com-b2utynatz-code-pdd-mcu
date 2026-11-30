import React, { useMemo, useState } from 'react';
import { Personnel } from '../types';
import { evaluatePersonnelAlignment } from '../utils/educationAlignment';
import { MACRO_SURVEY_UNITS, MacroUnitSurvey } from '../data/macroSurveysData';
import { formatThaiDate } from '../utils/helpers';
import {
  Search,
  Printer,
  Download,
  Share2,
  Check,
  AlertTriangle,
  Building2,
  Users,
  GraduationCap,
  ShieldAlert,
  LayoutList,
  LayoutGrid,
  ArrowUpDown,
  ChevronRight,
  LogIn
} from 'lucide-react';

interface DepartmentSummaryViewProps {
  personnelList: Personnel[];
  isCommitteeShareMode?: boolean;
  onNavigateToDirectory?: (departmentName: string) => void;
  onRequestLogin?: () => void;
  onShowToast?: (msg: string) => void;
}

interface PositionCount {
  title: string;
  count: number;
}

interface DepartmentSummaryRow {
  department: string;
  parentDepartment: string;
  departmentCategory: string;
  staffCount: number;
  positions: PositionCount[];
  directCount: number;
  relatedCount: number;
  nonAlignedCount: number;
  directPct: number;
  alignedOrRelatedPct: number;
  certifiedProcurementCount: number;
  suppliesStaffCount: number;
  recordedTrainingsCount: number;
  staffWithRecordedTraining: number;
  recordedCourses: string[];
  macroUnit?: MacroUnitSurvey;
  macroTrainedCount: number;
  macroSkillPct: number | null;
  riskFlags: {
    insufficientStaff: boolean;
    insufficientLabel: string;
    nonAligned: boolean;
    nonAlignedLabel: string;
    sodOrMultiDuty: boolean;
    sodLabel: string;
    trainingGap: boolean;
    trainingLabel: string;
  };
  riskLevel: 'high' | 'medium' | 'low';
  riskReasons: string[];
}

function normalizeUnitName(name: string): string {
  return (name || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const MACRO_ALIAS_MAP: Record<string, string> = {
  'มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย': 'มหาวชิราลงกรณบาลีเถรวาทราชวิทยาลัย',
  'หน่วยวิทยบริการวัดอนทราราม จ.สมุทรสงคราม': 'หน่วนวิทยบริการวัดดอนทราราม จ.สมุทรสงคราม',
  'กองทุนสวัสดิการภายใน': 'กองทุนสวัสดิการภายใน มจร',
};

function cleanPositionTitle(raw: string): string {
  let s = (raw || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return 'ไม่ระบุตำแหน่ง';

  // Collapse repeated Thai combining marks / typo vowels from source CSVs
  s = s
    .replace(/ั{2,}/g, 'ั')
    .replace(/ิ{2,}/g, 'ิ')
    .replace(/ี{2,}/g, 'ี')
    .replace(/ึ{2,}/g, 'ึ')
    .replace(/ื{2,}/g, 'ื')
    .replace(/ุ{2,}/g, 'ุ')
    .replace(/ู{2,}/g, 'ู')
    .replace(/า{2,}/g, 'า')
    .replace(/นักวิชการ/g, 'นักวิชาการ')
    .replace(/นักวิชากการ/g, 'นักวิชาการ')
    .replace(/นักการจัดการงานทั่วไป/g, 'นักจัดการงานทั่วไป')
    .replace(/นักจัดงานทั่วไป/g, 'นักจัดการงานทั่วไป')
    .replace(/เลขานุการหลักสูตรฯ/g, 'เลขานุการหลักสูตร');

  return s;
}

export const DepartmentSummaryView: React.FC<DepartmentSummaryViewProps> = ({
  personnelList,
  isCommitteeShareMode = false,
  onNavigateToDirectory,
  onRequestLogin,
  onShowToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParentGroup, setSelectedParentGroup] = useState<string>('ALL');
  const [riskFilter, setRiskFilter] = useState<'all' | 'high' | 'insufficient' | 'non_aligned' | 'low'>('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [sortBy, setSortBy] = useState<'risk' | 'department' | 'staffCount' | 'directPct'>('risk');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Lookup map for macro survey units
  const macroUnitMap = useMemo(() => {
    const map = new Map<string, MacroUnitSurvey>();
    MACRO_SURVEY_UNITS.forEach((u) => {
      map.set(normalizeUnitName(u.name), u);
    });
    return map;
  }, []);

  // Aggregate personnel data by department
  const departmentRows = useMemo<DepartmentSummaryRow[]>(() => {
    const groups = new Map<string, Personnel[]>();

    personnelList.forEach((person) => {
      const deptName = normalizeUnitName(person.department) || 'ไม่ระบุส่วนงาน';
      const existing = groups.get(deptName) || [];
      existing.push(person);
      groups.set(deptName, existing);
    });

    const rows: DepartmentSummaryRow[] = [];

    groups.forEach((staff, deptName) => {
      const staffCount = staff.length;
      const first = staff[0];
      const parentDepartment = first?.parentDepartment || first?.departmentCategory || 'ส่วนงานอื่นๆ';
      const departmentCategory = first?.departmentCategory || 'สำนักงานอธิการบดี / ส่วนกลาง';

      // Positions aggregation
      const posMap = new Map<string, number>();
      staff.forEach((p) => {
        const cleanPos = cleanPositionTitle(p.position);
        posMap.set(cleanPos, (posMap.get(cleanPos) || 0) + 1);
      });
      const positions: PositionCount[] = Array.from(posMap.entries())
        .map(([title, count]) => ({ title, count }))
        .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title, 'th'));

      // Alignment stats
      let directCount = 0;
      let relatedCount = 0;
      let nonAlignedCount = 0;

      // Training & duty checks
      let certifiedProcurementCount = 0;
      let suppliesStaffCount = 0;
      let recordedTrainingsCount = 0;
      let staffWithRecordedTraining = 0;
      const coursesSet = new Set<string>();

      let multiDutyCount = 0;
      let sodConflictCount = 0;
      let needsMoreStaffFlag = false;

      staff.forEach((p) => {
        const align = evaluatePersonnelAlignment(p);
        if (align.level === 'direct') directCount++;
        else if (align.level === 'related') relatedCount++;
        else nonAlignedCount++;

        const duties = p.primaryDuties || [];
        if (duties.includes('พัสดุ')) suppliesStaffCount++;
        if (p.isCertifiedProcurement) certifiedProcurementCount++;

        if (Array.isArray(p.trainings) && p.trainings.length > 0) {
          staffWithRecordedTraining++;
          recordedTrainingsCount += p.trainings.length;
          p.trainings.forEach((tr) => {
            if (tr.courseName && tr.courseName.trim()) {
              coursesSet.add(tr.courseName.trim());
            }
          });
        }

        if (duties.length >= 3) multiDutyCount++;
        if (duties.includes('การเงิน') && duties.includes('พัสดุ')) sodConflictCount++;
        if (p.auditStatus === 'ต้องการบุคลากรเพิ่ม') needsMoreStaffFlag = true;
      });

      const directPct = Math.round((directCount / (staffCount || 1)) * 100);
      const alignedOrRelatedPct = Math.round(((directCount + relatedCount) / (staffCount || 1)) * 100);

      // Match macro unit
      const aliasKey = MACRO_ALIAS_MAP[deptName] || deptName;
      const macroUnit = macroUnitMap.get(normalizeUnitName(aliasKey));
      const macroTrainedCount = macroUnit ? macroUnit.skillAreas.filter(Boolean).length : 0;
      const macroSkillPct = macroUnit ? macroUnit.skillPct : null;

      // Risk assessment per department
      const insufficientByMacro = macroUnit ? (macroUnit.workloadPct < 60 || macroUnit.workloadInadequate >= 3) : false;
      const singleStaffHighLoad = staffCount === 1 && (multiDutyCount > 0 || (staff[0]?.primaryDuties?.length || 0) >= 2);
      const insufficientStaff = insufficientByMacro || needsMoreStaffFlag || singleStaffHighLoad;
      let insufficientLabel = '';
      if (insufficientStaff) {
        if (macroUnit && macroUnit.workloadInadequate > 0) {
          insufficientLabel = `บุคลากรไม่เพียงพอ (ไม่พอ ${macroUnit.workloadInadequate}/5 ด้านงาน)`;
        } else if (singleStaffHighLoad) {
          insufficientLabel = 'บุคลากรไม่เพียงพอ (มีเจ้าหน้าที่เพียง 1 คน ควบหลายหน้าที่)';
        } else {
          insufficientLabel = 'บุคลากรไม่เพียงพอต่อภาระงาน';
        }
      }

      const nonAligned = nonAlignedCount > 0;
      const nonAlignedPct = Math.round((nonAlignedCount / (staffCount || 1)) * 100);
      const nonAlignedLabel = nonAligned
        ? `บุคลากรไม่ตรงสายงาน ${nonAlignedCount}/${staffCount} คน (${nonAlignedPct}%)`
        : '';

      const sodWeakByMacro = macroUnit ? macroUnit.sodPct < 70 : false;
      const sodOrMultiDuty = sodConflictCount > 0 || multiDutyCount > 0 || sodWeakByMacro;
      let sodLabel = '';
      if (sodConflictCount > 0) {
        sodLabel = `ควบหน้าที่การเงินและพัสดุ (${sodConflictCount} คน)`;
      } else if (multiDutyCount > 0) {
        sodLabel = `ปฏิบัติงานควบ 3 ด้านขึ้นไป (${multiDutyCount} คน)`;
      } else if (sodWeakByMacro && macroUnit) {
        sodLabel = `เกณฑ์แบ่งแยกหน้าที่ (SoD) ต่ำกว่ามาตรฐาน (${macroUnit.sodPct}%)`;
      }

      const uncertifiedSupplies = suppliesStaffCount > 0 && certifiedProcurementCount === 0;
      const lowMacroSkill = macroSkillPct !== null && macroSkillPct < 60;
      const trainingGap = uncertifiedSupplies || lowMacroSkill;
      let trainingLabel = '';
      if (uncertifiedSupplies) {
        trainingLabel = 'ยังไม่มีผู้ผ่านอบรม พ.ร.บ.พัสดุ 2560';
      } else if (lowMacroSkill && macroSkillPct !== null) {
        trainingLabel = `ความครอบคลุมการอบรมทักษะต่ำ (${macroSkillPct}%)`;
      }

      const riskReasons: string[] = [];
      if (insufficientLabel) riskReasons.push(insufficientLabel);
      if (nonAlignedLabel) riskReasons.push(nonAlignedLabel);
      if (sodLabel) riskReasons.push(sodLabel);
      if (trainingLabel) riskReasons.push(trainingLabel);

      const riskFactorCount = [insufficientStaff, nonAligned, sodOrMultiDuty, trainingGap].filter(Boolean).length;
      let riskLevel: 'high' | 'medium' | 'low' = 'low';
      if (
        (insufficientStaff && nonAligned) ||
        (insufficientStaff && sodOrMultiDuty) ||
        riskFactorCount >= 3 ||
        (directPct < 40 && staffCount >= 2 && (insufficientStaff || sodOrMultiDuty)) ||
        macroUnit?.riskLevel === 'HIGH'
      ) {
        riskLevel = 'high';
      } else if (riskFactorCount >= 1 || macroUnit?.riskLevel === 'MEDIUM') {
        riskLevel = 'medium';
      }

      rows.push({
        department: deptName,
        parentDepartment,
        departmentCategory,
        staffCount,
        positions,
        directCount,
        relatedCount,
        nonAlignedCount,
        directPct,
        alignedOrRelatedPct,
        certifiedProcurementCount,
        suppliesStaffCount,
        recordedTrainingsCount,
        staffWithRecordedTraining,
        recordedCourses: Array.from(coursesSet),
        macroUnit,
        macroTrainedCount,
        macroSkillPct,
        riskFlags: {
          insufficientStaff,
          insufficientLabel,
          nonAligned,
          nonAlignedLabel,
          sodOrMultiDuty,
          sodLabel,
          trainingGap,
          trainingLabel,
        },
        riskLevel,
        riskReasons,
      });
    });

    return rows;
  }, [personnelList, macroUnitMap]);

  // Distinct parent groups for filter dropdown
  const parentGroups = useMemo(() => {
    const set = new Set<string>(departmentRows.map((r) => r.parentDepartment));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'th'));
  }, [departmentRows]);

  // Overall summary KPIs
  const overviewStats = useMemo(() => {
    const totalDepts = departmentRows.length;
    const totalStaff = departmentRows.reduce((acc, r) => acc + r.staffCount, 0);
    const totalDirect = departmentRows.reduce((acc, r) => acc + r.directCount, 0);
    const totalRelated = departmentRows.reduce((acc, r) => acc + r.relatedCount, 0);
    const totalNonAligned = departmentRows.reduce((acc, r) => acc + r.nonAlignedCount, 0);
    const totalCertified = departmentRows.reduce((acc, r) => acc + r.certifiedProcurementCount, 0);
    const totalRecordedTrainings = departmentRows.reduce((acc, r) => acc + r.recordedTrainingsCount, 0);

    const avgDirectPct = totalStaff > 0 ? Math.round((totalDirect / totalStaff) * 100) : 0;
    const avgRelatedPct = totalStaff > 0 ? Math.round((totalRelated / totalStaff) * 100) : 0;
    const avgNonAlignedPct = totalStaff > 0 ? Math.round((totalNonAligned / totalStaff) * 100) : 0;

    const insufficientDepts = departmentRows.filter((r) => r.riskFlags.insufficientStaff).length;
    const nonAlignedDepts = departmentRows.filter((r) => r.riskFlags.nonAligned).length;
    const highRiskDepts = departmentRows.filter((r) => r.riskLevel === 'high').length;

    return {
      totalDepts,
      totalStaff,
      totalDirect,
      totalRelated,
      totalNonAligned,
      avgDirectPct,
      avgRelatedPct,
      avgNonAlignedPct,
      totalCertified,
      totalRecordedTrainings,
      insufficientDepts,
      nonAlignedDepts,
      highRiskDepts,
    };
  }, [departmentRows]);

  // Filtered and sorted rows
  const filteredRows = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return departmentRows
      .filter((r) => {
        if (selectedParentGroup !== 'ALL' && r.parentDepartment !== selectedParentGroup) {
          return false;
        }
        if (riskFilter === 'high' && r.riskLevel !== 'high') return false;
        if (riskFilter === 'insufficient' && !r.riskFlags.insufficientStaff) return false;
        if (riskFilter === 'non_aligned' && !r.riskFlags.nonAligned) return false;
        if (riskFilter === 'low' && r.riskLevel !== 'low') return false;

        if (q) {
          const matchDept = r.department.toLowerCase().includes(q);
          const matchParent = r.parentDepartment.toLowerCase().includes(q);
          const matchPos = r.positions.some((p) => p.title.toLowerCase().includes(q));
          const matchRisk = r.riskReasons.some((reason) => reason.toLowerCase().includes(q));
          if (!matchDept && !matchParent && !matchPos && !matchRisk) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const riskRank = { high: 3, medium: 2, low: 1 };
        let cmp = 0;
        if (sortBy === 'risk') {
          cmp = riskRank[a.riskLevel] - riskRank[b.riskLevel];
          if (cmp === 0) cmp = b.riskReasons.length - a.riskReasons.length;
          if (cmp === 0) return a.department.localeCompare(b.department, 'th');
        } else if (sortBy === 'department') {
          cmp = a.department.localeCompare(b.department, 'th');
        } else if (sortBy === 'staffCount') {
          cmp = a.staffCount - b.staffCount;
        } else if (sortBy === 'directPct') {
          cmp = a.directPct - b.directPct;
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [departmentRows, searchQuery, selectedParentGroup, riskFilter, sortBy, sortAsc]);

  const handleSort = (column: 'risk' | 'department' | 'staffCount' | 'directPct') => {
    if (sortBy === column) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(column);
      setSortAsc(column === 'department');
    }
  };

  const handleCopyCommitteeLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}?view=committee`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      onShowToast?.('คัดลอกลิงก์หน้าสรุปสำหรับคณะกรรมการเรียบร้อยแล้ว');
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      onShowToast?.('ไม่สามารถคัดลอกลิงก์อัตโนมัติได้ กรุณาคัดลอก URL จากแถบที่อยู่');
    }
  };

  const handleExportCSV = () => {
    const headers = [
      'ลำดับ',
      'ส่วนงาน',
      'สังกัด/กลุ่มส่วนงาน',
      'จำนวนเจ้าหน้าที่ (คน)',
      'ตำแหน่งที่มี',
      'จบตรงสายงาน (%)',
      'รายละเอียดวุฒิ (ตรงสาย/ใกล้เคียง/ไม่ตรงสาย)',
      'ข้อมูลการอบรม',
      'ระดับความเสี่ยง',
      'วิเคราะห์ความเสี่ยง',
    ];

    const rows = filteredRows.map((r, idx) => {
      const posStr = r.positions.map((p) => `${p.title} (${p.count})`).join(', ');
      const alignDetail = `ตรงสาย ${r.directCount} / ใกล้เคียง ${r.relatedCount} / ไม่ตรง ${r.nonAlignedCount}`;
      const trainingParts: string[] = [];
      if (r.certifiedProcurementCount > 0) {
        trainingParts.push(`ผ่านอบรม พ.ร.บ.พัสดุ 2560 (${r.certifiedProcurementCount}/${r.staffCount} คน)`);
      }
      if (r.recordedTrainingsCount > 0) {
        trainingParts.push(`บันทึกอบรมเพิ่มเติม ${r.recordedTrainingsCount} หลักสูตร`);
      }
      if (r.macroSkillPct !== null) {
        trainingParts.push(`พัฒนาทักษะ 6 ด้าน ${r.macroSkillPct}%`);
      }
      const trainingStr = trainingParts.length > 0 ? trainingParts.join(' | ') : 'ยังไม่มีข้อมูลการอบรมในระบบ';
      const riskLevelLabel = r.riskLevel === 'high' ? 'สูง' : r.riskLevel === 'medium' ? 'ปานกลาง' : 'ต่ำ/ปกติ';
      const riskStr = r.riskReasons.length > 0 ? r.riskReasons.join(' | ') : 'ปกติ — กำลังคนเพียงพอและสอดคล้องกับภาระงาน';

      return [
        idx + 1,
        `"${r.department.replace(/"/g, '""')}"`,
        `"${r.parentDepartment.replace(/"/g, '""')}"`,
        r.staffCount,
        `"${posStr.replace(/"/g, '""')}"`,
        `${r.directPct}%`,
        `"${alignDetail}"`,
        `"${trainingStr.replace(/"/g, '""')}"`,
        riskLevelLabel,
        `"${riskStr.replace(/"/g, '""')}"`,
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `สรุปผลสำรวจผู้ปฏิบัติงานรายส่วนงาน_มจร_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast?.(`ส่งออกไฟล์ CSV สรุป ${filteredRows.length} ส่วนงานเรียบร้อยแล้ว`);
  };

  const todayFormatted = formatThaiDate(new Date().toISOString().split('T')[0]);

  return (
    <div className="space-y-6">
      {/* Committee Share Top Bar (shown only when opened via ?view=committee without full login) */}
      {isCommitteeShareMode && (
        <div className="bg-slate-900 text-white px-4 py-3 rounded-xl flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-3">
            <img
              src="/mcu-logo.png"
              alt="ตรา มจร"
              className="w-8 h-8 rounded-full bg-white p-0.5 object-contain"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="text-sm font-bold leading-tight">
                มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย · ส่วนงานตรวจสอบภายใน
              </div>
              <div className="text-xs text-slate-300 font-body">
                มุมมองสรุปภาพรวมรายส่วนงานสำหรับคณะกรรมการ (ข้อมูลเชิงสรุป ไม่แสดงข้อมูลส่วนบุคคล)
              </div>
            </div>
          </div>
          {onRequestLogin && (
            <button
              type="button"
              onClick={onRequestLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/20 transition cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>เข้าสู่ระบบผู้ตรวจสอบ</span>
            </button>
          )}
        </div>
      )}

      {/* Official Print Header (Only visible when printing / saving PDF) */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/mcu-logo.png" alt="ตรา มจร" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="text-lg font-bold text-slate-950">
                รายงานสรุปผลการสำรวจผู้ปฏิบัติงานด้านการเงิน บัญชี พัสดุ และงบประมาณ รายส่วนงาน
              </h1>
              <p className="text-xs text-slate-700">
                เสนอคณะกรรมการตรวจสอบและผู้บริหาร มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย · จัดทำโดย ส่วนงานตรวจสอบภายใน
              </p>
            </div>
          </div>
          <div className="text-right text-xs text-slate-600">
            <div>วันที่พิมพ์: {todayFormatted}</div>
            <div>จำนวน {filteredRows.length} ส่วนงาน · {overviewStats.totalStaff} คน</div>
          </div>
        </div>
      </div>

      {/* Screen Header & Share Actions */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-body">
              <span className="font-semibold text-pink-800">ส่วนงานตรวจสอบภายใน มจร</span>
              <span aria-hidden="true">·</span>
              <span>รายงานภาพรวมเสนอคณะกรรมการ</span>
              <span aria-hidden="true">·</span>
              <span>ข้อมูล ณ {todayFormatted}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              สรุปผลสำรวจผู้ปฏิบัติงานและการวิเคราะห์ความเสี่ยงรายส่วนงาน
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-body max-w-3xl">
              ภาพรวมเชิงสรุปของแต่ละส่วนงาน แสดงอัตรากำลัง ตำแหน่งที่มี สัดส่วนผู้จบสาขาตรงสายงาน ประวัติการอบรม และประเด็นความเสี่ยงสำคัญเพื่อใช้ประกอบการพิจารณาของคณะกรรมการ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyCommitteeLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium transition cursor-pointer"
              title="คัดลอกลิงก์หน้าสรุปนี้เพื่อส่งให้คณะกรรมการเปิดดูได้ทันที"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" />
                  <span className="text-emerald-800">คัดลอกลิงก์แล้ว</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-slate-600" />
                  <span>คัดลอกลิงก์แชร์คณะกรรมการ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium transition cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span>ส่งออก CSV</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-pink-700 hover:bg-pink-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>พิมพ์ / บันทึก PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Executive Summary Strip (4 concise clean metric blocks — zero-pill) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>ส่วนงานที่สำรวจทั้งหมด</span>
            <Building2 className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {overviewStats.totalDepts}
            </span>
            <span className="text-xs text-slate-500">ส่วนงาน</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-body">
            ครอบคลุม {parentGroups.length} กลุ่มสังกัดหลัก
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>เจ้าหน้าที่ผู้ปฏิบัติงานรวม</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {overviewStats.totalStaff}
            </span>
            <span className="text-xs text-slate-500">คน</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-body">
            ผ่านอบรม พ.ร.บ.พัสดุ {overviewStats.totalCertified} คน
            {overviewStats.totalRecordedTrainings > 0 && ` · บันทึกอบรม ${overviewStats.totalRecordedTrainings} ครั้ง`}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>จบสาขาตรงสายงานเฉลี่ย</span>
            <GraduationCap className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
              {overviewStats.avgDirectPct}%
            </span>
            <span className="text-xs text-slate-500">({overviewStats.totalDirect} คน)</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-body">
            ใกล้เคียง {overviewStats.avgRelatedPct}% · ไม่ตรงสาย {overviewStats.avgNonAlignedPct}%
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>ส่วนงานที่พบความเสี่ยงสูง</span>
            <ShieldAlert className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-rose-700 tabular-nums">
              {overviewStats.highRiskDepts}
            </span>
            <span className="text-xs text-slate-500">ส่วนงาน</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-body">
            กำลังคนไม่พอ {overviewStats.insufficientDepts} แห่ง · ไม่ตรงสาย {overviewStats.nonAlignedDepts} แห่ง
          </div>
        </div>
      </div>

      {/* Filter & View Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 print:hidden">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อส่วนงาน, ตำแหน่ง หรือประเด็นความเสี่ยง..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50/70 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-pink-600"
            />
          </div>

          {/* Parent Group Filter */}
          <select
            value={selectedParentGroup}
            onChange={(e) => setSelectedParentGroup(e.target.value)}
            aria-label="กรองตามสังกัด"
            className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/70 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-pink-600 cursor-pointer"
          >
            <option value="ALL">ทุกกลุ่มสังกัด ({overviewStats.totalDepts} ส่วนงาน)</option>
            {parentGroups.map((grp) => (
              <option key={grp} value={grp}>
                {grp}
              </option>
            ))}
          </select>

          {/* View Mode Segmented Switch */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>ตารางสรุป</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>การ์ดสรุป</span>
            </button>
          </div>
        </div>

        {/* Interactive Risk Filter Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setRiskFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                riskFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ทั้งหมด ({departmentRows.length})
            </button>
            <button
              type="button"
              onClick={() => setRiskFilter('high')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                riskFilter === 'high'
                  ? 'bg-white text-rose-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ความเสี่ยงสูง ({overviewStats.highRiskDepts})
            </button>
            <button
              type="button"
              onClick={() => setRiskFilter('insufficient')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                riskFilter === 'insufficient'
                  ? 'bg-white text-amber-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              บุคลากรไม่เพียงพอ ({overviewStats.insufficientDepts})
            </button>
            <button
              type="button"
              onClick={() => setRiskFilter('non_aligned')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                riskFilter === 'non_aligned'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              มีผู้จบไม่ตรงสาย ({overviewStats.nonAlignedDepts})
            </button>
            <button
              type="button"
              onClick={() => setRiskFilter('low')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                riskFilter === 'low'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ความเสี่ยงต่ำ / ปกติ
            </button>
          </div>

          <div className="text-xs text-slate-500 font-body">
            แสดงผล <strong className="text-slate-800 tabular-nums">{filteredRows.length}</strong> จาก {departmentRows.length} ส่วนงาน
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredRows.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
          <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto" />
          <div className="text-sm font-semibold text-slate-900">ไม่พบข้อมูลส่วนงานตามเงื่อนไขที่ค้นหา</div>
          <p className="text-xs text-slate-500 font-body">ลองปรับคำค้นหาหรือเลือกตัวกรองความเสี่ยงทั้งหมด</p>
        </div>
      ) : viewMode === 'table' ? (
        /* PRIMARY TABLE VIEW — Optimized for Committee Review & Print */
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] sm:text-xs font-semibold text-slate-600">
                  <th className="py-3 px-3 text-center w-12">ลำดับ</th>
                  <th className="py-3 px-3 min-w-[200px]">
                    <button
                      type="button"
                      onClick={() => handleSort('department')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>ส่วนงาน</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 text-center whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('staffCount')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>เจ้าหน้าที่</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 min-w-[230px]">ตำแหน่งที่มี</th>
                  <th className="py-3 px-3 min-w-[155px]">
                    <button
                      type="button"
                      onClick={() => handleSort('directPct')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>จบตรงสายงาน (%)</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400 print:hidden" />
                    </button>
                  </th>
                  <th className="py-3 px-3 min-w-[190px]">ข้อมูลการอบรม</th>
                  <th className="py-3 px-3 min-w-[240px]">
                    <button
                      type="button"
                      onClick={() => handleSort('risk')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>วิเคราะห์ความเสี่ยง</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400 print:hidden" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm font-body align-top">
                {filteredRows.map((row, idx) => (
                  <tr
                    key={row.department}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      row.riskLevel === 'high' ? 'bg-rose-50/20' : ''
                    }`}
                  >
                    {/* Index */}
                    <td className="py-3.5 px-3 text-center text-slate-500 tabular-nums text-xs">
                      {idx + 1}
                    </td>

                    {/* Department */}
                    <td className="py-3.5 px-3">
                      <div className="font-sans font-semibold text-slate-900 leading-snug">
                        {row.department}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {row.parentDepartment}
                      </div>
                      {!isCommitteeShareMode && onNavigateToDirectory && (
                        <button
                          type="button"
                          onClick={() => onNavigateToDirectory(row.department)}
                          className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-medium text-pink-700 hover:text-pink-900 hover:underline cursor-pointer print:hidden"
                        >
                          <span>ดูรายชื่อในทำเนียบ</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </td>

                    {/* Staff Count */}
                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                      <div className="font-sans font-bold text-slate-900 text-sm sm:text-base tabular-nums">
                        {row.staffCount} คน
                      </div>
                      {row.macroUnit && (
                        <div className={`text-[11px] mt-0.5 ${
                          row.macroUnit.workloadPct < 60 ? 'text-rose-700 font-medium' : 'text-slate-500'
                        }`}>
                          เพียงพอ {row.macroUnit.workloadPct}%
                        </div>
                      )}
                    </td>

                    {/* Positions */}
                    <td className="py-3.5 px-3 text-xs text-slate-700 leading-relaxed">
                      {row.positions.map((pos, pIdx) => (
                        <span key={pos.title}>
                          {pIdx > 0 && <span className="text-slate-400 mx-1.5">·</span>}
                          <span>{pos.title}</span>
                          <span className="text-slate-500 tabular-nums ml-1">({pos.count})</span>
                        </span>
                      ))}
                    </td>

                    {/* Direct Major Alignment % */}
                    <td className="py-3.5 px-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-sans font-bold text-sm tabular-nums ${
                            row.directPct >= 70
                              ? 'text-emerald-700'
                              : row.directPct >= 40
                              ? 'text-amber-800'
                              : 'text-rose-700'
                          }`}
                        >
                          {row.directPct}%
                        </span>
                        <span className="text-[11px] text-slate-500 tabular-nums">
                          ({row.directCount}/{row.staffCount} คน)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                        <div
                          className={`h-full rounded-full ${
                            row.directPct >= 70
                              ? 'bg-emerald-600'
                              : row.directPct >= 40
                              ? 'bg-amber-500'
                              : 'bg-rose-600'
                          }`}
                          style={{ width: `${row.directPct}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        ใกล้เคียง {row.relatedCount} · ไม่ตรง {row.nonAlignedCount}
                      </div>
                    </td>

                    {/* Training Info */}
                    <td className="py-3.5 px-3 text-xs text-slate-700 space-y-1">
                      <div>
                        {row.certifiedProcurementCount > 0 ? (
                          <span className="text-slate-800">
                            อบรม พ.ร.บ.พัสดุ: <strong className="font-semibold text-emerald-800">{row.certifiedProcurementCount}/{row.staffCount} คน</strong>
                          </span>
                        ) : (
                          <span className="text-slate-500">ยังไม่มีผู้ขึ้นทะเบียนอบรมพัสดุ</span>
                        )}
                      </div>
                      {row.macroSkillPct !== null && (
                        <div className="text-[11px] text-slate-600">
                          พัฒนาทักษะ 6 ด้าน: <strong className="text-slate-800">{row.macroSkillPct}%</strong> ({row.macroTrainedCount}/6 ด้าน)
                        </div>
                      )}
                      {row.recordedTrainingsCount > 0 && (
                        <div className="text-[11px] text-pink-800">
                          อบรมเพิ่มเติม {row.recordedTrainingsCount} รายการ
                          {row.recordedCourses.length > 0 && (
                            <span className="text-slate-600">
                              {' '}({row.recordedCourses.slice(0, 2).join(', ')}{row.recordedCourses.length > 2 ? ' ฯลฯ' : ''})
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Risk Analysis */}
                    <td className="py-3.5 px-3 text-xs">
                      <div className="flex items-center gap-1.5 font-sans font-semibold mb-1">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            row.riskLevel === 'high'
                              ? 'bg-rose-600'
                              : row.riskLevel === 'medium'
                              ? 'bg-amber-500'
                              : 'bg-emerald-600'
                          }`}
                        />
                        <span
                          className={
                            row.riskLevel === 'high'
                              ? 'text-rose-800'
                              : row.riskLevel === 'medium'
                              ? 'text-amber-900'
                              : 'text-emerald-800'
                          }
                        >
                          {row.riskLevel === 'high'
                            ? 'ความเสี่ยงสูง'
                            : row.riskLevel === 'medium'
                            ? 'ความเสี่ยงปานกลาง'
                            : 'ความเสี่ยงต่ำ / ปกติ'}
                        </span>
                      </div>
                      {row.riskReasons.length > 0 ? (
                        <ul className="space-y-0.5 text-slate-700 leading-snug">
                          {row.riskReasons.map((reason, rIdx) => (
                            <li key={rIdx}>• {reason}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-slate-600">กำลังคนเพียงพอและสอดคล้องกับภาระงาน</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* COMPACT CARD VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRows.map((row) => (
            <div
              key={row.department}
              className={`bg-white rounded-xl border p-5 space-y-3.5 ${
                row.riskLevel === 'high' ? 'border-rose-200' : 'border-slate-200'
              }`}
            >
              {/* Card Header: Title + Quiet 1-line kicker */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-500 font-body">
                    {row.parentDepartment} <span aria-hidden="true">·</span> {row.staffCount} คน
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5 leading-snug">
                    {row.department}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center justify-end gap-1.5 text-xs font-semibold">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        row.riskLevel === 'high'
                          ? 'bg-rose-600'
                          : row.riskLevel === 'medium'
                          ? 'bg-amber-500'
                          : 'bg-emerald-600'
                      }`}
                    />
                    <span
                      className={
                        row.riskLevel === 'high'
                          ? 'text-rose-800'
                          : row.riskLevel === 'medium'
                          ? 'text-amber-900'
                          : 'text-emerald-800'
                      }
                    >
                      {row.riskLevel === 'high' ? 'เสี่ยงสูง' : row.riskLevel === 'medium' ? 'ปานกลาง' : 'ปกติ'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    ตรงสาย {row.directPct}%
                  </div>
                </div>
              </div>

              {/* Positions */}
              <div className="text-xs text-slate-700 font-body border-t border-slate-100 pt-2.5">
                <span className="font-semibold text-slate-900">ตำแหน่ง: </span>
                {row.positions.map((pos, pIdx) => (
                  <span key={pos.title}>
                    {pIdx > 0 && <span className="text-slate-400 mx-1">·</span>}
                    {pos.title} ({pos.count})
                  </span>
                ))}
              </div>

              {/* Alignment & Training */}
              <div className="grid grid-cols-2 gap-3 text-xs font-body bg-slate-50 rounded-lg p-3">
                <div>
                  <div className="text-slate-500">วุฒิตรงสายงาน</div>
                  <div className="font-semibold text-slate-900 mt-0.5">
                    {row.directPct}% ({row.directCount}/{row.staffCount} คน)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    ใกล้เคียง {row.relatedCount} · ไม่ตรง {row.nonAlignedCount}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">การอบรม</div>
                  <div className="font-semibold text-slate-900 mt-0.5">
                    พัสดุ 2560: {row.certifiedProcurementCount}/{row.staffCount} คน
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {row.macroSkillPct !== null ? `ทักษะ 6 ด้าน ${row.macroSkillPct}%` : `อบรมเพิ่มเติม ${row.recordedTrainingsCount} ครั้ง`}
                  </div>
                </div>
              </div>

              {/* Risk Analysis */}
              <div className="text-xs font-body">
                <span className="font-semibold text-slate-900">วิเคราะห์ความเสี่ยง: </span>
                {row.riskReasons.length > 0 ? (
                  <span className="text-rose-900">{row.riskReasons.join(' · ')}</span>
                ) : (
                  <span className="text-emerald-800">ปกติ — กำลังคนเพียงพอและสอดคล้องกับภาระงาน</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subtle Print Note */}
      <div className="text-[11px] text-slate-500 font-body border-t border-slate-200 pt-3 flex flex-wrap items-center justify-between gap-2">
        <span>
          หมายเหตุ: การประเมิน "จบตรงสายงาน" พิจารณาความสอดคล้องระหว่างสาขาวิชาที่สำเร็จการศึกษากับภาระหน้าที่หลัก (การเงิน บัญชี พัสดุ งบประมาณ)
        </span>
        <span>ส่วนงานตรวจสอบภายใน มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย</span>
      </div>
    </div>
  );
};
