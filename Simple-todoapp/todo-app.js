(function(){
    function createAppTitle(title){
        let appTitle = document.createElement('h2');
        appTitle.innerHTML = title;
        return appTitle;
    }

    function createTodoItemForm(){
        let form = document.createElement('form');
        let input = document.createElement('input');
        let buttonWrapper = document.createElement('div');
        let button = document.createElement('button');

        form.classList.add('input-group', 'mb-3');
        input.classList.add('form-control');
        input.placeholder = 'Input new task';
        buttonWrapper.classList.add('input-group-append');
        button.classList.add('btn', 'btn-primary');
        button.textContent = 'Add Task';

        buttonWrapper.append(button);
        form.append(input);
        form.append(buttonWrapper);

        return {
            form,
            input,
            button,
        };
    }

    function createTodoList() {
        let list = document.createElement('ul');
        list.classList.add('list-group');
        return list;
    }
    function createTodoItem(name) {
        let item = document.createElement('li')
        let buttonGroup = document.createElement('div');
        let doneButton = document.createElement('button');
        let deleteButton = document.createElement('button');

        item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
        item.textContent = name;

        buttonGroup.classList.add('btn-group', 'btn-group-sm');

        doneButton.classList.add('btn', 'btn-success');
        doneButton.textContent = 'Done!';

        deleteButton.classList.add('btn', 'btn-danger');
        deleteButton.textContent = 'Delete';

        buttonGroup.append(doneButton);
        buttonGroup.append(deleteButton);
        item.append(buttonGroup);

        return {
            item,
            doneButton,
            deleteButton,
        };
    }

    function createTodoApp(container, title = 'Task list'){
        let todoAppTitle = createAppTitle(title);
        let todoItemForm = createTodoItemForm();
        let todoList = createTodoList();
        
        container.append(todoAppTitle);
        container.append(todoItemForm.form);
        container.append(todoList);

        let todoStorageItemsJSON = GetFromLocalStorage(title)
        let todoStorageItems = todoStorageItemsJSON ? JsonToData(todoStorageItemsJSON) : [];


        for (let itemText of todoStorageItems) {
            let todoItem = createTodoItem(itemText);
            todoList.append(todoItem.item);

            todoItem.doneButton.addEventListener('click', function(){
                todoItem.item.classList.toggle('list-group-item-success');
            });

            todoItem.deleteButton.addEventListener('click', function(){
                if (confirm('Are you sure?')){
                    todoItem.item.remove();
                    // Remove from local storage
                    let index = todoStorageItems.indexOf(itemText);
                    if (index > -1) {
                        todoStorageItems.splice(index, 1);
                        AddToLocalStorage(title, DataToJson(todoStorageItems));
                    }
                }
            });
        }
        
        todoItemForm.form.addEventListener('submit', function(e){
            e.preventDefault();

            if (!todoItemForm.input.value){
                return;
            }
            
            let todoItem = createTodoItem(todoItemForm.input.value);
            
            todoStorageItems.push(todoItemForm.input.value);
            AddToLocalStorage(title, DataToJson(todoStorageItems));

            todoItem.doneButton.addEventListener('click', function(){
                todoItem.item.classList.toggle('list-group-item-success');
            })
            todoItem.deleteButton.addEventListener('click', function(){
                if (confirm('Are you sure?')){
                    todoItem.item.remove();
                }
            })

            todoList.append(todoItem.item);
            todoItemForm.input.value = '';
        })

    }

    function DataToJson(data){
        return JSON.stringify(data);
    }

    function JsonToData(data){
        return JSON.parse(data);
    }

    function AddToLocalStorage(key, data){
        localStorage.setItem(key, data);
    }

    function GetFromLocalStorage(key){
        return localStorage.getItem(key);
    }

    window.createTodoApp = createTodoApp;

})();