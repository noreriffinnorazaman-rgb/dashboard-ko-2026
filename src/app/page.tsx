"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  Search,
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  ChevronUp,
  ChevronDown,
  Users,
  UserCheck,
  Download,
  Filter,
  RotateCcw,
  GraduationCap,
  Trophy,
  Shield,
  Home,
  Palette,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  FileDown,
  FolderDown,
  Printer,
} from "lucide-react";
import { Student } from "./data";

type SortField = keyof Student;
type SortDir = "asc" | "desc";

const KELAS_OPTIONS = [
  "1 BESTARI","1 DINAMIK","1 KREATIF","1 PROGRESIF",
  "2 BESTARI","2 DINAMIK","2 KREATIF","2 PROGRESIF",
  "3 BESTARI","3 DINAMIK","3 KREATIF","3 PROGRESIF",
  "4 BESTARI","4 DINAMIK","4 KREATIF","4 PROGRESIF",
  "5 BESTARI","5 DINAMIK","5 KREATIF","5 PROGRESIF",
];

const TINGKATAN_OPTIONS = ["1","2","3","4","5"];
const JANTINA_OPTIONS = ["L","P"];

const UNIT_OPTIONS = [
  "BULAN SABIT MERAH MALAYSIA","KADET REMAJA SEKOLAH","KOR KADET POLIS",
  "PERGERAKAN PUTERI ISLAM","PERSEKUTUAN PENGAKAP MALAYSIA",
];

const KELAB_OPTIONS = [
  "AGAMA ISLAM / BAHASA ARAB","ALAM SEKITAR / KITAR SEMULA","BAHASA INGGERIS",
  "BAHASA MELAYU","BAHASA PERANCIS","DOKTOR MUDA","ICT / KOMPUTER",
  "KEMAHIRAN AL-QURAN (KKQ)","KERJAYA","KESENIAN / KEBUDAYAAN /RUKUN NEGARA",
  "KOPERASI SEKOLAH","PENERBANGAN","PENGGUNA","SEJARAH","SPBT",
  "STEM / SOLAR","TVPSS / NILAM","USAHAWAN MUDA/TUNAS NIAGA",
];

const SUKAN_OPTIONS = [
  "BADMINTON","BOLA BALING","BOLA JARING","BOLA SEPAK",
  "BOLA TAMPAR","CATUR","LOMPAT TALI","SILAT","TAEKWONDO",
];

const RUMAH_OPTIONS = ["KEJORA","MARIKH","MUSYTARI","NEPTUNE"];

const RUMAH_COLORS: Record<string, string> = {
  KEJORA: "bg-yellow-100 text-yellow-800 border-yellow-300",
  MARIKH: "bg-red-100 text-red-800 border-red-300",
  MUSYTARI: "bg-orange-100 text-orange-800 border-orange-300",
  NEPTUNE: "bg-blue-100 text-blue-800 border-blue-300",
};

