const ACTIVE_ITEM_KEY = 'activeItem';

function makePlan(planList) {
  function makeActive({ target, currentTarget: listEl }) {
    if (target.nodeName !== 'LI' || target.children.length) {
      return;
    }

    const previousActiveEl = listEl.querySelector('.active');
    if (previousActiveEl) {
      previousActiveEl.classList.remove('active');
    }

    target.classList.add('active');
    localStorage.setItem(ACTIVE_ITEM_KEY, target.textContent);
  }

  const titleEl = document.createElement('h1');
  titleEl.textContent = 'План';

  function createListEl(list, activeItem) {
    const listEl = document.createElement('ul');
    const itemEls = list.map(item => {
      const itemEl = document.createElement('li');
      if (typeof item === 'string') {
        itemEl.textContent = item;
        if (activeItem === item) {
          itemEl.classList.add('active');
        }
      }
      else {
        const sublistEl = createListEl(item.list, activeItem);
        itemEl.append(item.caption, sublistEl);
      }

      return itemEl;
    });

    listEl.append(...itemEls);
    return listEl;
  }

  const activeItem = localStorage.getItem(ACTIVE_ITEM_KEY);
  const listEl = createListEl(planList, activeItem);
  listEl.onclick = makeActive;

  document.body.append(titleEl, listEl);
}

//makePlan(planList);

class Plan {
  constructor(planList, title) {
    this._planList = planList;
    this._title = title;
  }

  createTitleEl() {
    this.titleEl = document.createElement('h1');
    this.titleEl.textContent = this._title;
  }

  createListEl(list, activeItem) {
    const listEl = document.createElement('ul');
    const itemEls = list.map(item => {
      const itemEl = document.createElement('li');
      if (typeof item === 'string') {
        itemEl.textContent = item;
        if (activeItem === item) {
          itemEl.classList.add('active');
        }
      }
      else {
        const sublistEl = createListEl(item.list, activeItem);
        itemEl.append(item.caption, sublistEl);
      }

      return itemEl;
    });

    listEl.append(...itemEls);
    return listEl;
  }

  makeActive({ target, currentTarget: listEl }) {
    if (target.nodeName !== 'LI' || target.children.length) {
      return;
    }

    const previousActiveEl = listEl.querySelector('.active');
    if (previousActiveEl) {
      previousActiveEl.classList.remove('active');
    }

    target.classList.add('active');
    localStorage.setItem(ACTIVE_ITEM_KEY, target.textContent);
  }

  render(parent) {
    this.createTitleEl();
    const activeItem = localStorage.getItem(ACTIVE_ITEM_KEY);
    this.listEl = this.createListEl(this._planList, activeItem);
    this.listEl.onclick = this.makeActive;

    parent.append(this.titleEl, this.listEl);
  }

  remove() {
    this.titleEl.remove();
    this.listEl.remove();
  }
}