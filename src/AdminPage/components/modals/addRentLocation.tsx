import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import axios from "axios";
import { Spin } from "antd";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import API from "../../../config/api";
import { Form, Input, Button } from "antd";

function AddRentLocationModal(props: any) {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    const newData = {
      location: values.location,
    };

    try {
        await axios.post(API.BASE_URL + API.RENT_LOCATION, newData);
      props.onSuccess();
      props.hide();
    } catch (error) {
      console.error("Error:", error);
    }
  };
  console.log("locationId:", props.locationId);

  return (
    <Modal show={props.show} onHide={props.hide} centered>
      <Form onFinish={onFinish}>
        <Modal.Header closeButton>
          <Modal.Title>Add Location</Modal.Title>
        </Modal.Header>
        <div style={{ width: "100%", padding: 10 }}>
          
          <Form.Item
            name="location"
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
              placeholder="Rent Location"
            ></Input>
          </Form.Item>
        </div>
        <Modal.Footer>
          <Button onClick={props.hide}>Close</Button>
          <Button type="primary" htmlType="submit">
            {loading && (
              <Spin
                indicator={
                  <Loading3QuartersOutlined
                    style={{
                      fontSize: 12,
                      color: "black",
                      marginRight: 4,
                    }}
                    spin
                  />
                }
              />
            )}
            {props.purpose === "Edit" ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default AddRentLocationModal;
