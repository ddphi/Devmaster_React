import { useState } from "react";
import Header from "./components/Header";
import ListProduct from "./components/ListProduct";
import ListCart from "./components/ListCart";

function App() {
  const [listProduct, setListProduct] = useState([
    {
      id: "SP001",
      name: "aplusautomation",
      price: 12,
      image: "/src/assets/images/aplusautomation.jpg",
      quatity: 10,
      status: true,
    },
    {
      id: "SP002",
      name: "aplus media",
      price: 10,
      image: "/src/assets/images/aplus-media.jpg",
      quatity: 0,
      status: true,
    },
    {
      id: "SP003",
      name: "robo fig combo",
      price: 9,
      image: "/src/assets/images/robo_fig_combo.jpg",
      quatity: 5,
      status: true,
    },
    {
      id: "SP004",
      name: "target leap frog",
      price: 15,
      image: "/src/assets/images/target-leap-frog.jpg",
      quatity: 6,
      status: true,
    },
  ]);

  const [listCart, setListCart] = useState([]);
  console.log(listCart)
  const handleDeleteCartItem = (productDelete) => {
    if(window.confirm('Banj con muon xoa san pham nay khoi gio hang khong?') === false) {
      return;
    }
    setListCart((prevCart) => {
      // filter sẽ trả về một mảng mới, gồm tất cả phần tử của prevCart mà thỏan mãn điều kiện: item.product.id !== productDelete.id
      return prevCart.filter((item) => item.product.id !== productDelete.id);
    } );
  }

  const handleAddToCart = (productBuy, quantityBuy) => {
    // Gọi hàm setListCart để cập nhật state. 
    // Dùng callback (prevCart) để luôn lấy được danh sách giỏ hàng mới nhất
    setListCart((prevCart) => {
      // 1. Kiểm tra xem sản phẩm này đã có trong giỏ hàng chưa
      // findIndex sẽ trả về vị trí (0, 1, 2...). Nếu không tìm thấy, nó trả về -1
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === productBuy.id
      );

      if (existingItemIndex !== -1) {
        // TRƯỜNG HỢP: SẢN PHẨM ĐÃ CÓ TRONG GIỎ -> Cộng dồn số lượng
        
        // Tạo một bản sao của giỏ hàng cũ
        const newCart = [...prevCart]; 
        
        // Cập nhật lại object tại vị trí tìm được
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex], // copy các thuộc tính cũ
          quantity: newCart[existingItemIndex].quantity + quantityBuy // cập nhật số lượng mới
        };
        
        console.log("Cộng dồn số lượng thành công!");
        return newCart; // Lưu mảng mới vào state
        
      } else {
        // TRƯỜNG HỢP: SẢN PHẨM MỚI TINH -> Thêm vào mảng
        
        // Tạo một object item mới ghép từ product và số lượng
        const newItem = {
          product: productBuy,
          quantity: quantityBuy
        };
        
        console.log("Thêm món mới vào giỏ thành công!");
        // Trả về mảng mới: gồm tất cả đồ cũ (...prevCart) và nhét thêm món mới vào cuối
        return [...prevCart, newItem]; 
      }
    });
  };
  return (
    <div className="container">
      <Header />
      <div className="row">
        <ListProduct
          listProduct={listProduct}
          onBuy={handleAddToCart}
        />

        <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
          <ListCart listCart={listCart} onUpdate={handleAddToCart} onDelete={handleDeleteCartItem} />
        </div>
      </div>
    </div>
  );
}

export default App;