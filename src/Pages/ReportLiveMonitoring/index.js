import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import LiveDetailModal from "./LiveDetail";
import {
  getReportLiveMonitoring,
  deleteReportLiveMonitoring,
} from "../../redux/action/reportLiveAction";

const ReportLiveMonitoring = () => {
  document.title = "NSK";

  const dispatch = useDispatch();
  const {
    dataReportLive,
    isFetchingReportLive,
    isDeletingReportLive,
  } = useSelector((state) => state.reportLive);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(10);

  // 🔹 Ambil data saat pertama kali load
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

  const handleDelete = async (row) => {
    if (!row?.id) return alert("Invalid report ID!");
    if (!window.confirm(`Are you sure you want to delete ID: ${row.id}?`)) return;

    try {
      const resultAction = await dispatch(deleteReportLiveMonitoring(row.id));

      if (deleteReportLiveMonitoring.fulfilled.match(resultAction)) {
        alert("✅ Report deleted successfully!");
        dispatch(getReportLiveMonitoring({ channelId: "", cameraId: "" }));
      } else {
        alert(`❌ Failed: ${resultAction.payload || "Delete failed"}`);
      }
    } catch (error) {
      alert("❌ Network or server error: " + error.message);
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
            style={{
              cursor: isDeletingReportLive ? "not-allowed" : "pointer",
              color: "red",
              fontSize: "1.2rem",
              opacity: isDeletingReportLive ? 0.5 : 1,
            }}
            onClick={() => !isDeletingReportLive && handleDelete(row)}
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
                  <div className="text-center text-muted py-4">
                    There are no records to display.
                  </div>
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
