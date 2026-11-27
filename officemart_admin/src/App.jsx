// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import "./App.css";
import Sample from "./data/sample.js";
export default function App() {
    const vndformat = new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    });
  return (
      <div>
        <header>OfficeMart Admin</header>
          <div className="container">
              <main>
                  <h1>Sản phẩm</h1>
                  <button className="btn">Thêm sản phẩm</button>
              </main>
              <table className="table" cellPadding="15" cellSpacing="0" border="1" >
                  <tr className="table-header">
                      <th>Tên</th>
                      <th>SKU</th>
                      <th>Danh mục</th>
                      <th>Giá</th>
                      <th>Tồn kho</th>
                      <th>Trạng thái</th>
                      <th>Thao tác</th>
                  </tr>
                  {Sample.map((product) => (
                      <tr>
                          <td>{product.name}</td>
                          <td>{product.sku}</td>
                          <td>{product.category}</td>
                          <td>{vndformat.format(product.price)}</td>
                          <td className={product.stock === 0 ? "stock out-of-stock" : "stock"}>
                              {product.stock > 0 ? product.stock : "Hết hàng"}
                          </td>
                          <td className={`status ${product.status}`}>
                              {product.status === "active" ? "Đang bán" : "Ngừng bán"}
                          </td>
                          <td>
                              <button>Sửa</button>
                              <button>Xóa</button>
                          </td>
                      </tr>
                  ))}
              </table>
          </div>
      </div>
  );

}
