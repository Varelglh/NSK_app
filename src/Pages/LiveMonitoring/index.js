import React, { useState, useEffect } from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch, useSelector } from "react-redux";
import { getLiveMonitoringList } from "../../redux/action/liveMonitoringAction";

const LiveMonitoring = () => {
  document.title = "NSK";
  const dispatch = useDispatch();

  const {
    dataLiveMonitoring = [],
    isFetchingLiveMonitoring,
    errorLiveMonitoring,
  } = useSelector((state) => state.liveMonitoring || {});

  const [activeChannel, setActiveChannel] = useState(null);

  // 🔹 Fetch data dari API saat load pertama
  useEffect(() => {
    dispatch(getLiveMonitoringList());
  }, [dispatch]);

  // 🔹 Set channel pertama sebagai default
  useEffect(() => {
    if (dataLiveMonitoring.length > 0 && !activeChannel) {
      setActiveChannel(dataLiveMonitoring[0]);
    }
  }, [dataLiveMonitoring, activeChannel]);

  if (isFetchingLiveMonitoring) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center mt-5">Loading Live Monitoring...</p>
        </Container>
      </div>
    );
  }

  if (errorLiveMonitoring) {
    return (
      <div className="page-content">
        <Container fluid>
          <p className="text-center text-danger mt-5">{errorLiveMonitoring}</p>
        </Container>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="NSK" breadcrumbItem="Live Monitoring" />

          {/* Video Preview */}
          <Card className="mt-3">
            <CardBody style={{ textAlign: "center", height: "300px" }}>
              <Row className="h-100">
                <Col
                  className="d-flex flex-column justify-content-center align-items-center"
                  style={{ backgroundColor: "#aaa" }}
                >
                  {activeChannel ? (
                    <>
                      <h4>🎥 {activeChannel.channelName}</h4>
                      <h5>{activeChannel.cameraName}</h5>
                      <p className="text-light small">
                        {new Date(
                          activeChannel.subscriptionDate
                        ).toLocaleString("id-ID")}
                      </p>
                      <p className="text-light small">
                        URL: {activeChannel.streamUrl || "-"}
                      </p>
                    </>
                  ) : (
                    <h5>No channel selected</h5>
                  )}
                </Col>
              </Row>
            </CardBody>
          </Card>

          {/* Channel List */}
          <Row
            className="mt-3 flex-nowrap"
            style={{ overflowX: "auto", paddingBottom: "10px" }}
          >
            {dataLiveMonitoring.map((ch, i) => (
              <Col
                key={i}
                xs={2}
                onClick={() => setActiveChannel(ch)}
                className={`d-flex justify-content-center align-items-center`}
                style={{
                  minWidth: "120px",
                  height: "60px",
                  marginRight: "10px",
                  backgroundColor:
                    activeChannel?.channelName === ch.channelName ? "#666" : "#ddd",
                  color:
                    activeChannel?.channelName === ch.channelName ? "#fff" : "#000",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                {ch.channelName}
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default LiveMonitoring;
