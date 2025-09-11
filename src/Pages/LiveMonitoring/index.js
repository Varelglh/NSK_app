import React, { useState } from "react";

import { Card, CardBody, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";

const LiveMonitoring = () => {
  document.title = "NSK Global";

  const channels = [
    { id: 1, name: "Channel 1" },
    { id: 2, name: "Channel 2" },
    { id: 3, name: "Channel 3" },
    { id: 4, name: "Channel 4" },
    { id: 5, name: "Channel 5" },
    { id: 6, name: "Channel 6" },
    { id: 7, name: "Channel 7" },
  ];

  const [activeChannel, setActiveChannel] = useState(channels[0]);
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="Nsk Global" breadcrumbItem="Live Monitoring" />

          <Card className="mt-3">
            <CardBody style={{ textAlign: "center", height: "300px" }}>
              <Row className="h-100">
                <Col
                  className="d-flex flex-column justify-content-center align-items-center"
                  style={{ backgroundColor: "#aaa" }}
                >
                  <h4>Video Frame</h4>
                  <h5>{activeChannel.name}</h5>
                </Col>
              </Row>
            </CardBody>
          </Card>

          <Row
            className="mt-3 flex-nowrap"
            style={{ overflowX: "auto", paddingBottom: "10px" }}
          >
            {channels.map((ch) => (
              <Col
                key={ch.id}
                xs={2}
                onClick={() => setActiveChannel(ch)}
                className={`d-flex justify-content-center align-items-center`}
                style={{
                  minWidth: "100px",
                  height: "60px",
                  marginRight: "10px",
                  backgroundColor: activeChannel.id === ch.id ? "#666" : "#ddd",
                  color: activeChannel.id === ch.id ? "#fff" : "#000",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                {ch.name}
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default LiveMonitoring;
