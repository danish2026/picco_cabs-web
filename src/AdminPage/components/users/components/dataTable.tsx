import { Card, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import moment from "moment";

function DataTable(props: any) {


    const columns: ColumnsType<any> = [
        {
            title: "User Name",
            dataIndex: "name",
            key: "name",
            render: (text: any) => <span><b>{text}</b></span>,
        },
        {
            title: "Mobile",
            dataIndex: "phoneNumber",
            key: "phoneNumber",
            render: (text) => (
                <span>{text}</span>
            ),
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
            render: (text: any) => (
                <span>
                    {text}
                </span>
            ),
        },
        {
            title: "Joined",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (text: any) => (
                <span>
                    <b>{moment(text).format("MMMM Do YYYY")}</b>
                </span>
            ),
        },
    ];

    return (
        <>
            <Card className="commen-table-Card">
                <Table
                    columns={columns}
                    dataSource={props?.user}
                    pagination={false}
                    className="commen-table-custom-scrollbar"
                    size="small"
                />
            </Card>
        </>
    );
}

export default DataTable;
