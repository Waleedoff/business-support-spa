import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";
import {
  RmAssignmentFormData,
  RmOption,
} from "src/core/types/rm-code-update.type";

const RM_OPTIONS: RmOption[] = [
  { code: "RM-1001", name: "Sarah Johnson", region: "Gulf Commercial" },
  { code: "RM-1002", name: "Michael Chen", region: "Asia Pacific" },
  { code: "RM-2001", name: "Emily Rodriguez", region: "EMEA Corporate" },
  { code: "RM-3001", name: "David Kim", region: "North America (Commercial)" },
];

const REASONS = [
  "Customer Request",
  "RM Resignation",
  "Portfolio Rebalancing",
  "Region Transfer",
  "Compliance Requirement",
];

interface RmAssignmentFormProps {
  form: RmAssignmentFormData;
  activeApplicationCount: number;
  onChange: (form: RmAssignmentFormData) => void;
}

export function RmAssignmentForm({
  form,
  activeApplicationCount,
  onChange,
}: RmAssignmentFormProps) {
  const handleRmCodeChange = (code: string) => {
    const selected = RM_OPTIONS.find((o) => o.code === code);
    onChange({
      ...form,
      newRmCode: code,
      newRmName: selected?.name ?? "",
      newRegion: selected?.region ?? "",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Form card */}
      <div className="bg-primary border border-white/10 rounded-lg">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 text-primary-200 font-semibold text-sm">
          <FiRefreshCw className="w-4 h-4" />
          RM Assignment Update
        </div>

        <div className="px-5 py-4 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-primary-300 mb-1.5">
              New RM Code <span className="text-danger">*</span>
            </label>
            <select
              value={form.newRmCode}
              onChange={(e) => handleRmCodeChange(e.target.value)}
              className="w-full h-10 px-3 border border-white/15 rounded bg-primary-700 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary-300 focus:border-primary-300"
            >
              <option value="">Search &amp; Select RM Code</option>
              {RM_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.code} — {opt.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-primary-300 mb-1.5">
              New RM Name
            </label>
            <input
              readOnly
              value={form.newRmName}
              placeholder="Auto-filled"
              className="w-full h-10 px-3 border border-white/10 rounded bg-primary-600 text-sm text-primary-200 placeholder:text-primary-400 cursor-not-allowed"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-primary-300 mb-1.5">
              New Region
            </label>
            <input
              readOnly
              value={form.newRegion}
              placeholder="Auto-filled"
              className="w-full h-10 px-3 border border-white/10 rounded bg-primary-600 text-sm text-primary-200 placeholder:text-primary-400 cursor-not-allowed"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-primary-300 mb-1.5">
              Reason for Change <span className="text-danger">*</span>
            </label>
            <select
              value={form.reasonForChange}
              onChange={(e) =>
                onChange({ ...form, reasonForChange: e.target.value })
              }
              className="w-full h-10 px-3 border border-white/15 rounded bg-primary-700 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary-300 focus:border-primary-300"
            >
              <option value="">Select Reason</option>
              {REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Impact warning */}
      <div className="bg-warning/10 border border-warning/25 rounded-lg px-4 py-3 flex gap-3">
        <FiAlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <p className="text-xs text-primary-200 leading-relaxed">
          <span className="font-semibold text-warning">Impact Warning: </span>
          Updating RM Code will re-route the approval workflows for all{" "}
          <span className="font-semibold text-white">
            {activeApplicationCount} active
          </span>{" "}
          applications to the new RM. Ensure compliance hand-off is completed.
        </p>
      </div>
    </div>
  );
}
