import React, { useState } from "react";

import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";

const ReportInvestigation = () => {
  document.title = "NSK Global";
  const [investigationData, setInvestigationData] = useState({
    content: [
      {
        id: 1,
        name: "Investigasi 08",
        date: "24 Jun 2025 02:30:00",
        sourceFilename: "Filename_004.mp4",
        detection: { barehand: true, lingering: true, indicatorLamp: false },
      },
      {
        id: 2,
        name: "Investigasi 07",
        date: "24 Jun 2025 02:30:00",
        sourceFilename: "Filename_004.mp4",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 3,
        name: "Investigasi 06",
        date: "18 Jun 2025 02:30:00",
        sourceFilename: "Filename_001.mp4",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 4,
        name: "Investigasi 05",
        date: "28 Mei 2025 02:30:00",
        sourceFilename: "Filename_001.mp4",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 5,
        name: "Investigasi 04",
        date: "18 Mar 2025 02:30:00",
        sourceFilename: "Filename_002.mp4",
        detection: { barehand: true, lingering: false, indicatorLamp: false },
      },
      {
        id: 6,
        name: "Investigasi 03",
        date: "01 Mar 2025 02:30:00",
        sourceFilename: "Filename_005.mp4",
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
      name: "Date",
      selector: (row) => row.date,
      sortable: true,
    },
    {
      name: "Source Filename",
      selector: (row) => row.sourceFilename,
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
              <Breadcrumbs
                title="Nsk Global"
                breadcrumbItem="Report Investigation"
              />
            </Col>
          </Row>
          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Card className="mb-3">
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

export default ReportInvestigation;
