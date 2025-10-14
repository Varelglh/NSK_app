import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ModalComponent from "../../components/ModalComponent";
import { FormGroup, Label, Input } from "reactstrap";
import { createUser, getUserPage } from "../../redux/action/userAction";
import ButtonComponent from "../../components/ButtonComponent";

const UserFormModal = ({ isOpen, close }) => {
  const dispatch = useDispatch();
  const { isCreatingUser } = useSelector((state) => state.user);

  const ROLE_IDS = {
    USER: "bbaefcb4-1cfa-4e94-9058-a34342a83c6f",
    ADMIN: "b9e78a99-d4fc-49d9-8983-f1fc90860a63",
  };

  const [formData, setFormData] = useState({
    username: "",
    nik: "",
    email: "",
    firstname: "",
    lastname: "",
    password: "",
    confirmPassword: "",  
    role: "USER", 
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("❌ Password tidak sama!");
      return;
    }

    const selectedRoleId = ROLE_IDS[formData.role.toUpperCase()] || ROLE_IDS.USER;

    const payload = {
      username: formData.username,
      nik: formData.nik,
      email: formData.email,
      firstname: formData.firstname,
      lastname: formData.lastname,
      password: formData.password,
      roleId: selectedRoleId,
    };

    console.log("🟢 Payload dikirim:", payload);

    const res = await dispatch(createUser(payload));

    if (res.meta.requestStatus === "fulfilled") {
      alert("✅ user berhasil dibuat!");
      await dispatch(getUserPage({ page: 0, size: 10 }));
      close();
    } else {
      alert("❌ Gagal membuat user: " + res.payload);
    }
  };

  return (
    <ModalComponent
      title="Tambah User"
      isOpen={isOpen}
      close={close}
      idForm="createUserForm"
      showFooter={false}
    >
      <form id="createUserForm" onSubmit={handleSubmit}>
        {/* Username */}
        <FormGroup>
          <Label for="username">Username *</Label>
          <Input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Masukkan Username"
            required
          />
        </FormGroup>

        {/* NIK */}
        <FormGroup>
          <Label for="nik">NIK *</Label>
          <Input
            type="text"
            id="nik"
            name="nik"
            value={formData.nik}
            onChange={handleChange}
            placeholder="Masukkan NIK"
            required
          />
        </FormGroup>

        {/* Email */}
        <FormGroup>
          <Label for="email">Email *</Label>
          <Input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Masukkan Email"
            required
          />
        </FormGroup>

        {/* First Name */}
        <FormGroup>
          <Label for="firstname">First Name *</Label>
          <Input
            type="text"
            id="firstname"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            placeholder="Masukkan Nama Depan"
            required
          />
        </FormGroup>

        {/* Last Name */}
        <FormGroup>
          <Label for="lastname">Last Name *</Label>
          <Input
            type="text"
            id="lastname"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            placeholder="Masukkan Nama Belakang"
          />
        </FormGroup>

        {/* Password */}
        <FormGroup className="position-relative">
          <Label for="password">Password *</Label>
          <div style={{ position: "relative" }}>
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Masukkan Password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "7px",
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

        {/* Confirm Password */}
        <FormGroup className="position-relative">
          <Label for="confirmPassword">Confirm Password *</Label>
          <div style={{ position: "relative" }}>
            <Input
              type={showConfirm ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Konfirmasi Password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              style={{
                position: "absolute",
                right: "10px",
                top: "7px",
                background: "none",
                border: "none",
                color: "#007bff",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
        </FormGroup>

        {/* Role */}
        <FormGroup>
          <Label for="role">Role *</Label>
          <Input
            type="select"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </Input>
        </FormGroup>

        {/* Tombol Simpan & Batal */}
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

export default UserFormModal;
