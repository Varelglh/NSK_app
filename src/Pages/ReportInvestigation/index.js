import React, { useState, useEffect } from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ReportInvestigationDetail from "./ReportInvestigationDetail";
import {
  getReportInvestigation,
  deleteReportInvestigation,
} from "../../redux/action/reportInvestigationAction";

const ReportInvestigation = () => {
  document.title = "NSK";
  const dispatch = useDispatch();

  const {
    dataReportInvestigation,
    isFetchingReportInvestigation,
    isDeletingReportInvestigation,
  } = useSelector((state) => state.reportInvestigation);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInvestigation, setSelectedInvestigation] = useState(null);
  const [page, setPage] = useState(0);
  const [countPerPage, setCountPerPage] = useState(10);

  useEffect(() => {
    dispatch(getReportInvestigation({ page, size: countPerPage }));
  }, [dispatch, page, countPerPage]);

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleView = (row) => {
    setSelectedInvestigation(row);
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    if (!row?.id) return alert("Invalid report ID!");
    if (!window.confirm(`Are you sure you want to delete ID: ${row.id}?`)) return;

    try {
      const resultAction = await dispatch(deleteReportInvestigation(row.id));

      if (deleteReportInvestigation.fulfilled.match(resultAction)) {
        alert("✅ Report investigation deleted successfully!");
        dispatch(getReportInvestigation({ page, size: countPerPage }));
      } else {
        alert(`❌ Failed: ${resultAction.payload || "Delete failed"}`);
      }
    } catch (error) {
      alert("❌ Network or server error: " + error.message);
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
      selector: (row) => row.sourceFileName,
      sortable: true,
    },
    {
      name: "Detection",
      cell: (row) => {
        const detections = row.detections || [];
        const hasBarehand = detections.some((d) => d.name === "Barehand");
        const hasLingering = detections.some((d) => d.name === "Lingering");
        const hasIndicatorLamp = detections.some((d) => d.name === "Indicator Lamp");

        return (
          <div>
            <label>
              <input type="checkbox" checked={hasBarehand} readOnly /> Barehand
            </label>
            <br />
            <label>
              <input type="checkbox" checked={hasLingering} readOnly /> Lingering
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                checked={hasIndicatorLamp}
                readOnly
              />{" "}
              Indicator Lamp
            </label>
          </div>
        );
      },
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
            style={{
              cursor: isDeletingReportInvestigation ? "not-allowed" : "pointer",
              color: "red",
              fontSize: "1.2rem",
              opacity: isDeletingReportInvestigation ? 0.5 : 1,
            }}
            onClick={() => !isDeletingReportInvestigation && handleDelete(row)}
          />
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  if (isFetchingReportInvestigation) {
    return (
      <div className="page-content">
        <Container fluid>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Report Investigation" />
              <p className="text-center mt-5">Loading report investigation...</p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  const isEmpty =
    !dataReportInvestigation?.content || dataReportInvestigation.content.length === 0;

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Report Investigation" />
            </Col>
          </Row>

          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12}>
              <Card className="mb-3">
                <CardBody>
                  {isEmpty ? (
                    <div className="text-center text-muted py-4">
                      There are no records to display.
                    </div>
                  ) : (
                    <DataTableComponent
                      data={dataReportInvestigation}
                      page={page}
                      countPerPage={countPerPage}
                      columns={columns}
                      setPage={setPage}
                    />
                  )}
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>

        <ReportInvestigationDetail
          isOpen={isModalOpen}
          toggle={toggleModal}
          size="xl"
          centered
          investigation={selectedInvestigation}
        />
      </div>
    </React.Fragment>
  );
};

export default ReportInvestigation;
