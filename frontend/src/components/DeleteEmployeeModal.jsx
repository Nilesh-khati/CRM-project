export function DeleteEmployeeModal({ isOpen, onClose, onConfirm }) {
    if (!isOpen)
        return null;
    const handleDelete = () => {
        onConfirm();
        onClose();
    };
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-[9px] w-full max-w-[701px] shadow-[0px_3px_20px_0px_rgba(0,0,0,0.25)] p-10">
        {/* Title */}
        <h2 className="font-['Poppins:Medium',sans-serif] font-medium text-[31px] leading-[44px] text-black text-center mb-10 tracking-[-0.31px]">
          Are You Sure Want To Delete Employee?
        </h2>

        {/* Buttons */}
        <div className="flex flex-col gap-5 items-center">
          <button onClick={handleDelete} className="w-full max-w-[288px] h-[47px] bg-[#ff3a3a] rounded-[10px] font-['Poppins:Regular',sans-serif] text-[17px] leading-[18px] text-white tracking-[-0.34px] hover:bg-[#e63333] transition-colors">
            Delete
          </button>
          <button onClick={onClose} className="w-full max-w-[288px] h-[47px] bg-black rounded-[10px] font-['Poppins:Regular',sans-serif] text-[17px] leading-[18px] text-white tracking-[-0.34px] hover:bg-gray-800 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>);
}





