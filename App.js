// import React from 'react'

// function App() {
//   return (
//     <div>
//       <h1>Todo List</h1>
//     </div>
//   )
// }
// // to type function component, we can use arrow function as well
// const a = () => {
//   return (
//     <div>
//       <h1>Todo List</h1>
//     </div>
//   )
// }
// // how react is actual looking into it 
// const b = () =>
//   React.createElement ('h1', {}, 'Todo this List');

// const myName =() => {
//   return (<div>
//   <h1>aditya</h1>
// </div>
//   )
// }
// const app = () => {
//   return (
//     <>
//     <myName />
//       <h1 className='myclasname'>Todo List</h1>
//       <p>Awesome! </p>
//       <myName />
//     </>
//   );
// };
// const myName =() => {
//   return 
//   <h1>aditya</h1>;
// };
import React from 'react'
import Resturant from './component/basics/resturant'
import UseState from './component/hooks/useState'
import UseEffect from './component/hooks/useEffect'
import UseReducer from './component/hooks/useReducer'

const App = () => {
  return (
    <>
      <UseState />
      <UseEffect />
      <Resturant />
      <UseReducer />
    </>
  );
};

export default App



