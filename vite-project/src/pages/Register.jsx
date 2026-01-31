import React from "react";

function Register() {
  return (
    <div className="container py-5">
      <div className="row g-5 align-items-start mb-5">
        <div className="col-lg-7">
          <h2 className="fw-bold text-dark mb-3">
            Manage Projects With Ease –{" "}
            <span className="text-success">ProManage</span>
          </h2>

          <p className="text-muted fs-5 mb-4">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas
            consequatur laborum, natus optio autem temporibus similique atque
            rem. Expedita, ducimus?
          </p>

          <p className="text-muted fs-5 mb-4">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas
            consequatur laborum, natus optio autem temporibus similique atque
            rem. Expedita, ducimus?
          </p>

          <p className="text-muted fs-5 mb-4">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas
            consequatur laborum, natus optio autem temporibus similique atque
            rem. Expedita, ducimus?
          </p>

          <p className="text-muted fs-5 mb-4">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas
            consequatur laborum, natus optio autem temporibus similique atque
            rem. Expedita, ducimus?
          </p>

          <div className="d-flex gap-3 mt-5">
            <button className="btn btn-outline-success px-4 py-2">
              Learn More
            </button>
            <button className="btn btn-success px-4 py-2">Start Now</button>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="p-4 border rounded shadow-sm bg-white">
            <h4 className="text-center fw-bold mb-4">Register Now</h4>

            <form>
              <div className="mb-4">
                <label className="form-label fw-semibold">Full Name</label>
                <input type="text" className="form-control form-control-lg" />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control form-control-lg" />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Phone</label>
                <input type="number" className="form-control form-control-lg" />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Select Plan</label>
                <select className="form-control form-control-lg">
                  <option>Free Plan</option>
                  <option>Pro Plan</option>
                </select>
              </div>

              <button className="btn btn-success w-100 py-2 fs-5">
                Register Now
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <h3 className="fw-bold mb-3">Unlock Your Project Power</h3>
        <p className="text-muted fs-6 mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
          minima.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-3">
          <div className="card h-100 shadow-sm p-2">
            <img
              src="https://plus.unsplash.com/premium_photo-1661367947678-e61a5a019eed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c21hcnQlMjBwbGFubmluZ3xlbnwwfHwwfHx8MA%3D%3D"
              alt="Smart Planning"
              className="card-img-top card-img-fixed"
            />
            <div className="card-body">
              <h6 className="fw-bold mb-1">Smart Planning</h6>
              <p className="text-muted small mb-0">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card h-100 shadow-sm p-2">
            <img
              src="https://plus.unsplash.com/premium_photo-1682125248532-00da8c3530d2"
              alt="Creative Boards"
              className="card-img-top card-img-fixed"
            />
            <div className="card-body">
              <h6 className="fw-bold mb-1">Creative Boards</h6>
              <p className="text-muted small mb-0">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card h-100 shadow-sm p-2">
            <img
              src="https://plus.unsplash.com/premium_photo-1658506729016-b0beeebda208"
              alt="Collaboration"
              className="card-img-top card-img-fixed"
            />
            <div className="card-body">
              <h6 className="fw-bold mb-1">Collaboration</h6>
              <p className="text-muted small mb-0">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>
        </div>
          <div className="col-md-3">
          <div className="card h-100 shadow-sm p-2">
            <img
              src="https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWl8ZW58MHx8MHx8fDA%3D"
              alt="Collaboration"
              className="card-img-top card-img-fixed"
            />
            <div className="card-body">
              <h6 className="fw-bold mb-1">Ai Support</h6>
              <p className="text-muted small mb-0">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default Register;
