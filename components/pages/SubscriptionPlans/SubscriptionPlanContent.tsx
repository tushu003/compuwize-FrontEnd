import CustomTabs from "@/components/reusable/Features/CustomTabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MyPlan from "./MyPlan";
import Subscriptions from "./Subscriptions";
import BillingHistoryTable from "./BillingHistoryTable";

const SubscriptionPlanContent = () => {
  return (
    <section>
      {/* titlte and subtitle */}
      <div className="mb-4">
        <h1 className="page-title">Subscriptions & Plans</h1>
        <p className="page-subtitle">
          Keep track of your subscription details, update your billing
          information, and control your accounts payment
        </p>
      </div>

      {/* tabs */}
      <div>
        <CustomTabs
          defaultValue={"my-plan"}
          tabs={[
            {
              value: "my-plan",
              label: "My Plan",
              content: <MyPlan/>
            },
            {
              value: "subscriptions",
              label: "Subscriptions",
              content: <Subscriptions/>,
            },
            {
              value: "billing-history",
              label: "Billing History",
              content: <BillingHistoryTable/>,
            },
          ]}
        ></CustomTabs>
      </div>

      
    </section>
  );
};

export default SubscriptionPlanContent;
