import { useState } from 'react';
import { X } from 'lucide-react';
export function AddLeadModal({ isOpen, onClose, onAdd }) {
    const [formData, setFormData] = useState({
        company: '',
        email: '',
        phone: '',
        tag: '',
        status: '',
        employee: '',
    });
    const [imagePreview, setImagePreview] = useState('');
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData({ ...formData, image: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await onAdd(formData);
            // Reset form only on success
            setFormData({
                company: '',
                email: '',
                phone: '',
                tag: '',
                status: '',
                employee: '',
            });
            setImagePreview('');
            onClose();
        } catch (error) {
            // Error is already handled in handleAddLead, but don't close modal
            console.error("Error in modal:", error);
        }
    };
    if (!isOpen)
        return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-[14px] w-full max-w-[595px] max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between rounded-t-[14px]">
          <h2 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[27px] text-black">Add Lead</h2>
          <button onClick={onClose} className="hover:bg-gray-100 rounded-full p-2 transition-colors">
            <X className="w-5 h-5 text-gray-600"/>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Company */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
              Company
            </label>
            <input type="text" placeholder="Loren" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="h-[60px] px-3 rounded-[4px] border border-black font-['Poppins:Regular',sans-serif] text-[14px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Email and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
                Email
              </label>
              <input type="email" placeholder="Loren" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="h-[60px] px-3 rounded-[4px] border border-black font-['Poppins:Regular',sans-serif] text-[14px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
                Phone Number
              </label>
              <input type="tel" placeholder="Loren" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="h-[60px] px-3 rounded-[4px] border border-black font-['Poppins:Regular',sans-serif] text-[14px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
            </div>
          </div>

          {/* Upload Image */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
              Upload Image
            </label>
            <div className="h-[60px] px-3 rounded-[4px] border border-black flex items-center gap-3">
              {imagePreview && (<img src={imagePreview} alt="Preview" className="w-10 h-10 rounded-full object-cover"/>)}
              <label className="cursor-pointer flex-1">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden"/>
                <span className="font-['Poppins:Regular',sans-serif] text-[12px] text-[rgba(28,27,31,0.5)]">
                  {imagePreview ? 'Change image' : 'Choose from gallery'}
                </span>
              </label>
            </div>
          </div>

          {/* Tag and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Tag */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
                Tag
              </label>
              <input type="text" placeholder="Loren" value={formData.tag} onChange={(e) => setFormData({ ...formData, tag: e.target.value })} className="h-[60px] px-3 rounded-[4px] border border-black font-['Poppins:Regular',sans-serif] text-[14px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors"/>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
                Status
              </label>
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="h-[60px] px-3 rounded-[4px] border border-black font-['Poppins:Regular',sans-serif] text-[14px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors appearance-none bg-white cursor-pointer" required>
                <option value="">Select Status</option>
                <option value="Contacted">Contacted</option>
                <option value="Not Contacted">Not Contacted</option>
                <option value="Follow up">Follow up</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
          </div>

          {/* Employee */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#1c1b1f]">
              Employee
            </label>
            <select value={formData.employee} onChange={(e) => setFormData({ ...formData, employee: e.target.value })} className="h-[60px] px-3 rounded-[4px] border border-black font-['Poppins:Regular',sans-serif] text-[14px] text-[rgba(28,27,31,0.5)] focus:outline-none focus:border-[#ff3a3a] transition-colors appearance-none bg-white cursor-pointer" required>
              <option value="">Loren</option>
              <option value="Facebook">Facebook</option>
              <option value="Google">Google</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Twitter">Twitter</option>
            </select>
          </div>

          {/* Submit Button */}
          <button type="submit" className="w-full h-[47px] bg-[#ff3a3a] rounded-[10px] font-['Poppins:Regular',sans-serif] text-[17px] text-white hover:bg-[#e63333] transition-colors">
            Add Lead
          </button>
        </form>
      </div>
    </div>);
}



