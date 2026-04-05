import { useState } from 'react';
import Modal from './components/Modal';

const CAMPING_GEAR = [
  { id: 1, name: 'Tent', weight: 3500 },
  { id: 2, name: 'Sleeping Bag', weight: 1200 },
  { id: 3, name: 'Camping Stove', weight: 800 },
];

export default function App() {
  const totalWeight = CAMPING_GEAR.reduce((sum, item) => sum + item.weight, 0);

  // Warm-up modal state
  const [isOpen, setIsOpen] = useState(false);

  // Step 6: Assignment modal states
  const [showInfo, setShowInfo] = useState(false);
  const [showSecond, setShowSecond] = useState(false);

  return (
    <div className="p-8">

      {/* ── Warm-up section ── */}
      <h2 className="text-2xl font-bold mb-4">Camping Trip Summary</h2>
      <p className="text-xl font-black text-blue-600 mb-4">
        Backpack weight: {totalWeight} g
      </p>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-zinc-800 text-white px-4 py-2 rounded shadow hover:bg-zinc-700"
      >
        View Equipment
      </button>

      {/* Warm-up inline modal (as given in the PDF) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-80">
            <h3 className="text-xl font-bold mb-4">Packed Items</h3>
            <ul className="mb-6 space-y-2">
              {CAMPING_GEAR.map(item => (
                <li key={item.id} className="border-b pb-1 flex justify-between">
                  <span>{item.name}</span>
                  <span className="text-gray-500">{item.weight} g</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-gray-200 text-gray-800 font-bold py-2 rounded hover:bg-gray-300"
            >
              Close Window
            </button>
          </div>
        </div>
      )}

      {/* ── Assignment section ── */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Modal testing</h2>
      <div className="flex gap-3">

        {/* Step 7: Button that opens first modal */}
        <button
          onClick={() => setShowInfo(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-500"
        >
          Show details
        </button>

        {/* Step 9: Second button for second modal */}
        <button
          onClick={() => setShowSecond(true)}
          className="bg-green-700 text-white px-4 py-2 rounded shadow hover:bg-green-600"
        >
          Show details
        </button>
      </div>

      {/* Step 8: First Modal — reusable <Modal> component with injected content */}
      <Modal isOpen={showInfo} onClose={() => setShowInfo(false)}>
        <h3 className="text-xl font-bold mb-4">Packed Equipment</h3>
        <ul className="space-y-2">
          {CAMPING_GEAR.map((item) => (
            <li key={item.id} className="border-b pb-1 flex justify-between">
              <span>{item.name}</span>
              <span className="text-gray-500">{item.weight} g</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-400 mt-4">
          This is content injected inside the modal!
        </p>
      </Modal>

      {/* Step 9: Second Modal — same component, different content */}
      <Modal isOpen={showSecond} onClose={() => setShowSecond(false)}>
        <h3 className="text-xl font-bold text-green-600 mb-2">
          Second popup with same Modal component!!!
        </h3>
        <p className="text-gray-500">Content changes but the Modal is the same!</p>
      </Modal>

    </div>
  );
}