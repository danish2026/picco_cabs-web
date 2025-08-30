import API from "../config/api";

 export const CURRENT_LOCATION = async (lat: number, long: number) => {
    return new Promise(async (resolve, reject) => {
      try {
        const url =
          API.GET_LOCATION + `?latlng=${lat},${long}&key=${API.GGL_TOKEN}`;
        const locationObj: any = {};
        locationObj.latitude = lat;
        locationObj.longitude = long;
        if (lat && long) {
          fetch(url, {
            method: "get",
            headers: {
              Accept: "application/json",
            },
          })
            .then((response) => {
              return response.json();
            })
            .then((response) => {
              if (response?.status === "OK") {
                response.results?.map((item: any) => {
                  item?.address_components?.map((address_component: any) => {
                    if (address_component.types?.includes("plus_code")) {
                      locationObj.plus_code = address_component?.long_name;
                    }
                    if (address_component.types?.includes("country")) {
                      locationObj.country = address_component?.long_name;
                    }
                    if (address_component.types?.includes("postal_code")) {
                      locationObj.postal_code = address_component?.long_name;
                    }
                    if (
                      address_component.types?.includes(
                        "administrative_area_level_1"
                      )
                    ) {
                      locationObj.state = address_component?.long_name;
                    }
                    if (
                      address_component.types?.includes(
                        "administrative_area_level_4"
                      )
                    ) {
                      locationObj.taluk = address_component?.long_name;
                    }
                    if (address_component.types?.includes("street_address")) {
                      locationObj.street_address = address_component?.long_name;
                    }
                    if (
                      address_component.types?.includes(
                        "administrative_area_level_3"
                      )
                    ) {
                      locationObj.district = address_component?.long_name;
                    }
                    if (address_component.types?.includes("route")) {
                      locationObj.route = address_component?.long_name;
                    }
                    if (address_component.types?.includes("locality")) {
                      locationObj.locality = address_component?.long_name;
                    }
                    if (
                      address_component.types?.includes("sublocality") ||
                      address_component.types?.includes("sublocality_level_1")
                    ) {
                      locationObj.subLocality = address_component?.long_name;
                    }
                  });
                  if (item.types?.includes("premise")) {
                    locationObj.premise = item?.formatted_address;
                  }
                  if (item.types?.includes("street_address")) {
                    locationObj.street_address = item?.formatted_address;
                  }
                });
                resolve({ data: locationObj, status: true });
              } else {
                reject("Failed to Get Location");
              }
            })
            .catch((err) => {
              reject(err);
            });
        } else {
          reject("Please provide valid latitude and longitude");
        }
      } catch (err) {
        reject(err);
      }
    });
  };
  
  
  export const AUTO_COMPLETE = async (value: string) => {
    return new Promise((resolve, reject) => {
      const postUrl = `${"https://digigold-server.bairuhatech.com/"}google-proxy/autocomplete/`;
      const url = `${API.GET_AUTOCOMPLETE}?input=${value}&key=${API.GGL_TOKEN}`;
      try {
        if (value) {
          fetch(postUrl, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ url }),
          })
            .then((response) => {
              return response.json();
            })
            .then((result) => resolve(result))
            .catch((error) => reject(error));
        }
      } catch (err) {
        reject(err);
      }
    });
  };
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  