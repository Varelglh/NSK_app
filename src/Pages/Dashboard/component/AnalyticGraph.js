import React from "react";
import { Card, CardBody, CardTitle } from "reactstrap";
import Chart from "react-apexcharts";

const AnalyticGraph = ({ filter }) => {
  const dummyData = {
    series: [
      {
        name: "CH-001",
        data: [5, 10, 15, 21],
      },
      {
        name: "CH-002",
        data: [7, 9, 11, 13],
      },
      {
        name: "CH-003",
        data: [3, 4, 8, 12],
      },
    ],
    options: {
      chart: {
        type: "line",
        height: 350,
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      stroke: {
        curve: "straight",
        width: 5,
      },
      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr"],
      },
      tooltip: {
        shared: true,
        intersect: false,
      },
      legend: {
        show: false,
      },
    },
  };

  return (
    <React.Fragment>
      <Card className="mb-1">
        <CardTitle
          style={{
            marginBottom: "10px",
            fontSize: "25px",
            fontWeight: "bold",
          }}
        >
          Analytic Graph
        </CardTitle>
        <CardBody>
          <Chart
            options={dummyData.options}
            series={dummyData.series}
            type="line"
            height={350}
          />
        </CardBody>
      </Card>
    </React.Fragment>
  );
};

export default AnalyticGraph;
