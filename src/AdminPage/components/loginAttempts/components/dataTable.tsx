import { Card, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import moment from "moment";

function DataTable(props: any) {


    const columns: ColumnsType<any> = [
        {
            title: "Phone Number",
            dataIndex: "phoneNumber",
            key: "phoneNumber",
            render: (text: any, item: any) => <span><b> {text}</b></span>,
        },
        {
            title: "Joined In",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (text: any) => (
                <span>
                    {moment(text).format("MMMM Do YYYY")}
                </span>
            ),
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
