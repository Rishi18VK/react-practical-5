import { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="card">
      <label>Password</label>
      <div className="input-row">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
    </section>
  );
}

export default PasswordInput;
