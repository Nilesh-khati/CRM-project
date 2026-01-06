import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
export function EditLeadModal({ isOpen, onClose, onSave, lead }) {
    const [formData, setFormData] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    useEffect(() => {
        if (lead) {
            setFormData({ ...lead });
        }
    }, [lead]);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData) {
            onSave(formData);
            onClose();
        }
    };
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    if (!isOpen || !formData)
        return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-[14px] w-full max-w-[723px] max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-7 py-5 flex items-center justify-between rounded-t-[14px]">
          <h2 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[27px] text-black">Edit Lead</h2>
          <button onClick={onClose} className="hover:bg-gray-100 rounded-full p-2 transition-colors">
            <X className="w-5 h-5 text-gray-600"/>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-7 space-y-5">
          {/* Company */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Company
            </label>
            <input type="text" placeholder="John LLC" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="h-[51px] px-3 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Email and Phone Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                Email
              </label>
              <input type="email" placeholder="Loren" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="h-[51px] px-3 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                Phone Number
              </label>
              <input type="tel" placeholder="+91 56985645" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="h-[51px] px-3 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>
          </div>

          {/* Upload Image */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Upload Image
            </label>
            <div className="h-[68px] px-3 rounded-[7px] border border-gray-300 flex items-center gap-3">
              {imagePreview && (<img src={imagePreview} alt="Preview" className="w-10 h-10 object-cover rounded"/>)}
              <label className="cursor-pointer bg-gray-200 px-3 py-2 rounded-[5px] font-['Poppins:Regular',sans-serif] text-[12px] text-gray-700 hover:bg-gray-300 transition-colors">
                Choose from gallery
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden"/>
              </label>
            </div>
          </div>

          {/* Tag and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Tag */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                Tag
              </label>
              <input type="text" placeholder="Followup" value={formData.tags[0] || ''} onChange={(e) => setFormData({ ...formData, tags: [e.target.value] })} className="h-[51px] px-3 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors"/>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
                Status
              </label>
              <input type="text" placeholder="Contacted" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="h-[51px] px-3 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>
          </div>

          {/* Employee */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Employee
            </label>
            <input type="text" placeholder="Facebook" value={formData.employee} onChange={(e) => setFormData({ ...formData, employee: e.target.value })} className="h-[51px] px-3 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Submit Button */}
          <button type="submit" className="w-full h-[51px] bg-[#ff3a3a] rounded-[10px] font-['Poppins:Medium',sans-serif] font-medium text-[17px] text-white hover:bg-[#e63333] transition-colors">
            Edit Lead
          </button>
        </form>
      </div>
    </div>);
}
