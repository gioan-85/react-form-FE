import React from 'react'
import PropTypes from 'prop-types'
import $ from 'jquery';

const Popup = ({id, title, desc}) => {
  const closePU = () => {
    $(`.modal`).removeClass('show')
  }
  return (
    <div className="modal" id={id}>
      <div className="modal--container close-modal">
        <div className="modal--dimmer" onClick={closePU}></div>
        <div className="modal-content">
          <p className="icon-button close-button close-modal" 
            onClick={closePU}></p>
          <h2 className="modal-title">
            <b>{title}</b>
          </h2>
          <p className="description">
            {desc}
          </p>
        </div>
      </div>
    </div>
  )
}

Popup.defaultProps = {
  id: 'popup',
  title: 'Hướng dẫn chụp ảnh hóa đơn',
  desc: `*Hướng dẫn chụp và đăng tải ảnh hóa đơn:
- Chụp ảnh bằng camera thường, không sử dụng bộ lọc, hiệu ứng chỉnh ảnh
- Chọn tải ảnh lên hệ thống
*Lưu ý về ảnh hóa đơn mua hàng:
- Chụp ảnh thẳng, tránh để ở vị trí gồ ghề, thiếu ánh sáng
- Ảnh chụp phải rõ nét, không mờ, nhòe, không mất góc
- Hóa đơn phải còn nguyên vẹn, không nhàu nát, không rách, không tẩy xóa chỉnh sửa
** Việc cung cấp hình ảnh giúp chúng tôi kiểm tra được tính xác thực thông tin của Khách hàng. Quý khách hàng vui lòng cung cấp đầy đủ và chính xác thông tin để thuận tiện cho việc nhận quà.`
}
Popup.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  desc: PropTypes.string
}


export default Popup
