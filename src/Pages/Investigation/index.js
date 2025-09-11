import React, { useState } from "react";

import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";

const Investigation = () => {
  document.title = "NSK Global";

  const [investigationData, setInvestigationData] = useState({
    content: [
      {
        id: 1,
        name: "Investigasi 08",
        status: "Analizing",
        progress: "60%",
        detection: { barehand: true, lingering: true, indicatorLamp: false },
      },
      {
        id: 2,
        name: "Investigasi 07",
        status: "Canceled",
        progress: "30%",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 3,
        name: "Investigasi 06",
        status: "Canceled",
        progress: "10%",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 4,
        name: "Investigasi 05",
        status: "Canceled",
        progress: "10%",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 5,
        name: "Investigasi 04",
        status: "Done",
        progress: "100%",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 6,
        name: "Investigasi 03",
        status: "Done",
        progress: "100%",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
    ],
    totalElements: 6,
  });
  const handleView = (row) => {
    alert(`View button clicked for ID: ${row.id}`);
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
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
    },
    {
      name: "Progress",
      selector: (row) => row.progress,
      sortable: true,
    },
    {
      name: "Detection",
      cell: (row) => (
        <div>
          <label>
            <input type="checkbox" checked={row.detection.barehand} readOnly />
            Barehand
          </label>
          <br />
          <label>
            <input type="checkbox" checked={row.detection.lingering} readOnly />
            Lingering
          </label>
          <br />
          <label>
            <input
              type="checkbox"
              checked={row.detection.indicatorLamp}
              readOnly
            />
            Indicator Lamp
          </label>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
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
              <Breadcrumbs title="Nsk Global" breadcrumbItem="Investigation" />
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
                      <i className="dripicons-plus" /> Add New
                    </Col>
                  </Row>
                </CardHeader>
                <CardBody>
                  <DataTableComponent
                    data={investigationData}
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
    </React.Fragment>
  );
};

export default Investigation;
