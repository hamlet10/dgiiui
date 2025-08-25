import { useState, useEffect } from "react";
import Table from "react-bootstrap/Table";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import GridComponent from "./Grid";
// import CreateUpdate from "./CreateUpdate";
import Spinner from "react-bootstrap/Spinner";
import Container from "react-bootstrap/Container";
import { useNavigate } from "react-router-dom";
import ContributorService from "../services/ContributorService";
import Form from "react-bootstrap/Form";

const ContributorList = () => {
  const [contributors, setContributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newBook, setNewBook] = useState({
    rncCedula: "",
    contributorName: "",
    contributorType: "",
    status: "",
    publishDate: "",
  });
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    ContributorService.getAll().then((resp) => {
      setContributors(resp.$values);
    });
    setLoading(false);
  });

  const handleInpunt = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  const buttonClicket = (e) => {
    navigate(`/Contributor/${e}`);
    console.log(e);
  };

  const handleClose = () => {
    if (!newBook) {
    }
    setShow(false);
  };
  const handleShow = () => {
    setShow(true);
    console.log(show);
  };

  const addBook = (e) => {
    e.preventDefault();
    setNewBook(newBook);

    const myNewBook = {
      ...newBook,
    };
    ContributorService.create(myNewBook)
      .then((response) => {
        console.log(response.data);
        alert(`Guardado Correctamente`);
        handleClose();
      })
      .catch((e) => alert(`${e}`));
  };

  const deleteAt = (e) => {
    if (window.confirm("Esta seguro que desea eliminar")) {
      ContributorService.remove(e)
        .then((response) => {
          alert(`${response.data.title} borrado correcctamete`);
        })
        .catch((err) => alert(`${e}`));
    }
  };

  return (
    <Container fluid="md">
      <div className="jumbotron">
        {/* <h1 className="display-4">Library</h1> */}
        <img src="/dgii_logo.png" />
        <p className="lead">Consulta de Contribuyentes</p>
        <hr className="my-4" />
        <button
          onClick={() => handleShow()}
          className="btn btn-primary btn-md pull-right"
        >
          Add New
        </button>
      </div>
      {loading ? (
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      ) : (
        <Table striped bordered hover className="table table-dark">
          <thead>
            <tr>
              <th>Cedula / RNC</th>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Estatus</th>
              <th>Accion</th>
            </tr>
          </thead>
          {/* <tbody> */}
            <GridComponent
              contributors={contributors}
              handleRemove={deleteAt}
              childMessage={buttonClicket}
            />
          {/* </tbody> */}
        </Table>
      )}
      {/* <CreateUpdate show={show} onHide={handleClose} />
       */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={addBook}>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                value={newBook.title}
                onChange={handleInpunt}
                name="title"
                type="text"
                placeholder="Title"
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                value={newBook.description}
                onChange={handleInpunt}
                name="description"
                rows={3}
                type="text"
                placeholder="Description"
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>page Count</Form.Label>
              <Form.Control
                value={newBook.pageCount}
                onChange={handleInpunt}
                name="pageCount"
                rows={3}
                type="text"
                placeholder="Page Count"
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Excerpt</Form.Label>
              <Form.Control
                value={newBook.excerpt}
                name="excerpt"
                onChange={handleInpunt}
                rows={3}
                type="text"
                placeholder="Excertp"
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>publish Date</Form.Label>
              <Form.Control
                value={newBook.publishDate}
                name="publishDate"
                onChange={handleInpunt}
                rows={3}
                type="date"
                placeholder="Date"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" type="submit" onClick={addBook}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ContributorList;
