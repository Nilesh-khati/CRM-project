import { useState } from 'react';
import { X } from 'lucide-react';
export function AddEmployeeModal({ isOpen, onClose, onAdd }) {
    const [formData, setFormData] = useState({
        company: '',
        email: '',
        phone: '',
        position: '',
        status: '',
        numberOfLeads: '',
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(formData);
        // Reset form
        setFormData({
            company: '',
            email: '',
            phone: '',
            position: '',
            status: '',
            numberOfLeads: '',
        });
        onClose();
    };
    if (!isOpen)
        return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-[16px] w-full max-w-[600px] max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-[16px]">
          <h2 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[32px] text-black">Add Employee</h2>
          <button onClick={onClose} className="hover:bg-gray-100 rounded-full p-2 transition-colors">
            <X className="w-6 h-6 text-gray-600"/>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Company */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#1c1b1f]">
              Company
            </label>
            <input type="text" placeholder="Loren" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="h-[60px] px-4 rounded-[5px] border border-black font-['Poppins:Regular',sans-serif] text-[16px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Email and Phone Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#1c1b1f]">
                Email
              </label>
              <input type="email" placeholder="Loren" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="h-[60px] px-4 rounded-[5px] border border-black font-['Poppins:Regular',sans-serif] text-[16px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#1c1b1f]">
                Phone Number
              </label>
              <input type="tel" placeholder="Loren" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="h-[60px] px-4 rounded-[5px] border border-black font-['Poppins:Regular',sans-serif] text-[16px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>
          </div>

          {/* Position and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Position */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#1c1b1f]">
                Position
              </label>
              <input type="text" placeholder="Loren" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} className="h-[60px] px-4 rounded-[5px] border border-black font-['Poppins:Regular',sans-serif] text-[16px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#1c1b1f]">
                Status
              </label>
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="h-[60px] px-4 rounded-[5px] border border-black font-['Poppins:Regular',sans-serif] text-[16px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors appearance-none bg-white cursor-pointer" required>
                <option value="">Loren</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>

          {/* No. of Leads */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#1c1b1f]">
              No. of Leads
            </label>
            <input type="number" placeholder="Loren" value={formData.numberOfLeads} onChange={(e) => setFormData({ ...formData, numberOfLeads: e.target.value })} className="h-[60px] px-4 rounded-[5px] border border-black font-['Poppins:Regular',sans-serif] text-[16px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Submit Button */}
          <button type="submit" className="w-full h-[55px] bg-[#ff3a3a] rounded-[12px] font-['Poppins:Regular',sans-serif] text-[20px] text-white hover:bg-[#e63333] transition-colors">
            Add Employee
          </button>
        </form>
      </div>
    </div>);
}
