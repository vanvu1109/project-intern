export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
};
export const authService = {
  login(data: { username: string; password: string }) {
    return new Promise<{ data: LoginResponse }>((resolve, reject) => {
      setTimeout(() => {
        if (data.username === "admin" && data.password === "123456") {
          resolve({
            data: {
              access_token: "fake-access-token-123",
              refresh_token: "fake-refresh-token-456",
              expires_in: 3600,
            },
          });
        } else {
          reject(new Error("Sai tài khoản hoặc mật khẩu"));
        }
      }, 800); // giả lập delay API
    });
  },
};



