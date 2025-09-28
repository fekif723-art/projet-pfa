import React, { useContext, useState, useEffect } from "react";
import "../../css/Dashboard.css";
import MainLayout from "../components/MainLayout";
import { AuthContext } from "../context/AuthContext";
import { apiRequest } from "../utils/api";

const Dashboard = () => {
  const { role, token } = useContext(AuthContext);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDept, setSelectedDept] = useState(null);
  const [managers, setManagers] = useState([]);
  const [loadingManagers, setLoadingManagers] = useState(false);
  const [managerError, setManagerError] = useState("");
  const [selectedManager, setSelectedManager] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);
  const [employeeError, setEmployeeError] = useState("");

  useEffect(() => {
    if (role === "Admin") {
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
    }
  }, [role, token]);

  const handleDeptClick = async (deptId) => {
    setSelectedDept(deptId);
    setManagers([]);
    setManagerError("");
    setLoadingManagers(true);
    try {
      const data = await apiRequest(
        `/departments/${deptId}/managers`,
        "GET",
        null,
        token
      );
      setManagers(data);
    } catch (err) {
      setManagerError(err.message);
    }
    setLoadingManagers(false);
  };

  const handleManagerClick = async (managerId) => {
    setSelectedManager(managerId);
    setEmployees([]);
    setEmployeeError("");
    setLoadingEmployees(true);
    try {
      const data = await apiRequest(
        `/managers/${managerId}/employees`,
        "GET",
        null,
        token
      );
      setEmployees(data);
    } catch (err) {
      setEmployeeError(err.message);
    }
    setLoadingEmployees(false);
  };

  if (role === "Admin") {
    // Example static stats, replace with API data in next step
    const stats = [
      { label: "Total Departments", value: departments.length },
      { label: "Total Employees", value: 0 },
      { label: "Active Managers", value: managers.length },
      { label: "Ongoing Tasks", value: 0 },
      { label: "Upcoming Meetings", value: 0 },
    ];

    return (
      <MainLayout>
        <div className="dashboard-container">
          <h2>Admin Dashboard</h2>
          <div className="dashboard-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
          <p>Welcome, Admin! Here are all the departments in the company:</p>
          {loading ? (
            <p className="loading">Loading departments...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : (
            <div className="departments-list">
              {departments.length === 0 ? (
                <p>No departments found.</p>
              ) : (
                departments.map((dept) => (
                  <div key={dept._id} className="department-card">
                    <h3>{dept.name}</h3>
                    <button onClick={() => handleDeptClick(dept._id)}>
                      View Managers
                    </button>
                    {selectedDept === dept._id && (
                      <div className="managers-list">
                        <h4>Managers:</h4>
                        {loadingManagers ? (
                          <p className="loading">Loading managers...</p>
                        ) : managerError ? (
                          <p className="error">{managerError}</p>
                        ) : managers.length === 0 ? (
                          <p>No managers found.</p>
                        ) : (
                          managers.map((manager) => (
                            <div key={manager._id} className="manager-card">
                              <span>{manager.name}</span>
                              <button
                                onClick={() => handleManagerClick(manager._id)}
                              >
                                View Employees
                              </button>
                              {selectedManager === manager._id && (
                                <div className="employees-list">
                                  <h5>Employees:</h5>
                                  {loadingEmployees ? (
                                    <p className="loading">
                                      Loading employees...
                                    </p>
                                  ) : employeeError ? (
                                    <p className="error">{employeeError}</p>
                                  ) : employees.length === 0 ? (
                                    <p>No employees found.</p>
                                  ) : (
                                    employees.map((emp) => (
                                      <div
                                        key={emp._id}
                                        className="employee-card"
                                      >
                                        <span>{emp.name}</span>
                                      </div>
                                    ))
                                  )}
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="dashboard-container">
        <h2>{role} Dashboard</h2>
        <p>Welcome! This is the dashboard for your role.</p>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
