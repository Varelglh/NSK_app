import React, { useState } from "react";
import ModalComponent from "../../components/ModalComponent";
import { FormGroup, Label, Input } from "reactstrap";
import ButtonComponent from "../../components/ButtonComponent";

const CCTVFormModal = ({ isOpen, close, onSave, isCreatingUser }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    brand: "",
    url: "",
    username: "",
    password: "",
    location: "",
    description: "",
    ipAddress: "",
    macAddress: "",
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    close();

    // reset form
    setFormData({
      id: "",
      name: "",
      brand: "",
      url: "",
      username: "",
      password: "",
      location: "",
      description: "",
      ipAddress: "",
      macAddress: "",
      isActive: true,
    });
  };

  return (
    <ModalComponent isOpen={isOpen} close={close} title="Create CCTV" idForm="cctvForm" showFooter={false}>
      <form id="cctvForm" onSubmit={handleSubmit}>
        <FormGroup>
          <Label for="id">Camera ID *</Label>
          <Input
            type="text"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleChange}
            placeholder="e.g. CAM-01"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="name">Camera Name *</Label>
          <Input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Camera Name"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="brand">Brand *</Label>
          <Input
            type="text"
            id="brand"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Brand Name"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="url">Stream URL *</Label>
          <Input
            type="text"
            id="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            placeholder="http://..."
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="username">Username *</Label>
          <Input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Camera Username"
            required
          />
        </FormGroup>

        <FormGroup className="position-relative">
          <Label for="password">Password *</Label>
          <div style={{ position: "relative" }}>
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "6px",
                background: "none",
                border: "none",
                color: "#007bff",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </FormGroup>

        <FormGroup>
          <Label for="location">Location *</Label>
          <Input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Camera Location"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="description">Description *</Label>
          <Input
            type="textarea"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Short description about this camera"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="ipAddress">IP Address *</Label>
          <Input
            type="text"
            id="ipAddress"
            name="ipAddress"
            value={formData.ipAddress}
            onChange={handleChange}
            placeholder="e.g. 10.1.2.4"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label for="macAddress">MAC Address *</Label>
          <Input
            type="text"
            id="macAddress"
            name="macAddress"
            value={formData.macAddress}
            onChange={handleChange}
            placeholder="e.g. 10.1.2.4"
            required
          />
        </FormGroup>

        <FormGroup check className="mt-3">
          <Input
            type="checkbox"
            id="isActive"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
          <Label for="isActive" check>
            Active
          </Label>
        </FormGroup>

        {/* 🔘 Tombol Cancel & Save */}
        <div className="text-end mt-4 d-flex justify-content-end gap-2">
          <ButtonComponent
            type="button"
            onClick={close}
            color="white"
            backgroundColor="#F00"
            backgroundHover="#b50407"
          >
            <i className="fas fa-ban me-1" /> Cancel
          </ButtonComponent>

          <ButtonComponent
            type="submit"
            color="white"
            backgroundColor="#34C759"
            backgroundHover="#2c9346"
            disabled={isCreatingUser}
          >
            <i className="fa fa-plus-circle me-1" size="sm" />
            {isCreatingUser ? "Saving..." : "Save"}
          </ButtonComponent>
        </div>
      </form>
    </ModalComponent>
  );
};

export default CCTVFormModal;
