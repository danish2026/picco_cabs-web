import React, { useState, useEffect } from "react";
import { FaPlus } from "react-icons/fa";
import axios from "axios";
import { Spin } from "antd";
import API from "../../../config/api";
import AddRentLocationModal from "../modals/addRentLocation";
import DataTable from "./components/dataTable";

const RentLocationsTable = () => {
  const [data, setData] = useState<any[]>([]);
  const [modalShow, setModalShow] = useState(false);
  const [modalPurpose, setModalPurpose] = useState<"Create" | "Edit">("Create");
  const [selectedLocation, setSelectedLocation] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(API.BASE_URL + API.GET_RENT_LOCATIONS);
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleCreate = () => {
    setSelectedLocation({});
    setModalPurpose("Create");
    setModalShow(true);
  };
  const handleEdit = (location: any) => {
    setSelectedLocation(location);
    setModalPurpose("Edit");
    setModalShow(true);
  };
  const handleModalClose = () => {
    setModalShow(false);
    setSelectedLocation({});
  };
  const handleModalSuccess = async (formData: any) => {
    if (modalPurpose === "Create") {
      const newLocation = { ...formData, id: Date.now() }; 
      setData((prevData) => [...prevData, newLocation]);
      try {
        const response = await axios.post(API.BASE_URL + API.RENT_LOCATION, formData);
        const savedLocation = { ...formData, id: response.data.id };
        setData((prevData) =>
          prevData.map((item) => (item.id === newLocation.id ? savedLocation : item))
        );
      } catch (error) {
        console.error("Error adding location:", error);
      }
    } else if (modalPurpose === "Edit") {
      setData((prevData) =>
        prevData.map((item) =>
          item.id === selectedLocation.id ? { ...item, ...formData } : item
        )
      );
      try {
        await axios.patch(`${API.BASE_URL + API.RENT_LOCATION}/${selectedLocation.id}`, formData);
      } catch (error) {
        console.error("Error editing location:", error);
      }
    }
    handleModalClose();
  };
  const deleteData = async (id: number) => {
    try {
      await axios.delete(`${API.BASE_URL + API.RENT_LOCATION}/${id}`);
      setData((prevData) => prevData.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error deleting data:", error);
    }
  };
  return (
    <div className="table-responsive w-100" style={{ height: "100%" }}>
      <div className="d-flex justify-content-between">
        <h2 className="py-3 ps-2">Rent Locations</h2>
        <button
          style={{ border: "1px solid green", color: "green" }}
          className="btn btn-picco align-self-center me-3"
          onClick={handleCreate}
        >
          <FaPlus className="text-light" />
          <b style={{ color: "green" }}>Add Location</b>
        </button>
      </div>

      {isLoading ? (
        <Spin />
      ) : (
        <DataTable
          data={data}
          deleteData={deleteData}
          editData={handleEdit}
          reloadList = {fetchData}
        />
      )}
      <AddRentLocationModal
        show={modalShow}
        hide={handleModalClose}
        purpose={modalPurpose}
        location={selectedLocation}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};
export default RentLocationsTable;
