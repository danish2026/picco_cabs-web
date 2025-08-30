import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons/faTrash";
import { FaEdit, FaPlus } from "react-icons/fa";
import { FaSync } from "react-icons/fa";
import axios from "axios";
import { Form, Select, Input, Button, Spin, Popconfirm } from "antd";
import "font-awesome/css/font-awesome.min.css";
import AddDriverModal from "../modals/addNewDriver";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import API from "../../../config/api";
import DataTable from "./components/dataTable";

const DriversTable = () => {
  const [data, setData] = useState<
    Array<{ DriverName: string; phoneNumber: string }>
  >([]);
  const [selectedStatus, setSelectedStatus] = useState<any>([]);
  const [modalShow, setModalShow] = useState<any>(false);
  const [modalPurpose, setModalPurpose] = useState<any>("");
  const [selectedCar, setSelectedCar] = useState<any>({});
  const [DriverName, setdrivername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_DRIVER_LOCATION
      );
      setIsLoading(false);

      setSelectedStatus(response.data);
      setData(response.data);

    } catch (error) {
      setIsLoading(false);

      console.error("Error:", error);
    }
  }

  async function deleteData(id: any) {
    try {
      const response = await axios.delete(
        API.BASE_URL + API.DELETE_DRIVER + id
      );
      setData((prevData: any) =>
        prevData.filter((item: any) => item.id !== id)
      );
      console.log("Delete Response:", response);
    } catch (error) {
      console.error("Error:", error);
    }
  }
  const change = () => {
    fetchData();
  };
  const handleEdit = (location: any) => {
    setSelectedCar(location.id);
    setModalPurpose("Edit");
    setModalShow(true);
    console.log(location.id);
  };

  const handleCreate = () => {
    setSelectedCar({});
    setModalPurpose("Create");
    setModalShow(true);
  };

  const handleModalClose = () => {
    setModalShow(false);
    setSelectedCar({});
  };

  const handleModalSuccess = () => {
    fetchData();
    setModalShow(false);
    setSelectedCar({});
  };

  const handleSelect = async (value: any, index: number) => {
    const reqbody:any = {
      status: value
    } 
    if (value) {
      try {
        const response = await axios.put(
          API.BASE_URL + API.UPDATE_DRIVER,
          +
          index +
            "",
          reqbody
        );
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };
  const Filter = (values: any) => {
    const filteredData = data.filter((item: any) => {
      const driverNameMatch = item?.DriverName?.toLowerCase()?.includes(
        values.names?.toLowerCase()
      );
      const phoneNumberMatch = item?.phoneNumber === values?.number;
      return (
        (driverNameMatch || !values.names) &&
        (phoneNumberMatch || !values.number)
      );
    });
    setPhoneNumber(phoneNumber);
    setdrivername(DriverName);
    setData(filteredData);
  };
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="table-responsive w-100" style={{ height: "100%" }}>
      <div className="d-flex justify-content-between">
        <h2 className="py-3 ps-2">Drivers</h2>
        <button
          style={{ border: "1px solid green", color: "green" }}
          className="btn btn-picco align-self-center me-3 text-light"
          onClick={() => handleCreate()}
        >
          <FaPlus className="text-light" />
          <b style={{ color: "green" }}>Add Driver</b>
        </button>
      </div>
      <Form
        layout="inline"
        onFinish={Filter}
        style={{ paddingLeft: "10px", marginTop: "10px" }}
      >
        <Form.Item style={{ fontWeight: "600" }} label="DiverName" name="names">
          <Input placeholder="DiverName" onChange={change} />
        </Form.Item>
        <Form.Item
          style={{ fontWeight: "600" }}
          label="PhoneNumber"
          name="number"
        >
          <Input placeholder="PhoneNumber" onChange={change} />
        </Form.Item>
        <Form.Item>
          <Button
            htmlType="submit"
            style={{
              backgroundColor: "rgb(104, 175, 68)",
              width: "100%",
              color: "white",
              fontSize: "13px",
              fontWeight: "500",
            }}
          >
            Filter
          </Button>
        </Form.Item>
        <span style={{ marginLeft: "10px", cursor: "pointer" }}>
          <FaSync onClick={handleRefresh} />
        </span>
      </Form>
      <br />
            <DataTable data={data} deleteData={(id:any)=> deleteData(id)} handleSelect={(value:any, item:any)=> handleSelect(value,item)}/>
      <AddDriverModal
        show={modalShow}
        hide={handleModalClose}
        purpose={modalPurpose}
        carType={selectedCar.CarType}
        locationId={selectedCar}
        to={selectedCar.CarNumber}
        price={selectedCar.DriverName}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};

export default DriversTable;
