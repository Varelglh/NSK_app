import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import UserDetailModal from "./UserDetail";
import UserFormModal from "./UserForm";
import ButtonComponent from "../../components/ButtonComponent";
import { getUserPage, deleteUser } from "../../redux/action/userAction"; // ✅ Tambahkan deleteUser di sini

const UserManagement = () => {
  document.title = "NSK";

  const [dataPatrol, setdataPatrol] = useState({
    content: [],
    totalElements: 0,
  });

  const dispatch = useDispatch();

  const { dataUserPage, isFetchingUser } = useSelector((state) => state.user);
  console.log("📊 DATA DARI REDUX:", dataUserPage);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [countPerPage, setCountPerPage] = useState(10);

  useEffect(() => {
    console.log("📡 Fetching user page:", page);
    dispatch(getUserPage({ page, size: countPerPage }));
  }, [dispatch, page, countPerPage]);

  const handleView = (row) => {
    setSelectedUser(row);
    setIsOpen(true);
  };

  const handleDelete = (row) => {
    if (window.confirm(`Yakin ingin menghapus user: ${row.name}?`)) {
      dispatch(deleteUser(row.id))
        .unwrap()
        .then(() => {
          alert("✅ User berhasil dihapus!");
          dispatch(getUserPage({ page, size: countPerPage }));
        })
        .catch((err) => {
          alert("❌ Gagal menghapus user: " + err);
        });
    }
  };

  const handleSaveUser = (newUser) => {
    const userWithId = {
      ...newUser,
      id: dataPatrol.content.length + 1,
      name: newUser.fullName,
      status: newUser.active ? "Active" : "Inactive",
    };

    setdataPatrol((prev) => ({
      ...prev,
      content: [...prev.content, userWithId],
      totalElements: prev.totalElements + 1,
    }));
  };

  const columns = [
    { name: "Name", selector: (row) => row.name, sortable: true },
    { name: "NIK", selector: (row) => row.nik, sortable: true },
    { name: "Email", selector: (row) => row.email, sortable: true },
    { name: "Role", selector: (row) => row.role, sortable: true },
    {
      name: "Status",
      center: true,
      cell: (row) => (
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <span
            style={{
              padding: "2px 8px",
              borderRadius: "10px",
              color: "white",
              backgroundColor: row.status === "Active" ? "#28a745" : "#6c757d",
              fontWeight: "600",
              fontSize: "0.85rem",
              textAlign: "center",
              minWidth: "60px",
            }}
          >
            {row.status}
          </span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Action",
      cell: (row) => (
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <i
            className="dripicons-preview"
            style={{ cursor: "pointer", color: "blue", fontSize: "1.2rem" }}
            onClick={() => handleView(row)}
          />
          <i
            className="dripicons-trash"
            style={{ cursor: "pointer", color: "red", fontSize: "1.2rem" }}
            onClick={() => handleDelete(row)}
          />
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="User Management" />
            </Col>
          </Row>
          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12}>
              <Card className="mb-3">
                <CardHeader>
                  <Row>
                    <Col xs={6}></Col>
                    <Col xs={6} style={{ textAlign: "right", alignSelf: "center" }}>
                      <ButtonComponent
                        onClick={() => setIsCreateOpen(true)}
                        color="white"
                        backgroundColor="#0076ff"
                        backgroundHover="#0056b3"
                        type="button"
                      >
                        <i className="dripicons-plus me-1" />
                        Add New
                      </ButtonComponent>
                    </Col>
                  </Row>
                </CardHeader>
                <CardBody>
                  {isFetchingUser ? (
                    <p>Loading user data...</p>
                  ) : (
                    <DataTableComponent
                      data={{
                        content:
                          dataUserPage?.content?.map((item) => ({
                            id: item.id,
                            name: `${item.firstname || ""} ${item.lastname || ""}`,
                            nik: item.nik || "-",
                            email: item.email,
                            role: item.rolesId?.[0] || "-",
                            status: item.isActive ? "Active" : "Inactive",
                          })) || [],
                        totalElements: dataUserPage?.totalElements || 0,
                      }}
                      page={page}
                      countPerPage={countPerPage}
                      totalRows={dataUserPage?.totalElements || 0}
                      columns={columns}
                      setPage={setPage}
                    />
                  )}
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      <UserFormModal
        isOpen={isCreateOpen}
        close={() => setIsCreateOpen(false)}
        onSave={handleSaveUser}
      />
      <UserDetailModal
        isOpen={isOpen}
        close={() => setIsOpen(false)}
        selectedUser={selectedUser}
      />
    </React.Fragment>
  );
};

export default UserManagement;
