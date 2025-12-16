import React from "react";
import type { FormProps } from "antd";
import { Button, Checkbox, Form, Input } from "antd";
import { authService } from "@/services/user.auth.service";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/authStores/auth.store";
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";

type FieldType = {
  username?: string;
  password?: string;
  remember?: boolean;
};

const Login: React.FC = () => {

  const navigate = useNavigate();
  const setUser = useAuth((state) => state.setAuth);

  const loginMutation = useMutation({
  mutationFn: authService.login,
  onSuccess: (res) => {
    const { access_token, refresh_token, expires_in } = res.data;
    localStorage.setItem("refresh_token", refresh_token);
    setUser(access_token, expires_in, true);

    message.success("Login successfully!");

    setTimeout(() => navigate("/todolist"), 1000);
  },
  onError: (error) => {
    if (error instanceof Error) {
        message.error("Sai tài khoản hoặc mật khẩu");
    }
  },
});
  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    loginMutation.mutate({
        username: values.username!,
        password: values.password!,
  });
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="Username"
          name="username"
          rules={[{ required: true, message: "Please input your username!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType>
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item<FieldType> name="remember" valuePropName="checked">
          <Checkbox>Remember me</Checkbox>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loginMutation.isPending}>
            Submit
          </Button>
        </Form.Item>
      </Form>
      
    </div>
  );
};

export default Login;
