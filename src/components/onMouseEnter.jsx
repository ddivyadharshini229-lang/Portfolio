const OnMouseEnter = () => {

  const handleMouseEnter = () => {
    alert("Mouse Entered!");
  };

  return (
    <h1 onMouseEnter={handleMouseEnter}>
      Move Mouse Here
    </h1>
  );
};

export default OnMouseEnter;