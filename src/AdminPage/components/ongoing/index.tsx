import { useEffect, useState } from "react";
import { Spin, Select } from "antd";
import API from "../../../config/api";
import axios from "axios";
import moment from "moment";

import { Loading3QuartersOutlined } from "@ant-design/icons";
import DataTable from "./components/dataTable";

const OnGoing = () => {
  const [data, setData] = useState<any>([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_BOOKING_ONGOING
      );
      setData(response.data.rows);

    } catch (error) {

      console.error("Error:", error);
    }
  }

  const handleStatusTypeChange = async (value: any, index: number) => {
    const reqBody = {
      status: value
    }
    if (value) {
      try {
        const response = await axios.put(
          API.BASE_URL + API.UPDATE_ALL_BOOKING + index,
          reqBody
        );
        if(response) {
          fetchData()
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  return (   
    <div className="table-responsive" style={{ height: "100%" }}>
      <DataTable handleStatusTypeChange={(value:any, id:any)=> handleStatusTypeChange(value,id)} bookings={data}/>
      </div>
  );
};

export default OnGoing;
