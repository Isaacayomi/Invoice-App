"use client";

import * as React from "react";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

export function Calendar28() {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(
    new Date("2025-06-01")
  );
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [value, setValue] = React.useState(formatDate(date));

  return (
    <div className="flex flex-col gap-3 pb-[25px]">
      <Label htmlFor="date" className="px-1 text-[#7E88C3] dark:text-[#DFE3FA]">
        Invoice Date
      </Label>
      <div className="relative flex gap-2 ">
        <Input
          id="date"
          value={value}
          placeholder="June 01, 2025"
          className="border border-[#7E88C3] font-bold text-[15px] placeholder:text-[#7E88C3] font-leagueSpartan !focus:border-[#7E88C3] dark:text-[#7E88C3] !focus:outline-[#7E88C3] !active:border-[#7E88C3]  pr-10 h-12 rounded-md"
          onChange={(e) => {
            const date = new Date(e.target.value);
            setValue(e.target.value);
            if (isValidDate(date)) {
              setDate(date);
              setMonth(date);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date-picker"
              variant="ghost"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2 dark:text-[#7E88C3] dark:hover:text-[#7E88C3] dark:focus:text-[#7E88C3] dark:active:text-[#7E88C3] "
            >
              <CalendarIcon className="size-3.5" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0 dark:bg-[#252945] dark:text-[#DFE3FA] "
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              className="invoice-calendar "
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date);
                setValue(formatDate(date));
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
