import type { Asset } from "../data/mockData";

type Props = {
  asset: Asset;
  onClose: () => void;
};

function AssetModal({ asset, onClose }: Props) {
  return <>
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded w-full max-w-lg p-6">
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-semibold">{asset.name}</h2>
          <button onClick={onClose} className="text-sm">
            ✕
          </button>
        </div>

        <p className="text-sm text-gray-600 mt-4">
          {asset.description}
        </p>

        <div className="mt-6 text-sm text-gray-500">
          Type: {asset.type}
        </div>
        <div className="mt-6 grid grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-gray-400">Account</div>
            <div>2495</div>
          </div>
          <div>
            <div className="text-gray-400">Scope</div>
            <div>Universal</div>
          </div>
          <div>
            <div className="text-gray-400">Count</div>
            <div>6</div>
          </div>
          <div>
            <div className="text-gray-400">Updated</div>
            <div>07/22/2024</div>
          </div>
        </div>
      </div>
    </div>
  </>;
}

export default AssetModal;
