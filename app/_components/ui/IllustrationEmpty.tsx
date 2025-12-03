import Image from "next/image";

function IllustrationEmpty() {
  return (
    <div className="pt-[102px]">
      <Image
        src="/assets/illustration-empty.svg"
        alt="Empty invoice illustration"
        width={193.07}
        height={160}
        className="pb-[42px] mx-auto"
      />
      <div className="text-center">
        <p className="pb-[23px] font-bold text-2xl text-[#0C0E16] tracking-[-0.75px]">
          There is nothing here
        </p>
        <p className="max-w-[176px] font-medium text-[13px] w-full text-[#888EB0] tracking-[-0.1px]  mx-auto">
          Create an invoice by clicking the{" "}
          <span className="font-bold">New</span> button and get started
        </p>
      </div>
    </div>
  );
}
export default IllustrationEmpty;
