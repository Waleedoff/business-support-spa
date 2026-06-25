import { FiGrid } from "react-icons/fi";
import { ActiveApplication } from "src/core/types/rm-code-update.type";

interface ActiveApplicationsProps {
  applications: ActiveApplication[];
}

const STATUS_STYLE: Record<string, string> = {
  Active: "bg-success/15 text-success-400 border border-success/25",
  Pending: "bg-warning/20 text-warning border border-warning/30",
  Closed: "bg-white/10 text-primary-300 border border-white/15",
};

export function ActiveApplications({ applications }: ActiveApplicationsProps) {
  return (
    <div className="bg-primary border border-white/10 rounded-lg h-fit">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <div className="flex items-center gap-2 text-primary-200 font-semibold text-sm">
          <FiGrid className="w-4 h-4" />
          Active Applications
        </div>
        <span className="text-xs text-primary-300">
          Showing {applications.length} open records
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-5 py-2.5 text-xs font-semibold text-primary-300 tracking-wide">
                Reference
              </th>
              <th className="text-left px-5 py-2.5 text-xs font-semibold text-primary-300 tracking-wide">
                Status
              </th>
              <th className="text-left px-5 py-2.5 text-xs font-semibold text-primary-300 tracking-wide">
                Current RM
              </th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr
                key={app.reference}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="px-5 py-3 text-sm font-medium text-primary-200">
                  {app.reference}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      STATUS_STYLE[app.status] ?? ""
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="block text-sm font-semibold text-white">
                    {app.currentRm}
                  </span>
                  <span className="text-xs text-primary-300">
                    {app.currentRmName}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
