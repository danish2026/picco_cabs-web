import notfound from "../../assets/images/notfound.jpg";
import NavigationBar from "../navBar";
function NotFound() {
  return (
    <>
      <NavigationBar />
      <div
        style={{
          width: "100%",
          height: "90vh",
          backgroundColor: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <img src={notfound} style={{ width: "40%", height: "300px" }} />
        <h2>No Cars found</h2>
      </div>
    </>
  );
}

export default NotFound;
