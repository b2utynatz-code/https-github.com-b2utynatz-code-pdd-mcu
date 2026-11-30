import React, { useState, useMemo } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Users,
  Search,
  Filter,
  AlertCircle,
  BarChart3,
  TrendingUp,
  Download,
  Building2,
  GraduationCap,
  Sparkles,
  BookOpen,
  Laptop,
  Briefcase,
  AlertOctagon,
  FileSpreadsheet,
  ChevronRight,
  Eye,
  Info,
  Layers,
  ArrowUpDown,
  Printer,
  FileText,
  Award,
  CheckSquare,
  Target,
  Landmark,
  ArrowRight,
  ShieldCheck as ShieldIcon
} from 'lucide-react';
import {
  MACRO_SURVEY_UNITS,
  MACRO_SUMMARY_STATS,
  SOD_CRITERIA_STATS,
  WORKLOAD_DIM_STATS,
  TRAINING_AREA_STATS,
  DETAILED_SOD_ITEMS,
  DETAILED_WORKLOAD_ITEMS,
  DETAILED_SKILL_ITEMS,
  MacroUnitSurvey,
  SubCurriculumSurveyItem
} from '../data/macroSurveysData';

interface MacroSurveyDashboardProps {
  onNavigateToDirectory?: (searchKeyword?: string) => void;
}

