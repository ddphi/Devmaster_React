import React from "react";
import Cart from "./Cart";
// 1. Nhận prop listCart bằng destructuring
function ListCart({ listCart,onUpdate, onDelete }) {
  // 2. Tính toán tổng số lượng và tổng tiền (dùng vòng lặp cơ bản)
  let totalQuantity = 0;
  let totalPrice = 0;

  listCart.forEach((item) => {
    totalQuantity += item.quantity; // item.quantity là số lượng mua
    totalPrice += item.product.price * item.quantity; // Tiền = giá * số lượng
  });
  return (
    <div className="panel panel-danger">
      <div className="panel-heading">
        <h1 className="panel-title">Your Cart</h1>
      </div>
      <div className="panel-body">
        <table className="table">
          <thead>
            <tr>
              <th width="4%">#</th>
              <th>Pokemon</th>
              <th width="15%">Price</th>
              <th width="4%">Quantity</th>
              <th width="20%">Subtotal</th>
              <th width="25%">Action</th>
            </tr>
          </thead>
          <tbody id="my-cart-body">
            {/* 3. Kiểm tra mảng: Nếu có hàng thì map ra Cart, nếu rỗng thì không hiển thị gì ở phần này */}
            {listCart.map((item, index) => (
              <Cart key={item.product.id} item={item} index={index} onUpdate={onUpdate} onDelete={onDelete} />
            ))}
          </tbody>
          <tfoot id="my-cart-footer">
            {/* 4. Tùy biến Footer dựa vào độ dài của giỏ hàng */}
            {listCart.length === 0 ? (
              // Nếu giỏ rỗng:
              <tr>
                <th colSpan={10}>Empty product in your cart</th>
              </tr>
            ) : (
              // Nếu có hàng: Hiện tổng kết
              <tr>
                <td colSpan={4} >
                  There are <b>{totalQuantity}</b> items in your shopping cart.
                </td>
                <td colSpan={2} className="total-price text-left">
                  {totalPrice} USD
                </td>
              </tr>
            )}
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default ListCart;