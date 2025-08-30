import { Button, Col, DatePicker, Input, Modal, Row, Tabs, TimePicker } from "antd";
import React, { useState } from "react";
import type { TabsProps } from "antd";
import "./styles.scss";

// Tab content components for clarity
const OneWay = () => <div></div>;
const RoundTrip = () => <div>Content for Round-Trip</div>;
const Local = () => <div>Content for Local</div>;
const Airport = () => <div>Content for Airport</div>;

const PickupCollection = (props: any) => {
  const [activeTab, setActiveTab] = useState<string>("one-way");

  const onChange = (key: string) => {
    console.log("Selected Tab:", key);
    setActiveTab(key); // Update active tab state
  };

  const items: TabsProps["items"] = [
    {
      key: "one-way",
      label: "ONE WAY",
      children: <OneWay />,
    },
    {
      key: "round-trip",
      label: "ROUND TRIP",
      children: <RoundTrip />,
    },
    {
      key: "local",
      label: "LOCAL",
      children: <Local />,
    },
    {
      key: "airport",
      label: "AIRPORT",
      children: <Airport />,
    },
  ];

  return (
    <Modal
          open={props?.isModalOpen}
      onOk={props?.handleOk}
      onCancel={props?.handleCancel}
      width="80%"
      style={{ margin: 0, padding: 0 }}
      bodyStyle={{ padding: "20px" }}
      centered
    >
      <div className="tab-container">
        <Tabs defaultActiveKey="one-way" activeKey={activeTab} onChange={onChange} items={items} />
      </div>
      <div className="condition-render">
        {/* Additional rendering logic based on activeTab if needed */}
        {activeTab === "one-way" && <div>
            <div>
            <Row gutter={[16, 16]} style={{ border: 'none', borderBottom: '1px solid #d9d9d9', }}>
      <Col span={6}>
        <div>
          <h6>FROM</h6>
          <Input placeholder="Enter Pickup City" bordered={false} />
        </div>
      </Col>
      <Col span={6}>
        <div >
          <h6>TO</h6>
          <Input placeholder="Enter Drop City" bordered={false} />
        </div>
      </Col>
      <Col span={6}>
        <div >
          <h6>PICK UP</h6>
          <DatePicker style={{ width: '100%' }} bordered={false} />
        </div>
      </Col>
      <Col span={6}>
        <div >
          <h6>PICK UP AT</h6>
          <TimePicker style={{ width: '100%' }} bordered={false} />
        </div>
      </Col>
    </Row>
    <Row style={{ marginTop: 10 }}>
      <Col span={24} style={{ textAlign: 'center' }}>
        <Button style={{width:"200px",height:"40px"}} type="primary">EXPLORE CABS</Button>
      </Col>
    </Row>
  </div>
            
            
            
            </div>}
        {activeTab === "round-trip" && <div>Extra Round-Trip Details</div>}
        {activeTab === "local" && <div>Extra Local Details</div>}
        {activeTab === "airport" && <div>Extra Airport Details</div>}
      </div>
    </Modal>
  );
};

export default PickupCollection;
