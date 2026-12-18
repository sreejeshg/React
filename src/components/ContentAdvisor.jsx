import { useEffect, useRef, useState } from "react";

const IMS_CLIENT_ID = "aemcs-deloitte-digitalengage-assetselector";

const IMS_SCOPE =
  "AdobeID,openid,additional_info.projectedProductContext,read_organizations";
const REDIRECT_URL = "https://31a0d146-8411-4c45-8df6-f0240ccc085e\.ctfcloud\.net";

export default function ContentAdvisor() {
  const containerRef = useRef(null);
  const initialized = useRef(false);
  const [status, setStatus] = useState("Initializing Content Advisor...");

  useEffect(() => {
    if (initialized.current || !containerRef.current) return;

    const advisor = window.PureJSSelectors;

    if (!advisor?.renderContentAdvisorWithAuthFlow) {
      setStatus("Content Advisor library not loaded.");
      return;
    }

    initialized.current = true;

    try {
      advisor.registerContentAdvisorAuthService({
        imsClientId: IMS_CLIENT_ID,
        imsScope: IMS_SCOPE,
        redirectUrl: REDIRECT_URL,
      });

      advisor.renderContentAdvisorWithAuthFlow(
        containerRef.current,
        {
          imsOrg: null,

          handleSelection: (assets) => {
            console.log("Selected AEM assets:", assets);
          },
        }
      );

      setStatus("Content Advisor initialized.");
    } catch (error) {
      console.error("Content Advisor error:", error);
      setStatus(`Initialization failed: ${error.message}`);
    }
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Adobe Content Advisor POC</h2>

      <p>{status}</p>

      <div
        ref={containerRef}
        style={{
          minHeight: "500px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}