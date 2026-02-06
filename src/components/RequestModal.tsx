type Props = {
  onClose: () => void;
  onSubmit: () => void;
};

function RequestModal({ onClose, onSubmit }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded w-full max-w-md p-6">
        <h2 className="text-lg font-semibold">Request Access</h2>

        <p className="text-sm text-gray-600 mt-3">
          Request access to this library. You’ll be notified once approved.
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="text-sm px-3 py-1">
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className="text-sm bg-black text-white px-3 py-1 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default RequestModal;
