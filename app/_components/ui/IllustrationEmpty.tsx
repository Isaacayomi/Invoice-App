import Image from "next/image";

function IllustrationEmpty() {
  return (
    <div className="pt-25.5 min-h-screen">
      <Image
        src="/assets/illustration-empty.svg"
        alt="Empty invoice illustration"
        width={193.07}
        height={160}
        className="pb-10.5 mx-auto w-87.5 lg:pb-7.5"
      />
      <div className="text-center">
        <p className="pb-5.75 font-bold text-2xl text-[#0C0E16] dark:text-white tracking-[-0.75px]">
          There is nothing here
        </p>
        <p className="max-w-44 font-medium text-[13px] w-full tracking-[-0.1px] text-[#888EB0]  mx-auto ">
          Create an invoice by clicking the{" "}
          <span className="font-bold dark:text-white text-[#0C0E16]">New</span>{" "}
          button and get started
        </p>
      </div>
    </div>
  );
}
export default IllustrationEmpty;
