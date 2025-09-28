import React, { useEffect, useState, useContext } from "react";
import { apiRequest } from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import "../../css/Departments.css"; // Import the CSS file

const Departments = () => {
  const { token } = useContext(AuthContext);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [managers, setManagers] = useState([]);
  const [form, setForm] = useState({ name: "", managerId: "" });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", managerId: "" });
  const [editError, setEditError] = useState("");
  const [editLoading, setEditLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiRequest("/departments", "GET", null, token)
      .then((data) => {
        setDepartments(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
    // Fetch eligible managers for dropdown
    apiRequest("/departments/eligible-managers", "GET", null, token)
      .then((data) => setManagers(data))
      .catch(() => setManagers([]));
  }, [token]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormLoading(true);
    if (!form.name || !form.managerId) {
      setFormError("Please enter department name and select a manager.");
      setFormLoading(false);
      return;
    }
    try {
      await apiRequest(
        "/departments",
        "POST",
        {
          name: form.name,
          managerId: form.managerId,
        },
        token
      );
      // Refresh department list
      const updated = await apiRequest("/departments", "GET", null, token);
      setDepartments(updated);
      setForm({ name: "", managerId: "" });
    } catch (err) {
      setFormError(err.message);
    }
    setFormLoading(false);
  };

  // Delete handler
  const handleDelete = async (deptId) => {
    if (!window.confirm("Are you sure you want to delete this department?")) return;
    try {
      await apiRequest(`/departments/${deptId}`, "DELETE", null, token);
      // Refresh department list
      const updated = await apiRequest("/departments", "GET", null, token);
      setDepartments(updated);
    } catch (err) {
      alert("Failed to delete department: " + err.message);
    }
  };

  // Edit handlers
  const handleEditClick = (dept) => {
    setEditId(dept._id);
    setEditForm({
      name: dept.name,
      managerId: dept.manager ? dept.manager._id : "",
    });
    setEditError("");
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditFormSubmit = async (e) => {
    e.preventDefault();
    setEditError("");
    setEditLoading(true);
    if (!editForm.name || !editForm.managerId) {
      setEditError("Please enter department name and select a manager.");
      setEditLoading(false);
      return;
    }
    try {
      await apiRequest(
        `/departments/${editId}`,
        "PUT",
        {
          name: editForm.name,
          managerId: editForm.managerId,
        },
        token
      );
      // Refresh department list
      const updated = await apiRequest("/departments", "GET", null, token);
      setDepartments(updated);
      setEditId(null);
    } catch (err) {
      setEditError(err.message);
    }
    setEditLoading(false);
  };

  return (
    <div className="departments-page">
      <h2>Departments</h2>
      <form className="create-department-form" onSubmit={handleFormSubmit}>
        <h3>Create Department</h3>
        <input
          type="text"
          name="name"
          placeholder="Department Name"
          value={form.name}
          onChange={handleFormChange}
          required
        />
        <select
          name="managerId"
          value={form.managerId}
          onChange={handleFormChange}
          required
        >
          <option value="">Assign Manager</option>
          {managers.map((mgr) => (
            <option key={mgr._id} value={mgr._id}>
              {mgr.name}
            </option>
          ))}
        </select>
        <button type="submit" disabled={formLoading}>
          {formLoading ? "Creating..." : "Create"}
        </button>
        {formError && <p className="error">{formError}</p>}
      </form>
      {loading ? (
        <p className="loading">Loading departments...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <table className="departments-table">
          <thead>
            <tr>
              <th>Department Name</th>
              <th>Manager</th>
              <th># of Employees</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <React.Fragment key={dept._id}>
                {editId === dept._id ? (
                  <tr>
                    <td colSpan={4}>
                      <form
                        className="edit-department-form"
                        onSubmit={handleEditFormSubmit}
                      >
                        <input
                          type="text"
                          name="name"
                          placeholder="Department Name"
                          value={editForm.name}
                          onChange={handleEditFormChange}
                          required
                        />
                        <select
                          name="managerId"
                          value={editForm.managerId}
                          onChange={handleEditFormChange}
                          required
                        >
                          <option value="">Assign Manager</option>
                          {managers.map((mgr) => (
                            <option key={mgr._id} value={mgr._id}>
                              {mgr.name}
                            </option>
                          ))}
                        </select>
                        <button type="submit" disabled={editLoading}>
                          {editLoading ? "Saving..." : "Save"}
                        </button>
                        <button type="button" onClick={() => setEditId(null)}>
                          Cancel
                        </button>
                        {editError && <p className="error">{editError}</p>}
                      </form>
                    </td>
                  </tr>
                ) : (
                  <tr>
                    <td>{dept.name}</td>
                    <td>
                      {dept.manager ? (
                        <>
                          {dept.manager.name}
                          {dept.manager.email ? (
                            <span style={{ color: "#888", fontSize: "12px" }}>
                              {" "}
                              ({dept.manager.email})
                            </span>
                          ) : null}
                        </>
                      ) : (
                        "Unassigned"
                      )}
                    </td>
                    <td>{dept.employees ? dept.employees.length : 0}</td>
                    <td>
                      <button>View</button>
                      <button onClick={() => handleEditClick(dept)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(dept._id)} style={{ color: "red" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Departments;
