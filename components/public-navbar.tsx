import { Branding } from "./branding";
import ThemeController from "@/app/components/ThemeController";

export const PublicNavbar = () => {
  return (
    <div className="flex justify-between navbar bg-base-100 backdrop-blur supports-[backdrop-filter]:bg-base-100/70 border-b border-base-200">
      <Branding />
      <div className="flex-row items-center flex">
        <a className="btn btn-sm btn-ghost">How to play</a>
        <a className="btn btn-sm btn-primary ml-2">Play now</a>
        <div className="ml-4">
          <ThemeController />
        </div>
      </div>
    </div>
  );
};
