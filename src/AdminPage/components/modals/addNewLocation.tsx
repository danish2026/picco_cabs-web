import { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import axios from "axios";
// import { Spin } from "antd";
// import { Loading3QuartersOutlined } from "@ant-design/icons";
import API from "../../../config/api";
import { Form, Input, Button } from "antd";
function AddLocationModal(props: any) {
  console.log("props.locationId.id",props.locationId.id)
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  // Use useEffect to set form values when in edit mode
  useEffect(() => {
    if (props.purpose === "Edit" && props.locationId) {
      // Set initial values to the form
      form.setFieldsValue({
        place: props.locationId.place || '',
        location: props.locationId.location || '',
        kilometer: props.locationId.kilometer || '',
        hours: props.locationId.hours || ''
      });
    } else {
      // Reset form when not in edit mode
      form.resetFields();
    }
  }, [props.locationId, props.purpose, form]);
  const onFinish = async (values: any) => {
    setLoading(true);
    const newData = {
      place: values.place,
      location: values.location,
      kilometer: values.kilometer,
      hours: values.hours,
      Active: 1,
      Status: 0,
    };
    try {
      if (props.purpose === "Edit") {
        await axios.patch(
          API.BASE_URL + API.UPDATE_PICKUP_LOCATION + props.locationId.id,
          newData
        );
        console.log("axios",axios)
      } else {
        await axios.post(API.BASE_URL + API.ADD_LOCATION, newData);
      }
      setLoading(false);
      props.onSuccess();
      props.hide();
    } catch (error) {
      setLoading(false);
      console.error("Error:", error);
    }
  };
  return (
    <Modal show={props.show} onHide={props.hide} centered>
      <Form form={form} onFinish={onFinish}>
        <Modal.Header closeButton>
          <Modal.Title>
            {props.purpose === "Edit" ? "Edit Location" : "Add Location"}
          </Modal.Title>
        </Modal.Header>
        <div style={{ width: "100%", padding: 10 }}>
          <Form.Item
            name="place"
            rules={[
              {
                required: true,
                message: "Please enter the From location",
              },
            ]}
          >
            <Input
              style={{ width: "100%" }}
              size="large"
              placeholder="From"
            />
          </Form.Item>
          <Form.Item
            name="location"
            rules={[
              {
                required: true,
                message: "Please enter the To location",
              },
            ]}
          >
            <Input
              style={{ width: "100%" }}
              size="large"
              placeholder="To"
            />
          </Form.Item>
          <Form.Item
            name="kilometer"
            rules={[
              {
                required: true,
                message: "Please enter the number of Kilometers",
              },
            ]}
          >
            <Input
              style={{ width: "100%" }}
              size="large"
              placeholder="Kilometer"
            />
          </Form.Item>
          <Form.Item
            name="hours"
            rules={[
              {
                required: true,
                message: "Please enter the number of hours!",
              },
            ]}
          >
            <Input
              style={{ width: "100%" }}
              size="large"
              placeholder="Hours"
              type="number"
            />
          </Form.Item>
        </div>
        <Modal.Footer>
          <Button onClick={props.hide}>Close</Button>
          <Button type="primary" htmlType="submit" loading={loading}>
            {props.purpose === "Edit" ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
export default AddLocationModal;

