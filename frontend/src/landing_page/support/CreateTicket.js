import React from "react";

function CreateTicket() {
  const topics = [
    {
      title: "Account Opening",
      items: [
        "Online Account Opening",
        "Offline Account Opening",
        "Company, Partnership & HUF Account",
        "NRI Account Opening",
        "Charges at Fintrack",
        "Fintrack IDFC FIRST Bank 3-in-1 Account",
        "Getting Started"
      ]
    },
    {
      title: "Trading & Platforms",
      items: [
        "Kite Web & Mobile",
        "Charting & Indicators",
        "Orders & Positions",
        "Holdings & Portfolio",
        "Trading Errors",
        "Common Troubleshooting"
      ]
    },
    {
      title: "Your Fintrack Account",
      items: [
        "Login / 2FA / Password Reset",
        "Email / Phone Update",
        "Profile / Nominee Update",
        "Account Freezing / Closure",
        "Security & Authentication Settings"
      ]
    }
  ];

  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 mb-4">To create a ticket, select a relevant topic</h1>

        {topics.map((topic, i) => (
          <div key={i} className="col-4 p-4">
            <h4>
              <i className="fa fa-plus-circle me-2" aria-hidden="true"></i>
              {topic.title}
            </h4>
            {topic.items.map((item, index) => (
              <p key={index} style={{ marginBottom: "4px" }}>
                <a href="#" style={{ textDecoration: "none", lineHeight: "2.2" }}>
                  {item}
                </a>
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
