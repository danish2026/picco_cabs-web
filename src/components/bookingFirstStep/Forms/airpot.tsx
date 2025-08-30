import React, { useEffect, useState } from "react";
import "../index.module.scss";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Form,
  Input,
  DatePicker,
  TimePicker,
  message,
  Select,
  Checkbox,
} from "antd";
import API from "../../../config/api";
import axios from "axios";
import moment from "moment";
import dayjs from "dayjs";
import { BiTime } from "react-icons/bi";
import { ColumnsType } from "antd/es/table";
import AutoCompleteLocation from "../../Location/AutoCompleteLocation";
const { RangePicker } = DatePicker;
const { Option } = Select;

const Airports = (props: any) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const currTime = new Date();
  const [value, setValue] = useState<string>();
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [tripType, setTripType] = useState<
    "oneWay" | "roundTrip" | "airports" | null
  >("airports");
  const [data, setData] = useState<any["options"]>([]);
  const [selectedRoute, setSelectedRoute] = useState<any>({});
  const [toPlace, setToPlace] = useState<any>([]);
  const [airport, setAirport] = useState<any>("pickUp");
  const [toPlaceOptions, setToPlaceOptions] = useState([]);
  const [datePickup, setDatePickup] = useState<any>(new Date());
  const [pickupDateString, setpickupDateString] = useState<any>("");
  const [location, setLocation] = useState("");
    const [selectedPackage, setSelectedPackage] = useState<any>(null);
  
  // const onFinish = async (val: any) => {
  //   const { Trip, user_from, user_to, dateRange, timeRange } = val;

  //   const pickUpDate = dateRange.toISOString();
  //   const dropOffDate = dateRange.toISOString();
  //   const picupAddress = dateRange.toISOString();
  //   const timeOfPickup = timeRange;
  //   const Trips = Trip;
  //   const userfrom = user_from;
  //   const userto = user_to;
  //   const modes = props.types;

  //   navigate("//selectCars", {
  //     state: {
  //       Trips,
  //       selectedRoute,
  //       pickUpDate,
  //       dropOffDate,
  //       timeOfPickup,
  //       userfrom,
  //       userto,
  //       picupAddress,
  //       modes,
  //       tripType,
  //       airport,
  //     },
  //   });
  //   if (props.onClose) {
  //     props.onClose();
  //   }
  // };

  // useEffect(() => {
  //   fetchData();
  // }, []);
    const onFinish = async (val: any) => {
      const Package = selectedPackage;
  
      const { timeRange, dateRange } = val;
      const modes = props.types;
      // const name = timeRange;
      const pickUpCity = dateRange?.toISOString();
      const terminal = dateRange?.toISOString();
      const name = dateRange?.toISOString();

  
      navigate("/RentalCars", {
        state: {
          name,
          pickUpCity,
          terminal,
        airport,
        },
      });
      if (props.onClose) {
        props.onClose();
      }
    };
    useEffect(() => {
      fetchData();
    }, []);

  async function fetchData() {
    try {
      const response = await axios.get(
        API.BASE_URL + API.GET_PICKUP_LOCATION
        // "https://piccocabs-server-46642b82a774.herokuapp.com/Pickuplocation/location"
      );
      setData(response.data);
      let listingData = filterUniqueNames(response.data, "place");
      setFilteredOptions(listingData);
      console.log(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  
  const time = currTime
    .getHours()
    .toLocaleString("en-US", { minimumIntegerDigits: 2, useGrouping: false });
  const minute = currTime
    .getMinutes()
    .toLocaleString("en-US", { minimumIntegerDigits: 2, useGrouping: false });
  const handleSearch = (newValue: string) => {
    let filteredData = filteredOptions.filter((d: any) =>
      d.place.toLowerCase().includes(newValue.toLowerCase())
    );
    setFilteredOptions(filteredData);
  };
  const filterUniqueNames = (arr: any, contiton: any) => {
    const uniqueNames: any = {};
    return arr.filter((item: any) => {
      if (!uniqueNames[item[contiton]]) {
        uniqueNames[item[contiton]] = true;
        return true;
      }
      return false;
    });
  };
  const handleTripChange = (newValue: any) => {
    setAirport(newValue);
  };

  const generateTimeOptions = () => {
    const endTime = moment("11:45 PM", "hh:mm A");
    const startTime = moment("12:00 AM", "hh:mm A");
    const timeOptions = [];

    let nextInterval = moment(startTime);

    while (nextInterval <= endTime) {
      timeOptions.push(nextInterval.format("hh:mm A"));
      nextInterval.add(15, "minutes");
    }

    return timeOptions;
  };

  const handleFromChange = (selectedPlaceName: string) => {
    fetchPlacePredictions(selectedPlaceName);
  };

  const handleToSearch = (newValue: string) => {
    let filteredData = toPlace.filter((d: any) =>
      d.place.toLowerCase().includes(newValue.toLowerCase())
    );
    setToPlace(filteredData);
  };

  const today = new Date();

  const fetchPlacePredictions = async (input: string) => {
    const apiKey = "AIzaSyDQi5xajVc33pRko4ciN0vSRhL89gWdF4w";
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${input}&key=${apiKey}`;
    try {
      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "YourAppName/1.0",
      };
      const response = await axios.get(url, { headers });
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };
  const handleToChange = (id: any) => {
    let route = data.find((item: any) => item.id === id);
    setSelectedRoute(route);
  };
  const airports = [
    { id: 1, location: 'Mangalore International Airport' },
    { id: 2, location: 'Netaji Subhash Chandra Bose International Airport, Kolkata' },
    { id: 3, location: 'Terminal 1, Kempegowda International Airport, Bangalore ' },
    { id: 4, location: 'Terminal 2, Kempegowda International Airport, Bangalore' },
    { id: 5, location: 'Terminal 1 C - Arrival, Indira Gandhi International Airport, New Delhi' },
    { id: 6, location: 'Cochin International Airport, Kochi' },
    { id: 7, location: 'Calicut International Airport, Calicut' },
    { id: 8, location: 'Terminal 1 C - Arrival, Indira Gandhi International Airport, New Delhi' },
    { id: 2, location: 'Netaji Subhash Chandra Bose International Airport, Kolkata' },

  ]

  const handleDateChange = (date: any, d: any) => {
    setDatePickup(date);
    setpickupDateString(d);
  };
  const onSelect = (value: any) => {
    console.log("onSelect", value);
  };
  // function DataTable(props: any) {
    const locationPick = (selectedLocation: any) => {
         console.log(selectedLocation);
              
    };
  return (
    <div className="mt-3">
      <Form form={form} onFinish={onFinish}>
        <div className="row mx-0 gy-3">
          <div
            className="col-3"
            style={{ position: "absolute", top: 10 }}
          ></div>
          <div className="col-md-2 col-sm-6 col-12">
            <div className="form-label fw-bold">RIDE TYPE</div>
            <Form.Item
              name="Trip"
              className="fw-bold"
              rules={[
                {
                  required: true,
                  message: "required",
                },
              ]}
            >
              <Select
                className="CustomSelect"
                showSearch
                defaultActiveFirstOption={false}
                placeholder={"Select Trip"}
                suffixIcon={null}
                filterOption={false}
                onChange={handleTripChange}
                notFoundContent={null}
                options={[
                  {
                    value: "Pickup",
                    label: "Pick From Airport",
                  },
                  {
                    value: "Drop",
                    label: "Drop To Airport",
                  },
                ]}
              />
            </Form.Item>
          </div>

          <div className="col-md-3 col-sm-6 col-12">
            <label htmlFor="inputEmail4" className="form-label fw-bold">
              {airport === "Drop" ? "DROP ADDRESS" : "PICKUP ADDRESS"}
            </label>

            <Form.Item
              name="Trip"
              // className="fw-bold"
              // rules={[
              //   {
              //     required: true,
              //     message: "required",
              //   },
              // ]}
            >
            
              <AutoCompleteLocation
                      location={location}
                      setCurrentLocation={(value: any) => locationPick(value)}
                    />
            </Form.Item>
          </div>

          <div className="col-md-3 col-sm-6 col-12">
            <label htmlFor="inputEmail4" className="form-label fw-bold">
              DROP AIRPORT

            </label>
            <Form.Item
  name="user_from"
  initialValue={props?.selectedProps?.place}
  rules={[{ required: true, message: "required" }]}
>
  <Select
    showSearch
    placeholder="Start Place"
    filterOption={false}
    onSearch={handleSearch}
    onChange={handleFromChange}
    options={airports.map((item) => ({
      value: item.id,
      label: item.location,
    }))}
  />
</Form.Item>
          </div>
          <div
            className={
              tripType === "oneWay" ? "col-md-2" : "col-md-2 col-sm-6 col-12"
            }
          >
            <label htmlFor="inputEmail4" className="form-label fw-bold">
              PICK UP
            </label>
            <Form.Item
              name="dateRange"
              initialValue={dayjs(props?.selectedDate)}
              rules={[
                {
                  required: true,
                  message: "required",
                },
              ]}
            >
              <DatePicker
                format="YYYY-MM-DD"
                placeholder="Pick up date"
                onChange={handleDateChange}
                value={datePickup}
                className="form-control border-0 border-bottom rounded-0"
                disabledDate={(current) =>
                  current && current < moment(today).startOf("day")
                }
              />
            </Form.Item>
          </div>
          {tripType === "roundTrip" && (
            <div className="col-md-2 col-sm-6 col-12">
              <label htmlFor="return_date" className="form-label fw-bold">
                RETURN
              </label>
              <input
                type="date"
                className="form-control border-0 border-bottom rounded-0"
                placeholder="return_date"
                aria-label="Last name"
                required
              />
            </div>
          )}
          <div
            className={
              tripType === "oneWay" ? "col-md-2" : "col-md-2 col-sm-6 col-12"
            }
          >
            <label htmlFor="inputEmail4" className="form-label fw-bold">
              PICK UP AT
            </label>
            <Form.Item
              name="timeRange"
              initialValue={props?.selectedTime}
              rules={[
                {
                  required: true,
                  message: "required",
                },
              ]}
            >
              <Select
                className="form-control border-0 rounded-0"
                placeholder="Pick up time"
                allowClear
                suffixIcon={<BiTime size={20} />}
              >
                {generateTimeOptions().map((timeOption) => (
                  <Option key={timeOption} value={timeOption}>
                    {timeOption}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        </div>
        <div
          className="d-flex justify-content-center position-relative"
          style={{ width: "100%" }}
        >
          <Form.Item
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              position: "absolute",
            }}
          >
            <Button
              style={{
                position: "absolute",
                top: "0px",
                // right: -50,
                left: -100,
                backgroundColor: "#6BB546",
                color: "#ffff",
                width: "200px",
                height: "40px",
                outline: "none",
                border: "none",
                fontWeight: "bold",
              }}
              htmlType="submit"
            >
              Search Cabs
            </Button>
          </Form.Item>
        </div>
      </Form>
    
    </div>
  );
};

export default Airports;
