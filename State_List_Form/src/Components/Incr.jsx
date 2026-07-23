const Incr = (props) => {
  return (
    <div>
      <h2>{props.count}</h2>
      <button onClick={props.onClick}>Clicke me</button>
    </div>
  );
};

export default Incr;
