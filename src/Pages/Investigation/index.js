import React, { useState, useEffect } from "react";
import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import { useDispatch, useSelector } from "react-redux";
import { getInvestigationPage } from "../../redux/action/investigationAction";

const Investigation = () => {
  document.title = "NSK";

  const dispatch = useDispatch();

  const {
    dataInvestigationPage = { content: [] },
    isFetchingInvestigation,
    errorInvestigation,
  } = useSelector((state) => state.investigation || {});

  const [page, setPage] = useState(0);
  const [countPerPage] = useState(10);

  useEffect(() => {
    dispatch(getInvestigationPage({ page, size: countPerPage }));
  }, [dispatch, page, countPerPage]);

  const handleView = (row) => {
    alert(`View clicked for: ${row.name}`);
  };

  const handleDelete = (row) => {
    if (window.confirm(`Are you sure you want to delete ${row.name}?`)) {
      alert(`Delete clicked for ID: ${row.id}`);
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
      selector: (row) => `${row.progress}%`,
      sortable: true,
    },
    {
      name: "Detection",
      cell: (row) => (
        <div>
          <label>
            <input type="checkbox" checked={row.barehand} readOnly /> Barehand
          </label>
          <br />
          <label>
            <input type="checkbox" checked={row.lingering} readOnly /> Lingering
          </label>
          <br />
          <label>
            <input type="checkbox" checked={row.indikatorLamp} readOnly /> Indicator Lamp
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

  if (isFetchingInvestigation) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center mt-5">Loading investigations...</p>
        </Container>
      </div>
    );
  }

  if (errorInvestigation) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center text-danger mt-5">{errorInvestigation}</p>
        </Container>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Investigation" />
            </Col>
          </Row>

          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Card className="mb-3">
                <CardHeader>
                  <Row>
                    <Col xs={6}></Col>
                    <Col xs={6} style={{ textAlign: "right", alignSelf: "center" }}>
                      <i className="dripicons-plus" /> Add New
                    </Col>
                  </Row>
                </CardHeader>

                <CardBody>
                  <DataTableComponent
                    data={dataInvestigationPage}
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
