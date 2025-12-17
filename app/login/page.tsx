"use client";

import { useState } from "react";
import { Form, Input, Button, Card, Typography, message } from "antd";
import {
  UserOutlined,
  LockOutlined,
  CheckCircleOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import styles from "./login.module.scss";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";

const { Title, Text } = Typography;

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const loginMutation = useMutation({
    mutationFn: authAPI.login,
    onSuccess: (response) => {
      const { user, token } = response.data;
      login(user, token);
      message.success("Login successful!");
      router.push("/");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Login failed");
    },
  });

  const registerMutation = useMutation({
    mutationFn: authAPI.register,
    onSuccess: (response) => {
      const { user, token } = response.data;
      login(user, token);
      message.success("Registration successful!");
      router.push("/");
    },
    onError: (error: any) => {
      message.error(error.response?.data?.message || "Registration failed");
    },
  });

  const onFinish = (values: any) => {
    if (isRegister) {
      registerMutation.mutate(values);
    } else {
      loginMutation.mutate(values);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <Card className={styles.loginCard}>
        <div className={styles.logoSection}>
          <div className={styles.logo}>
            <CheckCircleOutlined />
          </div>
          <Title level={2}>Todo Manager</Title>
          <Text type="secondary">
            {isRegister ? "Create your account" : "Sign in to continue"}
          </Text>
        </div>

        <Form name="auth" onFinish={onFinish} layout="vertical" size="large">
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="john@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
          </Form.Item>

          {isRegister && (
            <>
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[{ required: true }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>

              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[{ required: true }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>
            </>
          )}

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loginMutation.isPending || registerMutation.isPending}
            >
              {isRegister ? "Register" : "Login"}
            </Button>
          </Form.Item>

          <Text
            type="secondary"
            style={{ cursor: "pointer", display: "block", textAlign: "center" }}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister
              ? "Already have an account? Sign in"
              : "Don't have an account? Create one"}
          </Text>
        </Form>
      </Card>
    </div>
  );
}
