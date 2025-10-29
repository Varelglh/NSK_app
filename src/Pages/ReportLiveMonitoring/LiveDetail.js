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
import { getReportLiveFileList } from "../../redux/action/reportLiveAction";

const LiveDetailModal = ({ isOpen, toggle, channel, onClose, size, centered }) => {
  document.title = "NSK | File List Channel";

  const dispatch = useDispatch();
  const { dataReportFiles, isFetchingReportFiles, errorReportFiles } = useSelector(
    (state) => state.reportLive
  );

  const [countPerPage] = useState(10); 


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
      <ModalBody style={{ maxHeight: "70vh", overflowY: "auto" }}>
        <ModalHeader  toggle={toggle}/>
        <Container fluid={true}>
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
                    
                      <Breadcrumbs
                      title="NSK"
                      breadcrumbItem={`File List ${channel?.channelId?.toUpperCase() || "Channel"}`}
                    
                      />
                      <DataTableComponent
                        data={dataReportFiles}
                        columns={[
                          {
                            name: "",
                            cell: (row) => <input type="checkbox" />,
                            width: "60px",
                            center: true,
                          },
                          { 
                            name: "Filename", 
                            selector: (row) => row.fileName || "-", 
                            sortable: true 
                          },
                          { 
                            name: "Type", 
                            selector: (row) => row.fileType || "-", 
                            sortable: true 
                          },
                          { name: "Durasi", 
                            selector: (row) => row.fileDuration || "-", 
                            sortable: true 
                          },
                          { name: "Size", 
                            selector: (row) => row.fileSize || "-", 
                            sortable: true 
                          },
                          { name: "Date Created", 
                            selector: (row) => row.fileCreatedDate || "-", 
                            sortable: true,
                            wrap: true, 
                            grow: 2, 
                            minWidth: "180px", 
                            style: {
                              whiteSpace: "normal",
                              lineHeight: "1.4",
                            },
                          },
                          { 
                            name: "Detection", 
                            selector: (row) => row.detection || "-", 
                            sortable: true 
                          },
                          {
                            name: "Action",
                            cell: (row) => (
                              <Button
                                color="dark"
                                size="sm"
                                onClick={() => handleDownload(row)}
                              >
                                Download
                              </Button>
                            ),
                            center: true,
                          },
                        ]}
                        page={page}
                        countPerPage={countPerPage}
                        setPage={setPage}
                        showPagination={false}
                      />

                      {/* Pagination manual */}
                      <div
                        className="d-flex justify-content-between align-items-center mt-3"
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginTop: "10px",
                        }}
                      >
                        <Button
                          color="primary"
                          size="sm"
                          onClick={handleDownloadSelected}
                        >
                          Download Selected
                        </Button>

                        <div
                          className="pagination-controls"
                          style={{ display: "flex", alignItems: "center", gap: "10px" }}
                        >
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
    </Modal>
  );

};

export default LiveDetailModal;
