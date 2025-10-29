let dataForm = {}

const form = '.form-submit__group'
const spanErrorText = '.form-submit__error span'

const isQA = window.location.href.indexOf('samsungbespokeai.com.vn') == -1

const cloudVisionApiKey = isQA
  ? 'AIzaSyB0jNKrjBw66psDNPvJ1lczIJIROc-NXHk'
  : 'AIzaSyAEwHaNixQMQYic2j0U_TkP8tnlYhhAQOU'
const cloudVisionApi = 'https://vision.googleapis.com/v1/images:annotate?key='

const apiUrl = isQA
  ? 'https://cms-dotcom-v2.mintvietnam.com/api/subscriptions/campaign_demo_01'
  : 'https://cms-dotcom-v2.mintvietnam.com/api/subscriptions/bespoke-ai-family-hub'

// samsung 68
// const formCode = isQA ? '009-0711-savina-instore-frmprd' : '009-0711-savina-instore-frmprd'

// samsung west lake

const formCode = isQA
  ? 'demo-form-01'
  : 'bespoke-ai-family-hub-form-2024-12-18'

var captchaResponse = ''

let city = (/* unused pure expression or super */ null && ([]))
const district = (/* unused pure expression or super */ null && ([]))
const ward = (/* unused pure expression or super */ null && ([]))


let renderOption = (list, select) => {
  let content = list == city ? `<option value="" disabled selected>Tỉnh/Thành phố</option>` : list == district ? `<option value="" disabled selected>Quận/Huyện</option>` : `<option value="" disabled selected>Phường/Xã</option>`
  list.forEach((e, i) => {
    content += `<option value="${e.code}" data-slug="${e.slug}">${e.name}</option>`
  })

  select.html(content)
}

let getName = (code, list) => {
  let item = list.find(e => {
    return e.code == code
  })
  return item.name_with_type
}

let sortName = (a, b) => {
  var aName = a.name.toLowerCase(),
    bName = b.name.toLowerCase()

  return aName < bName ? -1 : aName > bName ? 1 : 0
}

function CloudVisionBase64(imgBase64, input, type) {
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
  // var e = new XMLHttpRequest()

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

      if (input.is('#orderImage')) {
        // find in arr have field date
        $('.orderImage').text('Đã tải ảnh chụp hoá đơn')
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
      if (input.is('#prodSerialImg')) {
        // find in arr have field SERIAL
        $('.prodSerialImg').text('Đã tải ảnh chụp tem sản phẩm')
        arr.forEach((e, i) => {
          if (e.indexOf('SERIAL') != -1 && arr[i + 1]) {
            input.closest(form).removeClass('has-error')
            $('#prod_serial')
              .val(arr[arr.length - 1])
              .trigger('blur')
            getSuccess = true
          }
        })


      }

      getSuccess
        ? input.closest(form).removeClass('has-error')
        : input.closest(form).addClass('has-error')

      let path = input.val()
      let f_full_name = path.split('\\')
      f_full_name = f_full_name[f_full_name.length - 1]

      let f_name = f_full_name.split('.')
      f_name = f_name[0]

      input.closest(form).find('span.file-name').text(f_name)
      input.closest(form).find('.upload-file-name').show()
      input.closest(form).find('.hidden-img').attr('src', imgBase64)
    }
  })
}

function readFile() {
  let ele = $(this)
  // console.log(ele)
  let imgBase64 = ''
  if (!this.files || !this.files[0]) return

  const FR = new FileReader()
  FR.addEventListener('load', function (evt) {
    imgBase64 = evt.target.result

    CloudVisionBase64(imgBase64, ele)
  })

  FR.readAsDataURL(this.files[0])
}

