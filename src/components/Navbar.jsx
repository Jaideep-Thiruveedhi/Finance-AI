import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaChartPie, FaList, FaPlus, FaWallet, FaChartLine } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>FinanceAI</h2>
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/home" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaChartPie /> Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaChartLine /> Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/transactions" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaList /> Transactions
          </NavLink>
        </li>
        <li>
          <NavLink to="/transactions/new" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaPlus /> Add
          </NavLink>
        </li>
        <li>
          <NavLink to="/budget" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaWallet /> Budget
          </NavLink>
        </li>
        <li>
          <NavLink to="/analytics" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaChartLine /> Analytics
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
