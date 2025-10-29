import React from 'react'
import propTypes from 'prop-types'

const FieldTitle = ({label, require}) => {
  return (
    <div className="text-wrapper">
      <label className="label f-bold fs-normal" htmlFor="campaign" data-required={require}>{label}</label>
    </div>
  )
}

FieldTitle.defaultProps = {
  label: 'Chương trình mua',
  require: false
}
FieldTitle.propTypes = {
  label: propTypes.string.isRequired,
  require: propTypes.bool
}


export default FieldTitle
