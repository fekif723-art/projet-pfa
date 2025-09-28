import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, role } = useContext(AuthContext);

  return (
    <nav>
      <Link to="/">Dashboard</Link>
      <Link to="/departments">Departments</Link>
      <Link to="/meetings">Meetings</Link>
      <Link to="/tasks">Tasks</Link>
      {role === 'Admin' && <Link to="/resources">Resources</Link>}
      <Link to="/notifications">Notifications</Link>
      <Link to="/logs">Logs</Link>
      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
