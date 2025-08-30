import {
  Button,
  DatePicker,
  Form,
  Input,
  Modal,
  notification,
  Select,
  TimePicker,
} from "antd";
import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import API from "../../../config/api";

function AddBookingModal(props: any) {
  const [loading, setLoading] = useState(false);
  const [datePickup, setDatePickup] = useState<Date>(new Date());
  const [data, setData] = useState([]);
  const [cars, setCars] = useState([]);
  const [toPlace, setToPlace] = useState([]);
  const [pickUpType, setPickUpType] = useState("");
  const [rendLocationData, setRentLocationData] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState<any>(null);
  const [selectedCar, setSelectedCar] = useState<any>(null);
  const [rendelsCar, setRendelsCar] = useState<any>(null);
  const [selectedType, setSelectedType] = useState();

  const [form] = Form.useForm();
  const today = new Date();
  const { Option } = Select;

  useEffect(() => {
    fetchData();
    fetchRentLocation();
  }, []);

  useEffect(() => {
    if (selectedRoute?.id) {
      fetchCars();
    }
  }, [selectedRoute?.id]);

  const filterUniqueNames = (arr: any, key: string) => {
    const uniqueNames: any = {};
    return arr.filter((item: any) => {
      if (!uniqueNames[item[key]]) {
        uniqueNames[item[key]] = true;
        return true;
      }
      return false;
    });
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(API.BASE_URL + API.GET_PICKUP_LOCATION);
      setData(response.data);
      setToPlace(filterUniqueNames(response.data, "place"));
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const fetchCars = async () => {
    try {
      const url = `${API.BASE_URL}${API.GET_TAXI_CARS}${selectedRoute?.id}`;
      const response = await axios.get(url);

      if (response?.data?.length > 0) {
        setCars(response.data);
      } else {
        notifyNoCarsAvailable();
      }
    } catch (error) {
      console.error("Error:", error);
      notification.error({
        message: "Error fetching cars",
        description:
          "An error occurred while fetching cars. Please try again later.",
      });
    }
  };

  async function fetchRental() {
    try {
      const url = `${API.BASE_URL}${API.GET_RENTAL_CARS}${selectedType}/${8}`;

      const response = await axios.get(url);
      if (response?.data?.length > 0) {
        setRendelsCar(response.data);
      } else {
        notifyNoCarsAvailable();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }

  useEffect(() => {
    if (pickUpType === "rentals") {
      fetchRental();
    }
  }, [selectedType]);

  const fetchRentLocation = async () => {
    try {
      const response = await axios.get(API.BASE_URL + API.GET_RENT_LOCATIONS);
      setRentLocationData(filterUniqueNames(response.data, "location"));
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleCarChange = (value: any) => {
    const car: any = cars?.find((car: any) => car?.id === value);
    if (car) {
      setSelectedCar(car);
      form.setFieldsValue({
        price: car?.price,
        seats: car?.seats,
        bags: car?.bags,
        kilometer: car?.locatioDetails?.kilometer,
        hours: car?.locatioDetails?.hours,
        piccoCar: car?.name,
      });
    } else {
      setSelectedCar(null);
    }
  };
  const handleCarChangeRendels = (value: any) => {
    const car: any = rendelsCar?.find((car: any) => car?.id === value);
    if (car) {
      setSelectedCar(car);
      form.setFieldsValue({
        price: car?.price,
        seats: car?.seats,
        bags: car?.bags,
        piccoCar: car?.name,
      });
    } else {
      setSelectedCar(null);
    }
  };

  const resetCarSelection = () => {
    setCars([]);
    setSelectedCar(null);
    form.resetFields([
      "piccoCar",
      "price",
      "seats",
      "bags",
      "kilometer",
      "hours",
    ]);
  };

  const filteredData: any = rendLocationData.filter(
    (item: any) => item?.id === selectedType
  );

  const handlePickUpTypeChange = (value: string) => {
    setPickUpType(value);
    form.resetFields([
      "pickUpLocation",
      "dropLocation",
      "piccoCar",
      "price",
      "seats",
      "bags",
      "kilometer",
      "hours",
    ]);
    setCars([]);
    setSelectedCar(null);
    setRendelsCar([]);
    setSelectedType(undefined);
    setSelectedRoute(null);
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    let obj = {
      userId: 1,
      bookType: values?.pickUpType === "rentals" ? "rentals" : "outstations",
      tripStatus: values?.pickUpType,
      pickUpDate: values?.pickUpDate,
      pickUpLoc:
        values?.pickUpType === "rentals"
          ? filteredData?.[0]?.location
          : values?.pickUpLocation,
      pickUpAddress: values?.pickAddress,
      dropOffAddress: values?.dropAddress,
      dropLoation: values?.dropLocation,
      pickUpTime: values?.timeRange,
      hours: Number(values?.hours) || 0,
      kms: Number(values?.kilometer) || 0,
      estimatedAmt: Number(values?.price) || 0,
      returnDate: values?.pickUpDateReturn || new Date(),
      PiccoCar: selectedCar?.name,
      comments: values?.comments,
      userName: values?.user,
      phoneNumber: values?.contact,
      rentallPack: 1,
      dropOffDate: "2023-08-02T12:00:00Z",
      pickUpLat: 37.7749,
      pickUpLng: -122.4194,
      dropOffLat: 37.7749,
      dropOffLng: -122.4194,
      pickUpCity: "",
      dropOffCity: "",
      dropOffLoc: selectedRoute?.location || "No Drop Location",
      car: "",
      email: "",
      driver: "",
      adminStatus: "roaming",
      status: "Trip Created",
      AirportStatus: "",
    };
    try {
      await axios.post(API.BASE_URL + API.CREATE_BOOKING, obj);
      props.onSuccess();
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const notifyNoCarsAvailable = () => {
    notification.warning({
      message: "No cars available",
      description: "There are no cars on this route.",
    });
    resetCarSelection();
  };

  return (
    <Modal
      open={props.show}
      onCancel={props.hide}
      onOk={onFinish}
      centered
      confirmLoading={loading}
      width={800}
    >
      <Form onFinish={onFinish} form={form}>
        <h5>Create Booking</h5>
        <br />
        <Row>
          <Col md={6}>
            <label>User</label>
            <Form.Item name="user">
              <Input placeholder="User" />
            </Form.Item>
            <label>Pick Up Type</label>

            <Form.Item
              name="pickUpType"
              rules={[
                { required: true, message: "Please select a PickUp Type" },
              ]}
            >
              <Select
                showSearch
                placeholder="Select a PickUp Type"
                optionFilterProp="label"
                onChange={handlePickUpTypeChange}
              >
                <Option value="oneWay">OneWay</Option>
                <Option value="roundTrip">RoundTrip</Option>
                <Option value="rentals">Rentals</Option>
              </Select>
            </Form.Item>
            <label>Pickup Location</label>

            <Form.Item name="pickUpLocation">
              <Select
                showSearch
                placeholder="Start Place"
                onChange={(selectedValue) => {
                  setSelectedType(selectedValue);
                }}
                options={
                  pickUpType === "rentals"
                    ? rendLocationData.map((d: any) => ({
                        value: d.id,
                        label: d.location,
                      }))
                    : toPlace.map((d: any) => ({
                        value: d.place,
                        label: d.place,
                      }))
                }
                // onSearch={(value) => {
                //   const filterData =
                //     pickUpType === "rentals"
                //       ? rendLocationData.filter((d: any) =>
                //           d.location.toLowerCase().includes(value.toLowerCase())
                //         )
                //       : toPlace.filter((d: any) =>
                //           d.place.toLowerCase().includes(value.toLowerCase())
                //         );
                //   pickUpType === "rentals"
                //     ? setRentLocationData(filterData)
                //     : setToPlace(filterData);
                // }}
              />
            </Form.Item>
            <label>Pickup Time</label>
            <Form.Item name="timeRange">
              <TimePicker use12Hours format="h:mm a" className="w-100" />
            </Form.Item>
            <label>Drop Address</label>

            <Form.Item name="dropAddress">
              <Input placeholder="Drop Address" />
            </Form.Item>
            {pickUpType === "roundTrip" && (
              <>
                <label>Pickup Date Return</label>
                <Form.Item name="pickUpDateReturn">
                  <DatePicker
                    format="YYYY-MM-DD"
                    placeholder="Pick up date Return"
                    onChange={setDatePickup}
                    value={datePickup}
                    disabledDate={(current) =>
                      current && current < moment(today).startOf("day")
                    }
                    className="w-100"
                  />
                </Form.Item>
              </>
            )}
            <label>Comments</label>
            <Form.Item name="comments">
              <Input placeholder="Comments" />
            </Form.Item>
          </Col>

          <Col md={6}>
            <label>Contact</label>
            <Form.Item name="contact">
              <Input placeholder="Contact" type="number" />
            </Form.Item>
            <label>pickUpDate</label>
            <Form.Item name="pickUpDate">
              <DatePicker
                format="YYYY-MM-DD"
                placeholder="Pick up date"
                onChange={setDatePickup}
                value={datePickup}
                disabledDate={(current) =>
                  current && current < moment(today).startOf("day")
                }
                className="w-100"
              />
            </Form.Item>
            {pickUpType !== "rentals" && (
              <>
                <label>Drop Location</label>

                <Form.Item name="dropLocation">
                  <Select
                    showSearch
                    placeholder="End Place"
                    options={toPlace.map((item: any) => ({
                      value: item.id,
                      label: item?.location,
                    }))}
                    onSearch={(value) =>
                      setToPlace(
                        toPlace.filter((d: any) =>
                          d.location.toLowerCase().includes(value.toLowerCase())
                        )
                      )
                    }
                    onChange={(value) =>
                      setSelectedRoute(
                        data.find((item: any) => item.id === value)
                      )
                    }
                  />
                </Form.Item>
              </>
            )}
            <label>Pickup Address</label>
            <Form.Item name="pickAddress">
              <Input placeholder="Pickup Address" />
            </Form.Item>
            {pickUpType === "rentals" ? (
              <>
                <label>Select a car</label>
                <Form.Item name="piccoCar">
                  <Select
                    placeholder="Select a car"
                    onChange={handleCarChangeRendels}
                    allowClear
                  >
                    {rendelsCar?.length > 0 ? (
                      rendelsCar.map((car: any) => (
                        <Option key={car?.id} value={car?.id}>
                          {car.name}
                        </Option>
                      ))
                    ) : (
                      <Option disabled>No cars available</Option>
                    )}
                  </Select>
                </Form.Item>

                {selectedCar && (
                  <div className="d-flex gap-1">
                    <div>
                      <label>Price</label>
                      <Form.Item name="price">
                        <Input placeholder="Price" type="number" disabled />
                      </Form.Item>
                    </div>
                    <div>
                      <label>Seats</label>
                      <Form.Item name="seats">
                        <Input placeholder="Seats" type="number" disabled />
                      </Form.Item>
                    </div>
                    <div>
                      <label>Bags</label>
                      <Form.Item name="bags">
                        <Input placeholder="Bags" type="number" disabled />
                      </Form.Item>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <label>Select a car</label>
                <Form.Item name="PiccoCar">
                  <Select
                    placeholder="Select a car"
                    onChange={handleCarChange}
                    allowClear
                  >
                    {cars?.length > 0 ? (
                      cars.map((car: any) => (
                        <Option key={car?.id} value={car?.id}>
                          {car.name}
                        </Option>
                      ))
                    ) : (
                      <Option disabled>No cars available</Option>
                    )}
                  </Select>
                </Form.Item>

                {selectedCar && (
                  <div className="d-flex gap-1">
                    <div>
                      <label>price</label>
                      <Form.Item name="price">
                        <Input placeholder="Price" type="number" disabled />
                      </Form.Item>
                    </div>
                    <div>
                      <label>seats</label>

                      <Form.Item name="seats">
                        <Input placeholder="Seats" type="number" disabled />
                      </Form.Item>
                    </div>
                    <div>
                      <label>bags</label>
                      <Form.Item name="bags">
                        <Input placeholder="Bags" type="number" disabled />
                      </Form.Item>
                    </div>
                    <div>
                      <label>kilometer</label>
                      <Form.Item name="kilometer">
                        <Input placeholder="Kilometer" type="number" disabled />
                      </Form.Item>
                    </div>
                    <div>
                      <label>hours</label>
                      <Form.Item name="hours">
                        <Input placeholder="Hours" type="number" disabled />
                      </Form.Item>
                    </div>
                  </div>
                )}
              </>
            )}
            <br />
            <Button type="primary" block htmlType="submit">
              SUBMIT
            </Button>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
}

export default AddBookingModal;
