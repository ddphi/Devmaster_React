import React from "react";
import Product from "./Product";

function ListProduct({ listProduct,onBuy }) {
  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-primary">
        <div className="panel-heading">
          <h1 className="panel-title">List Products</h1>
        </div>
        <div className="panel-body" id="list-product">
          {/* Lặp qua mảng và truyền từng object product xuống Component con */}
          {listProduct.map((product) => (
            <Product
              key={product.id}
              product={product} 
              onMyBuy={onBuy} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListProduct;