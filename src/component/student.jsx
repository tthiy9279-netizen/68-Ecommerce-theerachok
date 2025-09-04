import myPro from '../S__79323141.jpg';
function Student(props) {
    return (
        <div>
            
            <h3> Student name : {props.name}</h3>
            <h3> Student no : {props.no}</h3>
            <h3> Student section : {props.section}</h3>
            <img src={myPro} alt="Profile" style={{ width: '100px', height: '150px'}} />
        </div>
    );
}
export default Student;