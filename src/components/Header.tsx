type Props = {
  onRequest: () => void;
};

function Header({ onRequest }: Props) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b">
      <h1 className="text-xl font-semibold">Library</h1>
      <button className="text-sm border px-3 py-1 rounded" onClick={onRequest}>
        <span>➕</span>
        Request
      </button>
    </div>
  );
}

export default Header;
