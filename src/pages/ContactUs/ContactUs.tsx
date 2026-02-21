import Styles from "./ContactUs.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

import Link from "next/link";
import Head from "next/head";

function ContactUs() {
  return (
    <>
      <Head>
        <title>Contact Us</title>
        <meta name="description" content="contact us page." />
      </Head>
      <div className="container-fluid">
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-11f9e2.svg"></img>
            </a>

            <div className={Styles.space}></div>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg">
                <li className="nav-item">
                  <Link className="nav-a active" aria-current="page" href="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-a active"
                    aria-current="page"
                    href="/more"
                  >
                    More
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-a active"
                    aria-current="page"
                    href="/login"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-a active"
                    aria-current="page"
                    href="/about"
                  >
                    AboutUs
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-a active"
                    aria-current="page"
                    href="/cart"
                  >
                    <img
                      src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_cart-eed150.svg"
                      alt="Cart"
                      width={24}
                      height={24}
                    />
                    Cart
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div className={Styles.serviceContainer}>
          <div className={Styles.serviceContents}>
            <span className={Styles.text}>Electronics</span>
            <span className={Styles.text}>TV&Appliances</span>
            <span className={Styles.text}>Men</span>
            <span className={Styles.text}>Women</span>
            <span className={Styles.text}>Baby & Kids</span>
            <span className={Styles.text}>Home & Furniture</span>
            <span className={Styles.text}>Sports,Books & More</span>
            <span className={Styles.text}>Flights</span>
            <span className={Styles.text}>Offer Zone</span>
          </div>
        </div>
        <div className={Styles.bodyContainer}>
          <div className={Styles.bodyContainerStyle}>
            <div className={Styles.content1Container}>
              <span>Flipkart Help Center | 24x7 Customer Care Support</span>
              <div className={Styles.content2Container}>
                <p>
                  {" "}
                  The Flipkart Help Centre page lists out various types of
                  issues that you may have encountered so that there can be
                  quick resolution and you can go back to shopping online. For
                  example, you can get more information regarding order
                  tracking, delivery date changes, help with returns (and
                  refunds), and much more. The Flipkart Help Centre also lists
                  out more information that you may need regarding Flipkart
                  Plus, payment, shopping, and more. The page has various
                  filters listed out on the left-hand side so that you can get
                  your queries solved quickly, efficiently, and without a
                  hassle. You can get the Flipkart Help Centre number or even
                  access Flipkart Help Centre support if you need professional
                  help regarding various topics. The support executive will
                  ensure speedy assistance so that your shopping experience is
                  positive and enjoyable. You can even inform your loved ones of
                  the support page so that they can properly get their
                  grievances addressed as well. Once you have all your queries
                  addressed, you can pull out your shopping list and shop for
                  all your essentials in one place. You can shop during festive
                  sales to get your hands on some unbelievable deals online.
                  This information is updated on 04-Jan-26
                </p>
              </div>
            </div>
            <div className={Styles.row}>
              <div className={Styles.contentRow1}>
                <span className={Styles.row1head}> TYPE OF ISSUE </span>

                <div>
                  <div className={Styles.row1content1}>
                    <span>Help with your issues</span>
                  </div>
                  <div className={Styles.row1content1}>
                    <span>Help with your order</span>
                  </div>
                  <div className={Styles.row1content1}>
                    <span>Help with other issues</span>
                  </div>
                  <div className={Styles.row1content1}>
                    <span>Help Topics</span>
                  </div>
                  <div className={Styles.row1content1}>
                    <span>Delivery related</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={Styles.col2}></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUs;
