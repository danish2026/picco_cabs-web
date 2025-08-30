import { ConfigProvider, Layout } from "antd";
import { Route, Routes } from "react-router-dom";
import Header from "./header";
import SideBar from "./sideBar";
import "./styles.scss";
import Bookings from "../../AdminPage/components/bookings";
import AllocatedBookings from "../../AdminPage/components/allocatedTrips";
import OnGoing from "../../AdminPage/components/ongoing";
import CompletedTrips from "../../AdminPage/components/completedTrips";
import CancelledTrips from "../../AdminPage/components/cancelledTrips";
import Users from "../../AdminPage/components/users";
import LocationsTable from "../../AdminPage/components/locations";
import RentLocationsTable from "../../AdminPage/components/rentLocation";
import AddCars from "../../AdminPage/components/addCars";
import OfferSectionManagement from "../../AdminPage/components/offerSectionManagement";
import BookingAttempts from "../../AdminPage/components/bookingAttempts";
import LoginAttempts from "../../AdminPage/components/loginAttempts";
import DriversTable from "../../AdminPage/components/driverList";
import Airport from "../../AdminPage/components/airport";

const { Sider } = Layout;
function AdminRoutes() {
  // const dispatch = useDispatch();
  // const navigate = useNavigate();
  // const authToken: any = useSelector((state: any) => state?.auth?.authToken);
  // if (authToken) {
  //   const decoded: any = jwtDecode(authToken);
  //   let currentDate = new Date();
  //   if (decoded.exp && decoded.exp * 1000 < currentDate.getTime()) {
  //     dispatch(isLoggedOut());
  //     navigate("/");
  //   }
  // }
  return (
    <ConfigProvider>
      <Layout className="AdminRoutes-container">
        <Sider className="AdminRoutes-Sider" width={110}>
          <SideBar />
        </Sider>
        <Layout className="AdminRoutes-layout" style={{ marginLeft: 110 }}>
          <Header />
          <div>
            <Routes>
              <Route path="/bookings" element={<Bookings />} />;
              <Route path="/allocated" element={<AllocatedBookings />} />;
              <Route path="/ongoing" element={<OnGoing />} />;
              <Route path="/completedTrips" element={<CompletedTrips />} />;
              <Route path="/cancelledTrips" element={<CancelledTrips />} />;
              <Route path="/users" element={<Users />} />;
              <Route path="/locations" element={<LocationsTable />} />;
              <Route path="/rentlocation" element={<RentLocationsTable />} />;
              <Route path="/addCars" element={<AddCars />} />;
              <Route path="/offers" element={<OfferSectionManagement />} />;
              <Route path="/booking-attempts" element={<BookingAttempts />} />;
              <Route path="/airport" element={<Airport />} />;
              <Route path="/login-attempts" element={<LoginAttempts />} />;
              <Route path="/driver-List" element={<DriversTable />} />;
            </Routes>
          </div>
        </Layout>
      </Layout>
      </ConfigProvider>

  );
}

export default AdminRoutes;
