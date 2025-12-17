"use client";

import React from "react";
import { Modal, Button, Space } from "antd";
import { ClockCircleOutlined } from "@ant-design/icons";
import styles from "./InactivityWarning.module.scss";

interface InactivityWarningProps {
  visible: boolean;
  countdown: number;
  onStayLoggedIn: () => void;
  onLogout: () => void;
}

export const InactivityWarning: React.FC<InactivityWarningProps> = ({
  visible,
  countdown,
  onStayLoggedIn,
  onLogout,
}) => {
  return (
    <Modal
      open={visible}
      closable={false}
      maskClosable={false}
      className={styles.warningModal}
      title="Session Timeout Warning"
      footer={
        <Space
          size="middle"
          style={{ width: "100%", justifyContent: "center" }}
        >
          <Button size="large" onClick={onLogout}>
            Logout Now
          </Button>
          <Button type="primary" size="large" onClick={onStayLoggedIn}>
            Stay Logged In
          </Button>
        </Space>
      }
    >
      <div className={styles.warningContent}>
        <div className={styles.iconWrapper}>
          <ClockCircleOutlined />
        </div>
        <div className={styles.countdown}>{countdown}</div>
        <div className={styles.countdownLabel}>seconds remaining</div>
        <p className={styles.message}>
          You've been inactive for a while. Your session will expire soon. Click
          "Stay Logged In" to continue working.
        </p>
      </div>
    </Modal>
  );
};
