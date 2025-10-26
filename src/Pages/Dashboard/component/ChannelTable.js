import { useEffect } from "react";
import DataTableComponent from "../../../components/DataTableComponent";
import { Card, CardBody, CardHeader } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { getDashboardChannelList } from "../../../redux/action/dashboardAction";

const ChannelTable = ({ filter }) => {
  const dispatch = useDispatch();
  const { channelList, isLoadingChannelList } = useSelector(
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

    dispatch(getDashboardChannelList(params));
  }, [dispatch, filter]);

  const columns = [
    {
      name: "Channel",
      selector: (row) => row.channel,
      sortable: true,
    },
    {
      name: "Camera",
      selector: (row) => row.camera,
      sortable: true,
    },
    {
      name: "Patrol Schedule",
      selector: (row) => row.patrolSchedule || "-",
      sortable: true,
    },
    {
      name: "Detection",
      cell: (row) => {
        const barehand =
          row.detections?.find((d) => d.name === "Barehand")?.jumlah || 0;
        const lingering =
          row.detections?.find((d) => d.name === "Lingering")?.jumlah || 0;
        const indicatorLamp =
          row.detections?.find((d) => d.name === "Machine Indicator Lamp")
            ?.jumlah || 0;

        return (
          <div>
            <div>Barehand: {barehand}</div>
            <div>Lingering: {lingering}</div>
            <div>Indicator Lamp: {indicatorLamp}</div>
          </div>
        );
      },
    },
  ];

  return (
    <Card className="mb-1">
      <CardHeader>Channel Table</CardHeader>
      <CardBody>
        {isLoadingChannelList ? (
          <div>Loading...</div>
        ) : (
          <DataTableComponent
            data={{
              content: channelList || [],
              totalElements: channelList?.length || 0,
            }}
            columns={columns}
            page={1}
            countPerPage={10}
            setPage={() => {}}
          />
        )}
      </CardBody>
    </Card>
  );
};
export default ChannelTable;
