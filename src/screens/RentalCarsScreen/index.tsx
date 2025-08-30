import { useEffect, useState } from "react";
import {
  MdAirlineSeatReclineNormal,
  MdOutlineAirlineSeatReclineNormal,
} from "react-icons/md";
import { Row, Col } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { CgNotes } from "react-icons/cg";
import { BiChevronDown } from "react-icons/bi";

import { LuParkingCircle } from "react-icons/lu";
import { PiCarProfileLight, PiFanFill, PiMoneyThin } from "react-icons/pi";
import { BiSolidBalloon } from "react-icons/bi";
import { MdOutlineAirlineSeatReclineExtra } from "react-icons/md";
import { useSelector } from "react-redux";
import {
  BsFuelPumpDieselFill,
  BsInfoCircle,
  BsCarFrontFill,
  BsFuelPump,
} from "react-icons/bs";
import { AiFillCar } from "react-icons/ai";
import { Popover, Tabs, Tooltip } from "antd";
import type { TabsProps } from "antd";
import { HiCurrencyRupee } from "react-icons/hi";
import "./styles.scss";
import ModifyModal from "../../AdminPage/components/modals/modifyModal";
import CustomModal from "../../components/loginForm";
import NavigationBar from "../../components/navBar";
import axios from "axios";
import API from "../../config/api";
import NotFound from "../../components/NotFound";
import { IoCarOutline } from "react-icons/io5";
import { GiMoneyStack } from "react-icons/gi";
import BookingCard from "../../components/bookingSecondStep/bookingCard";

function RentalCars() {
  const location = useLocation();
  const [isDetailVisible, setIsDetailVisible] = useState<any>(false);
  const [isCheckVisible, setIscheckVisible] = useState<any>();
  const [selectedSection, setSelectedSection] = useState("inclusion");
  const [data, setData] = useState<any>([]);
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state: any) => state.User.auth);
  const [Package, setPackage] = useState<any>({
    hrs: "8",
    kilometer: "80 Km",
  });
  const [active, setActive] = useState<any>(80);
  const [modify, setModify] = useState(false);
  const [formModal, setFormModal] = useState(false);
  const [more, setMore] = useState<any>();

  useEffect(() => {
    fetchRental();
  }, [Package]);

  const handleClick = (item: any) => {
    setIsDetailVisible(!isDetailVisible);
    setIscheckVisible(item);
  };

  const handleClickRentals = (val: any, field: number) => {
    setPackage(val);
    setActive(field);
    // fetchRental();
  };

  const { RentLocationId, RentalTime, RentalDate, tripType, modes } =
    location.state;

  async function fetchRental() {
    console.log(Package.hrs, "hrs");

    try {
      const url = `${API.BASE_URL}${API.GET_RENTAL_CARS}${RentLocationId[0].id}/${Package.hrs}`;
      console.log(url, "url");

      const response = await axios.get(url);
      setData(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const show = () => {
    setFormModal(true);
  };

  const Cancel = () => {
    setFormModal(false);
  };

  const kilometerRental = {
    kilometer1: {
      hrs: "4",
      kilometer: " 40 Km",
    },
    kilometer2: {
      hrs: "8",
      kilometer: "80 Km",
    },
    kilometer3: {
      hrs: "12",
      kilometer: "120 Km",
    },
  };

  const handleSectionClick = (sectionName: any) => {
    setSelectedSection(sectionName);
  };
  const onChange = (key: string) => {
    console.log(key);
  };

  return (
    <div>
      {data.length ? (
        <>
          <div>
            <NavigationBar />
          </div>
          {Package ? (
            <div className="mt-3">
              <div className="bkngscndStp-kmCard">
                <div
                  className={
                    active === 40
                      ? "bkngscndStp-curveDivSub"
                      : "bkngscndStp-curveDiv"
                  }
                ></div>
                <div className="bkngscndStp-innrDiv bg-light">
                  <div
                    className={
                      active === 40
                        ? "bkngScndStp-innerDiv1-chng"
                        : "bkngScndStp-innerDiv1"
                    }
                    onClick={() =>
                      handleClickRentals(kilometerRental.kilometer1, 40)
                    }
                  >
                    {kilometerRental?.kilometer1.hrs}
                    <div
                      style={{
                        border: "1px solid green",
                        height: "16px",
                        marginLeft: 4,
                        marginRight: 4,
                      }}
                    ></div>
                    {kilometerRental?.kilometer1.kilometer}
                  </div>
                  <div
                    className={
                      active === 80
                        ? "bkngScndStp-innerDiv2-chng "
                        : "bkngScndStp-innerDiv2"
                    }
                    onClick={(val) =>
                      handleClickRentals(kilometerRental.kilometer2, 80)
                    }
                  >
                    {kilometerRental?.kilometer2.hrs}
                    <div
                      style={{
                        border: "1px solid green",
                        height: "16px",
                        marginLeft: 4,
                        marginRight: 4,
                      }}
                    ></div>
                    {kilometerRental?.kilometer2.kilometer}
                  </div>
                  <div
                    className={
                      active === 120
                        ? "bkngScndStp-innerDiv3-chng"
                        : "bkngScndStp-innerDiv3"
                    }
                    onClick={(val) =>
                      handleClickRentals(kilometerRental.kilometer3, 120)
                    }
                  >
                    {kilometerRental?.kilometer3.hrs}
                    <div
                      style={{
                        border: "1px solid green",
                        height: "16px",
                        marginLeft: 4,
                        marginRight: 4,
                      }}
                    ></div>
                    {kilometerRental?.kilometer3.kilometer}
                  </div>
                </div>
                <div
                  className={
                    active === 120
                      ? "bkngscndStp-curveDiv2Sub"
                      : "bkngscndStp-curveDiv2"
                  }
                ></div>
              </div>
              <br />
              <BookingCard
                data={data}
                time={RentalTime}
                date={RentalDate}
                place={RentLocationId[0]?.location}
                hours={Package.hrs}
                type={"rentals"}
                package={Package}
                modes={modes}
                tripType={tripType}
              />
            </div>
          ) : null}
        </>
      ) : (
        <NotFound />
      )}
    </div>
  );
}

export default RentalCars;
