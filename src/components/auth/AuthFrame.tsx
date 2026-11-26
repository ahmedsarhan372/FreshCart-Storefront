import { Link } from "react-router";
import type { ReactNode } from "react";
import type { FieldError, FieldValues, Path, UseFormRegister } from "react-hook-form";
export function AuthFrame({
  title,
  subtitle,
  children,
  foot,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  foot: ReactNode;
}) {
  return (
    <main className="wrap">
      <div className="auth-layout">
        <div className="auth-art">
          <div className="auth-art-inner">
            <span className="eyebrow">A LITTLE GOOD IN EVERY DAY</span>
            <h2>
              Good things
              <br />
              <em>start here.</em>
            </h2>
            <p>Find everyday favorites that make your day feel a little brighter.</p>
            <div className="art-seal">
              FRESH
              <br />
              FINDS ✳
            </div>
          </div>
          <span className="auth-art-note">Picked with care, just for you.</span>
        </div>
        <div className="auth-panel">
          <div className="auth-heading">
            <span className="eyebrow">YOUR FRESHCART ACCOUNT</span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          {children}
          {foot && <p className="form-foot">{foot}</p>}
          <div className="secure-note">✧ Your details stay safe and secure</div>
        </div>
      </div>
    </main>
  );
}
export function AuthField<T extends FieldValues>({
  label,
  name,
  register,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  error?: FieldError | string;
  type?: string;
  placeholder: string;
}) {
  const message = typeof error === "string" ? error : error?.message;
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} required placeholder={placeholder} {...register(name)} />
      {message && <small className="field-error">{message}</small>}
    </label>
  );
}
export const SignInFoot = () => (
  <>
    New to FreshCart? <Link to="/register">Create an account</Link>
  </>
);
