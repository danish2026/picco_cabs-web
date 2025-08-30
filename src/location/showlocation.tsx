import { AutoComplete, Input, Spin } from "antd";
import { useState, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { LoadingOutlined } from "@ant-design/icons";
function AutoCompleteLocationInput({ onCancel, onLocationSelect }: any) {
  const [options, setOptions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const locationAutoComplete = async () => {
    setIsLoading(true);
    setOptions([
      { value: "Location 1", key: "1" },
      { value: "Location 2", key: "2" },
    ]);
    setIsLoading(false);
  };
  const getLocation = async (option: any) => {
    onCancel();
    setIsLoading(true);
    const lat = 25.204849; 
    const lng = 55.270782; 
    
    onLocationSelect({
      latitude: lat,
      longitude: lng,
      full_address: option.value,
    });
    setIsLoading(false);
  };
  useEffect(() => {
    locationAutoComplete();
  }, []);
  return (
    <AutoComplete
      options={options}
      onChange={() => locationAutoComplete()}
      onSelect={getLocation}
    >
      <Input
        size="large"
        placeholder="Search for area or street name"
        prefix={
          isLoading ? (
            <Spin indicator={<LoadingOutlined spin />} />
          ) : (
            <CiSearch />
          )
        }
      />
    </AutoComplete>
  );
}
export default AutoCompleteLocationInput;

