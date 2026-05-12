import React, { useState } from "react";

// 1. Nhận prop item và index (số thứ tự) từ cha truyền xuống
function Cart({ item, index, onUpdate, onDelete }) {
  // Bóc tách cho code ngắn gọn
  const { product, quantity } = item;
  // Tạo state quản lý số lượng mới, mặc định là số lượng hiện tại của món đó trong giỏ hàng
  const [qty, setQty] = useState(quantity);
  console.log(qty);

  // Tính tổng tiền của riêng dòng này
  const subTotal = product.price * quantity;

  return (
    <tr>
      <th scope="row">{index + 1}</th>
      <td>{product.name}</td>
      <td>{product.price} USD</td>
      <td>
        <input
          type="number"
          value={qty}
          // Tạm thời để readOnly để React không báo lỗi thiếu hàm onChange
          //readOnly 
          // 4. Lắng nghe sự kiện gõ phím để cập nhật state. Ép kiểu về số (+e.target.value)
          onChange={(e) => setQty(+e.target.value)}
        />
      </td>
      <td>
        <strong>{subTotal} USD</strong>
      </td>
      <td>
        <a className="label label-info update-cart-item" href="#" onClick={() => onUpdate(product, qty)}>
          Update
        </a>
        <a className="label label-danger delete-cart-item" href="#" onClick={() => onDelete(product)}>
          Delete
        </a>
      </td>
    </tr>
  );
}

export default Cart;