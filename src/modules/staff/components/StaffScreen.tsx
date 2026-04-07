"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Badge } from "../../../shared/components/ui/Badge";
import { Input } from "../../../shared/components/ui/Input";
import { useToast, useDrawer } from "../../../providers/UIProvider";
import { 
  getStaffMembers, 
  saveStaffMember, 
  deleteStaffMember, 
  getShifts, 
  getAttendanceLogs, 
  getPayrollHistory, 
  getStaffStats,
  StaffStats 
} from "../../../services/api";
import { StaffMember, Shift, AttendanceRecord, PayrollEntry } from "../../../data/mockData";
import { 
  Users, 
  Clock, 
  Calendar, 
  CheckSquare, 
  Wallet, 
  Plus, 
  Edit2, 
  Trash2, 
  MoreVertical,
  Download
} from "lucide-react";

type TabType = "profiles" | "roster" | "attendance" | "payroll";

export const StaffScreen = () => {
  const toast = useToast();
  const { openDrawer, closeDrawer } = useDrawer();

  const [activeTab, setActiveTab] = useState<TabType>("profiles");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<StaffStats | null>(null);
  
  // Data States
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [payroll, setPayroll] = useState<PayrollEntry[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [resStats, resStaff, resShifts, resAtt, resPayroll] = await Promise.all([
      getStaffStats(),
      getStaffMembers(),
      getShifts(),
      getAttendanceLogs(),
      getPayrollHistory()
    ]);

    if (resStats.success) setStats(resStats.data);
    if (resStaff.success) setStaff(resStaff.data);
    if (resShifts.success) setShifts(resShifts.data);
    if (resAtt.success) setAttendance(resAtt.data);
    if (resPayroll.success) setPayroll(resPayroll.data);
    
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!active) return;
      fetchData();
    };
    load();
    return () => { active = false; };
  }, [fetchData]);

  const handleEditStaff = (member?: StaffMember) => {
    openDrawer({
      side: "right",
      title: member ? "Edit Staff Profile" : "Add New Staff Member",
      content: (
        <StaffForm 
          initial={member} 
          onSave={async (data) => {
            const res = await saveStaffMember(data as StaffMember);
            if (res.success) {
              toast.success("Staff record updated.");
              fetchData();
              closeDrawer();
            }
          }}
        />
      )
    });
  };

  const handleDelete = async (id: string) => {
    const res = await deleteStaffMember(id);
    if (res.success) {
        toast.warning("Staff record removed.");
        fetchData();
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-surface-hover/20">
      {/* HEADER & TOP STATS */}
      <div className="p-4 md:p-6 space-y-6 shrink-0 bg-surface border-b border-border/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-text flex items-center gap-2">
              <Users className="text-primary w-7 h-7" /> Staff Management
            </h1>
            <p className="text-sm text-text-muted font-medium mt-1">Manage roles, shifts, and payroll efficiently.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="font-bold h-11"><Download className="w-4 h-4 mr-2" /> Reports</Button>
            <Button variant="primary" className="font-bold h-11" onClick={() => handleEditStaff()}>
              <Plus className="w-4 h-4 mr-2" /> Add Staff
            </Button>
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Strength", val: stats?.totalStaff ?? 0, icon: <Users size={16} />, color: "text-primary", bg: "from-primary/10" },
            { label: "Active On-Duty", val: stats?.onDuty ?? 0, icon: <Clock size={16} />, color: "text-success", bg: "from-success/10" },
            { label: "Attendance Rate", val: `${stats?.attendanceRate ?? 0}%`, icon: <CheckSquare size={16} />, color: "text-warning", bg: "from-warning/10" },
            { label: "Pending Payouts", val: stats?.pendingPayroll ?? 0, icon: <Wallet size={16} />, color: "text-danger", bg: "from-danger/10" }
          ].map((kpi, idx) => (
            <Card key={idx} className={`p-4 border-none shadow-sm bg-linear-to-br ${kpi.bg} to-surface relative overflow-hidden group`}>
               <p className="text-[10px] font-black text-text-muted uppercase tracking-tighter opacity-70">{kpi.label}</p>
               {loading ? <Skeleton className="h-8 w-16 mt-2" /> : (
                 <p className={`text-2xl font-black mt-0.5 ${kpi.color}`}>{kpi.val}</p>
               )}
               <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 transition-opacity">
                 {kpi.icon}
               </div>
            </Card>
          ))}
        </div>

        {/* TABS SLIDER */}
        <div className="flex gap-1 bg-surface-hover/50 p-1 rounded-xl w-fit">
          {[
            { id: "profiles", label: "Profiles", icon: <Users size={14} /> },
            { id: "roster", label: "Shift Roster", icon: <Calendar size={14} /> },
            { id: "attendance", label: "Attendance", icon: <CheckSquare size={14} /> },
            { id: "payroll", label: "Payroll", icon: <Wallet size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab.id 
                ? "bg-surface text-primary shadow-sm" 
                : "text-text-muted hover:text-text hover:bg-surface/50"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB CONTENT */}
      {loading ? (
        <div className="p-6 space-y-4"><Skeleton className="h-64" /><Skeleton className="h-32" /></div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24">
          {activeTab === "profiles" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {staff.map((member) => (
                <Card key={member.id} className="group p-5 border-none shadow-sm bg-surface hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center font-black text-primary text-lg">
                      {member.name.charAt(0)}
                    </div>
                    <Badge variant={member.status === 'Active' ? 'success' : 'warning'}>{member.status}</Badge>
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-text truncate">{member.name}</h3>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest">{member.role}</p>
                  </div>
                  <div className="mt-6 space-y-2 border-t border-border/50 pt-4">
                    <div className="flex justify-between text-[11px] font-bold">
                       <span className="text-text-muted">Joined</span>
                       <span className="text-text">{new Date(member.joiningDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-bold">
                       <span className="text-text-muted">Monthly Pay</span>
                       <span className="text-text">₹{member.salary.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-bold">
                       <span className="text-text-muted">Attendance</span>
                       <span className={attendance.some(a => a.staffId === member.id && a.status === 'Present') ? 'text-success' : 'text-danger'}>
                          {attendance.some(a => a.staffId === member.id && a.status === 'Present') ? 'Present' : 'Offline'}
                       </span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <Button variant="ghost" className="flex-1 h-9 font-bold text-xs" onClick={() => handleEditStaff(member)}>
                      <Edit2 size={12} className="mr-1.5" /> Details
                    </Button>
                    <button className="p-2 hover:bg-danger/10 text-danger rounded-lg transition-colors" onClick={() => handleDelete(member.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "roster" && (
            <div className="space-y-4">
               {shifts.map((shift) => {
                 const member = staff.find(s => s.id === shift.staffId);
                 return (
                    <div key={shift.id} className="bg-surface p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-transparent hover:border-primary/20 transition-all border-border/50">
                       <div className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center text-primary font-bold">
                          {shift.startTime.split(':')[0]}
                       </div>
                       <div className="flex-1">
                          <p className="font-black text-text">{member?.name || "Unknown Staff"}</p>
                          <p className="text-xs font-bold text-text-muted">{shift.startTime} - {shift.endTime}</p>
                       </div>
                       <Badge variant={shift.status === 'Ongoing' ? 'success' : 'info'}>{shift.status}</Badge>
                       <button className="p-2 hover:bg-surface-hover rounded-lg"><MoreVertical size={16} /></button>
                    </div>
                 );
               })}
            </div>
          )}

          {activeTab === "attendance" && (
            <Card className="p-0 overflow-hidden shadow-sm h-64 bg-surface-hover flex items-center justify-center border-dashed border-2 border-border/50">
               <div className="text-center">
                  <Clock className="mx-auto w-10 h-10 text-text-muted opacity-30 mb-2" />
                  <p className="font-bold text-text-muted">Attendance module syncing...</p>
                  <Button variant="ghost" size="sm" className="mt-2 text-[10px]" onClick={fetchData}>Force Refresh</Button>
               </div>
            </Card>
          )}

          {activeTab === "payroll" && (
            <div className="space-y-3">
               {payroll.map((pay) => {
                 const member = staff.find(s => s.id === pay.staffId);
                 return (
                    <div key={pay.id} className="group bg-surface p-5 rounded-2xl flex flex-col md:flex-row md:items-center gap-4 hover:shadow-lg transition-all border border-border/50">
                       <div className="flex-1">
                          <div className="flex items-center gap-2">
                             <p className="font-black text-text text-lg">{member?.name}</p>
                             <Badge variant="ghost" className="text-[10px]">{pay.month}</Badge>
                          </div>
                          <p className="text-xs font-bold text-text-muted mt-0.5">Base: ₹{pay.baseSalary.toLocaleString()} | Deduct: ₹{pay.deductions.toLocaleString()}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-xl font-black text-success">₹{pay.netPay.toLocaleString()}</p>
                          <Badge variant={pay.status === 'Processed' ? 'success' : 'warning'} className="mt-1">{pay.status}</Badge>
                       </div>
                    </div>
                 );
               })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Staff Entry/Edit Form
 */
const StaffForm = ({ initial, onSave }: { initial?: StaffMember, onSave: (data: Partial<StaffMember>) => void }) => {
    const [name, setName] = useState(initial?.name || "");
    const [role, setRole] = useState(initial?.role || "Waiter");
    const [salary, setSalary] = useState(initial?.salary || "");

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="space-y-4">
                <div>
                   <label className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1 block">Full Name</label>
                   <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. John Doe" className="h-12 font-bold" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1 block">Role</label>
                        <select 
                            value={role} 
                            onChange={(e) => setRole(e.target.value as StaffMember["role"])}
                            className="w-full h-12 px-3 bg-white border border-border rounded-xl text-sm font-bold"
                        >
                            {["Admin", "Manager", "Chef", "Waiter", "Rider", "Security"].map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1 block">Base Salary</label>
                        <Input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="45000" className="h-12 font-bold" />
                    </div>
                </div>
                
                <div>
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1 block">Permissions</label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {["POS/Billing", "Kitchen", "Inventory", "Expenses", "CMS", "Staff Mgmt"].map((p, i) => (
                            <div key={i} className="flex items-center gap-2 p-2 bg-surface-hover/30 rounded-lg">
                                <CheckSquare size={14} className="text-primary" />
                                <span className="text-[11px] font-bold">{p}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-auto pt-6 border-t border-border/50">
                <Button 
                    variant="primary" 
                    className="w-full h-14 font-black text-lg shadow-xl" 
                    onClick={() => onSave({ ...initial, name, role, salary: Number(salary), joiningDate: initial?.joiningDate || new Date().toISOString() })}
                >
                    {initial ? "Refresh Profile" : "Onboard Staff"}
                </Button>
            </div>
        </div>
    );
};
