import React from 'react';

// Step 2: TypeScript interface with required props
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  // Step 3: Hide completely if not open
  if (!isOpen) return null;

  return (
    // Step 4: Full-screen dark background — clicking it closes the modal
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* White box — clicking inside does NOT close the modal */}
      <div
        className="bg-white p-8 rounded-2xl shadow-xl w-96 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* X button top-right */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-xl"
        >
          ×
        </button>

        {/* Step 4: Render injected content */}
        {children}

        {/* Close button at the bottom */}
        <button
          onClick={onClose}
          className="mt-6 w-full bg-gray-200 text-gray-800 font-bold py-2 rounded hover:bg-gray-300"
        >
          Close
        </button>
      </div>
    </div>
  );
}