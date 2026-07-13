import React, { useState } from "react";
import useAuth from "../auth/useAuth";
import LoginPanel from "./LoginPanel";

export default function LoginPage() {
  const { login, authLoading, authError, clearAuthError } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const updateUsername = (value) => {
    if (authError) {
      clearAuthError();
    }
    setUsername(value);
  };

  const updatePassword = (value) => {
    if (authError) {
      clearAuthError();
    }
    setPassword(value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (authLoading) {
      return;
    }

    const trimmedUsername = username.trim();

    if (!trimmedUsername || !password) {
      return;
    }

    const success = await login(trimmedUsername, password);

    if (success) {
      setPassword("");
    }
  };

  return (
    <LoginPanel
      username={username}
      password={password}
      onUsernameChange={updateUsername}
      onPasswordChange={updatePassword}
      onSubmit={handleSubmit}
      loading={authLoading}
      error={authError}
    />
  );
}
