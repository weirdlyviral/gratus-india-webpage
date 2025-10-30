export const revalidate = 60;
import DealerForm from "@/components/dealer-form";

export default function DealerApplicationPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <DealerForm />
    </div>
  );
}