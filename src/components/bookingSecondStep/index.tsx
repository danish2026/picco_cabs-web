import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import axios from "axios";
import API from "../../config/api";
import NavigationBar from "../navBar";
import NotFound from "../NotFound";
import BookingCard from "./bookingCard";
import "./index.scss";
import ModifyModal from "../../AdminPage/components/modals/modifyModal";
import { Button, Col, Row } from "antd";
import { RightOutlined } from "@ant-design/icons";
import { BsFillCalendar2DateFill } from "react-icons/bs";
import moment from "moment";

function BookingForm(props: any) {
  const [data, setData] = useState<any>([]);
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [Package, setPackage] = useState<any>({
    hrs: "8 Hrs",
    kilometer: "80 Km",
  });

  const {
    selectedRoute,
    timeOfPickup,
    tripType,
    modes,
    pickUpDate,
    returnDate,
    dropOffDate,
  } = location.state;

  const [route, setRoute] = useState(selectedRoute);

  console.log("selectedRoute =========last page");
  console.log(selectedRoute);
  console.log("selectedRoute =========last page");

  async function fetchTaxi() {
    try {
      const url = API.BASE_URL + API.GET_TAXI_CARS + selectedRoute?.id;
      const response = await axios.get(url);
      setData(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  useEffect(() => {
    fetchTaxi();
  }, [route, selectedRoute?.id]);

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const showModal = () => {
    setIsModalOpen(true);
  };
  

  return (
    <div>
      {data.length ? (
        <>
          <div style={{}}>
            <NavigationBar />
          </div>

          <div
            style={{
              backgroundColor: "rgb(107, 181, 70)",
              marginTop: "",
              marginBottom: "10px",
              color:"white"
            }}
          >
           <Row gutter={[16, 16]}>
  <Col xs={0} sm={0} md={3} lg={3}></Col>
  <Col xs={6} sm={6} md={10} lg={10}>
    <div style={{ marginTop: "20px" }}>
      home{" "}
      <span>
        <RightOutlined />
      </span>{" "}
      Select Car
    </div>
    <div style={{ fontSize: "15px", fontWeight: "400" }}>
      {selectedRoute?.place}
      <span>
        <RightOutlined />
      </span>{" "}
      {selectedRoute?.location} ({tripType})
    </div>
  </Col>
  <Col xs={6} sm={6} md={2} lg={2}>
    <div style={{ marginTop: "20px", marginBottom: "20px" }}>
      <div style={{ fontWeight: "400", fontSize: "15px" }}>Pick up</div>
      <div>{moment(pickUpDate).format("DD-MM-YYYY")}</div>
    </div>
  </Col>
  <Col xs={6} sm={6} md={3} lg={3}>
    <div
      style={{
        gap: "10px",
        marginTop: "20px",
        marginBottom: "20px",
        display: "flex",
      }}
    >
      <div>
        <BsFillCalendar2DateFill />
      </div>
      <div
        style={{
          width: "2px",
          height: "60px",
          backgroundColor: "white",
        }}
      ></div>
      <div>
        <div style={{ fontWeight: "400", fontSize: "15px" }}>Time</div>
        <div>{timeOfPickup}</div>
      </div>
    </div>
  </Col>
  <Col xs={6} sm={6} md={3} lg={6}>
    <div style={{ marginTop: "30px", marginBottom: "20px" }}>
      <Button
        style={{
          fontFamily: "monospace",
          border: "1px solid #8bc26b",
        }}
        onClick={showModal}
      >
        MODIFY
      </Button>     
    </div>
  </Col>
</Row>

          </div>
          {Package ? (
            <div className="mt-3">
              <br />
              <BookingCard
                data={data}
                timeOfPickup={timeOfPickup}
                tripType={tripType}
                modes={modes}
                pickUpDate={pickUpDate}
                returnDate={returnDate}
                dropOffDate={dropOffDate}
              />
            </div>
          ) : null}
        </>
      ) : (
        <NotFound />
      )}
      {isModalOpen ? (
        <ModifyModal
          show={isModalOpen}
          onHide={handleCancel}
          selectedRoute={selectedRoute}
          pickUpDate={pickUpDate}
          setRoute={setRoute}
          timeOfPickup={timeOfPickup}
          dropOffDate={dropOffDate}
        />
      ) : null}
    </div>
  );
}

export default BookingForm;
