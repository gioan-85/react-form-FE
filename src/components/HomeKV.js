// import React, { useEffect } from "react";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import logo1pc from '../images/banner-hero/01_pc.jpg';
import logo1mo from '../images/banner-hero/01_mo.jpg';
import logo2pc from '../images/banner-hero/02_pc.jpg';
import logo2mo from '../images/banner-hero/02_mo.jpg';
import logo3pc from '../images/banner-hero/03_pc.jpg';
import logo3mo from '../images/banner-hero/03_mo.jpg';
import logo4pc from '../images/banner-hero/04_pc.jpg';
import logo4mo from '../images/banner-hero/04_mo.jpg';
import logo5pc from '../images/banner-hero/05_pc.jpg';
import logo5mo from '../images/banner-hero/05_mo.jpg';
import logo6pc from '../images/banner-hero/06_pc.jpg';
import logo6mo from '../images/banner-hero/06_mo.jpg';

const HomeKV = () => {

    const settings = {
        dots: true,          // Hiện chấm điều hướng
        infinite: true,      // Lặp vô hạn
        speed: 500,          // Tốc độ chuyển slide (ms)
        slidesToShow: 1,     // Số slide hiển thị cùng lúc
        slidesToScroll: 1,   // Số slide cuộn mỗi lần
        autoplay: true,      // Tự động chạy
        autoplaySpeed: 2000, // Thời gian chờ giữa các lần chạy
    };

    return (
        <div className="section-cover--left-img">
            <Slider id="section-hero" {...settings}>
                <div>
                    <img src={logo1pc} className="show-on-pc" alt="Chương trình Mua Máy giặt cửa trước WW10D tặng Galaxy Fit3" />
                    <img src={logo1mo} className="show-on-mb" alt="Chương trình Mua Máy giặt cửa trước WW10D tặng Galaxy Fit3" />
                </div>
                <div>
                    <img src={logo2pc} className="show-on-pc" alt="Khởi nhịp sống mới" />
                    <img src={logo2mo} className="show-on-mb" alt="Khởi nhịp sống mới" />
                </div>
                <div>
                    <img src={logo3pc} className="show-on-pc" alt="Khởi nhịp sống mới " />
                    <img src={logo3mo} className="show-on-mb" alt="Khởi nhịp sống mới " />
                </div>
                <div>
                    <img src={logo4pc} className="show-on-pc" alt="Khởi nhịp sống mới máy giặt Bespoke AI với AI Wash" />
                    <img src={logo4mo} className="show-on-mb" alt="Khởi nhịp sống mới máy giặt Bespoke AI với AI Wash" />
                </div>
                <div>
                    <img src={logo5pc} className="show-on-pc" alt="Khởi nhịp sống mới máy giặt Bespoke AI với AI Wash" />
                    <img src={logo5mo} className="show-on-mb" alt="Khởi nhịp sống mới máy giặt Bespoke AI với AI Wash" />
                </div>
                <div>
                    <img src={logo6pc} className="show-on-pc" alt="Hình ảnh máy hút bụi Samsung Bespoke AI Jet Lite với lực hút siêu mạnh 280W, tính năng hút lau thông minh, trạm làm sạch tự động và đa nhiệm. Khuyến mãi mở bán từ 21/04 đến 12/05/2025 bao gồm quà tặng lên đến 1.39 triệu đồng, giảm giá đến 4 triệu đồng và trả góp 0%, cùng bảo hành 10 năm Digital Inverter." />
                    <img src={logo6mo} className="show-on-mb" alt="Hình ảnh máy hút bụi Samsung Bespoke AI Jet™ Lite với lực hút siêu mạnh 280W, tính năng hút lau thông minh, trạm làm sạch tự động và đa nhiệm. Khuyến mãi mở bán từ 21/04 đến 12/05/2025 bao gồm quà tặng lên đến 1.39 triệu đồng, giảm giá đến 4 triệu đồng và trả góp 0%, cùng bảo hành 10 năm Digital Inverter." />
                </div>
            </Slider>
        </div>
    )
}

export default HomeKV
