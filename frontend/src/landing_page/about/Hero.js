import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          We redefined the digital trading experience in India
          <br />
          And now, we continue to push boundaries with innovation and technology.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            Fintrack was founded with a simple vision — to remove the barriers that
            traders and investors face in India in terms of cost, transparency and
            access to modern trading technology.
          </p>
          <p>
            With our transparent pricing model and cutting-edge trading platforms,
            Fintrack has rapidly become one of the most trusted stockbroking
            platforms in India.
          </p>
          <p>
            Millions of users place orders every day using our secure trading
            ecosystem — contributing significantly to the growing retail
            participation in Indian financial markets.
          </p>
        </div>

        <div className="col-6 p-5">
          <p>
            Along with world-class trading tools, Fintrack strongly focuses on
            financial education and investor empowerment through open learning
            initiatives.
          </p>
          <p>
            Our fintech partnerships and technology programs continue to support
            innovation and help shape the future of the Indian capital markets.
          </p>
          <p>
            We are constantly building, improving and experimenting — stay updated
            with the latest releases and announcements on our blog and media
            highlights.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
