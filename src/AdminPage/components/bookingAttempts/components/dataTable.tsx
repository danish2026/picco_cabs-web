import {Card, Table } from "antd";
import type { ColumnsType } from "antd/es/table";

function DataTable(props: any) {


  const columns: ColumnsType<any> = [
    {
      title: "Book Type",
      dataIndex: "bookType",
      key: "bookType",
      render: (text: any) => <span><b>{text}</b></span>,
    },
    {
      title: "One Way/RoundTrip",
      dataIndex: "tripStatus",
      key: "tripStatus",
      render: (text) => (
        <span>{text}</span>
      ),
    },
    {
      title: "Pickup",
      dataIndex: "pickUpLoc",
      key: "pickUpLoc",
      render: (text: any) => (
        <span>
         {text}
        </span>
      ),
    },
    {
      title: "Drop",
      dataIndex: "dropOffLoc",
      key: "dropOffLoc",
      render: (text: any) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "Hrs",
      dataIndex: "hours",
      key: "hours",
      render: (text: any) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "Kms",
      dataIndex: "kms",
      key: "kms",
      render: (text: any) => <span>{text}</span>,
    },
    {
      title: "Picco Car",
      dataIndex: "PiccoCar",
      key: "PiccoCar",
      render: (text: any) => <span>{text}</span>,
    },
    {
      title: "Pickup Time",
      dataIndex: "pickUpTime",
      key: "pickUpTime",
      render: (text: any) => (
        <span>
          {text}
        </span>
      ),
    },
    {
      title: "Comments",
      dataIndex: "comments",
      key: "comments",
      render: (text) => (
        <span>
          {text}
        </span>
      ),
    },
    {
      title: "Contact",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
      render: (text) => (
        <span>
          {text}
        </span>
      ),
    },
  ];

  return (
    <>
      <Card className="commen-table-Card">
        <Table
          columns={columns}
          dataSource={props?.bookings}
          pagination={false}
          className="commen-table-custom-scrollbar"
          size="small"
        />
      </Card>
    </>
  );
}

export default DataTable;
