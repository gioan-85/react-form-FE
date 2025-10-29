import propTypes from 'prop-types'
import FieldTitle from './FieldTitle'
import $ from 'jquery';


const InputField = ({fieldTitle, id, type, mask, placeholder, validate, require, errMsg, errEmptyMsg}) => {
  $(document).ready(() => {
    if (mask) {
      if (type === 'phone') {
        $(`#${id}`).mask('+84Z00000000', {
          translation: {
            Z: {
              pattern: /[1-9]/,
            },
          },
        })
        return
      }

      // if (type === 'date') {
      //   $(`#${id}`).mask('0000/00/00', {
      //     placeholder: 'YYYY/MM/DD',
      //     translation: {
      //       '0': {
      //         pattern: /[0-9]/,
      //         optional: false
      //       }
      //     }
      //   });
      //   return
      // }

      if (type === 'cccd') {
        $(`#${id}`).mask('000000000000', {
          placeholder: 'CCCD',
          translation: {
            '0': {
              pattern: /[0-9]/,
              optional: false
            }
          }
        });
        return
      }
    }

  });

  if (validate) {
    $(document).ready(() => {
      $(`#${id}`).on('keyup', function () {
        const value = $(this).val();
        const parent = $(this).closest('.form-submit__group');
        const errMsg = parent.find('.errMsg');
        const errEmptyMsg = parent.find('.errEmptyMsg');
        if (value === '') {
          errMsg.hide();
          errEmptyMsg.show();
          parent.removeClass('has-error').removeClass('confirm');
          return;
        }

        if (type === 'name') {

          if (value.length < 2) {
            errMsg.show();
            errEmptyMsg.hide();
            parent.addClass('has-error').removeClass('confirm');
          } else {
            parent.removeClass('has-error').addClass('confirm');
          }
        }

        if (type === 'date') {
          // const datePattern = /^\d{4}\/\d{2}\/\d{2}$/; // YYYY/MM/DD format
          
          let date = new Date(value);
          if (date.toString() === 'Invalid Date') {
            errMsg.show();
            errEmptyMsg.hide();
            parent.addClass('has-error').removeClass('confirm');
          } else {
            parent.removeClass('has-error').addClass('confirm');
          }
        }

        if (type === 'email') {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!emailPattern.test(value)) {
            errMsg.show();
            errEmptyMsg.hide();
            parent.addClass('has-error').removeClass('confirm');
          } else {
            parent.removeClass('has-error').addClass('confirm');
          }
        }

        if (type === 'phone') {
          const phonePattern = /^\+84[1-9][0-9]{8}$/; // +84 followed by 9 digits

          if (!phonePattern.test(value)) {
            errMsg.show();
            errEmptyMsg.hide();
            parent.addClass('has-error').removeClass('confirm');
          } else {
            parent.removeClass('has-error').addClass('confirm');
          }
        }

        if (type === 'address' || type === 'serial') {
          
          if (value.length < 10) {
            errMsg.show();
            errEmptyMsg.hide();
            parent.addClass('has-error').removeClass('confirm');
          } else {
            parent.removeClass('has-error').addClass('confirm');
          }
        }

        if (type === 'cccd') {
          const cccdPattern = /^\d{12}$/; // 12 digits

          if (!cccdPattern.test(value)) {
            errMsg.show();
            errEmptyMsg.hide();
            parent.addClass('has-error').removeClass('confirm');
          } else {
            parent.removeClass('has-error').addClass('confirm');
          }
        }
      });
    });
  }

  return (
    <div className="form-submit__group" data-field-name={id} data-required={require}>
      <FieldTitle label={fieldTitle} require={require}/>
      <div className="form-submit__input">
        <input id={id} name={id} type={'text'} className="fs-normal" placeholder={placeholder} autoComplete={null} readOnly={type==='date'}/>
        <span className="icon- icon-confirm" alt="icon confirm"></span>
      </div>
      <div className="form-submit__error">
        <span className="errorMsg errMsg">{errMsg}</span>
        <span className="errorMsg errEmptyMsg">{errEmptyMsg}</span>
      </div>
    </div>
  )
}

InputField.defaultProps = {
  fieldTitle: 'field title',
  id: 'id',
  type: 'text',
  mask: true,
  placeholder: 'fill out',
  validate: false,
  require: false,
  errMsg: 'Vui lòng điền thông tin hợp lệ',
  errEmptyMsg: 'Vui lòng điền thông tin',
  onChange: () => { },
}

InputField.propTypes = {
  fieldTitle: propTypes.string,
  id: propTypes.string,
  type: propTypes.string,
  mask: propTypes.bool,
  placeholder: propTypes.string,
  validate: propTypes.bool,
  require: propTypes.bool,
  errMsg: propTypes.string,
  errEmptyMsg: propTypes.string,
  onChange: propTypes.func,
}


export default InputField
