const overlay = document.querySelector('.overlay');

export class Modal {
  constructor(id) {
    this.id = id;
    document.querySelector(`#${this.id} > .modal__header > button`)
    .addEventListener( "click", this.buttonClicked );
  }
  openModal() {
    const modal = document.getElementById(`${this.id}`);
    modal.classList.add("modal-showed");
    overlay.classList.add("overlay-showed");
  }
  closeModal() {
    const modal = document.getElementById(`${this.id}`);
    modal.classList.remove("modal-showed");
    overlay.classList.remove("overlay-showed");
  }
  checkModalState() {
    const modal = document.getElementById(`${this.id}`);
    console.log(modal.classList.contains('modal-showed'));
  }
  buttonClicked = e => {
    this.closeModal();
    console.log("Aaaaaaa")
  }
}

