import React, { useState } from "react";

import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ButtonComponent from "../../components/ButtonComponent"; 
import CCTVFormModal from "./cctvForm";
import CCTVDetailModal from "./cctvDetail";


const CCTV = () => {
  document.title = "NSK";

  const [dataPatrol, setdataPatrol] = useState({
    content: [
      {
        id: 1,
        name: "CCTV-01",
        location: "Area 1",
        stream: "rtsp://10.10.0.11/stream/1",
        registrationDate: "26 Jun 2025 00:00:00",
      },
      {
        id: 2,
        name: "CCTV-02",
        location: "Area 2",
        stream: "rtsp://10.10.0.11/stream/2",
        registrationDate: "26 Jun 2025 00:00:00",
      },
      {
        id: 3,
        name: "CCTV-03",
        location: "Area 3",
        stream: "rtsp://10.10.0.11/stream/3",
        registrationDate: "26 Jun 2025 00:00:00",
      },
      {
        id: 4,
        name: "CCTV-04",
        location: "Area 4",
        stream: "rtsp://10.10.0.11/stream/4",
        registrationDate: "26 Jun 2025 00:00:00",
      },
    ],
    totalElements: 3,
  });

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedCCTV, setSelectedCCTV] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);


  const handleSaveCCTV = (newData) => {
    setdataPatrol((prev) => ({
      ...prev,
      content: [
        ...prev.content,
        { id: prev.content.length + 1, ...newData },
      ],
    }));
  }
      

  const handleView = (row) => {
    setSelectedCCTV(row);
    setIsDetailOpen(true);
  };

  const handleDelete = (row) => {
    if (window.confirm(`Are you sure you want to delete ID: ${row.id}?`)) {
      alert(`Delete button clicked for ID: ${row.id}`);
    }
  };

  const columns = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Location",
      selector: (row) => row.location,
      sortable: true,
    },
    {
      name: "Stream",
      selector: (row) => row.stream,
      sortable: true,
    },
    {
      name: "Registration Date",
      selector: (row) => row.registrationDate,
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
              <Breadcrumbs title="NSK" breadcrumbItem="CCTV" />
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

      <CCTVFormModal
        isOpen={isCreateOpen}
        close={() => setIsCreateOpen(false)}
        onSave={handleSaveCCTV}
      />
      <CCTVDetailModal
        isOpen={isDetailOpen} 
        close={() => setIsDetailOpen (false)}
        selectedCCTV={selectedCCTV} 
      />  
    </React.Fragment>
  );
};

export default CCTV;
