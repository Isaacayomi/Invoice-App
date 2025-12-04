import Pending from "./ui/Pending";

function StatusHeader() {
  return (
    <>
      <div className="flex items-center justify-between m-auto bg-white px-6 rounded-lg mb-4 md:hidden">
        <p className="text-[#888EB0] font-medium text-[13px] tracking-[-0.1px] py-[34px]">
          Status
        </p>
        <Pending />
      </div>
    </>
  );
}

export default StatusHeader;
