import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { Card, Popconfirm, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FaEdit } from "react-icons/fa";

function DataTable(props: any) {


    const columns: ColumnsType<any> = [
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
        {
            title: "Location",
            dataIndex: "price",
            key: "price",
            render: (text: any, item:any) => (
                <>
                {item?.locatioDetails && item?.rentLocation ? (
                    <div>
                      <strong>{item?.locatioDetails.place}</strong> to{" "}
                      <strong>{item?.locatioDetails.location}</strong> and rent in{" "}
                      <strong>{item?.rentLocation.location}</strong>
                    </div>
                  ) : item?.locatioDetails ? (
                    <div>
                      <strong>{item?.locatioDetails.place}</strong> to{" "}
                      <strong>{item?.locatioDetails.location}</strong>
                    </div>
                  ) : item?.rentLocation ? (
                    <strong>{item?.rentLocation.location}</strong>
                  ) : null}
                  </>
            ),
        },
        {
            title: "Actions",
            dataIndex: "actions",
            key: "actions",
            render: (text, item) => (
                <>
                    <button
                        className="btn btn-info me-2"
                        onClick={() => props.handleOpen(item)}
                    >
                        <FaEdit />
                    </button>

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
