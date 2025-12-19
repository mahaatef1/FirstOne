export default function About() {
  return (
    <>
      <div className="about container text-white d-flex justify-content-center align-items-center py-5">
        <div className="text-center w-100">
          <h2 className="text-uppercase mb-3 fs-1 fw-bolder">About Component</h2>
          <div className="d-flex align-items-center justify-content-center mb-4">
            <div className="line me-3 bg-white"></div>
            <i className="fa-solid fa-star mx-2"></i>
            <div className="line ms-3 bg-white"></div>
          </div>
          <div className="row justify-content-center text-start px-3 px-md-0">
            <div className="col-md-5 mb-3 mb-md-0">
              <p>
                Freelancer is a free Bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
              </p>
            </div>
            <div className="col-md-5">
              <p>
                Freelancer is a free Bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
