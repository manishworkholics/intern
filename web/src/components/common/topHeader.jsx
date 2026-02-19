const TopHeader = () => {
  return (
    <>
      <div className="conatiner bg-danger text-white px-3 py-1">
        <div className="ms-3">{new Date().toLocaleDateString("en-GB")}</div>
      </div>
    </>
  );
};

export default TopHeader;
