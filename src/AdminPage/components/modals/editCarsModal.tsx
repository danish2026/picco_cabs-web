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
  Popconfirm,
} from "antd";
import ImagePicker from "../offerSectionManagement/components/imagePicker";
import { SlMinus } from "react-icons/sl";
import { HiOutlinePlusCircle } from "react-icons/hi";
import { MdDelete } from "react-icons/md";


function EditCarsModal(props: any) {
  const [image, setImage] = useState<any>("");
  const initialState = {
    selectedLocation: null,
    locations: [],
  };
  const [state, setState] = useState(initialState);
  const [rentId, setRentId] = useState("");
  const [selectedCheckbox, setSelectedCheckbox] = useState("");
  const [rentalOpen, setRentalOpen] = useState(false);
  const [both, setBoth] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rentalData, setRentalData] = useState([]);
  const [data, setdata] = useState<any>();
  const [form] = Form.useForm();

  useEffect(() => {
    fetchData();
    getRentals();
    getOne();
  }, [props]);

  useEffect(() => {
    setSelectedCheckbox(
      props?.item?.locationId1 && props?.item?.locationId2
        ? "Both"
        : props?.item?.locationId1
        ? "Taxi"
        : "Rental"
    );
  }, [props?.item]);

  const handleCheckboxChange = (checkboxName: any) => {
    if (checkboxName === "Rental") {
      setSelectedCheckbox("Rental");
      setRentalOpen(true);
    } else if (checkboxName === "Taxi") {
      setSelectedCheckbox("Taxi");
      setRentalOpen(false);
    } else if (checkboxName === "Both") {
      setSelectedCheckbox("Both");
      setBoth(true);
    }
  };

  async function getOne() {
    try {
      const response = await axios.get(API.BASE_URL + API.GET_ONE_CAR + props.id)
      if (response.data) {
        form.setFieldsValue(response.data);
        setdata(response.data);
      }
    } catch (error) {
      console.log("Error",error)
    }
  }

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
        carImage: props?.item?.carImage,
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
      await axios.put(API.BASE_URL + API.UPDATE_POST_CARS + props.id, reqObj);
      message.success("Car Updated successfully!");
      setLoading(false);
      props.hide();
      window.location.reload();
    } catch (error) {
      setLoading(false);
      console.log("error", error);
    } finally {
      console.log("added");
    }
  };
  async function deleteData(id: any) {
    try {
      const response = await axios.delete(
        API.BASE_URL + API.RENTALS + id
      );
      setdata((prevData:any) => ({
        ...prevData,
        rentalDetails: prevData?.rentalDetails?.filter((item:any) => item.id !== id),
      }));
      
    } catch (error) {
      console.log(error,"Error To Delete")
    }
  }


  const handleSelectChange = (selectedLocation: any) => {
    setState((prevState) => ({
      ...prevState,
      selectedLocation,
    }));
  };

  return (
    <Modal
      open={props.show}
      onCancel={() => {
        props.hide();
        window.location.reload();
      }}
      width={1100}
      centered
    >
      <Form onFinish={onFinish} form={form}>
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
              // initialValue={props.item}
            >
              <ImagePicker
                onChange={(file: any) => {
                  setImage(file);
                }}
                fileURL={image?.url ? image?.url : props?.item?.carImage}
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
                &nbsp;Taxi
              </div>
       
              {/* <div
                style={{
                  width: "33%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  checked={selectedCheckbox === "Both"}
                  onChange={() => handleCheckboxChange("Both")}
                />
                &nbsp; Both
              </div> */}
            </div>
            <Form.Item
              name={"name"}
              rules={[{ required: true, message: "Please select a type" }]}            >
              <Input size="large" placeholder="Car Name" />
            </Form.Item>
            {selectedCheckbox == "Rental" ? null : (
              <Form.Item
                name={"price"}
                rules={[{ required: true, message: "Please Enter The Price" }]}
                initialValue={props?.item?.price}
              >
                <Input size="large" type="number" placeholder="Route Price" />
              </Form.Item>
            )}
            <Form.Item
              name={"seats"}
              rules={[
                { required: true, message: "Please Enter Availble Seats" },
              ]}
            >
              <Input
                size="large"
                type="number"
                placeholder="Seat Availability"
              />
            </Form.Item>
            <Form.Item
              name={"bags"}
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
              rules={[{ required: true, message: "Please Explain The Info" }]}
              name={"info"}
            >
              <Input size="large" placeholder="Info" />
            </Form.Item>
            {selectedCheckbox == "Rental" ? null : (
              <Form.Item
                rules={[{ required: true, message: "Please Choose Locations" }]}
                name={"locationId1"}
              >
                <Select
                  placeholder={"Choose Location"}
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
        <div style={{ display: "flex", justifyContent: "flex-start" }}>
          {selectedCheckbox == "Rental" || selectedCheckbox == "Both" ? (
            <div
              style={{
                width: "50%",
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <Form.Item
              name={"locationId2"}
                label="Rent Location"
                rules={[
                  { required: true, message: "Please Choose Rent Location" },
                ]}
              >
                <Select
                  placeholder={"Choose Rent Location"}
                  style={{ width: "100%" }}
                  onChange={handleProvinceChange}
                  allowClear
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
                            style={{ width: "170px" }}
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
                            style={{ width: "170px" }}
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
                        Add More Time And Price
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </div>
          ) : null}
          <div
            style={{
              width: "50%",
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              paddingLeft:"10px"
            }}
          >
            {data?.rentalDetails?.map((item: any, index: any) => (
              <div
                key={index}
                style={{ width: "100%", display: "flex", flexDirection: "row" }}
              >
                <Form.Item label={"Hours"}>
                  <Input
                    value={item?.time}
                    readOnly
                    style={{ width: "150px" }}
                  />
                </Form.Item>
                &nbsp;
                <Form.Item label={"Amount"}>
                  <Input
                    value={item?.price}
                    style={{ width: "150px" }}
                    readOnly
                  />
                </Form.Item>
                &nbsp;
                <Popconfirm
                      placement="left"
                      title={"are you sure Delete ?"}
                      description={
                        "You will not be able to retreive this data."
                      }
                      onConfirm={() => deleteData(item.id)}
                      okText="Yes"
                      cancelText="No"
                    >
                <Button style={{width:"50px", height:"32px", backgroundColor:"red", borderRadius:"4px"}}>
                  <MdDelete size={18} color="white"/>
                </Button>
                </Popconfirm>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{ width: "100%", display: "flex", justifyContent: "flex-end" }}
        >
          <Button htmlType="submit" type="primary">
            {loading ? <Spin /> : "Update"}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default EditCarsModal;
