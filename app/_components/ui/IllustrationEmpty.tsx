import Image from "next/image";

function IllustrationEmpty() {
  return (
    <div className="pt-[102px]">
      <Image
        src="/assets/illustration-empty.svg"
        alt="Empty invoice illustration"
        width={193.07}
        height={160}
        className="pb-[42px] mx-auto w-[350px] lg:pb-[30px]"
      />
      <div className="text-center">
        <p className="pb-[23px] font-bold text-2xl text-[#0C0E16] dark:text-white tracking-[-0.75px]">
          There is nothing here
        </p>
        <p className="max-w-44 font-medium text-[13px] w-full tracking-[-0.1px] text-[#888EB0]  mx-auto ">
          Create an invoice by clicking the{" "}
          <span className="font-bold text-white">New</span> button and get
          started
        </p>
      </div>
    </div>
  );
}
export default IllustrationEmpty;
