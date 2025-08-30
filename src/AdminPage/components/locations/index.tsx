import { useState, useEffect } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faTrash } from "@fortawesome/free-solid-svg-icons/faTrash";
import { FaPlus } from "react-icons/fa";
import axios from "axios";
// import { Modal, Button, Form } from "react-bootstrap";
import AddLocationModal from "../modals/addNewLocation";
import "font-awesome/css/font-awesome.min.css";
// import { Loading3QuartersOutlined } from "@ant-design/icons";
// import { Spin, Popconfirm } from "antd";
import API from "../../../config/api";
import DataTable from "./components/dataTable";

const LocationsTable = () => {
  const [selected, setSelected] = useState<any>({});
  const [data, setData] = useState<any>([]);
  const [modalShow, setModalShow] = useState<any>(false);
  const [modalPurpose, setModalPurpose] = useState<any>("");
  const [selectedLocation, setSelectedLocation] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setIsLoading(true);

    try {
      const response = await axios.get(API.BASE_URL + API.GET_PICKUP_LOCATION);
      setData(response.data);
      setIsLoading(false);

      console.log("data vannoda", response.data);
    } catch (error) {
      setIsLoading(false);

      console.error("Error:", error);
    }
  }

  async function deleteData(id: any) {
    try {
      const response = await axios.delete(
        API.BASE_URL + API.DELETE_PICKUP_LOCATION + id
      );

      setData((prevData: any) =>
        prevData.filter((item: any) => item.id !== id)
      );
      console.log("Delete Response:", response);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const handleEdit = (location: any) => {
    setSelectedLocation(location);
    console.log(location);
    setModalPurpose("Edit");
    setModalShow(true);
    console.log(location.id);
  };

  const handleCreate = () => {
    setSelectedLocation({});
    setModalPurpose("Create");
    setModalShow(true);
  };

  const handleModalClose = () => {
    setModalShow(false);
    setSelectedLocation({});
  };

  const handleModalSuccess = () => {
    fetchData();
    setModalShow(false);
    setSelectedLocation({});
  };

  return (
    <div className="table-responsive w-100" style={{ height: "100%" }}>
      <div className="d-flex justify-content-between">
        <h2 className="py-3 ps-2">Locations</h2>
        <button
          style={{ border: "1px solid green", color: "green" }}
          className="btn btn-picco align-self-center me-3 text-light"
          onClick={() => handleCreate()}
        >
          <FaPlus className="text-light" />
          <b style={{ color: "green" }}>Add Locations</b>
        </button>
      </div>
      <DataTable
        handleEdit={(item: any) => handleEdit(item)}
        deleteData={(id: any) => deleteData(id)}
        data={data}
      />
      <AddLocationModal
        show={modalShow}
        hide={handleModalClose}
        purpose={modalPurpose}
        from={selectedLocation.place}
        locationId={selectedLocation}
        to={selectedLocation.location}
        price={selectedLocation.rate}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};

export default LocationsTable;
