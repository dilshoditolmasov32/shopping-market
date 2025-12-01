import { useTranslation } from "react-i18next";

import ProductCard from "./ProductCard.jsx";
import ProdsMainAdapt from "./ProductsMainAdapt.jsx";
import CategDropdown from "../categories/CategoryDropdown.jsx";
import ProductsPagePagination from "../pagination/ProductsPagePagination.jsx";

import "../../styles/scss/components/prodsMain.scss";
import ProductFilter from "../buttons/ProductFilter.jsx";

export default function ProdsMain({
  products,
  categories,
  handleChange,
  filters,
  activeStatus,
  setActiveStatus,
  setFilters,
}) {

const t=useTranslation()
  return (
    <div className="main">
      <ProdsMainAdapt
        categs={categories}
        filters={filters}
        handleChange={handleChange}
        activeStatus={activeStatus}
        setActiveStatus={setActiveStatus}
        setFilters={setFilters}
      />

      <div className="container">
          <ProductFilter/>
        <div className="main__wrap">
          <div className="main__left">
            <div className="main__left-categories">
              <CategDropdown filters={filters} handleChange={handleChange} />
            </div>
          </div>
          <div className="main__products">
            <div className="subcategory-products__section">
              <div className="main__products-grid">
                {products.map((e, i) => (
                  <ProductCard info={e} key={i} />
                ))}
              </div>
            </div>

            <div className="pagination">
              <ProductsPagePagination />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
