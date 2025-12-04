import Actions from "./Action";
import Button from "./Button";
import Pending from "./Pending";

function ActionsBar() {
  return (
    <>
      {/* Mobile actions */}
      <div className="bg-white py-[21px] px-[24px] md:hidden  ">
        <Actions />
      </div>

      {/* Desktop actions */}
      <div className="hidden md:flex items-center justify-between bg-white py-[21px] px-[24px] rounded-lg mb-[24px]  ">
        <div className=" hidden md:flex items-center gap-[20px]   ">
          <p className="text-[13px] font-medium text-[#858BB2]">Status</p>
          <Pending />
        </div>

        <div className="">
          <Actions />
        </div>
      </div>
    </>
  );
}
export default ActionsBar;
