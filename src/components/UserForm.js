import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import SelectBox from './SelectBox'
import InputField from './InputField'
import MyDatePicker from './MyDatePicker'
import FieldTitle from './FieldTitle'
import LinkPopup from './LinkPopup'
import Popup from './Popup'
import parse from 'html-react-parser'
import FileUpload from './FileUpload'
import Policy from './Policy'
import $ from 'jquery'

const cloudVisionApiKey = 'AIzaSyAEwHaNixQMQYic2j0U_TkP8tnlYhhAQOU'
const cloudVisionApi = 'https://vision.googleapis.com/v1/images:annotate?key='

const orderBillPopupDesc = `<b>*Hướng dẫn chụp và đăng tải ảnh hóa đơn:</b><br />
            - Chụp ảnh bằng camera thường, không sử dụng bộ lọc, hiệu ứng chỉnh ảnh<br />
            - Chọn tải ảnh lên hệ thống<br /><br />
            <b>*Lưu ý về ảnh hóa đơn mua hàng:</b><br />
            - Chụp ảnh thẳng, tránh để ở vị trí gồ ghề, thiếu ánh sáng<br />
            - Ảnh chụp phải rõ nét, không mờ, nhòe, không mất góc<br />
            - Hóa đơn phải còn nguyên vẹn, không nhàu nát, không rách, không tẩy xóa chỉnh sửa<br /><br />
            ** Việc cung cấp hình ảnh giúp chúng tôi kiểm tra được tính xác thực thông tin của Khách hàng. Quý khách hàng vui lòng cung cấp đầy đủ và chính xác thông tin để thuận tiện cho việc nhận quà.`

const seriProdDesc = `Số thứ tự (Serial) được dán trên mỗi sản phẩm của Samsung, mỗi sản phẩm sẽ có Số thứ tự (Serial) khác nhau<br /><br /><b>*Hướng dẫn chụp và tải ảnh:</b><br />- Chụp ảnh bằng camera thường, không sử dụng bộ lọc, hiệu ứng chỉnh ảnh<br />- Chọn tải ảnh lên hệ thống<br />- Chụp gần và rõ tem sản phẩm<br /><br /><b>*Lưu ý về ảnh chụp Số thứ tự (Serial):</b><br />- Chụp ảnh ở nơi có đầy đủ ánh sáng<br />- Ảnh chụp phải rõ nét từng số, không bị mờ, nhòe<br />- Tem chứa Số thứ tự serial phải còn nguyên vẹn, con số không chỉnh sửa, tẩy xóa<br /><br />** Việc cung cấp hình ảnh giúp chúng tôi kiểm tra được tính xác thực thông tin của Khách hàng. Quý khách hàng vui lòng cung cấp đầy đủ và chính xác thông tin để thuận tiện cho việc nhận quà.`

const form = '.form-submit__group'
const apiUrl = ''
let formData = []

