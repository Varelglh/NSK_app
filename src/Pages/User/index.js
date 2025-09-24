import React, { useState } from "react";

import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import UserDetailModal from "./UserDetail";  
import UserFormModal from "./UserForm";  
import ButtonComponent from "../../components/ButtonComponent";  // ✅ tambahkan ini

const UserManagement = () => {
  document.title = "NSK";

  const [dataPatrol, setdataPatrol] = useState({
    content: [
      {
        id: 1,
        name: "Administrator",
        nik: "123456789",
        email: "admin@nsk.com",
        role: "Admin",
        status: "Active",
      },
      {
        id: 2,
        name: "David Smith",
        nik: "123456789",
        email: "beck@nsk.com",
        role: "User",
        status: "Inactive",
      },
      {
        id: 3,
        name: "Peter Jones",
        nik: "123456789",
        email: "peter@nsk.com",
        role: "Admin",
        status: "Inactive",
      },
      {
        id: 4,
        name: "Irmanda",
        nik: "123456789",
        email: "irman@nsk.com",
        role: "User",
        status: "Active",
      },
    ],
    totalElements: 3,
  });

  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleView = (row) => {
    setSelectedUser(row);
    setIsOpen(true);
  };

  const handleDelete = (row) => {
    if (window.confirm(`Are you sure you want to delete ID: ${row.id}?`)) {
      alert(`Delete button clicked for ID: ${row.id}`);
    }
  };

  const handleSaveUser = (newUser) => {
    const userWithId = { 
      ...newUser,
      id: dataPatrol.content.length + 1,
      name: newUser.fullName,
      status: newUser.active ? "Active" : "Inactive" 
    };

    setdataPatrol((prevState) => ({
      ...prevState,
      content: [...prevState.content, userWithId],
      totalElements: prevState.totalElements + 1,
    }));
  };

  const columns = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "NIK",
      selector: (row) => row.nik,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: "Role",
      selector: (row) => row.role,
      sortable: true,
    },
    {
      name: "Status",
      cell: (row) => (
        <span
          style={{
            padding: "5px 10px",
            borderRadius: "15px",
            color: "white",
            backgroundColor: row.status === "Active" ? "green" : "gray",
            fontWeight: "bold",
          }}
        >
          {row.status}
        </span>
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

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(10);

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="User Management" />
            </Col>
          </Row>
          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Card className="mb-3">
                <CardHeader>
                  <Row>
                    <Col xs={6} sm={6} md={6} lg={6}></Col>
                    <Col
                      xs={6}
                      sm={6}
                      md={6}
                      lg={6}
                      style={{ textAlign: "right", alignSelf: "center" }}
                    >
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
                  <DataTableComponent
                    data={dataPatrol}
                    page={page}
                    countPerPage={countPerPage}
                    columns={columns}
                    setPage={setPage}
                  />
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
