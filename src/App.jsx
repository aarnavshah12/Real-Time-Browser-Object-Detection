import { useRef, useState } from "react";
import { connectors, webrtc, streams } from "@roboflow/inference-sdk";

const API_KEY = import.meta.env.VITE_ROBOFLOW_API_KEY;
const WORKSPACE = "aarnavs-space";
const WORKFLOW_ID = "custom-workflow-21";

export default function App() {
  const videoRef = useRef(null);
  const connectionRef = useRef(null);
  const [isLive, setIsLive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  async function start() {
    setIsConnecting(true);
    try {
      const connector = connectors.withApiKey(API_KEY, {
        serverUrl: "/roboflow-api"
      });
      const stream = await streams.useCamera({
        video: { width: 1280, height: 720 }
      });
      connectionRef.current = await webrtc.useStream({
        source: stream,
        connector,
        wrtcParams: {
          workspaceName: WORKSPACE,
          workflowId: WORKFLOW_ID,
          streamOutputNames: ["label_visualization_output"],
          processingTimeout: 3600,
          requestedPlan: "webrtc-gpu-medium",
          requestedRegion: "us"
        }
      });
      videoRef.current.srcObject = await connectionRef.current.remoteStream();
      setIsLive(true);
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    } finally {
      setIsConnecting(false);
    }
  }

  function stop() {
    connectionRef.current?.cleanup();
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsLive(false);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Webcam Stream</h1>
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={isLive ? stop : start}
          disabled={isConnecting}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: isConnecting ? "not-allowed" : "pointer",
            background: isLive ? "#ff4444" : "#44aa44",
            color: "white",
            border: "none",
            borderRadius: "4px",
            opacity: isConnecting ? 0.6 : 1
          }}
        >
          {isConnecting ? "Connecting..." : isLive ? "Stop" : "Start"}
        </button>
      </div>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "100%",
          maxWidth: "800px",
          border: "1px solid #ccc",
          borderRadius: "4px"
        }}
      />
    </div>
  );
}
