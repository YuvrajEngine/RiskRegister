import * as React from "react";
import { useHistory } from "react-router-dom";
import sonaLogo from "../../assets/Images/SonaLogo.jpg";
import userLogo from "../../assets/Images/userLogo.png";
import { IRiskRegisterProps } from "../../components/IRiskRegisterProps";
import "../Pages/CSS/RiskRegisterLanding.scss";

const RiskRegisterLanding: React.FC<IRiskRegisterProps> = (props) => {
  const history = useHistory();

  return (
    <section className="rr-wrapper">
      <div className="rr-main">
        {/* HEADER */}
        <div className="rr-header">
          <div className="header-left">
            <div className="company-logo">
              <img src={sonaLogo} alt="Company Logo" />
            </div>
          </div>
          <div className="header-right">
            <span className="user-name">{props.userDisplayName}</span>
            <div className="user-icon">
              <img src={userLogo} alt="User Logo" />
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="rr-body">
          {/* <div className="page-header">
            <h2 className="page-title">Supplier Risk Register</h2>
          </div> */}

          {/* VENDOR HEADER INFO */}
          <div className="form-container">
            <div className="section-heading">
              TISAX-Based Supplier Questionnaire
            </div>

            <div className="vendor-meta-grid">
              <div className="vendor-meta-row">
                <div className="rr-field">
                  <label>Vendor</label>
                  <input type="text" placeholder="Vendor Name" disabled />
                </div>
                <div className="rr-field">
                  <label>Vendor Code</label>
                  <input type="text" placeholder="Vendor Code" disabled />
                </div>
              </div>

              <div className="vendor-meta-row">
                <div className="rr-field">
                  <label>Business Unit</label>
                  <input type="text" placeholder="Business Unit" disabled />
                </div>
                <div className="rr-field">
                  <label>Contact Person</label>
                  <input type="text" placeholder="Contact Person" disabled />
                </div>
              </div>

              <div className="vendor-meta-row">
                <div className="rr-field">
                  <label>Email ID</label>
                  <input type="email" placeholder="Email ID" disabled />
                </div>
                <div className="rr-field">
                  <label>Questionnaire Type</label>
                  <input
                    type="text"
                    placeholder="Questionnaire Type"
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION A */}
          <div className="form-container">
            <div className="section-heading">
              Section A: General Information
            </div>
            <div className="questionnaire-table">
              <div className="q-table-header">
                <span className="q-col-sn">S.N</span>
                <span className="q-col-question">Question</span>
                <span className="q-col-type">Response Type</span>
                <span className="q-col-evidence">Evidence Required</span>
                <span className="q-col-response">Response</span>
              </div>
              <div className="q-table-body">
                {[
                  {
                    sn: 1,
                    question: "Company name and primary business activities",
                    type: "Text",
                    evidence: "Company profile",
                  },
                  {
                    sn: 2,
                    question: "Number of employees globally and locally",
                    type: "Number",
                    evidence: "Organization chart",
                  },
                  {
                    sn: 3,
                    question: "Years in business serving automotive sector",
                    type: "Number",
                    evidence: "Reference list",
                  },
                  {
                    sn: 4,
                    question: "Annual revenue (last 3 years)",
                    type: "Number",
                    evidence: "Financial statements",
                  },
                  {
                    sn: 5,
                    question:
                      "Geographic locations where services are delivered",
                    type: "Text",
                    evidence: "Location list",
                  },
                ].map((row) => (
                  <div className="q-table-row" key={row.sn}>
                    <span className="q-col-sn">{row.sn}</span>
                    <span className="q-col-question">{row.question}</span>
                    <span className="q-col-type">{row.type}</span>
                    <span className="q-col-evidence">{row.evidence}</span>
                    <span className="q-col-response">
                      {row.type === "Number" ? (
                        <input
                          type="number"
                          className="q-input"
                          placeholder="Enter value"
                        />
                      ) : (
                        <input
                          type="text"
                          className="q-input"
                          placeholder="Enter response"
                        />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION B PLACEHOLDER */}
          <div className="form-container">
            <div className="section-heading">
              Section B: Information Security
            </div>
            <p className="section-placeholder">
              Questions to be configured from list data.
            </p>
          </div>

          {/* SECTION C PLACEHOLDER */}
          <div className="form-container">
            <div className="section-heading">Section C: Data Protection</div>
            <p className="section-placeholder">
              Questions to be configured from list data.
            </p>
          </div>

          {/* SECTION D PLACEHOLDER */}
          <div className="form-container">
            <div className="section-heading">Section D: Compliance & Audit</div>
            <p className="section-placeholder">
              Questions to be configured from list data.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="bottom-btn-wrapper">
            <button className="submit-btn-new">Submit</button>
            <button
              className="exit-btn"
              onClick={() => history.push("/UserDashboard")}
            >
              Exit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RiskRegisterLanding;
