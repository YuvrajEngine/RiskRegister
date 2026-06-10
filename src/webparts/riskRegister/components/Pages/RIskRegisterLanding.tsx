import * as React from "react";
import sonaLogo from "../../assets/Images/SonaLogo.jpg";
import userLogo from "../../assets/Images/userLogo.png";
import { IRiskRegisterProps } from "../IRiskRegisterProps";
import VendorMasterOps, { IVendorMasterData } from "../../services/BAL/VendorMaster";
import SupplierMasterOps, { ISupplierMasterData } from "../../services/BAL/SupplierMaster";
import "./CSS/RiskRegisterLanding.scss";

const RiskRegisterLanding: React.FC<IRiskRegisterProps> = (props) => {
  const vendorMasterOps = React.useMemo(() => VendorMasterOps(), []);
  const supplierMasterOps = React.useMemo(() => SupplierMasterOps(), []);

  const [isLoading, setIsLoading] = React.useState(false);
  const [isLoadingQuestions, setIsLoadingQuestions] = React.useState(false);
  const [vendorList, setVendorList] = React.useState<IVendorMasterData[]>([]);
  const [selectedVendorId, setSelectedVendorId] = React.useState<number | null>(null);
  const [vendorData, setVendorData] = React.useState<IVendorMasterData | null>(null);
  const [selectedBusinessUnit, setSelectedBusinessUnit] = React.useState<string>("");
  const [questionnaireTypeList, setQuestionnaireTypeList] = React.useState<string[]>([]);
  const [selectedQuestionnaireType, setSelectedQuestionnaireType] = React.useState<string>("");
  const [questionnaireData, setQuestionnaireData] = React.useState<ISupplierMasterData[]>([]);
  const [showQuestionnaire, setShowQuestionnaire] = React.useState(false);
  const [responses, setResponses] = React.useState<{ [sn: string]: string }>({});
  const [attachments, setAttachments] = React.useState<{ [sn: string]: File | null }>({});

  React.useEffect(() => {
    fetchVendors();
    fetchQuestionnaireTypes();
  }, []);

  const fetchVendors = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await vendorMasterOps.getVendorMasterData("", "VendorName", props);
      setVendorList(response);
    } catch (error) {
      console.error("Fetch vendors error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchQuestionnaireTypes = async (): Promise<void> => {
    try {
      const response = await supplierMasterOps.getSupplierMasterData("", "Id", props);
      const unique = Array.from(
        new Set(
          response
            .map((item: any) => item.QuestionnaireType?.Title)
            .filter((title: string) => !!title)
        )
      ) as string[];
      setQuestionnaireTypeList(unique);
    } catch (error) {
      console.error("Fetch questionnaire types error:", error);
    }
  };

  const handleVendorChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const id = Number(e.target.value);
    setSelectedVendorId(id || null);
    const found = vendorList.find((v) => v.Id === id) || null;
    setVendorData(found);
  };

  const handleViewQuestionnaire = async (): Promise<void> => {
    setIsLoadingQuestions(true);
    setShowQuestionnaire(false);
    try {
      const response = await supplierMasterOps.getSupplierMasterData(
        `QuestionnaireType/Title eq '${selectedQuestionnaireType}'`,
        "SN",
        props
      );
      setQuestionnaireData(response);
      setResponses({});
      setAttachments({});
      setShowQuestionnaire(true);
    } catch (error) {
      console.error("Fetch questionnaire error:", error);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleResponseChange = (sn: string, value: string): void => {
    setResponses((prev) => ({ ...prev, [sn]: value }));
  };

  const handleAttachmentChange = (sn: string, file: File | null): void => {
    setAttachments((prev) => ({ ...prev, [sn]: file }));
  };

  const groupedBySection = React.useMemo(() => {
    const groups: { [section: string]: ISupplierMasterData[] } = {};
    questionnaireData.forEach((item) => {
      const section = item.SECTIONType || "Other";
      if (!groups[section]) groups[section] = [];
      groups[section].push(item);
    });
    return groups;
  }, [questionnaireData]);

  const isNumberType = (sn: string): boolean => {
    const item = questionnaireData.find((q) => q.SN === sn);
    return item?.Weight?.toLowerCase() === "number";
  };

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
          <div className="page-header">
            <h2 className="page-title">Supplier Risk Register</h2>
          </div>

          {/* VENDOR INFO */}
          <div className="form-container">
            <div className="section-heading">TISAX-Based Supplier Questionnaire</div>

            <div className="vendor-meta-grid">

              <div className="vendor-meta-row">
                <div className="rr-field">
                  <label>Vendor <span className="required">*</span></label>
                  <select
                    className="rr-select"
                    value={selectedVendorId || ""}
                    onChange={handleVendorChange}
                    disabled={isLoading}
                  >
                    <option value="">{isLoading ? "Loading..." : "-- Select Vendor --"}</option>
                    {vendorList.map((v) => (
                      <option key={v.Id} value={v.Id}>{v.VendorName}</option>
                    ))}
                  </select>
                </div>
                <div className="rr-field">
                  <label>Vendor Code</label>
                  <input
                    type="text"
                    value={vendorData?.VendorCode || ""}
                    placeholder="Auto-filled"
                    disabled
                  />
                </div>
              </div>

              <div className="vendor-meta-row">
                <div className="rr-field">
                  <label>Contact Person</label>
                  <input
                    type="text"
                    value={vendorData?.ContactPerson || ""}
                    placeholder="Auto-filled"
                    disabled
                  />
                </div>
                <div className="rr-field">
                  <label>Email ID</label>
                  <input
                    type="email"
                    value={vendorData?.VendorEmailID || ""}
                    placeholder="Auto-filled"
                    disabled
                  />
                </div>
              </div>

              <div className="vendor-meta-row">
                <div className="rr-field">
                  <label>Business Unit <span className="required">*</span></label>
                  <select
                    className="rr-select"
                    value={selectedBusinessUnit}
                    onChange={(e) => setSelectedBusinessUnit(e.target.value)}
                    disabled={isLoading}
                  >
                    <option value="">-- Select Business Unit --</option>
                    <option value="DriveLine">DriveLine</option>
                  </select>
                </div>
                <div className="rr-field">
                  <label>Questionnaire Type <span className="required">*</span></label>
                  <select
                    className="rr-select"
                    value={selectedQuestionnaireType}
                    onChange={(e) => {
                      setSelectedQuestionnaireType(e.target.value);
                      setShowQuestionnaire(false);
                    }}
                    disabled={isLoading || questionnaireTypeList.length === 0}
                  >
                    <option value="">
                      {isLoading ? "Loading..." : "-- Select Questionnaire Type --"}
                    </option>
                    {questionnaireTypeList.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

            </div>
          </div>

          {/* VIEW QUESTIONNAIRE BUTTON */}
          <div className="bottom-btn-wrapper">
            <button
              className="submit-btn-new"
              onClick={handleViewQuestionnaire}
              disabled={!selectedVendorId || !selectedBusinessUnit || !selectedQuestionnaireType || isLoading || isLoadingQuestions}
            >
              {isLoadingQuestions ? "Loading..." : "View Questionnaire"}
            </button>
          </div>

          {/* QUESTIONNAIRE SECTIONS */}
          {showQuestionnaire && Object.keys(groupedBySection).map((section) => (
            <div className="form-container" key={section}>
              <div className="section-heading">{section}</div>
              <div className="questionnaire-table">
                <div className="q-table-header">
                  <span className="q-col-sn">S.N</span>
                  <span className="q-col-question">Question</span>
                  <span className="q-col-type">Response Type</span>
                  <span className="q-col-evidence">Evidence Required</span>
                  <span className="q-col-response">Response</span>
                </div>
                <div className="q-table-body">
                  {groupedBySection[section].map((row) => (
                    <div className="q-table-row" key={row.SN}>
                      <span className="q-col-sn">{row.SN}</span>
                      <span className="q-col-question">{row.Question}</span>
                      <span className="q-col-type">
                        {isNumberType(row.SN) ? "Number" : "Text"}
                      </span>
                      <span className="q-col-evidence">
                        <div className="attachment-wrapper">
                          <label className="attachment-label" htmlFor={`file-${row.SN}`}>
                            {attachments[row.SN] ? attachments[row.SN]!.name : "Choose File"}
                          </label>
                          <input
                            id={`file-${row.SN}`}
                            type="file"
                            className="q-file-input"
                            onChange={(e) =>
                              handleAttachmentChange(row.SN, e.target.files?.[0] || null)
                            }
                          />
                        </div>
                      </span>
                      <span className="q-col-response">
                        {isNumberType(row.SN) ? (
                          <input
                            type="number"
                            className="q-input"
                            placeholder="Enter value"
                            value={responses[row.SN] || ""}
                            onChange={(e) => handleResponseChange(row.SN, e.target.value)}
                          />
                        ) : (
                          <input
                            type="text"
                            className="q-input"
                            placeholder="Enter response"
                            value={responses[row.SN] || ""}
                            onChange={(e) => handleResponseChange(row.SN, e.target.value)}
                          />
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* SUBMIT / EXIT — shown only after questionnaire loads */}
          {/* {showQuestionnaire && (
            <div className="bottom-btn-wrapper">
              <button className="submit-btn-new">Submit</button>
              <button className="exit-btn">Exit</button>
            </div>
          )} */}

        </div>
      </div>
    </section>
  );
};

export default RiskRegisterLanding;