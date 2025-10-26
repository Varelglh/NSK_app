import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, CardTitle, Col, Row, Spinner } from "reactstrap";
import { getTopDetected } from "../../../redux/action/dashboardAction";

const TopDetected = ({ filter }) => {
  const dispatch = useDispatch();
  const { topDetection, isLoadingTopDetection } = useSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    let params = {
      jenis: "",
      dataDate: "",
      dataMonth: "",
      dataYear: "",
    };

    if (filter.period === "Daily") {
      params = {
        jenis: "daily",
        dataDate: filter.dataDate,
        dataMonth: "",
        dataYear: "",
      };
    } else if (filter.period === "Monthly") {
      params = {
        jenis: "monthly",
        dataDate: "",
        dataMonth: filter.dataMonth,
        dataYear: "",
      };
    } else if (filter.period === "Yearly") {
      params = {
        jenis: "yearly",
        dataDate: "",
        dataMonth: "",
        dataYear: filter.dataYear,
      };
    }

    dispatch(getTopDetected(params));
  }, [dispatch, filter]);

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

          {isLoadingTopDetection ? (
            <div style={{ textAlign: "center", padding: "20px" }}>
              <Spinner color="dark" />
            </div>
          ) : (
            <Row>
              {topDetection && topDetection.length > 0 ? (
                topDetection.map((item, index) => (
                  <Col lg={4} key={index}>
                    <Card className="border border-dark">
                      <CardBody style={{ textAlign: "center" }}>
                        <h5>{item.name}</h5>
                        <h3>{item.channelId}</h3>
                        <h3>{item.jumlah}</h3>
                      </CardBody>
                    </Card>
                  </Col>
                ))
              ) : (
                <Col>
                  <p style={{ textAlign: "center" }}>No data available</p>
                </Col>
              )}
            </Row>
          )}
        </CardBody>
      </Card>
    </React.Fragment>
  );
};

export default TopDetected;
