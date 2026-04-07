"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/Button";
import { Card } from "../../../shared/components/ui/Card";
import { Skeleton } from "../../../shared/components/ui/Skeleton";
import { Input } from "../../../shared/components/ui/Input";
import { useToast, useModal, useDrawer } from "../../../providers/UIProvider";
import { getRooms, getFloors, updateRoomStatus, addRooms } from "../../../services/api";
import { CheckCircle2, QrCode, Link as LinkIcon, Trash2, Plus, Users, Clock, Loader2, Building, BedDouble, Edit3 } from "lucide-react";

export interface Floor {
  id: string;
  name: string;
  prefix: string;
}

export interface Room {
  id: string;
  floorId: string;
  number: string;
  status: "free" | "occupied" | "reserved" | "cleaning";
  type: string;
}

export const RoomsScreen = () => {
  const toast = useToast();
  const { openModal, closeModal } = useModal();
  const { openDrawer, closeDrawer } = useDrawer();

  const [floors, setFloors] = useState<Floor[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [activeFloor, setActiveFloor] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [addingRooms, setAddingRooms] = useState(false);
  const [roomCount, setRoomCount] = useState("1");

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const resFloors = await getFloors();
      const resRooms = await getRooms();
      
      if (resFloors.success) {
        setFloors(resFloors.data);
        if (resFloors.data.length > 0) setActiveFloor(resFloors.data[0].id);
      }
      if (resRooms.success) setRooms(resRooms.data);
      
      setLoading(false);
    };
    fetchAll();
  }, []);

  const changeStatus = async (roomId: string, newStatus: Room["status"]) => {
    setRooms(prev => prev.map(r => r.id === roomId ? { ...r, status: newStatus } : r));
    const response = await updateRoomStatus(roomId, newStatus);
    if(response.success) toast.info(`Room updated to ${newStatus}`);
  };

  const currentFloorRooms = rooms.filter(r => r.floorId === activeFloor);

  const handleGenerateRooms = async () => {
    const num = parseInt(roomCount);
    if(isNaN(num) || num < 1) return toast.error("Enter a valid number");
    
    setAddingRooms(true);
    const flr = floors.find(f => f.id === activeFloor);
    if (!flr) return setAddingRooms(false);

    const response = await addRooms(flr.id, flr.prefix, num);
    if (response.success) {
      setRooms(prev => [...prev, ...response.data]);
      toast.success(response.message);
      setRoomCount("1");
    }
    setAddingRooms(false);
  };

  const handleCreateFloor = () => {
    openModal({
      title: "Add New Floor Region",
      content: (
         <div className="space-y-4">
            <div>
               <label className="text-sm font-bold text-text mb-1 block">Floor Layout Name</label>
               <Input id="floor-name" placeholder="e.g. 3rd Floor VIP" className="h-12" />
            </div>
            <div>
               <label className="text-sm font-bold text-text mb-1 block">Numbering Prefix</label>
               <Input id="floor-prefix" type="number" placeholder="e.g. 40" className="h-12" />
               <p className="text-xs text-text-muted mt-1">If prefix is 40, auto-generated rooms will be 401, 402...</p>
            </div>
            <Button className="w-full font-bold h-12 mt-4" onClick={() => {
               const name = (document.getElementById("floor-name") as HTMLInputElement).value;
               const prefix = (document.getElementById("floor-prefix") as HTMLInputElement).value;
               if (!name || !prefix) return toast.error("Complete all fields");
               
               const newId = `f-new-${Math.random()}`;
               setFloors([...floors, { id: newId, name, prefix }]);
               setActiveFloor(newId);
               toast.success(`${name} layout created successfully!`);
               closeModal();
            }}>Map Layout</Button>
         </div>
      )
    });
  };

  const editRoom = (room: Room) => {
    openDrawer({
      side: "right",
      title: "Edit Room Config",
      content: (
        <div className="space-y-6 flex flex-col h-full bg-bg pb-6">
           <div className="space-y-4">
               <div>
                  <label className="text-sm font-bold text-text mb-1 block">Room Details / ID</label>
                  <Input defaultValue={room.number} id={`edit-rm-no-${room.id}`} className="h-12" />
               </div>
               <div>
                  <label className="text-sm font-bold text-text mb-1 block">Room Grade</label>
                  <select id={`edit-rm-type-${room.id}`} defaultValue={room.type} className="flex h-12 w-full rounded-xl border border-border bg-surface px-3 text-sm text-text">
                     <option>Standard</option>
                     <option>Deluxe</option>
                     <option>Premium</option>
                     <option>Suite</option>
                     <option>Presidential</option>
                  </select>
               </div>
           </div>
           
           <div className="mt-auto pt-4 border-t border-border">
              <Button variant="primary" className="w-full h-12 font-bold" onClick={() => {
                 const newNum = (document.getElementById(`edit-rm-no-${room.id}`) as HTMLInputElement)?.value;
                 const newType = (document.getElementById(`edit-rm-type-${room.id}`) as HTMLSelectElement)?.value;
                 
                 setRooms(prev => prev.map(r => r.id === room.id ? { ...r, number: newNum, type: newType } : r));
                 toast.success(`Room ${newNum} updated!`);
                 closeDrawer();
              }}>Save Changes</Button>
           </div>
        </div>
      )
    })
  };

  const checkDelete = (room: Room) => {
    openModal({
      title: "Decommission Room",
      content: (
        <div className="space-y-4">
           <p className="text-sm text-text-muted">Delete Room <strong className="text-text">{room.number}</strong> from active floorings?</p>
           <div className="flex gap-3">
             <Button variant="secondary" className="flex-1 font-bold h-12" onClick={closeModal}>Cancel</Button>
             <Button variant="danger" className="flex-1 font-bold h-12" onClick={() => {
                setRooms(prev => prev.filter(r => r.id !== room.id));
                toast.success(`Room ${room.number} decommissioned.`);
                closeModal();
             }}>
               Decommission
             </Button>
           </div>
        </div>
      )
    });
  };

  // KPIs strictly based on ALL floors global view or active floor? Let's do Active Floor to match standard floor management
  const stats = {
    total: currentFloorRooms.length,
    free: currentFloorRooms.filter(r => r.status === "free").length,
    occupied: currentFloorRooms.filter(r => r.status === "occupied").length,
    reserved: currentFloorRooms.filter(r => r.status === "reserved").length,
    cleaning: currentFloorRooms.filter(r => r.status === "cleaning").length,
  };

  const statusConfigs = {
    free: { color: "text-success", bg: "bg-success/10", border: "border-success", icon: CheckCircle2 },
    occupied: { color: "text-primary", bg: "bg-primary/10", border: "border-primary", icon: Users },
    reserved: { color: "text-warning", bg: "bg-warning/10", border: "border-warning", icon: Clock },
    cleaning: { color: "text-text-muted", bg: "bg-surface-hover/50", border: "border-border", icon: Loader2 },
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
       {/* HEADER */}
       <div className="flex flex-col mb-4 md:mb-6 p-4 pb-0 md:p-6 md:pb-0 shrink-0">
         <h1 className="text-2xl font-bold text-text">Room Segregation</h1>
         <p className="text-sm text-text-muted mt-1">Manage floors, mapped rooms, statuses, and custom prefixes.</p>
       </div>

       {loading ? (
          <div className="p-4 md:px-6 space-y-6">
            <div className="flex gap-3 overflow-x-hidden"><Skeleton className="h-10 w-24 shrink-0" /><Skeleton className="h-10 w-24 shrink-0" /></div>
            <Skeleton className="h-20 w-full" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Skeleton className="h-64" /><Skeleton className="h-64" /></div>
          </div>
       ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
            
            {/* FLOOR SWITCHER (Tabbed Horizontal List) */}
            <div className="flex overflow-x-auto gap-2 px-4 md:px-6 pb-4 scrollbar-none shrink-0 border-b border-border/50">
               {floors.map(floor => (
                  <button 
                    key={floor.id} 
                    onClick={() => setActiveFloor(floor.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold whitespace-nowrap transition-all border shadow-sm ${
                      activeFloor === floor.id 
                        ? 'bg-primary text-white border-primary' 
                        : 'bg-surface border-border text-text-muted hover:text-text hover:bg-surface-hover'
                    }`}
                  >
                    <Building className="w-4 h-4" /> {floor.name}
                  </button>
               ))}
               <button onClick={handleCreateFloor} className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold whitespace-nowrap transition-all border border-dashed border-text-muted/50 text-text hover:bg-surface-hover">
                  <Plus className="w-4 h-4" /> Add Layout
               </button>
            </div>

            {/* KPI STATS STRIP FOR ACTIVE FLOOR */}
            <div className="flex overflow-x-auto gap-3 px-4 md:px-6 pt-4 pb-2 scrollbar-none shrink-0">
               <div className="flex flex-col min-w-[100px] p-3 rounded-2xl bg-surface border-2 border-primary/20 shadow-sm items-center">
                 <span className="text-2xl font-extrabold text-primary">{stats.total}</span>
                 <span className="text-[10px] font-bold text-text-muted uppercase mt-1">Sum</span>
               </div>
               <div className="flex flex-col min-w-[100px] p-3 rounded-2xl bg-surface border border-border shadow-sm items-center">
                 <span className="text-2xl font-extrabold text-success">{stats.free}</span>
                 <span className="text-[10px] font-bold text-text-muted uppercase mt-1">Free</span>
               </div>
               <div className="flex flex-col min-w-[100px] p-3 rounded-2xl bg-surface border border-border shadow-sm items-center">
                 <span className="text-2xl font-extrabold text-primary">{stats.occupied}</span>
                 <span className="text-[10px] font-bold text-text-muted uppercase mt-1">Occupied</span>
               </div>
               <div className="flex flex-col min-w-[100px] p-3 rounded-2xl bg-surface border border-border shadow-sm items-center">
                 <span className="text-2xl font-extrabold text-text-muted">{stats.cleaning}</span>
                 <span className="text-[10px] font-bold text-text-muted uppercase mt-1">Cleaning</span>
               </div>
            </div>

            {/* ADD ROOM MODULE */}
            <div className="flex items-center gap-3 px-4 md:px-6 py-4 shrink-0">
               <span className="text-sm font-bold text-text-muted whitespace-nowrap hidden sm:block">Generate Multiple:</span>
               <Input 
                 type="number" 
                 value={roomCount} 
                 onChange={(e) => setRoomCount(e.target.value)} 
                 className="w-16 text-center font-bold text-lg h-12 bg-surface" 
               />
               <Button variant="primary" className="h-12 shadow-sm font-bold" onClick={handleGenerateRooms} disabled={addingRooms || !activeFloor}>
                 {addingRooms ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Plus className="w-5 h-5 mr-2" />} Rooms Here
               </Button>
            </div>

            {/* ROOM CARDS GRID */}
            <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-24 bg-surface-hover/5 pt-2">
               {currentFloorRooms.length === 0 ? (
                 <div className="h-[40vh] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center bg-surface/50">
                    <BedDouble className="w-12 h-12 text-text-muted/30 mb-3" />
                    <h3 className="text-lg font-bold text-text">No Rooms Found</h3>
                    <p className="text-sm text-text-muted">There are no generated rooms mapped to this layout.</p>
                 </div>
               ) : (
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {currentFloorRooms.map(room => {
                      const cfg = statusConfigs[room.status];
                      const Icon = cfg.icon;

                      return (
                        <Card key={room.id} padding="none" className={`flex flex-col overflow-hidden transition-all duration-300 border-2 bg-surface modern-glass ${cfg.bg} ${cfg.border} shadow-sm hover:shadow-md`}>
                          
                          {/* Header Box */}
                          <div className="p-4 flex flex-col items-center border-b border-border/50 bg-white/40 dark:bg-black/20">
                             <div className={`w-12 h-12 rounded-xl mb-3 flex items-center justify-center border-2 bg-surface ${cfg.color} ${cfg.border}`}>
                               <Icon className="w-5 h-5" />
                             </div>
                             <h2 className="text-2xl font-black text-text tracking-tight">{room.number}</h2>
                             <div className="mt-2 bg-surface-hover/80 px-3 py-1 rounded-full border border-border">
                                <p className="text-[10px] font-bold text-text-muted uppercase tracking-wide">{room.type}</p>
                             </div>
                          </div>

                          {/* Toggles Strip */}
                          <div className="p-3 pt-4 border-b border-border/50 mt-auto">
                             <div className="grid grid-cols-2 gap-2 mb-2">
                               <button onClick={() => changeStatus(room.id, "free")} className={`py-2 px-1 rounded-lg text-xs font-bold transition-all border ${room.status === 'free' ? 'bg-success text-white border-success shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Free</button>
                               <button onClick={() => changeStatus(room.id, "occupied")} className={`py-2 px-1 rounded-lg text-xs font-bold transition-all border ${room.status === 'occupied' ? 'bg-primary text-white border-primary shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Occupy</button>
                             </div>
                             <div className="grid grid-cols-2 gap-2">
                               <button onClick={() => changeStatus(room.id, "reserved")} className={`py-2 px-1 rounded-lg text-[11px] font-bold transition-all border ${room.status === 'reserved' ? 'bg-warning text-white border-warning shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Reserve</button>
                               <button onClick={() => changeStatus(room.id, "cleaning")} className={`py-2 px-1 rounded-lg text-[11px] font-bold transition-all border ${room.status === 'cleaning' ? 'bg-text text-bg border-text shadow-md' : 'bg-surface hover:bg-surface-hover text-text border-border'}`}>Cleaning</button>
                             </div>
                          </div>

                          {/* Quick Actions Footer */}
                          <div className="bg-surface/80 p-3 flex gap-2 shrink-0">
                             <button onClick={() => editRoom(room)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-surface border border-border hover:bg-surface-hover hover:border-primary/50 transition-all font-bold text-xs text-text">
                               <Edit3 className="w-3.5 h-3.5" /> Edit
                             </button>
                             <button onClick={() => checkDelete(room)} className="w-10 flex shrink-0 items-center justify-center rounded-xl bg-danger/10 border border-danger/30 hover:bg-danger/20 transition-all text-danger">
                               <Trash2 className="w-4 h-4" />
                             </button>
                          </div>

                        </Card>
                      )
                    })}
                 </div>
               )}
            </div>

          </div>
       )}
    </div>
  );
};
