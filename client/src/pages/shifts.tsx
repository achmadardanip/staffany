import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { getWeekRange } from "@/utils/dateUtils";
import { type Shift } from "@shared/schema";
import { ClashingShift } from "@/types";
import { apiRequest } from "@/lib/queryClient";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import WeekPicker from "@/components/shifts/WeekPicker";
import ShiftTable from "@/components/shifts/ShiftTable";
import AddShiftForm from "@/components/shifts/AddShiftForm";
import ClashModal from "@/components/shifts/ClashModal";

export default function Shifts() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Parse URL parameters for current week
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const weekParam = urlParams.get('week');
  
  const [currentDate, setCurrentDate] = useState(() => {
    if (weekParam) {
      return new Date(weekParam);
    }
    return new Date();
  });
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);
  const [clashModal, setClashModal] = useState<{
    isOpen: boolean;
    clashingShift?: ClashingShift;
    isEdit: boolean;
  }>({ isOpen: false, isEdit: false });
  
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const weekRange = getWeekRange(currentDate);
  
  // Update URL when week changes
  useEffect(() => {
    const newUrl = `/shifts?week=${weekRange.startDate}`;
    if (location !== newUrl) {
      navigate(newUrl, { replace: true });
    }
  }, [weekRange.startDate, navigate, location]);
  
  // Fetch shifts for current week
  const { data: shifts = [], isLoading, error } = useQuery({
    queryKey: ['/api/shifts', weekRange.startDate, weekRange.endDate],
    queryFn: async () => {
      const response = await fetch(`/api/shifts?startDate=${weekRange.startDate}&endDate=${weekRange.endDate}`);
      if (!response.ok) {
        throw new Error('Failed to fetch shifts');
      }
      return response.json();
    },
  });
  
  // Fetch week publication status
  const { data: weekStatus } = useQuery({
    queryKey: ['/api/weeks', weekRange.startDate, 'published'],
    queryFn: async () => {
      const response = await fetch(`/api/weeks/${weekRange.startDate}/published`);
      if (!response.ok) {
        throw new Error('Failed to fetch week status');
      }
      return response.json();
    },
  });
  
  // Get week details if published
  const { data: weekDetails } = useQuery({
    queryKey: ['/api/weeks', weekRange.startDate],
    queryFn: async () => {
      const response = await fetch(`/api/weeks/${weekRange.startDate}`);
      if (!response.ok) {
        throw new Error('Failed to fetch week details');
      }
      return response.json();
    },
    enabled: !!weekStatus?.isPublished,
    retry: false,
  });
  
  // Publish week mutation
  const publishMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', `/api/weeks/${weekRange.startDate}/publish`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/weeks'] });
      toast({
        title: "Success",
        description: "Week published successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to publish week",
        variant: "destructive",
      });
    },
  });
  
  // Delete shift mutation
  const deleteMutation = useMutation({
    mutationFn: async (shiftId: string) => {
      await apiRequest('DELETE', `/api/shifts/${shiftId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shifts'] });
      toast({
        title: "Success",
        description: "Shift deleted successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete shift",
        variant: "destructive",
      });
    },
  });
  
  const handleWeekChange = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + (direction === 'prev' ? -7 : 7));
    setCurrentDate(newDate);
  };
  
  const handleAddShift = () => {
    setEditingShift(null);
    setShowAddForm(true);
  };
  
  const handleEditShift = (shift: Shift) => {
    setEditingShift(shift);
    setShowAddForm(true);
  };
  
  const handleDeleteShift = (shiftId: string) => {
    if (weekStatus?.isPublished) {
      toast({
        title: "Error",
        description: "Cannot delete shift in a published week",
        variant: "destructive",
      });
      return;
    }
    
    if (confirm("Are you sure you want to delete this shift?")) {
      deleteMutation.mutate(shiftId);
    }
  };
  
  const handlePublish = () => {
    if (confirm("Are you sure you want to publish?")) {
      publishMutation.mutate();
    }
  };
  
  const handleFormBack = () => {
    setShowAddForm(false);
    setEditingShift(null);
  };
  
  const handleClashDetected = (clashingShift: ClashingShift, formData: any, isEdit: boolean) => {
    setClashModal({
      isOpen: true,
      clashingShift,
      isEdit,
    });
  };
  
  const handleClashCancel = () => {
    setClashModal({ isOpen: false, isEdit: false });
  };
  
  const handleClashIgnore = () => {
    setClashModal({ isOpen: false, isEdit: false });
    // Trigger the ignore clash handler from the form
    if ((window as any).handleIgnoreClash) {
      (window as any).handleIgnoreClash();
    }
  };
  
  const isPublished = weekStatus?.isPublished || false;
  const hasShifts = shifts.length > 0;
  
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">Error loading shifts: {error.message}</div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header 
          showBackButton={showAddForm}
          onBack={handleFormBack}
        />
        
        {showAddForm ? (
          <AddShiftForm
            currentDate={currentDate}
            onBack={handleFormBack}
            editingShift={editingShift}
            onClashDetected={handleClashDetected}
          />
        ) : (
          <div className="content-area">
            <WeekPicker
              currentDate={currentDate}
              onWeekChange={handleWeekChange}
              onAddShift={handleAddShift}
              onPublish={handlePublish}
              isPublished={isPublished}
              publishedAt={weekDetails?.publishedAt}
              hasShifts={hasShifts}
            />
            
            {isLoading ? (
              <div className="empty-state">Loading shifts...</div>
            ) : (
              <ShiftTable
                shifts={shifts}
                isPublished={isPublished}
                onEdit={handleEditShift}
                onDelete={handleDeleteShift}
              />
            )}
            
            <div className="footer">
              Copyright © StaffAny Take Home Test 2022
            </div>
          </div>
        )}
      </div>
      
      <ClashModal
        isOpen={clashModal.isOpen}
        clashingShift={clashModal.clashingShift}
        onCancel={handleClashCancel}
        onIgnore={handleClashIgnore}
      />
    </div>
  );
}
