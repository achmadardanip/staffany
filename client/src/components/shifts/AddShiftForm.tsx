import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertShiftSchema, type Shift } from "@shared/schema";
import { getCurrentHourTime, getNextHourTime, getWeekRange } from "@/utils/dateUtils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ClashingShift } from "@/types";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';

interface AddShiftFormProps {
  currentDate: Date;
  onBack: () => void;
  editingShift?: Shift | null;
  onClashDetected: (clashingShift: ClashingShift, formData: any, isEdit: boolean) => void;
}

const shiftFormSchema = insertShiftSchema.extend({
  name: z.string().min(1, "Shift name is required"),
});

type ShiftFormData = z.infer<typeof shiftFormSchema>;

// Helper function to convert HH:mm:ss string to Date object
const timeStringToDate = (timeString: string): Date => {
  const [hours, minutes, seconds] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours || 0);
  date.setMinutes(minutes || 0);
  date.setSeconds(seconds || 0);
  return date;
};

// Helper function to convert Date object to HH:mm:ss string
const dateToTimeString = (date: Date | null): string => {
  if (!date) return '';
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
};

export default function AddShiftForm({ currentDate, onBack, editingShift, onClashDetected }: AddShiftFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { startDate } = getWeekRange(currentDate);
  
  const form = useForm<ShiftFormData>({
    resolver: zodResolver(shiftFormSchema),
    defaultValues: {
      name: editingShift?.name || "",
      date: editingShift?.date || startDate,
      startTime: editingShift?.startTime || getCurrentHourTime(),
      endTime: editingShift?.endTime || getNextHourTime(),
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: { formData: ShiftFormData; ignoreClash?: boolean }) => {
      const url = editingShift 
        ? `/api/shifts/${editingShift.id}${data.ignoreClash ? '?ignoreClash=true' : ''}`
        : `/api/shifts${data.ignoreClash ? '?ignoreClash=true' : ''}`;
      
      const method = editingShift ? 'PUT' : 'POST';
      const response = await apiRequest(method, url, data.formData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/shifts'] });
      toast({
        title: "Success",
        description: `Shift ${editingShift ? 'updated' : 'created'} successfully`,
      });
      onBack();
    },
    onError: (error: any) => {
      if (error.message.includes('409') && error.message.includes('clashingShift')) {
        // Parse the clash response
        try {
          const errorData = JSON.parse(error.message.split(': ')[1]);
          onClashDetected(errorData.clashingShift, form.getValues(), !!editingShift);
        } catch (e) {
          toast({
            title: "Error",
            description: "A clash was detected but details couldn't be parsed",
            variant: "destructive",
          });
        }
      } else {
        toast({
          title: "Error",
          description: error.message || `Failed to ${editingShift ? 'update' : 'create'} shift`,
          variant: "destructive",
        });
      }
    },
  });

  const onSubmit = (data: ShiftFormData) => {
    createMutation.mutate({ formData: data });
  };

  // Function to handle ignore clash
  const handleIgnoreClash = () => {
    const formData = form.getValues();
    createMutation.mutate({ formData, ignoreClash: true });
  };

  // Store ignore clash handler for external access
  useEffect(() => {
    (window as any).handleIgnoreClash = handleIgnoreClash;
  }, [form.getValues()]);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <div className="form-container">
        <div className="form-header">
          <span className="btn-cancel" onClick={onBack} data-testid="button-back-form">
            BACK
          </span>
        </div>
        
        <form onSubmit={form.handleSubmit(onSubmit)} data-testid="form-shift">
        <div className="form-group">
          <label className="form-label required" htmlFor="shift-name">
            Shift Name
          </label>
          <input
            {...form.register("name")}
            type="text"
            id="shift-name"
            className="form-input"
            placeholder="Enter shift name"
            data-testid="input-shift-name"
          />
          {form.formState.errors.name && (
            <div className="error-message" data-testid="error-shift-name">
              {form.formState.errors.name.message}
            </div>
          )}
        </div>
        
        <div className="form-group">
          <label className="form-label required" htmlFor="event-date">
            Event Date
          </label>
          <input
            {...form.register("date")}
            type="date"
            id="event-date"
            className="form-input"
            data-testid="input-event-date"
          />
          {form.formState.errors.date && (
            <div className="error-message" data-testid="error-event-date">
              {form.formState.errors.date.message}
            </div>
          )}
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label required" htmlFor="start-time">
              Start Time
            </label>
            <TimePicker
              value={timeStringToDate(form.watch("startTime"))}
              onChange={(newValue) => {
                const timeString = dateToTimeString(newValue);
                form.setValue("startTime", timeString);
              }}
              ampm={false}
              format="HH:mm"
              slotProps={{
                textField: {
                  className: "form-input",
                  inputProps: { 'data-testid': 'input-start-time' }
                }
              }}
            />
            {form.formState.errors.startTime && (
              <div className="error-message" data-testid="error-start-time">
                {form.formState.errors.startTime.message}
              </div>
            )}
          </div>
          
          <div className="form-group">
            <label className="form-label required" htmlFor="end-time">
              End Time
            </label>
            <TimePicker
              value={timeStringToDate(form.watch("endTime"))}
              onChange={(newValue) => {
                const timeString = dateToTimeString(newValue);
                form.setValue("endTime", timeString);
              }}
              ampm={false}
              format="HH:mm"
              slotProps={{
                textField: {
                  className: "form-input",
                  inputProps: { 'data-testid': 'input-end-time' }
                }
              }}
            />
            {form.formState.errors.endTime && (
              <div className="error-message" data-testid="error-end-time">
                {form.formState.errors.endTime.message}
              </div>
            )}
          </div>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn-save"
            disabled={createMutation.isPending}
            data-testid="button-save"
          >
            {createMutation.isPending ? 'SAVING...' : 'SAVE'}
          </button>
        </div>
      </form>
      </div>
    </LocalizationProvider>
  );
}
