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
            render: (item, index) => (
                <>
                    <Select
                        style={{ width: "130px" }}
                        defaultValue={item}
                        onChange={(value) =>
                            props.handleStatusTypeChange(value, index.id)
                        }
                    >
                        <Select.Option value="Trip Created">
                            Trip Created
                        </Select.Option>
                        <Select.Option value="Trip Confirmed">
                            Trip Confirmed
                        </Select.Option>
                        <Select.Option value="Assign On Trip">
                            Assign On Trip
                        </Select.Option>
                        <Select.Option value="Trip Completed">
                            Trip Completed
                        </Select.Option>
                        <Select.Option value="Canceled By Guest">
                            Canceled By Guest
                        </Select.Option>
                        <Select.Option value="Cancelled By Picco">
                            Cancelled By Picco
                        </Select.Option>
                        <Select.Option value="No Show">No Show</Select.Option>
                    </Select>
                </>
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
