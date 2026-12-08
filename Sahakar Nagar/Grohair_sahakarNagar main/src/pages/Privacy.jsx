import React from "react";
import PrivacyPolicy from "../components/privacy/PrivacyPolicy";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SecondaryHeader from "../components/SecondaryHeader";

export default function Privacy() {
  return (
    <>
      <SecondaryHeader />
      <Header />
      <PrivacyPolicy />
      <Footer />
    </>
  );
}
