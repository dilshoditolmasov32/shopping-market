// Header.jsx
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import useBasket from "../../hooks/useBasket.jsx";
import useAuthMe from "../../hooks/useAuthMe.jsx";
import locate from "../../assets/img/locateIcon.svg";
import instagram from "../../assets/img/header-instagram-icon.svg";
import facebook from "../../assets/img/header-facebook-icon.svg";
import telegram from "../../assets/img/header-telegram-icon.svg";
import user from "../../assets/img/user.svg";
import smallBasket from "../../assets/img/smallBasket.svg";
import searchLupa from "../../assets/img/searchLupa.svg";
import ChooseLang from "../tools/ChooseLang.jsx";
import CatalogMenu from "../catalog-button/Catalogbutton.jsx";
import "../../styles/scss/layout/header.scss";
import { Search, X } from "lucide-react";

export default function Header({ st, sfunc, state, func }) {
  const { t } = useTranslation();
  const { userMe } = useAuthMe();
  const { basket, fetchBasket } = useBasket();
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetchBasket();
  }, []);

  useEffect(() => {
    setCount(basket?.length || 0);
  }, [basket]);

  return (
    <div className="header" data-aos="fade-down">
      <div className="header__wrap">
        <div className="header__top">
          <div className="container">
            <div className="header__top-wrap">
              <div className="header__top-locate">
                <img src={locate} alt="locate icon" />
                <p className="header__top-locate__text">{t("country")}:</p>
                <span className="header__top-locate__span">{t("city")}</span>
              </div>
              <div className="header__top-nav">
                <div className="header__top-nav__links">
                  <a href="#">
                    <img src={instagram} alt="instagram-icon" />
                  </a>
                  <a href="#">
                    <img src={facebook} alt="facebook-icon" />
                  </a>
                  <a href="#">
                    <img src={telegram} alt="telegram-icon" />
                  </a>
                </div>
                <div className="header__top-nav__number">
                  <a
                    className="header__top-nav__number-link"
                    href="tel:+998991999996"
                  >
                    +998 99 199 99 96
                  </a>
                </div>
                <ChooseLang />
              </div>
            </div>
          </div>
        </div>

        <div className="header__main">
          <div className="container">
            <div className="header__main-wrap">
              
              {(st || state) && ( 
                <input
                  type="text"
                  className="header__main-inp"
                  placeholder={t("Qidirish")}
                />
              )}
              <Link className="logo-link" to="/">
                <h2
                  className="header__main-logo"
                  style={{ display: st || state ? "none" : "block" }}
                >
                  Logo company
                </h2>
              </Link>
              <div className="header__main-adaptive">
                <div className="header__main-adaptive">
                  <button
                    className="header__main-adaptive__btn"
                    onClick={() => {
                      sfunc(!st); 
                      func(false); 
                    }}
                  >
                    {state || st ? (
                      <X color="white" size={20} />
                    ) : (
                      <Search color="white" size={20} />
                    )}
                  </button>

                
                  <CatalogMenu />
                </div>
              </div>
              <div className="header__main-center">
                <CatalogMenu />

                <div className="header__main-center__search">
                  <input
                    type="text"
                    className="header__main-center__search-input"
                    placeholder={t("Qidirish")}
                  />

                  <button className="header__main-center__search-button">
                    <img src={searchLupa} alt="search" width={20} height={18} />
                  </button>
                </div>
              </div>
              <div className="header__main-nav">
                <Link className="link" to="/account">
                  <div className="header__main-nav__elem">
                    <img src={user} alt="user-icon" />
                    {userMe ? (
                      <p className="header__main-nav__elem-text">
                        {t("account")}
                      </p>
                    ) : (
                      <p className="header__main-nav__elem-text">
                        {t("enter")}
                      </p>
                    )}
                  </div>
                </Link>

                <Link className="link" to="/basket">
                  <div className="header__main-nav__elem">
                    <img src={smallBasket} alt="basket icon" />
                    <p className="header__main-nav__elem-text">{t("cart")}</p>
                    {count !== 0 && (
                      <div className="header__main-nav__elem-span">{count}</div>
                    )}
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
