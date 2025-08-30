import React, { useState, useEffect } from "react";
import { Modal, Input, Button, Select, Radio, Spin, message } from "antd";
import { Row, Col } from "react-bootstrap";
import { BiSearch } from "react-icons/bi";
import { FaPlus } from "react-icons/fa";
import axios from "axios";
import AddCarsModal from "./addCars";
import { useNavigate } from "react-router-dom";
import API from "../../../config/api";
import DataTable from "./carsData";

function CarModal(props: any) {
	const [data, setData] = useState<any>([]);
	const [selectedStatus, setSelectedStatus] = useState<any>([]);
	const [modalShow, setModalShow] = useState<any>(false);
	const [selectedRow, setSelectedRow] = useState<any>({});
	const [loading, setLoading] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [take, setTake] = useState(10);
	const [meta, setMeta] = useState<any>({});
	const navigate = useNavigate();

	useEffect(() => {
		fetchData(page, take);
	}, []);

	const DriverAndCarUpdate = async (index: any) => {
		setLoading(true);

		try {
			let reqBody = {
				driver: props?.setDriverData?.DriverName || "",
				car: selectedRow.name,
				carId:selectedRow?.id,
			};
			const response = await axios.put(
				API.BASE_URL + API.UPDATE_ALL_BOOKING
				// "/Booking/" 
				+
				props.booking.id,
				reqBody
			);
			setLoading(false);
			props.onHide();
			message.success("Driver and Car selected successfully!");
			navigate("/adminpanel/bookings");
		} catch (err) { }
	};
	async function fetchData(p: any, t: any) {
		setIsLoading(true);

		try {
			const response = await axios.get(API.BASE_URL + API.GET_CARS_LOCATION + `?order=DESC&page=${p}&take=${t}`);

			setData(response?.data?.data);
			setIsLoading(false);
		} catch (error) {
			setIsLoading(false);
			console.error("Error:", error);
		}
	}
	const handleModalClose = () => {
		setModalShow(false);
	};
	const handleModalSuccess = () => {
		fetchData(page, take);
		setModalShow(false);
	};
	return (
		<Modal open={props.show} onCancel={props.onHide} width={1000}>
			<div>
				<h5 style={{ textAlign: "center" }}>Pick a Best Car</h5>
				<DataTable data={data} setSelectedRow={(item: any) => setSelectedRow(item)} selectedRow={selectedRow} />
				<div style={{ display: "flex", justifyContent: "end" }}>
					<Button
						style={{
							backgroundColor: "green",
							border: "none",
							borderRadius: "4px",
							height: "35px",
							color: "#ffff",
						}}
						loading={loading}
						onClick={DriverAndCarUpdate}>
						Save & Continue
					</Button>
				</div>
			</div>
			<AddCarsModal
				show={modalShow}
				hide={handleModalClose}
				onSuccess={handleModalSuccess}
			/>
		</Modal>
	);
}

export default CarModal;
