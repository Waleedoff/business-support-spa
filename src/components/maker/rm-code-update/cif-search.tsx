import { FormEvent } from "react";
import { FiSearch } from "react-icons/fi";

interface CifSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  loading?: boolean;
}

export function CifSearch({
  value,
  onChange,
  onSearch,
  loading = false,
}: CifSearchProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-primary border border-white/10 rounded-lg px-6 py-4"
    >
      <label className="block text-xs font-semibold text-primary-300 mb-2 tracking-wide uppercase">
        CIF (Customer Identification File)
        <span className="text-danger ms-0.5">*</span>
      </label>

      <div className="flex items-center gap-3">
        <div className="relative w-72">
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter Numeric CIF"
            className="w-full h-10 px-3 pr-9 border border-white/15 rounded bg-primary-700 text-sm text-white placeholder:text-primary-300 focus:outline-none focus:ring-1 focus:ring-primary-300 focus:border-primary-300"
          />
          <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-300 w-4 h-4 pointer-events-none" />
        </div>

        <button
          type="submit"
          disabled={!value.trim() || loading}
          className="h-10 px-6 bg-white text-primary text-sm font-semibold rounded flex items-center gap-2 hover:bg-primary-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <FiSearch className="w-4 h-4" />
          SEARCH
        </button>
      </div>
    </form>
  );
}
