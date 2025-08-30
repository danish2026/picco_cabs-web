import { useState } from "react";
import { Form, Input, Button, Modal } from "antd";
import "./index.scss";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import piccologo from "../../assets/images/logo.png";
import { Col, Container, Row } from "react-bootstrap";
import API from "../../config/api";
import NavigationBar from "../navBar";

const BookingThird = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  console.log("===location.state?.===", location.state);

  const onFinish = async (values: any) => {
    try {
      const requestBody = {
        userId: 1,
        bookType: location?.state?.modes,
        tripStatus: location?.state?.tripType,
        pickUpDate: location?.state?.date,
        dropOffDate: location?.state?.returnDate || location?.state?.date,
        pickUpLat: 37.7749,
        pickUpLng: -122.4194,
        pickUpLoc: location?.state?.tripType == 'rentals' ? location?.state?.place : location?.state?.data?.locatioDetails?.place,
        pickUpCity: "",
        pickUpAddress: values.PickupAddress,
        dropOffCity: "",
        dropOffAddress: values.DropAddress,
        dropOffLat: 37.7749,
        dropOffLng: -122.4194,
        dropOffLoc: location?.state?.data?.locatioDetails?.location || '',
        pickUpTime: location?.state?.time,
        hours: parseInt(location?.state?.hours) || 0,
        kms: location?.state?.tripType === "rentals"
          ? (location?.state?.package?.kilometer === "80 Km"
            ? 80
            : location?.state?.package?.kilometer === "40 Km"
              ? 40
              : 120)
          : location?.state?.tripType === "roundTrip"
            ? location?.state?.data?.locatioDetails?.kilometer * 2
            : Number(location?.state?.data?.locatioDetails?.kilometer),
        returnDate: location?.state?.returnDate || location?.state?.date,
        rentallPack: 0,
        car: "",
        bookingId: "",
        PiccoCar: location?.state?.data?.name,
        AirportStatus: "",
        carType: "",
        comments: values.Comments,
        userName: values.name,
        phoneNumber: values.Phone,
        email: values.email,
        driver: "",
        adminStatus: "roaming",
        status: "Trip Created",
        estimatedAmt: location?.state?.tripType === "rentals"
          ? parseInt(location?.state?.data?.rentalDetails[0]?.price)
          : location?.state?.tripType === "roundTrip"
            ? Number(location?.state?.data?.price * 2)
            : parseInt(location?.state?.data?.price),
      };
      const response: any = await fetch(API.BASE_URL + API.CREATE_BOOKING, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok === true) {
        setIsModalOpen(true);
        setTimeout(() => {
          setIsModalOpen(false);
          navigate("/");
        }, 2000);
      }
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };
  const pickUpDate = moment(location?.state?.date).format("MMMM D, YYYY");
  const pickUpTime = location?.state?.time;
  return (
    <>
      <NavigationBar />
      <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
        <Container>
          <div style={{ width: "100%", textAlign: "center" }}>
            <p className="contactBox-tex1">Let's Get a Safe Ride</p>
          </div>
          <Row className="g-0">
            <Col md={6}>
              <div className="contact-box3">
                <label className="formLabel">ITINERARY</label>
                <Input
                  size="large"
                  readOnly
                  value={
                    location?.state?.tripType == "rentals"
                      ? location?.state?.place
                      : `${location?.state?.data?.locatioDetails?.place} to ${location?.state?.data?.locatioDetails?.location}`
                  }
                />
                <br />
                <label className="formLabel">PICKUP DATE</label>
                <Input
                  size="large"
                  readOnly
                  value={`${pickUpDate} at ${pickUpTime}`}
                />
                <br />
                <label className="formLabel">CAR TYPE</label>
                <Input
                  size="large"
                  readOnly
                  value={location?.state?.data?.name}
                />
                <br />
                <label className="formLabel">
                  {/* {location?.state?.type == "rentals" ? "HOURS" : "KM"} */}
                  KM
                </label>
                <Input
                  size="large"
                  readOnly
                  value={
                    location?.state?.tripType == "rentals"
                      ? location?.state?.package?.kilometer
                      : location?.state?.tripType == "roundTrip" ? location?.state?.data?.locatioDetails?.kilometer * 2 : location?.state?.data?.locatioDetails?.kilometer
                  }
                />
                <br />
                <label className="formLabel">TOTAL FARE</label>
                <Input
                  size="large"
                  readOnly
                  value={
                    location?.state?.tripType == "rentals"
                      ? location?.state?.data?.rentalDetails[0]?.price
                      : location?.state?.tripType == "roundTrip" ? location?.state?.data?.price * 2 : location?.state?.data?.price
                  }
                />
                <br />
              </div>
            </Col>
            <Col md={6}>
              <div className="contact-box3">
                <Form onFinish={onFinish}>
                  <Form.Item
                    name="name"
                    rules={[
                      { required: true, message: "Please Enter The Name" },
                    ]}
                  >
                    <Input size="large" placeholder="Name"></Input>
                  </Form.Item>
                  <Form.Item
                    name="email"
                    rules={[
                      { required: true, message: "Please Enter The Email" },
                    ]}
                  >
                    <Input size="large" placeholder="Email" />
                  </Form.Item>
                  <Form.Item
                    name="Phone"
                    rules={[
                      { required: true, message: "Please Enter The Phone" },
                    ]}
                  >
                    <Input size="large" placeholder="Phone"></Input>
                  </Form.Item>
                  <Form.Item
                    name="PickupAddress"
                    rules={[
                      {
                        required: true,
                        message: "Please Enter The Pickup Address",
                      },
                    ]}
                  >
                    <Input size="large" placeholder="PICKUP ADDRESS"></Input>
                  </Form.Item>
                  <Form.Item
                    name="DropAddress"
                    rules={[
                      {
                        required: true,
                        message: "Please Enter The Drop Address",
                      },
                    ]}
                  >
                    <Input size="large" placeholder="DROP ADDRESS"></Input>
                  </Form.Item>
                  <Form.Item
                    name="Comments"
                    rules={[
                      { required: true, message: "Please Enter a Message" },
                    ]}
                  >
                    <Input.TextArea
                      style={{ width: "100%" }}
                      rows={3}
                      placeholder="MESSAGE"
                    ></Input.TextArea>
                  </Form.Item>
                  <Button
                    htmlType="submit"
                    type="primary"
                    className="contactBox-btn"
                  >
                    <h5>Book Now</h5>
                  </Button>
                </Form>
              </div>
            </Col>
            {isModalOpen ? (
              <Modal
                title="Basic Modal"
                open={isModalOpen}
                onOk={handleOk}
                closable={false}
                width={300}
              >
                <div
                  style={{
                    width: "100%",
                    height: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    paddingBottom: "20px",
                  }}
                >
                  <img
                    src={piccologo}
                    style={{ width: "50%", height: "200px" }}
                  />
                  <h6>Booking Successfully.</h6>
                </div>
              </Modal>
            ) : null}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default BookingThird;
