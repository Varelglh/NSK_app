import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Card,
  CardBody,
  Button,
} from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { getReportInvestigationById } from "../../redux/action/reportInvestigationAction";
import DataTableComponent from "../../components/DataTableComponent";

const ReportInvestigationDetail = ({ isOpen, toggle, investigation }) => {
  const dispatch = useDispatch();
  const {
    dataReportInvestigationById,
    isFetchingReportInvestigationById,
    errorReportInvestigationById,
  } = useSelector((state) => state.reportInvestigation);

  const [page, setPage] = useState(0);
  const [countPerPage] = useState(10);
  const [dataFiles, setDataFiles] = useState({
    content: [],
    totalElements: 0,
  });

  // 🔹 Ambil data dari API setiap kali modal dibuka
  useEffect(() => {
    if (isOpen && investigation?.id) {
      dispatch(
        getReportInvestigationById({
          reportId: investigation.id,
          page,
          size: countPerPage,
        })
      );
    }
  }, [dispatch, isOpen, investigation, page, countPerPage]);

  // 🔹 Update state lokal saat data dari Redux berubah
  useEffect(() => {
    if (dataReportInvestigationById?.content) {
      setDataFiles(dataReportInvestigationById);
    }
  }, [dataReportInvestigationById]);

  const handleDownload = (row) => {
    alert(`Downloading: ${row.fileName}`);
  };

  const columns = [
    {
      name: "",
      cell: () => <input type="checkbox" />,
      width: "50px",
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: "Filename",
      selector: (row) => row.fileName || "-",
      sortable: true,
    },
    {
      name: "Type",
      selector: (row) => row.fileType || "-",
      sortable: true,
    },
    {
      name: "Durasi",
      selector: (row) => row.fileDuration || "-",
      sortable: true,
    },
    {
      name: "Size",
      selector: (row) => row.fileSize || "-",
      sortable: true,
    },
    {
      name: "Date Created",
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
      sortable: true,
    },
    {
      name: "Action",
      cell: (row) => (
        <Button color="dark" size="sm" onClick={() => handleDownload(row)}>
          Download
        </Button>
      ),
    },
  ];

  return (
    <Modal isOpen={isOpen} toggle={toggle} size="xl" centered>
      <ModalHeader toggle={toggle}>
        File List {investigation ? investigation.name : ""}
      </ModalHeader>
      <ModalBody>
        {isFetchingReportInvestigationById ? (
          <p className="text-center mt-3">Loading file list...</p>
        ) : errorReportInvestigationById ? (
          <p className="text-center text-danger mt-3">
            {errorReportInvestigationById}
          </p>
        ) : dataFiles?.content?.length === 0 ? (
          <p className="text-center text-muted mt-3">
            There are no records to display.
          </p>
        ) : (
          <Card>
            <CardBody>
              <DataTableComponent
                data={dataFiles}
                columns={columns}
                page={page}
                countPerPage={countPerPage}
                setPage={setPage}
                showPagination={false}
              />
            </CardBody>
          </Card>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "10px",
          }}
        >
          <Button color="primary" size="sm">
            Download Selected
          </Button>

          <div
            className="pagination-controls"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <Button color="light" size="sm">
              Previous
            </Button>
            <Button color="primary" size="sm">
              {page + 1}
            </Button>
            <Button color="light" size="sm">
              Next
            </Button>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default ReportInvestigationDetail;
