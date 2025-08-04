function createDD(list, parent) {
  let currentItem = list[0];

  const ddEl = document.createElement('div');
  ddEl.classList.add('custom-dd');
  ddEl.innerHTML = `<div class="custom-dd-value"></div>
      <ul class="custom-dd-list" style="display: none;"></ul>`;
  const ddValueEl = ddEl.querySelector('.custom-dd-value');
  const ddListEl = ddEl.querySelector('.custom-dd-list');

  const listItemEls = list.map(item => {
    const itemEl = document.createElement('li');
    itemEl.textContent = item;
    return itemEl;
  });

  ddListEl.append(...listItemEls);
  ddValueEl.textContent = currentItem;

  ddEl.addEventListener('click', e => {
    ddListEl.style.display = ddListEl.style.display ? '' : 'none';
  });

  ddListEl.addEventListener('click', e => {
    if (e.target.nodeName !== 'LI') {
      return;
    }

    confirmElementSelection(e.target.textContent, () => {
      currentItem = e.target.textContent;
      ddValueEl.textContent = currentItem;
    })
  });

  window.addEventListener('click', e => {
    const parent = e.target.closest('.custom-dd');
    if (!parent) {
      ddListEl.style.display = 'none';
    }
  });

  parent.prepend(ddEl);
}

/*createDD(ddListItems, document.body);
createDD(['red', 'orange', 'green'], document.body);
createDD(['apple', 'pear', 'pineapple'], document.body);*/

class DropDown {
  #list
  #parent
  #currentItem
  #confirmElementSelection
  constructor(list, parent, confirmElementSelection) {
    this.#list = list;
    this.#parent = parent;
    this.#currentItem = list[0];
    this.#confirmElementSelection = confirmElementSelection;
    this.#createElement();
  }

  #createElement() {
    this.ddEl = document.createElement('div');
    this.ddEl.classList.add('custom-dd');
    this.ddEl.innerHTML = `<div class="custom-dd-value"></div>
        <ul class="custom-dd-list" style="display: none;"></ul>`;
    this.#createPopupElement();
    this.ddValueEl = this.ddEl.querySelector('.custom-dd-value');
    this.ddValueEl.textContent = this.#currentItem;
  }

  #createPopupElement() {
    this.ddListEl = this.ddEl.querySelector('.custom-dd-list');

    const listItemEls = this.#list.map(item => {
      const itemEl = document.createElement('li');
      itemEl.textContent = item;
      return itemEl;
    });

    this.ddListEl.append(...listItemEls);
  };

  #togglePopup = () => {
    this.ddListEl.style.display = this.ddListEl.style.display ? '' : 'none';
  }

  #onItemSelect = (e) => {
    if (e.target.nodeName !== 'LI') {
      return;
    }

    const selectItem = () => {
      this.#currentItem = e.target.textContent;
      this.ddValueEl.textContent = this.#currentItem;
    };

    if (this.#confirmElementSelection) {
      this.#confirmElementSelection(e.target.textContent, selectItem);
    }
    else {
      selectItem()
    }
  }

  #onOutsideClick = (e) => {
    const parent = e.target.closest('.custom-dd');
    if (!parent) {
      this.ddListEl.style.display = 'none';
    }
  }

  render() {
    this.ddEl.addEventListener('click', this.#togglePopup);
    this.ddListEl.addEventListener('click', this.#onItemSelect);
    window.addEventListener('click', this.#onOutsideClick);

    this.#parent.prepend(this.ddEl);
  }

  remove() {
    this.ddEl.removeEventListener('click', this.#togglePopup);
    this.ddListEl.removeEventListener('click', this.#onItemSelect);
    window.removeEventListener('click', this.#onOutsideClick);

    this.ddEl.remove();
  }
}