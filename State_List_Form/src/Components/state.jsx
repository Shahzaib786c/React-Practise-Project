const state = (props) => {
  return (
    <div>
      <h2>{props.coun}</h2>
      <button onClick={props.count}>Clicke me </button>
    </div>
  );
};

export default state;
