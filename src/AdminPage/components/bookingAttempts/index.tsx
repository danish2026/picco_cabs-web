import React, { useState, useEffect } from "react";
import { table } from "console";
import axios from "axios";
import moment from "moment";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons/faTrash";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import { Spin, Popconfirm } from "antd";
import API from "../../../config/api";
import DataTable from "./components/dataTable";

const BookingAttempts = () => {
  const [data, setData] = useState<any>([]);
  const [selectedBooking, setSelectedBooking] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_BOOKING_ATTEMPT,
      );
      setIsLoading(false);

      setSelectedBooking(response.data);
      setData(response.data);
    } catch (error) {
      setIsLoading(false);

      console.error("Error:", error);
    }
  }


  return (
    <div className="table-responsive w-100">
      <DataTable bookings={data}/>
    </div>
  );
};

export default BookingAttempts;
