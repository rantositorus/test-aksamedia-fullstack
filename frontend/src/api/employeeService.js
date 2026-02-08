import { apiFetch } from "./config";

export async function getEmployees(
  { name = "", division_id = "", page = 1 } = {},
  signal,
) {
  const params = new URLSearchParams();
  if (name) params.append("name", name);
  if (division_id) params.append("division_id", division_id);
  params.append("page", page);

  const response = await apiFetch(`/employees?${params}`, {}, signal);
  return {
    employees: response.data.employees,
    pagination: response.pagination,
  };
}

export async function createEmployee(data, signal) {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("phone", data.phone);
  formData.append("division", data.division_id);
  formData.append("position", data.position);
  formData.append("image", data.image);

  return apiFetch("/employees", { method: "POST", body: formData }, signal);
}

export async function updateEmployee(id, data, signal) {
  const formData = new FormData();
  formData.append("_method", "PUT");
  if (data.name) formData.append("name", data.name);
  if (data.phone) formData.append("phone", data.phone);
  if (data.division_id) formData.append("division", data.division_id);
  if (data.position) formData.append("position", data.position);
  if (data.image) formData.append("image", data.image);

  return apiFetch(
    `/employees/${id}`,
    { method: "POST", body: formData },
    signal,
  );
}

export async function deleteEmployee(id, signal) {
  return apiFetch(`/employees/${id}`, { method: "DELETE" }, signal);
}
