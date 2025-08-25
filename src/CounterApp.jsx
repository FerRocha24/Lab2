import React, { Fragment, useState } from 'react'
import PropTypes from 'prop-types'

export const CounterApp = ({ value }) => {
  const [currentValue, setCurrentValue] = useState(value);

  const handleCounterClick = () => {
    setCurrentValue(currentValue + 1);
  };

  const handleResetClick = () => {
    setCurrentValue(0)
  };

  return (
    <Fragment>
      <h1>CounterApp</h1>
      <h2>{currentValue}</h2>
      <h3>
        <button onClick={handleCounterClick}>
          Counter
        </button>
      </h3>
      <h4>
        <button onClick={handleResetClick}>
          Reset
        </button>
      </h4>
    </Fragment>
  )
}

CounterApp.propTypes = {
  value: PropTypes.number.isRequired
}