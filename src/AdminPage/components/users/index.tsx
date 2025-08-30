import { useEffect, useState } from "react";
import API from "../../../config/api";
import axios from "axios";
import DataTable from "./components/dataTable";

const Users = () => {
  const [user, setUser] = useState<any>([]);

  useEffect(() => {
    fetchData();
  }, []);


  async function fetchData() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_USER
      );
      setUser(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }
console.log(user,"eeeeeeeeeeeeeeeeee")
  return (
    <div className="table-responsive w-100">
      <DataTable user={user}/>
      
    </div>
  );
};

export default Users;
