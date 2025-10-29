import React, {useState} from 'react'
import propTypes from 'prop-types'

const Policy = ({id, checked, require, errMsg, message}) => {
  const [isChecked, setIsChecked] = useState(checked)

  return (
    <div className="form-submit-row form-submit-row--mb-15" >
      <div className={`form-submit__group form-submit__group--confirm  ${isChecked ? 'confirm' : 'has-error'}`} data-field-name={id} data-required={require}>
        <div className="form-submit__input form-submit--confirm">
          <div className="confirm--line">
            <input type="checkbox" id={id} name={id} defaultChecked={ checked} onClick={() => setIsChecked(!isChecked)} />
            <label className="label fs-normal" htmlFor={id}>{message}</label>
          </div>
          
        </div>
        <div className="form-submit__error"><span>{errMsg}</span></div>
      </div>
    </div>
  )
}


Policy.defaultProps = {
  id: 'policy',
  checked: false,
  validate: false,
  errMsg: 'Vui lòng đồng ý các Chính sách Bảo mật',
  message: 'Vui lòng đồng ý các Chính sách Bảo mật',
  require: false
}   

Policy.propTypes = {
  id: propTypes.string,
  checked: propTypes.bool,
  validate: propTypes.bool,
  errMsg: propTypes.string,
  message: propTypes.string,
  require: propTypes.bool
}

export default Policy
