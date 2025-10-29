import React, { useState, useEffect } from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ReportPatrolDetail from "./ReportPatrolDetail";
import { useDispatch, useSelector } from "react-redux";
import {
  getReportPatrolSchedule,
  deleteReportPatrolSchedule,
} from "../../redux/action/reportPatrolAction";
import { getUserPage } from "../../redux/action/userAction";

const ReportPatrolSchedule = () => {
  document.title = "NSK | Report Patrol Schedule";

  const dispatch = useDispatch();
  const {
    dataReportPatrol,
    isFetchingReportPatrol,
    isDeletingReportPatrol,
    errorReportPatrol,
  } = useSelector((state) => state.reportPatrol);
  const { dataUserPage } = useSelector((state) => state.user);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [page, setPage] = useState(0);
  const [countPerPage] = useState(10);

  useEffect(() => {
    dispatch(getReportPatrolSchedule({ page, size: countPerPage }));
    dispatch(getUserPage());
  }, [dispatch, page, countPerPage]);

  useEffect(() => {
    if (dataUserPage?.content?.length > 0) {
      setPage((prev) => prev);
    }
  }, [dataUserPage]);

  const getUserNameById = (pic) => {
    if (!dataUserPage?.content) return pic;
    const id = typeof pic === "object" && pic?.id ? pic.id : pic;
    const user = dataUserPage.content.find((u) => u.id === id);
    if (!user) return id;
    const fullName = [user.firstname, user.lastname].filter(Boolean).join(" ");
    return fullName || user.username || id;
  };

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleView = (row) => {
    setSelectedSchedule(row);
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    if (!row?.id) return alert("Invalid patrol ID!");
    if (!window.confirm(`Are you sure you want to delete ID: ${row.id}?`)) return;

    try {
      const resultAction = await dispatch(deleteReportPatrolSchedule(row.id));

      if (deleteReportPatrolSchedule.fulfilled.match(resultAction)) {
        alert("✅ Patrol schedule deleted successfully!");
        dispatch(getReportPatrolSchedule({ page, size: countPerPage }));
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
      selector: (row) => row.name || "-",
      sortable: true,
      width: "200px",
      style: { padding: "6px 8px" },
    },
    {
      name: "PIC",
      selector: (row) =>
        !dataUserPage?.content?.length
          ? "Loading..."
          : getUserNameById(row.pic),
      sortable: true,
      width: "200px",
      style: { padding: "6px 8px" },
    },
    {
      name: "Channel",
      selector: (row) => row.channel || "-",
      sortable: true,
      width: "200px",
    },
    {
      name: "Masa Berlaku",
      cell: (row) => {
        if (!row.masaBerlaku) return "-";
        const [start, end] =
          row.masaBerlaku.split(" ").length >= 4
            ? [
                row.masaBerlaku.split(" ").slice(0, 2).join(" "),
                row.masaBerlaku.split(" ").slice(2, 4).join(" "),
              ]
            : [row.masaBerlaku, ""];
        return (
          <div style={{ textAlign: "center", whiteSpace: "nowrap" }}>
            {`${start}${end ? " - " + end : ""}`}
          </div>
        );
      },
    },
    {
      name: "Action",
      cell: (row) => (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            alignItems: "center",
          }}
        >
          <i
            className="dripicons-preview"
            style={{ cursor: "pointer", color: "blue", fontSize: "1.2rem" }}
            onClick={() => handleView(row)}
          />
          <i
            className="dripicons-trash"
            style={{
              cursor: isDeletingReportPatrol ? "not-allowed" : "pointer",
              color: "red",
              fontSize: "1.2rem",
              opacity: isDeletingReportPatrol ? 0.5 : 1,
            }}
            onClick={() => !isDeletingReportPatrol && handleDelete(row)}
          />
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      center: true,
    },
  ];

  if (isFetchingReportPatrol) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center mt-5">Loading report data...</p>
        </Container>
      </div>
    );
  }

  if (errorReportPatrol) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center text-danger mt-5">{errorReportPatrol}</p>
        </Container>
      </div>
    );
  }

  const isEmpty =
    !dataReportPatrol ||
    !dataReportPatrol.content ||
    dataReportPatrol.content.length === 0;

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Report Patrol Schedule" />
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
                      data={dataReportPatrol}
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

        <ReportPatrolDetail
          isOpen={isModalOpen}
          toggle={toggleModal}
          size="xl"
          centered
          schedule={selectedSchedule}
        />
      </div>
    </React.Fragment>
  );
};

export default ReportPatrolSchedule;
