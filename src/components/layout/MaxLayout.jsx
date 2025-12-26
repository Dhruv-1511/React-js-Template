import React from "react";
import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

const MaxLayout = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background flex flex-col">
        <main className="flex-grow">
          <div className="relative py-3 sm:max-w-3xl sm:mx-auto px-3">
            <div className="relative px-4 py-10 bg-card shadow-lg rounded-3xl sm:p-14">
              <div className="max-w-lg w-full mx-auto">
                <div className="divide-y divide-border">
                  <div className="text-base leading-6 space-y-4 text-foreground sm:text-lg sm:leading-7">
                    <Outlet />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default MaxLayout;
