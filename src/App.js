import {  useState } from "react";
import "./App.css";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Alert from "./components/Alert";

const App = () => {

  const [charge, setCharge] = useState('');
  const [amount, setAmount] = useState(0);
  const [alert, setAlert] = useState({show : false});
  const [id, setId] = useState('');
  const [edit, setEdit] = useState(false);

  const [expenses, setExpense] = useState([
    {id: 1, charge: "렌트비", amount : 1600},
    {id: 2, charge: "교통비", amount : 400},
    {id: 3, charge: "식비", amount : 1300}
  ])
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const handleCharge = (e) => {
    setCharge(e.target.value);
    console.log(charge)
  }
  const handleAmount = (e) => {
    setAmount(e.target.valueAsNumber);
    console.log(typeof amount);
  }
  const handleDelete = (id) => {
    const newExpenses = expenses.filter(expense => 
      expense.id !== id
    );
    setExpense(newExpenses)
     handleAlert({type : "danger", text :"아이템이 삭제되었습니다."});
  }
  const handleSubmit  = (e) => {
    e.preventDefault(); // 새로고침 이벤트 제어
    if(charge !== "" && amount > 0) {
      if(edit) {
        const newExpenses = expenses.map((item) => {
          return item.id === id ? {...item, charge, amount} : item;
        });
        setExpense(newExpenses);
        setEdit(false);
        handleAlert({type: 'success', text : '아이템이 수정되었습니다.'});
      } else {
         const newExpense = {id : crypto.randomUUID(), charge, amount}//불변성을 지켜주기 위해서 새로운 expenses 생성
        const newExpenses = [...expenses, newExpense ];
        setExpense(newExpenses)
        handleAlert({type : "success", text :"아이템이 생성되었습니다"});
      }
      setAmount(0);
      setCharge("");

    }else {
      console.log('erre');
        handleAlert({type : "danger", text :"charge는 빈 값일 수 없으며 amount는 0보다 커야 합니다."});
    }
  }
  const handleAlert = ({type, text}) => {
    setAlert({show : true , type, text});
    setTimeout(()=>{
      setAlert({show : false})
    },7000)
  }
  
  const handleEdit = id => {
    const expense = expenses.find((item) => 
      item.id == id
    );
    const {charge, amount} = expense;
    setCharge(charge);
    setAmount(amount);
    setEdit(true);
    setId(id);
  }

  const clearItems = () => {
    setExpense([]);
  }

  return (
    <main className="main-container">
      {alert.show && <Alert type={alert.type} text={alert.text}/> }
      <h1>예산 계산기</h1>
      <div style={{width:'100%', backgroundColor:'white', padding : '1rem'}}>
        <ExpenseForm handleCharge={handleCharge} charge={charge} amount={amount} handleAmount={handleAmount} handleSubmit={handleSubmit} edit={edit}/>
      </div>
      <div style={{width:'100%', backgroundColor:'white', padding : '1rem'}}>
        <ExpenseList expenses={expenses} handleDelete={handleDelete} handleEdit={handleEdit} clearItems={clearItems}/>
      </div>
      <div style={{display : 'flex' , justifyContent:'end', marginTop:'1rem'}}>
        <p style={{fontSize:'2rem'}}>
          총 지출 :
          <span>{total.toLocaleString()}</span>
        </p>
      </div>
    </main>
  )
}

export default App;
