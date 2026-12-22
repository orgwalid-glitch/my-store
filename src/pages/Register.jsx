import AuthForm from "../components/ui/AuthForm";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";

function Register({ onNavigate }) {
  const { register } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <AuthForm
        mode="register"
        onSubmit={register}
        footer={
          <>
            {t("auth.register.hasAccount")}{" "}
            <button
              type="button"
              onClick={() => onNavigate("login")}
              className="font-medium text-blue-600 hover:underline"
            >
              {t("nav.login")}
            </button>
          </>
        }
      />
    </div>
  );
}

export default Register;
