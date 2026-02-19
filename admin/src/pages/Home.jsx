

const Home = () => {


  return (
    <>
      <h2 className="mb-4 fw-bold">Dashboard Overview</h2>

      <div className="row">

        {/* Card 1 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h6 className="text-muted">Total News</h6>
              <h3 className="fw-bold text-primary">120</h3>
              <p className="small text-muted">Published articles</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h6 className="text-muted">Total Categories</h6>
              <h3 className="fw-bold text-success">8</h3>
              <p className="small text-muted">Active categories</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h6 className="text-muted">Draft News</h6>
              <h3 className="fw-bold text-warning">15</h3>
              <p className="small text-muted">Pending review</p>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Home;
