import { useState, useEffect } from 'react';
import { Card, Col, Row, Select, Typography } from 'antd';

const { Title } = Typography;
const { Option } = Select;

const PublicProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const fetchCategories = async () => {
    const res = await fetch('/api/categories');
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category_id === selectedCategory)
    : products;

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Products</Title>
      <Select
        placeholder="Filter by category"
        style={{ width: 200, marginBottom: 24 }}
        onChange={(value) => setSelectedCategory(value)}
        allowClear
      >
        {categories.map((cat) => (
          <Option key={cat.id} value={cat.id}>
            {cat.name}
          </Option>
        ))}
      </Select>
      <Row gutter={[16, 16]}>
        {filteredProducts.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <Card title={product.name}>
              <p>{product.description}</p>
              <p><strong>Price:</strong> ${product.price}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default PublicProductsPage;