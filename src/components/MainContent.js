import React from 'react'
import UserForm from './UserForm'

const MainContent = () => {
  return (
    <div className="section-cover section-cover--right-form">
      <div className="container">
        <div className="top-content">
          <p className="top-content--title f-bold">Đổi quà ngay</p>
          <p className="top-content--content fs-normal">
            *Tham khảo <a href="./assets/bespokeai_redemption_tnc.pdf" className=""
              target="_blank">Điều khoản & Điều kiện</a> để biết thêm thông tin chương trình.<br/><br/>*Các thông tin dưới
            đây dùng cho mục đích nhận quà từ Samsung. Quý khách vui lòng điền đầy đủ.<br/><br/>*Mọi thắc mắc liên quan
            đến chương trình, vui lòng liên hệ Hotline 1800 588 889 hoặc kênh Zalo chính thức Samsung Vietnam.<br/><br/>
          </p>
        </div>
        <UserForm />
      </div>
    </div>
  )
}

export default MainContent
