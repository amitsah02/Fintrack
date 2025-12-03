import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/Amit sah.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
            alt="Founder"
          />
          <h4 className="mt-5">Amit Kumar Sah</h4>
          <h6>Founder & CEO — Fintrack</h6>
        </div>

        <div className="col-6 p-3">
          <p>
            Amit founded <b>Fintrack</b> with a mission to make investing and trading 
            simpler, transparent, and affordable for everyone. Before starting 
            Fintrack, he spent several years understanding the problems that retail
            traders face with traditional brokers.
          </p>

          <p>
            Today, Fintrack is building a powerful ecosystem of modern trading and 
            investing tools designed for the next generation of Indian investors.
          </p>

          <p>
            Apart from work, Amit is passionate about technology, financial literacy,
            and building products that empower people to grow their wealth.
          </p>

          <p>
            Connect on{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              LinkedIn
            </a>{" "}
            /{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Blog
            </a>{" "}
            /{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
