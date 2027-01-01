export class Form {
  constructor(id) {
    this.id = id;
  }
  getFormParameters() {
    const form = document.getElementById(this.id);
    const createdOn = new Date();
    return Object.assign(Object.fromEntries(new FormData(form)), { createdOn });
  }
  checkIsValid() {
    const form = document.getElementById(this.id);
    const formData = new FormData(form);
    const password = formData.get('password');
    const confirmation = formData.get('password_confirmation');
    
    if (confirmation !== null) {
      form.elements.namedItem('password_confirmation')
        .setCustomValidity(password === confirmation ? '' : 'Пароли не совпадают');
    }
    for (const element of form.elements) {
      if (element.type === 'submit' || element.name === 'password') continue;
      console.log(`Валидность: ${element.name} - ${element.checkValidity()}`);
    }
    return form.checkValidity();
  }
  resetForm() {
    const form = document.getElementById(this.id);
    form.reset();
  }
}



