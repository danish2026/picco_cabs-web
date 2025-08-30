import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, Popconfirm, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";

function DataTable(props: any) {


    const columns: ColumnsType<any> = [
        {
            title: "Title",
            dataIndex: "title",
            key: "title",
            render: (text: any) =>( <span><b>{text}</b></span>),
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
            render: (item) => (
               <span>{item}</span>
            ),
        },
        {
            title: "Image",
            dataIndex: "image",
            key: "image",
            render: (item: any) => (
                <span>
                 <img style={{width:"200px", height:"100px"}} src={item}/>
                </span>
            ),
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
