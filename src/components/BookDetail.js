import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import  "./contributorDetail.css";
import ContributorService from "../services/ContributorService";
import CardsComponent from "./CardComponent";
const BookDetail = () => {

  const [contributor, setContributor] = useState({});
  const [bills, setBills] = useState([])

  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    ContributorService.getById(`${params.id}`).then(res => {
      // console.log(res);
      setContributor(res);
      setBills(res.bills.$values);
    })
  });

  const total = bills.reduce((acumulator, bill) => {return acumulator + bill.itbis}, 0)

  return (
    // <></>
    <div className="container">
      <div className="book-info">
        <h2>Nombre: {contributor.contributorName}</h2>
        <p>Cedula: {contributor.rncCedula}</p>
        <p>Tipo: {contributor.contributorType ? "Persona Fisica" : "Persona Juridica"}</p>
        {/* <p>Page Count: {contributor.pageCount}</p> */}
        <p>Estatus: {contributor.status ? "Activo" : "Inactivo"}</p>
      </div>
      <CardsComponent bills={bills} />
      Total ITIBIS:<h4>{total}</h4>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default BookDetail;
