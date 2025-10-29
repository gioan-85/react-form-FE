import React from 'react'
import propTypes from 'prop-types'
import $ from 'jquery';

const LinkPopup = ({id, text, puId}) => {
  return (
    <div id={id} className="upload-guild" data-pu={puId} onClick={(e) => {
      e.preventDefault();
      $(`#${puId}`).toggleClass('show');
    }}>
      <span className="icon- icon-info"></span> {text}
    </div>
  )
}

LinkPopup.defaultProps = {
  id: 'link-popup',
  text: 'Hướng dẫn chụp ảnh hoá đơn',
  puId: 'orderBill'
}
LinkPopup.propTypes = {
  id: propTypes.string,
  text: propTypes.string,
  puId: propTypes.string.isRequired
}

export default LinkPopup
