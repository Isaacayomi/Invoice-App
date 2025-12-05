import Draft from "./_components/ui/Draft";
import InvoiceCard from "./_components/ui/InvoiceCard";
import InvoiceCreation from "./_components/ui/InvoiceCreation";
import Paid from "./_components/ui/Paid";
import Pending from "./_components/ui/Pending";

export default function Page() {
  // return <IllustrationEmpty />;

  return (
    <>
      <div>
        <InvoiceCard>
          <Pending />
        </InvoiceCard>

        <InvoiceCard>
          <Paid />
        </InvoiceCard>

        <InvoiceCard>
          <Draft />
        </InvoiceCard>
      </div>
      <InvoiceCreation />
    </>
  );
}
