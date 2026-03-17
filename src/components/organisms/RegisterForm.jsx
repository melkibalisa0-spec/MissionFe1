import { Link } from "react-router-dom";
import FormHeader from "../molecules/FormHeader";
import InputField from "../molecules/InputField";
import Button from "../atoms/Button";

function RegisterForm() {
  return (
    <>
      <FormHeader title="Daftar" subtitle="Selamat Datang!" />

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

        <InputField
          label="Konfirmasi Kata Sandi"
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Masukkan Kata Sandi"
          showPasswordIcon={true}
        />

        <div className="form-links">
          <p>
            Sudah punya akun? <Link to="/login">Masuk</Link>
          </p>
        </div>

        <Button type="submit" className="form-button">
          Daftar
        </Button>

        <p className="form-button3">Atau</p>

        <Button
          type="button"
          className="form-button1"
          icon="/images/googleicon.png"
        >
          Daftar dengan Google
        </Button>
      </form>
    </>
  );
}

export default RegisterForm;