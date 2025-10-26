import DiceIconContainer from "@/app/components/DiceIconContainer";
import Link from "next/link";

export const Branding = () => {
  return (
    <div className="flex items-center">
      <DiceIconContainer />
      <Link href="/" className="text-xl font-semibold flex items-center">
        Kniffel Extreme
      </Link>
    </div>
  );
};