const JANTINA_COLORS: Record<string, string> = {
  L: "bg-sky-100 text-sky-800",
  P: "bg-pink-100 text-pink-800",
};

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${className}`}>
      {children}
    </span>
  );
}

const EMPTY_STUDENT: Omit<Student, "id" | "bil"> = {
  noIc: "",
  nama: "",
  jantina: "L",
  tingkatan: "1",
  kelas: "1 BESTARI",
  unit: UNIT_OPTIONS[0],
  kelab: KELAB_OPTIONS[0],
  sukan: SUKAN_OPTIONS[0],
  rumah: RUMAH_OPTIONS[0],
};

const ITEMS_PER_PAGE_OPTIONS = [20, 50, 100, 200];

export default function DashboardPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = useCallback(async () => {
    try {
      const res = await fetch("/api/students");
      if (res.ok) {
        const data = await res.json();
        setStudents(data);
      }
    } catch (err) {
      console.error("Failed to fetch students:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTingkatan, setFilterTingkatan] = useState("");
  const [filterKelas, setFilterKelas] = useState("");
  const [filterJantina, setFilterJantina] = useState("");
  const [filterUnit, setFilterUnit] = useState("");
  const [filterKelab, setFilterKelab] = useState("");
  const [filterSukan, setFilterSukan] = useState("");
  const [filterRumah, setFilterRumah] = useState("");

  // Sort
  const [sortField, setSortField] = useState<SortField>("nama");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);

  // Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Omit<Student, "id" | "bil">>(EMPTY_STUDENT);
  const [addForm, setAddForm] = useState<Omit<Student, "id" | "bil">>(EMPTY_STUDENT);

  // Delete confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  // Filters panel visibility
  const [showFilters, setShowFilters] = useState(true);

  // Download center
  const [showDownloadCenter, setShowDownloadCenter] = useState(false);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setFilterTingkatan("");
    setFilterKelas("");
    setFilterJantina("");
    setFilterUnit("");
    setFilterKelab("");
    setFilterSukan("");
    setFilterRumah("");
    setCurrentPage(1);
  }, []);

  const filteredStudents = useMemo(() => {
    let result = [...students];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((s) => s.nama.toLowerCase().includes(q) || s.noIc.includes(q));
    }
    if (filterTingkatan) result = result.filter((s) => s.tingkatan === filterTingkatan);
    if (filterKelas) result = result.filter((s) => s.kelas === filterKelas);
    if (filterJantina) result = result.filter((s) => s.jantina === filterJantina);
    if (filterUnit) result = result.filter((s) => s.unit === filterUnit);
    if (filterKelab) result = result.filter((s) => s.kelab === filterKelab);
    if (filterSukan) result = result.filter((s) => s.sukan === filterSukan);
    if (filterRumah) result = result.filter((s) => s.rumah === filterRumah);
    return result;
  }, [students, searchQuery, filterTingkatan, filterKelas, filterJantina, filterUnit, filterKelab, filterSukan, filterRumah]);

  const sortedStudents = useMemo(() => {
    const sorted = [...filteredStudents];
    sorted.sort((a, b) => {
      const aVal = String(a[sortField] ?? "").toLowerCase();
      const bVal = String(b[sortField] ?? "").toLowerCase();
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredStudents, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / itemsPerPage));
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedStudents.slice(start, start + itemsPerPage);
  }, [sortedStudents, currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterTingkatan, filterKelas, filterJantina, filterUnit, filterKelab, filterSukan, filterRumah, itemsPerPage]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp className="w-3 h-3 text-gray-300" />;
    return sortDir === "asc" ? <ChevronUp className="w-3 h-3 text-primary" /> : <ChevronDown className="w-3 h-3 text-primary" />;
  };

  const handleAddStudent = async () => {
    if (!addForm.nama.trim()) return;
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addForm),
      });
      if (res.ok) {
        const newStudent = await res.json();
        setStudents((prev) => [...prev, newStudent]);
        setAddForm(EMPTY_STUDENT);
        setShowAddModal(false);
      }
    } catch (err) {
      console.error("Failed to add student:", err);
    }
  };

  const handleDeleteStudent = async (id: number) => {
    try {
      const res = await fetch(`/api/students?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setStudents((prev) => prev.filter((s) => s.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete student:", err);
    }
    setDeleteConfirmId(null);
  };

  const startEdit = (student: Student) => {
    setEditingId(student.id);
    setEditForm({
      noIc: student.noIc,
      nama: student.nama,
      jantina: student.jantina,
      tingkatan: student.tingkatan,
      kelas: student.kelas,
      unit: student.unit,
      kelab: student.kelab,
      sukan: student.sukan,
      rumah: student.rumah,
    });
  };

  const saveEdit = async () => {
    if (editingId === null) return;
    try {
      const res = await fetch("/api/students", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...editForm }),
      });
      if (res.ok) {
        const updated = await res.json();
        setStudents((prev) =>
          prev.map((s) => (s.id === editingId ? updated : s))
        );
      }
    } catch (err) {
      console.error("Failed to update student:", err);
    }
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  const handleResetData = async () => {
    if (confirm("Adakah anda pasti mahu reset semua data ke asal?")) {
      try {
        const res = await fetch("/api/students/reset", { method: "POST" });
        if (res.ok) {
          await fetchStudents();
        }
      } catch (err) {
        console.error("Failed to reset data:", err);
      }
    }
  };

  const downloadCSV = useCallback((data: Student[], filename: string) => {
    const headers = ["Bil","No IC","Nama","Jantina","Tingkatan","Kelas","Badan Beruniform","Kelab & Persatuan","Sukan & Permainan","Rumah Sukan"];
    const rows = data.map((s, i) => [
      i + 1, s.noIc, s.nama, s.jantina === "L" ? "Lelaki" : "Perempuan", s.tingkatan, s.kelas, s.unit, s.kelab, s.sukan, s.rumah,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.map((c) => `"${c}"`).join(","))].join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename.replace(/[^a-zA-Z0-9_ ]/g, "").replace(/\s+/g, "_") + ".csv";
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const exportCurrentView = () => {
    const parts = ["Data_KO_2026"];
    if (filterTingkatan) parts.push(`Ting${filterTingkatan}`);
    if (filterKelas) parts.push(filterKelas);
    if (filterJantina) parts.push(filterJantina === "L" ? "Lelaki" : "Perempuan");
    if (filterKelab) parts.push(filterKelab);
    if (filterSukan) parts.push(filterSukan);
    if (filterUnit) parts.push(filterUnit);
    if (filterRumah) parts.push(filterRumah);
    if (searchQuery) parts.push(`cari_${searchQuery}`);
    downloadCSV(sortedStudents, parts.join("_"));
  };

  const downloadByCategory = (field: keyof Student, value: string) => {
    const data = students.filter((s) => s[field] === value).sort((a, b) => a.nama.localeCompare(b.nama));
    downloadCSV(data, `${value}_2026`);
  };

  const downloadAllByCategory = (field: keyof Student, options: string[], label: string) => {
    options.forEach((val) => {
      const data = students.filter((s) => s[field] === val).sort((a, b) => a.nama.localeCompare(b.nama));
      if (data.length > 0) downloadCSV(data, `${label}_${val}_2026`);
    });
  };

  const printCurrentView = () => {
    const printContent = sortedStudents.map((s, i) =>
      `<tr><td>${i+1}</td><td>${s.nama}</td><td>${s.jantina === "L" ? "Lelaki" : "Perempuan"}</td><td>${s.tingkatan}</td><td>${s.kelas}</td><td>${s.kelab}</td><td>${s.sukan}</td><td>${s.unit}</td><td>${s.rumah}</td></tr>`
    ).join("");
    const title = activeFiltersCount > 0 ? "Data Kokurikulum 2026 (Ditapis)" : "Data Kokurikulum 2026 (Semua)";
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<html><head><title>${title}</title><style>body{font-family:Arial,sans-serif;font-size:11px;margin:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:4px 8px;text-align:left}th{background:#2563eb;color:#fff}tr:nth-child(even){background:#f0f4f8}h2{color:#1a202c;margin-bottom:8px}p{color:#64748b;font-size:10px;margin-bottom:12px}</style></head><body><h2>${title}</h2><p>Jumlah: ${sortedStudents.length} pelajar &bull; Dicetak: ${new Date().toLocaleString("ms-MY")}</p><table><thead><tr><th>Bil</th><th>Nama</th><th>Jantina</th><th>Ting.</th><th>Kelas</th><th>Kelab & Persatuan</th><th>Sukan & Permainan</th><th>Badan Beruniform</th><th>Rumah Sukan</th></tr></thead><tbody>${printContent}</tbody></table></body></html>`);
    w.document.close();
    w.print();
  };

  // Stats
  const totalStudents = students.length;
  const totalLelaki = students.filter((s) => s.jantina === "L").length;
  const totalPerempuan = students.filter((s) => s.jantina === "P").length;
  const filteredCount = filteredStudents.length;

  const activeFiltersCount = [filterTingkatan, filterKelas, filterJantina, filterUnit, filterKelab, filterSukan, filterRumah, searchQuery].filter(Boolean).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted text-lg font-medium">Memuatkan data pelajar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 text-white shadow-lg">
        <div className="max-w-[1600px] mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2.5">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Dashboard Kokurikulum 2026</h1>
                <p className="text-blue-100 text-sm">Sistem Pengurusan Data Kokurikulum Sekolah</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={exportCurrentView} className="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer">
                <Download className="w-4 h-4" /> Muat Turun Paparan
              </button>
              <button onClick={printCurrentView} className="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer">
                <Printer className="w-4 h-4" /> Cetak
              </button>
              <button onClick={() => setShowDownloadCenter(true)} className="flex items-center gap-2 bg-emerald-500/90 hover:bg-emerald-400 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer">
                <FolderDown className="w-4 h-4" /> Pusat Muat Turun
              </button>
              <button onClick={handleResetData} className="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer">
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 py-6 space-y-5">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="stat-card flex items-center gap-3">
            <div className="bg-blue-100 rounded-lg p-2.5"><Users className="w-5 h-5 text-blue-600" /></div>
            <div>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Jumlah Pelajar</p>
              <p className="text-2xl font-bold text-foreground">{totalStudents}</p>
            </div>
          </div>
          <div className="stat-card flex items-center gap-3">
            <div className="bg-sky-100 rounded-lg p-2.5"><UserCheck className="w-5 h-5 text-sky-600" /></div>
            <div>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Lelaki</p>
              <p className="text-2xl font-bold text-sky-700">{totalLelaki}</p>
            </div>
          </div>
          <div className="stat-card flex items-center gap-3">
            <div className="bg-pink-100 rounded-lg p-2.5"><UserCheck className="w-5 h-5 text-pink-600" /></div>
            <div>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Perempuan</p>
              <p className="text-2xl font-bold text-pink-700">{totalPerempuan}</p>
            </div>
          </div>
          <div className="stat-card flex items-center gap-3">
            <div className="bg-emerald-100 rounded-lg p-2.5"><Filter className="w-5 h-5 text-emerald-600" /></div>
            <div>
              <p className="text-xs text-muted font-medium uppercase tracking-wide">Ditapis</p>
              <p className="text-2xl font-bold text-emerald-700">{filteredCount}</p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-border">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              Tapis & Cari
              {activeFiltersCount > 0 && (
                <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{activeFiltersCount}</span>
              )}
            </button>
            <div className="flex items-center gap-2">
              {activeFiltersCount > 0 && (
                <button onClick={clearFilters} className="text-xs text-muted hover:text-danger transition-colors cursor-pointer flex items-center gap-1">
                  <X className="w-3 h-3" /> Padam Tapisan
                </button>
              )}
              <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2 text-sm">
                <Plus className="w-4 h-4" /> Tambah Pelajar
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="px-4 py-4 space-y-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="text"
                  placeholder="Cari nama pelajar atau No IC..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                />
              </div>

              {/* Filter Dropdowns with Download Buttons */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Tingkatan
                    {filterTingkatan && <button onClick={() => downloadByCategory("tingkatan", filterTingkatan)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterTingkatan} onChange={(e) => setFilterTingkatan(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {TINGKATAN_OPTIONS.map((t) => <option key={t} value={t}>Tingkatan {t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Kelas
                    {filterKelas && <button onClick={() => downloadByCategory("kelas", filterKelas)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterKelas} onChange={(e) => setFilterKelas(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {KELAS_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Jantina
                    {filterJantina && <button onClick={() => downloadByCategory("jantina", filterJantina)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterJantina} onChange={(e) => setFilterJantina(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {JANTINA_OPTIONS.map((j) => <option key={j} value={j}>{j === "L" ? "Lelaki" : "Perempuan"}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Kelab & Persatuan
                    {filterKelab && <button onClick={() => downloadByCategory("kelab", filterKelab)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterKelab} onChange={(e) => setFilterKelab(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {KELAB_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Sukan & Permainan
                    {filterSukan && <button onClick={() => downloadByCategory("sukan", filterSukan)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterSukan} onChange={(e) => setFilterSukan(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {SUKAN_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Badan Beruniform
                    {filterUnit && <button onClick={() => downloadByCategory("unit", filterUnit)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterUnit} onChange={(e) => setFilterUnit(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {UNIT_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
                    Rumah Sukan
                    {filterRumah && <button onClick={() => downloadByCategory("rumah", filterRumah)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer" title="Muat turun CSV"><FileDown className="w-3 h-3" /></button>}
                  </label>
                  <select value={filterRumah} onChange={(e) => setFilterRumah(e.target.value)} className="filter-select w-full">
                    <option value="">Semua</option>
                    {RUMAH_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-border">
                  <th className="px-3 py-3 text-left text-xs font-bold text-muted uppercase tracking-wider w-12">#</th>
                  {[
                    { field: "nama" as SortField, label: "Nama Pelajar", icon: <Users className="w-3.5 h-3.5" /> },
                    { field: "jantina" as SortField, label: "Jantina" },
                    { field: "tingkatan" as SortField, label: "Ting." },
                    { field: "kelas" as SortField, label: "Kelas" },
                    { field: "kelab" as SortField, label: "Kelab & Persatuan", icon: <Palette className="w-3.5 h-3.5" /> },
                    { field: "sukan" as SortField, label: "Sukan & Permainan", icon: <Trophy className="w-3.5 h-3.5" /> },
                    { field: "unit" as SortField, label: "Badan Beruniform", icon: <Shield className="w-3.5 h-3.5" /> },
                    { field: "rumah" as SortField, label: "Rumah Sukan", icon: <Home className="w-3.5 h-3.5" /> },
                  ].map(({ field, label, icon }) => (
                    <th
                      key={field}
                      className="px-3 py-3 text-left text-xs font-bold text-muted uppercase tracking-wider cursor-pointer hover:text-primary transition-colors select-none"
                      onClick={() => handleSort(field)}
                    >
                      <div className="flex items-center gap-1">
                        {icon}
                        {label}
                        <SortIcon field={field} />
                      </div>
                    </th>
                  ))}
                  <th className="px-3 py-3 text-center text-xs font-bold text-muted uppercase tracking-wider w-24">Tindakan</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center py-12 text-muted">
                      <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p className="text-lg font-medium">Tiada data dijumpai</p>
                      <p className="text-sm">Cuba ubah tapisan carian anda</p>
                    </td>
                  </tr>
                ) : (
                  paginatedStudents.map((student, index) => (
                    <tr
                      key={student.id}
                      className={`border-b border-border/50 hover:bg-blue-50/50 transition-colors ${
                        editingId === student.id ? "bg-amber-50" : ""
                      }`}
                    >
                      <td className="px-3 py-2.5 text-muted text-xs font-mono">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      {editingId === student.id ? (
                        <>
                          <td className="px-2 py-1.5">
                            <input
                              value={editForm.nama}
                              onChange={(e) => setEditForm({ ...editForm, nama: e.target.value })}
                              className="input-field text-xs"
                            />
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.jantina} onChange={(e) => setEditForm({ ...editForm, jantina: e.target.value })} className="filter-select text-xs w-full">
                              {JANTINA_OPTIONS.map((j) => <option key={j} value={j}>{j}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.tingkatan} onChange={(e) => setEditForm({ ...editForm, tingkatan: e.target.value })} className="filter-select text-xs w-full">
                              {TINGKATAN_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.kelas} onChange={(e) => setEditForm({ ...editForm, kelas: e.target.value })} className="filter-select text-xs w-full">
                              {KELAS_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.kelab} onChange={(e) => setEditForm({ ...editForm, kelab: e.target.value })} className="filter-select text-xs w-full">
                              {KELAB_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.sukan} onChange={(e) => setEditForm({ ...editForm, sukan: e.target.value })} className="filter-select text-xs w-full">
                              {SUKAN_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.unit} onChange={(e) => setEditForm({ ...editForm, unit: e.target.value })} className="filter-select text-xs w-full">
                              {UNIT_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <select value={editForm.rumah} onChange={(e) => setEditForm({ ...editForm, rumah: e.target.value })} className="filter-select text-xs w-full">
                              {RUMAH_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                            </select>
                          </td>
                          <td className="px-2 py-1.5">
                            <div className="flex items-center justify-center gap-1">
                              <button onClick={saveEdit} className="btn-success flex items-center gap-1 text-xs px-2 py-1"><Save className="w-3 h-3" /></button>
                              <button onClick={cancelEdit} className="btn-outline flex items-center gap-1 text-xs px-2 py-1"><X className="w-3 h-3" /></button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-3 py-2.5 font-medium text-foreground whitespace-nowrap">{student.nama}</td>
                          <td className="px-3 py-2.5">
                            <Badge className={JANTINA_COLORS[student.jantina] || ""}>{student.jantina === "L" ? "Lelaki" : "Perempuan"}</Badge>
                          </td>
                          <td className="px-3 py-2.5 text-center font-semibold">{student.tingkatan}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap">{student.kelas}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-xs">{student.kelab}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-xs">{student.sukan}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-xs">{student.unit}</td>
                          <td className="px-3 py-2.5">
                            <Badge className={RUMAH_COLORS[student.rumah] || "bg-gray-100 text-gray-800 border-gray-300"}>{student.rumah}</Badge>
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex items-center justify-center gap-1">
                              <button onClick={() => startEdit(student)} className="p-1.5 text-muted hover:text-primary hover:bg-blue-50 rounded-md transition-colors cursor-pointer" title="Edit">
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              {deleteConfirmId === student.id ? (
                                <div className="flex items-center gap-1">
                                  <button onClick={() => handleDeleteStudent(student.id)} className="btn-danger text-xs px-2 py-0.5">Ya</button>
                                  <button onClick={() => setDeleteConfirmId(null)} className="btn-outline text-xs px-2 py-0.5">Tidak</button>
                                </div>
                              ) : (
                                <button onClick={() => setDeleteConfirmId(student.id)} className="p-1.5 text-muted hover:text-danger hover:bg-red-50 rounded-md transition-colors cursor-pointer" title="Padam">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 border-t border-border bg-gray-50/50 gap-3">
            <div className="flex items-center gap-3 text-sm text-muted">
              <span>
                Menunjukkan <strong>{Math.min((currentPage - 1) * itemsPerPage + 1, sortedStudents.length)}</strong> -{" "}
                <strong>{Math.min(currentPage * itemsPerPage, sortedStudents.length)}</strong> daripada{" "}
                <strong>{sortedStudents.length}</strong> pelajar
              </span>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="filter-select text-xs"
              >
                {ITEMS_PER_PAGE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n} setiap halaman</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="p-1.5 rounded-md hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer">
                <ChevronsLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1.5 rounded-md hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1 mx-2">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let page: number;
                  if (totalPages <= 5) {
                    page = i + 1;
                  } else if (currentPage <= 3) {
                    page = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    page = totalPages - 4 + i;
                  } else {
                    page = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                        currentPage === page
                          ? "bg-primary text-white shadow-sm"
                          : "hover:bg-gray-200 text-muted"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>
              <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1.5 rounded-md hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} className="p-1.5 rounded-md hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer">
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5" /> Tambah Pelajar Baru
              </h2>
              <button onClick={() => setShowAddModal(false)} className="text-white/80 hover:text-white transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Nama Pelajar *</label>
                <input
                  type="text"
                  value={addForm.nama}
                  onChange={(e) => setAddForm({ ...addForm, nama: e.target.value })}
                  className="input-field"
                  placeholder="Masukkan nama penuh pelajar"
                  autoFocus
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">No IC</label>
                <input
                  type="text"
                  value={addForm.noIc}
                  onChange={(e) => setAddForm({ ...addForm, noIc: e.target.value })}
                  className="input-field"
                  placeholder="Masukkan No IC"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Jantina</label>
                  <select value={addForm.jantina} onChange={(e) => setAddForm({ ...addForm, jantina: e.target.value })} className="filter-select w-full">
                    <option value="L">Lelaki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Tingkatan</label>
                  <select value={addForm.tingkatan} onChange={(e) => setAddForm({ ...addForm, tingkatan: e.target.value })} className="filter-select w-full">
                    {TINGKATAN_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Kelas</label>
                  <select value={addForm.kelas} onChange={(e) => setAddForm({ ...addForm, kelas: e.target.value })} className="filter-select w-full">
                    {KELAS_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Kelab & Persatuan</label>
                  <select value={addForm.kelab} onChange={(e) => setAddForm({ ...addForm, kelab: e.target.value })} className="filter-select w-full">
                    {KELAB_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Sukan & Permainan</label>
                  <select value={addForm.sukan} onChange={(e) => setAddForm({ ...addForm, sukan: e.target.value })} className="filter-select w-full">
                    {SUKAN_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Badan Beruniform</label>
                  <select value={addForm.unit} onChange={(e) => setAddForm({ ...addForm, unit: e.target.value })} className="filter-select w-full">
                    {UNIT_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted uppercase tracking-wide mb-1 block">Rumah Sukan</label>
                  <select value={addForm.rumah} onChange={(e) => setAddForm({ ...addForm, rumah: e.target.value })} className="filter-select w-full">
                    {RUMAH_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setShowAddModal(false)} className="btn-outline px-4 py-2">Batal</button>
                <button onClick={handleAddStudent} className="btn-primary" disabled={!addForm.nama.trim()}>
                  <span className="flex items-center gap-2"><Plus className="w-4 h-4" /> Tambah</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Download Center Modal */}
      {showDownloadCenter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 flex items-center justify-between shrink-0">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FolderDown className="w-5 h-5" /> Pusat Muat Turun
              </h2>
              <button onClick={() => setShowDownloadCenter(false)} className="text-white/80 hover:text-white transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6 overflow-y-auto">
              {/* Quick Downloads */}
              <div>
                <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2"><Download className="w-4 h-4 text-primary" /> Muat Turun Pantas</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  <button onClick={() => { downloadCSV(students.sort((a,b) => a.nama.localeCompare(b.nama)), "Semua_Pelajar_2026"); }} className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-blue-200">
                    <FileDown className="w-4 h-4" /> Semua Pelajar ({students.length})
                  </button>
                  <button onClick={() => { downloadCSV(students.filter(s => s.jantina === "L").sort((a,b) => a.nama.localeCompare(b.nama)), "Pelajar_Lelaki_2026"); }} className="flex items-center gap-2 bg-sky-50 hover:bg-sky-100 text-sky-700 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-sky-200">
                    <FileDown className="w-4 h-4" /> Semua Lelaki ({students.filter(s => s.jantina === "L").length})
                  </button>
                  <button onClick={() => { downloadCSV(students.filter(s => s.jantina === "P").sort((a,b) => a.nama.localeCompare(b.nama)), "Pelajar_Perempuan_2026"); }} className="flex items-center gap-2 bg-pink-50 hover:bg-pink-100 text-pink-700 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-pink-200">
                    <FileDown className="w-4 h-4" /> Semua Perempuan ({students.filter(s => s.jantina === "P").length})
                  </button>
                </div>
              </div>

              {/* By Tingkatan */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><GraduationCap className="w-4 h-4 text-indigo-600" /> Mengikut Tingkatan</h3>
                  <button onClick={() => downloadAllByCategory("tingkatan", TINGKATAN_OPTIONS, "Tingkatan")} className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer flex items-center gap-1"><FolderDown className="w-3 h-3" /> Muat Turun Semua</button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {TINGKATAN_OPTIONS.map((t) => {
                    const count = students.filter(s => s.tingkatan === t).length;
                    return (
                      <button key={t} onClick={() => downloadByCategory("tingkatan", t)} className="flex flex-col items-center gap-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-indigo-200">
                        <span className="font-bold">Ting. {t}</span>
                        <span className="text-xs text-indigo-500">{count} pelajar</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* By Kelas */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><Users className="w-4 h-4 text-violet-600" /> Mengikut Kelas</h3>
                  <button onClick={() => downloadAllByCategory("kelas", KELAS_OPTIONS, "Kelas")} className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer flex items-center gap-1"><FolderDown className="w-3 h-3" /> Muat Turun Semua</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {KELAS_OPTIONS.map((k) => {
                    const count = students.filter(s => s.kelas === k).length;
                    return (
                      <button key={k} onClick={() => downloadByCategory("kelas", k)} className="flex items-center justify-between bg-violet-50 hover:bg-violet-100 text-violet-700 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border border-violet-200">
                        <span>{k}</span>
                        <span className="text-violet-400 ml-1">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* By Kelab & Persatuan */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><Palette className="w-4 h-4 text-amber-600" /> Mengikut Kelab & Persatuan</h3>
                  <button onClick={() => downloadAllByCategory("kelab", KELAB_OPTIONS, "Kelab")} className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer flex items-center gap-1"><FolderDown className="w-3 h-3" /> Muat Turun Semua</button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {KELAB_OPTIONS.map((k) => {
                    const count = students.filter(s => s.kelab === k).length;
                    return (
                      <button key={k} onClick={() => downloadByCategory("kelab", k)} className="flex items-center justify-between bg-amber-50 hover:bg-amber-100 text-amber-700 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border border-amber-200 text-left">
                        <span className="truncate">{k}</span>
                        <span className="text-amber-400 ml-1 shrink-0">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* By Sukan & Permainan */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><Trophy className="w-4 h-4 text-orange-600" /> Mengikut Sukan & Permainan</h3>
                  <button onClick={() => downloadAllByCategory("sukan", SUKAN_OPTIONS, "Sukan")} className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer flex items-center gap-1"><FolderDown className="w-3 h-3" /> Muat Turun Semua</button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SUKAN_OPTIONS.map((s) => {
                    const count = students.filter(st => st.sukan === s).length;
                    return (
                      <button key={s} onClick={() => downloadByCategory("sukan", s)} className="flex items-center justify-between bg-orange-50 hover:bg-orange-100 text-orange-700 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border border-orange-200">
                        <span>{s}</span>
                        <span className="text-orange-400 ml-1">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* By Badan Beruniform */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><Shield className="w-4 h-4 text-cyan-600" /> Mengikut Badan Beruniform</h3>
                  <button onClick={() => downloadAllByCategory("unit", UNIT_OPTIONS, "Unit")} className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer flex items-center gap-1"><FolderDown className="w-3 h-3" /> Muat Turun Semua</button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {UNIT_OPTIONS.map((u) => {
                    const count = students.filter(s => s.unit === u).length;
                    return (
                      <button key={u} onClick={() => downloadByCategory("unit", u)} className="flex items-center justify-between bg-cyan-50 hover:bg-cyan-100 text-cyan-700 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border border-cyan-200 text-left">
                        <span className="truncate">{u}</span>
                        <span className="text-cyan-400 ml-1 shrink-0">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* By Rumah Sukan */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><Home className="w-4 h-4 text-rose-600" /> Mengikut Rumah Sukan</h3>
                  <button onClick={() => downloadAllByCategory("rumah", RUMAH_OPTIONS, "Rumah")} className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer flex items-center gap-1"><FolderDown className="w-3 h-3" /> Muat Turun Semua</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {RUMAH_OPTIONS.map((r) => {
                    const count = students.filter(s => s.rumah === r).length;
                    const colors: Record<string, string> = {
                      KEJORA: "bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200",
                      MARIKH: "bg-red-50 hover:bg-red-100 text-red-700 border-red-200",
                      MUSYTARI: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200",
                      NEPTUNE: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200",
                    };
                    return (
                      <button key={r} onClick={() => downloadByCategory("rumah", r)} className={`flex flex-col items-center gap-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border ${colors[r] || ""}`}>
                        <span className="font-bold">{r}</span>
                        <span className="text-xs opacity-60">{count} pelajar</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-border bg-gray-50 shrink-0">
              <p className="text-xs text-muted text-center">Klik mana-mana butang untuk muat turun fail CSV. &ldquo;Muat Turun Semua&rdquo; akan muat turun setiap kategori sebagai fail berasingan.</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-muted border-t border-border bg-white mt-6">
        Dashboard Kokurikulum 2026 &middot; Data dikongsi antara semua guru
      </footer>
    </div>
  );
}
