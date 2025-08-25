import React from 'react';
import "./contributorDetail.css";
const CardsComponent = ({bills}) => {

  // console.log(bills)
    return (
        <>
        {bills.map((bill, id) => (
                  <div className="book-info" key={id}>
                    {/* <h2>Nombre: {bill.rncCedula}</h2> */}
                    <h4>NCF: {bill.ncf}</h4>
                    <p>Monto: {bill.amount}</p>
                    <p>Itbis: {bill.itbis}</p>
                  </div>
        ))}
        </>
    //   <div className="book-info">
    //     <h2>Nombre: {contributor.contributorName}</h2>
    //     <p>Cedula: {contributor.rncCedula}</p>
    //     <p>Tipo: {contributor.contributorType ? "Persona Juridica" : "Persona Fisica"}</p>
    //     {/* <p>Page Count: {contributor.pageCount}</p>
    //     <p>Estatus: {contributor.status ? "Activo" : "Inactivo"}</p> */}
    //   </div>
    );
};

export default CardsComponent;