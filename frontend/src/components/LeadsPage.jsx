import { useState, useEffect } from "react";
import svgPaths from "../imports/svg-fpnnm28vig";
import { AddLeadModal } from "./AddLeadModal";
import { EditLeadModal } from "./EditLeadModal";
import { DeleteLeadModal } from "./DeleteLeadModal";
import { leadsAPI } from "../services/api";

export function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLeads, setSelectedLeads] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [deletingLeadId, setDeletingLeadId] = useState(null);

  // Fetch leads from database on component mount
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);
        const data = await leadsAPI.getAll();
        setLeads(data);
      } catch (error) {
        console.error("Error fetching leads:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  const toggleSelectLead = (id) => {
    setSelectedLeads((prev) =>
      prev.includes(id) ? prev.filter((leadId) => leadId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedLeads.length === leads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(leads.map((lead) => lead._id || lead.id));
    }
  };

  const handleEdit = (id) => {
    console.log("Edit lead:", id);
    const lead = leads.find((l) => l._id === id || l.id === id);
    if (lead) {
      setEditingLead(lead);
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (id) => {
    console.log("Delete lead:", id);
    setDeletingLeadId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (deletingLeadId !== null) {
      try {
        await leadsAPI.delete(deletingLeadId);
        setLeads((prev) =>
          prev.filter((lead) => (lead._id || lead.id) !== deletingLeadId)
        );
        setDeletingLeadId(null);
        setSelectedLeads((prev) => prev.filter((id) => id !== deletingLeadId));
      } catch (error) {
        console.error("Error deleting lead:", error);
        alert("Failed to delete lead. Please try again.");
      }
    }
  };

  const handleNewLead = () => {
    console.log("New lead");
    setIsAddModalOpen(true);
  };

  const handleAddLead = async (newLead) => {
    try {
      const leadData = {
        company: newLead.company,
        email: newLead.email,
        phone: newLead.phone,
        tags: newLead.tag ? [newLead.tag] : [],
        employee: newLead.employee,
        status: newLead.status,
      };
      const createdLead = await leadsAPI.create(leadData);
      setLeads((prev) => [...prev, createdLead]);
      console.log("Added new lead:", createdLead);
      return createdLead;
    } catch (error) {
      console.error("Error adding lead:", error);
      alert("Failed to add lead. Please try again.");
    }
  };

  const handleSaveEdit = async (updatedLead) => {
    try {
      const leadId = updatedLead._id || updatedLead.id;
      const updated = await leadsAPI.update(leadId, updatedLead);
      setLeads((prev) =>
        prev.map((lead) => ((lead._id || lead.id) === leadId ? updated : lead))
      );
      console.log("Updated lead:", updated);
    } catch (error) {
      console.error("Error updating lead:", error);
      alert("Failed to update lead. Please try again.");
    }
  };

  return (
    <div className="flex flex-col gap-[10px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h1 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[27px] lg:text-[34px] text-black">
          Leads
        </h1>
        <button
          onClick={handleNewLead}
          className="bg-[#ff3a3a] px-[17px] py-[9px] rounded-[3px] hover:bg-[#e63333] transition-colors"
        >
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] text-white">
            + New Lead
          </p>
        </button>
      </div>

      {/* Table Container - Horizontal scroll on mobile */}
      <div className="bg-white rounded-[14px] border-2 border-zinc-200 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[850px]">
            {/* Table Header */}
            <div className="bg-[#fff6f6] flex gap-[26px] items-center px-[14px] py-[15px] border-b border-[#ff3a3a]">
              <div className="w-[14px] flex-shrink-0">
                <input
                  type="checkbox"
                  checked={
                    selectedLeads.length === leads.length && leads.length > 0
                  }
                  onChange={toggleSelectAll}
                  className="w-[14px] h-[14px] rounded-[3px] border border-[#ff3a3a] cursor-pointer accent-[#ff3a3a]"
                />
              </div>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[52px] flex-shrink-0">
                Ser no
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[80px] flex-shrink-0">
                Company
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[152px] flex-shrink-0">
                Email
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[118px] flex-shrink-0">
                Phone
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[97px] flex-shrink-0">
                Tags
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[80px] flex-shrink-0">
                Image
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[97px] flex-shrink-0">
                Status
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[100px] flex-shrink-0 ml-[25px]">
                Employee
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[14px] w-[80px] flex-shrink-0 text-center">
                Action
              </p>
            </div>

            {/* Table Rows */}
            {loading ? (
              <div className="flex justify-center items-center py-10">
                <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px]">
                  Loading leads...
                </p>
              </div>
            ) : leads.length === 0 ? (
              <div className="flex justify-center items-center py-10">
                <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px]">
                  No leads found
                </p>
              </div>
            ) : (
              leads.map((lead, index) => {
                const leadId = lead._id || lead.id;
                return (
                  <div
                    key={leadId}
                    className="flex gap-[26px] items-center px-[14px] py-[15px] border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-[14px] flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={selectedLeads.includes(leadId)}
                        onChange={() => toggleSelectLead(leadId)}
                        className="w-[14px] h-[14px] rounded-[3px] border border-[#ff3a3a] cursor-pointer accent-[#ff3a3a]"
                      />
                    </div>
                    {/* Ser no: index + 1 से 1, 2, 3... दिखाया गया है */}
                    <p className="font-['Inter:Medium',sans-serif] font-medium text-[#2c2c2c] text-[14px] w-[52px] flex-shrink-0 whitespace-nowrap overflow-hidden text-ellipsis">
                      {index + 1}
                    </p>
                    <p className="font-['Inter:Medium',sans-serif] font-medium text-[#ff3a3a] text-[14px] w-[80px] flex-shrink-0 whitespace-nowrap overflow-hidden text-ellipsis">
                      {lead.company}
                    </p>
                    {/* Email: truncate का उपयोग एक लाइन में दिखाने के लिए किया गया है */}
                    <p className="font-['Inter:Regular',sans-serif] text-black text-[14px] w-[152px] flex-shrink-0 truncate">
                      {lead.email}
                    </p>
                    {/* Phone: एक ही लाइन में है (जैसा आपने चाहा) */}
                    <a
                      href={`tel:${lead.phone}`}
                      className="font-['Inter:Regular',sans-serif] text-black text-[14px] w-[118px] flex-shrink-0 hover:underline whitespace-nowrap overflow-hidden text-ellipsis"
                    >
                      {lead.phone}
                    </a>
                    {/* Tags: केवल पहला टैग एक लाइन में प्रदर्शित किया गया है */}
                    <div className="w-[97px] flex-shrink-0">
                      {lead.tags && lead.tags.length > 0 && (
                        <div
                          className="border border-[#ff3a3a] rounded-[7px] px-[9px] py-[3px] **whitespace-nowrap overflow-hidden text-ellipsis**"
                          title={lead.tags.join(", ")} // माउस हॉवर पर सारे टैग्स दिखेंगे
                        >
                          <p className="font-['Inter:Medium',sans-serif] font-medium text-[#ff3a3a] text-[12px] text-center whitespace-nowrap overflow-hidden text-ellipsis">
                            {lead.tags[0]}
                          </p>
                        </div>
                      )}
                    </div>
                    {/* Image Placeholder */}
                    <div className="w-[80px] flex-shrink-0 flex justify-center">
                      <div className="rounded-full size-[43px] bg-gray-200 border border-zinc-200" />
                    </div>
                    <div className="w-[97px] flex-shrink-0">
                      <div className="border border-[#ff3a3a] rounded-[7px] px-[9px] py-[3px] flex items-center justify-between gap-[9px] cursor-pointer hover:bg-[#fff6f6] transition-colors">
                        <p className="font-['Inter:Medium',sans-serif] font-medium text-[#ff3a3a] text-[12px] whitespace-nowrap overflow-hidden text-ellipsis">
                          {lead.status}
                        </p>
                        <svg
                          className="w-[20px] h-[20px] flex-shrink-0"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 15L7 10H17L12 15Z" fill="#FF3A3A" />
                        </svg>
                      </div>
                    </div>
                    <p className="font-['Inter:Medium',sans-serif] font-medium text-[#2c2c2c] text-[14px] w-[100px] flex-shrink-0 ml-[25px] whitespace-nowrap overflow-hidden text-ellipsis">
                      {lead.employee}
                    </p>
                    <div className="w-[80px] flex-shrink-0 flex items-center justify-center gap-[7px]">
                      <button
                        onClick={() => handleEdit(leadId)}
                        className="hover:opacity-70 transition-opacity"
                      >
                        <svg
                          className="w-[17px] h-[17px]"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 20 20"
                        >
                          <path d={svgPaths.p20153a00} fill="#FF3A3A" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(leadId)}
                        className="hover:opacity-70 transition-opacity"
                      >
                        <svg
                          className="w-[20px] h-[20px]"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 24 24"
                        >
                          <path d={svgPaths.p8a4f700} fill="#DC0101" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Add Lead Modal */}
      <AddLeadModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddLead}
      />

      {/* Edit Lead Modal */}
      <EditLeadModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        lead={editingLead}
        onSave={handleSaveEdit}
      />

      {/* Delete Lead Modal */}
      <DeleteLeadModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