$(async function () {
  await $.ajax({
    url: './javascripts/mask.js'
  })

  let
    $campaign = $('#campaign'),
    $FullName = $('#firstName'),
    $Email = $('#email'),
    $Phone = $('#phone'),
    $CCCD = $('#CCCD'),
    $ISSUEDAY = $('#issue'),
    $Policy = $('#policy'),
    // $ReceiveEmail = $('#receiveEmail'),
    $HomeNumber = $('#homeNumber'),
    // $Street = $('#street'),
    // $Ward = $('#selectWard'),
    // $District = $('#selectDistrict'),
    // $City = $('#selectCity'),
    // $AddOptional = $('#addressOptional'),
    $OrderDate = $('#orderDate'),
    $ProdSerial = $('#prod_serial'),
    // $ProdNumber = $('#prod_number'),
    $OrderImg = $('#orderImage'),
    $ProdSerialImg = $('#prodSerialImg'),
    $prodSerialImgBase64 = $('#prodSerialImgBase64'),
    $orderImageBase64 = $('#orderImageBase64'),
    specialCharacter = /[~\!\@\#\$\%\^\&\*\(\)\=\+\{\}\[\]\:\;\"\'\<\>\.\|\?]/

  $CCCD.mask('000000000000')
  $Phone.mask('AZ00000000', {
    translation: {
      'A': {
        pattern: /[0]/,
      },
      'Z': {
        pattern: /[3,5,7,8,9]/,
      },
    }
  })
  // $ProdSerial.mask('aaaaaaaaaaaaaaa', {
  //   translation: {
  //     a: { pattern: /[a-zA-Z0-9]/ }
  //   }
  // })

  // $ProdNumber.mask('aaaaaaaaaaaaaa', {
  //   translation: {
  //     a: { pattern: /[a-zA-Z0-9]/ }
  //   }
  // })

  // $ProdNumber.mask('AAA 000-S0S')
  toDay = new Date(),

    $OrderDate.mask('00-00-0000')
  $OrderDate.datepicker({
    changeMonth: true,
    changeYear: true,
    dateFormat: 'dd-mm-yy',
    maxDate: "0"
  })

  $ISSUEDAY.mask('00-00-0000')
  $ISSUEDAY.datepicker({
    changeMonth: true,
    changeYear: true,
    dateFormat: 'dd-mm-yy',
    maxDate: "0"
  })

  // citys.sort(sortName)

  // renderOption(citys, $('#selectCity'))

  // $('#selectCity').on('change', function () {
  //   let districtsOfCity = []
  //   let city_code = $('#selectCity').val()

  //   districts.forEach((e, i) => {
  //     if (e.parent_code == city_code) districtsOfCity.push(e)
  //   })
  //   districtsOfCity.sort(sortName)
  //   renderOption(districtsOfCity, $('#selectDistrict'))
  // })

  // $('#selectDistrict').on('change', function () {
  //   let wardOfDistrict = []
  //   let code = $('#selectDistrict').val()

  //   wards.forEach((e, i) => {
  //     if (e.parent_code == code) wardOfDistrict.push(e)
  //   })
  //   wardOfDistrict.sort(sortName)
  //   renderOption(wardOfDistrict, $('#selectWard'))
  // })

  $OrderImg.on('change', readFile)
  $ProdSerialImg.on('change', readFile)

  function isChecked(checkbox) {
    checkbox.is(':checked')
      ? checkbox.parents(form).removeClass('has-error')
      : checkbox.parents(form).addClass('has-error').removeClass('confirm')

    return checkbox.is(':checked') ? true : false
  }

  function validateNotNull(str) {


    if (str.val().length > 1 && !specialCharacter.test(str.val())) {
      str.parents(form).removeClass('has-error')
      return true
    } else {
      let text_error = 'Vui lòng nhập thông tin'
      if (specialCharacter.test(str.val()))
        text_error = 'Mã số seri không đúng'
      str.parents(form).addClass('has-error').removeClass('confirm').
        find(spanErrorText)
        .text(text_error)
      return false
    }
  }

  function validateName(name) {

    if (name.val().length > 1) {
      if (allCharactersSame(name.val())) {
        name
          .parents(form)
          .find('.errorMsg')
          .text('Họ và tên có ít nhất 2 chữ cái không trùng nhau')
          .show()
        name.parents(form).addClass('has-error').removeClass('confirm')
        return false
      } else {
        name.parents(form).removeClass('has-error')
        return true
      }
    } else {
      let text_error =
        name.val().length == 0 ? 'Họ và tên không được bỏ trống' : name.val().length == 1 ? 'Họ và tên bao gồm 2 chữ trở lên' : ''
      // console.log(text_error)
      name.parents(form).find('.errorMsg').text(text_error).show()
      name.parents(form).addClass('has-error').removeClass('confirm')
      return false
    }
  }

  function allCharactersSame(s) {
    let n = s.length
    for (let i = 1; i < n; i++) if (s[i] != s[0]) return false
    return true
  }

  function validateEmail(email) {
    let isEmail =
      /^([a-zA-Z0-9\-\_\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(
        email.val()
      ) && email.val().indexOf(' ') == -1

    email.val() && isEmail
      ? email.parents(form).removeClass('has-error')
      : email.val()
        ? $Email
          .parents(form)
          .addClass('has-error')
          .removeClass('confirm')
          .find(spanErrorText)
          .text('Email không đúng định dạng')
        : email
          .parents(form)
          .addClass('has-error')
          .removeClass('confirm')
          .find(spanErrorText)
          .text('Email không được phép để trống')
    return isEmail
  }

  function validateDay(day) {
    let isDay = true
    let val = day.val()

    val = val.split('-').reverse()
    val = val[0] + '/' + val[1] + '/' + val[2]

    if (val && new Date(val).toString() != 'Invalid Date' && val.length == 10) {
      day.parents(form).removeClass('has-error')
      isDay = true
    } else {
      day.parents(form).addClass('has-error').removeClass('confirm')
      isDay = false
    }

    return isDay
  }

  function validatePhoneNumber(phone) {
    const regexPhoneNumber = /(0[3|5|7|8|9])+([0-9]{8})\b/g

    let val = phone.val()

    if (val.length == 10 && regexPhoneNumber.test(phone.val())) {
      phone.parents(form).removeClass('has-error')
      return true
    } else {
      let text_error =
        val.length == 10
          ? 'Số điện thoại không đúng định dạng'
          : val.length == 0 ? 'Số điện thoại không được phép để trống' : 'Số điện thoại không đúng định dạng'
      phone
        .parents(form)
        .addClass('has-error')
        .removeClass('confirm')
        .find(spanErrorText)
        .text(text_error)
      return false
    }
  }

  function validateStrLength(CCCD, length) {
    let val = CCCD.val()

    if (val.length < length) {
      CCCD.parents(form).addClass('has-error').removeClass('confirm')
      return false
    } else {
      CCCD.parents(form).removeClass('has-error')
      return true
    }
  }

  function valideCampaign() {
    $campaign
    let campaign = $('#campaign'),
      isCampaign = true

    if (
      campaign.val()
    ) {
      let text_error =
        !camapaign.val()
          ? 'Chương trình không được phép để trống'
          : 'error'
      isAddress = false
    } else {
    }

    return isCampaign
  }

  function validateAddress($HomeNumber) {
    // let city = $('#selectCity'),
    //   district = $('#selectDistrict'),
    //   ward = $('#selectWard'),
    //   street = $('#street'),
    let isAddress = true

    // console.log($HomeNumber.val())

    if (
      // !city.val() ||
      // !district.val() ||
      // !ward.val() ||
      // !street.val() ||
      // !homeNumber.val()
      $HomeNumber.val() == '' || specialCharacter.test($HomeNumber.val()) || $HomeNumber.val().length <= 2
    ) {
      let text_error =
        // ! city.val()
        // ? 'Tỉnh/Thành phố không được phép để trống'
        // : !district.val()
        // ? 'Quận/Huyện không được phép để trống'
        // : !ward.val()
        // ? 'Phường/Xã không được phép để trống'
        // : !street.val()
        // ? 'Đường phố không được phép để trống'
        $HomeNumber.val() == ''
          ? 'Số nhà không được phép để trống'
          : specialCharacter.test($HomeNumber.val()) ? 'Địa chỉ không đúng định dạng' : 'Địa chỉ không đúng định dạng'

      $HomeNumber
        .closest(form)
        .removeClass('confirm')
        .addClass('has-error')
        .find(spanErrorText)
        .text(text_error)

      isAddress = false
    } else {
      $HomeNumber.closest(form).removeClass('has-error')
    }

    // console.log(text_error)
    return isAddress
  }

  function validateImgBase64(img) {
    if (img.attr('src').length > 0) {
      img.closest(form).removeClass('has-error')
      return true
    } else {
      img.closest(form).addClass('has-error')
      return false
    }
  }

  function validateForm() {
    let errorCount = 0

    validateName($FullName) ? true : errorCount++
    validateEmail($Email) ? true : errorCount++
    validatePhoneNumber($Phone) ? true : errorCount++
    validateStrLength($CCCD, 12) ? true : errorCount++
    $CCCD.trigger('focusout')
    validateDay($ISSUEDAY) ? true : errorCount++
    validateAddress($HomeNumber) ? true : errorCount++

    validateDay($OrderDate) ? true : errorCount++

    // validateStrLength($ProdSerial, 15) ? true : errorCount++
    validateNotNull($ProdSerial) ? true : errorCount++

    // validateStrLength($ProdNumber, 14) ? true : errorCount++
    // validateImgBase64($prodSerialImgBase64) ? true : errorCount++
    validateImgBase64($orderImageBase64) ? true : errorCount++

    isChecked($Policy) ? true : errorCount++
    // isChecked($ReceiveEmail) ? true : errorCount++

    // console.log(errorCount)
    return errorCount
  }

  function submitForm(data) {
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
        let err_msg = 'Có lỗi trong quá trình đăng ký, vui lòng thử lại!'

        void Swal.fire({
          icon: 'error',
          text: err_msg,
          confirmButtonText: 'Đồng ý'
        })

        $('#jsSubmit').removeClass('loading').prop('disabled', !1)
      })
  }

  $FullName.alphanum({
    allowSpace: true,
    allowUpper: true,
    allowNumeric: true,
    allowOtherCharSets: true
  })

  $FullName.on('focusout', function () {
    validateName($FullName) ? $FullName.parents(form).addClass('confirm') : null
  })

  $Phone.on('focusout', function () {
    validatePhoneNumber($Phone)
      ? $Phone.parents(form).addClass('confirm')
      : null
  })

  $Email.on('focusout', function () {
    validateEmail($Email) ? $Email.parents(form).addClass('confirm') : null
  })

  // $Street.on('focusout', function () {
  //   validateAddress() ? $Street.parents(form).addClass('confirm') : null
  // })

  $HomeNumber.on('focusout', function () {
    validateAddress($HomeNumber) ? $HomeNumber.parents(form).addClass('confirm') : null

    // console.log(validateNotNull($HomeNumber))
    // validateNotNull($HomeNumber) ? $HomeNumber.parents(form).addClass('confirm') : null
  })

  // $City.on('change', function () {
  //   validateAddress() ? $HomeNumber.parents(form).addClass('confirm') : null
  // })

  // $District.on('change', function () {
  //   validateAddress() ? $HomeNumber.parents(form).addClass('confirm') : null
  // })

  // $Ward.on('change', function () {
  //   validateAddress() ? $HomeNumber.parents(form).addClass('confirm') : null
  // })

  $CCCD.on('focusout', function () {
    validateStrLength($CCCD, 12)
      ? $CCCD.parents(form).addClass('confirm')
      : $CCCD
        .parents(form)
        .addClass('has-error')
        .removeClass('confirm')
        .find(spanErrorText)
        .text(
          $CCCD.val().length == 0
            ? 'Số CCCD không được phép để trống'
            : 'Số CCCD không đúng định dạng'
        )
  })

  $ISSUEDAY.on('change forcusout', function () {
    if (validateDay($ISSUEDAY)) {
      $ISSUEDAY.parents(form).addClass('confirm')
    } else {
      let text_error =
        $ISSUEDAY.val().length == 0
          ? 'Ngày cấp CCCD/CC không được bỏ trống'
          : 'Ngày cấp CCCD/CC không đúng định dạng'
      $ISSUEDAY
        .parents(form)
        .addClass('has-error')
        .removeClass('confirm')
        .find(spanErrorText)
        .text(text_error)
    }
  })

  $OrderDate.on('change forcusout', function () {
    validateDay($OrderDate)
      ? $OrderDate.parents(form).addClass('confirm')
      : null
  })


  $ProdSerial.on('focusout', function () {
    if (validateNotNull($ProdSerial)) {
      $ProdSerial.parents(form).addClass('confirm')
      $('.form-submit__seri').removeClass('has-error')
    }
  })
  // $ProdSerial.on('focusout', function () {
  //   if (validateStrLength($ProdSerial, 15))
  //   {
  //     $ProdSerial.parents(form).addClass('confirm')
  //     $('.form-submit__seri').removeClass('has-error')
  //   }
  // })


  // $ProdNumber.on('focusout', function () {
  //   validateStrLength($ProdNumber, 14)
  //     ? $ProdNumber.parents(form).addClass('confirm')
  //     : null
  // })

  function resetForm() {
    $FullName.val('')
    $Email.val('')
    $Phone.val('')
    $HomeNumber.val('')
    // $Street.val(''),
    // $Ward.val(''),
    // $District.val(''),
    // $City.val(''),
    // $AddOptional.val(''),
    $CCCD.val('')
    $ISSUEDAY.val('')
    $Policy.prop('checked', false)
    $OrderImg.val('')
    $ProdSerialImg.val('')
    $OrderDate.val('')
    $ProdSerial.val('')
    $orderImageBase64.attr('src', '')
    // $ProdNumber.val('')

    $('.form-submit__group.confirm').removeClass('confirm')
    $('.upload-file-name').hide()
    $('.orderImage').text('Tải ảnh chụp hoá đơn')
    $('.prodSerialImg').text('Tải ảnh chụp tem sản phẩm')
  }

  $Policy.on('change', function () {
    isChecked($Policy)
  })

  // $ReceiveEmail.on('change', function () {
  //   isChecked($ReceiveEmail)
  // })

  $('#jsSubmit').on('click', function (l) {
    l.preventDefault()

    var d = validateForm()

    if (d > 0) {
      $('body').animate({
        scrollTop: $('.has-error').offset().top
      }, 500)
      return
    }

    captchaResponse = grecaptcha.getResponse()

    dataForm = {
      campaign: $campaign.val(),
      fullname: $FullName.val(),
      phone: $Phone.val(),
      email: $Email.val(),
      env: 'frontend-samsung',
      url: window.location.href,
      medium: window.location.search,
      f_key: formCode,
      identify_number: $CCCD.val(),
      identify_create_date: $ISSUEDAY.val(),
      order_date: $OrderDate.val(),
      order_image: $orderImageBase64.attr('src'),
      product_serial_image: $prodSerialImgBase64.attr('src'),
      order_address_number: $HomeNumber.val(),
      // order_address_street: $Street.val(),
      // order_address_wards: getName($Ward.val(), wards),
      // order_address_district: getName($District.val(), districts),
      // order_address_city: getName($City.val(), citys),
      // order_address_village: $AddOptional.val(),
      order_number: 'XXXXXXXXXXXXXXX',
      // order_number: $ProdNumber.val(),
      product_serial: $ProdSerial.val().toUpperCase(),
      'g-recaptcha-response': captchaResponse
    }

    if (captchaResponse.length > 0) {
      $('#jsSubmit').addClass('loading').prop('disabled', true)
      $('.recaptcha-message').slideUp()
      submitForm(dataForm)
    } else {
      $('.recaptcha-message').slideDown()
    }
  })

  $('.upload-guild').on('click', function () {
    $('#' + $(this).data('pu')).addClass('show')
  })

  $('.modal').on('click', function (r) {
    if ($(r.target).hasClass('close-modal'))
      $(this).removeClass('show')

    location.reload();
  })

  $('.link-to').on('click', function () {
    // $(this).toggleClass('show')
    // $('.tnc--content').slideToggle()
    $('body').animate(
      {
        scrollTop: $('#tnc-wrapper').offset().top
      },
      500
    )
  })
})


$(document).ready(function () {
  $('#section-hero').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    dots: true
  });


})