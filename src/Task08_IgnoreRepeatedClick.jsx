import { useRef } from "react";

const Task08_IgnoreRepeatedClick = () => {
  const isClicked = useRef(false);
  const handleClick = () => {
    if (!isClicked.current) {
      console.log("Клик обработан");
      isClicked.current = true;
    }
  };

  return <button onClick={handleClick}>Нажми меня</button>;
};

export default Task08_IgnoreRepeatedClick;
