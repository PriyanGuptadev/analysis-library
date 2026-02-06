type Props = {
  value: string;
  onChange: (value: string) => void;
};

function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Start to search..."
        className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm
                   focus:outline-none focus:ring-2 focus:ring-gray-200"
      />
    </div>
  );
}

export default SearchBar;
