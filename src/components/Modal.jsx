import './Modal.css';

function Modal({ title , setModalConfirm, setModalCancel}) {
  function handleCancel() {
    console.log("Cancel button clicked");
    setModalCancel();
  }

  function handleConfirm() {
    console.log("Confirm button clicked");
    setModalConfirm();
  }

  return (
    <div>
        <div className="modal">
            <p className="modal__title">{title}</p>
            <div className="modal__buttons">
              <button  
                className="btn btn__cancel"
                onClick={handleCancel}
                >
                Cancel</button>
              <button  
                onClick={handleConfirm}
                className="btn btn__confirm"
                >
                Confirm</button>
            </div>
        </div>
        <div className="backdrop"></div>
    </div>
  );
}

export default Modal;