import { Card, Select, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { MdOutlineRemoveRedEye } from "react-icons/md";

function DataTable(props: any) {


    const columns: ColumnsType<any> = [
        {
            title: "Booking ID",
            dataIndex: "bookingId",
            key: "bookingId",
            render: (text: any) => <span><b>{text}</b></span>,
        },
        {
            title: "Name",
            dataIndex: "userName",
            key: "userName",
            render: (text) => (
                <span>{text}</span>
            ),
        },
        {
            title: "Book Type",
            dataIndex: "bookType",
            key: "bookType",
            render: (text: any) => (
                <span>
                    {text.toUpperCase()}
                </span>
            ),
        },
        {
            title: "Pickup",
            dataIndex: "pickUpLoc",
            key: "pickUpLoc",
            render: (text: any) => (
                <span>
                    <b>{text}</b>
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
            title: "One Way/RoundTrip",
            dataIndex: "tripStatus",
            key: "tripStatus",
            render: (text: any) => <span>{text}</span>,
        },
        {
            title: "Driver",
            dataIndex: "driver",
            key: "driver",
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
            title: "Status",
            dataIndex: "status",
            key: "status",  
            render: (item) => (
                <span>
                   <b>{item}</b>
                </span>
            ),
        },
        {
            title: "Hours",
            dataIndex: "hours",
            key: "hours",
            render: (text) => (
                <span>{text}</span>
            ),
        },
        {
            title: "Kilometer",
            dataIndex: "kms",
            key: "kms",
            render: (text) => (
                <span>{text}</span>
            ),
        },
        {
            title: "Amount",
            dataIndex: "estimatedAmt",
            key: "estimatedAmt",
            render: (text) => (
                <span>{text + 300}</span>
            ),
        },
        {
            title: "Car",
            dataIndex: "car",
            key: "car",
            render: (text) => (
                <span>{text}</span>
            ),
        }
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
