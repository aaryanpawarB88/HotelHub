<<<<<<< HEAD

import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">

            <div className="col-lg-7">

              <p className="text-primary fw-bold">
                ONE NETWORK. MANY HOTELS.
              </p>

              <h1 className="display-3 fw-bold">
                Connecting Hotels,
                <span className="text-primary"> Empowering Hospitality.</span>
              </h1>

              <p className="lead mt-4">
                HOTEL HUB connects hotels to share resources,
                exchange surplus inventory, collaborate on workforce
                requirements and communicate in real time.
              </p>

              <div className="mt-4">
                <Link to="/register" className="btn btn-primary btn-lg me-3">
                  Join HOTEL HUB
                </Link>

                <Link to="/hotels" className="btn btn-outline-dark btn-lg">
                  Explore Hotels
                </Link>
              </div>

            </div>

            <div className="col-lg-5 text-center mt-5 mt-lg-0">
              <div className="hero-card">
                <h2>HOTEL HUB</h2>
                <p>Collaborate. Share. Grow.</p>
                <div className="network-icon">🏨 ↔ 🏨</div>
                <p className="text-muted">
                  A connected hospitality network
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">What HOTEL HUB Offers</h2>
          <p className="text-muted">
            A shared platform for better hotel collaboration.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card">
              <h3>📦 Stock Exchange</h3>
              <p>
                Hotels can offer surplus inventory and request
                products from connected hotels.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h3>👥 Shared Workforce</h3>
              <p>
                Hotels can coordinate staff availability and
                request additional workforce when required.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h3>💬 Communication</h3>
              <p>
                Hotels can communicate and receive important
                updates through one network.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;
=======

import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">

            <div className="col-lg-7">

              <p className="text-primary fw-bold">
                ONE NETWORK. MANY HOTELS.
              </p>

              <h1 className="display-3 fw-bold">
                Connecting Hotels,
                <span className="text-primary"> Empowering Hospitality.</span>
              </h1>

              <p className="lead mt-4">
                HOTEL HUB connects hotels to share resources,
                exchange surplus inventory, collaborate on workforce
                requirements and communicate in real time.
              </p>

              <div className="mt-4">
                <Link to="/register" className="btn btn-primary btn-lg me-3">
                  Join HOTEL HUB
                </Link>

                <Link to="/hotels" className="btn btn-outline-dark btn-lg">
                  Explore Hotels
                </Link>
              </div>

            </div>

            <div className="col-lg-5 text-center mt-5 mt-lg-0">
              <div className="hero-card">
                <h2>HOTEL HUB</h2>
                <p>Collaborate. Share. Grow.</p>
                <div className="network-icon">🏨 ↔ 🏨</div>
                <p className="text-muted">
                  A connected hospitality network
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">What HOTEL HUB Offers</h2>
          <p className="text-muted">
            A shared platform for better hotel collaboration.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card">
              <h3>📦 Stock Exchange</h3>
              <p>
                Hotels can offer surplus inventory and request
                products from connected hotels.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h3>👥 Shared Workforce</h3>
              <p>
                Hotels can coordinate staff availability and
                request additional workforce when required.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h3>💬 Communication</h3>
              <p>
                Hotels can communicate and receive important
                updates through one network.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;
>>>>>>> origin/main
