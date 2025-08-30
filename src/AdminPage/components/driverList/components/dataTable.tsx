import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, Popconfirm, Select, Table } from "antd";
import type { ColumnsType } from "antd/es/table";

function DataTable(props: any) {


    const columns: ColumnsType<any> = [
        {
            title: "Driver Name",
            dataIndex: "DriverName",
            key: "DriverName",
            render: (text: any) => <span><b>{text}</b></span>,
        },
        {
            title: "Phone Number",
            dataIndex: "phoneNumber",
            key: "phoneNumber",
            render: (text) => (
                <span>{text}</span>
            ),
        },
        {
            title: "Language",
            dataIndex: "language",
            key: "language",
            render: (text: any) => (
                <span>
                    {text.toUpperCase()}
                </span>
            ),
        },
        {
            title: "Licence No:",
            dataIndex: "DlNumber",
            key: "DlNumber",
            render: (text: any) => (
                <span>
                    <b>{text}</b>
                </span>
            ),
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",  
            render: (item, index) => (
                <>
                   <Select
                    style={{ width: "130px" }}
                    defaultValue={item}
                    onChange={(value) => props.handleSelect(value, index)}
                  >
                    <Select.Option value="Active">Active</Select.Option>
                    <Select.Option value="InActive">InActive</Select.Option>
                  </Select>
                </>
            ),
        },
        {
            title: "Current Booking",
            dataIndex: "currentBooking",
            key: "currentBooking",
            render: (text: any) => <span>{text}</span>,
        },
        {
            title: "Actions",
            dataIndex: "actions",
            key: "actions",
            render: (text, item) => (
                <>
                    <Popconfirm
                        placement="left"
                        title={"are you sure Delete ?"}
                        description={
                            "You will not be able to retreive this data."
                        }
                        onConfirm={() => props.deleteData(item.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <button className="btn btn-danger">
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </Popconfirm>
                </>
            ),
        }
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
