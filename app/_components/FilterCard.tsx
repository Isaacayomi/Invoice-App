import { useInvoiceContext } from "../context/useInvoiceContext";

function FilterCard() {
  const status = ["Draft", "Pending", "Paid"];
  const { openFilter, selectedStatuses, setSelectedStatuses } =
    useInvoiceContext();

  const toggleStatus = (stat: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(stat) ? prev.filter((s) => s !== stat) : [...prev, stat]
    );
  };

  return (
    <>
      {openFilter && (
        <div className="absolute mt-40 -left-15 dark:bg-[#252945] bg-[#DFE3FA] rounded-md max-w-48 w-full p-6 shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
          {status.map((stat) => (
            <div key={stat} className="flex items-center gap-[13px]">
              <input
                type="checkbox"
                checked={selectedStatuses.includes(stat)}
                onChange={() => toggleStatus(stat)}
                className="h-4 w-4 cursor-pointer appearance-none rounded bg-white dark:bg-[#1E2139] border border-[#7C5DFA]
                dark:checked:bg-[#7C5DFA] checked:bg-[#7C5DFA] checked:border-[#7C5DFA]
                checked:before:content-['✓']
                checked:before:flex checked:before:items-center checked:before:justify-center
                checked:before:text-white checked:before:text-[12px]"
              />
              <p className="font-bold text-[15px]">{stat}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default FilterCard;
