// 1. Nhớ import useState
import React, { useState } from "react";

// 2. Nhận thêm prop onBuy từ cha truyền xuống
function Product({ product, onMyBuy }) {
  // Tạo state quản lý số lượng, mặc định là 1
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="media product">
      <div className="media-left">
        <a href="#">
          <img className="media-object" src={product.image} alt={product.name} />
        </a>
      </div>
      <div className="media-body">
        <h4 className="media-heading">{product.name}</h4>
        <p>Lorem ipsum dolor sit amet...</p>
        
        {product.quatity > 0 ? (
          <>
            <input
              type="number"
              // 3. Gắn state vào value của input
              value={quantity}
              // 4. Lắng nghe sự kiện gõ phím để cập nhật state. Ép kiểu về số (+e.target.value)
              onChange={(e) => setQuantity(+e.target.value)}
            />
            <button 
              className="btn btn-success"
              // 5. Gọi hàm onBuy truyền từ cha, gom sản phẩm và số lượng gửi đi
              // Chú ý: Ta dùng arrow function () => để nó không tự chạy lúc load trang
              onClick={() => onMyBuy(product, quantity)}
            >
              Mua hàng
            </button>
            <span className="price"> {product.price} USD</span>
          </>
        ) : (
          <span className="price">{product.price} USD</span>
        )}
      </div>
    </div>
  );
}

export default Product;