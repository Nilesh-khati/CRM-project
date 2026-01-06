import { useState, useEffect } from "react";
import svgPaths from "../imports/svg-fpnnm28vig";
import { AddEmployeeModal } from "./AddEmployeeModal";
import { EditEmployeeModal } from "./EditEmployeeModal";
import { DeleteEmployeeModal } from "./DeleteEmployeeModal";
import { employeesAPI } from "../services/api";
export function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deletingEmployeeId, setDeletingEmployeeId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch employees from backend
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await employeesAPI.getAll();
      setEmployees(data);
    } catch (err) {
      setError(err.message || "Failed to fetch employees");
      console.error("Error fetching employees:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectEmployee = (id) => {
    setSelectedEmployees((prev) =>
      prev.includes(id) ? prev.filter((empId) => empId !== id) : [...prev, id]
    );
  };
  const toggleSelectAll = () => {
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(employees.map((emp) => emp._id));
    }
  };
  const handleEdit = (id) => {
    const employee = employees.find((emp) => emp._id === id);
    if (employee) {
      setEditingEmployee(employee);
      setIsEditModalOpen(true);
    }
  };
  const handleDelete = (id) => {
    setDeletingEmployeeId(id);
    setIsDeleteModalOpen(true);
  };
  const confirmDelete = async () => {
    if (deletingEmployeeId !== null) {
      try {
        await employeesAPI.delete(deletingEmployeeId);
        setEmployees((prev) =>
          prev.filter((emp) => emp._id !== deletingEmployeeId)
        );
        setDeletingEmployeeId(null);
      } catch (err) {
        setError(err.message || "Failed to delete employee");
        console.error("Error deleting employee:", err);
      }
    }
  };
  const handleAddEmployee = () => {
    setIsAddModalOpen(true);
  };
  const handleAdd = async (newEmployee) => {
    try {
      const employeeData = {
        company: newEmployee.company,
        email: newEmployee.email,
        phone: newEmployee.phone,
        position: parseInt(newEmployee.position) || 0,
        numberOfLeads: parseInt(newEmployee.numberOfLeads) || 0,
        status: newEmployee.status,
      };
      const createdEmployee = await employeesAPI.create(employeeData);
      setEmployees((prev) => [...prev, createdEmployee]);
    } catch (err) {
      setError(err.message || "Failed to add employee");
      console.error("Error adding employee:", err);
    }
  };
  const handleSaveEdit = async (updatedEmployee) => {
    try {
      const { _id, ...employeeData } = updatedEmployee;
      const updated = await employeesAPI.update(_id, employeeData);
      setEmployees((prev) =>
        prev.map((emp) => (emp._id === _id ? updated : emp))
      );
    } catch (err) {
      setError(err.message || "Failed to update employee");
      console.error("Error updating employee:", err);
    }
  };

  // Filter employees based on search query
  const filteredEmployees = employees.filter((employee) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      employee.company?.toLowerCase().includes(query) ||
      employee.email?.toLowerCase().includes(query) ||
      employee.phone?.toLowerCase().includes(query) ||
      employee.status?.toLowerCase().includes(query) ||
      employee.position?.toString().includes(query) ||
      employee.numberOfLeads?.toString().includes(query)
    );
  });
  return (
    <div className="flex flex-col gap-[20px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[32px] lg:text-[40px] text-black">
          Employee list
        </h1>
        <button
          onClick={handleAddEmployee}
          className="bg-[#ff3a3a] px-[20px] py-[10px] rounded-[4px] hover:bg-[#e63333] transition-colors"
        >
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[18px] text-white">
            + Add employee
          </p>
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-[7px] text-sm">
          {error}
          <button
            onClick={() => setError("")}
            className="ml-2 text-red-800 hover:text-red-900"
          >
            ×
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white border-2 border-zinc-200 rounded-[7px] flex items-center justify-between p-[9px]">
        <input
          type="text"
          placeholder="Search employees..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="font-['Inter:Medium',sans-serif] font-medium text-[15px] bg-transparent outline-none border-none w-full text-[#888888] placeholder:text-[#888888]"
        />
        <div className="shrink-0 size-[34px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 40 40"
          >
            <g>
              <mask
                height="40"
                id="mask0_1_4712"
                maskUnits="userSpaceOnUse"
                style={{ maskType: "alpha" }}
                width="40"
                x="0"
                y="0"
              >
                <rect fill="var(--fill-0, #D9D9D9)" height="40" width="40" />
              </mask>
              <g mask="url(#mask0_1_4712)">
                <path d={svgPaths.pdc9a080} fill="var(--fill-0, #888888)" />
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77]">
            Loading employees...
          </p>
        </div>
      )}

      {/* Table Container */}
      <div className="bg-white rounded-[12px] border border-[#bababb] overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[1000px]">
            {/* Table Header */}
            <div className="bg-[#fff6f6] flex gap-[30px] items-center px-[17px] py-[18px]">
              <div className="w-[16px] flex-shrink-0">
                <input
                  type="checkbox"
                  checked={
                    selectedEmployees.length === filteredEmployees.length &&
                    filteredEmployees.length > 0
                  }
                  onChange={() => {
                    if (selectedEmployees.length === filteredEmployees.length) {
                      setSelectedEmployees([]);
                    } else {
                      setSelectedEmployees(
                        filteredEmployees.map((emp) => emp._id)
                      );
                    }
                  }}
                  className="w-[16px] h-[16px] rounded-[4px] border border-[#ff3a3a] cursor-pointer accent-[#ff3a3a]"
                />
              </div>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[52px] flex-shrink-0">
                Ser no
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[80px] flex-shrink-0">
                Company
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[152px] flex-shrink-0">
                Email
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[118px] flex-shrink-0">
                Phone
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[75px] flex-shrink-0">
                Position
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[75px] flex-shrink-0">
                Number of leads
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] w-[97px] flex-shrink-0">
                Status
              </p>
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[#555555] text-[16px] flex-1 min-w-[75px]">
                Action
              </p>
            </div>

            {/* Table Rows */}
            {!loading && employees.length === 0 && (
              <div className="text-center py-8">
                <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77]">
                  No employees found. Add your first employee!
                </p>
              </div>
            )}
            {!loading &&
              employees.length > 0 &&
              filteredEmployees.length === 0 && (
                <div className="text-center py-8">
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77]">
                    Not found
                  </p>
                </div>
              )}
            {filteredEmployees.map((employee, index) => (
              <div key={employee._id}>
                <div className="flex gap-[30px] items-center px-[17px] py-[18px] hover:bg-gray-50 transition-colors">
                  <div className="w-[16px] flex-shrink-0">
                    <input
                      type="checkbox"
                      checked={selectedEmployees.includes(employee._id)}
                      onChange={() => toggleSelectEmployee(employee._id)}
                      className="w-[16px] h-[16px] rounded-[4px] border border-[#ff3a3a] cursor-pointer accent-[#ff3a3a]"
                    />
                  </div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[#2c2c2c] text-[16px] w-[52px] flex-shrink-0">
                    {index + 1}
                  </p>
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[#ff3a3a] text-[16px] w-[80px] flex-shrink-0">
                    {employee.company}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-black text-[16px] w-[152px] flex-shrink-0 truncate">
                    {employee.email}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-black text-[16px] w-[118px] flex-shrink-0">
                    {employee.phone}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-black text-[16px] w-[75px] flex-shrink-0">
                    {employee.position}
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-black text-[16px] w-[75px] flex-shrink-0">
                    {employee.numberOfLeads}
                  </p>
                  <div className="w-[97px] flex-shrink-0">
                    <div className="border border-[#ff3a3a] rounded-[8px] px-[10px] py-[3px] flex items-center justify-between gap-[10px] cursor-pointer hover:bg-[#fff6f6] transition-colors">
                      <p className="font-['Inter:Medium',sans-serif] font-medium text-[#ff3a3a] text-[14px]">
                        {employee.status}
                      </p>
                      <svg
                        className="w-[24px] h-[24px] flex-shrink-0"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 15L7 10H17L12 15Z" fill="#FF3A3A" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 min-w-[75px] flex items-center gap-[8px]">
                    <button
                      onClick={() => handleEdit(employee._id)}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <svg
                        className="w-[20px] h-[20px]"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 20 20"
                      >
                        <path d={svgPaths.p20153a00} fill="#FF3A3A" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(employee._id)}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <svg
                        className="w-[24px] h-[24px]"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 24 24"
                      >
                        <path d={svgPaths.p8a4f700} fill="#DC0101" />
                      </svg>
                    </button>
                  </div>
                </div>
                {index < employees.length - 1 && (
                  <div className="h-[0.5px] bg-[#E8E8EA] mx-[17px]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Employee Modal */}
      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAdd}
      />

      {/* Edit Employee Modal */}
      <EditEmployeeModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingEmployee(null);
        }}
        onSave={handleSaveEdit}
        employee={editingEmployee}
      />

      {/* Delete Employee Modal */}
      <DeleteEmployeeModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingEmployeeId(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
