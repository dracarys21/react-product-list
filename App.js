import { useState } from "react";
function ProductRow({ product }) {
  return (
    <tr>
      <td className={product.stocked ? "in-stocked" : "out-of-stock"}>
        {product.name}
      </td>
      <td>{product.price}</td>
    </tr>
  );
}

function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2">{category}</th>
    </tr>
  );
}

function groupProductsByCategory(products) {
  const productDict = new Map();
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    if (!productDict.has(product.category)) {
      productDict.set(product.category, []);
    }
    productDict.get(product.category).push(product);
  }
  return productDict;
}

function ProductTable({ products, isStockedChecked, searchText }) {
  const productDict = groupProductsByCategory(products);
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {[...productDict.entries()].map(([category, products]) => {
          return (
            <>
              <ProductCategoryRow category={category} />
              {products.map((product) => {
                if (
                  !isStockedChecked ||
                  (isStockedChecked && product.stocked)
                ) {
                  if (
                    searchText.length == 0 ||
                    product.name
                      .toLowerCase()
                      .includes(searchText.toLowerCase())
                  ) {
                    return <ProductRow product={product} />;
                  }
                }
              })}
            </>
          );
        })}
      </tbody>
    </table>
  );
}

function SearchBar({
  searchText,
  inStockOnly,
  onSearchTextChanged,
  onStockOnlyChecked,
}) {
  return (
    <form>
      <div>
        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => onSearchTextChanged(e.target.value)}
        />
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onStockOnlyChecked(e.target.checked)}
          />{" "}
          Only show products in stock
        </label>
      </div>
    </form>
  );
}

function FilterProductTable({ products }) {
  const [searchText, setSearchText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <>
      <div>
        <SearchBar
          searchText={searchText}
          inStockOnly={inStockOnly}
          onSearchTextChanged={setSearchText}
          onStockOnlyChecked={setInStockOnly}
        />
      </div>
      <div>
        <ProductTable
          products={products}
          isStockedChecked={inStockOnly}
          searchText={searchText}
        />
      </div>
    </>
  );
}

const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];

export default function App() {
  return <FilterProductTable products={PRODUCTS} />;
}
