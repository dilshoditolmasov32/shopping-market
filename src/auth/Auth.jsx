import React, { useContext, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import Create from "./Create";
import Login from "./Login";
import Code from "./Code";
import left from "../assets/img/left.svg";
import cls from "../assets/img/close.svg";

export default function Auth() {
  const { isAuthOpen, closeAuth, login } = useContext(AuthContext);

  const [current, setCurrent] = useState("create");
  const [backBtn, setBackBtn] = useState(false);
  const [title, setTitle] = useState("Create account");
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");

  if (!isAuthOpen) return null;
  
  return (
    <div className={isAuthOpen ? "auth__outer" : "auth__dis"}>
      <div className="auth" onClick={() => closeAuth()}>
        <div className="auth__wrap" onClick={(e) => e.stopPropagation()}>
          <div className="auth__desc">
            <p className="auth__desc-text">
              {backBtn ? (
                <img
                  onClick={() => {
                    setCurrent("create");
                    setBackBtn(false);
                    setTitle("Create account");
                  }}
                  className="auth__desc-text__back"
                  src={left}
                  alt="back"
                />
              ) : null}
              {title}
            </p>
            <img src={cls} onClick={() => closeAuth()} alt="close" />
          </div>

          <div className="auth__child">
            {current === "create" ? (
              <Create
                title={setTitle}
                setCurrent={setCurrent}
                setBack={setBackBtn}
                phone={phone}
                setPhone={setPhone}
                setFullName={setFullName}
                login={login}
              />
            ) : current === "login" ? (
              <Login
                title={setTitle}
                setCurrent={setCurrent}
                setBack={setBackBtn}
                phone={phone}
                setPhone={setPhone}
                login={login}
              />
            ) : current === "code" ? (
              <Code
                title={setTitle}
                setCurrent={setCurrent}
                setBack={setBackBtn}
                phone={phone}
                fullName={fullName}
                login={login}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}