import React, { useEffect } from 'react'

const DateAndTime = ({dateTime,setDateTime}) => {
      useEffect(() => {
    const id=setInterval(() => {
      const now = new Date();
      const dateString = now.toLocaleDateString();
      const timeString = now.toLocaleTimeString();
      setDateTime(`${dateString} -- ${timeString}`);
    }, 1000);

    return () => {
      clearInterval(id)
    }
  }, []);
  return (
    <p>{dateTime}</p>
  )
}

export default DateAndTime