import React, { useEffect } from "react";
import ContactPage from "../components/contact/Contact";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SecondaryHeader from "../components/SecondaryHeader";



export default function Contact() {
  useEffect(() => {
    if (window.fbq) {
      window.fbq("track", "PageView");
    }
  }, []);

  return (
    <>
    <SecondaryHeader/>
    <Header/>
      <ContactPage />
      <Footer/>
    </>
  );
}
