import { Col, Row } from "react-bootstrap";
import { LiaCertificateSolid } from "react-icons/lia";
import { IoIosArrowDown } from "react-icons/io";
import { BsFuelPump, BsInfoCircle } from "react-icons/bs";
import { Button, Tabs } from "antd";
import type { TabsProps } from "antd";
import "./index.scss";
import { useState } from "react";
import { RiFileList3Line } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { PiCarProfileLight, PiFanFill, PiMoneyThin } from "react-icons/pi";
import { MdOutlineAirlineSeatReclineNormal } from "react-icons/md";
import { BiSolidBalloon } from "react-icons/bi";
import { IoCarOutline } from "react-icons/io5";
import { GiMoneyStack } from "react-icons/gi";

const BookingCard = (props: any) => {
  const [more, setMore] = useState<any>();
  const navigate = useNavigate();

  const handleNavigation = (item: any) => {
    navigate("/bookingThird", {
      state: {
        data: item,
        time: props.tripType == "rentals" ? props?.time : props?.timeOfPickup,
        date: props.tripType == "rentals" ? props?.date : props.pickUpDate,
        place: props?.place,
        hours: props?.hours,
        modes: props?.modes,
        tripType: props?.tripType,
        package: props?.package,
        returnDate: props?.returnDate,
      },
    });
  };

  const onChange = (key: string) => {
    console.log(key);
  };

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "Inclusion",
      children: (
        <div className="tab-content">
          <Row>
            <Col md={1} />
            <Col md={3}>
              <div className="feature-item">
                <BsFuelPump color="#6bb546" size={40} />
                <div>Base Fare for 260 km</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-item">
                <IoCarOutline color="#6bb546" size={50} />
                <div>Driver Allowance</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-item">
                <GiMoneyStack color="#6bb546" size={50} />
                <div>State Tax & Toll</div>
              </div>
            </Col>
            <Col md={1} />
          </Row>
        </div>
      ),
    },
    {
      key: "2",
      label: "Exclusion",
      children: (
        <div className="tab-content">
          <Row>
            <Col md={1} />
            <Col md={3}>
              <div className="feature-item">
                <PiMoneyThin color="#6bb546" size={45} />
                <div>Pay ₹16.5/km after 260 km</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-item">
                <PiCarProfileLight color="#6bb546" size={45} />
                <div>Multiple pickups/drops</div>
              </div>
            </Col>

            <Col md={1} />
          </Row>
        </div>
      ),
    },
    {
      key: "3",
      label: "Facilities",
      children: (
        <div className="tab-content">
          <Row>
            <Col md={1} />
            <Col md={3}>
              <div className="feature-item">
                <MdOutlineAirlineSeatReclineNormal color="#6bb546" size={50} />
                <div>6 seater</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-item">
                <BiSolidBalloon color="#6bb546" size={50} />  
                <div>2 bags</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-item">
                <PiFanFill color="#6bb546" size={50} />
                <div>AC</div>
              </div>
            </Col>
            <Col md={1} />
          </Row>
        </div>
      ),
    },
    {
      key: "4",
      label: "T&C",
      children: (
        <div className="tab-content">
          <ul className="terms-list">
            <li>
              Your Trip has a KM limit. If your usage exceeds this limit, you
              will be charged for the excess KM used.
            </li>
            <li>
              We promote cleaner fuel and thus your cab can be a CNG vehicle.
              The driver may need to fill CNG once or more during your trip.
              Please cooperate with the driver.
            </li>
            <li>
              The Airport Entry/Parking charge, if applicable is not included in
              the fare and will be charged extra.
            </li>
            <li>
              Your trip includes one pick up in Pick-up city and one drop to
              destination city. It does not include within city travel.
            </li>
            <li>
              If your Trip has Hill climbs, cab AC may be switched off during
              such climbs.
            </li>
          </ul>
        </div>
      ),
    },
  ]; 
  
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div className="footer-container">
        <div className="main-content">
          {props?.data?.map((item: any, index: number) => {
            return (
              <Row className="info-row p-3 mb-3 g-100" key={index}>
                <Col xs={12} md={4} className="d-flex align-items-center gap-5">
                  <img src={item?.carImage} className="car-image" alt="Car" />
                  <div className="car-info">
                    <div className="car-title">{item?.name}</div>
                    <div className="car-subtitle">
                      or equivalent <BsInfoCircle color="rgba(32,168,217,1)" />
                    </div>
                  </div>
                </Col>
                <Col
                  xs={12}
                  md={3}
                  className="d-flex justify-content-center align-items-center gap-10 bg-light"
                >
                  <div className="rating-info">
                    <LiaCertificateSolid color="#6bb546" size={50} />
                    <p className="rating-text">
                      Top Rated Cabs <br />& Chauffeurs
                    </p>
                  </div>
                  <div className="rating-info">
                    <RiFileList3Line color="#6bb546" size={40} />
                    <p className="rating-text">
                      Top Rated Cabs <br />& Chauffeurs
                    </p>
                  </div>
                </Col>
                <Col
                  xs={12}
                  md={3}
                  className="d-flex align-items-center justify-content-between pricecard"
                >
                  <div className="price-info">
                    <div className="price-original">
                      <span>₹</span>
                      {props.type == "rentals"
                        ? item?.rentalDetails[0]?.price
                        : props.tripType == "roundTrip"
                        ? item?.price * 2
                        : item?.price}
                    </div>
                    <div className="price-discount">Save 10%</div>
                  </div>
                  <div className="price-details">
                    <div className="price-km">
                      {" "}
                      {props?.type == "rentals"
                        ? props?.package?.kilometer
                        : props.tripType == "roundTrip"
                        ? item?.locatioDetails?.kilometer * 2
                        : item?.locatioDetails?.kilometer}
                      &nbsp;{props?.type == "rentals" ? null : "km"}{" "}
                    </div>
                    <div
                      className="price-more-details"
                      onClick={() => {
                        if (more === index) {
                          setMore(null);
                        } else {
                          setMore(index);
                        }
                      }}
                    >
                      Details <IoIosArrowDown color="#6bb546" />
                    </div>
                  </div>
                </Col>
                <Col
                  xs={12}
                  md={2}
                  className="d-flex align-items-center justify-content-center"
                >
                  <Button
                    size="large"
                    className="select-button"
                    onClick={() => handleNavigation(item)}
                  >
                    Book Now
                  </Button>
                </Col>
                {more === index && (
                  <Col md={12}>
                    <div className="tabs-container">
                      <Tabs
                        defaultActiveKey="1"
                        items={items}
                        onChange={onChange}
                      />
                    </div>
                  </Col>
                )}
              </Row>
            );
          })}
        </div>
      </div>
      <br />
      <br />
      <br />
    </div>
  );
};

export default BookingCard;
