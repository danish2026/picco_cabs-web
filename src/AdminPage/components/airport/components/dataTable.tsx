import { Card, message, Table } from "antd";
import { ColumnsType } from "antd/es/table";
import React from "react";




const DataTable = (props: any) => {
  const columns: ColumnsType<any> = [
    {
      title: "Pickup Address",
      dataIndex: "pickUpAddress",
      key: "pickUpAddress",
      render: (text: any) => <span>{text}</span>,
    },
    {
      title: "Aierport Name",
      dataIndex: "name",
      key: "name",
      render: (text: any) => <span>{text.toUpperCase()}</span>,
    },
    {
      title: "Terminal",
      dataIndex: "terminal",
      key: "terminal",
      render: (text: any) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
  ];
  return (
    <>
      <Card>
        <Table
          columns={columns}
          dataSource={props?.data}
          pagination={false}
          className="commen-table-custom-scrollbar"
          size="small"
        />
      </Card>
    </>
  );
};

export default DataTable;
