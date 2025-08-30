import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, Popconfirm, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FaEdit } from "react-icons/fa";

function DataTable(props: any) {
  const columns: ColumnsType<any> = [
    {
      title: "From",
      dataIndex: "place",
      key: "place",
      render: (text: any) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "To",
      dataIndex: "location",
      key: "location",
      render: (text) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "kilometer",
      dataIndex: "kilometer",
      key: "kilometer",
      render: (text: any) => <span>{text}</span>,
    },
    {
      title: "Hours",
      dataIndex: "hours",
      key: "hours",
      render: (text: any) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: (text, item) => {
        console.log("itemitem", item);
        return (
          <>
            <button
              className="btn btn-info me-2"
              onClick={() => props.handleEdit(item)}
            >
              <FaEdit />
            </button>

            <Popconfirm
              placement="left"
              title={"are you sure Delete ?"}
              description={"You will not be able to retreive this data."}
              onConfirm={() => props.deleteData(item.id)}
              okText="Yes"
              cancelText="No"
            >
              <button className="btn btn-danger">
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </Popconfirm>
          </>
        );
      },
    },
  ];

  return (
    <>
      <Card className="commen-table-Card">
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
}

export default DataTable;
