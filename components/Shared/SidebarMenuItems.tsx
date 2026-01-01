
import { ReactNode } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

import UserDashboardIcon from "../Icons/UserDashboardIcon";
import CartIcon from "../Icons/CartIcon";
import AccountingIcon from "../Icons/ReviewsIcon";
import CrmIcon from "../Icons/AdminDashboardIcon/CrmIcon";
import InvoiceIcon from "../Icons/InvoiceIcon";
import PurchaseIcon from "../Icons/PurchaseIcon";
import HeadPhoneIcon from "../Icons/HeadPhone";
import GearIcon from "../Icons/GearIcon";
import DropdownIcon from "../Icons/DropdownIcon";
import DashboardIcon from "../Icons/DashboardIcon";
import TrialManagementIcon from "../Icons/TrialManagementIcon";
import UsersIcon from "../Icons/AdminDashboardIcon/UsersIcon";
import StatisticsIcon from "../Icons/ClientDashboardIcon/StatisticsIcon";
import WalletIcon from "../Icons/AdminDashboardIcon/WalletIcon";
import DollerIcon from "../Icons/AdminDashboardIcon/DollerIcon";
import BillingIcon from "../Icons/AdminDashboardIcon/BillingIcon";


interface MenuProps {
  id?: string;
  label?: string;
  href?: string;
  icon?: ReactNode | string;
  subMenu?: {
    id?: string;
    subLabel?: string;
    subHref?: string;
    iconTwo?: ReactNode;
    children?: MenuProps[];
    requiredPermission?: string;
  }[];
  iconTwo?: ReactNode;
  children?: MenuProps[];
  hasChild?: boolean;
  requiredPermission?: string;
}

