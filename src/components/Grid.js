import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";


const GridComponent = ({ contributors, childMessage, handleRemove }) => {
  
// console.log(contributors)
  const handelClick = (e) => {
    childMessage(e);
  };

  const removeItem =(e)=>{
    handleRemove(e);
  };

  return (
    <>
      <tbody>
        {contributors.map((contributor, id) => (
          <tr key={id}>
            <td>{contributor.rncCedula}</td>
            <td>{contributor.contributorName }</td>
            <td>{contributor.contributorType ? "Persona Fisica" : "Juridica"}</td>
            <td>{contributor.status ? "Activo" : "Inactivo"}</td>
            <td>
              <button>
                <i className="fa fa-pencil"></i>
              </button>
              <button onClick={() => handelClick(contributor.rncCedula)}>
                <i className="fa fa-search"></i>
              </button>
              <button>
                <i onClick={() => removeItem(contributor.id)} className="fa fa-times"></i>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
</>
  );

}
export default GridComponent;
