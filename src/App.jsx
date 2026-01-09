import React, { Suspense } from 'react';
import { Route, Routes } from "react-router-dom";


const Home = React.lazy(() => import('./pages/Home/home'));
const Details = React.lazy(() => import('./components/Details/Detail'));
const MyAds = React.lazy(() => import('./components/MyAds/MyAds'));

function App() {
  return (
    <>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details" element={<Details />} />
          <Route path="/myads" element={<MyAds />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App;
