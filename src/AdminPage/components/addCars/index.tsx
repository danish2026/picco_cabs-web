import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons/faTrash";
import { FaEdit, FaPlus } from "react-icons/fa";
import axios from "axios";
import AddLocationModal from "../modals/addNewLocation";
import "font-awesome/css/font-awesome.min.css";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import { Spin, Popconfirm, Tag, Pagination } from "antd";
import API from "../../../config/api";
import AddRentLocationModal from "../modals/addRentLocation";
import AddCarsLocationModal from "../modals/addCarsLocation";
import EditCarsModal from "../modals/editCarsModal";
import DataTable from "./components/dataTable";

const AddCars = () => {
  const [data, setData] = useState<any>([]);
    const [modalShow, setModalShow] = useState<any>(false);
  const [modalPurpose, setModalPurpose] = useState<any>("");
  const [selectedLocation, setSelectedLocation] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState<any>();
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [meta, setMeta] = useState<any>({});

  useEffect(() => {
    fetchData(page,take);
  }, []);

  async function fetchData(p:any, t:any) {
    setIsLoading(true);

    try {
      const response = await axios.get(API.BASE_URL + API.GET_CARS_LOCATION + `?order=DESC&page=${p}&take=${t}`);

      setData(response?.data?.data);
      setMeta(response?.data?.meta)
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Error:", error);
    }
  }
  async function deleteData(id: any) {
    try {
      const response = await axios.delete(
        API.BASE_URL + API.DELETE_ROUTE_CARS + id
      );

      setData((prevData: any) =>
        prevData.filter((item: any) => item.id !== id)
      );
      console.log("Delete Response:", response);
    } catch (error) {

      console.error("Error:", error);
    }
  }

  const handleCreate = () => {
    setSelectedLocation({});
    setModalPurpose("Create");
    setModalShow(true);
  };

  const handleOpen = (value:any) => {
    setModalPurpose("UPDATE");
    setOpen(true);
    setItem(value)
  };

  const handleModalClose = () => {
    setModalShow(false);
    setSelectedLocation({});
  };

  const handleUpdateClose = () => {
    setOpen(false);
  };

  const handleModalSuccess = () => {
    fetchData(page, take);
    setModalShow(false);
    setSelectedLocation({});
  };
  const handleUpdateSuccess = () => {
    fetchData(page, take);
    setOpen(false);
    setSelectedLocation({});
  };

  const pagination = (page: any, take: any) => {
    window.scrollTo(0, 0);
    setPage(page);
    setTake(take);
    fetchData(page, take);
  };

  return (
    <div className="table-responsive w-100" style={{ height: "100%" }}>
      <div className="d-flex justify-content-between">
        <h2 className="py-3 ps-2">Route Cars</h2>
        <button
          style={{ border: "1px solid green", color: "green" }}
          className="btn btn-picco align-self-center me-3 text-light"
          onClick={() => handleCreate()}
        >
          <FaPlus className="text-light" />
          <b style={{ color: "green" }}>Add Cars</b>
        </button>
      </div>
      <DataTable data={data} handleOpen={(item:any)=> handleOpen(item)} deleteData={(id:any)=> deleteData(id)}/>
      <AddCarsLocationModal
        show={modalShow}
        hide={handleModalClose}
        purpose={modalPurpose}
        from={selectedLocation.place}
        locationId={selectedLocation}
        to={selectedLocation.location}
        price={selectedLocation.rate}
        onSuccess={handleModalSuccess}
      />
      <EditCarsModal
        show={open}
        hide={handleUpdateClose}
        purpose={modalPurpose}
        onSuccess={handleUpdateSuccess}
        item={item}
        id={item?.id}
      />
    </div>
  );
};

export default AddCars;
