import { useState } from "react";

const OnChange = () => {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <>
      <input
        type="text"
        placeholder="Enter Name"
        onChange={handleChange}
      />

      <h2>{name}</h2>
    </>
  );
};

export default OnChange;