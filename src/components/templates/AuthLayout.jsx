function AuthLayout({ pageClassName, children }) {
  return (
    <div className={pageClassName}>
      <main className="card-container">{children}</main>
    </div>
  );
}

export default AuthLayout;