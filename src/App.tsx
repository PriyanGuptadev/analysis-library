import { useState } from "react";
import Header from "./components/Header";
import LibraryPage from "./pages/LibraryPage";
import RequestModal from "./components/RequestModal";

function App() {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  return (
    <>
      <Header onRequest={() => setShowRequestModal(true)} />

      <LibraryPage />

      {showRequestModal && (
        <RequestModal
          onClose={() => setShowRequestModal(false)}
          onSubmit={() => {
            setShowRequestModal(false);
            setRequestSubmitted(true);

            setTimeout(() => {
              setRequestSubmitted(false);
            }, 3000);
          }}
        />
      )}

      {requestSubmitted && (
        <div className="fixed bottom-6 right-6 bg-black text-white text-sm px-4 py-2 rounded">
          Request submitted successfully
        </div>
      )}
    </>
  );
}

export default App;
