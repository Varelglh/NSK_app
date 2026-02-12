import React, { useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Card,
  CardBody,
  Button,
} from "reactstrap";
import DataTableComponent from "../../components/DataTableComponent";
import { useDispatch, useSelector } from "react-redux";
import { downloadPatrolFiles } from "../../redux/action/reportPatrolAction";

const ReportPatrolDetail = ({ isOpen, toggle, schedule }) => {
  document.title = "NSK | Detail Patrol Schedule";

  const dispatch = useDispatch();
  const { isDownloadingReportPatrol } = useSelector((state) => state.reportPatrol);

  const [selectedFiles, setSelectedFiles] = useState([]);

  const [dataFiles, setDataFiles] = useState({
    content: [
      {
        id: 1,
        filename: "cctv03_bar_20250624_023000",
        type: "MP4",
        durasi: "00:35",
        size: "3 MB",
        dateCreated: "24 Jun 2025 02:30:00",
        detection: "Barehand",
      },
      {
        id: 2,
        filename: "cctv03_ring_20250624_023000",
        type: "MP4",
        durasi: "00:47",
        size: "4 MB",
        dateCreated: "24 Jun 2025 02:30:00",
        detection: "Lingering",
      },
      {
        id: 3,
        filename: "cctv03_bar_20250624_023000",
        type: "MP4",
        durasi: "01:23",
        size: "8 MB",
        dateCreated: "24 Jun 2025 02:30:00",
        detection: "Barehand",
      },
      {
        id: 4,
        filename: "cctv03_lamp_20250624_023000",
        type: "MP4",
        durasi: "00:20",
        size: "2 MB",
        dateCreated: "24 Jun 2025 02:30:00",
        detection: "Indicator Lamp",
      },
      {
        id: 5,
        filename: "cctv03_bar_20250624_023000",
        type: "MP4",
        durasi: "00:25",
        size: "2 MB",
        dateCreated: "24 Jun 2025 02:30:00",
        detection: "Barehand",
      },
      {
        id: 6,
        filename: "cctv03_ring_20250624_023000",
        type: "MP4",
        durasi: "01:22",
        size: "8 MB",
        dateCreated: "24 Jun 2025 02:30:00",
        detection: "Lingering",
      },
    ],
    totalElements: 6,
  });

  const toggleSelect = (row) => {
    if (selectedFiles.includes(row.filename)) {
      setSelectedFiles(selectedFiles.filter((f) => f !== row.filename));
    } else {
      setSelectedFiles([...selectedFiles, row.filename]);
    }
  };

  const handleDownload = (row) => {
    dispatch(downloadPatrolFiles([row.filename])).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        const blob = res.payload.blob;
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${row.filename}.mp4`;
        a.click();
      }
    });
  };
  
  const handleDownloadSelected = () => {
    if (selectedFiles.length === 0) return;

    dispatch(downloadPatrolFiles(selectedFiles)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        const blob = res.payload.blob;
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "patrol_files.zip";
        a.click();
      }
    });
  };

  const columns = [
    {
      name: "",
      cell: (row) => (
        <input
          type="checkbox"
          checked={selectedFiles.includes(row.filename)}
          onChange={() => toggleSelect(row)}
        />
      ),
      width: "50px",
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: "Filename",
      selector: (row) => row.filename,
      sortable: true,
    },
    {
      name: "Type",
      selector: (row) => row.type,
      sortable: true,
    },
    {
      name: "Durasi",
      selector: (row) => row.durasi,
      sortable: true,
    },
    {
      name: "Size",
      selector: (row) => row.size,
      sortable: true,
    },
    {
      name: "Date Created",
      selector: (row) => row.dateCreated,
      sortable: true,
    },
    {
      name: "Detection",
      selector: (row) => row.detection,
      sortable: true,
    },
    {
      name: "Action",
      cell: (row) => (
        <Button
          size="sm"
          color="dark"
          onClick={() => handleDownload(row)}
          disabled={isDownloadingReportPatrol}
        >
          Download
        </Button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(10);

  return (
    <Modal isOpen={isOpen} toggle={toggle} size="xl" centered>
      <ModalHeader toggle={toggle}>
        File List {schedule ? schedule.scheduleName : ""}
      </ModalHeader>
      <ModalBody>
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
            disabled={isDownloadingReportPatrol}
          >
            {isDownloadingReportPatrol ? "Downloading..." : "Download Selected"}
          </Button>

          <div
            className="pagination-controls"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <Button color="light" size="sm">
              Previous
            </Button>
            <Button color="primary" size="sm">
              1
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

export default ReportPatrolDetail;
