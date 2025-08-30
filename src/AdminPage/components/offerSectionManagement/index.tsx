import AddNewOffersModal from "../modals/addNewOffer";
import { message, Pagination, Popconfirm, Spin } from "antd";
import { useState, useEffect } from "react";
import API from "../../../config/api";
import axios from "axios";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons/faTrash";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DataTable from "./components/dataTable";
import { FaPlus } from "react-icons/fa6";

const OfferSectionManagement = () => {
  const [toggleModal, setToggleModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<any>([]);
   const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [meta, setMeta] = useState<any>({});
  const [data, setData] = useState<
    Array<{ DriverName: string; phoneNumber: string }>
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const modalToggler = () => {
    setToggleModal(!toggleModal);
  };

  const closeModal = () => {
    setToggleModal(false);
  };

  useEffect(() => {
    fetchData(page,take);
  }, []);

  const fetchData = async(p:any, t:any) => {
    setIsLoading(true);
    let url =
      API.BASE_URL + API.GET_OFFERS + `?order=DESC&page=${p}&take=${t}`;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };

    try {
      const response = await fetch(url, options);
      if (response.status === 200) {
        const data = await response.json();
        console.log(data)
        setData(data.data)
        setIsLoading(false);
        setMeta(data.meta);
        message.success("Success");
      } else {
        setIsLoading(false);
        message.success("Success");
      }
    } catch (error) {
      setIsLoading(false);
      message.error("Something went wrong !");
    }
  }
  async function deleteData(id: any) {
    try {
      const response = await axios.delete(
        API.BASE_URL + API.DELETE_OFFERS + id
      );
      setData((prevData: any) =>
        prevData.filter((item: any) => item.id !== id)
      );
    } catch (error) {
    }
  }

  const pagination = (page: any, take: any) => {
    window.scrollTo(0, 0);
    setPage(page);
    setTake(take);
    fetchData(page, take);
  };

  return (
    <>
      <div className="table-responsive w-100">
      <div className="d-flex justify-content-between">
        <h2 className="py-3 ps-2">Offers</h2>
        <button
          style={{ border: "1px solid green", color: "green" }}
          className="btn btn-picco align-self-center me-3 text-light"
          onClick={() => modalToggler()}
        >
          <FaPlus className="text-light" />
          <b style={{ color: "green" }}>Add New</b>
        </button>
      </div>
        <DataTable  data={data} deleteData={(id:any)=> deleteData(id)}/>
            <Pagination
          defaultCurrent={meta.page}
          total={meta.itemCount}
          pageSize={meta.take ? meta.take : 0}
          onChange={(page, take) => pagination(page, take)}
          pageSizeOptions={[10, 20, 50]}
        />
      </div>
      <AddNewOffersModal status={toggleModal} onClose={closeModal} />
    </>
  );
};

export default OfferSectionManagement;
