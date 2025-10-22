"use client";
import { ReactNode } from "react";

interface PhoneSimulatorProps {
  children: ReactNode;
}

export function PhoneSimulator({ children }: PhoneSimulatorProps) {
  return (
    <div className="phone-container">
      {/* iPhone 14 Pro Max Style */}
      <div className="phone-frame">
        {/* Dynamic Island */}
        <div className="dynamic-island">
          <div className="dynamic-island-camera"></div>
        </div>
        
        {/* Status Bar */}
        <div className="status-bar">
          <div className="status-left">
            <span className="time">9:41</span>
          </div>
          <div className="status-right">
            <div className="signal-bars">
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
            </div>
            <div className="wifi-icon">📶</div>
            <div className="battery">
              <div className="battery-level"></div>
            </div>
          </div>
        </div>

        {/* App Content */}
        <div className="phone-screen apaisant-bg">
          <div className="phone-safe-area">
            {children}
          </div>
        </div>

        {/* Home Indicator */}
        <div className="home-indicator"></div>
      </div>

      <style jsx>{`
        .phone-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
        }

        .phone-frame {
          width: 375px;
          height: 812px;
          background: #1a1a1a;
          border-radius: 40px;
          padding: 8px;
          box-shadow: 
            0 0 0 2px #333,
            0 20px 40px rgba(0, 0, 0, 0.3),
            inset 0 0 0 1px rgba(255, 255, 255, 0.1);
          position: relative;
        }

        .dynamic-island {
          position: absolute;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          width: 126px;
          height: 30px;
          background: #000;
          border-radius: 20px;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dynamic-island-camera {
          width: 8px;
          height: 8px;
          background: #333;
          border-radius: 50%;
        }

        .status-bar {
          position: absolute;
          top: 50px;
          left: 20px;
          right: 20px;
          height: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 10;
          color: white;
          font-size: 14px;
          font-weight: 600;
        }

        .status-right {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .signal-bars {
          display: flex;
          gap: 2px;
          align-items: end;
        }

        .bar {
          width: 3px;
          background: white;
          border-radius: 1px;
        }

        .bar:nth-child(1) { height: 4px; }
        .bar:nth-child(2) { height: 6px; }
        .bar:nth-child(3) { height: 8px; }
        .bar:nth-child(4) { height: 10px; }

        .wifi-icon {
          font-size: 12px;
        }

        .battery {
          width: 24px;
          height: 12px;
          border: 1px solid white;
          border-radius: 2px;
          position: relative;
        }

        .battery::after {
          content: '';
          position: absolute;
          right: -3px;
          top: 3px;
          width: 2px;
          height: 6px;
          background: white;
          border-radius: 0 1px 1px 0;
        }

        .battery-level {
          position: absolute;
          left: 1px;
          top: 1px;
          width: 18px;
          height: 8px;
          background: #4ade80;
          border-radius: 1px;
        }

        .phone-screen {
          width: 100%;
          height: 100%;
          border-radius: 32px;
          overflow: hidden;
          position: relative;
        }

        .phone-safe-area {
          position: absolute;
          inset: 0;
          padding-top: 76px; /* status + marge */
          padding-bottom: 34px; /* home indicator */
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        .home-indicator {
          position: absolute;
          bottom: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 134px;
          height: 5px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
        }

        @media (max-width: 480px) {
          .phone-container {
            padding: 1rem;
          }
          
          .phone-frame {
            width: 100%;
            max-width: 375px;
            height: 100vh;
            max-height: 812px;
            border-radius: 0;
            padding: 0;
          }
          
          .phone-screen {
            border-radius: 0;
          }
          
          .dynamic-island {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
