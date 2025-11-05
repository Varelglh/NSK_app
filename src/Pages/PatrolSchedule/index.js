import React, { useState, useEffect } from "react";
import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ModalCreatePatrol from "./ModalCreatePatrol";
import PatrolScheduleDetail from "./PatrolScheduleDetail"; // ✅ Tambahan
import {
  getPatrolSchedule,
  deletePatrolSchedule,
} from "../../redux/action/patrolScheduleAction";
import { getUserPage } from "../../redux/action/userAction";
import { useDispatch, useSelector } from "react-redux";
import ButtonComponent from "../../components/ButtonComponent";

const PatrolSchedule = () => {
  document.title = "NSK";

  const dispatch = useDispatch();

  const {
    dataPatrolSchedule = { content: [] },
    isFetchingPatrolSchedule = false,
    errorPatrolSchedule = null,
  } = useSelector((state) => state.patrolSchedule || {});

  const { dataUserPage } = useSelector((state) => state.user);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false); // ✅ tambahan
  const [selectedSchedule, setSelectedSchedule] = useState(null); // ✅ aktifkan
  const [page, setPage] = useState(0);
  const [countPerPage] = useState(10);

  useEffect(() => {
    dispatch(getPatrolSchedule({ page, size: countPerPage }));
    dispatch(getUserPage());
  }, [dispatch, page, countPerPage]);

  useEffect(() => {
    console.log("🧩 Redux PatrolSchedule:", dataPatrolSchedule);
  }, [dataPatrolSchedule]);

  const getUserNameById = (pic) => {
    if (!dataUserPage?.content) return pic;
    const id = typeof pic === "object" && pic?.id ? pic.id : pic;
    const user = dataUserPage.content.find((u) => u.id === id);
    if (!user) return id;
    const fullName = [user.firstname, user.lastname].filter(Boolean).join(" ");
    return fullName || user.username || id;
  };

  const handleView = (row) => {
    setSelectedSchedule(row);
    setIsDetailOpen(true); // ✅ buka modal detail
  };

  const handleDelete = (row) => {
    if (window.confirm(`Are you sure you want to delete "${row.name}"?`)) {
      dispatch(deletePatrolSchedule(row.id))
        .unwrap()
        .then(() => {
          alert("✅ Data berhasil dihapus!");
          dispatch(getPatrolSchedule({ page, size: countPerPage }));
        })
        .catch((err) => {
          alert("❌ Gagal menghapus data: " + err);
        });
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
      name: "Status",
      selector: (row) => row.status || "-",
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
            onClick={() => handleView(row)} // ✅ buka modal detail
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
      center: true,
    },
  ];

  if (isFetchingPatrolSchedule) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center mt-5">Loading report data...</p>
        </Container>
      </div>
    );
  }

  if (errorPatrolSchedule) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center text-danger mt-5">{errorPatrolSchedule}</p>
        </Container>
      </div>
    );
  }

  const contentData =
    dataPatrolSchedule?.data?.content ||
    dataPatrolSchedule?.content ||
    [];

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Patrol Schedule" />
            </Col>
          </Row>

          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12}>
              <Card className="mb-3">
                <CardHeader>
                  <Row>
                    <Col xs={6}></Col>
                    <Col
                      xs={6}
                      style={{ textAlign: "right", alignSelf: "center" }}
                    >
                      <ButtonComponent
                        onClick={() => setIsModalOpen(true)}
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
                    data={{
                      content: contentData,
                      totalElements:
                        dataPatrolSchedule?.data?.totalElements ||
                        dataPatrolSchedule?.totalElements ||
                        contentData.length ||
                        0,
                    }}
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

      {/* ✅ Modal Create Patrol */}
      <ModalCreatePatrol
        isOpen={isModalOpen}
        toggle={() => setIsModalOpen(false)}
        page={page}
        countPerPage={countPerPage}
      />

      {/* ✅ Modal Detail Patrol */}
      {selectedSchedule && (
        <PatrolScheduleDetail
          isOpen={isDetailOpen}
          toggle={() => setIsDetailOpen(false)}
          scheduleData={selectedSchedule}
        />
      )}
    </React.Fragment>
  );
};

export default PatrolSchedule;
