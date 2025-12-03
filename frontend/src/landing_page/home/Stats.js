import React from "react";

function Stats() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h1 className="fs-2 mb-5">Trust with confidence</h1>

          <h2 className="fs-4">Customer-first approach</h2>
          <p className="text-muted">
            More than <strong>2 million users trust Fintrack</strong> for secure
            trading and long-term investing across equities, derivatives and mutual funds.
          </p>

          <h2 className="fs-4">No spam. No gimmicks.</h2>
          <p className="text-muted">
            No hype, spam, “gamification” or distracting push notifications.  
            A clean and powerful investing experience that lets you trade and invest at your own pace.
          </p>

          <h2 className="fs-4">The Fintrack ecosystem</h2>
          <p className="text-muted">
            Fintrack is not just a trading app — it is a complete investment ecosystem.  
            With powerful in-house tools and 30+ fintech integrations, users get a seamless platform for
            every stage of their financial journey.
          </p>

          <h2 className="fs-4">Improve your financial decisions</h2>
          <p className="text-muted">
            With smart nudges, portfolio insights and risk alerts, Fintrack doesn’t just enable transactions —
            it empowers you to make better and more informed financial decisions.
          </p>
        </div>

        <div className="col-6 p-5">
          <img src="media/images/ecosystem.png" style={{ width: "90%" }} alt="ecosystem" />

          <div className="text-center mt-3">
            <a href="#" className="mx-5" style={{ textDecoration: "none" }}>
              Explore our products{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>

            <a href="#" style={{ textDecoration: "none" }}>
              Try Fintrack demo{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
