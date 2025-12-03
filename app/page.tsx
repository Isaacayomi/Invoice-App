import IllustrationEmpty from "./_components/ui/IllustrationEmpty";
import InvoiceCard from "./_components/ui/InvoiceCard";
import Paid from "./_components/ui/Paid";
import Pending from "./_components/ui/Pending";

export default function Page() {
  // return <IllustrationEmpty />;
  return (
    <div>
      <InvoiceCard>
        <Paid />
      </InvoiceCard>
      <InvoiceCard>
        <Pending />
      </InvoiceCard>
    </div>
  );
}
