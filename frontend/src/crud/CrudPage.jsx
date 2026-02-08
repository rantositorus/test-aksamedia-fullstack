import { useSearchParams } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employeeService";
import { getDivisions } from "../api/divisionService";

export default function CrudPage() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page")) || 1;
  const search = params.get("search") || "";
  const divisionFilter = params.get("division") || "";

  const [employees, setEmployees] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    division_id: "",
    position: "",
    image: null,
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [empData, divData] = await Promise.all([
        getEmployees({ name: search, division_id: divisionFilter, page }),
        getDivisions(),
      ]);
      setEmployees(empData.employees);
      setPagination(empData.pagination);
      setDivisions(divData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, divisionFilter, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      division_id: "",
      position: "",
      image: null,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateEmployee(editingId, formData);
      } else {
        await createEmployee(formData);
      }
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({
      name: emp.name,
      phone: emp.phone,
      division_id: emp.division?.id || "",
      position: emp.position,
      image: null,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this employee?")) return;
    try {
      await deleteEmployee(id);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const totalPages = pagination?.last_page || 1;

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      <div className="p-6 max-w-2xl mx-auto">
        <h1 className="font-bold text-xl mb-4">Employees</h1>

        {/* ADD BUTTON */}
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="mb-4 px-4 py-2 bg-black text-white dark:bg-white dark:text-black"
        >
          Add Employee
        </button>

        {/* FORM MODAL */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-zinc-800 p-6 rounded-lg w-96 space-y-3"
            >
              <h2 className="font-bold text-lg">
                {editingId ? "Edit" : "Add"} Employee
              </h2>
              <input
                className="border p-2 w-full dark:bg-zinc-700"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required={!editingId}
              />
              <input
                className="border p-2 w-full dark:bg-zinc-700"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required={!editingId}
              />
              <select
                className="border p-2 w-full dark:bg-zinc-700"
                value={formData.division_id}
                onChange={(e) =>
                  setFormData({ ...formData, division_id: e.target.value })
                }
                required={!editingId}
              >
                <option value="">Select Division</option>
                {divisions.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
              <input
                className="border p-2 w-full dark:bg-zinc-700"
                placeholder="Position"
                value={formData.position}
                onChange={(e) =>
                  setFormData({ ...formData, position: e.target.value })
                }
                required={!editingId}
              />
              <input
                type="file"
                accept="image/*"
                className="border p-2 w-full dark:bg-zinc-700"
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.files[0] })
                }
                required={!editingId}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black"
                >
                  {editingId ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* FILTERS */}
        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 flex-1 dark:bg-zinc-800"
            placeholder="Search by name"
            value={search}
            onChange={(e) =>
              setParams({
                page: 1,
                search: e.target.value,
                division: divisionFilter,
              })
            }
          />
          <select
            className="border p-2 dark:bg-zinc-800"
            value={divisionFilter}
            onChange={(e) =>
              setParams({ page: 1, search, division: e.target.value })
            }
          >
            <option value="">All Divisions</option>
            {divisions.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        {/* LIST */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="space-y-2">
            {employees.map((emp) => (
              <div
                key={emp.id}
                className="flex items-center gap-3 border p-3 dark:border-zinc-700"
              >
                <img
                  src={emp.image}
                  alt={emp.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold">{emp.name}</p>
                  <p className="text-sm text-zinc-500">
                    {emp.position} - {emp.division?.name}
                  </p>
                  <p className="text-sm">{emp.phone}</p>
                </div>
                <button
                  onClick={() => handleEdit(emp)}
                  className="px-2 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(emp.id)}
                  className="px-2 text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        <div className="flex gap-2 justify-center mt-6">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() =>
                setParams({ page: i + 1, search, division: divisionFilter })
              }
              className={`px-3 py-1 border ${
                page === i + 1
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
