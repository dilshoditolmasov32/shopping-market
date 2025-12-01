import ProductIdSlider from "../../components/productSlider/ProductIdSlider.jsx";
import Nav from "../../components/media/Nav.jsx";
import Products from "../../components/products/Products.jsx";
import axios from "axios";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import useAddCartItem from "../../hooks/useAddCartItem.jsx";
import useAuthMe from "../../hooks/useAuthMe.jsx";
import useProductsImages from "../../hooks/useProductsImages.jsx";

import API_BASE_URL from "../../apiConfig.js";
import box from "../../assets/img/box.svg";
import defaultImg from "../../assets/img/defaultImg.svg";
import shield from "../../assets/img/shield.svg";
import successIcon from "../../assets/img/toast.svg";
import wallet from "../../assets/img/wallet.svg";
import "../../styles/scss/components/prod.scss";

export default function SingleProduct() {
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [fullscreenIndex, setFullscreenIndex] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { addCartItem } = useAddCartItem();
  const { userMe, error: authError } = useAuthMe();

  const [product, setProduct] = useState(null);
  const [currentImg, setCurrentImg] = useState(defaultImg);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { productImages } = useProductsImages({ product_id: id });

  const handleBuy = () => {
    toast(
      <div className="toast-message">
        <img src={successIcon} alt="Success" />
        <span>Успешно отправлено на проверку</span>
      </div>,
      {
        autoClose: 3000,
        hideProgressBar: true,
        closeButton: false,
        icon: false,
      }
    );
  };

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/products/${id}/`);
        setProduct(res.data);
      } catch {
        setError("Ошибка загрузки продукта");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  useEffect(() => {
    if (productImages.length > 0) {
      setCurrentImg(productImages[0].image);
    }
  }, [productImages]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Продукт не найден</p>;

  const navInfo = {
    title: product.name,
    total: product.quantity,
    discount: product.discount,
  };

  const handleAddToCart = async () => {
    if (authError) return navigate("/auth");
    try {
      await addCartItem({ product_id: product.id, amount: 1 });
      navigate("/basket");
    } catch (err) {
      console.error(err);
    }
  };

  const finalPrice =
    product.discount !== 0
      ? Math.round(product.price - (product.price * product.discount) / 100)
      : Math.round(product.price);

  return (
    <div className="product-page">

    <div className="container">
        <Nav status={false} info={navInfo} />
        <div className="productId-page">
       <div className="sliderId-component">
         <ProductIdSlider />
        <div className="product-info">
          <div className="product-info__parameters">
            <p className="product-info__parameters-title">{t("parameters")}</p>

            <div>
              {product.description &&
                Object.entries(product.description).map(([key, value], i) => (
                  <p key={i} className="product-info__parameters-item">
                    {key}: {value}
                  </p>
                ))}
            </div>
          </div>

          <div className="product-info__details">
            <p className="product-info__details-title">{t("infoAbtProd")}</p>

            <div>
              {product.characteristics &&
                Object.entries(product.characteristics).map(
                  ([key, value], i) => (
                    <p key={i} className="product-info__details-item">
                      <span>{key}</span>: <span>{value}</span>
                    </p>
                  )
                )}
            </div>
          </div>
        </div>
       </div>
        <div className="product-sidebar">
          <div className="purchase-box">
            {product.discount !== 0 && <></>}

            <p className="purchase-box__price">
              {finalPrice.toLocaleString()} {t("value")}
            </p>

            <div className="purchase-box__buttons">
              <button onClick={handleAddToCart}>{t("addToCart")}</button>

              <button
                onClick={() => {
                  userMe ? handleBuy() : navigate("/auth");
                }}
              >
                {t("buyBtn")}
              </button>
            </div>
          </div>

          <div className="product-features">
            <div className="feature-item">
              <img src={box} alt="box 2" />
              <p className="feature-item__text">{t("receivingWays")}</p>
            </div>

            <div className="feature-item">
              <img src={wallet} alt="" />
              <p className="feature-item__text">{t("paymentWays")}</p>
            </div>

            <div className="feature-item">
              <img src={shield} alt="" />
              <p className="feature-item__text">
                <span>{t("guarantee")}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
        <Products title={t("newProds")} />
    </div>
    </div>

  );
}
