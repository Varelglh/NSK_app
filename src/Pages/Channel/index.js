import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Card, CardBody, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DataTableComponent from "../../components/DataTableComponent";
import ChannelSubModal from "./ChannelSub";

import { getChannelPage, getChannelById } from "../../redux/action/channelAction";

const Channel = () => {
  document.title = "NSK";

  const dispatch = useDispatch();
  const { dataChannelPage, isFetchingChannel } = useSelector(
    (state) => state.channel
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState(null);

  const [page, setPage] = useState(0);
  const [countPerPage, setCountPerPage] = useState(10);

  useEffect(() => {
    dispatch(getChannelPage({ page: 0, size: 10 }));
  }, [dispatch]);

  const handleUpdateChannel = (updateData) => {
    console.log("🔧 Channel updated:", updateData);
  };

  const handleView = async (row) => {
    const channelId =
      row?.id ||
      row?.channelId ||
      row?.cameraId ||
      row?.name ||
      row?.channelName;

    if (!channelId) {
      console.warn("⚠️ Tidak ada ID channel ditemukan pada row:", row);
      return;
    }

    try {
      console.log("🔍 Fetching channel detail for:", channelId);
      const result = await dispatch(getChannelById(channelId)).unwrap();
      if (result) {
        console.log("✅ Channel detail loaded:", result);
        setSelectedChannel({
          ...row,
          id: channelId,
          cameraId: result.cameraId || row.cameraId || "",
          channelName: result.channelName || row.channelName || result.id || "",
        });
        setIsModalOpen(true);
      }
    } catch (error) {
      console.error("❌ Gagal mengambil detail channel:", error);
    }
  };

  const columns = [
    {
      name: "Name",
      selector: (row) => row.channelName || row.name || "-",
      sortable: true,
    },
    {
      name: "CCTV",
      selector: (row) => row.cameraId || "-",
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) =>
        row.status || row.isActive ? row.status || "Active" : "Inactive",
      sortable: true,
    },
    {
      name: "Subscription Date",
      selector: (row) => {
        if (!row.subscriptionDate) return "-";
        const date = new Date(row.subscriptionDate);
        const formattedDate = date.toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
        const time = date
          .toLocaleTimeString("en-GB", { hour12: false })
          .replace(/\./g, ":");
        return `${formattedDate} ${time}`;
      },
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
                  {isFetchingChannel ? (
                    <p>Loading data...</p>
                  ) : (
                    <DataTableComponent
                      data={{
                        content:
                          dataChannelPage?.data ||
                          dataChannelPage?.content ||
                          [],
                        totalElements:
                          dataChannelPage?.totalElements ||
                          dataChannelPage?.data?.length ||
                          0,
                      }}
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
      </div>
      {selectedChannel && (
        <ChannelSubModal
          key={`${selectedChannel.id}-${isModalOpen}`}
          isOpen={isModalOpen}
          toggle={() => setIsModalOpen(false)}
          channelData={selectedChannel}
          onUpdate={handleUpdateChannel}
        />
      )}
    </React.Fragment>
  );
};

export default Channel;
