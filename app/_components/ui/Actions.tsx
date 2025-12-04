import Button from "./Button";

function Actions() {
  return (
    <div className="bg-white py-[21px] px-[24px] flex items-center justify-center gap-[8px] ">
      <Button
        backgroundColor="bg-[#F9FAFE] hover:bg-[#F9FAFE]/50"
        padding="py-[18px] px-[27px]"
        text="font-bold text-[15px] text-[#7E88C3] w-[89px] text-center cursor-pointer"
      >
        Edit
      </Button>
      <Button
        backgroundColor="bg-[#EC5757] hover:bg-[#EC5757]/50"
        padding="py-[18px] px-[27px]"
        text="font-bold text-[15px] text-white w-[89px] text-center cursor-pointer"
      >
        Delete
      </Button>
      <Button
        backgroundColor="bg-[#7C5DFA] hover:bg-[#7c5dfa5e]"
        padding="py-[18px] px-[27px]"
        text="font-bold text-[15px] text-white w-[149px] text-center cursor-pointer"
      >
        Mark as Paid
      </Button>
    </div>
  );
}
export default Actions;
