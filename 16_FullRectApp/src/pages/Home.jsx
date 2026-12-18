import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import About from "./About";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <main>
      <div className="container grid">
        <div className="hero-content">
          <h1> explorer the world, one <br /> country at a time. </h1>
          <p>
            discovered the history, culture, and beauty of every nation. Sort,
            search, <br /> and filter through countries to find the details you
            need
          </p>
          <Link to={"/country"}>
          <button className="btn">
            Start Exploring <FaArrowRightLong />
          </button>
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQApp3EWr9rHGH-8N3lehBHJm0E8iOu9kv-_RoOXYRbMm-LMbfD3lZbUXsA&s=10"
            alt=""
          />
        </div>
      </div>
    </main>
    <About/>
     </>
  );
};

export default Home;
