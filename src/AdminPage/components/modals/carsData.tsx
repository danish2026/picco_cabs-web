import { Card, Radio, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";

function DataTable(props: any) {
    const handleSelect = (item: any) => {
        props.setSelectedRow(item);
    };

    const columns: ColumnsType<any> = [
        {
            title: "Select",
            key: "select",
            render: (text: any, item: any) => (
                <Radio
                    checked={props.selectedRow.id === item.id}
                    onChange={() => handleSelect(item)}
                />
            ),
        },
        {
            title: "Car Type",
            dataIndex: "locationId1",
            key: "locationId1",
            render: (text: any, item: any) => <span><b> {item.locationId1 && item.locationId2 ? (
                <Tag color="cyan">Rental And Taxi</Tag>
            ) : item.locationId1 ? (
                <Tag color="green">Taxi</Tag>
            ) : item.locationId2 ? (
                <Tag color="volcano">Rental</Tag>
            ) : null}</b></span>,
        },
        {
            title: "Car Image",
            dataIndex: "carImage",
            key: "carImage",
            render: (item) => (
                <img
                    src={item}
                    style={{ width: "100px", height: "70px" }}
                  />
            ),
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            render: (text: any) => (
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
                    dataSource={props?.data}
                    pagination={false}
                    className="commen-table-custom-scrollbar"
                    size="small"
                    rowKey={(record) => record.key}
                />
            </Card>
        </>
    );
}

export default DataTable;
