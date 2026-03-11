"use client";

const LANGUAGES = [
  "All", "JavaScript", "TypeScript", "Python", "Rust",
  "Go", "Java", "C++", "Ruby", "PHP", "Swift", "Kotlin", "Dart",
];

const SORT_OPTIONS = [
  { label: "Most Stars", value: "stars" },
  { label: "Most Forks", value: "forks" },
  { label: "Recently Updated", value: "updated" },
];

export default function FilterBar({ filters, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Language filter */}
      <div className="flex items-center gap-2">
        <span className="text-gray-500 text-sm">Language:</span>
        <div className="flex flex-wrap gap-1.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              onClick={() => onChange({ ...filters, language: lang === "All" ? "" : lang })}
              className={`text-xs px-3 py-1 rounded-full border transition ${
                (filters.language === "" && lang === "All") || filters.language === lang
                  ? "bg-indigo-600 border-indigo-500 text-white"
                  : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Sort filter */}
      <div className="flex items-center gap-2 ml-auto">
        <span className="text-gray-500 text-sm">Sort:</span>
        <select
          value={filters.sort}
          onChange={(e) => onChange({ ...filters, sort: e.target.value })}
          className="bg-gray-900 border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-indigo-500 transition"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
