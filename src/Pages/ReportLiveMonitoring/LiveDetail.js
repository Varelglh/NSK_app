import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Card,
  CardBody,
  Container,
  Row,
  Col,
} from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import ButtonComponent from "../../components/ButtonComponent";
import { getReportLiveFileList } from "../../redux/action/reportLiveAction";

const LiveDetailModal = ({ isOpen, toggle, channel, onClose, size, centered }) => {
  document.title = "NSK | File List Channel";

  const dispatch = useDispatch();
  const { dataReportFiles, isFetchingReportFiles, errorReportFiles } = useSelector(
    (state) => state.reportLive
  );

  const [page, setPage] = useState(0);
  useEffect(() => {
    if (isOpen && channel?.id) {
      dispatch(getReportLiveFileList({ reportId: channel.id, page, size: 10 }));
    }
  }, [dispatch, isOpen, channel?.id, page]);

  const handleDownload = (file) => alert(`Downloading ${file.fileName}`);
  const handleDownloadSelected = () => alert("Downloading selected files...");

  return (
    <Modal isOpen={isOpen} toggle={toggle} size={size} centered={centered}>
      <ModalHeader toggle={toggle}>
        File List {channel?.channelId?.toUpperCase() || ""}
      </ModalHeader>

      <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs
                title="NSK"
                breadcrumbItem={`File List ${channel?.channelId?.toUpperCase() || "Channel"}`}
              />
            </Col>
          </Row>

          <Row style={{ paddingTop: "10px" }}>
            <Col xs={12}>
              <Card className="mb-3">
                <CardBody>
                  {isFetchingReportFiles ? (
                    <p className="text-center text-muted">Loading files...</p>
                  ) : errorReportFiles ? (
                    <p className="text-center text-danger">{errorReportFiles}</p>
                  ) : dataReportFiles.content?.length === 0 ? (
                    <p className="text-center text-muted">No files found.</p>
                  ) : (
                    <>
                      {/* Table */}
                      <div className="table-responsive">
                        <table className="table table-bordered align-middle text-center">
                          <thead className="table-light">
                            <tr>
                              <th>
                                <input type="checkbox" />
                              </th>
                              <th>Filename</th>
                              <th>Type</th>
                              <th>Durasi</th>
                              <th>Size</th>
                              <th>Date Created</th>
                              <th>Detection</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {dataReportFiles.content.map((file) => (
                              <tr key={file.id}>
                                <td>
                                  <input type="checkbox" />
                                </td>
                                <td>{file.fileName || "-"}</td>
                                <td>{file.fileType || "-"}</td>
                                <td>{file.fileDuration || "-"}</td>
                                <td>{file.fileSize || "-"}</td>
                                <td>{file.fileCreatedDate || "-"}</td>
                                <td>{file.detection || "-"}</td>
                                <td>
                                  <Button
                                    color="light"
                                    size="sm"
                                    onClick={() => handleDownload(file)}
                                    className="text-sm text-gray-700 border border-gray-300 px-3 py-1"
                                  >
                                    Download
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination */}
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <Button
                          color="primary"
                          onClick={handleDownloadSelected}
                          className="px-3"
                        >
                          Download Selected
                        </Button>

                        <div className="d-flex align-items-center gap-2">
                          <Button
                            color="light"
                            size="sm"
                            disabled={page === 0}
                            onClick={() => setPage(page - 1)}
                          >
                            Previous
                          </Button>

                          {[...Array(dataReportFiles.totalPages || 1)].map((_, i) => (
                            <Button
                              key={i}
                              color={i === page ? "primary" : "light"}
                              size="sm"
                              onClick={() => setPage(i)}
                            >
                              {i + 1}
                            </Button>
                          ))}

                          <Button
                            color="light"
                            size="sm"
                            disabled={page + 1 >= (dataReportFiles.totalPages || 1)}
                            onClick={() => setPage(page + 1)}
                          >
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

      <ModalFooter>
        <ButtonComponent
          color="white"
          backgroundColor="#F00"
          backgroundHover="#b50407"
          onClick={toggle}
        >
          Cancel
        </ButtonComponent>
      </ModalFooter>
    </Modal>
  );
};

export default LiveDetailModal;
