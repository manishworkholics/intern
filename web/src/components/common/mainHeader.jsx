const MainHeader = () => {
  return (
    <div className="container my-2">
      <div className="row">
        <div className="col-4">
          <h1>
            <img src="https://khulasafirst.com/uploads/1765859997004-qdzvvz-khulasa-logo_bff780506a8f5775b489.png" />
          </h1>
        </div>

        <div className="col-6 my-3">
          <div className="input-group">
            <input
              type="text"
              className="form-control border border-dark rounded-start"
              placeholder="Search"
              style={{
                borderRadius: "50px 0 0 300px",
                paddingLeft: "14px",
              }}
            />
            <button
              className="btn btn-danger border border-dark rounded-end"
              type="button"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
