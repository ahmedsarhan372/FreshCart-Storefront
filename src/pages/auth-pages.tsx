import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  registerSchema,
  changePasswordSchema,
  type LoginFormValues,
  type RegisterFormValues,
  type ChangePasswordFormValues,
  type ForgotFormValues,
} from "../schemas/auth.schema";
import {
  signin,
  signup,
  forgotPassword,
  verifyResetCode,
  resetPassword,
  changePassword,
} from "../api/auth.api";
import { errorMessage } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import { AuthField, AuthFrame, SignInFoot } from "../components/auth/AuthFrame";
function FeedbackError({ children }: { children: string }) {
  return children ? (
    <div className="error-box" role="alert">
      {children}
    </div>
  ) : null;
}
export function LoginPage() {
  const navigate = useNavigate(),
    { setUser } = useAuth(),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });
  const submit = handleSubmit(async (v) => {
    setBusy(true);
    setError("");
    try {
      const { data } = await signin(v);
      const auth = data.data || data;
      if (!auth.token || !auth.user) throw new Error("Sign in completed without a session token.");
      localStorage.setItem("freshcart_token", auth.token);
      setUser(auth.user);
      navigate("/", { replace: true });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  });
  return (
    <AuthFrame
      title="Welcome back."
      subtitle="Sign in to pick up where you left off."
      foot={<SignInFoot />}
    >
      <FeedbackError>{error}</FeedbackError>
      <form className="form" onSubmit={submit}>
        <AuthField
          label="Email address"
          name="email"
          register={register}
          error={errors.email?.message}
          placeholder="you@example.com"
        />
        <AuthField
          label="Password"
          name="password"
          type="password"
          register={register}
          error={errors.password?.message}
          placeholder="Your password"
        />
        <div className="form-row">
          <label className="check-label">
            <input type="checkbox" /> Keep me signed in
          </label>
          <Link to="/forgot-password" className="green-link">
            Forgot password?
          </Link>
        </div>
        <button className="button button-green submit" disabled={busy}>
          {busy ? "Signing in…" : "Sign in →"}
        </button>
      </form>
    </AuthFrame>
  );
}
export function RegisterPage() {
  const navigate = useNavigate(),
    { setUser } = useAuth(),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });
  const submit = handleSubmit(async (v) => {
    setBusy(true);
    setError("");
    try {
      const { data } = await signup(v);
      const auth = data.data || data;
      if (!auth.token || !auth.user)
        throw new Error("Account created without a session token. Please sign in.");
      localStorage.setItem("freshcart_token", auth.token);
      setUser(auth.user);
      navigate("/", { replace: true });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  });
  return (
    <AuthFrame
      title="Make yourself at home."
      subtitle="Create an account for a little more good."
      foot={
        <>
          Already have an account? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <FeedbackError>{error}</FeedbackError>
      <form className="form" onSubmit={submit}>
        <AuthField
          label="Your name"
          name="name"
          register={register}
          error={errors.name?.message}
          placeholder="e.g. Nour Hassan"
        />
        <AuthField
          label="Email address"
          name="email"
          register={register}
          error={errors.email?.message}
          placeholder="you@example.com"
        />
        <AuthField
          label="Phone number"
          name="phone"
          register={register}
          error={errors.phone?.message}
          placeholder="01xxxxxxxxx"
        />
        <AuthField
          label="Password"
          name="password"
          type="password"
          register={register}
          error={errors.password?.message}
          placeholder="At least 6 characters"
        />
        <AuthField
          label="Confirm password"
          name="rePassword"
          type="password"
          register={register}
          error={errors.rePassword?.message}
          placeholder="Re-enter your password"
        />
        <button className="button button-green submit" disabled={busy}>
          {busy ? "Creating account…" : "Create account →"}
        </button>
      </form>
    </AuthFrame>
  );
}
export function ForgotPasswordPage() {
  const [stage, setStage] = useState<"email" | "code" | "password">("email"),
    [email, setEmail] = useState(""),
    [resetToken, setResetToken] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormValues>();
  const submit = handleSubmit(async (v) => {
    if (stage === "password" && v.password !== v.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (stage === "email") {
        await forgotPassword(v.email);
        setEmail(v.email);
        setStage("code");
      } else if (stage === "code") {
        const { data } = await verifyResetCode(v.code);
        setResetToken(data?.token || data?.resetToken || "");
        setStage("password");
      } else {
        await resetPassword({
          email,
          newPassword: v.password,
          resetToken: resetToken || undefined,
        });
        navigate("/login", { replace: true });
      }
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  });
  return (
    <AuthFrame
      title={
        stage === "email"
          ? "A fresh start."
          : stage === "code"
            ? "Check your inbox."
            : "Choose a new password."
      }
      subtitle="We'll help you get back to the good stuff."
      foot={
        <>
          Remembered it? <Link to="/login">Back to sign in</Link>
        </>
      }
    >
      <FeedbackError>{error}</FeedbackError>
      <form className="form" onSubmit={submit}>
        {stage === "email" && (
          <AuthField
            label="Email address"
            name="email"
            register={register}
            error={errors.email?.message}
            placeholder="you@example.com"
          />
        )}
        {stage === "code" && (
          <AuthField
            label="Reset code from your email"
            name="code"
            register={register}
            error={errors.code?.message}
            placeholder="Enter your code"
          />
        )}
        {stage === "password" && (
          <>
            <AuthField
              label="New password"
              name="password"
              type="password"
              register={register}
              error={errors.password?.message}
              placeholder="At least 6 characters"
            />
            <AuthField
              label="Confirm password"
              name="confirm"
              type="password"
              register={register}
              error={errors.confirm?.message}
              placeholder="Re-enter your password"
            />
          </>
        )}
        <button className="button button-green submit" disabled={busy}>
          {busy
            ? "Please wait…"
            : stage === "email"
              ? "Send reset code →"
              : stage === "code"
                ? "Verify code →"
                : "Reset password →"}
        </button>
      </form>
    </AuthFrame>
  );
}
export function ChangePasswordPage() {
  const navigate = useNavigate(),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordSchema) });
  const submit = handleSubmit(async (v) => {
    setBusy(true);
    setError("");
    try {
      await changePassword(v);
      navigate("/account", { replace: true });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  });
  return (
    <AuthFrame
      title="Keep things secure."
      subtitle="Choose a fresh password for your account."
      foot={<Link to="/account">← Back to your account</Link>}
    >
      <FeedbackError>{error}</FeedbackError>
      <form className="form" onSubmit={submit}>
        <AuthField
          label="Current password"
          name="currentPassword"
          type="password"
          register={register}
          error={errors.currentPassword?.message}
          placeholder="Current password"
        />
        <AuthField
          label="New password"
          name="password"
          type="password"
          register={register}
          error={errors.password?.message}
          placeholder="At least 6 characters"
        />
        <AuthField
          label="Confirm new password"
          name="rePassword"
          type="password"
          register={register}
          error={errors.rePassword?.message}
          placeholder="Re-enter your password"
        />
        <button className="button button-green submit" disabled={busy}>
          {busy ? "Saving…" : "Save new password →"}
        </button>
      </form>
    </AuthFrame>
  );
}