export const companyMenuItems: MenuProps[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard/dashboards",
    hasChild: true,
    icon: <DashboardIcon className="xl:size-6 size-5" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-5 w-4 xl:h-5 h-4" />,
    subMenu: [
      // {
      //   id: "pro-dash",
      //   subLabel: "Project Dashboard",
      //   subHref: "/dashboard/dashboards/project-dashboard",
      // },
      {
        id: "acc-dash",
        subLabel: "Accounting Dashboard",
        subHref: "/dashboard/dashboards/accounting-dashboard",
      },
      {
        id: "crm-dash",
        subLabel: "CRM Dashboard",
        subHref: "/dashboard/dashboards/crm-dashboard",
      },
    ],
  },
  {
    id: "user-dashboard",
    label: "User Dashboard",
    href: "/dashboard/user-dashboard",
    hasChild: true,
    icon: <UserDashboardIcon className="xl:size-6 size-5" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-5 w-4 xl:h-5 h-4" />,
    subMenu: [
      {
        id: "user",
        subLabel: "User",
        subHref: "/dashboard/user-dashboard/user",
      },
      {
        id: "role",
        subLabel: "Role",
        subHref: "/dashboard/user-dashboard/role",
      },
    ],
  },
  {
    id: "items",
    label: "Items",
    href: "/dashboard/items",
    icon: <CartIcon className="xl:size-6 size-5" />,
  },
  {
    id: "accounting",
    label: "Accounting",
    href: "/dashboard/accounting",
    hasChild: true,
    icon: <AccountingIcon className="xl:size-6 size-5" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-5 w-4 xl:h-5 h-4" />,
    subMenu: [
      {
        id: "customer",
        subLabel: "Customer",
        subHref: "/dashboard/accounting/customer",
      },
      {
        id: "vendor",
        subLabel: "Vendor",
        subHref: "/dashboard/accounting/vendor",
      },
      {
        id: "banking",
        subLabel: "Banking",
        iconTwo: (
          <MdOutlineKeyboardArrowDown className="xl:w-5 w-4 xl:h-5 h-4" />
        ),
        children: [
          {
            id: "account",
            label: "Account",
            href: "/dashboard/accounting/banking/account",
          },
          {
            id: "chart",
            label: "Chart of Account",
            href: "/dashboard/accounting/banking/chart-of-account",
          },
          {
            id: "transfer",
            label: "Transfer",
            href: "/dashboard/accounting/banking/transfer",
          },
        ],
      },
      {
        id: "income",
        subLabel: "Income",
        iconTwo: (
          <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />
        ),
        children: [
          {
            id: "revenue",
            label: "Revenue",
            href: "/dashboard/accounting/income/revenue",
          },
          {
            id: "credit-notes",
            label: "Credit Notes",
            href: "/dashboard/accounting/income/credit-notes",
          },
        ],
      },
      {
        id: "expense",
        subLabel: "Expense",
        iconTwo: (
          <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />
        ),
        children: [
          {
            id: "bills",
            label: "Bills",
            href: "/dashboard/accounting/expense/bill",
          },
          {
            id: "payment",
            label: "Payments",
            href: "/dashboard/accounting/expense/payment",
          },
          {
            id: "debit-notes",
            label: "Debit Notes",
            href: "/dashboard/accounting/expense/debit-notes",
          },
        ],
      },
      {
        id: "report",
        subLabel: "Report",
        iconTwo: (
          <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />
        ),
        children: [
          {
            id: "transaction",
            label: "Transaction",
            href: "/dashboard/accounting/report/transaction",
          },
          {
            id: "account-summary",
            label: "Account Summary",
            href: "/dashboard/accounting/report/account-summary",
          },
          {
            id: "income-summary",
            label: "Income Summary",
            href: "/dashboard/accounting/report/income-summary",
          },
          {
            id: "expense-summary",
            label: "Expense Summary",
            href: "/dashboard/accounting/report/expense-summary",
          },
          {
            id: "income-vs-expense",
            label: "Income vs Expense",
            href: "/dashboard/accounting/report/income-vs-expense",
          },
          {
            id: "tax-summary",
            label: "Tax Summary",
            href: "/dashboard/accounting/report/tax-summary",
          },
          {
            id: "profit-loss",
            label: "Profit & Loss",
            href: "/dashboard/accounting/report/profit-loss",
          },
          {
            id: "invoice-summary",
            label: "Invoice Summary",
            href: "/dashboard/accounting/report/invoice-summary",
          },
          {
            id: "bill-summary",
            label: "Bill Summary",
            href: "/dashboard/accounting/report/bill-summary",
          },
          {
            id: "product-stock",
            label: "Product Stock",
            href: "/dashboard/accounting/report/product-stock",
          },
        ],
      },
    ],
  },
  {
    id: "crm",
    label: "CRM",
    href: "/dashboard/crm",
    hasChild: true,
    icon: <CrmIcon className="xl:size-6 size-5" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />,
    subMenu: [
      { id: "lead", subLabel: "Lead", subHref: "/dashboard/crm/lead" },
      /*     { id: "deal", subLabel: "Deal", subHref: "/dashboard/crm/deal" }, */
      {
        id: "system-setup",
        subLabel: "System Setup",
        subHref: "/dashboard/crm/system-setup",
      },
      {
        id: "report",
        subLabel: "Report",
        iconTwo: (
          <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />
        ),
        children: [
          {
            id: "lead",
            label: "Lead",
            href: "/dashboard/crm/report/report-lead",
          },
          /*       { id: "deal", label: "Deal", href: "/dashboard/crm/report/report-deal" }, */
        ],
      },
    ],
  },
  {
    id: "invoice",
    label: "Invoice",
    href: "/dashboard/invoice",
    hasChild: false,
    icon: <InvoiceIcon className="xl:size-6 size-5" />,
  },
  {
    id: "purchases",
    label: "Purchases",
    href: "/dashboard/purchases",
    hasChild: true,
    icon: <PurchaseIcon className="xl:size-6 size-5" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />,
    subMenu: [
      {
        id: "purchase",
        subLabel: "Purchase",
        subHref: "/dashboard/purchases/purchase",
      },
      {
        id: "purchase-report",
        subLabel: "Purchase-Report",
        subHref: "/dashboard/purchases/purchase-report",
      },
    ],
  },
  {
    id: "helpDesk",
    label: "Help Desk",
    href: "/dashboard/helpdesk",
    hasChild: false,
    icon: <HeadPhoneIcon className="xl:size-6 size-5" />,
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    hasChild: true,
    icon: <GearIcon className="xl:size-6 size-5" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-6 w-5 xl:h-6 h-5" />,
    subMenu: [
      {
        id: "system-settings",
        subLabel: "System Settings",
        subHref: "/dashboard/settings/system-settings",
      },
      {
        id: "subscription-plan",
        subLabel: "Setup Subscription Plan",
        subHref: "/dashboard/settings/subscription-plan",
      },
      {
        id: "referral-program",
        subLabel: "Referral Program",
        subHref: "/dashboard/settings/referral-program",
      },
      // { id: "order", subLabel: "Order", subHref: "/dashboard/settings/order" },
    ],
  },
];

