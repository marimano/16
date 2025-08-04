'use strict';

const planList = [
  'питання-відповіді',
  'методи Promise',
  'async await',
  'ajax',
  'fetch',
  'методи роботи з API',
  'відкриті API'
];

const plan = new Plan(planList, 'Сьогоднішній план');
plan.render(document.body);

//----------------------

const img = document.createElement('img');
img.src = 'event-flow.png';
img.onload = () => console.log('img ready');
document.body.append(img);
console.log('img added');

//-------------------------

const ddListItems = [
  '1 - the first',
  '2 - the second',
  '3 - the third',
  '4 - the fourth',
  '5 - the fifth'
];

const dd1 = new DropDown(ddListItems, document.body, confirmElementSelection);
const dd2 = new DropDown(['red', 'orange', 'green'], document.body);
const dd3 = new DropDown(['apple', 'pear', 'pineapple'], document.body);
[dd1, dd2, dd3].forEach(dd => dd.render());

dd2.remove();
dd3.remove();

//-----------



/*console.log(1);

setTimeout(() => {
  console.log(2); // task 2
}, 0);

console.log(3);

const intervalId = setInterval(() => {
  console.log(new Date().getTime());
}, 1000);

setTimeout(() => {
  clearInterval(intervalId);
}, 10000);*/

/*for (let i = 0; i < 100; i++) {
  ((i) => {
      setTimeout(() => {
        for (let index = 100000000 * i; index < (100000000) * (i + 1); index++) {
          const result = index * 10;
        }
      }, 10)
    })(i);  
}*/

/*for (let index = 0; index < 10000000000; index++) {
  const result = index * 10;
}*/

let modalWindow

function confirmElementSelection(itemText, onOk) {
  modalWindow.showModal(undefined, 'Would you like to select ' + itemText + '?', onOk);
}

function loadJsFile(url, onReady, onError) {
  const script1 = document.createElement('script');
  script1.src = url;

  script1.onload = () => {
    onReady()
  }

  script1.onerror = () => {
    onError()
  }

  document.body.append(script1);
}

/*loadJsFile('modalWindow.js', () => {
  modalWindow = new ModalWindow();

  const showModalBtn = document.querySelector('.show-modal-btn');
  showModalBtn.addEventListener('click', () => modalWindow.showModal());

  modalWindow.render(document.body);
  console.log('modal is ready');
  loadJsFile('split.js', () => {
    console.log(split('3 h3 5 7hj8 67h 3h4', ' '));
    loadJsFile('oop.js', () => {
      console.log(new AdminUser('admin', 100, 'cool'));
    }, () => {
      console.log('oop loading is failed')  
    })
  }, () => {
    console.log('split loading is failed')  
  })
}, () => {
  console.log('modal loading is failed')
});*/

function loadJsFileAsync(url) {
  return new Promise((resolve, reject) => {
    const script1 = document.createElement('script');
    script1.src = url;

    script1.onload = () => {
      resolve()
    }

    script1.onerror = () => {
      reject('Cannot load ' + url);
    }

    document.body.append(script1);
  });
}

loadJsFileAsync('modalWindow.js')
  .then(value => {
    modalWindow = new ModalWindow();

    const showModalBtn = document.querySelector('.show-modal-btn');
    showModalBtn.addEventListener('click', () => modalWindow.showModal());

    modalWindow.render(document.body);
    console.log('modal is ready');
  })
  .then(() => loadJsFileAsync('split.js'))
  .then(() => console.log(split('3 h3 5 7hj8 67h 3h4', ' ')))
  .then(() => loadJsFileAsync('oop.js'))
  .then(() => console.log(new AdminUser('admin', 100, 'cool')))
  .catch(error => {
    console.log(error);
  });


// 1 5 3 4 2 6
const p1 = new Promise((resolve, reject) => {
  console.log(1);
  setTimeout(() => {
    console.log(2);
    resolve();
  }, 1000);

  new Promise((resolve, reject) => {
    resolve(3)
  })
  .then(value => {
    console.log(value);
    setTimeout(() => {
      console.log(4);
    }, 500);
  });
});

console.log(5);

p1.then(() => {
    console.log(6);
  });