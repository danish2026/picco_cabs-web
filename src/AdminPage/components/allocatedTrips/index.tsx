import { Select, message } from 'antd';
import moment from 'moment';
import { useEffect, useState } from 'react'
import API from '../../../config/api';
import axios from 'axios';
import DataTable from './components/dataTable';

function AllocatedBookings() {
    const [comingData, setComingData] = useState([]);
    const [meta, setMeta] = useState<any>({});
    const [page, setPage] = useState(1);
    const [take, setTake] = useState(10);



    useEffect(() => {
        getAllBookings(page, take);
      }, []);

    const getAllBookings = async (p: any, t: any) => {
        let url =
          API.BASE_URL + API.GET_ALL_BOOKINGS + `?order=DESC&page=${p}&take=${t}`;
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
            setComingData(data.data);
            setMeta(data.meta);
            message.success("Success");
          } else {
            message.success("Success");
          }
        } catch (error) {
          message.error("Something went wrong !");
        }
      };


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
              getAllBookings(page,take)
            }
          } catch (error) {
            console.error("Error:", error);
          }
        }
      };

      const filteredData = () => {
        return comingData.filter((item:any) => 
          item.driver.length > 0 && 
          ["Trip Created", "Trip Confirmed", "No Show"].includes(item.status)
        );
      };

  return (
    <div>
      <DataTable handleStatusTypeChange={(value:any, id:any)=> handleStatusTypeChange(value,id)} bookings={filteredData()}/>
    </div>
  )
}

export default AllocatedBookings;