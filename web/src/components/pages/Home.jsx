import khu1 from "./images/khu1.png";
import khu2 from "./images/khu2.png";
import khu3 from "./images/khu3.png";
import khu4 from "./images/khu4.jpg";
import "./Home.css";

import mainImg from "./images/mainImg.png";
import SideBar from "../common/SideBar";
import { RiSortAlphabetAsc } from "react-icons/ri";
import { BsClockHistory } from "react-icons/bs";
import { FaHome, FaCity, FaNewspaper } from "react-icons/fa";
import { IoIosAirplane } from "react-icons/io";
import { MdOutlineCurrencyBitcoin } from "react-icons/md";
import { GiPoliceOfficerHead } from "react-icons/gi";
import { FaFire } from "react-icons/fa";
import { GrTechnology } from "react-icons/gr";
import { PiIslandBold } from "react-icons/pi";
// import TopHeader from "../common/topHeader";
import TopBar from "../common/topBar";
import { useEffect, useState } from "react";
// import { useOutletContext } from "react-router-dom";

// import CategoryProvider from "../context/CategoryProvider";
import { useCategory } from "../../hooks/useCategory";
import { useAllNews } from "../../hooks/useAllNews";
import { useContext } from "react";
import { CategoryContext } from "../context/CategoryContext";

const Home = () => {
  // const { categories } = useContext(CategoryContext);
  // const [news, setNews] = useState();
  const [images, setImages] = useState();

  const { categories, loading } = useCategory();
  const { news, loading: loadingN } = useAllNews();

  // console.log(news);

  // if (loading == true) {
  //   console.log(categories);
  // }
  // console.log(news.data);
  // const { data } = useOutletContext;
  // console.log(data);

  // const getNews = async () => {
  //   const res = await fetch("http://localhost:3000/api/v1/news/get-all-news/");
  //   const result = await res.json(); // 👈 await this
  //   setNews(result);
  // };

  const getImages = async () => {
    const res = await fetch("http://localhost:3000/api/v1/images/get-image");
    const result = await res.json();
    // console.log(result);
    setImages(result);
  };

  useEffect(() => {
    // getCategory();
    // getNews();
    getImages();
  }, []);

  // console.log(news);

  return (
    <>
      <div style={{ backgroundColor: "#f5f5f5" }}>
        <TopBar />

        <div className="contaier"></div>
        <div className="container">
          <div className="row">
            <div className="col-2 mt-4">
              <SideBar categories={categories} />
            </div>

            <div className="col-7 mt-4">
              <div className="row">
                <div className="col-12">
                  <div className="card my-1">
                    <img src={mainImg} />
                  </div>

                  <div className="card">
                    <div className="card-body">
                      <h4 className="card-title">News</h4>

                      <div className="card">
                        <img src={khu4} />
                      </div>
                      <a href="#" className="card-link">
                        Description
                      </a>
                    </div>
                  </div>
                </div>

                <div className="row mt-2">
                  <div className="col-6">
                    {news?.data?.map((val) =>
                      val?.sequenceNumber % 2 === 0 ? (
                        <div key={val.sequenceNumber} className="card mt-2">
                          <div className="card-body">
                            <div className="row align-items-center">
                              <div className="col-5">
                                <img
                                  src={val?.image}
                                  alt="news"
                                  className="img-fluid rounded"
                                />
                              </div>

                              <div className="col-7">
                                <h5 className="card-title mb-0">
                                  {val?.content}
                                </h5>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : null,
                    )}
                  </div>

                  {/* RIGHT COLUMN → ODD sequenceNumber */}
                  <div className="col-6">
                    {news?.data?.map((val) =>
                      val?.sequenceNumber % 2 !== 0 ? (
                        <div key={val.sequenceNumber} className="card mt-2">
                          <div className="card-body">
                            <div className="row align-items-center">
                              <div className="col-5">
                                <img
                                  src={val?.image}
                                  alt="news"
                                  className="img-fluid rounded"
                                />
                              </div>

                              <div className="col-7">
                                <h5 className="card-title mb-0">
                                  {val?.content}
                                </h5>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : null,
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* {news?.data?.map((val, key) => {
            return (
              <>
                <div key={key} className="row mt-2">
                  <div className="col-md-6">
                    <div class="card">
                      <div class="card-body">
                        <div class="row align-items-center">
                          <div class="col-5">
                            <img
                              src={val?.image}
                              alt="news"
                              class="img-fluid rounded"
                            />
                          </div>
                          <div class="col-7">
                            <h5 class="card-title mb-0">{val?.content}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            );
          })} */}

            <div className="col-3 mt-4">
              <div className="row">
                <div className="col-12 d-flex flex-column gap-3">
                  {images?.data?.map((val) => (
                    <div key={val._id} className="card p-2">
                      {/* Category Button on Top */}
                      <button className="btn btn-danger category-btn mb-2">
                        {val?.category?.name}
                      </button>

                      {/* Image */}
                      <img
                        src={val?.image}
                        className="card-img-top img-fluid"
                        alt="news"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* <div className="col-3 mt-4">
            <div className="row">
              <div className="col-12 d-flex flex-column gap-3">
                <div className="card">
                  <img src={khu1} className="card-img-top" alt="image 1" />
                </div>

                <div className="card">
                  <img src={khu2} className="card-img-top" alt="image 2" />
                </div>

                <div className="card">
                  <img src={khu3} className="card-img-top" alt="image 3" />
                </div>
              </div>
            </div>
          </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
