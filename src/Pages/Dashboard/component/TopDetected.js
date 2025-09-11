import React from "react";
import { Card, CardBody, CardTitle, Col, Row } from "reactstrap";

const TopDetected = ({ filter }) => {
  return (
    <React.Fragment>
      <Card>
        <CardBody>
          <CardTitle
            style={{
              marginBottom: "10px",
              fontSize: "25px",
              fontWeight: "bold",
            }}
          >
            Top Detected
          </CardTitle>
          <Row>
            <Col lg={4}>
              <Card className="border border-dark">
                <CardBody style={{ textAlign: "center" }}>
                  <h5>People Lingering</h5>
                  <h3>CH-001</h3>
                  <h3>21</h3>
                </CardBody>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="border border-dark">
                <CardBody style={{ textAlign: "center" }}>
                  <h5>Barehand</h5>
                  <h3>CH-001</h3>
                  <h3>21</h3>
                </CardBody>
              </Card>
            </Col>
            <Col lg={4}>
              <Card className="border border-dark">
                <CardBody style={{ textAlign: "center" }}>
                  <h5>Indicator Lamp</h5>
                  <h3>CH-001</h3>
                  <h3>21</h3>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </React.Fragment>
  );
};

export default TopDetected;
