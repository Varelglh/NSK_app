import React, { useEffect, useMemo } from "react";
import { Card, CardBody, CardTitle } from "reactstrap";
import Chart from "react-apexcharts";
import { getDashboardGrafik } from "../../../redux/action/dashboardAction";
import { useDispatch, useSelector } from "react-redux";

const AnalyticGraph = ({ filter }) => {
  const dispatch = useDispatch();
  const { dashboardGrafik } = useSelector((state) => state.dashboard);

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

    dispatch(getDashboardGrafik(params));
  }, [dispatch, filter]);
  console.log(dashboardGrafik);

  const chartData = useMemo(() => {
    if (!dashboardGrafik) return null;

    const { lingering, barehand, indicatorLamp } = dashboardGrafik;

    const categories = lingering?.map((item) => item.waktu) || [];

    const series = [
      {
        name: "Lingering",
        data: lingering?.map((item) => item.jumlah) || [],
      },
      {
        name: "Barehand",
        data: barehand?.map((item) => item.jumlah) || [],
      },
      {
        name: "Indicator Lamp",
        data: indicatorLamp?.map((item) => item.jumlah) || [],
      },
    ];

    const options = {
      chart: {
        type: "line",
        height: 350,
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      stroke: {
        curve: "straight",
        width: 3,
      },
      xaxis: {
        categories,
        labels: {
          rotate: -45,
        },
      },
      tooltip: {
        shared: true,
        intersect: false,
      },
      legend: {
        show: true,
        position: "top",
      },
      colors: ["#FF4560", "#008FFB", "#00E396"],
    };

    return { series, options };
  }, [dashboardGrafik]);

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
          {chartData ? (
            <Chart
              options={chartData.options}
              series={chartData.series}
              type="line"
              height={350}
            />
          ) : (
            <p>Loading chart...</p>
          )}
        </CardBody>
      </Card>
    </React.Fragment>
  );
};

export default AnalyticGraph;
