function Time(props) {
  return (
    <div>
      <h1 className='test'>Name:  {props.name}</h1>
      <p className='test'>Email: {props.email}</p>
      <p className='test'>Age: {props.age}</p>
      <p>Hello, welcome to my React app! time {new Date().toLocaleTimeString()}</p>
    </div>
  )
}
export default Time;
