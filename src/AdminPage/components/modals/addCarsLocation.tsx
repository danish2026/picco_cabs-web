import { useEffect, useState } from "react";
import axios from "axios";
import API from "../../../config/api";
import {
  Form,
  Input,
  Modal,
  Select,
  Checkbox,
  Button,
  Space,
  Card,
  message,
  Spin,
} from "antd";
import ImagePicker from "../offerSectionManagement/components/imagePicker";
import { SlMinus } from "react-icons/sl";
import { HiOutlinePlusCircle } from "react-icons/hi";

function AddCarsLocationModal(props: any) {
  const [image, setImage] = useState<any>("");
  const initialState = {
    selectedLocation: null,
    locations: [],
  };
  const [state, setState] = useState(initialState);
  const [rentId, setRentId] = useState("");
  const [selectedCheckbox, setSelectedCheckbox] = useState<string>("");
  const [rentalOpen, setRentalOpen] = useState<boolean>(false);
  const [both, setBoth] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [rentalData, setRentalData] = useState<any[]>([]);
  const [isAirportSelected, setIsAirportSelected] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
    getRentals();
  }, []);

  const handleCheckboxChange = (
    checkboxName: "Rental" | "Taxi" | "Airport" | "Both"
  ) => {
    setSelectedCheckbox(checkboxName);

    switch (checkboxName) {
      case "Rental":
        setRentalOpen(true);
        setIsAirportSelected(false);
        setBoth(false);
        break;
      case "Taxi":
        setRentalOpen(false);
        setIsAirportSelected(false);
        setBoth(false);
        break;
      case "Airport":
        setRentalOpen(false);
        setIsAirportSelected(true);
        setBoth(false);
        break;
      case "Both":
        setRentalOpen(false);
        setIsAirportSelected(false);
        setBoth(true);
        break;
      default:
        console.warn("Invalid checkbox selection");
    }
  };

  async function fetchData() {
    try {
      const response = await axios.get(API.BASE_URL + API.ADD_LOCATION);
      console.log("API Response:", response.data);

      if (Array.isArray(response.data)) {
        const formattedData = response.data.map((item) => ({
          id: item.id,
          label: `${item.place} to ${item.location}`,
        }));

        setState((prevState: any) => ({
          ...prevState,
          locations: formattedData,
        }));
      } else {
        console.error("API response data is not an array:", response.data);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }
  async function getRentals() {
    try {
      const response = await axios.get(API.BASE_URL + API.GET_RENT_LOCATIONS);
      if (response.status) {
        setRentalData(response?.data);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }
  const handleProvinceChange = (value: any) => {
    setRentId(value);
  };

  const imgUpload = async (file: any) => {
    return new Promise(async (resolve, reject) => {
      try {
        if (file) {
          const formData = new FormData();
          formData.append("file", file.file);
          const response = await fetch(
            `${API.BASE_URL}${API.CREATE_IMAGE_UPLODER}`,
            {
              method: "POST",
              body: formData,
            }
          );
          if (response.ok) {
            const jsonResponse: any = await response.json();
            const obj = {
              ...jsonResponse,
              url: jsonResponse.Location,
              status: true,
            };
            resolve(obj);
          } else {
            let obj = {
              status: false,
              url: null,
            };
            reject(obj);
          }
        } else {
          reject("no file selected");
        }
      } catch (err) {
        reject(err);
      }
    });
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    const reqObj = {
      routeCars: {
        price: values.price,
        name: values.name,
        carImage: "",
        seats: values.seats,
        bags: values.bags,
        info: values.info,
        locationId1: state.selectedLocation,
        locationId2: rentId || null,
      },
      rentals: values.rentals,
    };

    const imageFile1 = image;
    if (imageFile1) {
      const compressedImage1: any = await imgUpload(imageFile1);
      reqObj.routeCars.carImage = compressedImage1.url;
    }
    try {
      await axios.post(API.BASE_URL + API.POST_CARS, reqObj);
      message.success("Car added successfully!");
      setLoading(false);
      props.hide();
    } catch (error) {
      setLoading(false);
      console.log("error", error);
    } finally {
      console.log("added");
    }
  };

  const handleSelectChange = (selectedLocation: any) => {
    setState((prevState) => ({
      ...prevState,
      selectedLocation,
    }));
  };

  return (
    <Modal open={props.show} onCancel={props.hide} width={1100} centered>
      <Form onFinish={onFinish}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <div style={{ width: "50%", padding: 10 }}>
            <Form.Item
              name={"carImage"}
              rules={[{ required: true, message: "Please Choose an Image" }]}
            >
              <ImagePicker
                onChange={(file: any) => {
                  setImage(file);
                }}
                fileURL={image?.url}
              />
            </Form.Item>
          </div>
          <div style={{ width: "50%", padding: 10 }}>
            <div
              style={{
                width: "100%",
                height: "40px",
                display: "flex",
                flexDirection: "row",
              }}
            >
              <div
                style={{
                  width: "33%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  onChange={() => handleCheckboxChange("Rental")}
                  checked={selectedCheckbox === "Rental"}
                />{" "}
                &nbsp;Rental
              </div>
              <div
                style={{
                  width: "33%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  checked={selectedCheckbox === "Taxi"}
                  onChange={() => handleCheckboxChange("Taxi")}
                />
                &nbsp;Taxi1
              </div>
              <div
                style={{
                  width: "33%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  checked={selectedCheckbox === "Airport"}
                  onChange={() => handleCheckboxChange("Airport")}
                />
                &nbsp; Airport
              </div>
            </div>
            {/* //////////////////// */}
            {!isAirportSelected ? (
              <>
                <Form.Item
                  name="name"
                  rules={[{ required: true, message: "Please select a type" }]}
                >
                  <Input size="large" placeholder="Car Name" />
                </Form.Item>

                {!rentalOpen && (
                  <Form.Item
                    name="price"
                    rules={[
                      { required: true, message: "Please Enter The Price" },
                    ]}
                  >
                    <Input
                      size="large"
                      type="number"
                      placeholder="Route Price"
                    />
                  </Form.Item>
                )}

                <Form.Item
                  name="seats"
                  rules={[
                    { required: true, message: "Please Enter Available Seats" },
                  ]}
                >
                  <Input
                    size="large"
                    type="number"
                    placeholder="Seat Availability"
                  />
                </Form.Item>

                <Form.Item
                  name="bags"
                  rules={[
                    {
                      required: true,
                      message: "Please enter the available air bags",
                    },
                  ]}
                >
                  <Input size="large" type="number" placeholder="Bags" />
                </Form.Item>

                <Form.Item
                  name="info"
                  rules={[
                    { required: true, message: "Please Explain The Info" },
                  ]}
                >
                  <Input size="large" placeholder="Info" />
                </Form.Item>

                {selectedCheckbox !== "Rental" && (
                  <Form.Item
                    name="locationId1"
                    rules={[
                      { required: true, message: "Please Choose Locations" },
                    ]}
                  >
                    <Select
                      placeholder="Choose Location"
                      onChange={handleSelectChange}
                    >
                      {state.locations.map((location: any) => (
                        <Select.Option key={location.id} value={location.id}>
                          {location.label}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                )}
              </>
            ) : (
              <>
              <Form.Item
                  name="name"
                  rules={[
                    { required: true, message: " Name" },
                  ]}
                >
                  <Input size="large" placeholder="Name" />
                </Form.Item>
                <Form.Item
                  name="piccuckpAddress"
                  rules={[
                    { required: true, message: "Please Explain The Pickup Address" },
                  ]}
                >
                  <Input size="large" placeholder="Pickup Address" />
                </Form.Item>
                <Form.Item
                  name="terminal"
                  rules={[
                    { required: true, message: "Please Explain The Terminal" },
                  ]}
                >
                  <Input size="large" placeholder="Terminal" />
                </Form.Item>
              </>
            )}
            {/* ////////////////////// */}
            {selectedCheckbox == "Airport" ? null : (
              <Form.Item
                rules={[{ required: true, message: "Please Choose Locations" }]}
                name={"locationId1"}
              >
                <Select
                  placeholder={"Choose fsdgfghvjbnmxdcfgbhjnkf"}
                  onChange={handleSelectChange}
                >
                  {state.locations.map((location: any) => (
                    <Select.Option key={location.id} value={location.id}>
                      {location.label}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            )}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          {rentalOpen || both ? (
            <div
              style={{
                width: "70%",
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <Form.Item
                label="Rent Location"
                rules={[
                  { required: true, message: "Please Choose Rent Location" },
                ]}
              >
                <Select
                  placeholder={"Choose Rent Location"}
                  style={{ width: "100%" }}
                  onChange={handleProvinceChange}
                >
                  {rentalData.map((item: any, index: any) => (
                    <Select.Option key={item.id} value={item.id}>
                      {item.location}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.List name="rentals">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Space
                        key={key}
                        style={{ display: "flex", marginBottom: 8 }}
                        align="baseline"
                      >
                        <Form.Item
                          name={[name, "time"]}
                          label="Hours"
                          rules={[
                            { required: true, message: "Please Choose a time" },
                          ]}
                        >
                          <Select
                            placeholder={"Chosse Time"}
                            style={{ width: "260px" }}
                          >
                            <Select.Option key={"4"}>4</Select.Option>
                            <Select.Option key={"8"}>8</Select.Option>
                            <Select.Option key={"12"}>12</Select.Option>
                          </Select>
                        </Form.Item>
                        <Form.Item
                          name={[name, "price"]}
                          label="Amount"
                          rules={[
                            { required: true, message: "Enter The Amount" },
                          ]}
                        >
                          <Input
                            placeholder="Amount"
                            style={{ width: "260px" }}
                          />
                        </Form.Item>
                        <SlMinus onClick={() => remove(name)} />
                      </Space>
                    ))}
                    <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<HiOutlinePlusCircle />}
                      >
                        Add Time And Price
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </div>
          ) : null}
        </div>
        <div
          style={{ width: "100%", display: "flex", justifyContent: "flex-end" }}
        >
          <Button htmlType="submit" type="primary">
            {loading ? <Spin /> : "Submit"}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default AddCarsLocationModal;
