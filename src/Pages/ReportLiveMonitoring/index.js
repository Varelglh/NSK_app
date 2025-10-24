import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import LiveDetailModal from "./LiveDetail";
import { getReportLiveMonitoring } from "../../redux/action/reportLiveAction";

const ReportLiveMonitoring = () => {
  document.title = "NSK";

  const dispatch = useDispatch();
  const { dataReportLive, isFetchingReportLive, errorReportLive } = useSelector(
    (state) => state.reportLive
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(10);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resultAction = await dispatch(
          getReportLiveMonitoring({ channelId: "", cameraId: "" })
        );

        if (getReportLiveMonitoring.fulfilled.match(resultAction)) {
          console.log("✅ Data fetched from API:", resultAction.payload);
        } else {
          console.warn("⚠️ No data fetched or request failed:", resultAction.payload);
        }
      } catch (error) {
        console.error("❌ Fetch error:", error);
      }
    };

    fetchData();
  }, [dispatch]);

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleView = (row) => {
    setSelectedChannel(row);
    setIsModalOpen(true);
  };

  const handleDelete = (row) => {
    if (window.confirm(`Are you sure you want to delete ID: ${row.id}?`)) {
      alert(`Delete button clicked for ID: ${row.id}`);
    }
  };

  const columns = [
    { name: "Channel ID", selector: (row) => row.channelId || "-", sortable: true },
    { name: "Camera ID", selector: (row) => row.cameraId || "-", sortable: true },
    {
      name: "Monitoring Started",
      selector: (row) => row.monitoringStarted || "-",
      sortable: true,
    },
    {
      name: "Last Detected",
      selector: (row) => row.lastDetected || "-",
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

  const tableData = dataReportLive || { content: [], totalElements: 0 };
  console.log("🧾 Final Table Data:", tableData.content);

  return (
    <div className="page-content">
      <Container fluid>
        <Row>
          <Col>
            <Breadcrumbs title="NSK" breadcrumbItem="Live Monitoring Report" />
          </Col>
        </Row>

        <Row className="pt-3 mb-3">
          <Col xs={12}>
            <Card className="mb-3">
              <CardBody>
                {isFetchingReportLive ? (
                  <p>Loading...</p>
                ) : !tableData?.content?.length ? (
                  <p className="text-center text-muted">
                    There are no records to display.
                  </p>
                ) : (
                  <DataTableComponent
                    data={tableData} 
                    page={page}
                    countPerPage={countPerPage}
                    totalRows={tableData?.totalElements || 0} 
                    columns={columns}
                    setPage={setPage}
                  />
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>

        <LiveDetailModal
          isOpen={isModalOpen}
          toggle={toggleModal}
          size="xl"
          centered
          channel={selectedChannel}
          onClose={toggleModal}
        />
      </Container>
    </div>
  );
};

export default ReportLiveMonitoring;
