import { RiFlightTakeoffLine } from "react-icons/ri";
import { FaWpforms } from "react-icons/fa6";
import {  BsSendCheckFill } from "react-icons/bs";
import {  CiLocationOn } from "react-icons/ci";
import { FaCarAlt } from "react-icons/fa";
import { SiReadthedocs } from "react-icons/si";
import { TbLogin } from "react-icons/tb";
import { PiSteeringWheelBold } from "react-icons/pi";
import {
  IoLocationSharp,
  IoLogOutOutline,
  IoPeopleOutline,
} from "react-icons/io5";
import {  MdCancelScheduleSend, MdRocketLaunch, MdOutlineLocalOffer, MdLocalAirport } from "react-icons/md";
import { useNavigate } from "react-router";
import Logo from '../../assets/images/logo.png'

function SideBar(props: any) {
  const navigate = useNavigate();
  const current = window.location.pathname;


  return (
    <div className="AdminRoutes-sideBar">
      <div className="AdminRoutes-sideBarBox1">
        <img src={Logo} alt="Logo" />
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/bookings" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/bookings")}
      >
        <div>
        <FaWpforms size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Bookings</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/allocated" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/allocated")}
      >
        <div>
          <MdRocketLaunch size={20} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Allocated</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/ongoing" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/ongoing")}
      >
        <div>
          <RiFlightTakeoffLine size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">OnGoing</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/completedTrips" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/completedTrips")}
      >
        <div>
          <BsSendCheckFill size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Completed</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/cancelledTrips" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/cancelledTrips")}
      >
        <div>
          <MdCancelScheduleSend size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Cancelled</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/users" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/users")}
      >
        <div>
          <IoPeopleOutline size={30} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Users</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/locations" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/locations")}
      >
        <div>
          <IoLocationSharp size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Locations</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/rentlocation" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/rentlocation")}
      >
        <div>
          <CiLocationOn size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Rent Locations</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/addCars" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/addCars")}
      >
        <div>
          <FaCarAlt size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Cars</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/offers" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/offers")}
      >
        <div>
          <MdOutlineLocalOffer size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Offers</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "adminpanel/booking-attempts" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/booking-attempts")}
      >
        <div>
          <SiReadthedocs size={25} />
        </div>  
        <div className="AdminRoutes-sideBartxt1">Attempts</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "adminpanel/airport" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/airport")}
      >
        <div>
        <MdLocalAirport size={25} />
        </div>  
        <div className="AdminRoutes-sideBartxt1">Airport</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/login-attempts" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/login-attempts")}
      >
        <div>
          <TbLogin size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Login</div>
      </div>
      <div
        className={`AdminRoutes-sideBarItem  ${
          current === "/adminpanel/driver-List" ? "nav-active" : ""
        }`}
        onClick={() => navigate("/adminpanel/driver-List")}
      >
        <div>
          <PiSteeringWheelBold size={25} />
        </div>
        <div className="AdminRoutes-sideBartxt1">Drivers</div>
      </div>
      <div style={{ flex: 1 }} />
      <div className="AdminRoutes-sideBarItem">
        <div>
          <IoLogOutOutline size={25} color="red" />
        </div>
        <div className="AdminRoutes-sideBartxt1">Logout</div>
      </div>
    </div>
  );
}

export default SideBar;
