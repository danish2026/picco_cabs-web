// import { Button, Modal } from "antd";
//  import { useState } from "react";
//  import MapPicker from "react-google-map-picker";
//  import { useAppDispatch, useAppSelector } from "@/redux/hooks";
//   import { storeLocation } from "@/redux/slice/locationSlice";
//  import { API } from "@/config/api";
//  const ChooseLocationModal = ({ open, modalClose, onLocationSelect }: any) => {
//     const dispatch = useAppDispatch();
//    const { latitude, longitude } = useAppSelector((state) => state.location);
//     const [isLoading, setIsLoading] = useState(false);
//    const [error, setError] = useState<any>(null);
//     const [zoom, setZoom] = useState(10);
//    const [defaultLocation, setDefaultLocation] = useState({
//      lat: latitude || 10.8505,  Kerala default latitude
//      lng: longitude || 76.2711,  Kerala default longitude
//    });
//     Handle location change from the map
//    function handleChangeLocation(lat: any, lng: any) {
//      setDefaultLocation({ lat, lng });
//      getLocation(lat, lng);
//    }
//     Fetch location and store in Redux and notify parent
//    function getLocation(lat: number, long: number) {
//       setIsLoading(true);
//      fetchLocationDetails(lat, long);
//    }
//    const fetchLocationDetails = async (lat: number, long: number) => {
//      try {
//        const url = `${API.GET_LOCATION}?latlng=${lat},${long}&key=${API.GGL_TOKEN}`;
//        const response = await fetch(url);
//        const data = await response.json();
//        if (data.status === "OK") {
//          const locationData = data.results[0];
//          const addressComponents = locationData.address_components;
//           Extract details from the API response
//          const locationObj = {
//            latitude: lat,
//            longitude: long,
//            full_address: locationData.formatted_address,
//            city:
//              addressComponents.find((comp: any) =>
//                comp.types.includes("locality")
//              )?.long_name ||
//              addressComponents.find((comp: any) =>
//                comp.types.includes("administrative_area_level_2")
//              )?.long_name ||
//              addressComponents.find((comp: any) =>
//                comp.types.includes("administrative_area_level_1")
//              )?.long_name ||
//              "",
//            state:
//              addressComponents.find((comp: any) =>
//                comp.types.includes("administrative_area_level_1")
//              )?.long_name || "",
//            country:
//              addressComponents.find((comp: any) =>
//                comp.types.includes("country")
//              )?.long_name || "",
//          };
//           Send the location data to parent component
//          onLocationSelect(locationObj);
//           setIsLoading(false);
//        } else {
//          setError("Failed to get location details.");
//           setIsLoading(false);
//        }
//      } catch (err: any) {
//        setError(err.message || "Failed to fetch location details.");
//         setIsLoading(false);
//      }
//    };
//     Fetch current location when clicked
//    const handleUseCurrentLocation = () => {
//      if (navigator.geolocation) {
//        navigator.geolocation.getCurrentPosition(
//          (position) => {
//            const { latitude, longitude } = position.coords;
//            setDefaultLocation({ lat: latitude, lng: longitude });
//            getLocation(latitude, longitude);
//          }
//           (error) => {
//             setError("Failed to get current location");
//              setIsLoading(false);
//           }
//        );
//      } else {
//        setError("Geolocation is not supported by this browser.");
//      }
//    };
//    return (
//      <Modal
//        title="Choose Location"
//        open={open}
//        cancelButtonProps={{ style: { display: "none" } }}
//        okButtonProps={{ style: { display: "none" } }}
//        closable={false}
//      >
//        <MapPicker
//           zoom={zoom}
//          style={{ height: "200px" }}
//          onChangeLocation={handleChangeLocation}
//          defaultLocation={defaultLocation}
//          apiKey={API.GGL_TOKEN}
//        />
//        <div>
//          <Button
//            onClick={handleUseCurrentLocation}
//            className="min-w-min h-[40px] p-[5px] text-sm mt-4"
//          >
//            Use My Current Location
//          </Button>
//        </div>
//        <div className="w-full flex justify-end items-end">
//          <Button onClick={() => modalClose(false)}>Skip</Button>
//        </div>
//        {error && <div>{error}</div>}
//      </Modal>
//    );
//  };
//  export default ChooseLocationModal;
