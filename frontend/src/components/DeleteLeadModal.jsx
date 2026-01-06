export function DeleteLeadModal({ isOpen, onClose, onConfirm }) {
    if (!isOpen)
        return null;
    const handleDelete = () => {
        onConfirm();
        onClose();
    };
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-[14px] w-full max-w-[442px] p-7 shadow-2xl">
        {/* Title */}
        <h2 className="font-['Poppins:Semi_Bold',sans-serif] font-semibold text-[24px] text-black text-center mb-7">
          Are You Sure Want To Delete Lead?
        </h2>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button onClick={handleDelete} className="w-full h-[47px] bg-[#ff3a3a] rounded-[10px] font-['Poppins:Medium',sans-serif] font-medium text-[17px] text-white hover:bg-[#e63333] transition-colors">
            Delete
          </button>
          <button onClick={onClose} className="w-full h-[47px] bg-black rounded-[10px] font-['Poppins:Medium',sans-serif] font-medium text-[17px] text-white hover:bg-gray-800 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>);
}





