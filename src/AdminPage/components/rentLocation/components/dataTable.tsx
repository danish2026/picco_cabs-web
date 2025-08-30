import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, Form, Popconfirm, Table, Button, Modal, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import API from "../../../../config/api";
import axios from "axios";
import { FaEdit } from "react-icons/fa";

function DataTable(props: any) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [editForm] = Form.useForm();

  const handleDelete = async (id: any) => {
    try {
      await axios.delete(`${API.BASE_URL}${API.RENT_LOCATION}/${id}`);
      message.success("Deleted successfully");
      props.reloadList(); // Reload the data list after deletion
    } catch (error) {
      message.error("this not delete");
      console.error(error);
    }
  };
  console.log(handleDelete)

  const handleEdit = (record: any) => {
    console.log(record, "record edit");
    setSelectedBooking(record);
    editForm.setFieldsValue(record);
    setIsEditModalOpen(true);
  };
  const handleCancelEdit = () => {
    setIsEditModalOpen(false);
    setSelectedBooking(null);
    editForm.resetFields();
  };
  const handleSave = async (Values: any) => {
    console.log(Values, "edit value");
    console.log(selectedBooking.id, "selected id");
    const id = selectedBooking.id;
    try {
      const response = await axios.patch(
        `${API.BASE_URL}${API.RENT_LOCATION}/${id}`,
        Values
      );
      if (response.data) {
        message.success("Success");
        handleCancelEdit();
        props?.reloadList();
      }
    } catch (error) {
      message.error("Failed to update");
      console.error(error);
    }
  };
  const columns: ColumnsType<any> = [
    {
      title: "Rent Location",
      dataIndex: "location",
      key: "location",
      render: (text) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "Edit",
      dataIndex: "edit",
      key: "edit",
      render: (_text, record) => (
        <CiEdit
          onClick={() => handleEdit(record)}
          size={25}
          style={{ cursor: "pointer" }}
        />
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: (_text, record) => (
        <>
          <Popconfirm
            placement="left"
            title={"Are you sure you want to delete?"}
            description={"You will not be able to retrieve this data."}
            onConfirm={() => handleDelete(record.id)} // Use the new handleDelete function
            okText="Yes"
            cancelText="No"
          >
            <button className="btn btn-danger">
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </Popconfirm>
        </>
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
      <Modal
        title="Edit Booking"
        visible={isEditModalOpen}
        onCancel={handleCancelEdit}
        footer={null}
      >
        <Form form={editForm} layout="vertical" onFinish={handleSave}>
          <Form.Item
            label="Rent Location"
            name="location"
            rules={[{ required: true, message: "Please input the location!" }]}
          >
            <input className="ant-input" />
          </Form.Item>
          <div
            style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
          >
            <Button onClick={handleCancelEdit}>Close</Button>
            <Button type="primary" htmlType="submit">
              Save
            </Button>
          </div>
        </Form>
      </Modal>
    </>
  );
}

export default DataTable;
