import { Button, Form, Input, message, Pagination } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import API from "../../../config/api";
import BookingDrawer from "../drawer";
import AddBookingModal from "../modals/addBooking";
import DriverModal from "../modals/driverModal";
import DataTable from "./components/dataTable";
import "./index.scss";

const Bookings = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<any>([]);
  const [cars, setCars] = useState<any>([]);
  const [selectedBooking, setSelectedBooking] = useState<any>(false);
  const [selectedBookings, setSelectedBookings] = useState<any>({});
  const [modalPurpose, setModalPurpose] = useState<any>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDriverModal, setIsDriverModal] = useState(false);
  const [booking, setBooking] = useState({});
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [meta, setMeta] = useState<any>({});
  const [comingData, setComingData] = useState([]);

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  useEffect(() => {
    getAllBookings(page, take);
    fetchData();
    fetchCars();
  }, []);

  const getAllBookings = async (p: any, t: any) => {
    setIsLoading(true);
    let url =
      API.BASE_URL + API.GET_ALL_BOOKINGS + `?order=DESC&page=${p}&take=${t}`;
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
        setIsLoading(false);
        setComingData(data.data);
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
  };

  async function fetchData() {
    try {
      const response = await axios.get(API.BASE_URL + API.GET_DRIVER_LOCATION);
      setData(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }
  async function fetchCars() {
    try {
      const response = await axios.get(API.BASE_URL + API.GET_CARS_DETAILS);
      setCars(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const handleFilter = async (values: any) => {
    setComingData([]);
    if (!(values.bookingID || values.fromLocation || values.toLocation)) {
      message.warning("Please provide at least one filter criteria.");
      return;
    }
    setLoading(true);
    try {
      const { bookingID, fromLocation, toLocation } = values;
      const url = `${API.BASE_URL}${API.PRODUCT_FILTER}?bookingId=${
        bookingID ?? ""
      }&pickUpLoc=${fromLocation ?? ""}&dropOffLoc=${toLocation ?? ""}`;
      const response: any = await axios.get(url);

      if (response.data.length === 0) {
        message.info("No bookings found for the provided criteria.");
      } else {
        setComingData(response.data);
      }
    } catch (err) {
      console.error("Error fetching data: ", err);
    } finally {
      setLoading(false);
    }
  };
  async function deleteData(id: any) {
    try {
      const response = await axios.delete(
        API.BASE_URL + API.DELETE_ALL_BOOKING + id
      );
      setData((prevData: any) =>
        prevData.filter((item: any) => item.id !== id)
      );
      console.log("Delete Response:", response);
      window.location.reload();
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const showModal = () => {
    setIsModalOpen(true);
    setSelectedBookings({});
    setModalPurpose("Create");
    setIsModalOpen(true);
  };

  const pagination = (page: any, take: any) => {
    window.scrollTo(0, 0);
    setPage(page);
    setTake(take);
    getAllBookings(page, take);
  };

  return (
    <div style={{ backgroundColor: "#fff" }}>
      <div
        style={{
          width: "100%",
          height: "70px",
          display: "flex",
          padding: "10px",
        }}
      >
        <div className="header-btns-inpt">
          <Form
            onFinish={handleFilter}
            layout="inline"
            style={{ paddingLeft: "10px", marginTop: "20px" }}
          >
            <Form.Item style={{ fontWeight: "600" }} name="bookingID">
              <Input placeholder="BOOKING ID" allowClear size="large" />
            </Form.Item>
            <Form.Item style={{ fontWeight: "600" }} name="fromLocation">
              <Input placeholder="FROM" allowClear size="large" />
            </Form.Item>
            <Form.Item style={{ fontWeight: "600" }} name="toLocation">
              <Input placeholder="TO" allowClear size="large" />
            </Form.Item>
            <Form.Item>
              <div
                style={{
                  height: "86px",
                  display: "flex",
                  alignItems: "center",
                }}
              ></div>
            </Form.Item>
            <Button size="large" type="primary" htmlType="submit">
              Search
            </Button>
          </Form>
        </div>
        <div className="adbkng-div">
          <Button type="primary" size="large" onClick={() => showModal()}>
            <p color="#6BB546">Add Booking</p>
          </Button>
        </div>
      </div>
      <div className="p-3">
        <DataTable bookings={comingData} />
      </div>
      <div className="pagination">
        <Pagination
          defaultCurrent={meta.page}
          total={meta.itemCount}
          pageSize={meta.take ? meta.take : 0}
          onChange={(page, take) => pagination(page, take)}
          pageSizeOptions={[10, 20, 50]}
        />
      </div>

      <AddBookingModal
        show={isModalOpen}
        hide={handleCancel}
        purpose={modalPurpose}
        locationId={selectedBookings}
        onSuccess={() => {
          handleCancel();
          getAllBookings(page, take);
        }}
      />
    </div>
  );
};

export default Bookings;
