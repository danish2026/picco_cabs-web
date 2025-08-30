import React, { useEffect, useState } from "react";
import { Form, Spin, message, Select, Input, Button } from "antd";
import { FaSync } from "react-icons/fa";
import API from "../../../config/api";
import axios from "axios";
import moment from "moment";

import { Loading3QuartersOutlined } from "@ant-design/icons";
import DataTable from "./components/dataTable";

const CancelledTrips = () => {
  const [data, setData] = useState<any>([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_BOOKING_CANCELLEDTRIPS,
      );

      setData(response.data.rows);
    } catch (error) {

      console.error("Error:", error);
    }
  }

  return (
    <div className="table-responsive" style={{ height: "100%" }}>
     <DataTable bookings={data}/>
    </div>
  );
};

export default CancelledTrips;