// Super Admin Menu Configuration
export const superAdminMenuItems: MenuProps[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/admin/dashboard",
    hasChild: false,
    icon: <DashboardIcon className="xl:size-6 size-5" />,
  },
  {
    id: "customers",
    label: "Customer Management",
    href: "/admin/dashboard/customer-management",
    hasChild: false,
    icon: <UsersIcon   className="xl:size-6 size-5"/>,
  },
 {
  id:"subscriptions",
  label:"Subscriptions",
  href:"/admin/dashboard/subscriptions",
  hasChild:false,
  icon:<WalletIcon className="xl:size-6 size-5"/>

 },
  {
    id: "payment-plans",
    label: "Payment Plans",
    href: "/admin/dashboard/payment-plans",
    hasChild: true,
    icon: <DollerIcon className="xl:size-6 size-5" />,
   
  },
  
  {
    id: "billing-history",
    label: "Billing History",
    href: "/admin/dashboard/billing-history",
    hasChild: false,
    icon: <BillingIcon className="xl:size-6 size-5" />,
  },
];

// Company Menu Configuration

// User Menu Configuration
export const userMenuItems: MenuProps[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard/ ",
    hasChild: false,
    icon: <DashboardIcon className="xl:size-5 size-4" />,
    // iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-5 w-4 xl:h-5 h-4" />,
    // subMenu: [
    //   // {
    //   //   id: "pro-dash",
    //   //   subLabel: "Project Dashboard",
    //   //   subHref: "/dashboard/dashboards/project-dashboard",
    //   // },
    //   {
    //     id: "analytics",
    //     subLabel: "Analytics",
    //     subHref: "/dashboard/analytics",
    //   },

    // ],
     
  },
  {
     id: "analytics",
     label: "Analytics",
     href:"/dashboard/analytics",
     hasChild:false,
     icon:<StatisticsIcon className="xl:size-5 size-4"/>

  },
  {
    id: "reviews",
    label: "Reviews",
    href: "/dashboard/reviews",
    hasChild: true,
    icon: <AccountingIcon className="xl:size-5 size-4" />,
    iconTwo: <MdOutlineKeyboardArrowDown className="xl:w-5 w-4 xl:h-5 h-4" />,
    subMenu: [
      {
        id: "send-request",
        subLabel: "Send Request",
        subHref: "/dashboard/reviews/send-request",
      },
      {
        id: "review-link",
        subLabel: "QR & Review Link",
        subHref: "/dashboard/reviews/review-link",
      },
      {
        id: "reviews-ai",
        subLabel: "Reviews AI",
        subHref: "/dashboard/reviews/reviews-ai",
      },
      {
        id: "ai-agents",
        subLabel: "AI Agents",
        subHref: "/dashboard/reviews/ai-agents",
      },
    ],
  },
  {
    id: "subscript-plan",
    label: "Subscriptions & Plans",
    href: "/dashboard/subscriptions-plans",
    hasChild: false,
    icon: <InvoiceIcon className="xl:size-5 size-4" />,
  },
  {
    id: "trial-management",
    label: "Trial Management",
    href: "/trial-management",
    hasChild: false,
    icon: <TrialManagementIcon className="xl:size-5 size-4" />,
  },
];

// Client Menu Configuration
export const clientMenuItems: MenuProps[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "🏠",
  },
  {
    id: "orders",
    label: "My Orders",
    href: "/dashboard/orders",
    icon: "📦",
  },
  {
    id: "invoices",
    label: "Invoices",
    href: "/dashboard/invoices",
    icon: "🧾",
  },
  {
    id: "support",
    label: "Support",
    href: "/dashboard/support",
    icon: "🎧",
  },
  {
    id: "account",
    label: "Account",
    href: "/dashboard/account",
    icon: "👤",
  },
];

export function getMenuItemsByRole(role: string): MenuProps[] {
  switch (role) {
    case "SUPERADMIN":
      return superAdminMenuItems;
    case "OWNER":
      return companyMenuItems;
    case "USER":
      return userMenuItems;
    case "client":
      return clientMenuItems;
    default:
      return null;
  }
}

