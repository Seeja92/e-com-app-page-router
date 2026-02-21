import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Nav from "./components/Nav";
import { Provider } from "react-redux";

import Footer from "./components/Footer";
import Carousel from "./components/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";

import { wrapper } from "../store";

export default function App({ Component, ...rest }: AppProps) {
  const { store, props } = wrapper.useWrappedStore(rest);
  return (
    <Provider store={store}>
      <Component {...props.pageProps} />
    </Provider>
  );
}
