export default function simpleform(){
  const Handlesubmit=(event)=>{
    event.preventDefault();
    console.log(event.target.name.value);
    console.log(event.target.email.value);
  }
  return<>
  <h1> Simple form</h1>
  <form onSubmit={Handlesubmit}>
    <input type="text" name="name" placeholder="Enter your name"/>
    <input type="text" name="email" placeholder="Enter your email"/>
    <button>Submit </button>
  </form>
  </>

}