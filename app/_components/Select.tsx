"use client";

import { useState, useRef, useEffect } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

type Option = {
  label: string;
  value: string;
};

type SelectProps = {
  label: string;
  options: Option[];
  register: UseFormRegisterReturn;
  error?: string;
};

export default function Select({
  label,
  options,
  register,
  error,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative ">
      <label className="flex flex-col pb-6.25">
        <span className="text-[13px] font-medium text-[#7E88C3] dark:text-[#DFE3FA] mb-2">
          {label}
        </span>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="dark:bg-[#252945] h-12 px-4 rounded-lg border border-[#7E88C3] text-left text-[15px] font-bold text-[#7E88C3] flex justify-between items-center w-full cursor-pointer"
        >
          {selected.label}
          <svg
            className={`w-4 h-4 ml-2 transition-transform  ${
              open ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        <input type="hidden" value={selected.value} {...register} />

        <ul
          className={`absolute top-full mt-2 w-full md:w-50 bg-white dark:bg-[#252945] rounded-lg shadow-lg z-10 overflow-hidden transition-all duration-200 ${
            open
              ? "max-h-60 opacity-100 pointer-events-auto"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
              className="px-4 py-3 text-[15px] font-bold text-[#7E88C3] hover:bg-[#F9FAFE] dark:hover:bg-[#1E2139] cursor-pointer border-b border-[#DFE3FA] dark:border-[#3B3F5C] last:border-b-0"
            >
              {option.label}
            </li>
          ))}
        </ul>

        {error && (
          <span className="text-red-500 text-[12px] mt-1">{error}</span>
        )}
      </label>
    </div>
  );
}