export const MacroSurveyDashboard: React.FC<MacroSurveyDashboardProps> = ({
  onNavigateToDirectory
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'sod' | 'workload' | 'skills' | 'findings' | 'curricula' | 'executive-summary'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [selectedUnitForDetail, setSelectedUnitForDetail] = useState<MacroUnitSurvey | null>(null);

  // Sorting for the 57 units table
  const [sortField, setSortField] = useState<'no' | 'name' | 'sodPct' | 'workloadPct' | 'skillPct' | 'riskLevel'>('no');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  // Filtered 57 units
  const filteredUnits = useMemo(() => {
    return MACRO_SURVEY_UNITS.filter(unit => {
      const matchSearch =
        unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        unit.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === 'ALL' || unit.category === selectedCategory;
      const matchRisk = selectedRisk === 'ALL' || unit.riskLevel === selectedRisk;
      return matchSearch && matchCategory && matchRisk;
    }).sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];
      if (sortField === 'riskLevel') {
        const riskOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
        valA = riskOrder[a.riskLevel];
        valB = riskOrder[b.riskLevel];
      }
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [searchTerm, selectedCategory, selectedRisk, sortField, sortAsc]);

  // Categories list
  const categories = useMemo(() => {
    return Array.from(new Set(MACRO_SURVEY_UNITS.map(u => u.category)));
  }, []);

  // Qualitative findings list (from workload survey)
  const allFindings = useMemo(() => {
    const list: { unit: string; curriculum: string; category: string; issue: string }[] = [];
    MACRO_SURVEY_UNITS.forEach(u => {
      if (u.issues.length > 0) {
        u.issues.forEach(iss => {
          list.push({
            unit: u.name,
            curriculum: iss.includes(':') ? iss.split(':')[0] : '',
            category: u.category,
            issue: iss
          });
        });
      }
    });
    return list;
  }, []);

  // Export summary to CSV
  const handleExportCSV = () => {
    const headers = [
      'ลำดับ',
      'ส่วนงาน',
      'ประเภท',
      'ร้อยละการแบ่งแยกหน้าที่ (SoD %)',
      'คะแนน SoD (เต็ม 10)',
      'ร้อยละความเพียงพอของบุคลากร (%)',
      'อัตรากำลังรวม (คน)',
      'ร้อยละการพัฒนาทักษะ & อบรม (%)',
      'คะแนนทักษะ (เต็ม 6)',
      'ระดับความเสี่ยงตรวจสอบ',
      'ข้อจำกัดและปัญหาที่พบ'
    ];

    const rows = filteredUnits.map(u => [
      u.no,
      `"${u.name}"`,
      `"${u.category}"`,
      u.sodPct,
      u.sodScore,
      u.workloadPct,
      u.workloadStaff,
      u.skillPct,
      u.skillScore,
      u.riskLevel,
      `"${u.issues.join(' | ').replace(/"/g, '""')}"`
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `MCU_Audit_3D_Survey_Analysis_57Units_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false); // default descending for metrics
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in" id="macro-survey-dashboard">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-pink-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md border border-pink-500/20 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-96 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-pink-500/20 text-pink-300 font-semibold text-xs border border-pink-400/30">
                ผลการประมวลผลข้อมูลสำรวจ 3 มิติ (ชุดล่าสุด)
              </span>
              <span className="text-xs text-pink-200/80">
                สำนักงานตรวจสอบภายใน มจร • ครอบคลุม 57 ส่วนงานหลัก + หลักสูตรบัณฑิตศึกษา
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
              รายงานวิเคราะห์ผลสำรวจ: การแบ่งแยกหน้าที่ • ภาระงาน & ความเพียงพอ • การพัฒนาทักษะ
            </h1>
            <p className="text-xs sm:text-sm text-pink-100/90 font-body leading-relaxed">
              การประเมินสถานะการควบคุมภายในและการบริหารจัดการอัตรากำลังผู้ปฏิบัติงานด้านการเงิน บัญชี พัสดุ และจัดซื้อจัดจ้าง
              เพื่อสนับสนุนการจัดทำแผนการตรวจสอบและให้ข้อเสนอแนะเชิงป้องกันแก่ฝ่ายบริหารมหาวิทยาลัย
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveSubTab('executive-summary')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
              title="เปิดอ่านบทสรุปสำหรับผู้บริหารและคณะกรรมการตรวจสอบ"
            >
              <Award className="w-4 h-4 text-slate-950" />
              <span>บทสรุปผู้บริหาร</span>
            </button>
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition cursor-pointer backdrop-blur-sm"
              title="ส่งออกผลวิเคราะห์ 57 ส่วนงานเป็นไฟล์ CSV"
            >
              <Download className="w-4 h-4 text-pink-300" />
              <span>ส่งออก CSV (57 ส่วนงาน)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-pink-700 hover:bg-pink-800 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
              title="พิมพ์รายงานสรุปผลการวิเคราะห์"
            >
              <Printer className="w-4 h-4" />
              <span>พิมพ์รายงานสรุป</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards: 3 Survey Dimensions + Risk Level */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: SoD */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              1. การแบ่งแยกหน้าที่ (SoD)
            </span>
            <div className="w-9 h-9 rounded-lg bg-pink-50 text-pink-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {MACRO_SUMMARY_STATS.avgSodPct}%
            </span>
            <span className="text-xs text-slate-500 font-body">ค่าเฉลี่ย 10 เกณฑ์</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                MACRO_SUMMARY_STATS.avgSodPct >= 80 ? 'bg-emerald-500' : 'bg-pink-600'
              }`}
              style={{ width: `${MACRO_SUMMARY_STATS.avgSodPct}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs text-slate-600 font-body flex items-center justify-between">
            <span>เกณฑ์ควบคุมสิทธิ์ MIS:</span>
            <span className="font-semibold text-pink-900">{SOD_CRITERIA_STATS[9]?.percentage}% ปฏิบัติได้</span>
          </p>
        </div>

        {/* Metric 2: Workload Adequacy */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              2. ความเพียงพออัตรากำลัง
            </span>
            <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-800 tracking-tight">
              {MACRO_SUMMARY_STATS.avgWorkloadPct}%
            </span>
            <span className="text-xs text-rose-800 font-medium font-body">(จุดวิกฤต &lt; 50%)</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-700 transition-all duration-500"
              style={{ width: `${MACRO_SUMMARY_STATS.avgWorkloadPct}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs text-slate-600 font-body flex items-center justify-between">
            <span>ส่วนงานที่ระบุว่า "ไม่เพียงพอ":</span>
            <span className="font-bold text-rose-800">26 ส่วนงาน</span>
          </p>
        </div>

        {/* Metric 3: Skills & Training */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              3. การพัฒนาทักษะ & อบรม
            </span>
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {MACRO_SUMMARY_STATS.avgSkillPct}%
            </span>
            <span className="text-xs text-slate-500 font-body">จาก 6 ด้านทักษะ</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-500"
              style={{ width: `${MACRO_SUMMARY_STATS.avgSkillPct}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs text-slate-600 font-body flex items-center justify-between">
            <span>มีแผนพัฒนา IDP รายบุคคล:</span>
            <span className="font-semibold text-slate-700">{TRAINING_AREA_STATS[4]?.percentage}%</span>
          </p>
        </div>

        {/* Metric 4: Risk Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              ระดับความเสี่ยงตรวจสอบ
            </span>
            <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-rose-600">{MACRO_SUMMARY_STATS.highRiskCount}</span>
              <span className="text-[10px] text-slate-600 font-medium">เสี่ยงสูง (High)</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-black text-amber-800">{MACRO_SUMMARY_STATS.mediumRiskCount}</span>
              <span className="text-[10px] text-slate-600 font-medium">ปานกลาง</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-black text-emerald-800">{MACRO_SUMMARY_STATS.lowRiskCount}</span>
              <span className="text-[10px] text-slate-600 font-medium">เสี่ยงต่ำ (ดี)</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-rose-800 font-body font-medium flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
            <span>26 ส่วนงานต้องการมาตรการเร่งด่วน</span>
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 p-1.5 shadow-xs flex items-center gap-1 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveSubTab('executive-summary')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'executive-summary'
              ? 'bg-gradient-to-r from-amber-600 via-pink-700 to-rose-700 text-white shadow-sm'
              : 'text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200'
          }`}
        >
          <Award className="w-4 h-4 text-amber-500" />
          <span>บทสรุปสำหรับผู้บริหาร (Executive Briefing)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('overview')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'overview'
              ? 'bg-pink-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>ตารางคะแนน 57 ส่วนงาน (Scorecard)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('sod')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'sod'
              ? 'bg-pink-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>มิติ 1: การแบ่งแยกหน้าที่ (SoD 10 มิติ)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('workload')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'workload'
              ? 'bg-pink-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>มิติ 2: ภาระงาน & ความเพียงพอ (5 ด้าน)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('skills')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'skills'
              ? 'bg-pink-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>มิติ 3: การพัฒนาความรู้ & ทักษะ (6 ด้าน)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('findings')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'findings'
              ? 'bg-pink-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>เสียงสะท้อน & ปัญหาอุปสรรคจริง ({allFindings.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('curricula')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
            activeSubTab === 'curricula'
              ? 'bg-pink-700 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>ข้อมูลระดับหลักสูตร ({DETAILED_WORKLOAD_ITEMS.length})</span>
        </button>
      </div>

      {/* SUB-TAB 1: Overview Scorecard of 57 Units */}
      {activeSubTab === 'overview' && (
        <div className="space-y-4">
          {/* Controls: Search, Category, Risk Filter */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="ค้นหาชื่อส่วนงาน หรือกลุ่มส่วนงาน..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-pink-600 bg-slate-50/50"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-pink-600"
              >
                <option value="ALL">กลุ่มส่วนงานทั้งหมด ({categories.length})</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={selectedRisk}
                onChange={e => setSelectedRisk(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-pink-600"
              >
                <option value="ALL">ทุกระดับความเสี่ยง</option>
                <option value="HIGH">เสี่ยงสูง (High Risk)</option>
                <option value="MEDIUM">เสี่ยงปานกลาง (Medium)</option>
                <option value="LOW">เสี่ยงต่ำ / ควบคุมดี (Low)</option>
              </select>

              <span className="text-xs text-slate-500 font-medium px-2">
                แสดง {filteredUnits.length} / 57 ส่วนงาน
              </span>
            </div>
          </div>

          {/* 57 Units Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                    <th className="py-3 px-3 text-center w-12 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('no')}>
                      <div className="flex items-center justify-center gap-1">
                        <span>#</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-3 px-4 min-w-[200px] cursor-pointer hover:bg-slate-100" onClick={() => handleSort('name')}>
                      <div className="flex items-center gap-1">
                        <span>ส่วนงาน มจร</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-3 px-3 min-w-[130px]">ประเภท</th>
                    <th className="py-3 px-3 text-center cursor-pointer hover:bg-slate-100" onClick={() => handleSort('sodPct')}>
                      <div className="flex items-center justify-center gap-1">
                        <span>SoD (10 ข้อ)</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-3 px-3 text-center cursor-pointer hover:bg-slate-100" onClick={() => handleSort('workloadPct')}>
                      <div className="flex items-center justify-center gap-1">
                        <span>ความเพียงพอ</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-3 px-3 text-center cursor-pointer hover:bg-slate-100" onClick={() => handleSort('skillPct')}>
                      <div className="flex items-center justify-center gap-1">
                        <span>ทักษะ & อบรม</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-3 px-3 text-center cursor-pointer hover:bg-slate-100" onClick={() => handleSort('riskLevel')}>
                      <div className="flex items-center justify-center gap-1">
                        <span>ระดับความเสี่ยง</span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-3 px-3 text-center">ปัญหา/ข้อจำกัด</th>
                    <th className="py-3 px-3 text-center w-20">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-body">
                  {filteredUnits.map(unit => (
                    <tr
                      key={unit.no}
                      onClick={() => setSelectedUnitForDetail(unit)}
                      className="hover:bg-pink-50/40 transition cursor-pointer group"
                    >
                      <td className="py-3 px-3 text-center text-slate-500 font-mono text-xs">
                        {unit.no}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900 font-heading">
                        <div className="flex items-center gap-1.5">
                          <span>{unit.name}</span>
                          {unit.subCount > 0 && (
                            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600">
                              {unit.subCount} หลักสูตร
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-600 text-xs">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
                          {unit.category}
                        </span>
                      </td>
                      {/* SoD Column */}
                      <td className="py-3 px-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`font-bold ${unit.sodPct >= 80 ? 'text-emerald-700' : unit.sodPct >= 60 ? 'text-amber-800' : 'text-rose-800'}`}>
                            {unit.sodPct}%
                          </span>
                          <span className="text-[10px] text-slate-600">
                            ({unit.sodScore}/10 ข้อ)
                          </span>
                        </div>
                      </td>
                      {/* Workload Adequacy Column */}
                      <td className="py-3 px-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`font-bold ${unit.workloadPct >= 80 ? 'text-emerald-700' : unit.workloadPct >= 50 ? 'text-amber-800' : 'text-rose-800'}`}>
                            {unit.workloadPct}%
                          </span>
                          <span className="text-[10px] text-slate-600">
                            {unit.workloadAdequate} เพียงพอ / {unit.workloadInadequate} ไม่พอ
                          </span>
                        </div>
                      </td>
                      {/* Skills Column */}
                      <td className="py-3 px-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`font-bold ${unit.skillPct >= 80 ? 'text-emerald-700' : unit.skillPct >= 50 ? 'text-amber-800' : 'text-rose-800'}`}>
                            {unit.skillPct}%
                          </span>
                          <span className="text-[10px] text-slate-600">
                            ({unit.skillScore}/6 ด้าน)
                          </span>
                        </div>
                      </td>
                      {/* Risk Badge */}
                      <td className="py-3 px-3 text-center">
                        {unit.riskLevel === 'HIGH' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 font-bold text-xs border border-rose-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                            <span>เสี่ยงสูง</span>
                          </span>
                        )}
                        {unit.riskLevel === 'MEDIUM' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold text-xs border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>ปานกลาง</span>
                          </span>
                        )}
                        {unit.riskLevel === 'LOW' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold text-xs border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>เสี่ยงต่ำ</span>
                          </span>
                        )}
                      </td>
                      {/* Issues Count */}
                      <td className="py-3 px-3 text-center">
                        {unit.issues.length > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 font-medium text-[11px]" title={unit.issues.join(' | ')}>
                            <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                            <span>{unit.issues.length} ข้อสังเกต</span>
                          </span>
                        ) : (
                          <span className="text-slate-600 text-xs">-</span>
                        )}
                      </td>
                      {/* Action */}
                      <td className="py-3 px-3 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedUnitForDetail(unit);
                          }}
                          className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-pink-700 hover:text-white text-slate-700 text-xs font-semibold transition cursor-pointer"
                        >
                          ตรวจดู
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SoD 10 Items Breakdown */}
      {activeSubTab === 'sod' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  การวิเคราะห์ความสอดคล้องตามเกณฑ์การแบ่งแยกหน้าที่ (SoD 10 มิติ)
                </h3>
                <p className="text-xs text-slate-500 font-body">
                  อัตราความสอดคล้องตามเกณฑ์มาตรฐานการควบคุมภายใน 10 ข้อ ทั่วทั้ง 57 ส่วนงาน มจร
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-pink-50 text-pink-700 font-bold text-xs border border-pink-200">
                ค่าเฉลี่ยภาพรวม {MACRO_SUMMARY_STATS.avgSodPct}%
              </span>
            </div>

            <div className="space-y-3.5">
              {SOD_CRITERIA_STATS.map(stat => (
                <div key={stat.index} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-800">
                      <span className="font-bold text-pink-700 mr-2">{stat.index}.</span>
                      {stat.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-body text-xs">
                        ({stat.compliantUnits}/{stat.totalUnits} ส่วนงาน)
                      </span>
                      <span className={`font-bold w-14 text-right ${
                        stat.percentage >= 80 ? 'text-emerald-700' : stat.percentage >= 60 ? 'text-amber-800' : 'text-rose-800'
                      }`}>
                        {stat.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        stat.percentage >= 80 ? 'bg-emerald-500' : stat.percentage >= 65 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-amber-50/80 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">ข้อค้นพบสำคัญด้านการแบ่งแยกหน้าที่:</span>
                <p className="mt-1 font-body text-amber-950/90 leading-relaxed">
                  เกณฑ์ที่มีคะแนนการปฏิบัติต่ำที่สุดคือ <strong>ข้อ 8 "มีผู้ปฏิบัติงานสำรองกรณีมีผู้รับผิดชอบไม่อยู่"</strong> และ <strong>ข้อ 9 "มีการทบทวน/ปรับปรุงคำสั่งมอบหมายหน้าที่เป็นปัจจุบัน"</strong>
                  ส่งผลให้เมื่อเจ้าหน้าที่ลาหยุดหรือมีภารกิจ จะเกิดภาวะงานหยุดชะงัก หรือต้องมอบสิทธิ์ให้ผู้อื่นทำแทนโดยไม่มีการควบคุมสิทธิ์ที่รัดกุม
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Workload & Staffing Adequacy */}
      {activeSubTab === 'workload' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  การวิเคราะห์ภาระงานและความเพียงพอของบุคลากรรายด้าน (5 มิติงาน)
                </h3>
                <p className="text-xs text-slate-500 font-body">
                  อัตราส่วนงานที่รายงานว่ามีบุคลากร "เพียงพอ" ต่อปริมาณงานจริง
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-800 font-bold text-xs border border-amber-200">
                ความเพียงพอเฉลี่ย {MACRO_SUMMARY_STATS.avgWorkloadPct}%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
              {WORKLOAD_DIM_STATS.map(dim => (
                <div key={dim.index} className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500">มิติที่ {dim.index}</span>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5">{dim.name}</h4>
                    <div className="mt-3 text-2xl font-black text-slate-800">
                      {dim.adequacyPct}%
                    </div>
                    <span className="text-[11px] text-slate-500 font-body">ความเพียงพอ</span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 space-y-1 text-xs">
                    <div className="flex justify-between text-emerald-800 font-medium">
                      <span>เพียงพอ:</span>
                      <span>{dim.adequateUnits} ส่วน</span>
                    </div>
                    <div className="flex justify-between text-rose-800 font-bold">
                      <span>ไม่เพียงพอ:</span>
                      <span>{dim.inadequateUnits} ส่วน</span>
                    </div>
                    <div className="flex justify-between text-slate-600 font-body pt-1">
                      <span>กำลังคนปฏิบัติ:</span>
                      <span>{dim.totalStaff} คน</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-rose-50/80 border border-rose-200 flex items-start gap-3 text-xs sm:text-sm text-rose-900">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">ข้อสังเกตความเสี่ยงด้านอัตรากำลัง (Staffing Risk):</span>
                <p className="mt-1 font-body text-rose-950/90 leading-relaxed">
                  งานการเงินและงานบัญชีเป็นจุดที่มีการระบุว่า <strong>"ไม่เพียงพอ"</strong> สูงที่สุด โดยเฉพาะในหลักสูตรระดับบัณฑิตศึกษาของคณะต่างๆ
                  ซึ่งพบว่าเจ้าหน้าที่ 1 คน ต้องดูแลงานทั้งการเงิน บัญชี และพัสดุ ครอบคลุมถึง 3 หลักสูตรพร้อมกัน
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: Skills & Training */}
      {activeSubTab === 'skills' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  การวิเคราะห์การพัฒนาความรู้และทักษะของบุคลากร (6 ด้านสมรรถนะ)
                </h3>
                <p className="text-xs text-slate-500 font-body">
                  สัดส่วนส่วนงานที่ได้รับการฝึกอบรมและมีกลไกพัฒนาความรู้ในแต่ละด้าน
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-sky-50 text-sky-800 font-bold text-xs border border-sky-200">
                ความครอบคลุมทักษะ {MACRO_SUMMARY_STATS.avgSkillPct}%
              </span>
            </div>

            <div className="space-y-4">
              {TRAINING_AREA_STATS.map(area => (
                <div key={area.index} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-800">
                      <span className="font-bold text-sky-700 mr-2">{area.index}.</span>
                      {area.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-body text-xs">
                        ({area.trainedUnits}/{area.totalUnits} ส่วนงาน)
                      </span>
                      <span className={`font-bold w-14 text-right ${
                        area.percentage >= 80 ? 'text-emerald-700' : area.percentage >= 60 ? 'text-amber-800' : 'text-rose-800'
                      }`}>
                        {area.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        area.percentage >= 80 ? 'bg-sky-500' : area.percentage >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${area.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-sky-50/80 border border-sky-200 flex items-start gap-3 text-xs sm:text-sm text-sky-950">
              <Laptop className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">ข้อเสนอแนะด้านการฝึกอบรม (Audit Recommendation):</span>
                <p className="mt-1 font-body text-sky-950/90 leading-relaxed">
                  ควรเร่งจัดอบรมหลักสูตรระบบสารสนเทศ MIS / ERP ด้านการเงินและพัสดุ พร้อมทั้งสนับสนุนให้แต่ละส่วนงานจัดทำ
                  <strong>"แผนพัฒนาความรู้รายบุคคล (IDP)"</strong> และส่งเสริมการจัดการความรู้ (KM) ภายในส่วนงาน เพื่อแก้ไขปัญหาทักษะไม่ตรงสายงาน
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: Qualitative Findings & Real Bottlenecks */}
      {activeSubTab === 'findings' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  เสียงสะท้อนและปัญหาอุปสรรคจริงจากแบบสำรวจ (Qualitative Audit Evidence)
                </h3>
                <p className="text-xs text-slate-500 font-body">
                  ข้อความจริงที่ส่วนงานระบุในคอลัมน์ "ปัญหา/ข้อจำกัด" ในแบบสำรวจภาระงานและความเพียงพอ
                </p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200">
                พบข้อจำกัด {allFindings.length} ประเด็น
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {allFindings.map((finding, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2 hover:border-pink-300 transition">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 font-heading">
                      {finding.unit}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-[10px]">
                      {finding.category}
                    </span>
                  </div>
                  <p className="text-xs text-rose-950 font-body bg-rose-50/70 p-2.5 rounded-lg border border-rose-100">
                    "{finding.issue}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 6: Curricula Breakdown Table */}
      {activeSubTab === 'curricula' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  ข้อมูลสำรวจรายหลักสูตรบัณฑิตศึกษาและส่วนงานย่อย ({DETAILED_WORKLOAD_ITEMS.length} รายการ)
                </h3>
                <p className="text-xs text-slate-500 font-body">
                  รายละเอียดข้อมูลรายหลักสูตรภายใต้ คณะพุทธศาสตร์, คณะครุศาสตร์, คณะมนุษยศาสตร์, คณะสังคมศาสตร์, บัณฑิตวิทยาลัย และ IBSC
                </p>
              </div>
            </div>

            <div className="overflow-x-auto max-h-[600px]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="sticky top-0 bg-slate-100 border-b border-slate-200 z-10 text-slate-700">
                  <tr>
                    <th className="py-2.5 px-3 text-center w-12">#</th>
                    <th className="py-2.5 px-3">ส่วนงานหลัก</th>
                    <th className="py-2.5 px-4">ชื่อหลักสูตร / ส่วนงานย่อย</th>
                    <th className="py-2.5 px-3 text-center">ระดับ</th>
                    <th className="py-2.5 px-3 text-center">ความเพียงพอ (%)</th>
                    <th className="py-2.5 px-4">ปัญหา/ข้อจำกัดที่ระบุ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-body">
                  {DETAILED_WORKLOAD_ITEMS.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-pink-50/40">
                      <td className="py-2 px-3 text-center text-slate-600 font-mono text-xs">{idx + 1}</td>
                      <td className="py-2 px-3 font-semibold text-slate-900">{item.mainUnit}</td>
                      <td className="py-2 px-4 text-slate-800">
                        {item.unitName}
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700">
                          {item.isSubCurriculum ? 'หลักสูตรย่อย' : 'หน่วยงานหลัก'}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className={`font-bold ${item.percentage >= 80 ? 'text-emerald-700' : item.percentage >= 50 ? 'text-amber-800' : 'text-rose-800'}`}>
                          {item.percentage}%
                        </span>
                      </td>
                      <td className="py-2 px-4 text-slate-600 text-xs">
                        {item.issues && item.issues.length > 0 ? (
                          <span className="text-rose-900 font-medium">
                            {item.issues.join(' | ')}
                          </span>
                        ) : (
                          <span className="text-slate-600">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB: Executive Summary for University Executives */}
      {activeSubTab === 'executive-summary' && (
        <div className="space-y-6">
          {/* Executive Briefing Document Container */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Document Header Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-pink-950 to-slate-900 text-white p-6 sm:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-pink-400/30 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-md shrink-0 flex items-center justify-center">
                    <img 
                      src="/mcu-logo.png" 
                      alt="ตราสัญลักษณ์ มจร" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30 mb-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>เอกสารรายงานเชิงยุทธศาสตร์เพื่อการบริหาร • เพื่อการตัดสินใจเชิงนโยบาย</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white font-heading">
                      บทสรุปสำหรับผู้บริหาร (Executive Summary)
                    </h2>
                    <p className="text-xs sm:text-sm text-pink-200 mt-1 font-body">
                      รายงานผลการสำรวจและประเมินระบบการเงิน บัญชี พัสดุ และงบประมาณ มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย ประจำปีงบประมาณ พ.ศ. 2569
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-pink-700 hover:bg-pink-600 text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>พิมพ์รายงานสรุปผู้บริหาร</span>
                  </button>
                </div>
              </div>

              {/* Recipient & Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-pink-100 font-body">
                <div>
                  <span className="text-pink-300/80 block font-semibold">กราบเรียน / เรียนเสนอ:</span>
                  <span className="font-bold text-white text-sm">อธิการบดี, รองอธิการบดี และคณะกรรมการตรวจสอบ</span>
                </div>
                <div>
                  <span className="text-pink-300/80 block font-semibold">หน่วยงานผู้จัดทำรายงาน:</span>
                  <span className="font-bold text-white text-sm">ส่วนงานตรวจสอบภายใน (Internal Audit Unit)</span>
                </div>
                <div>
                  <span className="text-pink-300/80 block font-semibold">ขอบเขตการประเมิน:</span>
                  <span className="font-bold text-white text-sm">57 ส่วนงานหลัก • 146 หลักสูตร • บุคลากร 238 รายการ</span>
                </div>
              </div>
            </div>

            {/* Document Body */}
            <div className="p-6 sm:p-10 space-y-8 font-body text-slate-800">
              
              {/* Executive Summary Card: 4 Strategic Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">1. การแบ่งแยกหน้าที่ (SoD)</span>
                  <div className="text-2xl font-black text-pink-700 mt-1">71.1%</div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                    ภาพรวมอยู่ในเกณฑ์พอใช้ แต่มีจุดอ่อนร้ายแรงเรื่อง <strong>ขาดคนปฏิบัติหน้าที่แทน (57.9%)</strong> และคำสั่งไม่เป็นปัจจุบัน
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/60">
                  <span className="text-xs font-bold text-rose-700 uppercase tracking-wider block">2. ความเพียงพออัตรากำลัง</span>
                  <div className="text-2xl font-black text-rose-700 mt-1">47.7%</div>
                  <p className="text-[11px] text-rose-900 mt-1 leading-snug">
                    <strong>วิกฤตความขาดแคลน</strong> เกินกึ่งหนึ่งระบุกำลังคนไม่พอ โดยเฉพาะ 26 ส่วนงาน และหลักสูตรระดับบัณฑิตศึกษา
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/60">
                  <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">3. ทักษะและการพัฒนา</span>
                  <div className="text-2xl font-black text-blue-800 mt-1">67.5%</div>
                  <p className="text-[11px] text-blue-900 mt-1 leading-snug">
                    ระเบียบพัสดุและจัดซื้อจัดจ้างผ่านเกณฑ์ดี แต่ <strong>ขาดแผนพัฒนาตนเอง (IDP) ถึง 49.2%</strong> และขาดทักษะ ERP
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/70">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">4. กลุ่มเสี่ยงสูง (High Risk)</span>
                  <div className="text-2xl font-black text-amber-900 mt-1">26 ส่วนงาน (45.6%)</div>
                  <p className="text-[11px] text-amber-950 mt-1 leading-snug">
                    กลุ่มเป้าหมายเร่งด่วนที่ต้องมีมาตรการบริหารจัดการและบรรเทาความเสี่ยงในระดับนโยบาย
                  </p>
                </div>
              </div>

              {/* Section 1: Executive Overview & Background */}
              <div className="space-y-3 border-t border-slate-200 pt-6">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-xs font-bold">1</span>
                  <span>บทนำและภาพรวมเชิงยุทธศาสตร์ (Strategic Context & Background)</span>
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed indent-6">
                  ตามที่มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย ได้มุ่งเน้นการยกระดับธรรมาภิบาลและความโปร่งใสในการบริหารจัดการการเงิน พัสดุ และงบประมาณ ให้เป็นไปตามพระราชบัญญัติวินัยการเงินการคลังของรัฐ พ.ศ. 2561, พระราชบัญญัติการจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560 และหลักเกณฑ์กระทรวงการคลังว่าด้วยมาตรฐานและหลักเกณฑ์ปฏิบัติการควบคุมภายในสำหรับหน่วยงานของรัฐ พ.ศ. 2561 นั้น
                </p>
                <p className="text-sm text-slate-700 leading-relaxed indent-6">
                  ส่วนงานตรวจสอบภายใน ได้ดำเนินการพัฒนาระบบสารสนเทศและประมวลผลการสำรวจเชิงลึก 3 มิติ ครอบคลุม <strong>57 ส่วนงานหลัก และ 146 หลักสูตร/สาขาวิชา</strong> พร้อมทั้งบูรณาการกับ <strong>ฐานข้อมูลทำเนียบผู้ปฏิบัติงาน 238 รายการ</strong> เพื่อให้ฝ่ายบริหารมหาวิทยาลัยและคณะกรรมการตรวจสอบ มีข้อมูลเชิงประจักษ์ (Data-Driven Evidence) ในการตัดสินใจเชิงนโยบาย ทั้งด้านการจัดสรรอัตรากำลัง การปรับปรุงระบบควบคุมภายใน และการพัฒนาสมรรถนะบุคลากร
                </p>
              </div>

              {/* Section 2: Key Strategic Findings (3 Dimensions) */}
              <div className="space-y-4 border-t border-slate-200 pt-6">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-xs font-bold">2</span>
                  <span>ข้อค้นพบเชิงประจักษ์ 3 มิติหลัก (Empirical Audit Findings)</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Finding 1 */}
                  <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-2.5">
                    <div className="flex items-center gap-2 text-pink-700 font-bold text-sm">
                      <ShieldIcon className="w-5 h-5 shrink-0" />
                      <span>มิติ 1: การแบ่งแยกหน้าที่ (SoD: 71.1%)</span>
                    </div>
                    <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed font-body">
                      <li>
                        <strong>จุดแข็ง:</strong> การเก็บรักษาเงินสดในตู้นิรภัย (84.2%) และการกำหนดสิทธิ์ในระบบสารสนเทศ (80.7%) ปฏิบัติได้ดี
                      </li>
                      <li>
                        <strong>จุดวิกฤต:</strong> เกณฑ์ข้อ 8 เรื่อง <em>การกำหนดผู้ปฏิบัติหน้าที่แทนเป็นลายลักษณ์อักษร</em> ทำได้เพียง <strong>57.9%</strong>
                      </li>
                      <li>
                        <strong>ความเสี่ยง:</strong> เมื่อเจ้าหน้าที่การเงินหรือพัสดุลาป่วย/ลาคลอด งานจะหยุดชะงัก หรือเกิดการมอบรหัสผ่านให้ผู้อื่นทำแทน ซึ่งละเมิดการควบคุมภายในอย่างร้ายแรง
                      </li>
                    </ul>
                  </div>

                  {/* Finding 2 */}
                  <div className="bg-rose-50/60 rounded-xl p-5 border border-rose-200 space-y-2.5">
                    <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                      <Briefcase className="w-5 h-5 shrink-0" />
                      <span>มิติ 2: ความเพียงพออัตรากำลัง (Workload: 47.7%)</span>
                    </div>
                    <ul className="text-xs text-rose-950 space-y-1.5 list-disc list-inside leading-relaxed font-body">
                      <li>
                        <strong>สัดส่วนความขาดแคลน:</strong> ส่วนงานกว่า <strong>52.3%</strong> มีอัตรากำลังไม่เพียงพอต่อภาระงานที่ได้รับมอบหมาย
                      </li>
                      <li>
                        <strong>คอขวดระดับบัณฑิตศึกษา:</strong> พบว่าเจ้าหน้าที่ 1 คน ต้องดูแลการเงิน บัญชี และพัสดุ ควบ <strong>2-3 หลักสูตร</strong> (เช่น พุทธศาสตร์, รัฐศาสตร์, ปรัชญา)
                      </li>
                      <li>
                        <strong>ผลกระทบ:</strong> เอกสารเบิกจ่ายล่าช้า เคลียร์เงินยืมทดรองจ่ายไม่ทันรอบบัญชี และเกิดความอ่อนล้า (Burnout) ของบุคลากร
                      </li>
                    </ul>
                  </div>

                  {/* Finding 3 */}
                  <div className="bg-blue-50/60 rounded-xl p-5 border border-blue-200 space-y-2.5">
                    <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                      <GraduationCap className="w-5 h-5 shrink-0" />
                      <span>มิติ 3: ทักษะและสมรรถนะ (Skills: 67.5%)</span>
                    </div>
                    <ul className="text-xs text-blue-950 space-y-1.5 list-disc list-inside leading-relaxed font-body">
                      <li>
                        <strong>จุดแข็ง:</strong> มีความรู้ความเข้าใจในระเบียบพัสดุและจัดซื้อจัดจ้างภาครัฐสูงถึง 73.7%
                      </li>
                      <li>
                        <strong>ช่องว่างทักษะ:</strong> การจัดทำแผนพัฒนาตนเองรายบุคคล (IDP) ทำได้เพียง <strong>50.8%</strong> (เกือบครึ่งหนึ่งไม่มีแผนพัฒนา)
                      </li>
                      <li>
                        <strong>ระบบ MIS/ERP:</strong> วิทยาลัยสงฆ์และหน่วยวิทยบริการภูมิภาค ยังขาดทักษะการบันทึกบัญชีผ่านระบบคอมพิวเตอร์กองทุน
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Section 3: High-Risk Units Analysis */}
              <div className="space-y-4 border-t border-slate-200 pt-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-xs font-bold">3</span>
                    <span>การจัดลำดับความเสี่ยงและการเฝ้าระวัง 26 ส่วนงานเสี่ยงสูง (High Risk Units)</span>
                  </h3>
                  <span className="text-xs font-bold text-rose-700 bg-rose-100 px-3 py-1 rounded-full">
                    ต้องการการสนับสนุนจากผู้บริหารเร่งด่วน
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  จากการประมวลผลคะแนนถ่วงน้ำหนักรวมทั้ง 3 มิติ พบว่ามี <strong>26 ส่วนงาน (45.6%)</strong> จัดอยู่ในกลุ่ม <strong>ความเสี่ยงสูง (High Risk)</strong> ซึ่งมีลักษณะร่วมคือ: อัตรากำลังต่ำกว่า 40%, มีการควบหน้าที่ระหว่างการเงินและพัสดุ, หรือมีภาระงานล้นมือในระดับหลักสูตร:
                </p>

                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
                        <th className="py-2.5 px-3">ลำดับ</th>
                        <th className="py-2.5 px-3">ส่วนงาน / สถาบัน</th>
                        <th className="py-2.5 px-3">ประเภท</th>
                        <th className="py-2.5 px-2 text-center">SoD</th>
                        <th className="py-2.5 px-2 text-center">กำลังคน</th>
                        <th className="py-2.5 px-2 text-center">ทักษะ</th>
                        <th className="py-2.5 px-3">ประเด็นข้อสังเกตและข้อเสนอแนะ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-body">
                      {MACRO_SURVEY_UNITS.filter(u => u.riskLevel === 'HIGH').slice(0, 10).map((u, i) => (
                        <tr key={u.no} className="hover:bg-rose-50/30">
                          <td className="py-2.5 px-3 font-mono font-bold text-slate-500">{i + 1}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-900">{u.name}</td>
                          <td className="py-2.5 px-3 text-slate-600">{u.category}</td>
                          <td className="py-2.5 px-2 text-center font-bold text-pink-700">{u.sodPct}%</td>
                          <td className="py-2.5 px-2 text-center font-bold text-rose-700">{u.workloadPct}%</td>
                          <td className="py-2.5 px-2 text-center font-bold text-blue-700">{u.skillPct}%</td>
                          <td className="py-2.5 px-3 text-rose-900 text-[11px]">{u.riskReason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="text-right text-[11px] text-slate-500 mt-2 font-body">
                    * แสดงตัวอย่าง 10 ส่วนงานเสี่ยงสูง (สามารถตรวจสอบครบทั้ง 26 ส่วนงานได้ในแท็บ Scorecard)
                  </div>
                </div>
              </div>

              {/* Section 4: Strategic Recommendations & Action Plan */}
              <div className="space-y-4 border-t border-slate-200 pt-6">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-xs font-bold">4</span>
                  <span>ข้อเสนอแนะเชิงนโยบายและแผนที่นำทางสำหรับผู้บริหาร (Strategic Action Roadmap)</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Phase 1 */}
                  <div className="border border-rose-200 bg-rose-50/50 rounded-xl p-4.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-rose-200 text-rose-900">
                        ระยะเร่งด่วน (30 วัน)
                      </span>
                      <Target className="w-4 h-4 text-rose-600" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">
                      1. ทบทวนคำสั่ง SoD และแต่งตั้งผู้ปฏิบัติแทน
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed font-body">
                      สั่งการให้ทุกส่วนงานออกคำสั่งมอบหมายหน้าที่ให้ชัดเจน โดยเฉพาะการแต่งตั้งผู้ปฏิบัติหน้าที่แทน (Backup Person) ที่เป็นลายลักษณ์อักษร และกำหนดให้มีคณะกรรมการตรวจรับพัสดุที่เป็นบุคคลภายนอกงานการเงิน
                    </p>
                  </div>

                  {/* Phase 2 */}
                  <div className="border border-amber-200 bg-amber-50/50 rounded-xl p-4.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-900">
                        ระยะกลาง (90 วัน)
                      </span>
                      <Target className="w-4 h-4 text-amber-700" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">
                      2. ปรับเกลี่ยอัตรากำลัง & แผนพัฒนา IDP
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed font-body">
                      จัดสรรกรอบอัตรากำลังหรือหมุนเวียนเจ้าหน้าที่ช่วยงานในกลุ่ม 26 ส่วนงานเสี่ยงสูง พร้อมทั้งจัดทำแผนพัฒนาตนเอง (IDP) ให้ครอบคลุม 100% โดยเฉพาะหลักสูตรเร่งด่วนสำหรับผู้ไม่ตรงสายงาน
                    </p>
                  </div>

                  {/* Phase 3 */}
                  <div className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-4.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-200 text-emerald-900">
                        ระยะยาว (1 ปี)
                      </span>
                      <Target className="w-4 h-4 text-emerald-700" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">
                      3. Digital Control & Centralized Shared Services
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed font-body">
                      พัฒนาระบบ MIS/ERP บัญชีและการเบิกจ่ายแบบรวมศูนย์ (Centralized Workflow) พร้อมระบบตรวจสอบทานแบบดิจิทัล (Dual-Review Approval) เพื่อลดภาระงานซ้ำซ้อนในระดับหลักสูตรย่อย
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 5: Executive Sign-off */}
              <div className="pt-8 border-t-2 border-slate-900/80 grid grid-cols-1 sm:grid-cols-2 gap-8 text-center text-xs">
                <div className="space-y-6">
                  <p className="font-semibold text-slate-700">ผู้จัดทำและประมวลผลรายงาน</p>
                  <div className="h-10" />
                  <p className="text-slate-900">
                    (......................................................................)<br />
                    นักวิชาการตรวจสอบภายใน<br />
                    ส่วนงานตรวจสอบภายใน มจร
                  </p>
                </div>
                <div className="space-y-6">
                  <p className="font-semibold text-slate-700">ผู้ตรวจทานและเสนอความเห็น</p>
                  <div className="h-10" />
                  <p className="text-slate-900">
                    (......................................................................)<br />
                    ผู้อำนวยการส่วนงานตรวจสอบภายใน<br />
                    มหาวิทยาลัยมหาจุฬาลงกรณราชวิทยาลัย
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* DETAILED UNIT INSPECTION MODAL */}
      {selectedUnitForDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-6">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-pink-100 text-pink-800">
                    ลำดับที่ {selectedUnitForDetail.no} • {selectedUnitForDetail.category}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    selectedUnitForDetail.riskLevel === 'HIGH' ? 'bg-rose-100 text-rose-800' :
                    selectedUnitForDetail.riskLevel === 'MEDIUM' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    ความเสี่ยง {selectedUnitForDetail.riskLevel}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-heading mt-1.5">
                  {selectedUnitForDetail.name}
                </h2>
                <p className="text-xs text-slate-500 font-body mt-0.5">
                  {selectedUnitForDetail.riskReason}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUnitForDetail(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition"
              >
                &times;
              </button>
            </div>

            {/* Scorecard Highlights */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-pink-50/60 rounded-xl p-3 border border-pink-200">
                <span className="text-[11px] font-semibold text-pink-800">SoD (10 ข้อ)</span>
                <div className="text-2xl font-black text-pink-900 mt-0.5">
                  {selectedUnitForDetail.sodPct}%
                </div>
                <span className="text-[10px] text-pink-700">({selectedUnitForDetail.sodScore}/10 ข้อ)</span>
              </div>
              <div className="bg-amber-50/60 rounded-xl p-3 border border-amber-200">
                <span className="text-[11px] font-semibold text-amber-800">ความเพียงพออัตรากำลัง</span>
                <div className="text-2xl font-black text-amber-900 mt-0.5">
                  {selectedUnitForDetail.workloadPct}%
                </div>
                <span className="text-[10px] text-amber-700">กำลังคนรวม {selectedUnitForDetail.workloadStaff} คน</span>
              </div>
              <div className="bg-sky-50/60 rounded-xl p-3 border border-sky-200">
                <span className="text-[11px] font-semibold text-sky-800">ทักษะ & การอบรม</span>
                <div className="text-2xl font-black text-sky-900 mt-0.5">
                  {selectedUnitForDetail.skillPct}%
                </div>
                <span className="text-[10px] text-sky-700">({selectedUnitForDetail.skillScore}/6 ด้าน)</span>
              </div>
            </div>

            {/* 10 SoD Checklist for this unit */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-pink-700" />
                <span>การประเมินการแบ่งแยกหน้าที่ (SoD 10 เกณฑ์)</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {selectedUnitForDetail.sodCriteria.map((compliant, cIdx) => (
                  <div
                    key={cIdx}
                    className={`flex items-start gap-2 p-2.5 rounded-lg border ${
                      compliant ? 'bg-emerald-50/40 border-emerald-200 text-emerald-950' : 'bg-rose-50/50 border-rose-200 text-rose-950'
                    }`}
                  >
                    {compliant ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span className="font-body">
                      {cIdx + 1}. {SOD_CRITERIA_STATS[cIdx]?.name || `เกณฑ์ที่ ${cIdx + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Workload 5 Dimensions for this unit */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-amber-700" />
                <span>ภาระงานและความเพียงพอ 5 ด้านงาน</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                {selectedUnitForDetail.workloadDims.map((dim, dIdx) => (
                  <div key={dIdx} className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
                    <span className="font-bold text-slate-800 block text-[11px]">{dim.name}</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">คนปฏิบัติ: {dim.staffCount}</span>
                    <span className={`inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] font-bold ${
                      dim.isAdequate ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {dim.isAdequate ? 'เพียงพอ' : 'ไม่เพียงพอ'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Issues reported */}
            {selectedUnitForDetail.issues.length > 0 && (
              <div className="bg-rose-50/80 rounded-xl p-4 border border-rose-200 space-y-2">
                <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4 text-rose-600" />
                  <span>ปัญหาและข้อจำกัดที่ส่วนงานระบุ</span>
                </h4>
                <ul className="list-disc list-inside text-xs text-rose-950 font-body space-y-1">
                  {selectedUnitForDetail.issues.map((iss, iIdx) => (
                    <li key={iIdx}>{iss}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Audit Action Button */}
            <div className="pt-2 flex justify-between items-center border-t border-slate-200">
              {onNavigateToDirectory && (
                <button
                  type="button"
                  onClick={() => {
                    const searchKey = selectedUnitForDetail.name;
                    setSelectedUnitForDetail(null);
                    onNavigateToDirectory(searchKey);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-700 hover:text-pink-800 cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  <span>ดูรายชื่อบุคลากรของส่วนงานนี้ในทำเนียบ &rarr;</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedUnitForDetail(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer ml-auto"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
