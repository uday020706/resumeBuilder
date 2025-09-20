import React, { useState } from "react";
import { Trash2 } from "lucide-react"; // or whichever icon set you use

const Deletebtn = ({ index, fields, remove }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Delete Button */}
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="flex items-center gap-2 px-2 py-1  text-red-600 rounded-lg hover:bg-red-50 transition"
      >
        <Trash2 className="w-4 h-4" />
        {/* Delete */}
      </button>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80">
            <p className="mb-4 text-gray-700">
              Are you sure you want to delete{" "}
              {fields?.[index]?.company || `Experience ${index + 1}`}?
            </p>
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 border rounded hover:bg-gray-100"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={() => {
                  remove(index);
                  setIsModalOpen(false);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Deletebtn;
