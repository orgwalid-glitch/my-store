import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import Input from "./Input";
import Button from "./Button";
import Card from "./Card";
import { useLanguage } from "../../hooks/useLanguage";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values, mode) {
  const errors = {};

  if (mode === "register" && !values.name.trim())
    errors.name = "auth.error.required";

  if (!values.email.trim()) errors.email = "auth.error.required";
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = "auth.error.email";

  if (!values.password) errors.password = "auth.error.required";
  else if (mode === "register" && values.password.length < 8)
    errors.password = "auth.error.passwordShort";

  if (mode === "register" && values.confirmPassword !== values.password)
    errors.confirmPassword = "auth.error.passwordMatch";

  return errors;
}

function AuthForm({ mode, onSubmit, footer }) {
  const { t } = useLanguage();
  const isRegister = mode === "register";

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    const validationErrors = validate(values, mode);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      const key = `auth.error.${error.message}`;
      const translated = t(key);
      setFormError(translated === key ? t("auth.error.generic") : translated);
      setIsSubmitting(false);
    }
  };

  const errorText = (field) => (errors[field] ? t(errors[field]) : undefined);

  return (
    <Card className="w-full max-w-md p-8">
      <h1 className="text-2xl font-bold text-slate-900">
        {t(isRegister ? "auth.register.title" : "auth.login.title")}
      </h1>
      <p className="mt-1 text-slate-600">
        {t(isRegister ? "auth.register.subtitle" : "auth.login.subtitle")}
      </p>

      <div className="mt-4 flex gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{t("auth.demoNotice")}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {isRegister && (
          <Input
            label={t("auth.name")}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            error={errorText("name")}
          />
        )}
        <Input
          label={t("auth.email")}
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errorText("email")}
        />
        <Input
          label={t("auth.password")}
          name="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          value={values.password}
          onChange={handleChange}
          error={errorText("password")}
        />
        {isRegister && (
          <Input
            label={t("auth.confirmPassword")}
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={handleChange}
            error={errorText("confirmPassword")}
          />
        )}

        {formError && (
          <p role="alert" className="text-sm text-red-600">
            {formError}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting
            ? t("auth.submitting")
            : t(isRegister ? "auth.register.submit" : "auth.login.submit")}
        </Button>
      </form>

      {footer && (
        <div className="mt-6 text-center text-sm text-slate-600">{footer}</div>
      )}
    </Card>
  );
}

export default AuthForm;
