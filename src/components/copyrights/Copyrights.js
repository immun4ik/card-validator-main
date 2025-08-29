import './copyrights.css';

export default class Copyrights {
  // <address class="copyrights">
  //   <a class="copyrights__link" href="https://github.com/immun4ik">© immun4ik, 2025</a>
  // </address>
  constructor() {
    this.element = document.createElement('address');
    this.element.classList.add('copyrights');

    this.link = document.createElement('a');
    this.link.classList.add('copyrights__link');
    this.link.textContent = '© immun4ik, 2025';

    this.element.append(this.link);
  }

  checkRights() {
    if (this.element.textContent !== '© immun4ik, 2025') {
      // eslint-disable-next-line no-console
      console.warn('This work has been stolen from https://github.com/immun4ik');
    }
  }
}
