import { useState } from "react";
import { FiBell, FiUser } from "react-icons/fi";
import { ActiveApplications } from "src/components/maker/rm-code-update/active-applications";
import { CifSearch } from "src/components/maker/rm-code-update/cif-search";
import { CustomerEntityDetails } from "src/components/maker/rm-code-update/customer-entity-details";
import { RmAssignmentForm } from "src/components/maker/rm-code-update/rm-assignment-form";
import {
  ActiveApplication,
  CustomerEntityData,
  RmAssignmentFormData,
} from "src/core/types/rm-code-update.type";

const MOCK_CUSTOMER: CustomerEntityData = {
  cifNumber: "",
  customerName: "GLOBAL LOGISTICS SOLUTIONS INC.",
  currentRmCode: "RM-9920",
  currentRmName: "Robert J. Sterling",
  currentRegion: "North America (Commercial)",
  activeApplicationCount: 3,
  kycVerified: true,
};

const MOCK_APPLICATIONS: ActiveApplication[] = [
  {
    reference: "APP-2023-991",
    status: "Active",
    currentRm: "RM-9920",
    currentRmName: "R. Sterling",
  },
  {
    reference: "APP-2024-102",
    status: "Active",
    currentRm: "RM-9920",
    currentRmName: "R. Sterling",
  },
  {
    reference: "APP-2024-445",
    status: "Active",
    currentRm: "RM-9920",
    currentRmName: "R. Sterling",
  },
];

const EMPTY_FORM: RmAssignmentFormData = {
  newRmCode: "",
  newRmName: "",
  newRegion: "",
  reasonForChange: "",
};

export function RmCodeUpdateContainer() {
  const [cif, setCif] = useState("");
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState<CustomerEntityData | null>(null);
  const [form, setForm] = useState<RmAssignmentFormData>(EMPTY_FORM);

  const handleSearch = async () => {
    if (!cif.trim()) return;
    setLoading(true);
    setCustomer(null);
    setForm(EMPTY_FORM);
    await new Promise((r) => setTimeout(r, 600));
    // TODO: replace with actual service call
    setCustomer({ ...MOCK_CUSTOMER, cifNumber: cif });
    setLoading(false);
  };

  const handleCancel = () => {
    setCif("");
    setCustomer(null);
    setForm(EMPTY_FORM);
  };

  const canSubmit =
    customer !== null && form.newRmCode !== "" && form.reasonForChange !== "";

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <header className="h-[72px] flex items-center justify-between px-6 bg-primary-600 border-b border-white/10 shrink-0">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-primary-300 uppercase mb-0.5">
            Business Support
          </p>
          <h1 className="text-base font-bold text-white leading-none">
            RM Code Update Service
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-primary-200 hover:border-white/50 hover:text-white transition-colors">
            <FiBell className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-primary-200 hover:bg-white/20 hover:text-white transition-colors">
            <FiUser className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
        <CifSearch
          value={cif}
          onChange={setCif}
          onSearch={handleSearch}
          loading={loading}
        />

        {customer && (
          <>
            <div className="grid grid-cols-2 gap-5">
              <CustomerEntityDetails data={customer} />
              <ActiveApplications applications={MOCK_APPLICATIONS} />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <RmAssignmentForm
                form={form}
                activeApplicationCount={customer.activeApplicationCount}
                onChange={setForm}
              />
              <div />
            </div>
          </>
        )}
      </div>

      {/* Footer actions — only visible when results are shown */}
      {customer && (
        <footer className="shrink-0 flex items-center justify-end gap-3 px-6 py-4 bg-primary-600 border-t border-white/10">
          <button
            onClick={handleCancel}
            className="h-10 px-6 border border-white/20 rounded text-sm font-semibold text-primary-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            CANCEL
          </button>
          <button
            disabled={!canSubmit}
            className="h-10 px-6 bg-white text-primary rounded text-sm font-semibold flex items-center gap-2 hover:bg-primary-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            SUBMIT TO CHECKER
          </button>
        </footer>
      )}
    </div>
  );
}
