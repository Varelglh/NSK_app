import React, { useState } from "react";
import ModalComponent from "../../components/ModalComponent";
import { Row, Col } from "reactstrap";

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
    onSave(formData);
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
        <Row>
          <Col md={6} className="mb-3">
            <label>NIK *</label>
            <input
              type="text"
              name="nik"
              className="form-control"
              value={formData.nik}
              onChange={handleChange}
              required
            />
          </Col>
          <Col md={6} className="mb-3">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Col>
        </Row>

        <Row>
          <Col md={6} className="mb-3">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </Col>
          <Col md={6} className="mb-3">
            <label>Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </Col>
        </Row>

        <Row>
          <Col md={6} className="mb-3">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </Col>
          <Col md={6} className="mb-3">
            <label>Section</label>
            <input
              type="text"
              name="section"
              className="form-control"
              value={formData.section}
              onChange={handleChange}
            />
          </Col>
        </Row>

        <Row className="align-items-center mb-2">
          <Col xs="auto">
            <label>Role:</label>
          </Col>
          <Col xs="auto">
            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
          </Col>
          <Col xs="auto">
            <label className="ms-3">Active:</label>
          </Col>
          <Col xs="auto">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleChange}
            />
          </Col>
        </Row>
      </form>
    </ModalComponent>
  );
};

export default UserFormModal;
