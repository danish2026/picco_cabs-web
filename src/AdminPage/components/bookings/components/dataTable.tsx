import {
  Button,
  Card,
  Col,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Table,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import moment from "moment";
import { useEffect, useState } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import BookingDrawer from "../../drawer";
import DriverModal from "../../modals/driverModal";
import { CiEdit } from "react-icons/ci";
import { log } from "console";
import axios from "axios";
import API from "../../../../config/api";

function DataTable(props: any) {
  const [booking, setBooking] = useState({});
  const [toPlace, setToPlace] = useState<any>([]);
  const [data, setData] = useState<any["options"]>([]);
  const [selectedRoute, setSelectedRoute] = useState<any>(props?.selectedRoute);

  const [isDriverModal, setIsDriverModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>();
  const [isDrawerOpen, setIsDrawerOpen] = useState<any>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm] = Form.useForm();
  const [dataSource, setDataSource] = useState(props?.bookings || []);
  const [filteredOptions, setFilteredOptions] = useState([]);

  const handleEdit = (record: any) => {
    console.log(record, "record edit");

    setSelectedBooking(record);
    editForm.setFieldsValue(record); // Set form fields with the selected row data
    setIsEditModalOpen(true);
  };
  const handleSearch = (newValue: string) => {
    let filteredData = filteredOptions.filter((d: any) =>
      d.place.toLowerCase().includes(newValue.toLowerCase())
    );
    setFilteredOptions(filteredData);
  };

  const handleSave = async (Values: any) => {
    const updatedValues = {
      ...Values,
      dropOffLoc: String(Values.dropOffLoc), // Ensure dropOffLoc is a string
    };
  
    const id = selectedBooking.id;
    const response = await axios.put(
      API.BASE_URL + API.UPDATE_ALL_BOOKING + id,
      updatedValues
    );
    if (response) {
      message.success("succesed");
    } else {
      message.error("failed add");
    }
    editForm
      .validateFields()
      .then((values) => {
        // Update the data source with the edited values
        setDataSource((prev: typeof dataSource) =>
          prev.map((item: any) =>
            item.bookingId === selectedBooking.bookingId
              ? { ...item, ...values }
              : item
          )
        );
        setIsEditModalOpen(false); // Close the modal
      })
      .catch((info) => {
        console.log("Validate Failed:", info);
      });
  };

  const columns: ColumnsType<any> = [
    {
      title: "Booking ID",
      dataIndex: "bookingId",
      key: "bookingId",
      render: (text: any) => (
        <span>
          <b>{text}</b>
        </span>
      ),
    },
    {
      title: "Name",
      dataIndex: "userName",
      key: "userName",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Book Type",
      dataIndex: "bookType",
      key: "bookType",
      render: (text: any) => <span>{text.toUpperCase()}</span>,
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
      title: "Pickup Date",
      dataIndex: "pickUpDate",
      key: "pickUpDate",
      render: (text: any) => (
        <span>{moment(text).format("MMMM Do, YYYY")}</span>
      ),
    },
    {
      title: "Pickup Time",
      dataIndex: "pickUpTime",
      key: "pickUpTime",
      render: (text: any) => <span>{text}</span>,
    },
    {
      title: "Driver",
      dataIndex: "driver",
      key: "driver",
      render: (text, item) => (
        <>
          {text.length > 0 ? (
            item.driver
          ) : (
            <Button
              onClick={() => {
                setBooking(item);
                setIsDriverModal(true);
              }}
            >
              Assign Driver and Car
            </Button>
          )}
          {isDriverModal && (
            <DriverModal
              booking={booking}
              show={isDriverModal}
              onHide={() => {
                setIsDriverModal(false);
              }}
              onOk={() => {
                setIsDriverModal(false);
              }}
            />
          )}
        </>
      ),
    },

    {
      title: "Amount",
      dataIndex: "estimatedAmt",
      key: "estimatedAmt",
      render: (text) => <span>{text + 300}</span>,
    },
    {
      title: "Car",
      dataIndex: "PiccoCar",
      key: "PiccoCar",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Edit",
      dataIndex: "edit",
      key: "edit",
      render: (text, record) => {
        return (
          <CiEdit
            onClick={() => handleEdit(record)}
            size={25}
            style={{ cursor: "pointer" }}
          />
        );
      },
    },

    {
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: (text, record) => {
        return (
          <MdOutlineRemoveRedEye
            onClick={() => {
              setSelectedBooking(record);
              setIsDrawerOpen(true);
            }}
            size={25}
            style={{ cursor: "pointer" }}
          />
        );
      },
    },
  ];
  

  const filterUniqueNames = (arr: any, contiton: any) => {
    const uniqueNames: any = {};
    return arr.filter((item: any) => {
      if (!uniqueNames[item[contiton]]) {
        uniqueNames[item[contiton]] = true;
        return true;
      }
      return false;
    });
  };

  const handleFromChange = (newValue: any) => {
    let toPlaces = data.filter((item: any) => item.place === newValue);
    let toListing = filterUniqueNames(toPlaces, "location");
    setToPlace(toListing);
  };

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    console.log("=====fetchData=");
    try {
      const response = await axios.get(API.BASE_URL + API.GET_PICKUP_LOCATION);
      setData(response.data);
      let listingData = filterUniqueNames(response.data, "place");
      setFilteredOptions(listingData);
      console.log(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }
  const handleToSearch = (newValue: string) => {
    let filteredData = toPlace.filter((d: any) =>
      d.location.toLowerCase().includes(newValue.toLowerCase())
    );
    setToPlace(filteredData);
  };
  const handleToChange = (id: any) => {
    let route = data.find((item: any) => item.id === id);
    setSelectedRoute(route);
  };

  return (
    <>
      <Card>
        <Table
          scroll={{ x: true }}
          columns={columns}
          dataSource={props?.bookings}
          pagination={false}
          size="small"
        />
      </Card>

      <Modal
        title="Edit Booking"
        visible={isEditModalOpen}
        onCancel={() => setIsEditModalOpen(false)}
        onOk={handleSave}
        okText="Save"
        cancelText="Cancel"
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={(values) => {
            console.log("Form Values:", values);
            handleSave(values);
          }}
        >
          <Row style={{ gap: "20px", paddingLeft: "40px" }}>
            <Col>
              <Form.Item
                label="Name"
                name="userName"
                rules={[{ required: true, message: "Name is required" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col>
              <Form.Item
                label="Book Type"
                name="bookType"
                rules={[{ required: true, message: "Book Type is required" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={10}>
              <Form.Item
                label="Pickup Location"
                name="pickUpLoc"
                rules={[
                  { required: true, message: "Pickup Location is required" },
                ]}
              >
                <Select
                  className="CustomSelect"
                  showSearch
                  defaultActiveFirstOption={false}
                  placeholder={"Start Place"}
                  suffixIcon={null}
                  filterOption={false}
                  onSearch={handleSearch}
                  onChange={handleFromChange}
                  notFoundContent={null}
                  options={filteredOptions.map((d: any) => ({
                    value: d.place,
                    label: d.place,
                  }))}
                />
              </Form.Item>
            </Col>

            <Col span={10}>
              <Form.Item
                label="Drop"
                name="dropOffLoc"
                rules={[
                  { required: true, message: "Drop-off location is required" },
                ]}
              >
               <Select
                showSearch
                placeholder={"End Place"}
                defaultActiveFirstOption={false}
                suffixIcon={null}
                filterOption={false}
                onSearch={handleToSearch}
                onChange={handleToChange}
                notFoundContent={null}
                options={toPlace.map((item: any) => ({
                  value: item.location,
                  label: item?.location,
                }))}
              />
            </Form.Item>
            </Col>

            <Col>
              <Form.Item
                label="PickUp Time"
                name="pickUpTime"
                rules={[{ required: true, message: "Book Type is required" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col>
              <Form.Item
                label="Amount"
                name="estimatedAmt"
                rules={[{ required: true, message: "Book Type is required" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col>
              <Form.Item
                label="Driver"
                name="driver"
                rules={[{ required: true, message: "Book Type is required" }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col>
              <Form.Item
                label="Car"
                name="PiccoCar"
                rules={[{ required: true, message: "Book Type is required" }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <div
            style={{ display: "flex", justifyContent: "center", gap: "20px" }}
          >
            <Form.Item>
              <Button
                style={{ backgroundColor: "#6bb546", color: "white" }}
                htmlType="submit"
              >
                Add
              </Button>
            </Form.Item>
            <Button style={{ backgroundColor: "red", color: "white" }}>
              Cancel
            </Button>
          </div>
        </Form>
      </Modal>
      {isDrawerOpen && (
        <BookingDrawer
          drawer={true}
          bookingdetails={selectedBooking}
          onClose={() => setIsDrawerOpen(false)}
        />
      )}
    </>
  );
}

export default DataTable;
