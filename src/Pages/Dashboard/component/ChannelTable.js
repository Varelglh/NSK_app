import React, { useState } from "react";
import DataTableComponent from "../../../components/DataTableComponent";
import { Card, CardBody, CardHeader } from "reactstrap";

const ChannelTable = ({ filter }) => {
  const [channelData] = useState({
    content: [
      {
        id: "CH-001",
        camera: "CCTV01",
        patrol: "-",
        detection: { barehand: 8, lingering: 6, indicatorLamp: 8 },
      },
      {
        id: "CH-002",
        camera: "CCTV02",
        patrol: "Patrol-01 PIC: Lutfan",
        detection: { barehand: 10, lingering: 3, indicatorLamp: 2 },
      },
      {
        id: "CH-003",
        camera: "CCTV03",
        patrol: "-",
        detection: { barehand: 6, lingering: 2, indicatorLamp: 4 },
      },
    ],
    totalElements: 3,
  });

  const columns = [
    {
      name: "Channel",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "Camera",
      selector: (row) => row.camera,
      sortable: true,
    },
    {
      name: "Patrol Schedule",
      selector: (row) => row.patrol,
      sortable: true,
    },
    {
      name: "Detection",
      cell: (row) => (
        <div>
          <div>Barehand: {row.detection.barehand}</div>
          <div>Lingering: {row.detection.lingering}</div>
          <div>Indicator Lamp: {row.detection.indicatorLamp}</div>
        </div>
      ),
    },
  ];

  return (
    <Card className="mb-1">
      <CardHeader>Channel Table</CardHeader>
      <CardBody>
        <DataTableComponent
          data={channelData}
          columns={columns}
          page={1}
          countPerPage={10}
          setPage={() => {}}
        />
      </CardBody>
    </Card>
  );
};
export default ChannelTable;
