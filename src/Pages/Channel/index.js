import React, { useState } from "react";

import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ChannelSubModal from "./ChannelSub";

const Channel = () => {
  document.title = "NSK";

  const [dataPatrol, setdataPatrol] = useState({
    content: [
      {
        id: 1,
        name: "Ch-01",
        cctv: "CCTV-01",
        status: "Active",
        subscriptionDate: "26 Jun 2025 00:00:00",
      },
      {
        id: 2,
        name: "Ch-02",
        cctv: "CCTV-02",
        status: "Active",
        subscriptionDate: "26 Jun 2025 00:00:00",
      },
      {
        id: 3,
        name: "Ch-03",
        cctv: "CCTV-03",
        status: "Paused",
        subscriptionDate: "26 Jun 2025 00:00:00",
      },
      {
        id: 4,
        name: "Ch-04",
        cctv: "CCTV-04",
        status: "Active",
        subscriptionDate: "26 Jun 2025 00:00:00",
      },
    ],
    totalElements: 3,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState (null);

  const handleUpdateChannel = (updateData) => {
  setdataPatrol((prev) => ({
    ...prev,
    content: prev.content.map((item) =>
      item.id === updateData.id ? { ...item, ...updateData } : item
      ),
    }));
  };


  const handleUpdate = (row) => {
  setSelectedChannel(row);   // simpan data yang dipilih
  setIsModalOpen(true);  // buka modal update
  };


  const handleView = (row) => {
    setSelectedChannel(row);
    setIsModalOpen(true);
  };

  const columns = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "CCTV",
      selector: (row) => row.cctv,
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
    },
    {
      name: "Subscription Date",
      selector: (row) => row.subscriptionDate,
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
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];
  const [page, setPage] = useState(1);
  const [countPerPage, setCountPerPage] = useState(10);
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Channel" />
            </Col>
          </Row>
          <Row style={{ paddingTop: "15px", marginBottom: "15px" }}>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Card className="mb-3">
                <CardBody>
                  <DataTableComponent
                    data={dataPatrol}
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
      {selectedChannel && (
        <ChannelSubModal
          isOpen={isModalOpen}
          toggle={() => setIsModalOpen(false)}
          channelData={selectedChannel}
          onUpdate={handleUpdateChannel}   // 👉 fungsi ini dipakai disini
        />
      )}
    </React.Fragment>
  );
};

export default Channel;
