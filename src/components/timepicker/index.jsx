import React, { useEffect, useRef, useState } from "react";

const genDouble = (num) => num.toString().padStart(2, "0");

const genNumber = (length) => Array.from({ length }, (v, i) => genDouble(i));

const hours = genNumber(24);

const minutes = genNumber(60);

const TimeBox = ({
  customRef = null,
  selected,
  data = [],
  keyName = "",
  handleTime,
}) => {
  return (
    <ul ref={customRef} className="time-slider">
      {data.map((current) => {
        return (
          <li
            key={current}
            onClick={() => handleTime({ [keyName]: current })}
            className={`time-box ${current === selected && "time-selected"}`}
          >
            {current}
          </li>
        );
      })}
    </ul>
  );
};

const TimeInput = ({
  time,
  customRef,
  handleBlur,
  handleInput,
  handleChange,
  ...rest
}) => {
  const { hour, minute } = time;
  return (
    <div className="center gap-0.5" {...rest}>
      <input
        id="hour"
        type="number"
        value={hour}
        onBlur={handleBlur}
        onInput={handleInput}
        onChange={handleChange}
        className="time-input input"
      />
      <span>:</span>
      <input
        id="minute"
        type="number"
        value={minute}
        ref={customRef}
        onBlur={handleBlur}
        onInput={handleInput}
        onChange={handleChange}
        className="time-input input"
      />
    </div>
  );
};

const TimePicker = () => {
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const inputRef = useRef(null);

  const [time, setTime] = useState({ hour: "09", minute: "00" });
  const [trigger, setTrigger] = useState("");

  const { hour, minute } = time;

  const [open, setOpen] = useState(false);

  const autoScroll = () => {
    if (hourRef.current) {
      hourRef.current.scrollTo({
        top: Number(hour) * 48 + 4,
      });
    }
    if (minuteRef.current) {
      minuteRef.current.scrollTo({
        top: Number(minute) * 48 + 4,
      });
    }
  };

  useEffect(() => {
    autoScroll();
  }, [open, trigger]);

  const handleTime = (props) => {
    setTime((prev) => ({ ...prev, ...props }));
    setOpen(false);
  };

  const handleInput = (event) => {
    const { value = "00", id } = event.target || {};
    const total = id === "hour" ? 23 : 59;
    const num = Number(value);
    if (num >= 0 && num <= total && value.length <= 2) {
      return event;
    } else {
      event.target.value = "00";
      return event;
    }
  };

  const handleChange = (event) => {
    const { value = "00", id } = event.target || {};
    setTime((prev) => ({ ...prev, [id]: value }));
    if (id === "hour" && value.length === 2) inputRef.current?.focus();
    setTrigger(id + value);
  };

  const handleBlur = (event) => {
    const { value, id } = event.target || {};
    setTime((prev) => ({ ...prev, [id]: value ? genDouble(value) : "00" }));
    setTrigger(id + value);
  };

  return (
    <div className="relative border rounded-2xl p-1 center">
      <TimeInput
        time={time}
        customRef={inputRef}
        handleBlur={handleBlur}
        handleInput={handleInput}
        handleChange={handleChange}
        onClick={() => setOpen(true)}
      />
      {open ? (
        <div className="border rounded-2xl absolute top-[110%] flex p-1 gap-1">
          <TimeBox
            data={hours}
            keyName="hour"
            selected={hour}
            customRef={hourRef}
            handleTime={handleTime}
          />
          <TimeBox
            data={minutes}
            keyName="minute"
            selected={minute}
            customRef={minuteRef}
            handleTime={handleTime}
          />
        </div>
      ) : null}
    </div>
  );
};

export default TimePicker;
