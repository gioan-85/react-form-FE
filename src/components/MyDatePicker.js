import React, { useState } from "react";
import DatePicker from "react-datepicker";
import FieldTitle from './FieldTitle'
import propTypes from 'prop-types'
import $ from 'jquery';

import "react-datepicker/dist/react-datepicker.css";


const MyDatePicker = ({id, fieldTitle, require, errMsg, errEmptyMsg}) => {
  const [startDate, setStartDate] = useState(null);

  return (
    <div className="form-submit__group" data-field-name={id} data-required={require}>
      <FieldTitle label={fieldTitle} require={require}/>
      <div className="form-submit__input">
        
        <DatePicker
          id={id}
          name={id}
          className="fs-normal"
          editable={false}
          selected={startDate}
          placeholderText="Ngày-Tháng-Năm"
          autoComplete="off"
          onChange={(date) => setStartDate(date)}
          onSelect={() => {
            // handle date selection
            $(`#${id}`).closest('.form-submit__group').addClass('confirm').removeClass('has-error');
          }}
          onKeyDown={(e) => {
            e.preventDefault(); // Prevents typing
          }}
        />
        <span className="icon- icon-confirm" alt="icon confirm"></span>
      </div>
      <div className="form-submit__error">
        <span className="errorMsg errMsg">{errMsg}</span>
        <span className="errorMsg errEmptyMsg">{errEmptyMsg}</span>
      </div>
    </div>
  )

}

MyDatePicker.defaultProps = {
  id: 'date-picker',
  fieldTitle: 'Ngày cấp',
  require: false,
  errMsg: 'Vui lòng chọn ngày hợp lệ',
  errEmptyMsg: 'Vui lòng chọn ngày',
}
MyDatePicker.propTypes = {
  id: propTypes.string,
  fieldTitle: propTypes.string,
  require: propTypes.bool,
  errMsg: propTypes.string,
  errEmptyMsg: propTypes.string,
}

export default MyDatePicker
