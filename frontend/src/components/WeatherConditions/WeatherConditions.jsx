import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherData, clearError } from '../../feature/weatherConditions/weatherConditionsSlice';
import { Col, Card } from "antd";

function WeatherConditions() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.weatherConditions);
  console.log('data', data);

  useEffect(() => {
    dispatch(fetchWeatherData());
  }, [dispatch]);

  if (loading) {
    return (
      <Col span={24} style={{ marginBottom: '3rem' }}>
        <Card style={{ height: '15rem', backgroundColor: '#0D1B2A', border: '1px solid #0D1B2A' }}>
          <h3 style={{ color: '#E0E1DD' }}>Yükleniyor...</h3>
        </Card>
      </Col >
    )
  }

  return (
    <Col span={24} style={{ marginBottom: '3rem' }}>
      <Card style={{ height: '15rem', backgroundColor: '#0D1B2A', border: '1px solid #0D1B2A' }}>
        <h4 style={{ color: '#E0E1DD', textAlign: 'center', margin: '0px', padding: '0px' }}>Hava Durumu</h4>
        <h2 style={{ color: '#E0E1DD', textAlign: 'center', margin: '0px', padding: '0px' }}>{data?.name}</h2>
        <h2 style={{ color: '#E0E1DD', textAlign: 'center', margin: '0px', padding: '0px' }}>Nem : {data?.main.humidity}</h2>
        <h1 style={{ display: 'block', color: '#E0E1DD', fontWeight: 'bold', margin: '0px', padding: '0px', textAlign: 'center' }}>{Math.round(data?.main.temp)}°C</h1>
        <p style={{ display: 'block', color: '#E0E1DD', fontWeight: 'bold', textAlign: 'center' }}>
          Hissedilen: {Math.round(data?.main.feels_like)}°C
        </p>
      </Card>
    </Col >
  )
}

export default WeatherConditions;
