import React, { useEffect, useState } from "react";
import { Form, Spin, message, Select, Input, Button, Pagination } from "antd";
import { FaSync } from "react-icons/fa";
import API from "../../../config/api";
import "./index.scss";
import axios from "axios";
import moment from "moment";
import { FaEdit, FaPlus } from "react-icons/fa";
import AddBookingModal from "../modals/addBooking";
import BookingDrawer from "../drawer";
import { AiOutlineEye } from "react-icons/ai";
import DriverModal from "../modals/driverModal";
import { LoadingOutlined } from "@ant-design/icons";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import { Popconfirm } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons/faTrash";
import { NULL } from "sass";
import { LuStretchHorizontal } from "react-icons/lu";
import DataTable from "./components/dataTable";

const BookingsBackup = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<any>([]);
  const [cars, setCars] = useState<any>([]);
  const [fromLocation, setFromLocation] = useState("");
  const [bookingID, setbookingid] = useState("");
  const [pickupLOC, setpickupLOC] = useState("");
  const [dropeofLOC, setdropeofLOC] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<any>(false);
  const [selectedBookings, setSelectedBookings] = useState<any>({});
  const [modalPurpose, setModalPurpose] = useState<any>("");
  const [modalShown, setModalShown] = useState<any>(false);
  const [booking, setBooking] = useState({});
  const [isDriverModal, setIsDriverModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [meta, setMeta] = useState<any>({});
  const [comingData, setComingData] = useState([]);
  console.log("===coming----", comingData);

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

  const handleCreateBooking = () => {
    setSelectedBookings({});
    setModalPurpose("Create");
    setModalShown(true);
  };
  const pagination = (page: any, take: any) => {
    window.scrollTo(0, 0);
    setPage(page);
    setTake(take);
    getAllBookings(page, take);
  };

  return (
    <div className="table-responsive">
      <div
        style={{
          width: "100%",
          height: "70px",
          display: "flex",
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
          <Button
            type="primary"
            size="large"
            onClick={() => handleCreateBooking()}
          >
            <p color="#6BB546">Add Booking</p>
          </Button>
        </div>
      </div>
      {/* {isLoading ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Spin
            indicator={
              <Loading3QuartersOutlined
                style={{
                  fontSize: 20,
                  color: "rgb(107, 181, 70)",
                  marginRight: 4,
                }}
                spin
              />
            }
          />{" "}
        </div>
      ) : (
        <table className="table table-striped align-self-start table-hover">
          <thead>
            <tr>
              <th scope="col">Booking ID</th>
              <th scope="col">Book Type</th>
              <th scope="col">One Way/RoundTrip</th>
              <th scope="col">Pickup</th>
              <th scope="col">Pickup Date</th>
              <th scope="col">Pickup Time</th>
              <th scope="col">Drop</th>
              <th scope="Col">Driver</th>
              <th scope="col">Hrs</th>
              <th scope="col">Kms</th>
              <th scope="col">Est. Amount</th>

              <th scope="col">Car Type</th>

              <th scope="col">Pickup Address</th>
              <th scope="col">Drop Address</th>

              <th scope="col">View booking</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {comingData?.map((item: any, index: number) => {
              return (
                // <tr key={item.id}>
                //   <th scope="row">{item.bookingId}</th>
                //   <td>{item.bookType}</td>
                //   {item.bookType == "rentals" ? (
                //     <>
                //       <td>{item.tripStatus == null}</td>
                //       <td>{item.pickUpLoc}</td>
                //       <td>{moment(item.pickUpDate).format("MMMM Do, YYYY")}</td>
                //       <td>{item.pickUpTime}</td>
                //       <td>{item.dropOffLoc}</td>
                //       <td>
                //         {item.driver.length > 0 ? (
                //           item.driver
                //         ) : (
                //           <Button
                //             onClick={() => {
                //               setBooking(item);
                //               setIsDriverModal(true);
                //             }}
                //           >
                //             Assign Driver and Car
                //           </Button>
                //         )}
                //         {isDriverModal ? (
                //           <DriverModal
                //             booking={booking}
                //             show={isDriverModal}
                //             onHide={() => {
                //               setIsDriverModal(false);
                //             }}
                //             onOk={() => {
                //               setIsDriverModal(false);
                //             }}
                //           />
                //         ) : null}
                //       </td>

                //       <td>{item.hours}</td>
                //       <td>{item.kms}</td>
                //       <td>{item.estimatedAmt}</td>

                //       <td>{item.PiccoCar}</td>
                //       <td>{item.comments}</td>
                //       <td>{item.pickUpAddress}</td>
                //       <td>{item.dropOffAddress}</td>

                //       <td>
                //         <AiOutlineEye
                //           size={30}
                          // onClick={() => setSelectedBooking(item)}
                //         />
                //       </td>
                //     </>
                //   ) : (
                //     <>
                //       <td>
                //         {item.bookType === "airports"
                //           ? item.AirportStatus
                //           : item.tripStatus}
                //       </td>
                //       <td>{item.pickUpLoc}</td>
                //       <td>{moment(item.pickUpDate).format("MMMM Do, YYYY")}</td>
                //       <td>{item.pickUpTime}</td>
                //       <td>{item.dropOffLoc}</td>
                //       <td>
                //         {item.driver.length > 0 ? (
                //           item.driver
                //         ) : (
                //           <Button
                            // onClick={() => {
                              // setBooking(item);
                              // setIsDriverModal(true);
                            // }}
                //           >
                //             Assign Driver and Car
                //           </Button>
                //         )}
                        // {isDriverModal ? (
                        //   <DriverModal
                        //     booking={booking}
                        //     show={isDriverModal}
                        //     onHide={() => {
                        //       setIsDriverModal(false);
                        //     }}
                        //     onOk={() => {
                        //       setIsDriverModal(false);
                        //     }}
                        //   />
                        // ) : null}
                //       </td>

                //       <td>{item.hours}</td>
                //       <td>{item.kms}</td>
                //       <td>
                //         {item.estimatedAmt ? item.estimatedAmt + 300 : null}
                //       </td>
                //       <td>{item.PiccoCar}</td>
                //       <td>{item.pickUpAddress}</td>
                //       <td>{item.dropOffAddress}</td>
                //       <td>{item.userName}</td>

                //       <td>{moment(item.createdAt).format("YYYY-MM-DD")}</td>
                //       <td>
                //         <AiOutlineEye
                //           size={25}
                          // onClick={() => setSelectedBooking(item)}
                //         />
                //       </td>
                //       <td>
                //         <Popconfirm
                //           placement="left"
                //           title={"are you sure Delete ?"}
                //           description={
                //             "You will not be able to retreive this data."
                //           }
                //           onConfirm={() => deleteData(item.id)}
                //           okText="Yes"
                //           cancelText="No"
                //         >
                //           <Button danger>
                //             <FontAwesomeIcon icon={faTrash} />
                //           </Button>
                //         </Popconfirm>
                //       </td>
                //     </>
                //   )}
                // </tr>
              );
            })}
          </tbody>
        </table>
      )} */}
      <DataTable bookings={comingData} />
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
        show={modalShown}
        // hide={handleModalClose}
        purpose={modalPurpose}
        locationId={selectedBookings}
        // onSuccess={handleModalSuccess}
      />
      {selectedBooking && (
        <BookingDrawer
          drawer={true}
          bookingdetails={selectedBooking}
          onClose={() => setSelectedBooking(null)}
        />
      )}
    </div>
  );
};

export default BookingsBackup;
