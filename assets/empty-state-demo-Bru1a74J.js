var e=`import { ShoppingBasket } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/dashboard";

export default function EmptyStateDemo() {
  return (
    <EmptyState className="w-full max-w-md" art={<ShoppingBasket />} title="No orders yet">
      <span className="gz-hint">Orders from the market show up here. Open your stall to get the first one.</span>
      <Button size="sm">Open the stall</Button>
    </EmptyState>
  );
}
`;export{e as default};