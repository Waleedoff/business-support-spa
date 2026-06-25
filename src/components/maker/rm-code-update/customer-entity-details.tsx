import { FiUser } from "react-icons/fi";
import { CustomerEntityData } from "src/core/types/rm-code-update.type";

interface CustomerEntityDetailsProps {
  data: CustomerEntityData;
}

export function CustomerEntityDetails({ data }: CustomerEntityDetailsProps) {
  return (
    <div className="bg-primary border border-white/10 rounded-lg">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <div className="flex items-center gap-2 text-primary-200 font-semibold text-sm">
          <FiUser className="w-4 h-4" />
          Customer Entity Details
        </div>
        {data.kycVerified && (
          <span className="text-xs font-semibold text-success-400 bg-success/15 border border-success/25 px-2.5 py-0.5 rounded-full tracking-wide">
            KYC VERIFIED
          </span>
        )}
      </div>

      <div className="px-5 py-4 grid grid-cols-2 gap-x-8 gap-y-4">
        <div>
          <p className="text-xs text-primary-300 mb-0.5">CIF Number</p>
          <p className="text-sm font-semibold text-white">{data.cifNumber}</p>
        </div>
        <div>
          <p className="text-xs text-primary-300 mb-0.5">Customer Name</p>
          <p className="text-sm font-bold text-white leading-tight">
            {data.customerName}
          </p>
        </div>
        <div>
          <p className="text-xs text-primary-300 mb-0.5">Current RM Code</p>
          <p className="text-sm font-semibold text-white">
            {data.currentRmCode}
          </p>
        </div>
        <div>
          <p className="text-xs text-primary-300 mb-0.5">Current RM Name</p>
          <p className="text-sm font-semibold text-white">
            {data.currentRmName}
          </p>
        </div>
        <div>
          <p className="text-xs text-primary-300 mb-0.5">Current Region</p>
          <p className="text-sm font-semibold text-white">
            {data.currentRegion}
          </p>
        </div>
        <div>
          <p className="text-xs text-primary-300 mb-0.5">
            Active Application Count
          </p>
          <p className="text-sm font-semibold text-white flex items-center gap-1.5">
            {data.activeApplicationCount}
            <span className="w-4 h-4 rounded-full bg-warning text-white text-[10px] font-bold flex items-center justify-center">
              !
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
