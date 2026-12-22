import AuthForm from "../components/ui/AuthForm";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";

function Login({ onNavigate }) {
  const { login } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <AuthForm
        mode="login"
        onSubmit={login}
        footer={
          <>
            {t("auth.login.noAccount")}{" "}
            <button
              type="button"
              onClick={() => onNavigate("register")}
              className="font-medium text-blue-600 hover:underline"
            >
              {t("nav.register")}
            </button>
          </>
        }
      />
    </div>
  );
}

export default Login;
