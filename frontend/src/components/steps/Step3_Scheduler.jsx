// src/components/steps/Step3_Scheduler.jsx

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format } from 'date-fns';
import { useEffect } from 'react';
import { TIME_SLOTS } from '@/config/business';
import { availableSlots, firstAvailableDate, isDateUnavailable } from '@/lib/scheduling';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Step3_Scheduler({ formData, setFormData, nextStep, prevStep }) {
  const handleDateSelect = (date) => {
    if (!date || Number.isNaN(date.getTime())) return;
    const stillOpen = availableSlots(date).map((slot) => slot.id);
    setFormData(prev => ({
      ...prev,
      appointmentDate: date,
      appointmentDateString: format(date, 'yyyy-MM-dd'),
      // Drop a previously chosen window that isn't offered on the new date.
      timeWindow: stillOpen.includes(prev.timeWindow) ? prev.timeWindow : '',
    }));
  };

  useEffect(() => {
    // Pick the first bookable date, or replace a saved date that is no longer
    // bookable (e.g. the customer came back to this step after a slot started).
    if (!formData.appointmentDate || isDateUnavailable(formData.appointmentDate)) {
      const d = firstAvailableDate();
      setFormData(prev => ({
        ...prev,
        appointmentDate: d,
        appointmentDateString: d ? format(d, 'yyyy-MM-dd') : '',
        timeWindow: '',
      }));
    } else if (
      formData.timeWindow &&
      !availableSlots(formData.appointmentDate).some((slot) => slot.id === formData.timeWindow)
    ) {
      setFormData(prev => ({ ...prev, timeWindow: '' }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openSlotIds = availableSlots(formData.appointmentDate).map((slot) => slot.id);

  const handleTimeSelect = (timeWindow) => {
    setFormData(prev => ({ ...prev, timeWindow }));
  };
  
  const isNextDisabled =
    !formData.appointmentDate || !formData.timeWindow || !openSlotIds.includes(formData.timeWindow);

  return (
    <div className="grid gap-5 py-0">
      <div className="space-y-1">
        <h3 className="font-semibold text-lg">Step 3: Schedule Your Appointment</h3>
        <p className="text-sm text-gray-600">Select an available date and a time window for your service.</p>
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:gap-8">
         <div className="custom-calendar-container">
          <Calendar
            mode="single"
            selected={formData.appointmentDate}
            onSelect={handleDateSelect}
            required
            disabled={(date) => isDateUnavailable(date)}
            className="rounded-md border p-2 w-full" 
          />
        </div>
        
        {/* 2. Time Slot Container that fills remaining space */}
        <div className="flex-1 space-y-4">
          <h4 className="text-lg font-bold text-primary text-center md:text-left">
            {formData.appointmentDate ? format(formData.appointmentDate, 'cccc, LLLL d') : 'Please select a date'}
          </h4>
          <div className="grid grid-cols-1 gap-4">
            {TIME_SLOTS.map((slot) => {
              const isOpen = openSlotIds.includes(slot.id);
              const isSelected = isOpen && formData.timeWindow === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleTimeSelect(slot.id)}
                  disabled={!isOpen}
                  className={cn(
                    'w-full rounded-md border p-4 text-left transition-colors',
                    !isOpen ? 'cursor-not-allowed bg-gray-100 text-gray-400' : '',
                    isSelected ? 'border-primary bg-primary/10 text-primary' : 'hover:bg-accent'
                  )}
                >
                  <p className="font-semibold">{slot.label}</p>
                  <p className="text-sm text-gray-600">{slot.time}</p>
                  {formData.appointmentDate && !isOpen && (
                    <p className="text-xs text-gray-500 mt-1">No longer available today</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={prevStep}>Back</Button>
        <Button onClick={nextStep} disabled={isNextDisabled}>Next</Button>
      </div>
    </div>
  );
}