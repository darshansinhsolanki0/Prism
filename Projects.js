import React from "react";

function Projects() {
  return (
    <div className="bg-primary text-white py-5">
      <div className="container">
        <div className="text-center mb-5">
          <p className="mb-1">OUR PROJECTS</p>
          <h2 className="fw-bold">See What We Have Completed Recently</h2>
        </div>

        <div
          id="projectCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="row text-center">
                <div className="col">
                  <img
                    src="project1.jpg"
                    className="d-block w-100"
                    alt="p1"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-danger text-white p-2">
                    Tppaz Group of Company
                  </div>
                </div>
                <div className="col">
                  <img
                    src="project2.jpg"
                    className="d-block w-100"
                    alt="p2"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-primary text-white p-2">
                    Kids City Project
                  </div>
                </div>
                <div className="col">
                  <img
                    src="project3.jpg"
                    className="d-block w-100"
                    alt="p3"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-danger text-white p-2">Reinforce Engg</div>
                </div>
                <div className="col">
                  <img
                    src="project4.jpg"
                    className="d-block w-100"
                    alt="p4"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-primary text-white p-2">
                    Piyush Palace Hotel
                  </div>
                </div>
                <div className="col">
                  <img
                    src="project5.jpg"
                    className="d-block w-100"
                    alt="p5"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-danger text-white p-2">Rotomotive</div>
                </div>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="row text-center">
                <div className="col">
                  <img
                    src="project6.jpg"
                    className="d-block w-100"
                    alt="p6"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-danger text-white p-2">New Project 6</div>
                </div>
                <div className="col">
                  <img
                    src="project7.jpg"
                    className="d-block w-100"
                    alt="p7"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-primary text-white p-2">New Project 7</div>
                </div>
                <div className="col">
                  <img
                    src="project8.jpg"
                    className="d-block w-100"
                    alt="p8"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-danger text-white p-2">New Project 8</div>
                </div>
                <div className="col">
                  <img
                    src="project9.jpg"
                    className="d-block w-100"
                    alt="p9"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-primary text-white p-2">New Project 9</div>
                </div>
                <div className="col">
                  <img
                    src="project10.jpg"
                    className="d-block w-100"
                    alt="p10"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="bg-danger text-white p-2">New Project 10</div>
                </div>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#projectCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon bg-danger rounded-circle"
              aria-hidden="true"
            ></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#projectCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon bg-danger rounded-circle"
              aria-hidden="true"
            ></span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Projects;
