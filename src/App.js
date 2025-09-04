//
//import logo from './logo.svg';
import myPro from'./S__79323141.jpg';
import Student from './component/student';
import './App.css';
import Header from './component/header';
import ReactState from './component/Reactstate';
import FormText from './component/FormText';
import RadioForm from './component/RadioForm';
import MultiCheckBox from './component/MultiCheckbox';

function App() {
  return (
    <>
      <Header/>
      <Student name='Theerachok Tavun' no='5' section='ส1 ธด.4'/>
      <ReactState />
      <FormText />
      <RadioForm />
      <MultiCheckBox />
    </>
  );
}
export default App;