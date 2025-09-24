import React, { useState } from "react";
import ModalComponent from "../../components/ModalComponent";

const UserFormModal = ({ isOpen, close, onSave }) => {
  const [formData, setFormData] = useState({
    nik: "",
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    section: "",
    role: "User",
    active: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Password tidak sama!");
      return;
    }
    onSave(formData); // lempar ke parent
    close();
  };

  return (
    <ModalComponent
      title="Tambah User"
      isOpen={isOpen}
      close={close}
      idForm="createUserForm"
    >
      <form id="createUserForm" onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>NIK *</label>
            <input
              type="text"
              name="nik"
              className="form-control"
              value={formData.nik}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label>Section</label>
            <input
              type="text"
              name="section"
              className="form-control"
              value={formData.section}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          <label>Role:</label>
          <select
            name="role"
            className="form-select w-auto"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <label className="ms-3">Active:</label>
          <input
            type="checkbox"
            name="active"
            checked={formData.active}
            onChange={handleChange}
          />
        </div>
      </form>
    </ModalComponent>
  );
};

export default UserFormModal;
