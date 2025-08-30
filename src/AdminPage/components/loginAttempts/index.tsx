import React, { useEffect, useState } from "react";
import API from "../../../config/api";
import { message } from "antd";
import axios from "axios";
import moment from "moment";
import { Spin } from "antd";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import DataTable from "./components/dataTable";

const LoginAttempts = () => {
  const [loginData, setLoginData] = useState<any>([]);

  useEffect(() => {
    getAllBookings();
  }, []);

  async function getAllBookings() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_LOGIN_ATTEMPTS,
      );

      setLoginData(response.data);
    } catch (error) {

      console.error("Error:", error);
    }
  }

  return (
    <div className="table-responsive w-100" style={{ height: "100%" }}>
    <DataTable data={loginData}/>
    </div>
  );
};
export default LoginAttempts;
