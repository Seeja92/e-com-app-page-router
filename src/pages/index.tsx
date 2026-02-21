import React from "react";
import Nav from "./components/Nav";

import Footer from "./components/Footer";
import Carousel from "./components/Carousel";
import Head from "next/head";
export default function index() {
  return (
    <>
      <Head>
        <title>e-Flipkart - My Website</title>
        <meta name="description" content="e commerece app." />
      </Head>
      <div>
        <Nav />
        <Carousel />
        <Footer />
      </div>
    </>
  );
}
