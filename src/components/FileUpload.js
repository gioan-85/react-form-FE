import React from 'react'
import FieldTitle from './FieldTitle'
import propTypes from 'prop-types'
import $ from 'jquery';
import iconAttach from '../images/icon-attach.svg';
import iconFile from '../images/icon-img.svg';

const FileUpload = ({ id, fieldTitle, require,  onFileLoad, errMsg}) => {
  $(document).ready(function () {
    $(`#${id}`).on('change', function (e) {
      const file = e.target.files[0];
      let imgBase64 = ''
      if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
          $(`#${id}Base64`).attr('src', event.target.result);
          imgBase64 = event.target.result;

          onFileLoad(imgBase64, id)

        };
        reader.readAsDataURL(file);
        $(`#${id}FileName`).text(file.name);
        $(`#${id}`).closest('.form-submit__input').find('.upload-file-name').show()
      } else {
        $(`#${id}FileName`).text('');
        $(`#${id}`).closest('.form-submit__input').find('.upload-file-name').hide()
      }
    });
  });


  return (
    <div className="form-submit__input">

      <input id={id} className="input_upload" name={id} type="file" accept="image/*" required={require} />
      <label htmlFor={id} className={"label_upload fs-normal " + id}>
        <span className="orderImage">{fieldTitle}</span>
        <span className="icon- icon-img">
          <img src={iconFile} className="icon_" alt="icon image" />
        </span>
      </label>
      <img className="hidden-img" id={id + 'Base64'} />
      <div className="upload-file-name">
        <span className="icon- icon-attach"><img src={iconAttach} className="icon_" /></span>
        <span className="file-name" id={id + 'FileName'}></span>
      </div>
      <div className="form-submit__error">
        <span className="errorMsg errEmptyMsg">{errMsg}</span>
      </div>
    </div>
  )
}

FileUpload.defaultProps = {
  id: 'fileUpload',
  fieldTitle: 'Tải ảnh lên',
  require: false,
  errMsg: 'Vui lòng tải ảnh lên',
}
FileUpload.propTypes = {
  id: propTypes.string,
  fieldTitle: propTypes.string,
  require: propTypes.bool,
  errMsg: propTypes.string,
}

export default FileUpload
