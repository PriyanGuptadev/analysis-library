import type { Asset } from "../data/mockData";

type Props = {
  asset: Asset;
  onClick: () => void;
};

function AssetCard({ asset, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="rounded-lg border bg-white p-5 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
        
      <h3 className="font-medium text-base">{asset.name}</h3>

      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{asset.description}</p>

      <div className="text-xs text-gray-400 mt-4">{asset.timestamp}</div>
    </div>
  );
}

export default AssetCard;
