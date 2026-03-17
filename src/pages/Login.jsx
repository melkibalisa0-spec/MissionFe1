import { Link } from "react-router-dom";
import FormHeader from "../components/molecules/FormHeader";
import InputField from "../components/molecules/InputField";
import Button from "../components/atoms/Button";
import LoginForm from "../components/organisms/LoginForm";
import AuthLayout from "../components/templates/AuthLayout";
import "../styles/login.css";

function Login() {
  return (
    <AuthLayout pageClassName="login-page">
      <FormHeader title="Masuk" subtitle="Selamat Datang Kembali!" />

      <form className="card-form">
        <InputField
          label="Username"
          type="text"
          id="username"
          name="username"
          placeholder="Masukkan Username"
        />

        <InputField
          label="Kata Sandi"
          type="password"
          id="password"
          name="password"
          placeholder="Masukkan Kata Sandi"
          showPasswordIcon={true}
        />

        <div className="form-links">
          <p>
            Belum punya akun? <Link to="/register">Daftar</Link>
          </p>
          <p>Lupa kata sandi?</p>
        </div>

        <Button type="submit" className="form-button">
          Masuk
        </Button>

        <p className="form-button3">Atau</p>

        <Button
          type="button"
          className="form-button1"
          icon="/images/googleicon.png"
        >
          Masuk dengan Google
        </Button>
      </form>
    </AuthLayout>
  );
}

export default Login;