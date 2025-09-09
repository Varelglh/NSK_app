import React, { useState } from "react";

import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";

const ReportPatrolSchedule = () => {
  document.title = "NSK Global";

  const [dataPatrol, setdataPatrol] = useState({
    content: [
      {
        id: 1,
        scheduleName: "Morning Patrol Route 1",
        pic: "John Doe",
        status: "Active",
        masaBerlaku: "2025-12-31",
        channel: "Web",
      },
      {
        id: 2,
        scheduleName: "Night Shift Patrol",
        pic: "Jane Smith",
        status: "Inactive",
        masaBerlaku: "2024-06-30",
        channel: "Mobile App",
      },
      {
        id: 3,
        scheduleName: "Lunchtime Check-in",
        pic: "Peter Jones",
        status: "Active",
        masaBerlaku: "2025-10-15",
        channel: "Web",
      },
    ],
    totalElements: 3,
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
      selector: (row) => row.scheduleName,
      sortable: true,
    },
    {
      name: "PIC",
      selector: (row) => row.pic,
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
    },
    {
      name: "Masa Berlaku",
      selector: (row) => row.masaBerlaku,
      sortable: true,
    },
    {
      name: "Channel",
      selector: (row) => row.channel,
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
              <Breadcrumbs
                title="Nsk Global"
                breadcrumbItem="Report Patrol Schedule"
              />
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
    </React.Fragment>
  );
};

export default ReportPatrolSchedule;
