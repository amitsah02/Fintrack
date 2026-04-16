import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img src="/media/images/fintrack1.jpeg" style={{ width: "50%" }} alt="Fintrack logo" />
            <p>
              &copy; 2026, Fintrack Broking Ltd. All rights reserved.
            </p>
          </div>

          <div className="col">
            <p>Company</p>
            <a href="">About</a> <br />
            <a href="">Products</a> <br />
            <a href="">Pricing</a> <br />
            <a href="">Referral programme</a> <br />
            <a href="">Careers</a> <br />
            <a href="">Fintrack.tech</a> <br />
            <a href="">Press & media</a> <br />
            <a href="">Fintrack Cares (CSR)</a> <br />
          </div>

          <div className="col">
            <p>Support</p>
            <a href="">Contact</a> <br />
            <a href="">Support portal</a> <br />
            <a href="">F-Connect blog</a> <br />
            <a href="">List of charges</a> <br />
            <a href="">Downloads & resources</a> <br />
          </div>

          <div className="col">
            <p>Account</p>
            <a href="">Open an account</a> <br />
            <a href="">Fund transfer</a> <br />
            <a href="">60 day challenge</a> <br />
          </div>
        </div>

        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Fintrack Broking Ltd.: Member of NSE & BSE – SEBI Registration no.: INZ000031633.
            CDSL: Depository services through Fintrack Securities Pvt. Ltd. – SEBI Registration no.:
            IN-DP-100-2015. Commodity Trading through Fintrack Commodities Pvt. Ltd. MCX: 46025 –
            SEBI Registration no.: INZ000038238.
            <br />
            <strong>Registered Address:</strong> Fintrack Broking Ltd., Bhilai, Chhattisgarh, India.
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal.
            Mandatory details for filing complaints: Name, PAN, Address, Mobile Number, Email ID.
            Benefits: Effective communication & speedy redressal of grievances.
          </p>

          <p>
            Investments in securities market are subject to market risks;
            read all related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorized transactions in your account. Update your
            mobile number & email ID with your stock broker. Receive SMS/email
            directly from exchange at the end of the day for your transactions.
          </p>

          <p>
            We do not provide stock tips and we have not authorized anyone to
            trade on behalf of others. If anyone claims to be from Fintrack and
            offers trading services, report immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
