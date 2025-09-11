import React, { useState } from "react";

import { Card, CardBody, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import ChannelTable from "./component/ChannelTable";
import TopDetected from "./component/TopDetected";
import AnalyticGraph from "./component/AnalyticGraph";

const Dashboard = () => {
  document.title = "NSK Global";

  const now = new Date();
  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const currentMonth = monthNames[now.getMonth()];
  const currentYear = now.getFullYear();

  const [filter, setFilter] = useState({
    period: "Monthly",
    month: `${currentMonth} ${currentYear}`,
  });
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="Nsk Global" breadcrumbItem="Dashboard" />
            </Col>
          </Row>
          <Row className="mt-3" style={{ paddingBottom: "15px" }}>
            <Col xs={6} sm={6} md={6} lg={6}></Col>
            <Col xs={3} sm={3} md={3} lg={3}>
              <select
                value={filter.period}
                onChange={(e) =>
                  setFilter({ ...filter, period: e.target.value })
                }
                className="form-select"
              >
                <option value="Monthly">Monthly</option>
                <option value="Weekly">Weekly</option>
              </select>
            </Col>
            <Col xs={3} sm={3} md={3} lg={3}>
              <select
                value={filter.month}
                onChange={(e) =>
                  setFilter({ ...filter, month: e.target.value })
                }
                className="form-select"
              >
                {monthNames.map((m, i) => (
                  <option key={i} value={`${m} ${currentYear}`}>
                    {m} {currentYear}
                  </option>
                ))}
              </select>
            </Col>
          </Row>
          <Row>
            <Col lg={2}>
              <Card>
                <CardBody style={{ textAlign: "center" }}>
                  <h5>Total Channel</h5>
                  <h3>8/9</h3>
                </CardBody>
              </Card>
            </Col>
            <Col lg={10}>
              <ChannelTable filter={filter} />
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <TopDetected filter={filter} />
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <AnalyticGraph filter={filter} />
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
