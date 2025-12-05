import { AlertDialog, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import Button from "./Button";
import { AlertDialogDemo } from "./DeleteModal";

function Actions() {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        backgroundColor="bg-[#F9FAFE] hover:bg-[#F9FAFE]/50"
        padding="py-[18px] px-[27px]"
        text="font-bold text-[15px] text-[#7E88C3] w-[89px] text-center cursor-pointer"
      >
        Edit
      </Button>
      <AlertDialogDemo />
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
