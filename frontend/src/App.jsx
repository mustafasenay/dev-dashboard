import { useState } from 'react'
import { Provider } from 'react-redux';
import { store } from './app/store.js';
import { Row, Col, Flex, Card } from 'antd'
import DynamicNoteCards from './components/DynamicNoteCards/DynamicNoteCards.jsx';
import NewsFlow from './components/NewsFlow/NewsFlow.jsx';
import GithubActivity from './components/GithubActivity/GithubActivity.jsx';
import WeatherConditions from './components/WeatherConditions/WeatherConditions.jsx';

const cardFullWidthStyle = {
  width: '100%',
  height: '100%'
};

function App() {
  return (
    <Provider store={store}>
      <Row style={{ padding: '2rem' }}>
        <Col lg={16} md={24} sm={24} style={{ padding: '1rem' }}>
          <Row>
            <Flex vertical style={{ width: '100%', height: '100%' }}>
              <DynamicNoteCards />
            </Flex>
          </Row>
        </Col>
        <Col lg={4} md={12} sm={24} style={{ padding: '1rem', width: '100%', height: '100%' }}>
          <NewsFlow />
        </Col>
        <Col lg={4} md={12} sm={24} style={{ padding: '1rem' }}>
          <Row>
            <Flex vertical style={cardFullWidthStyle}>
              <WeatherConditions />
              <GithubActivity />
            </Flex>
          </Row>
        </Col>
      </Row>
    </Provider>
  )
}

export default App
