import { useEffect, useState } from "react";
import DataTable from "./components/dataTable";
import { message } from "antd";
import API from "../../../config/api";


function Airport() {
  const [data, setData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [meta, setMeta] = useState<any>({});


  useEffect(() => {
    getAllBookings();
 
  }, []);

  const getAllBookings = async () => {
    setIsLoading(true);
    let url =
      API.BASE_URL + API.GET_ALL_AIRPORT;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };
    
    try {
        const response = await fetch(url, options);
        if (response.status === 200) {
          const data = await response.json();
          setData(data)
          setIsLoading(false);
          message.success("Success");
        } else {
          setIsLoading(false);
          message.success("Success");
        }
      } catch (error) {
        setIsLoading(false);
        message.error("Something went wrong !");
      }
    };

  

console.log("objectdsdasdasfsdfa")
  return (
    <div>
      <div className="table-responsive w-100">
        <DataTable data={data} />
      </div>
    </div>
  );
}

export default Airport;

