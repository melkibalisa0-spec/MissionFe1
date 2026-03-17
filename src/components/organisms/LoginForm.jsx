import { Link } from "react-router-dom";
import FormHeader from "../molecules/FormHeader";
import InputField from "../molecules/InputField";
import Button from "../atoms/Button";

function LoginForm() {
  return (
    <>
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
    </>
  );
}

export default LoginForm;