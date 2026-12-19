import React, { useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useNavigate, Link, useSearchParams } from "react-router-dom"; // CHANGED
import api from "../api/axiosConfig";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // NEW
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    // NEW: backend needs at least one way to log in
    if (!values.email && !values.phoneNumber) {
      message.error("Enter an email or a phone number.");
      return;
    }
    setLoading(true);
    try {
      // CHANGED: one call. Role and branch come from the invite code on the server.
      await api.post("/auth/register", {
        name: values.name,
        email: values.email,
        phoneNumber: values.phoneNumber,
        password: values.password,
        code: values.code,
      });
      message.success("Account created! Please log in.");
      navigate("/login");
    } catch (error) {
      console.error(error);
      const status = error.response?.status;
      if (!error.response) {
        message.error("Cannot reach the server. Check your connection.");
      } else if (status === 409) {
        message.error("That email or phone number is already registered.");
      } else {
        message.error(
          error.response.data?.message ||
            "Registration failed. Check your code and details."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      <Card
        title="Join CAV Ledger"
        style={{ width: 400, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
      >
        <Form
          name="register_form"
          onFinish={onFinish}
          layout="vertical"
          initialValues={{ code: searchParams.get("code") || "" }} // NEW
        >
          <Form.Item
            label="Invite Code"
            name="code"
            normalize={(v) => v?.toUpperCase()}
            rules={[{ required: true, message: "Enter your invite code" }]}
          >
            <Input placeholder="Code from your director" />
          </Form.Item>

          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: "Please input your name!" }]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

          <Form.Item
            label="Email Address (optional if you use a phone number)"
            name="email"
            rules={[{ type: "email", message: "Enter a valid email" }]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Phone Number (optional if you use an email)"
            name="phoneNumber"
          >
            <Input placeholder="Enter your phone number" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please set a password!" },
              { min: 8, message: "At least 8 characters" }, // matches backend
            ]}
          >
            <Input.Password placeholder="Create a secure password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Register Account
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            Already have an account? <Link to="/login">Login here</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default RegisterPage;