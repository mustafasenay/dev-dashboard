import { Row, Col, Card } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNewsData } from "../../feature/NewsFlow/newsFlowSlice";

function NewsFlow() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchNewsData());
  }, [dispatch]);

  return (
    <Row>
      <Col span={24}>
        <Card style={{ height: '48rem', backgroundColor: '#0D1B2A', border: '1px solid #0D1B2A', overflowY: 'scroll' }} className="news-card">
          <h3 style={{ margin: '0px', marginBottom: '20px', padding: '0px', textAlign: 'center', color: '#E0E1DD' }}>Haber Akışı</h3>
          {data?.map((news, index) => (
            <div key={index} style={{ marginBottom: "20px", overflowWrap: 'break-word', padding: '10px', border: '1px solid #415A77', borderRadius: '1rem', backgroundColor: '#415A77' }}>
              <h3 style={{ color: '#E0E1DD' }}>{news.title}</h3>
              <a style={{ color: '#E0E1DD' }} href={news.url} target="_blank">
                Habere git →
              </a>
            </div>
          ))}
        </Card>
      </Col>
    </Row>
  )
}

export default NewsFlow;
