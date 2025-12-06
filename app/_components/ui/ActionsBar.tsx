import Actions from "./Action";
import Pending from "./Pending";

function ActionsBar() {
  return (
    <>
      {/* Mobile actions */}
      <div className="bg-white  py-[21px] px-6 md:hidden rounded-lg dark:bg-[#252945]  ">
        <Actions />
      </div>

      {/* Desktop actions */}
      <div className="hidden md:flex items-center justify-between bg-white dark:bg-[#1E2139] py-[21px] px-6 rounded-lg mb-6  ">
        <div className=" hidden md:flex items-center gap-5   ">
          <p className="text-[13px] font-medium text-[#858BB2] dark:text-[#DFE3FA]">
            Status
          </p>
          <Pending />
        </div>

        <div>
          <Actions />
        </div>
      </div>
    </>
  );
}
export default ActionsBar;