const UserForm = () => {
  // const recaptchaRef = useRef(null);
  const [recaptchaValue, setRecaptchaValue] = useState(null);

  function onCaptchaChange(value) {
    setRecaptchaValue(value);
  }

  const campainOptions = [
    { value: 'fridge', label: 'Tủ lạnh' },
    { value: 'washing machine', label: 'Máy giặt' },
    { value: 'vacuum cleaner', label: 'Máy hút bụi', selected: true }
  ]

  const validateForm = () => {
    let isValid = true;
    formData = []
    $('.form-submit__group').has('[data-required="true"]').each((i,e) => {
      let parent = $(e);

      let value = parent.find('input').val();

      if (value === '' || value === null) {
        parent.find('.errEmptyMsg').show();
        parent.find('.errMsg').hide();
        parent.removeClass('confirm').addClass('has-error')
        isValid = false

      } else {
        parent.find('input').trigger('keyup')
        formData.push([parent.attr('data-field-name'), value])
      }
    })

    return isValid
  }

  const resetForm = () => {
    $('.form-submit__group').has('[data-required="true"]').each((i,e) => {
      let parent = $(e);
      parent.removeClass('has-error confirm')
      parent.find('input').val('')
      parent.find('.errEmptyMsg').hide();
      parent.find('.errMsg').hide();
      if(parent.find('input').attr('type') === 'checkbox') {
        parent.find('input').prop('checked', false)
      }
      if(parent.find('input').attr('type') === 'file') {
        parent.find('input').val('')
        parent.find('span.file-name').text('')
        parent.find('.upload-file-name').hide()
        parent.find('.hidden-img').attr('src', '')
      }
    })
    formData = []
    setRecaptchaValue(null);
    if (window.grecaptcha && recaptchaValue) {
      window.grecaptcha.reset();
    }
  }

  const submitForm = (data) => {
    $.ajax({
      url: apiUrl,
      method: 'post',
      data: data
    })
      .done(res => {
        $('#jsSubmit').removeClass('loading').prop('disabled', !1)
        $('#modalSuccess').addClass('show')
        resetForm()
      })
      .fail(err => {
        // console.log(err)
        $('#modalFail').addClass('show')


        $('#jsSubmit').removeClass('loading').prop('disabled', !1)
      })
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    // if (recaptchaValue) {
    //   // Send recaptchaValue to your backend for verification
    //   console.log('reCAPTCHA token:', recaptchaValue);
    //   // Proceed with form submission
    // } else {
    //   alert('Please complete the reCAPTCHA.');
    // }

    if (!validateForm()) {
      return;
    }

    formData = Object.fromEntries(formData)
    console.log(formData)
    $('#jsSubmit').addClass('loading').prop('disabled', true)
    setTimeout(() => {
      $('#jsSubmit').removeClass('loading').prop('disabled', false)
      $('#modalSuccess').addClass('show')
    }, 2000);
    // submitForm(formData)
    
    // Send token to backend for verification
  };


  const CloudVisionBase64 = (imgBase64, input, type) => {
    let base64Json = {
      requests: [
        {
          image: {
            content: imgBase64.split(',')[1]
          },
          features: [
            {
              type: type ? type : 'DOCUMENT_TEXT_DETECTION'
              // maxResults: 1
            }
          ]
        }
      ]
    }

    // console.log('base64Json', base64Json)
    // console.log($(`#${input}`))

    $.ajax({
      url: cloudVisionApi + cloudVisionApiKey,
      type: 'post',
      dataType: 'json',
      contentType: 'application/json',
      data: JSON.stringify(base64Json),
      success: function (data) {
        // console.log(data.responses[0])
        let desc = data.responses[0].fullTextAnnotation.text
        let arr = desc.split('\n')
        // console.log(arr)
        let getSuccess = false

        if (input === 'orderBill') {
          // find in arr have field date
          $(`.${input}`).find('.orderImage').text('Đã tải ảnh chụp hoá đơn')
          getSuccess = true
          // return
          // arr.forEach((e, i) => {
          //   if (e.indexOf('date') != -1) {
          //     let date = e
          //     date = date.split(':')[1].replace(' ', '')
          //     $('#orderDate').val(date.replace(/\./g, '-')).trigger('change')
          //     getSuccess = true
          //   }
          // })
        }
        if (input === 'prodSerialImg') {
          // find in arr have field SERIAL
          $(`.${input}`).text('Đã tải ảnh chụp tem sản phẩm')
          arr.forEach((e, i) => {
            if (e.indexOf('SERIAL') !== -1 && arr[i + 1]) {
              $(`#${input}`).closest(form).removeClass('has-error')
              $('#prod_serial')
                .val(arr[arr.length - 1])
                .trigger('keyup')
              getSuccess = true
            }
          })


        }

        getSuccess
          ? $(`#${input}`).closest(form).removeClass('has-error')
          : $(`#${input}`).closest(form).addClass('has-error')

        let path = $(`#${input}`).val()
        let f_full_name = path.split('\\')
        f_full_name = f_full_name[f_full_name.length - 1]

        let f_name = f_full_name.split('.')
        f_name = f_name[0]

        $(`#${input}`).closest(form).find('span.file-name').text(f_name)
        $(`#${input}`).closest(form).find('.upload-file-name').show()
        $(`#${input}`).closest(form).find('.hidden-img').attr('src', imgBase64)
      }
    })
  }

  return (
    <div className="register">
      <div id="register-form">
        <p className="register--header fs-title"><span className="f-bold">Thông tin nhận quà</span></p>
        <div className="form-submit-row">
          <SelectBox id="campaign" fieldTitle="Chương trình mua" options={campainOptions} require={true} />
        </div>
        <div className="form-submit-row">
          <InputField id="name" fieldTitle="Họ và tên" type='name' placeholder='Nhập họ và tên của bạn' require={true} validate={true} errMsg='Họ tên không đúng định dạng' errEmptyMsg='Họ tên không được để trống'/>
        </div>
        <div className="form-submit-row">
          <InputField id="phone" fieldTitle="Điện thoại" type='phone' validate={true} mask={true} placeholder='Nhập số điện thoại của bạn' require={true} errMsg='Số điện thoại không đúng định dạng' errEmptyMsg='Số điện thoại không được để trống'/>
        </div>
        <div className="form-submit-row">
          <InputField id="email" fieldTitle="Email" type='email' validate={true} placeholder='Nhập email của bạn' require={true} errMsg='Email không đúng định dạng' errEmptyMsg='Email không được để trống'/>
        </div>
        <div className="form-submit-row">
          <InputField id="address" fieldTitle="Địa chỉ nhận quà" type='address' validate={true} placeholder='Nhập địa chỉ của bạn' require={true} errMsg='Địa chỉ không đúng định dạng' errEmptyMsg='Địa chỉ không được để trống'/>
        </div>
        <div className="form-submit-row__two-col">
          <div className="form-submit-row">
            <InputField id="cccd" fieldTitle="CCCD" type='cccd' placeholder='Nhập CCCD của bạn' require={true} validate={true} mask={true} errMsg='CCCD không đúng định dạng' errEmptyMsg='CCCD không được để trống'/>
          </div>
          <div className="form-submit-row">
            <MyDatePicker id="issue_date" fieldTitle="Ngày cấp" require={true} errMsg='Ngày cấp không đúng định dạng' errEmptyMsg='Ngày cấp không được để trống'/>
          </div>
        </div>
        <p className="register--header fs-title"><span className="f-bold">Thông tin đơn hàng</span></p>
        <div className="form-submit-row">
          <MyDatePicker id="order_date" fieldTitle="Ngày mua hàng" require={true} errMsg='Ngày mua hàng không đúng định dạng' errEmptyMsg='Ngày mua hàng không được để trống'/>
        </div>
        <div className="form-submit-row">
          <div className="form-submit__group" data-field-name='orderBillImg'>
            <div className="form-submit__input">
              <FieldTitle label="Hình ảnh hoá đơn/phiếu mua hàng" require={true} />
              <LinkPopup id="openPuOrderGuild" puId="orderImage" text="Hướng dẫn chụp ảnh hóa đơn" require={true} />
              <FileUpload id="orderBill" fieldTitle="Tải ảnh chụp hoá đơn" onFileLoad={CloudVisionBase64} require={true} errMsg='Vui lòng tải ảnh hoá đơn'/>
            </div>
          </div>
        </div>
        <p className="register--header fs-title"><span className="f-bold">Thông tin sản phẩm</span></p>
        <div className="form-submit-row">
          <div className="form-submit__group" data-field-name='prodSerialImg' data-required="true">
            <div className="form-submit__input">
              <FieldTitle label="Hình ảnh tem sản phẩm" require={true} />
              <LinkPopup id="openPuOrderGuild" puId="orderSerial" text="Hướng dẫn chụp ảnh tem sản phẩm" require={true} />
              <FileUpload id="prodSerialImg" fieldTitle="Tải ảnh chụp hoá đơn" onFileLoad={CloudVisionBase64} require={true} errMsg='Vui lòng tải ảnh tem sản phẩm'/>
            </div>
            
          </div>
        </div>
        <p className="register--sub-title"><span>Hoặc</span></p>
        <div className="form-submit-row">
          <InputField id="prod_serial" fieldTitle="Mã số seri" type='serial' placeholder='R58N60MVXXX' require={true} validate={true} errMsg='Số seri không đúng định dạng' errEmptyMsg='Số seri không được để trống'/>
        </div>
        <p className="register--header fs-title"></p>
        <Policy id="policy" checked={true} validate={true} errMsg="Vui lòng đồng ý các Chính sách Bảo mật" message="Tôi đã đọc và đồng ý với các Chính sách Bảo mật của Samsung" require={true} />
        <ReCAPTCHA
          id="reCaptchaV2"
          // ref={recaptchaRef}
          sitekey="6LcxDVEpAAAAALIg6TXFYAqbWug846vRIZ7TN1R3"
          onChange={onCaptchaChange} // For checkbox reCAPTCHA
          size="invisible" // For invisible reCAPTCHA
        />
        <div className="form-submit__group form-submit__group--btn">
          <button id="jsSubmit" onClick={handleSubmit} className="cta cta--black btn-spin" type="submit" data-callback="onSubmit" data-action="submit" data-omni-type="microsite" data-omni="" ga-ca="microsite" ga-ac="learn more" ga-la="" tagging="">
            <span className="btn-spin-text">Gửi ngay</span>
            <span className="btn-loading-text">Vui lòng chờ...</span>
            <span className="btn-spin-icon">
              <span className="anticon">
                <svg className="anticon-spin" viewBox="0 0 1024 1024" focusable="false" data-icon="loading" width="1em" height="1em" fill="currentColor" aria-hidden="true">
                  <path d="M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z"></path>
                </svg>
              </span>
            </span>
          </button>
        </div>

        <div className="recaptcha-message">Vui lòng check captcha</div>
      </div>
      <Popup id="orderImage" title="Hướng dẫn chụp ảnh hóa đơn" desc={parse(orderBillPopupDesc)} />
      <Popup id="orderSerial" title="Hướng dẫn chụp ảnh tem sản phẩm" desc={parse(seriProdDesc)} />
      <Popup id="modalSuccess" title="Thành công!" desc="Cảm ơn bạn đã đăng ký!" />
      <Popup id="modalFail" title="Thất bại!" desc="Sảy ra lỗi trong quá trình đăng ký. Vui lòng thử lại sau vài phút!" />
    </div>
  )
}



export default UserForm
