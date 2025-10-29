import React from 'react'
import propTypes from 'prop-types'
import FieldTitle from './FieldTitle'


const SelectBox = ({ id, fieldTitle, options, required }) => {
  return (
    <div className="form-submit__group" data-field-name={id}>
      <div className="form-submit__input">
        <FieldTitle label={fieldTitle} />
        <select id={id} className="address_input fs-normal" autoComplete="none">
          {
            options.map((option, index) => (
              <option key={index} value={option.value} defaultValue={option.selected}>
                {option.label}
              </option>
            ))
          }
        </select>
        <span className="icon- icon-toggle" alt="icon toggle"></span>
        <span className="icon- icon-confirm" alt="icon confirm"></span>
      </div>
      <div className="form-submit__error"><span className="errorMsg"></span></div>
    </div>
  )
}

SelectBox.defaultProps = {
  id: 'select-box',
  fieldTitle: 'Chọn một tùy chọn',
  options: [
    { value: 'fridge', label: 'Tủ lạnh' },
    { value: 'washing machine', label: 'Máy giặt' },
    { value: 'vacuum cleaner', label: 'Máy hút bụi', selected: true }
  ],
  required: false
}
SelectBox.propTypes = {
  id: propTypes.string,
  fieldTitle: propTypes.string,
  options: propTypes.arrayOf(
    propTypes.shape({
      value: propTypes.string.isRequired,
      label: propTypes.string.isRequired,
      selected: propTypes.bool
    })
  ),
  required: propTypes.bool
}

export default SelectBox
