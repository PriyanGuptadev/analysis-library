import { useState } from "react";
import AssetCard from "../components/AssetCard";
import { assets } from "../data/mockData";
import AssetModal from "../components/AssetModel";
import SearchBar from "../components/SearchBar";

function LibraryPage() {
  const [selectedAsset, setSelectedAsset] = useState<null | typeof assets[number]>(null);
  const tabs = ["Featured", "KPI", "Layouts", "Storyboards"] as const;
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>("Featured");
  const [search, setSearch] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);


  const filteredAssets = assets.filter((asset) => {
    if (activeTab === "Featured" && !asset.featured) return false;
    if (activeTab === "KPI" && asset.type !== "kpi") return false;
    if (activeTab === "Layouts" && asset.type !== "layout") return false;
    if (activeTab === "Storyboards" && asset.type !== "storyboard") return false;

    if (search) {
      const query = search.toLowerCase();
      return (asset.name.toLowerCase().includes(query) || asset.description.toLowerCase().includes(query));
    }
    return true;
  });


  return <>
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* tabs */}
      <div className="flex gap-2 border-b pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm transition
              ${activeTab === tab
                ? "bg-black text-white"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search area*/}
      <div className="mt-6 max-w-xl">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            if (value && !recentSearches.includes(value)) {
              setRecentSearches((prev) => [value, ...prev].slice(0, 5));
            }
          }}
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="mt-2 text-xs text-gray-500 underline">
            Clear search
          </button>
        )}

        {recentSearches.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-400">
            <span>Recent:</span>
            {recentSearches.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 bg-gray-100 rounded">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Asset*/}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <AssetCard
            key={asset.id}
            asset={asset}
            onClick={() => setSelectedAsset(asset)}
          />
        ))}
      </div>

      {/* not found */}
      {filteredAssets.length === 0 && (
        <div className="mt-12 text-sm text-gray-500">
          Not found. Try a different search.
        </div>
      )}

      {/* Modal */}
      {selectedAsset && (
        <AssetModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)} />
      )}
    </div>
  </>;
}

export default LibraryPage;
