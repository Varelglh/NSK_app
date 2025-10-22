import React, { useEffect, useState } from "react";

import { Card, CardBody, Col, Container, Row } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import ChannelTable from "./component/ChannelTable";
import TopDetected from "./component/TopDetected";
import AnalyticGraph from "./component/AnalyticGraph";
import { useDispatch, useSelector } from "react-redux";
import { getTotalChannel } from "../../redux/action/dashboardAction";

const Dashboard = () => {
  document.title = "NSK";
  const dispatch = useDispatch();
  const { totalChannel, isLoadingTotalChannel } = useSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    dispatch(getTotalChannel());
  }, [dispatch]);

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.toISOString().slice(0, 7);
  const currentDate = now.toISOString().slice(0, 10);

  const [filter, setFilter] = useState({
    period: "Monthly",
    dataDate: currentDate,
    dataMonth: currentMonth,
    dataYear: currentYear,
  });

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Row>
            <Col>
              <Breadcrumbs title="NSK" breadcrumbItem="Dashboard" />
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
                <option value="Daily">Daily</option>
                <option value="Monthly">Monthly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </Col>

            <Col xs={3} sm={3} md={3} lg={3}>
              {filter.period === "Daily" && (
                <input
                  type="date"
                  className="form-control"
                  value={filter.dataDate}
                  onChange={(e) =>
                    setFilter({ ...filter, dataDate: e.target.value })
                  }
                />
              )}

              {filter.period === "Monthly" && (
                <input
                  type="month"
                  className="form-control"
                  value={filter.dataMonth}
                  onChange={(e) =>
                    setFilter({ ...filter, dataMonth: e.target.value })
                  }
                />
              )}

              {filter.period === "Yearly" && (
                <select
                  className="form-select"
                  value={filter.dataYear}
                  onChange={(e) =>
                    setFilter({ ...filter, dataYear: e.target.value })
                  }
                >
                  {Array.from({ length: 5 }, (_, i) => currentYear - i).map(
                    (year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    )
                  )}
                </select>
              )}
            </Col>
          </Row>
          <Row>
            <Col lg={2}>
              <Card>
                <CardBody style={{ textAlign: "center" }}>
                  <h5>Total Channel</h5>
                  {isLoadingTotalChannel ? (
                    <h3>Loading...</h3>
                  ) : (
                    <h3>{totalChannel}</h3>
                  )}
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
