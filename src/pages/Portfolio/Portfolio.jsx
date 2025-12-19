import { useState } from 'react';

import img from '/src/assets/port1.png';
import img2 from '/src/assets/port2.png';
import img3 from '/src/assets/port3.png';

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  const portfolioItems = [
    { id: 1, img: img },
    { id: 2, img: img2 },
    { id: 3, img: img3 },
    { id: 4, img: img },
    { id: 5, img: img2 },
    { id: 6, img: img3 },
  ];

  return (
    <>
      <div className="portfolio bg-white">
        <div className="text-black text-center pt-4">
          <h2 className="text-uppercase mb-3 fs-1 fw-bolder">
            portfolio component
          </h2>

          <div className="d-flex align-items-center justify-content-center mb-3">
            <div className="line me-3 bg-black"></div>
            <i className="fa-solid fa-star mx-2"></i>
            <div className="line ms-3 bg-black"></div>
          </div>
        </div>

        <div className="container py-5">
          <div className="row g-5">
            {portfolioItems.map((item) => (
              <div key={item.id} className="col-lg-4 col-md-6">
                <div
                  className="rounded-3 overflow-hidden position-relative"
                  role="button"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedImage(item.img)}
                >
                  <img
                    className="w-100 rounded"
                    src={item.img}
                    alt="portfolio"
                  />

                  <div className="layer position-absolute start-0 top-0 w-100 h-100 d-flex justify-content-center align-items-center">
                    <i className="plus text-white fa-solid fa-plus fa-6x d-none"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {selectedImage && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(44, 62, 80, 0.9)' }}
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content bg-transparent border-0">
              <div className="modal-body p-0 d-flex justify-content-center">
                <img
                  src={selectedImage}
                  alt="portfolio full"
                  className="img-fluid rounded"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
