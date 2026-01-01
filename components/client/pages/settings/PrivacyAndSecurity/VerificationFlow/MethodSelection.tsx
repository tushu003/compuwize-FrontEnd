import { useState } from "react";
import CustomButton from "@/components/reusable/CustomButton";
import { cn } from "@/lib/utils";
import CrossIcon from "@/components/Icons/ClientDashboardIcon/Home/CrossIcon";

type MethodSelectionProps = {
  onSelect: (method: "email" | "phone") => void;
  onClose: () => void;
};

const subTitleCls =
  "self-stretch text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]";

const modalCls =
  "flex  flex-col items-start border border-[color:var(--Stroke,#272725)] [background:var(--color-grey-main-page-bg,#1D1D1D)] shadow-[-11px_12px_25px_0_rgba(0,0,0,0.20)] rounded-2xl border-solid";

const options = [
  {
    id: "text",
    title: "Text Message",
    description: "Get a one-time passcode through text message.",
  },
  {
    id: "email",
    title: "Default",
    description: "Get a one-time passcode through email",
  },
];

export const MethodSelection: React.FC<MethodSelectionProps> = ({
  onSelect,
  onClose,
}) => {
  const [selected, setSelected] = useState<"email" | "phone" | null>(null);

  const isSelected = (method: "email" | "phone") => selected === method;

  return (
    <div className="relative w-full md:min-w-[726px]">
      <button
        onClick={onClose}
        className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors absolute
         top-2 right-4 z-10"
        type="button"
      >
        <CrossIcon />
      </button>
      {/* First div */}
      <div className="p-6">
        <h3 className="self-stretch text-[#C1C2C5] text-lg font-semibold leading-[160%] mb-2">
          Choose Verification Method
        </h3>
        <p className={subTitleCls}>
          Select how you'd like to verify your identity
        </p>
      </div>

      <div className="border-b-[#272725] border-b w-full"></div>

      <div className="p-3 w-full ">
        {options.map((option) => (
          <div
            key={option.id}
            className="px-1 py-3 flex gap-3 cursor-pointer group"
            onClick={() => setSelected(option.id as "phone" | "email")}
          >
            {/* Radio Circle */}
            <div className="mt-1">
              <div
                className={cn(
                  "w-5 h-5 rounded-full border-2 flex shirink-0 items-center justify-center transition-colors",
                  selected === option.id
                    ? "border-[#FE5000]"
                    : "border-[#373A40] group-hover:border-[#5C5F66]"
                )}
              >
                {selected === option.id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FE5000]" />
                )}
              </div>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-1">
              <h4
                className={cn(
                  "font-[Manrope] text-base font-medium leading-tight",
                  selected === option.id ? "text-white" : "text-[#C1C2C5]"
                )}
              >
                {option.title}
              </h4>
              <p className="font-[Manrope] text-sm text-[#909296] leading-snug">
                {option.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex w-full flex-col gap-3 px-6 py-4 border-t border-[#2C2E33] sm:flex-row sm:justify-end">
        <CustomButton
          variant="outline"
          onClick={onClose}
          className="w-full border-[#383A3F] text-[#C1C2C5] sm:w-auto"
        >
          Cancel
        </CustomButton>
        <CustomButton
          onClick={() => selected && onSelect(selected)}
          disabled={!selected}
          className="w-full sm:w-auto"
        >
          Continue
        </CustomButton>
      </div>
    </div>
  );
};
