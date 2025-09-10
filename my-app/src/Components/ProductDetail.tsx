import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <h1>Chi tiết sản phẩm</h1>
      <p>ID sản phẩm là: {id}</p>
    </div>
  );
}

export default ProductDetail;
