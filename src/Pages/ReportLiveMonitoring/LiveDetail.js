import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Button,
  Card,
  CardBody,
  Container,
  Row,
  Col,
} from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";

import {
  getReportLiveFileList,
} from "../../redux/action/reportLiveAction";

import {
  downloadLiveMonitoringFiles
} from "../../redux/action/liveMonitoringAction";


const LiveDetailModal = ({ isOpen, toggle, channel, size, centered }) => {
  document.title = "NSK | File List Channel";

  const dispatch = useDispatch();

  const { dataReportFiles, isFetchingReportFiles, errorReportFiles } = useSelector(
    (state) => state.reportLive
  );

  const { isDownloadingLiveFiles } = useSelector(
    (state) => state.liveMonitoring
  );

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [countPerPage] = useState(10);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (isOpen && channel?.id) {
      dispatch(getReportLiveFileList({ reportId: channel.id, page, size: 10 }));
    }
  }, [dispatch, isOpen, channel?.id, page]);

  const toggleSelect = (row) => {
    if (selectedFiles.includes(row.fileName)) {
      setSelectedFiles(selectedFiles.filter((f) => f !== row.fileName));
    } else {
      setSelectedFiles([...selectedFiles, row.fileName]);
    }
  };

  const handleDownload = (file) => {
    dispatch(downloadLiveMonitoringFiles([file.fileName])).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        const blob = res.payload.blob;
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = file.fileName;
        a.click();
      }
    });
  };

  const handleDownloadSelected = () => {
    if (selectedFiles.length === 0) return;

    dispatch(downloadLiveMonitoringFiles(selectedFiles)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        const blob = res.payload.blob;
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "live_monitoring_files.zip";
        a.click();
      }
    });
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} size={size} centered={centered}>
      <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
        <ModalHeader toggle={toggle} />

        <Container fluid>
          <Row>
            <Col xs={12}>
              <Card className="mb-3">
                <CardBody>

                  {isFetchingReportFiles ? (
                    <p className="text-center text-muted">Loading...</p>
                  ) : errorReportFiles ? (
                    <p className="text-center text-danger">{errorReportFiles}</p>
                  ) : dataReportFiles.content?.length === 0 ? (
                    <p className="text-center text-muted">No files found.</p>
                  ) : (
                    <>
                      <Breadcrumbs
                        title="NSK"
                        breadcrumbItem={`File List ${channel?.channelId?.toUpperCase() || "Channel"}`}
                      />

                      <DataTableComponent
                        data={dataReportFiles}
                        columns={[
                          {
                            name: "",
                            cell: (row) => (
                              <input
                                type="checkbox"
                                checked={selectedFiles.includes(row.fileName)}
                                onChange={() => toggleSelect(row)}
                              />
                            ),
                            width: "60px",
                          },
                          { name: "Filename", selector: (row) => row.fileName },
                          { name: "Type", selector: (row) => row.fileType },
                          { name: "Durasi", selector: (row) => row.fileDuration },
                          { name: "Size", selector: (row) => row.fileSize },
                          { name: "Date Created", selector: (row) => row.fileCreatedDate },
                          { name: "Detection", selector: (row) => row.detection },
                          {
                            name: "Action",
                            cell: (row) => (
                              <Button
                                color="dark"
                                size="sm"
                                disabled={isDownloadingLiveFiles}
                                onClick={() => handleDownload(row)}
                              >
                                Download
                              </Button>
                            ),
                          },
                        ]}
                        page={page}
                        countPerPage={countPerPage}
                        setPage={setPage}
                        showPagination={false}
                      />

                      <div className="d-flex justify-content-between mt-3">
                        <Button
                          color="primary"
                          size="sm"
                          disabled={isDownloadingLiveFiles}
                          onClick={handleDownloadSelected}
                        >
                          {isDownloadingLiveFiles ? "Downloading..." : "Download Selected"}
                        </Button>

                        <div style={{ display: "flex", gap: "10px" }}>
                          <Button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>

                          {[...Array(dataReportFiles.totalPages || 1)].map((_, i) => (
                            <Button key={i}
                              color={i === page ? "primary" : "light"}
                              onClick={() => setPage(i)}>
                              {i + 1}
                            </Button>
                          ))}

                          <Button disabled={page + 1 >= dataReportFiles.totalPages} onClick={() => setPage(page + 1)}>
                            Next
                          </Button>
                        </div>
                      </div>
                    </>
                  )}

                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </ModalBody>
    </Modal>
  );
};

export default LiveDetailModal;
